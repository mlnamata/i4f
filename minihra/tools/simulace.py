"""Simulace vyváženosti minihry I4F „Prvních 10 let“ (režim Standard).

Zjednodušený model: hraje se po letech, události jsou pevné šoky (stejné pro
všechny strategie), aby šlo porovnat, jak se který styl hraní promítne do skóre.
Použití:  python3 minihra/tools/simulace.py
Parametry odpovídají minihra/01-game-design.md – při ladění měň obojí.
"""

from dataclasses import dataclass, field

# --- parametry hry (Kč, roční sazby) -------------------------------------
YEARS = 10
INFLATION = 0.03                 # růst životních nákladů za rok
SAVINGS_RATE = 0.03              # úrok spořicího účtu
DEBT_RATE = 0.25                 # úrok, když hráč musí šok pokrýt dluhem
LIVING_COST = 8_000              # jídlo, doprava, mobil – měsíčně v 1. roce
HOUSING = {"rodice": 3_000, "spolubydleni": 9_000, "najem": 15_000}

# Kariéra: (měsíční čistý příjem v 1. roce, roční růst, roky studia, příjem během studia)
CAREERS = {
    "prace": (26_000, 0.04, 0, 0),
    "vs": (36_000, 0.05, 3, 12_000),
}

# Tři scénáře výnosů fiktivního ETF (fiktivní, inspirované historií; průměr 6,4–7,9 %)
ETF_SCENARIOS = {
    "A": [0.12, 0.18, -0.14, 0.09, 0.21, -0.06, 0.11, 0.16, -0.19, 0.24],
    "B": [-0.17, 0.20, 0.08, 0.13, -0.05, 0.15, 0.06, 0.19, -0.09, 0.14],
    "C": [0.07, 0.10, 0.22, -0.24, 0.26, 0.04, 0.12, -0.03, 0.09, 0.16],
}

# Pevné šoky: rok (index od 0) -> částka, kterou je nutné zaplatit
SHOCKS = {1: 8_000, 5: 15_000, 8: 12_000}

RESERVE_TARGET_MONTHS = 6


@dataclass
class Strategy:
    name: str
    housing: str
    career: str
    fun_share: float              # podíl volných peněz na zábavu
    reserve_first: bool           # nejdřív rezerva na 6 měsíců, pak ETF
    etf_share: float              # podíl zbytku do ETF (když reserve_first=False)
    panic_sell: bool = False      # po propadu prodá ETF a rok neinvestuje


@dataclass
class State:
    reserve: float = 0.0
    etf: float = 0.0
    debt: float = 0.0
    happiness: float = 60.0
    log: list = field(default_factory=list)


def monthly_income(career: str, year: int) -> float:
    start, growth, study_years, study_income = CAREERS[career]
    if year < study_years:
        return study_income
    return start * (1 + growth) ** (year - study_years)


def play(strategy: Strategy, scenario: str) -> dict:
    s = State()
    returns = ETF_SCENARIOS[scenario]
    skip_invest = False
    monthly_costs = 0.0
    for y in range(YEARS):
        infl = (1 + INFLATION) ** y
        housing = HOUSING[strategy.housing] * infl
        living = LIVING_COST * infl
        monthly_costs = housing + living
        income = monthly_income(strategy.career, y) * 12
        free = income - monthly_costs * 12

        # splácení dluhu má přednost
        if s.debt > 0 and free > 0:
            pay = min(s.debt, free)
            s.debt -= pay
            free -= pay

        fun = max(free, 0) * strategy.fun_share
        free -= fun
        # spokojenost: zábava pod 5 % příjmu ubírá, nad 15 % přidává (strop 100)
        fun_ratio = fun / income if income else 0
        s.happiness += 6 if fun_ratio >= 0.15 else (2 if fun_ratio >= 0.05 else -8)
        s.happiness = max(0, min(100, s.happiness))

        if free < 0:                       # výdaje převyšují příjem -> dluh
            s.debt += -free
            free = 0

        if strategy.reserve_first:
            gap = max(0, monthly_costs * RESERVE_TARGET_MONTHS - s.reserve)
            to_reserve = min(gap, free)
            s.reserve += to_reserve
            to_etf = free - to_reserve
        else:
            to_etf = free * strategy.etf_share
            s.reserve += free - to_etf
        if skip_invest:
            s.reserve += to_etf
            to_etf = 0
            skip_invest = False
        s.etf += to_etf

        # šok roku
        shock = SHOCKS.get(y, 0) * infl
        if shock:
            from_reserve = min(s.reserve, shock)
            s.reserve -= from_reserve
            s.debt += shock - from_reserve
            if shock - from_reserve > 0:
                s.happiness = max(0, s.happiness - 5)

        # výnosy a úroky na konci roku
        r = returns[y]
        s.etf *= 1 + r
        s.reserve *= 1 + SAVINGS_RATE
        s.debt *= 1 + DEBT_RATE
        if strategy.panic_sell and r < -0.10 and s.etf > 0:
            s.reserve += s.etf
            s.etf = 0
            skip_invest = True

    last_income_month = monthly_income(strategy.career, YEARS - 1)
    return score(s, monthly_costs, last_income_month)


def score(s: State, monthly_costs: float, last_income_month: float) -> dict:
    """Finanční zdraví 0–100:
    rezerva 25 + investice 20 + jmění 15 + bez dluhů 20 + spokojenost 20."""
    reserve_months = s.reserve / monthly_costs
    net_worth = s.reserve + s.etf - s.debt
    annual_income = last_income_month * 12
    p_reserve = min(reserve_months, RESERVE_TARGET_MONTHS) / RESERVE_TARGET_MONTHS * 25
    # investice: jaká část peněz nad rámec 6měsíční rezervy je investovaná
    surplus = net_worth - monthly_costs * RESERVE_TARGET_MONTHS
    p_invest = 20 * min(s.etf / surplus, 1.0) if surplus > 0 else 0.0
    p_worth = max(0.0, min(net_worth / (3 * annual_income), 1.0)) * 15
    p_debt = 20 * (1 - min(s.debt / annual_income, 1.0))
    p_happy = s.happiness / 100 * 20
    total = round(p_reserve + p_invest + p_worth + p_debt + p_happy)
    return {
        "skore": total,
        "rezerva_mesice": round(reserve_months, 1),
        "jmeni": round(net_worth),
        "dluh": round(s.debt),
        "spokojenost": round(s.happiness),
    }


STRATEGIES = [
    Strategy("Vyvážený (rezerva, pak ETF)", "spolubydleni", "prace", 0.15, True, 0.0),
    Strategy("Vyvážený + VŠ", "spolubydleni", "vs", 0.15, True, 0.0),
    Strategy("Všechno do ETF, bez rezervy", "spolubydleni", "prace", 0.15, False, 1.0),
    Strategy("Jen spořicí účet", "spolubydleni", "prace", 0.15, False, 0.0),
    Strategy("Panikář (prodá při propadu)", "spolubydleni", "prace", 0.15, True, 0.0, True),
    Strategy("Utrácí vše za zábavu", "najem", "prace", 1.0, False, 0.0),
    Strategy("Asketa (nulová zábava)", "rodice", "prace", 0.0, True, 0.0),
]

if __name__ == "__main__":
    print(f"{'Strategie':<34} {'A':>5} {'B':>5} {'C':>5}   detail (scénář A)")
    for st in STRATEGIES:
        res = {sc: play(st, sc) for sc in ETF_SCENARIOS}
        a = res["A"]
        print(
            f"{st.name:<34} {res['A']['skore']:>5} {res['B']['skore']:>5} {res['C']['skore']:>5}"
            f"   rezerva {a['rezerva_mesice']} m, jmění {a['jmeni']:,} Kč, dluh {a['dluh']:,} Kč,"
            f" spokojenost {a['spokojenost']}".replace(",", " ")
        )
