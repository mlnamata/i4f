"""Výpočet kontrastu barev I4F podle WCAG 2.x pro všechny varianty z design/barvy.json.

Použití:  python3 web/tools/contrast.py [varianta]
Bez názvu vypíše aktivní variantu celou, u ostatních jen nejhorší dvojici a chyby.
"""

import json
import sys
from pathlib import Path

PALETTES = json.loads((Path(__file__).resolve().parents[1] / "design/barvy.json").read_text("utf8"))

# (text, pozadí)
PAIRS = [
    ("ink", "paper"),
    ("ink", "mist"),
    ("ink", "border"),
    ("ink", "mark"),
    ("brandtext", "mark"),
    ("ink", "accent"),
    ("ink", "spark"),
    ("ink", "invest"),
    ("ink", "fun"),
    ("muted", "paper"),
    ("muted", "mist"),
    ("onbrand", "brand"),
    ("figure", "brand"),
    ("onbutton", "button"),
    ("brandtext", "paper"),
    ("brandtext", "mist"),
    ("paper", "ink"),
    ("border", "ink"),
    ("spark", "ink"),
    ("fun", "ink"),
    ("mark", "ink"),
    ("fun", "reserve"),
    ("mark", "reserve"),
    ("paper", "reserve"),
    ("reserve", "paper"),
    ("reserve", "mist"),
    ("paper", "error"),
    ("error", "paper"),
    ("error", "mist"),
]


def _channel(c: float) -> float:
    c = c / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def luminance(hex_color: str) -> float:
    h = hex_color.lstrip("#")
    r, g, b = (int(h[i : i + 2], 16) for i in (0, 2, 4))
    return 0.2126 * _channel(r) + 0.7152 * _channel(g) + 0.0722 * _channel(b)


def contrast(fg: str, bg: str) -> float:
    l1, l2 = sorted((luminance(fg), luminance(bg)), reverse=True)
    return (l1 + 0.05) / (l2 + 0.05)


def grade(ratio: float) -> str:
    if ratio >= 7:
        return "AAA"
    if ratio >= 4.5:
        return "AA"
    return "NESPLŇUJE"


if __name__ == "__main__":
    shown = sys.argv[1] if len(sys.argv) > 1 else PALETTES["aktivni"]
    if shown not in PALETTES["varianty"]:
        raise SystemExit(f"Neznámá varianta {shown}. Na výběr: {', '.join(PALETTES['varianty'])}")
    failed = []
    for name, colors in PALETTES["varianty"].items():
        rows = [(contrast(colors[fg], colors[bg]), fg, bg) for fg, bg in PAIRS]
        failed += [f"{name}: {fg} na {bg} {r:.2f}" for r, fg, bg in rows if r < 4.5]
        if name == shown:
            print(f"{name} ({colors['nazev']})")
            for r, fg, bg in rows:
                print(f"{fg:>12} na {bg:<10} {r:5.2f} : 1  {grade(r)}")
        else:
            r, fg, bg = min(rows)
            print(f"{name}: nejnižší kontrast {r:.2f} : 1 ({fg} na {bg})")
    if failed:
        raise SystemExit("Pod 4,5 : 1 – " + ", ".join(failed))
