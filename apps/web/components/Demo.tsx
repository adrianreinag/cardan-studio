"use client";

import { Reenie_Beanie } from "next/font/google";
import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import styles from "./Demo.module.css";

const boli = Reenie_Beanie({
  weight: "400",
  subsets: ["latin"],
  variable: "--fuente-boli",
});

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
          <strong>Suministros Ortega</strong>
          <span>Albarán</span>
        </div>
        <table className={styles.papelTabla}>
          <thead>
            <tr>
              <th scope="col">Cant.</th>
              <th scope="col">Artículo</th>
              <th scope="col">Precio</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>6</td>
              <td>
                <Dato n={0}>tornillo 4x40</Dato>
              </td>
              <td>4,20</td>
            </tr>
            <tr>
              <td>12</td>
              <td>
                <Dato n={1}>silicona blanca</Dato>
              </td>
              <td>3,95</td>
            </tr>
            <tr>
              <td>10</td>
              <td>
                <Dato n={2}>cinta carrocero</Dato>
              </td>
              <td>2,10</td>
            </tr>
          </tbody>
        </table>
        <p className={styles.papelTotal}>
          <span>Total</span>
          <Dato n={3}>96,30 €</Dato>
        </p>
      </div>
    ),
    destino: "En tu programa de compras",
    filas: [
      { etiqueta: "6 cajas", valor: "Tornillo 4x40", detalle: "25,20 €" },
      { etiqueta: "12 uds.", valor: "Silicona blanca", detalle: "47,40 €" },
      { etiqueta: "10 uds.", valor: "Cinta de carrocero", detalle: "21,00 €" },
      { etiqueta: "Suma", valor: "Total de las líneas", detalle: "93,60 €" },
    ],
    aviso:
      "En el papel pone 96,30 € y las líneas suman 93,60 €. Revísalo antes de pagar.",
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
          <span>0:48</span>
        </div>
        <blockquote className={styles.audioTexto}>
          Hola, soy <Dato n={0}>Paco, el de la calle Olmo 14</Dato>. Mira, que{" "}
          <Dato n={1}>el grifo del baño pequeño gotea</Dato> otra vez. Y ya que
          vienes, <Dato n={2}>mírame el termo</Dato>, que tarda mucho en
          calentar. <Dato n={3}>El jueves mejor por la tarde</Dato>, que por la
          mañana no hay nadie.
        </blockquote>
      </div>
    ),
    destino: "En tu agenda de avisos",
    filas: [
      { etiqueta: "Cliente", valor: "Paco, calle Olmo 14" },
      { etiqueta: "Avería", valor: "Grifo del baño pequeño: gotea" },
      { etiqueta: "Revisar", valor: "Termo: tarda en calentar" },
      { etiqueta: "Cuándo", valor: "Jueves por la tarde" },
    ],
    aviso:
      "Dice que gotea «otra vez». Mira si la reparación anterior sigue en garantía.",
  },
  {
    id: "correo",
    boton: "Un correo",
    original: (
      <div className={styles.correo}>
        <p className={styles.correoCabecera}>
          <strong>Toñi, Bar La Esquina</strong>
          <span>Asunto: pedido</span>
        </p>
        <p>
          Buenas, me pones <Dato n={0}>lo de siempre</Dato> pero con{" "}
          <Dato n={1}>dos cajas más de tónica</Dato>. Y esta semana{" "}
          <Dato n={2}>quita la cerveza sin</Dato>, que me sobra.
        </p>
        <p>
          Lo necesito <Dato n={3}>antes del viernes</Dato>, que hay partido.
        </p>
        <p>Gracias guapo</p>
      </div>
    ),
    destino: "En tu lista de pedidos",
    filas: [
      { etiqueta: "3 cajas", valor: "Refresco de cola", detalle: "Como siempre" },
      { etiqueta: "4 cajas", valor: "Tónica", detalle: "2 más" },
      { etiqueta: "0 cajas", valor: "Cerveza sin alcohol", detalle: "Esta semana no" },
      { etiqueta: "Entrega", valor: "Jueves, como tarde" },
    ],
    aviso: "«Lo de siempre» sale de su último pedido. Dale el visto bueno y listo.",
  },
];

export function Demo() {
  const [activo, setActivo] = useState(0);
  const botones = useRef<(HTMLButtonElement | null)[]>([]);
  const caso = CASOS[activo]!;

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
