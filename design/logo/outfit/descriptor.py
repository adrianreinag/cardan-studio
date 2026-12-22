"""Logo con descriptor. Uso: python descriptor.py Outfit-600.ttf Archivo-500.ttf"""
import re, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from generar import OUT
FIN = OUT.parent/"final"; TXT = "Software e IA para empresas"; TTF = sys.argv[2]
f = TTFont(TTF); gs = f.getGlyphSet(); hf = hb.Font(hb.Face(hb.Blob.from_file_path(TTF)))
b = hb.Buffer(); b.add_str(TXT); b.guess_segment_properties(); hb.shape(hf, b)
ancho = sum(p.x_advance for p in b.glyph_positions)
vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', (FIN/"cardan-logo.svg").read_text())[1].split()]
esc = 3100/ancho; x = 26; y = 360; out = ""   # del borde de la c a la pata de la n
for g, p in zip(b.glyph_infos, b.glyph_positions):
    s = SVGPathPen(gs, lambda v: f"{v:.1f}"); gs[f.getGlyphName(g.codepoint)].draw(TransformPen(s, (esc,0,0,-esc,x+p.x_offset*esc,y))); out += s.getCommands(); x += p.x_advance*esc
for suf, c in (("", "#1C2B33"), ("-negativo", "#FFFFFF")):
    t = (FIN/f"cardan-logo{suf}.svg").read_text()
    t = re.sub(r'viewBox="[^"]+"', f'viewBox="{vb[0]} {vb[1]} {vb[2]} {vb[3]+430}"', t).replace("</svg>", f'<path fill="{c}" d="{out}"/></svg>')
    (FIN/f"cardan-logo-descriptor{suf}.svg").write_text(t)
