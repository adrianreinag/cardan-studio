"""Genera los SVG de la segunda tanda de logo y la lámina de comparación."""
import math, pathlib
OUT = pathlib.Path(__file__).parent
K, B = "#1C2B33", "#1238A8"
R2 = math.sqrt(2)
f = lambda v: f"{v:.2f}".rstrip("0").rstrip(".")
def poly(pts, c=K): return f'<path fill="{c}" d="M' + "L".join(f"{f(x)} {f(y)}" for x, y in pts) + 'Z"/>'
def mv(s, x, y=0): return f'<g transform="translate({f(x)} {f(y)})">{s}</g>'
def svg(body, x, y, w, h): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{f(x)} {f(y)} {f(w)} {f(h)}">{body}</svg>'
def ring(cx, r, s, a0, a1):
    m = r - s/2; p = lambda a: (cx+m*math.cos(math.radians(a)), 50+m*math.sin(math.radians(a)))
    (x0,y0),(x1,y1) = p(a0), p(a1); big = int(abs(a1-a0) > 180)
    return f'<path fill="none" stroke="{K}" stroke-width="{f(s)}" d="M{f(x0)} {f(y0)}A{f(m)} {f(m)} 0 {big} 1 {f(x1)} {f(y1)}"/>'
def circ(cx, r, s): return f'<circle fill="none" stroke="{K}" stroke-width="{f(s)}" cx="{f(cx)}" cy="50" r="{f(r-s/2)}"/>'

def n(w, s, ch, doble=False, pie=0, c=K):
    """n con el hombro cortado a 45° y grosor constante s."""
    p = [(0,0),(w-ch,0),(w,ch),(w,100)]
    p += [(w-s+pie,100),(w-s,100-pie)] if pie else [(w-s,100)]
    p += [(w-s,ch+(R2-1)*s),(w-ch-(R2-1)*s,s)]
    p += [(s+14,s),(s,s+14)] if doble else [(s,s)]
    return poly(p+[(s,100),(0,100)], c)

# Piezas de color. g = separación
def relleno(w, s, ch, g):
    x0, x1, y0 = s+g, w-s-g, s+g; k = w-ch-(s+g)*R2
    return poly([(x0,y0),(k+y0,y0),(x1,x1-k),(x1,100),(x0,100)], B)
def esquina(w, ch, g):
    k = w-ch+g*R2; return poly([(k,0),(w,0),(w,w-k)], B)
def eje(w, ch, g, l):
    a, b = g/R2, (g+l)/R2
    return poly([(w-ch+a,-a),(w-ch+b,-b),(w+b,ch-b),(w+a,ch-a)], B)

def palabra(s, wn, ch, gap, doble=False, extra=None):
    R = 51; x = 0; o = ""
    o += mv(ring(R,R,s,42,318), x); x += 2*R-9+gap*.35
    a = circ(R,R,s)+poly([(2*R-s,0),(2*R,0),(2*R,100),(2*R-s,100)])
    o += mv(a, x); x += 2*R+gap
    r = poly([(0,0),(s,0),(s,100),(0,100)])+ring(R,R,s,180,292)
    o += mv(r, x); x += R+R*math.cos(math.radians(292))+gap*.45
    o += mv(circ(R,R,s)+poly([(2*R-s,-34),(2*R,-34),(2*R,100),(2*R-s,100)]), x); x += 2*R+gap*.65
    o += mv(a, x); x += 2*R+gap
    o += mv(n(wn,s,ch,doble)+(extra or ""), x); x += wn
    return o, x

L, M = {}, {}
def W(k, *a, der=0, arr=36, **kw):
    b, w = palabra(*a, **kw); L[k] = svg(b, -2, -arr, w+4+der, 102+arr)
W("P1", 26, 92, 34, 11, doble=True)
W("P2", 25, 92, 36, 12)
W("P3", 19, 90, 34, 15)
W("P4", 22, 96, 36, 13, extra=relleno(96,22,36,8))
W("P5", 22, 96, 50, 13, extra=esquina(96,50,7))
W("P6", 22, 92, 34, 13, extra=eje(92,34,7,30), der=27)

s = 28
M["N1"] = svg(n(100,s,34), 0,0,100,100)
M["N2"] = svg(n(100,s,34)+relleno(100,s,34,8), 0,0,100,100)
M["N3"] = svg(n(100,s,50)+esquina(100,50,8), 0,0,100,100)
M["N4"] = svg(n(100,s,36)+eje(100,36,8,36), 0,-31.1,131.1,131.1)
u = n(100,s,34,pie=12)
M["N5"] = svg(u+f'<g transform="rotate(180 68 68)">{n(100,s,34,pie=12,c=B)}</g>', 0,0,136,136)

def giro(p): return "".join(f'<g transform="rotate({90*i} 50 50)">{poly(p)}</g>' for i in range(4))
M["S1"] = svg(giro([(20,0),(60,0),(60,32),(0,32),(0,20)]), 0,0,100,100)
M["S2"] = svg(giro([(0,0),(46,0),(46,30),(30,46),(0,46)][0:0] or [(22,0),(46,0),(46,28),(28,46),(0,46),(0,22)]), 0,0,100,100)
t = 26
X = [(0,0),(t,0),(50,50-t),(100-t,0),(100,0),(100,t),(50+t,50),(100,100-t),(100,100),(100-t,100),(50,50+t),(t,100),(0,100),(0,100-t),(50-t,50),(0,t)]
M["S3"] = svg(f'<path fill-rule="evenodd" fill="{K}" d="M'+"L".join(f"{x} {y}" for x,y in X)+'ZM50 38L62 50L50 62L38 50Z"/>', 0,0,100,100)
g = 11
M["S4"] = svg(poly([(0,100-t-6),(0,100),(t+6,100),(100,t+6),(100,0),(100-t-6,0)])
  + poly([(0,0),(t+6,0),(50+-g/2-0.5,50-t+7-g),(50-t+7-g,50-g/2-.5),(0,t+6)])
  + poly([(100,100),(100-t-6,100),(50+g/2+.5,50+t-7+g),(50+t-7+g,50+g/2+.5),(100,100-t-6)]), 0,0,100,100)
def disco(d, i): return svg(f'<mask id="{i}"><rect width="100" height="100" fill="#fff"/><path d="{d}" fill="none" stroke="#000" stroke-width="12"/></mask><circle cx="50" cy="50" r="50" fill="{K}" mask="url(#{i})"/>', 0,0,100,100)
M["S5"] = disco("M-5 66H34L66 34H105", "m5")
M["S6"] = disco("M-5 62H46L104 4", "m6")
h = 32; q = h*(R2-1)
M["S7"] = svg(poly([(0,14),(52-4,14),(52-4-q,14+h),(0,14+h)])+poly([(52+5,14+2),(100,59),(100,59+h*R2-0),(52+5-q-1,14+h+3)]), 0,2,100,100)
M["S8"] = svg(poly([(0,0),(44,0),(44-h*(R2-1),h),(0,h)])+poly([(52,4),(96,48),(68-h*0+0,96-h-4+1.5),(35.5,h+0)][:2]+[(96-h,48+q),(52-q,4+h)])+poly([(100,56),(100,100),(100-h,100),(100-h,56+q)]), 0,0,100,100)

for k, v in {**L, **M}.items(): (OUT/f"{k}.svg").write_text(v)

NOM = {"P1":"C8 fiel","P2":"Corte limpio","P3":"Menos peso","P4":"Eje en el hueco","P5":"Eje en la esquina","P6":"Eje que sale",
"N1":"n sola","N2":"Eje en el hueco","N3":"Eje en la esquina","N4":"Eje que sale","N5":"Dos horquillas",
"S1":"A8, molinete","S2":"A8, cuadrantes","S3":"A2, cruceta girada","S4":"A2, ejes cruzados","S5":"A5, doble quiebro","S6":"A5, un quiebro","S7":"A4, dos barras","S8":"A4, tres tramos"}
import re
def inl(k, h):
    v = M.get(k) or L[k]; inl.i += 1
    v = re.sub(r'm([56])(?=["\)])', rf'm\1_{inl.i}', v)
    return v.replace("<svg ", f'<svg style="height:{h}px;width:auto;display:block" ')
inl.i = 0
css = """body{font:15px/1.45 system-ui;margin:40px;color:#1C2B33;background:#fff}h1{margin:0}h2{margin:44px 0 14px}.g{display:grid;gap:20px}.g3{grid-template-columns:repeat(3,1fr)}.g5{grid-template-columns:repeat(5,1fr)}.g4{grid-template-columns:repeat(4,1fr)}figure{margin:0;background:#f4f6f7;padding:26px 22px 14px}.c{display:grid;place-items:center;min-height:130px}figcaption{display:flex;align-items:center;gap:12px;margin-top:16px;font-weight:600}figcaption i{margin-left:auto}.l{display:flex;align-items:center;gap:14px}.o{background:#1C2B33}.o path[fill="#1C2B33"]{fill:#fff}.o path[fill="#1238A8"]{fill:#7F9BFF}.o [stroke="#1C2B33"]{stroke:#fff}"""
fig = lambda k, h, peq: f'<figure><div class=c>{inl(k,h)}</div><figcaption>{k}. {NOM[k]}' + (f'<i></i>{inl(k,32)}{inl(k,16)}' if peq else '') + '</figcaption></figure>'
html = f'<!doctype html><html lang="es"><meta charset="utf-8"><title>Cardan: segunda tanda</title><style>{css}</style><h1>Cardan: segunda tanda de logo</h1>'
html += '<h2>La palabra</h2><div class="g g3">' + "".join(fig(k,66,0) for k in L) + '</div>'
html += '<h2>La «n» como símbolo</h2><div class="g g5">' + "".join(fig(k,110,1) for k in M if k[0]=="N") + '</div>'
html += '<h2>Símbolos aparte</h2><div class="g g4">' + "".join(fig(k,110,1) for k in M if k[0]=="S") + '</div>'
html += '<h2>Símbolo junto a la palabra</h2><div class="g g4">' + "".join(f'<figure><div class="c l" style="display:flex;justify-content:center;min-height:70px">{inl(k,38)}{inl("P2",36)}</div><figcaption>{k} con P2</figcaption></figure>' for k in M if k[0]=="S") + '</div>'
html += '<h2>Sobre fondo oscuro</h2><div class="g g3">' + "".join(f'<figure class=o><div class=c>{inl(k,60)}</div></figure>' for k in ("P4","P5","P6")) + '</div>'
(OUT/"lamina.html").write_text(html)
