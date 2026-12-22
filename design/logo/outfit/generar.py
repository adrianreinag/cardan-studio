"""Variantes del logo sobre Outfit SemiBold 600 (SIL OFL).
Uso: python generar.py ruta/a/Outfit-600.ttf   (requiere fonttools, skia-pathops, uharfbuzz)"""
import math, pathlib, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from pathops import Path, op, PathOp
OUT = pathlib.Path(__file__).parent; TTF = sys.argv[1]
K, B = "#1C2B33", "#1238A8"
font = TTFont(TTF); gs = font.getGlyphSet()
hf = hb.Font(hb.Face(hb.Blob.from_file_path(TTF))); buf = hb.Buffer(); buf.add_str("cardan"); buf.guess_segment_properties(); hb.shape(hf, buf)
XH, TOP, L, R, S = 483, 493, 58, 514, 131   # medidas de la n de Outfit 600

def poly(pts):
    p = Path(); q = p.getPen(); q.moveTo(pts[0]); [q.lineTo(a) for a in pts[1:]]; q.closePath(); return p
def circulo(cx, cy, r):
    p = Path(); q = p.getPen(); k = r*.5522848
    q.moveTo((cx+r,cy)); q.curveTo((cx+r,cy+k),(cx+k,cy+r),(cx,cy+r)); q.curveTo((cx-k,cy+r),(cx-r,cy+k),(cx-r,cy))
    q.curveTo((cx-r,cy-k),(cx-k,cy-r),(cx,cy-r)); q.curveTo((cx+k,cy-r),(cx+r,cy-k),(cx+r,cy)); q.closePath(); return p
U = lambda a, b: op(a, b, PathOp.UNION); M = lambda a, b: op(a, b, PathOp.DIFFERENCE)
def glifo(name, dx=0):
    p = Path(); gs[name].draw(TransformPen(p.getPen(glyphSet=gs), (1,0,0,1,dx,0))); return p
def barra(c, ang, ancho, a, b):
    ux, uy = math.cos(ang), math.sin(ang); h = ancho/2
    return poly([(c[0]+ux*t-uy*s*h, c[1]+uy*t+ux*s*h) for t, s in ((a,-1),(b,-1),(b,1),(a,1))])

def n_eje(grados, k, largo, ancho=None, gap=34, facetas=False):
    """Corta el hombro con una recta cuya normal es `grados` y saca el eje por esa normal."""
    a = math.radians(grados); ux, uy = math.cos(a), math.sin(a)
    n = U(glifo("n"), poly([(329,TOP),(R,TOP),(R,306),(450,300),(329,420)]))
    if facetas:
        kin = k - S
        n = U(n, poly([((kin-374*uy)/ux,374), (383,(kin-383*ux)/uy), (400,(kin-383*ux)/uy), (400,390), ((kin-374*uy)/ux,390)]))
    n = M(n, barra((ux*k,uy*k), a, 3000, 0, 2000))
    p1, p2 = ((k-TOP*uy)/ux, TOP), (R, (k-R*ux)/uy)
    c = ((p1[0]+p2[0])/2, (p1[1]+p2[1])/2); cara = math.dist(p1, p2)
    return n, barra(c, a, ancho or cara, gap, gap+(largo or cara))
def n_asiento(largo, ancho, gap=34):
    a = math.radians(45); e = barra((329,306), a, ancho, 60, 186+gap+largo)
    return glifo("n"), M(e, circulo(329,306,187+gap))

def n_recta(corte, largo, gap=34):
    """n de tramos rectos: grosor S constante, ancho de Outfit y hombro cortado a 45°."""
    q = (math.sqrt(2)-1)*S
    n = poly([(L,0),(L,XH),(R-corte,XH),(R,XH-corte),(R,0),(R-S,0),(R-S,XH-corte-q),(R-corte-q,XH-S),(L+S,XH-S),(L+S,0)])
    cara = corte*math.sqrt(2)
    return n, barra((R-corte/2, XH-corte/2), math.radians(45), cara, gap, gap+(largo or cara))

k45 = 870/math.sqrt(2)
V = {
 "R1": ("n recta, proporciones de P6", *n_recta(164, 145)),
 "R2": ("n recta, rombo cuadrado", *n_recta(140, 0)),
 "R3": ("n recta, corte pequeño", *n_recta(110, 0)),
 "O0": ("Outfit sin tocar", glifo("n"), None),
 "O1": ("n original, eje con asiento curvo", *n_asiento(150, 160)),
 "O2": ("Corte a 45°, rombo", *n_eje(45, k45, 0)),
 "O3": ("Corte a 45°, barra larga", *n_eje(45, k45, 230, S)),
 "O4": ("Salida a 30°, bloque", *n_eje(30, 605, 0)),
 "O5": ("Salida a 30°, barra larga", *n_eje(30, 605, 240, S)),
 "O6": ("Corte grande, facetas dentro y fuera", *n_eje(45, 826/math.sqrt(2), 200, 200, facetas=True)),
}
def d(p, dx=0):
    s = SVGPathPen(gs, lambda v: f"{v:.1f}".rstrip("0").rstrip(".")); p.draw(TransformPen(s, (1,0,0,-1,dx,0))); return s.getCommands()
def svg(ps, m=0):
    bs = [(p.bounds, dx) for p, dx, _ in ps]
    x0, x1 = min(b[0]+x for b,x in bs)-m, max(b[2]+x for b,x in bs)+m; y0, y1 = min(b[1] for b,_ in bs)-m, max(b[3] for b,_ in bs)+m
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.1f} {-y1:.1f} {x1-x0:.1f} {y1-y0:.1f}">' + "".join(f'<path fill="{c}" d="{d(p,x)}"/>' for p,x,c in ps) + '</svg>', y1-y0
pal, ico = {}, {}
for k, (_, n, e) in V.items():
    x, ps = 0, []
    for i, (g, pos) in enumerate(zip(buf.glyph_infos, buf.glyph_positions)):
        nm = font.getGlyphName(g.codepoint)
        ps.append((n if nm == "n" else glifo(nm), x+pos.x_offset, K))
        if nm == "n" and e: ps.append((e, x, B))
        x += pos.x_advance
    pal[k] = svg(ps); ico[k] = svg([(n,0,K)]+([(e,0,B)] if e else []))
    (OUT/f"{k}-palabra.svg").write_text(pal[k][0]); (OUT/f"{k}-simbolo.svg").write_text(ico[k][0])
U_ = lambda t, px: t[0].replace("<svg ", f'<svg style="height:{t[1]*px/1000:.1f}px;width:auto;display:block;flex:none" ')
css = """body{font:15px/1.45 system-ui;margin:40px;color:#1C2B33;background:#fff}h1{margin:0 0 28px}.g{display:grid;grid-template-columns:1fr 1fr;gap:22px}figure{margin:0;background:#f4f6f7}.c{height:210px;display:flex;align-items:center;justify-content:center}.r{display:flex;align-items:center;gap:22px;padding:14px 22px;border-top:1px solid #dde3e5}.r b{margin-right:auto}.o{background:#1C2B33;padding:12px 16px}.o [fill="#1C2B33"]{fill:#fff}.o [fill="#1238A8"]{fill:#7F9BFF}"""
def lamina(archivo, titulo, claves):
    h = f'<!doctype html><html lang="es"><meta charset="utf-8"><title>{titulo}</title><style>{css}</style><h1>{titulo}</h1><div class=g>'
    for k in claves:
        h += f'<figure><div class=c>{U_(pal[k],165)}</div><div class=r><b>{k}. {V[k][0]}</b>{U_(pal[k],34)}{U_(ico[k],62)}{U_(ico[k],25)}<span class=o>{U_(pal[k],34)}</span></div></figure>'
    (OUT/archivo).write_text(h+"</div>")
lamina("lamina.html", "Cardan: variantes sobre Outfit SemiBold 600", [k for k in V if k[0] == "O"])
lamina("lamina-n-recta.html", "Cardan: Outfit 600 con la n recta", ["R1","R2","R3","O2"])
