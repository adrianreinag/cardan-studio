import type { Metadata } from "next";
import { LegalPage } from "../../components/LegalPage";
import { EMPRESA } from "../../lib/site";

export const metadata: Metadata = {
  title: "Eliminar tus datos",
  description:
    "Cómo pedir la eliminación de tus datos en Cardan Chatbot: si eres un negocio cliente o si has escrito por WhatsApp a un negocio que lo usa.",
};

const mailto = (asunto: string) =>
  `mailto:${EMPRESA.email}?subject=${encodeURIComponent(asunto)}`;

export default function EliminarDatosPage() {
  return (
    <LegalPage titulo="Eliminar tus datos">
      <p className="lead">
        Puedes pedirnos que borremos tus datos cuando quieras. Aquí tienes cómo hacerlo, en cuánto
        tiempo respondemos y qué se borra y qué no. Esta página sirve también como instrucciones de
        eliminación de datos para la integración de {EMPRESA.marca} con WhatsApp y Meta.
      </p>

      <h2>Cómo pedirlo</h2>
      <p>
        Escribe a <a href={mailto("Eliminar mis datos")}>{EMPRESA.email}</a> con el asunto
        «Eliminar mis datos». Hazlo desde la dirección de correo asociada a tu cuenta o, si has
        escrito por WhatsApp, indícanos el número de teléfono desde el que escribiste. Así podemos
        localizar tus datos.
      </p>
      <p>
        Para evitar que otra persona borre tus datos haciéndose pasar por ti, podemos pedirte que
        acredites tu identidad antes de actuar. Por ejemplo, confirmándolo desde ese mismo número de
        teléfono o dirección de correo.
      </p>

      <h2>Si eres un negocio cliente</h2>
      <p>
        Si usas Cardan Chatbot y quieres dar de baja tu cuenta y borrar tus datos, pídenoslo con el
        correo de arriba. Se eliminan:
      </p>
      <ul>
        <li>la configuración de tu asistente (horarios, servicios, tono y demás ajustes);</li>
        <li>tu base de conocimiento (los documentos y textos que has cargado);</li>
        <li>las conversaciones y los datos de tus clientes recogidos por el asistente;</li>
        <li>
          los tokens de acceso a tu cuenta de WhatsApp Business y cualquier otra credencial de
          conexión que tengamos guardada.
        </li>
      </ul>
      <p>
        <strong>Importante:</strong> desconectar la aplicación desde el WhatsApp Manager de Meta
        revoca nuestro acceso a tu cuenta de WhatsApp Business, pero no borra lo que ya tenemos
        guardado. Para eso necesitas pedírnoslo como se explica arriba. Si quieres, puedes hacer
        las dos cosas.
      </p>

      <h2>Si has escrito por WhatsApp a un negocio que usa Cardan</h2>
      <p>
        Si has hablado por WhatsApp con un negocio que usa Cardan Chatbot, o con la propia Cardan, y
        quieres que borremos tus mensajes y los datos asociados a tu número, escríbenos como se
        indica arriba.
      </p>
      <p>
        Cuando escribes a un negocio, ese negocio es el responsable de tus datos y {EMPRESA.marca}{" "}
        ({EMPRESA.razonSocial}) actúa como encargada del tratamiento, siguiendo sus instrucciones.
        Por eso trasladaremos tu petición al negocio para que la gestione, y borraremos tus datos de
        nuestros sistemas en cuanto nos lo indique o cuando corresponda según nuestro acuerdo con
        él. Si escribiste a la propia Cardan, la responsable somos nosotros y lo gestionamos
        directamente.
      </p>
      <p>
        También puedes dirigirte directamente al negocio con el que hablaste. Y si has bloqueado o
        eliminado el chat en tu móvil, ten en cuenta que eso no borra los mensajes que tenemos
        guardados.
      </p>

      <h2>Plazo de respuesta</h2>
      <p>
        Respondemos lo antes posible y, como máximo, en el plazo de un mes desde que recibimos tu
        petición, que es el que marca el Reglamento General de Protección de Datos (RGPD). Si la
        petición es compleja, podemos ampliarlo dos meses más y te lo diremos antes de que acabe el
        primero. Te avisaremos por correo cuando esté hecho.
      </p>

      <h2>Qué se borra y qué se conserva</h2>
      <h3>Se borra</h3>
      <ul>
        <li>Los mensajes y las conversaciones.</li>
        <li>Los datos de contacto y de perfil asociados (número de teléfono, nombre y similares).</li>
        <li>La configuración, la base de conocimiento y los tokens de acceso del negocio.</li>
      </ul>
      <p>
        El borrado se completa también en nuestras copias de seguridad en un plazo razonable tras
        la eliminación.
      </p>
      <h3>Puede conservarse</h3>
      <ul>
        <li>
          <strong>Datos de facturación.</strong> Las facturas y los registros contables de un
          negocio cliente se guardan durante los plazos que exigen las normas fiscales y mercantiles,
          bloqueados y sin otro uso.
        </li>
        <li>
          <strong>Lo que la ley nos obligue a guardar</strong>, o lo necesario para atender
          reclamaciones, durante el tiempo que corresponda. Pasado ese plazo, también se borra.
        </li>
      </ul>
      <p>
        Los datos que Meta o WhatsApp conserven por su cuenta se rigen por sus propias políticas y
        no dependen de nosotros.
      </p>

      <h2>Más información</h2>
      <p>
        Puedes ver cómo tratamos tus datos en la <a href="/privacidad">política de privacidad</a>.
        Si no estás conforme con nuestra respuesta, puedes reclamar ante la Agencia Española de
        Protección de Datos (<a href="https://www.aepd.es" rel="noopener noreferrer">aepd.es</a>).
      </p>
    </LegalPage>
  );
}
