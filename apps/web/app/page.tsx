import type { Metadata } from "next";
import Link from "next/link";
import { Contacto } from "../components/Contacto";
import { Demo } from "../components/Demo";
import { EMPRESA } from "../lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  description:
    "Cardan es un estudio que construye productos de software e IA para empresas y ofrece consultoría. Empezamos por un asistente de WhatsApp para negocios.",
};

const PASOS = [
  {
    titulo: "Nos cuentas qué te quita tiempo",
    texto:
      "Una conversación corta y sin compromiso. Enséñanos el papel, la hoja de cálculo o los mensajes, tal como están.",
  },
  {
    titulo: "Te decimos si merece la pena",
    texto: "Y si no la merece, también. Ahí se acaba y no te cuesta nada.",
  },
  {
    titulo: "Te damos un precio antes de empezar",
    texto:
      "Qué vamos a hacer, con qué herramientas y cuánto cuesta. Si te encaja, nos ponemos.",
  },
] as const;

const NOES = [
  "Si lo haces dos veces al mes, sigue haciéndolo a mano.",
  "Si tu programa ya lo hace, te enseñamos dónde está el botón.",
  "Si un fallo sale caro y nadie va a revisarlo, mejor que lo haga una persona.",
] as const;

export default function Home() {
  return (
    <>
      <section className={`contenedor ${styles.hero}`}>
        <h1 className={styles.titular}>
          Software e IA que tu empresa puede usar el lunes por la mañana.
        </h1>
        <div className={styles.presentacion}>
          <p>
            Repasar albaranes, preparar pedidos, contestar a clientes, pasar
            datos de un sitio a otro. Montamos herramientas que le quitan ese
            trabajo a tu equipo.
          </p>
          <a className="boton" href={`mailto:${EMPRESA.email}`}>
            Escríbenos
          </a>
        </div>
      </section>

      <Demo />

      <section
        className={`contenedor ${styles.consultoria}`}
        aria-labelledby="consultoria"
      >
        <div className={styles.consultoriaIntro}>
          <h2 id="consultoria">
            Lo tuyo será distinto. <span>Lo vemos contigo.</span>
          </h2>
          <p>
            Los de arriba son ejemplos. Si en tu empresa hay una tarea que se
            repite, así trabajamos:
          </p>
        </div>
        <ol className={styles.pasos}>
          {PASOS.map((paso) => (
            <li key={paso.titulo}>
              <h3>{paso.titulo}</h3>
              <p>{paso.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Todo el bloque es un enlace: por eso puede ir en azul. */}
      <Link href="/chatbot" className={styles.producto}>
        <span className={`contenedor ${styles.productoFila}`}>
          <span className={styles.productoTexto}>
            <span className={styles.productoNombre}>Cardan Chatbot</span>
            <span className={styles.productoTitular}>
              Tu WhatsApp contesta aunque estés cerrado
            </span>
            <span className={styles.productoResumen}>
              Atiende a tus clientes, recoge citas y pedidos, y tú los confirmas
              con un toque. 19,99 € al mes, sin permanencia.
            </span>
            <span className={styles.productoBoton}>Ver cómo funciona</span>
          </span>
          <span className={styles.chat} aria-hidden="true">
            <span className={styles.recibido}>
              Hola! Tenéis hueco para corte y color el sábado?
            </span>
            <span className={styles.enviado}>
              Hola, Marta. El sábado tenemos libre a las 10:00, a las 12:30 y a
              las 17:00. ¿Cuál te viene mejor?
            </span>
            <span className={styles.recibido}>A las 12:30</span>
          </span>
        </span>
      </Link>

      <section className={styles.noes} aria-labelledby="noes">
        <div className="contenedor">
          <h2 id="noes">Cuándo te diremos que no</h2>
          <ul>
            {NOES.map((no) => (
              <li key={no}>{no}</li>
            ))}
          </ul>
        </div>
      </section>

      <Contacto
        titulo="Cuéntanos qué tarea te gustaría dejar de hacer"
        texto="Te respondemos nosotros, por correo y en español."
      />
    </>
  );
}
