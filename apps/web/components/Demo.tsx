"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { boli } from "../lib/fuentes";
import styles from "./Demo.module.css";

/** El turno marca cuándo se subraya un dato y cuándo aparece su fila. */
const turno = (n: number) => ({ "--turno": n }) as CSSProperties;

/** Dato del original que acaba en la fila con el mismo turno. */
function Dato({ n, children }: { n: number; children: ReactNode }) {
  return (
    <mark className={styles.dato} style={turno(n)}>
      {children}
    </mark>
  );
}

const ONDA = [
  3, 5, 9, 14, 8, 18, 24, 16, 10, 20, 27, 19, 12, 6, 4, 11, 22, 28, 17, 13, 21,
  25, 15, 7, 4, 3, 9, 19, 26, 20, 12, 16, 23, 14, 8, 5, 10, 17, 11, 6, 3,
];

type Fila = { etiqueta: string; valor: string; detalle?: string };

type Caso = {
  id: string;
  boton: string;
  original: ReactNode;
  destino: string;
  filas: Fila[];
  aviso: string;
};

const CASOS: Caso[] = [
  {
    id: "albaran",
    boton: "Un albarán",
    original: (
      <div className={styles.papel}>
        <div className={styles.papelCabecera}>
          <strong>Mobiliario Ortega</strong>
          <span>Albarán 20418</span>
        </div>
        <table className={styles.papelTabla}>
          <thead>
            <tr>
              <th scope="col">Cant.</th>
              <th scope="col">Artículo</th>
              <th scope="col">Revisión</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>40</td>
              <td>Silla operativa</td>
              <td>
                <Dato n={0}>faltan 2</Dato>
              </td>
            </tr>
            <tr>
              <td>20</td>
              <td>Mesa 160 cm</td>
              <td>
                <Dato n={1}>ok</Dato>
              </td>
            </tr>
            <tr>
              <td>20</td>
              <td>Cajonera</td>
              <td>
                <Dato n={2}>1 golpeada</Dato>
              </td>
            </tr>
          </tbody>
        </table>
        <p className={styles.papelFirma}>
          <span>Recibido</span>
          <Dato n={3}>14/12, Luis</Dato>
        </p>
      </div>
    ),
    destino: "En tu programa de almacén",
    filas: [
      { etiqueta: "38 de 40", valor: "Silla operativa", detalle: "Faltan 2" },
      { etiqueta: "20 de 20", valor: "Mesa 160 cm", detalle: "Completo" },
      { etiqueta: "19 de 20", valor: "Cajonera", detalle: "1 dañada" },
      { etiqueta: "Recibido", valor: "14 de diciembre, Luis" },
    ],
    aviso:
      "La reclamación al proveedor ya está escrita. Revísala y envíala.",
  },
  {
    id: "audio",
    boton: "Un audio",
    original: (
      <div className={styles.audio}>
        <div className={styles.audioPista} aria-hidden="true">
          <svg viewBox="0 0 16 18" width="16" height="18">
            <path d="M0 0 16 9 0 18Z" fill="currentColor" />
          </svg>
          <span className={styles.onda}>
            {ONDA.map((alto, i) => (
              <i key={i} style={{ height: alto }} />
            ))}
          </span>
          <span>0:19</span>
        </div>
        <blockquote className={styles.audioTexto}>
          Salgo ahora de <Dato n={0}>Envases Duero</Dato>. Quieren renovar, pero
          necesitan precio para{" "}
          <Dato n={1}>40.000 unidades al mes</Dato>. La que decide es{" "}
          <Dato n={2}>Marina, la jefa de compras</Dato>. He quedado en mandarle{" "}
          <Dato n={3}>la oferta antes del jueves</Dato>.
        </blockquote>
      </div>
    ),
    destino: "En la ficha del cliente",
    filas: [
      { etiqueta: "Cliente", valor: "Envases Duero, renovación" },
      { etiqueta: "Volumen", valor: "40.000 unidades al mes" },
      { etiqueta: "Decide", valor: "Marina, jefa de compras" },
      { etiqueta: "Tarea", valor: "Enviar oferta", detalle: "Miércoles" },
    ],
    aviso:
      "La última oferta era para 25.000 unidades. Hay que recalcular el precio.",
  },
  {
    id: "correo",
    boton: "Un correo",
    original: (
      <div className={styles.correo}>
        <p className={styles.correoCabecera}>
          <strong>Compras, Grupo Alcor</strong>
          <span>Asunto: repetir pedido</span>
        </p>
        <p>
          Buenos días: necesitamos repetir{" "}
          <Dato n={0}>el pedido de marzo</Dato>, pero con{" "}
          <Dato n={1}>200 unidades más de la AX-20</Dato> y{" "}
          <Dato n={2}>sin la AX-35</Dato>, que ya no la usamos.
        </p>
        <p>
          La entrega, esta vez,{" "}
          <Dato n={3}>en la nave de Getafe y antes del día 15</Dato>.
        </p>
        <p>Un saludo</p>
      </div>
    ),
    destino: "En tu programa de pedidos",
    filas: [
      { etiqueta: "350 uds.", valor: "AX-28", detalle: "Como en marzo" },
      { etiqueta: "800 uds.", valor: "AX-20", detalle: "200 más" },
      { etiqueta: "0 uds.", valor: "AX-35", detalle: "Fuera" },
      { etiqueta: "Entrega", valor: "Nave de Getafe", detalle: "Antes del 15" },
    ],
    aviso:
      "De la AX-20 quedan 650 en almacén. Faltan 150 para servirlo completo.",
  },
];

export function Demo() {
  const [activo, setActivo] = useState(0);
  const botones = useRef<(HTMLButtonElement | null)[]>([]);
  const caso = CASOS[activo]!;
  const seccion = useRef<HTMLElement>(null);

  // El subrayado espera a que el ejemplo esté en pantalla.
  useEffect(() => {
    const el = seccion.current!;
    const vista = new IntersectionObserver(
      ([e]) => {
        if (!e!.isIntersecting) return;
        el.removeAttribute("data-espera");
        vista.disconnect();
      },
      { rootMargin: "0px 0px -45% 0px" },
    );
    el.setAttribute("data-espera", "");
    vista.observe(el);
    return () => vista.disconnect();
  }, []);

  function alPulsarTecla(e: KeyboardEvent) {
    const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    const siguiente = (activo + paso + CASOS.length) % CASOS.length;
    setActivo(siguiente);
    botones.current[siguiente]?.focus();
  }

  return (
    <section
      ref={seccion}
      className={`${styles.demo} ${boli.variable}`}
      aria-label="Ejemplos de lo que hacemos"
    >
      <div
        id="demo-panel"
        role="tabpanel"
        aria-labelledby={`demo-${caso.id}`}
        className={styles.panel}
      >
        <div className={styles.llega}>
          <h2 className={styles.rotulo}>Te llega así</h2>
          <div key={caso.id} className={styles.original}>
            {caso.original}
          </div>
        </div>

        <div className={styles.queda}>
          <h2 className={styles.rotulo}>Te queda así</h2>
          <div key={caso.id} className={styles.resultado}>
            <p className={styles.destino}>{caso.destino}</p>
            <dl className={styles.filas}>
              {caso.filas.map((fila, i) => (
                <div key={fila.valor} className={styles.fila} style={turno(i)}>
                  <dt>{fila.etiqueta}</dt>
                  <dd>
                    {fila.valor}
                    {fila.detalle && <span>{fila.detalle}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className={styles.aviso} style={turno(caso.filas.length)}>
              {caso.aviso}
            </p>
          </div>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Qué te llega"
        className={styles.selector}
        onKeyDown={alPulsarTecla}
      >
        {CASOS.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              botones.current[i] = el;
            }}
            id={`demo-${c.id}`}
            type="button"
            role="tab"
            aria-selected={i === activo}
            aria-controls="demo-panel"
            tabIndex={i === activo ? 0 : -1}
            onClick={() => setActivo(i)}
          >
            {c.boton}
          </button>
        ))}
      </div>
    </section>
  );
}
