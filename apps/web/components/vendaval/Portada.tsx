"use client";

import { useEffect, useRef } from "react";
import { boli } from "../../lib/fuentes";
import { EMPRESA } from "../../lib/site";
import styles from "./Portada.module.css";

/** Portada: el papeleo entra revuelto y, al bajar, queda en su sitio. */
export function Portada() {
  const seccion = useRef<HTMLElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sec = seccion.current!;
    const can = lienzo.current!;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fin = new AbortController();
    const { signal } = fin;

    async function empezar() {
      const fuente = getComputedStyle(document.body).fontFamily;
      const fuenteBoli = boli.style.fontFamily;
      const [{ crearVendaval }] = await Promise.all([
        import("./escena"),
        document.fonts.load(`400 40px ${fuenteBoli}`).catch(() => []),
        document.fonts.load(`600 40px ${fuente}`).catch(() => []),
      ]);
      if (signal.aborted) return;

      const escena = crearVendaval(can, { fuente, fuenteBoli, quieto });
      // Sin WebGL2 queda el fondo grafito con el titular.
      if (!escena) return;
      signal.addEventListener("abort", () => escena.destruir());

      // Si la gráfica se cae, se queda el fondo liso en vez de un lienzo roto.
      can.addEventListener(
        "webglcontextlost",
        () => {
          escena.activar(false);
          delete can.dataset.listo;
        },
        { signal },
      );

      const alBajar = () => {
        const recorrido = sec.offsetHeight - window.innerHeight;
        const p =
          recorrido > 0
            ? Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / recorrido))
            : 0;
        escena.avance(p);
        sec.toggleAttribute("data-en-orden", p > 0.42);
      };
      if (!quieto) {
        window.addEventListener("scroll", alBajar, { passive: true, signal });
        alBajar();
        sec.addEventListener(
          "pointermove",
          (e) => {
            if (e.pointerType !== "mouse") return;
            const r = can.getBoundingClientRect();
            escena.puntero([
              ((e.clientX - r.left) / r.width) * 2 - 1,
              1 - ((e.clientY - r.top) / r.height) * 2,
            ]);
          },
          { signal },
        );
        sec.addEventListener("pointerleave", () => escena.puntero(null), { signal });
      }

      const tam = new ResizeObserver(() => escena.medir());
      tam.observe(can);
      const vista = new IntersectionObserver(([e]) =>
        escena.activar(e!.isIntersecting),
      );
      vista.observe(sec);
      signal.addEventListener("abort", () => {
        tam.disconnect();
        vista.disconnect();
      });
      escena.medir();
      can.dataset.listo = "";
    }

    empezar().catch(console.error);
    return () => {
      delete can.dataset.listo;
      fin.abort();
    };
  }, []);

  return (
    <section ref={seccion} className={styles.portada} data-cabecera="oscura">
      <div className={styles.fija}>
        <canvas ref={lienzo} className={styles.lienzo} aria-hidden="true" />
        <div className={`contenedor ${styles.textos}`}>
          <div className={styles.primero}>
            <h1>Software e IA que tu empresa puede usar el lunes por la mañana.</h1>
            <div className={styles.presentacion}>
              <p>
                Repasar albaranes, preparar pedidos, contestar a clientes, pasar
                datos de un sitio a otro. Montamos herramientas que le quitan ese
                trabajo a tu equipo.
              </p>
              <a className="boton boton--claro" href={`mailto:${EMPRESA.email}`}>
                Escríbenos
              </a>
            </div>
          </div>
          <p className={styles.segundo}>
            Entran papeles, audios y correos. Salen datos en su sitio.
          </p>
        </div>
      </div>
    </section>
  );
}
