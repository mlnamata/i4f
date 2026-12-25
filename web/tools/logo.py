"""Vygeneruje logo I4F v křivkách (SVG) z písma Archivo podle design briefu.

Použití:  pip install fonttools brotli && python3 web/tools/logo.py
Výstup:   web/public/brand/*.svg, web/public/favicon.svg, minihra/public/favicon.svg
"""

import json
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[2]
FONT = ROOT / "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2"
PALETTES = json.loads((ROOT / "web/design/barvy.json").read_text("utf8"))
C = PALETTES["varianty"][PALETTES["aktivni"]]
INK, SPARK, PAPER = C["ink"], C["spark"], C["paper"]


def load(weight: int, width: int) -> TTFont:
    return instantiateVariableFont(TTFont(FONT), {"wght": weight, "wdth": width})


def outline(font: TTFont, text: str, size: float, x: float, y: float) -> tuple[str, float]:
    """Vrátí cestu textu a jeho pravý okraj."""
    glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
    scale = size / font["head"].unitsPerEm
    path = ""
    for ch in text:
        glyph = glyphs[cmap[ord(ch)]]
        pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
        glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, x, y)))
        path += pen.getCommands()
        x += glyph.width * scale
    return path, x


def centered(font: TTFont, ch: str, size: float, cx: float, cy: float) -> str:
    """Znak vystředěný podle skutečných obrysů, ne podle šířky písmene."""
    glyphs = font.getGlyphSet()
    pen = BoundsPen(glyphs)
    glyphs[font.getBestCmap()[ord(ch)]].draw(pen)
    x0, y0, x1, y1 = pen.bounds
    k = size / font["head"].unitsPerEm
    return outline(font, ch, size, cx - (x0 + x1) / 2 * k, cy + (y0 + y1) / 2 * k)[0]


def svg(width: float, height: float, body: str, title: str) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width:.0f} {height:.0f}" '
        f'role="img"><title>{title}</title>{body}</svg>\n'
    )


# Písmena I a F, mezi nimi „bankovka“ s čtyřkou.
heavy, name_font = load(900, 66), load(800, 78)
brand = ROOT / "web/public/brand"
brand.mkdir(parents=True, exist_ok=True)
SIZE, NOTE_W, NOTE_H = 100, 62, 96
cap = heavy["OS/2"].sCapHeight / heavy["head"].unitsPerEm * SIZE
BASE = NOTE_H / 2 + cap / 2

for variant, letters, note, digit in [
    ("svetla", PAPER, SPARK, INK),  # na tmavé pozadí
    ("tmava", INK, SPARK, INK),  # na světlé pozadí
    ("na-barve", C["onbrand"], C["accent"], INK),  # na hlavní barvu
    ("jednobarevna", INK, INK, PAPER),
]:
    i_path, right = outline(heavy, "I", SIZE, -4, BASE)
    note_x = right + 4
    four = centered(heavy, "4", SIZE, note_x + NOTE_W / 2, NOTE_H / 2)
    f_path, end = outline(heavy, "F", SIZE, note_x + NOTE_W + 4, BASE)
    mark = (
        f'<path fill="{letters}" d="{i_path}{f_path}"/>'
        f'<rect x="{note_x:.1f}" width="{NOTE_W}" height="{NOTE_H}" rx="7" fill="{note}"/>'
        f'<path fill="{digit}" d="{four}"/>'
    )
    (brand / f"i4f-{variant}.svg").write_text(svg(end, NOTE_H, mark, "I4F"))
    label, label_end = outline(name_font, "Invest4Future", 27, 2, 126)
    full = mark + f'<path fill="{letters}" d="{label}"/>'
    (brand / f"i4f-plna-{variant}.svg").write_text(svg(max(end, label_end) + 2, 134, full, "Invest4Future"))

icon = svg(64, 64, f'<rect width="64" height="64" rx="10" fill="{SPARK}"/><path fill="{INK}" d="{centered(heavy, "4", 66, 32, 32)}"/>', "I4F")
(brand / "ikona.svg").write_text(icon)
for target in ("web/public", "minihra/public"):
    (ROOT / target).mkdir(parents=True, exist_ok=True)
    (ROOT / target / "favicon.svg").write_text(icon)
print("Hotovo:", ", ".join(sorted(p.name for p in brand.glob("*.svg"))))
