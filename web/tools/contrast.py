"""Výpočet kontrastu barev I4F podle WCAG 2.x.

Použití:  python3 web/tools/contrast.py
Při změně palety uprav slovník COLORS a páry v PAIRS.
"""

COLORS = {
    "orange": "#F79321",
    "green": "#0F7364",
    "pink": "#F2A9B8",
    "ink": "#26174A",
    "paper": "#FFFFFF",
    "mist": "#F1EEF6",
    "muted": "#5C5270",
    "border": "#CFC7DC",
    "error": "#B42318",
}

# (text, pozadí)
PAIRS = [
    ("ink", "paper"),
    ("ink", "mist"),
    ("ink", "orange"),
    ("ink", "pink"),
    ("ink", "border"),
    ("muted", "paper"),
    ("muted", "mist"),
    ("paper", "ink"),
    ("paper", "green"),
    ("green", "paper"),
    ("orange", "ink"),
    ("pink", "ink"),
    ("border", "ink"),
    ("error", "paper"),
    ("paper", "error"),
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
    if ratio >= 3:
        return "AA velký text"
    return "NESPLŇUJE"


if __name__ == "__main__":
    for fg, bg in PAIRS:
        r = contrast(COLORS[fg], COLORS[bg])
        print(f"{fg:>14} na {bg:<14} {r:5.2f} : 1  {grade(r)}")
