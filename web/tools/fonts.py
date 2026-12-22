"""Zmenší písmo Archivo na češtinu a řezy, které web a hra opravdu používají.

Použití:  pip install fonttools brotli && python3 web/tools/fonts.py
Zdroj:    @fontsource-variable/archivo (licence SIL OFL 1.1)
Výstup:   web/design/fonts/archivo-{zaklad,cestina}.woff2
"""

from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "node_modules/@fontsource-variable/archivo"
OUT = ROOT / "web/design/fonts"

BASIC = "".join(map(chr, range(0x20, 0x7F))) + "\u00a0×°§©–—‘’“”„…−€" + "áéíóúýÁÉÍÓÚÝäëöüÄÖÜß"
CZECH = "čďěňřšťůžČĎĚŇŘŠŤŮŽľĺŕĽĹŔ"

OUT.mkdir(parents=True, exist_ok=True)
for source, name, text in [("latin", "zaklad", BASIC), ("latin-ext", "cestina", CZECH)]:
    font = TTFont(SOURCE / f"files/archivo-{source}-wdth-normal.woff2")
    font = instantiateVariableFont(font, {"wght": (400, 800), "wdth": (70, 100)})
    options = Options()
    options.flavor = "woff2"
    options.layout_features = ["kern", "mark", "mkmk", "ccmp", "locl", "tnum", "calt"]
    subsetter = Subsetter(options)
    subsetter.populate(text=text)
    subsetter.subset(font)
    font.flavor = "woff2"
    target = OUT / f"archivo-{name}.woff2"
    font.save(target)
    missing = [c for c in text if ord(c) not in font.getBestCmap()]
    print(f"{target.name}: {target.stat().st_size / 1024:.0f} kB, chybí: {''.join(missing) or 'nic'}")
(OUT / "OFL.txt").write_text((SOURCE / "LICENSE").read_text())
