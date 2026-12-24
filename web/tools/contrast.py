"""Výpočet kontrastu barev I4F podle WCAG 2.x.

Použití:  python3 web/tools/contrast.py
Při změně palety uprav slovník COLORS a páry v PAIRS.
"""

COLORS = {
    "green": "#0B4F3C",
    "yellow": "#FFD84D",
    "orange": "#EE8A3C",
    "pink": "#EFB4C6",
    "ink": "#14221C",
    "paper": "#FFFFFF",
    "mist": "#F2F5F1",
    "muted": "#55645C",
    "border": "#CBD5CD",
    "error": "#B3261E",
}

# (text, pozadí)
PAIRS = [
    ("ink", "paper"),
    ("ink", "mist"),
    ("ink", "yellow"),
    ("ink", "orange"),
    ("ink", "pink"),
    ("ink", "border"),
    ("muted", "paper"),
    ("muted", "mist"),
    ("paper", "ink"),
    ("yellow", "ink"),
    ("pink", "ink"),
    ("paper", "green"),
    ("yellow", "green"),
    ("green", "paper"),
    ("green", "mist"),
    ("error", "paper"),
    ("error", "mist"),
    ("error", "yellow"),
    ("paper", "error"),
]

# Dvojice, které se na text použít nesmějí. Kdyby prošly, je seznam zastaralý.
FORBIDDEN = [("ink", "green"), ("orange", "green"), ("pink", "green"), ("muted", "border")]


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
    failed = []
    for fg, bg in PAIRS:
        r = contrast(COLORS[fg], COLORS[bg])
        if r < 4.5:
            failed.append(f"{fg} na {bg}")
        print(f"{fg:>14} na {bg:<14} {r:5.2f} : 1  {grade(r)}")
    print("\nZakázané na text:")
    for fg, bg in FORBIDDEN:
        print(f"{fg:>14} na {bg:<14} {contrast(COLORS[fg], COLORS[bg]):5.2f} : 1")
    if failed:
        raise SystemExit("Pod 4,5 : 1 – " + ", ".join(failed))
