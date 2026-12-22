"""Exporta el logo definitivo (R1). Uso: python cerrar.py ruta/a/Outfit-600.ttf"""
import pathlib
from generar import V, buf, font, glifo, d, K, B
FIN = pathlib.Path(__file__).parent.parent/"final"; FIN.mkdir(exist_ok=True)
_, n, e = V["R1"]
x, letras, eje = 0, "", ""
for g, pos in zip(buf.glyph_infos, buf.glyph_positions):
    nm = font.getGlyphName(g.codepoint)
    letras += d(n if nm == "n" else glifo(nm), x+pos.x_offset)
    if nm == "n": eje, fin = d(e, x), x+e.bounds[2]
    x += pos.x_advance
VB = f"26 -723 {fin-26:.1f} 733"
def esc(nombre, vb, a, b, ca, cb): (FIN/nombre).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><path fill="{ca}" d="{a}"/><path fill="{cb}" d="{b}"/></svg>\n')
bb = e.bounds; SB = f"58 {-bb[3]:.1f} {bb[2]-58:.1f} {bb[3]:.1f}"
for suf, ca, cb in (("", K, B), ("-negativo", "#FFFFFF", "#7F9BFF"), ("-grafito", K, K), ("-blanco", "#FFFFFF", "#FFFFFF")):
    esc(f"cardan-logo{suf}.svg", VB, letras, eje, ca, cb); esc(f"cardan-simbolo{suf}.svg", SB, d(n), d(e), ca, cb)
# Versión pequeña, dibujada sobre una rejilla de 32: bordes enteros y rendija doble.
N32, E32 = "M2 10H14L22 18V30H16V20.5L11.5 16H8V30H2Z", "M16 8L22 2L30 10L24 16Z"
(FIN/"favicon.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><style>.n{{fill:{K}}}.e{{fill:{B}}}@media (prefers-color-scheme:dark){{.n{{fill:#fff}}.e{{fill:#7F9BFF}}}}</style><path class="n" d="{N32}"/><path class="e" d="{E32}"/></svg>\n')
(FIN/"apple-icon.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 52 52"><path fill="#fff" d="M-10-10h52v52h-52z"/><path fill="{K}" d="{N32}"/><path fill="{B}" d="{E32}"/></svg>\n')
(FIN.parents[2]/"apps/web/components/Logo.tsx").write_text(f'''/**
 * Logotipo de Cardan. Trazados generados por design/logo/outfit/cerrar.py:
 * no los edites a mano. Los colores salen de --logo-letras y --logo-eje.
 */
export function Logo({{ className }}: {{ className?: string }}) {{
  return (
    <svg
      className={{className}}
      viewBox="{VB}"
      role="img"
      aria-label="Cardan"
    >
      <path
        fill="var(--logo-letras)"
        d="{letras}"
      />
      <path fill="var(--logo-eje)" d="{eje}" />
    </svg>
  );
}}
''')
