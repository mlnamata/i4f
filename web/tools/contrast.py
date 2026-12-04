"""Výpočet kontrastu barev I4F podle WCAG 2.x.

Použití:  python3 web/tools/contrast.py
Při změně palety uprav slovník COLORS a páry v PAIRS.
"""

COLORS = {
    "ink": "#0B1F1A",
    "primary": "#127A5A",
    "primary-hover": "#0E6249",
    "lime": "#C6F432",
    "bg": "#F6F8F5",
    "surface": "#FFFFFF",
    "muted": "#4A5A55",
    "border": "#D9E0DC",
    "error": "#B42318",
    "warning": "#B54708",
    "white": "#FFFFFF",
}

# (text, pozadí)
PAIRS = [
    ("ink", "bg"),
    ("muted", "bg"),
    ("muted", "surface"),
    ("white", "primary"),
    ("white", "primary-hover"),
    ("primary", "surface"),
    ("primary", "bg"),
    ("ink", "lime"),
    ("lime", "ink"),
    ("bg", "ink"),
    ("error", "surface"),
    ("warning", "surface"),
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
