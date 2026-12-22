import { EMPRESA } from "../lib/site";
import styles from "./Contacto.module.css";

/** Cierre de página. Va justo antes del pie y comparte fondo con él. */
export function Contacto({
  titulo,
  texto,
  asunto,
}: {
  titulo: string;
  texto: string;
  asunto?: string;
}) {
  const consulta = asunto ? `?subject=${encodeURIComponent(asunto)}` : "";
  return (
    <section className={styles.contacto} aria-labelledby="contacto">
      <div className="contenedor">
        <h2 id="contacto">{titulo}</h2>
        <p>{texto}</p>
        <a className={styles.correo} href={`mailto:${EMPRESA.email}${consulta}`}>
          {EMPRESA.email}
        </a>
      </div>
    </section>
  );
}
