"""Vygeneruje logo I4F v křivkách (SVG) z písma Manrope 800 podle design briefu.

Použití:  pip install fonttools brotli && python3 web/tools/logo.py
Výstup:   web/public/brand/*.svg, web/public/favicon.svg, minihra/public/favicon.svg
"""

from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[2]
FONTS = ROOT / "node_modules/@fontsource-variable"
INK, LIME, PRIMARY, BG = "#0B1F1A", "#C6F432", "#127A5A", "#F6F8F5"


def load(name: str, weight: int) -> TTFont:
    font = TTFont(FONTS / f"{name}/files/{name}-latin-wght-normal.woff2")
    return instantiateVariableFont(font, {"wght": weight})


def outline(font: TTFont, text: str, size: float, x: float, y: float, tracking: float = 0.0):
    """Vrátí cesty jednotlivých znaků a pravý okraj textu."""
    glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
    scale = size / font["head"].unitsPerEm
    paths = []
    for ch in text:
        glyph = glyphs[cmap[ord(ch)]]
        pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
        glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, x, y)))
        paths.append(pen.getCommands())
        x += glyph.width * scale + size * tracking
    return paths, x - size * tracking


def svg(width: float, height: float, body: str, title: str) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width:.0f} {height:.0f}" '
        f'role="img"><title>{title}</title>{body}</svg>\n'
    )


manrope, inter = load("manrope", 800), load("inter", 600)
brand = ROOT / "web/public/brand"
brand.mkdir(parents=True, exist_ok=True)

for name, base, accent in [
    ("svetla", BG, LIME),  # na tmavé pozadí
    ("tmava", INK, PRIMARY),  # na světlé pozadí
    ("jednobarevna", INK, INK),
]:
    (i, four, f), right = outline(manrope, "I4F", 120, 0, 90, -0.02)
    word = f'<path fill="{base}" d="{i}{f}"/><path fill="{accent}" d="{four}"/>'
    (brand / f"i4f-{name}.svg").write_text(svg(right, 96, word, "I4F"))
    full, full_right = outline(inter, "Invest4Future", 28, 7, 130, 0.04)
    body = word + f'<path fill="{base}" d="{"".join(full)}"/>'
    (brand / f"i4f-plna-{name}.svg").write_text(svg(max(right, full_right) + 4, 140, body, "Invest4Future"))

# Favicon: jen „4“ v kruhu, vystředěná podle skutečných obrysů znaku.
glyphs = manrope.getGlyphSet()
bounds = BoundsPen(glyphs)
glyphs[manrope.getBestCmap()[ord("4")]].draw(bounds)
x0, y0, x1, y1 = bounds.bounds
size = 44
k = size / manrope["head"].unitsPerEm
(four,), _ = outline(manrope, "4", size, 32 - (x0 + x1) / 2 * k - 0.5, 32 + (y0 + y1) / 2 * k)
icon = f'<circle cx="32" cy="32" r="32" fill="{INK}"/><path fill="{LIME}" d="{four}"/>'
square = f'<rect width="64" height="64" fill="{INK}"/><path fill="{LIME}" d="{four}"/>'
for target in ("web/public", "minihra/public"):
    (ROOT / target).mkdir(parents=True, exist_ok=True)
    (ROOT / target / "favicon.svg").write_text(svg(64, 64, icon, "I4F"))
(brand / "ikona-ctverec.svg").write_text(svg(64, 64, square, "I4F"))
print("Hotovo:", ", ".join(sorted(p.name for p in brand.glob("*.svg"))))
