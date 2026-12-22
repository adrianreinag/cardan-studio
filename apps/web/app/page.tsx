import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Contacto } from "../components/Contacto";
import { Demo } from "../components/Demo";
import { Portada } from "../components/vendaval/Portada";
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
      <Portada />

      <Demo />

      <section className={styles.consultoria} aria-labelledby="consultoria">
        <div className={`contenedor ${styles.consultoriaTexto}`}>
          <h2 id="consultoria">
            Lo tuyo será distinto. <span>Lo vemos contigo.</span>
          </h2>
          <p>
            Los de arriba son ejemplos. Si en tu empresa hay una tarea que se
            repite, así trabajamos:
          </p>
          <ol className={styles.pasos}>
            {PASOS.map((paso) => (
              <li key={paso.titulo}>
                <h3>{paso.titulo}</h3>
                <p>{paso.texto}</p>
              </li>
            ))}
          </ol>
        </div>
        <Image
          className={styles.torre}
          src="/imagenes/torre.webp"
          width={1220}
          height={1750}
          sizes="(min-width: 900px) 48vw, 100vw"
          alt="Una torre de papeles y carpetas a punto de caerse."
        />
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
          <Image
            className={styles.movil}
            src="/imagenes/movil.webp"
            width={1131}
            height={1538}
            sizes="(min-width: 900px) 40vw, 80vw"
            alt="Un móvil con una conversación: una clienta pide cita a las 23:40 y el asistente se la apunta."
          />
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
