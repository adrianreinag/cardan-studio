import type { Metadata } from "next";
import Link from "next/link";
import { EMPRESA } from "../../lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Cardan Chatbot: tu WhatsApp Business atiende cuando tú no puedes",
  description:
    "Un asistente para tu WhatsApp Business que atiende a tus clientes, recoge citas, pedidos y presupuestos, y te deja confirmarlos con un toque. 19,99 € al mes, sin permanencia.",
};

const MAILTO = `mailto:${EMPRESA.email}?subject=${encodeURIComponent(
  "Quiero probar Cardan Chatbot",
)}`;

const PASOS = [
  {
    titulo: "Conectas tu WhatsApp Business",
    texto:
      "En un par de minutos y sin cambiar de número. Sigues usando tu app de siempre.",
  },
  {
    titulo: "El asistente atiende y recoge la solicitud",
    texto:
      "Contesta a tus clientes a cualquier hora, con los servicios y horarios de tu negocio, y deja la cita, el pedido o el presupuesto preparado.",
  },
  {
    titulo: "Tú confirmas con un toque",
    texto:
      "Te llega un aviso al móvil. Revisas la solicitud y la confirmas o la cambias.",
  },
] as const;

const SECTORES = [
  "Peluquerías y centros de estética",
  "Clínicas de fisioterapia, estética y dental",
  "Veterinarias",
  "Talleres",
  "Inmobiliarias",
  "Alojamientos turísticos",
  "Academias",
] as const;

const PREGUNTAS = [
  {
    p: "¿Tengo que cambiar de número?",
    r: (
      <>
        No. Usas el mismo número y la misma app de WhatsApp Business que ahora.
        Tus clientes no notan ningún cambio.
      </>
    ),
  },
  {
    p: "¿Necesito WhatsApp Business?",
    r: (
      <>
        Sí. Si hoy usas el WhatsApp normal, tendrías que pasarte a la app
        WhatsApp Business, que es gratuita. Si tienes dudas, escríbenos y te
        ayudamos con el paso.
      </>
    ),
  },
  {
    p: "¿Y si el asistente se equivoca?",
    r: (
      <>
        Nada se cierra sin ti. El asistente solo recoge la solicitud y tú la
        confirmas. Si algo no cuadra, lo cambias o lo rechazas antes de que
        llegue a tu cliente.
      </>
    ),
  },
  {
    p: "¿Qué pasa con los datos de mis clientes?",
    r: (
      <>
        Los tratamos para prestarte el servicio. Qué datos son, para qué y
        durante cuánto tiempo, lo explicamos en nuestra{" "}
        <Link href="/privacidad">política de privacidad</Link>.
      </>
    ),
  },
  {
    p: "¿Puedo darme de baja?",
    r: (
      <>
        Sí, cuando quieras. No hay permanencia ni penalización. Si lo prefieres,
        también puedes <Link href="/eliminar-datos">pedir que borremos tus
        datos</Link>.
      </>
    ),
  },
] as const;

export default function ChatbotPage() {
  return (
    <>
      <section className={`contenedor ${styles.hero}`}>
        <div className={styles.heroTexto}>
          <h1 className={styles.titular}>
            Son las 23:40 y una clienta quiere cita para el sábado. ¿Quién le
            contesta?
          </h1>
          <p className={styles.entradilla}>
            Cardan Chatbot atiende tu WhatsApp Business cuando estás con otro
            cliente, cerrado o dormido. Recoge la cita y tú la confirmas con un
            toque.
          </p>
          <div className={styles.acciones}>
            <a className="boton" href={MAILTO}>
              Quiero probarlo
            </a>
            <a className="boton boton--secundario" href="#como-funciona">
              Cómo funciona
            </a>
          </div>
          <p className={styles.precioLinea}>
            19,99 € al mes, sin permanencia y sin pago inicial.
          </p>
        </div>

        <div
          className={styles.telefono}
          role="img"
          aria-label="Ejemplo de conversación: una clienta pide cita para el sábado a las 23:40 y el asistente de la peluquería le ofrece horas libres y deja la cita pendiente de confirmar."
        >
          <div className={styles.telefonoCabecera}>
            <span className={styles.avatar} aria-hidden="true">
              L
            </span>
            <span>
              <strong>Peluquería Lola</strong>
              <small>Responde el asistente</small>
            </span>
          </div>
          <div className={styles.chat} aria-hidden="true">
            <p className={`${styles.burbuja} ${styles.cliente}`}>
              Hola! Tenéis hueco para corte y color el sábado?
              <time>23:40</time>
            </p>
            <p className={`${styles.burbuja} ${styles.asistente}`}>
              Hola, Marta. El sábado tenemos libre a las 10:00, a las 12:30 y a
              las 17:00. ¿Cuál te viene mejor?
              <time>23:40</time>
            </p>
            <p className={`${styles.burbuja} ${styles.cliente}`}>
              A las 12:30
              <time>23:41</time>
            </p>
            <p className={`${styles.burbuja} ${styles.asistente}`}>
              Anotado: corte y color, sábado a las 12:30. Lola te confirma en
              cuanto abra.
              <time>23:41</time>
            </p>
          </div>
          <div className={styles.aviso} aria-hidden="true">
            <span>
              <strong>Cita pendiente</strong>
              Marta, corte y color, sábado 12:30
            </span>
            <span className={styles.aceptar}>Confirmar</span>
          </div>
        </div>
      </section>

      <section
        id="como-funciona"
        className={`contenedor ${styles.seccion}`}
        aria-labelledby="como"
      >
        <h2 id="como" className={styles.h2}>
          Cómo funciona
        </h2>
        <ol className={styles.pasos}>
          {PASOS.map((paso, i) => (
            <li key={paso.titulo} className={styles.paso}>
              <span className={styles.numero} aria-hidden="true">
                {i + 1}
              </span>
              <h3>{paso.titulo}</h3>
              <p>{paso.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className={`contenedor ${styles.seccion}`}
        aria-labelledby="mando"
      >
        <div className={styles.mando}>
          <h2 id="mando" className={styles.h2}>
            Tú sigues al mando
          </h2>
          <div className={styles.texto}>
            <p>
              El asistente no sustituye tu WhatsApp, lo acompaña. Si coges el
              móvil y contestas tú a un cliente, el asistente se aparta y deja
              de escribirle.
            </p>
            <p>
              Tú decides qué se confirma. Sin tu toque, ninguna cita ni pedido
              queda cerrado.
            </p>
          </div>
        </div>
      </section>

      <section
        className={`contenedor ${styles.seccion}`}
        aria-labelledby="para-quien"
      >
        <h2 id="para-quien" className={styles.h2}>
          Para quién es
        </h2>
        <p className={styles.texto}>
          Para negocios que viven de las citas, los pedidos o los presupuestos
          que llegan por WhatsApp. Empezamos con peluquerías y estamos
          preparando otros sectores:
        </p>
        <ul className={styles.sectores}>
          {SECTORES.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <section
        className={`contenedor ${styles.seccion}`}
        aria-labelledby="precio"
      >
        <div className={styles.precio}>
          <h2 id="precio" className={styles.h2}>
            Un precio, sin letra pequeña
          </h2>
          <p className={styles.importe}>
            19,99 €<span> al mes</span>
          </p>
          <ul className={styles.incluye}>
            <li>Sin permanencia: te das de baja cuando quieras.</li>
            <li>Sin pago inicial.</li>
            <li>Sin comisiones por cita ni por pedido.</li>
          </ul>
        </div>
      </section>

      <section
        className={`contenedor ${styles.seccion}`}
        aria-labelledby="faq"
      >
        <h2 id="faq" className={styles.h2}>
          Preguntas frecuentes
        </h2>
        <div className={styles.faq}>
          {PREGUNTAS.map((q) => (
            <details key={q.p} className={styles.pregunta}>
              <summary>{q.p}</summary>
              <p>{q.r}</p>
            </details>
          ))}
        </div>
      </section>

      <section
        className={`contenedor ${styles.seccion}`}
        aria-labelledby="final"
      >
        <div className={styles.final}>
          <h2 id="final" className={styles.h2}>
            Que tu próxima cita no se pierda por no contestar
          </h2>
          <p>
            Escríbenos y te contamos cómo atendería a tus clientes. Te
            respondemos nosotros.
          </p>
          <a className="boton" href={MAILTO}>
            Escribir a {EMPRESA.email}
          </a>
        </div>
      </section>
    </>
  );
}
