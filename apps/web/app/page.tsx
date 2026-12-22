import type { Metadata } from "next";
import Link from "next/link";
import { EMPRESA, PRODUCTOS } from "../lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  description:
    "Cardan es un estudio que construye productos de software e IA para pymes y ofrece consultoría. Empezamos por un asistente de WhatsApp para negocios.",
};

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className="contenedor">
          <h1 className={styles.titular}>
            Software e IA que una pyme puede usar el lunes por la mañana.
          </h1>
          <p className={styles.entradilla}>
            Contestar mensajes, apuntar citas, copiar datos de un papel al
            ordenador. Montamos herramientas que te quitan ese trabajo de encima
            y te decimos cuándo no merece la pena.
          </p>
          <div className={styles.acciones}>
            <a className="boton" href={`mailto:${EMPRESA.email}`}>
              Escríbenos
            </a>
            <Link className="boton boton--secundario" href="/chatbot">
              Ver Cardan Chatbot
            </Link>
          </div>
        </div>
      </section>

      <section
        className={`contenedor ${styles.seccion}`}
        aria-labelledby="productos"
      >
        <h2 id="productos" className={styles.h2}>
          Productos
        </h2>
        <ul className={styles.productos}>
          {PRODUCTOS.map((producto) => (
            <li key={producto.slug}>
              <Link href={`/${producto.slug}`} className={styles.producto}>
                <span className={styles.productoNombre}>{producto.nombre}</span>
                <span className={styles.productoResumen}>
                  {producto.resumen}
                </span>
                <span className={styles.productoEnlace}>Conocer el producto</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className={styles.nota}>Iremos sumando más productos.</p>
      </section>

      <section
        className={`contenedor ${styles.seccion}`}
        aria-labelledby="consultoria"
      >
        <div className={styles.dosColumnas}>
          <h2 id="consultoria" className={styles.h2}>
            Consultoría
          </h2>
          <div className={styles.texto}>
            <p>
              Si tu negocio tiene una tarea repetitiva, un proceso en papel o
              una duda sobre qué puede hacer la IA por ti, lo revisamos juntos.
            </p>
            <p>
              Empezamos con una conversación corta, sin compromiso. Si tiene
              sentido, te proponemos qué hacer, con qué herramientas y cuánto
              cuesta antes de empezar.
            </p>
          </div>
        </div>
      </section>

      <section
        className={`contenedor ${styles.seccion}`}
        aria-labelledby="contacto"
      >
        <div className={styles.contacto}>
          <h2 id="contacto" className={styles.h2}>
            Cuéntanos qué necesitas
          </h2>
          <p>Te respondemos nosotros, por correo y en español.</p>
          <a className="boton" href={`mailto:${EMPRESA.email}`}>
            {EMPRESA.email}
          </a>
        </div>
      </section>
    </>
  );
}
