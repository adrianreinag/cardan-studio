import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../../components/LegalPage";
import { EMPRESA } from "../../lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Qué datos personales trata Cardan, con qué finalidad, a quién se comunican y cómo ejercer tus derechos.",
};

export default function PrivacidadPage() {
  return (
    <LegalPage titulo="Política de privacidad">
      <p className="lead">
        Esta política explica qué datos personales trata {EMPRESA.marca} ({EMPRESA.dominio}), por
        qué, con quién los comparte y qué puedes hacer al respecto. Vale para nuestra web y para
        nuestros productos; el apartado sobre Cardan Chatbot detalla lo que hace ese servicio.
      </p>

      <h2>Quién es el responsable</h2>
      <p>
        {EMPRESA.marca} es una marca de {EMPRESA.razonSocial}, con NIF {EMPRESA.nif} y domicilio en{" "}
        {EMPRESA.domicilio}. Puedes escribirnos a{" "}
        <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a> para cualquier cuestión sobre esta
        política o sobre tus datos.
      </p>
      <p>
        No hemos designado un delegado de protección de datos (DPO). Hoy no creemos que nuestra
        actividad nos obligue a ello, y lo revisaremos si cambia. Para cualquier asunto de
        privacidad, usa el correo de arriba.
      </p>

      <h2>Dos papeles distintos</h2>
      <p>Conviene distinguirlos porque determinan a quién debes dirigirte:</p>
      <ul>
        <li>
          <strong>Somos responsables</strong> de los datos de esta web, de quien nos contacta, de
          los negocios que contratan nuestros servicios (alta, facturación y soporte), de la
          conversación comercial con nuestro asistente de captación y de la demo que generamos con
          la ficha pública de Google de un negocio.
        </li>
        <li>
          <strong>Somos encargados del tratamiento</strong> de cada negocio cliente respecto a los
          mensajes de sus propios clientes finales. Esos datos los decide el negocio: nosotros los
          tratamos solo para prestarle el servicio y siguiendo sus instrucciones.
        </li>
      </ul>
      <p>
        Si eres cliente final de un negocio que usa Cardan Chatbot, el responsable de tus mensajes
        es ese negocio. Nuestra relación con él se rige por el contrato de encargo del tratamiento
        que acepta al darse de alta. Si nos escribes a nosotros, trasladaremos tu solicitud al
        negocio.
      </p>

      <h2>Qué datos tratamos y para qué</h2>
      <p>
        Cardan Chatbot funciona sobre WhatsApp Business Platform (la Cloud API de Meta). Estos son
        los tratamientos, con su base jurídica y su plazo de conservación:
      </p>
      <table>
        <thead>
          <tr>
            <th>Finalidad</th>
            <th>Datos</th>
            <th>Base jurídica</th>
            <th>Conservación</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Atender consultas que nos llegan por correo, por la web o por WhatsApp</td>
            <td>Nombre, teléfono o correo y el contenido de tu mensaje</td>
            <td>Tu consentimiento o medidas precontractuales que tú solicitas</td>
            <td>El tiempo necesario para responderte y, después, el plazo de prescripción de posibles responsabilidades</td>
          </tr>
          <tr>
            <td>Conversación comercial con nuestro asistente de captación y demo con la ficha pública de Google del negocio</td>
            <td>Número de WhatsApp, nombre, mensajes, enlace o nombre del negocio y los datos públicos de su ficha de Google (servicios, horario, dirección)</td>
            <td>Medidas precontractuales a petición tuya</td>
            <td>Hasta 12 meses desde el último mensaje si no llegas a contratar</td>
          </tr>
          <tr>
            <td>Alta y gestión de la cuenta del negocio cliente</td>
            <td>Datos de contacto y de la persona que contrata, datos del negocio, identificadores de su cuenta de WhatsApp Business y credenciales de conexión</td>
            <td>Ejecución del contrato</td>
            <td>Mientras dure el contrato y, después, el plazo legal de prescripción</td>
          </tr>
          <tr>
            <td>Cobro y facturación</td>
            <td>Datos de facturación e identificadores de cliente y suscripción en Stripe. No vemos ni guardamos el número completo de tu tarjeta</td>
            <td>Ejecución del contrato y obligaciones legales (fiscales y mercantiles)</td>
            <td>El plazo que exija la normativa fiscal y mercantil</td>
          </tr>
          <tr>
            <td>Soporte al negocio cliente</td>
            <td>Datos de contacto y el contenido de las consultas</td>
            <td>Ejecución del contrato</td>
            <td>Mientras dure el contrato y, después, el plazo de prescripción</td>
          </tr>
          <tr>
            <td>Prestar Cardan Chatbot al negocio: atender, recoger solicitudes y mostrarlas en la bandeja (como encargados)</td>
            <td>Número de teléfono, nombre de perfil, mensajes y solicitudes (cita, pedido, presupuesto) de los clientes finales del negocio</td>
            <td>La que decida el negocio como responsable; nosotros actuamos por encargo suyo</td>
            <td>Mientras dure el servicio, según las instrucciones del negocio. Al terminar, se borran o se devuelven según el contrato de encargo</td>
          </tr>
          <tr>
            <td>Medir conversaciones y altas procedentes de anuncios, y mejorar las campañas</td>
            <td>Que la conversación viene de un anuncio, fecha y hora, y si ha habido alta. Con la Conversions API, un evento de conversión asociado al número de WhatsApp</td>
            <td>Interés legítimo en medir y optimizar nuestra publicidad. Puedes oponerte</td>
            <td>Hasta 24 meses</td>
          </tr>
          <tr>
            <td>Seguridad, prevención de abuso y diagnóstico de errores</td>
            <td>Registros técnicos (fechas, identificadores y errores)</td>
            <td>Interés legítimo en mantener el servicio seguro y operativo</td>
            <td>Hasta 12 meses</td>
          </tr>
        </tbody>
      </table>
      {/* TODO: confirmar con el dueño los plazos de conservación de la tabla (12 meses captación, 24 meses medición, 12 meses registros técnicos) y ajustarlos a lo que se implemente de verdad en el backend. */}
      <p>
        No vendemos datos personales. No tomamos decisiones basadas únicamente en tratamientos
        automatizados que produzcan efectos jurídicos sobre ti: en Cardan Chatbot, el negocio
        revisa y confirma las solicitudes que recoge el asistente.
      </p>

      <h2>Inteligencia artificial</h2>
      <p>
        Cardan Chatbot y nuestro asistente de captación procesan los mensajes con un modelo de
        lenguaje para entenderlos y redactar las respuestas. Esa IA puede equivocarse. En el
        servicio a clientes finales, el negocio revisa y confirma las solicitudes antes de darlas
        por buenas.
      </p>
      <p>
        No usamos los mensajes para entrenar modelos propios de Cardan. Los mensajes se envían al
        proveedor de modelos de lenguaje únicamente para generar la respuesta.
      </p>
      {/* TODO: confirmar las condiciones del proveedor de IA elegido (retención de datos, uso o no para entrenamiento, ubicación del tratamiento) antes de publicar, y añadir una frase sobre ellas si procede. No afirmar nada sobre el proveedor hasta confirmarlo. */}

      <h2>Anuncios de Meta y medición</h2>
      <p>
        Si llegas a nuestro asistente desde un anuncio de clic a WhatsApp en Facebook o Instagram,
        Meta nos comunica que la conversación procede de un anuncio. Lo usamos para saber qué
        campañas funcionan.
      </p>
      <p>
        Además, podemos enviar a Meta eventos de conversión (a través de la Conversions API), por
        ejemplo que una conversación ha terminado en alta, para medir y optimizar las campañas. Lo
        hacemos con nuestro interés legítimo en medir la eficacia de nuestra publicidad, tras
        ponderarlo con tus derechos y expectativas. Tienes derecho a oponerte en cualquier momento
        escribiéndonos a <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>, y dejaremos de
        enviar eventos que te identifiquen.
      </p>
      <p>
        Meta trata esa información como responsable por su cuenta, según su propia política de
        privacidad.
      </p>

      <h2>Destinatarios y encargados del tratamiento</h2>
      <p>
        Para prestar el servicio compartimos datos con estos proveedores, que actúan como
        encargados del tratamiento salvo cuando se indica lo contrario:
      </p>
      <table>
        <thead>
          <tr>
            <th>Proveedor</th>
            <th>Para qué</th>
            <th>Ubicación</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Meta Platforms Ireland Limited (WhatsApp Business Platform)</td>
            <td>Envío y recepción de mensajes de WhatsApp, y datos de anuncios de clic a WhatsApp</td>
            <td>Irlanda, con posibles transferencias a EE. UU.</td>
          </tr>
          <tr>
            <td>Stripe</td>
            <td>Cobros y suscripciones</td>
            <td>UE y EE. UU.</td>
          </tr>
          <tr>
            <td>Proveedor de modelos de lenguaje</td>
            <td>Generar las respuestas del asistente</td>
            <td>Dentro o fuera del EEE, siempre con las garantías descritas más abajo</td>
          </tr>
          <tr>
            <td>Proveedor de alojamiento en la nube</td>
            <td>Alojar la aplicación, la base de datos y los registros</td>
            <td>Dentro o fuera del EEE, siempre con las garantías descritas más abajo</td>
          </tr>
        </tbody>
      </table>
      {/* TODO: nombrar al proveedor de modelos de lenguaje y al de alojamiento cuando estén decididos, e indicar su ubicación real (y afinar la columna de ubicación de la tabla). */}
      <p>
        También podemos comunicar datos a administraciones públicas, jueces y tribunales cuando una
        norma nos obliga.
      </p>

      <h2>Transferencias internacionales</h2>
      <p>
        Algunos proveedores pueden tratar datos fuera del Espacio Económico Europeo, por ejemplo en
        EE. UU. Cuando ocurre, nos aseguramos de que haya una garantía válida: una decisión de
        adecuación de la Comisión Europea, como el Marco de Privacidad de Datos UE-EE. UU. si el
        proveedor está adherido a él, o las cláusulas contractuales tipo de la Comisión.
      </p>

      <h2>Cuánto tiempo conservamos los datos</h2>
      <p>
        Los plazos están en la tabla de tratamientos. Pasados esos plazos, borramos los datos o los
        anonimizamos. Lo que debamos guardar por obligación legal (por ejemplo, facturas) queda
        bloqueado y solo accesible para atender posibles responsabilidades hasta que prescriban.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del
        tratamiento y portabilidad escribiendo a{" "}
        <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>. Responderemos en el plazo de un
        mes. Si dudamos de tu identidad, podemos pedirte que la acredites.
      </p>
      <p>
        Si quieres que borremos tus datos, tienes los pasos en{" "}
        <Link href="/eliminar-datos">Eliminar tus datos</Link>.
      </p>
      <p>
        Si tus datos los trata un negocio como responsable (porque le escribiste por WhatsApp),
        dirígete primero a ese negocio. Si nos escribes a nosotros, le trasladaremos tu solicitud.
      </p>
      <p>
        También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (
        <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">
          aepd.es
        </a>
        ), sin perjuicio de que antes nos des la oportunidad de resolverlo.
      </p>

      <h2>Seguridad</h2>
      <p>
        Aplicamos medidas técnicas y organizativas razonables: las comunicaciones viajan cifradas,
        los tokens de acceso a las cuentas de WhatsApp de los negocios se guardan cifrados y el
        acceso a los datos está restringido a quien lo necesita. Ningún sistema es infalible, y no
        garantizamos certificaciones que no tengamos. Si detectas un problema de seguridad,
        escríbenos a <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>.
      </p>

      <h2>Menores</h2>
      <p>
        Nuestros servicios son profesionales y no se dirigen a menores de 18 años. Si detectamos
        datos de un menor que nos ha escrito sin que corresponda, los eliminamos.
      </p>

      <h2>Cookies</h2>
      <p>
        El uso de cookies de esta web se explica en la <Link href="/cookies">política de cookies</Link>.
      </p>

      <h2>Cambios en esta política</h2>
      <p>
        Si la modificamos, actualizaremos la fecha de arriba y, si el cambio es relevante, te lo
        comunicaremos. Las condiciones del servicio están en los{" "}
        <Link href="/terminos">términos del servicio</Link>.
      </p>
    </LegalPage>
  );
}
