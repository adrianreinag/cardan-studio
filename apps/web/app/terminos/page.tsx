import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../../components/LegalPage";
import { EMPRESA } from "../../lib/site";

export const metadata: Metadata = {
  title: "Términos del servicio",
  description:
    "Condiciones generales de los servicios de Cardan y condiciones específicas de Cardan Chatbot.",
};

export default function TerminosPage() {
  return (
    <LegalPage titulo="Términos del servicio">
      <p className="lead">
        Estas condiciones regulan el uso de los servicios de {EMPRESA.marca}. Primero van las
        condiciones generales, que valen para todos nuestros productos, y después las específicas
        de Cardan Chatbot.
      </p>

      <h2>Condiciones generales</h2>

      <h3>1. Quién presta el servicio</h3>
      <p>
        {EMPRESA.marca} ({EMPRESA.dominio}) es una marca de {EMPRESA.razonSocial}, con NIF{" "}
        {EMPRESA.nif} y domicilio en {EMPRESA.domicilio}. Puedes escribirnos a{" "}
        <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>.
      </p>

      <h3>2. Aceptación</h3>
      <p>
        Al darte de alta o usar un servicio de {EMPRESA.marca}, aceptas estas condiciones y la{" "}
        <Link href="/privacidad">política de privacidad</Link>. Nuestros servicios son para
        profesionales y empresas: declaras que contratas con fines profesionales y que tienes
        capacidad y poder para obligar al negocio que representas.
      </p>

      <h3>3. Cuentas</h3>
      <p>
        Debes dar datos veraces y mantenerlos al día. Eres responsable de lo que se haga con tu
        cuenta y de proteger tus accesos. Si sospechas un uso no autorizado, avísanos cuanto antes.
      </p>

      <h3>4. Uso aceptable</h3>
      <p>Te comprometes a no usar el servicio para:</p>
      <ul>
        <li>incumplir la ley o los derechos de terceros;</li>
        <li>enviar spam, mensajes engañosos o comunicaciones sin base legal para enviarlas;</li>
        <li>suplantar a otras personas o negocios;</li>
        <li>intentar acceder sin permiso a sistemas o a datos ajenos, o sobrecargar el servicio;</li>
        <li>hacer ingeniería inversa del servicio o revenderlo sin nuestro acuerdo.</li>
      </ul>
      <p>
        Podemos suspender el servicio si incumples estas reglas o las de un tercero del que
        dependemos, avisándote cuando sea posible.
      </p>

      <h3>5. Propiedad intelectual</h3>
      <p>
        El software, la marca, los textos y el diseño de {EMPRESA.marca} son nuestros o de nuestros
        licenciantes. Te damos un derecho de uso limitado, no exclusivo e intransferible mientras
        dure el servicio. Los contenidos que aportas (información de tu negocio, logos, textos)
        siguen siendo tuyos; nos autorizas a usarlos solo para prestarte el servicio.
      </p>

      <h3>6. Disponibilidad y cambios</h3>
      <p>
        Trabajamos para que el servicio funcione de forma continua, pero no podemos garantizar que
        esté siempre disponible ni libre de errores. Puede haber paradas por mantenimiento o por
        causas ajenas a nosotros. Podemos mejorar, cambiar o retirar funciones; si un cambio
        perjudica de forma importante a lo que contrataste, te avisaremos con antelación razonable.
      </p>

      <h3>7. Limitación de responsabilidad</h3>
      <p>
        Respondemos de los daños que causemos por incumplir estas condiciones en los términos que
        permite la ley. Salvo dolo o negligencia grave, no respondemos de lucro cesante, pérdida de
        clientes u oportunidades, ni de daños indirectos. Nuestra responsabilidad total en un
        periodo de doce meses se limita a lo que hayas pagado en ese periodo por el servicio
        afectado. Nada de esto limita lo que la ley no permite limitar.
      </p>
      {/* TODO: revisar con un abogado el tope de responsabilidad (importe pagado en 12 meses) y la exclusión de lucro cesante. */}

      <h3>8. Baja</h3>
      <p>
        Puedes darte de baja cuando quieras, según se explica en cada producto. Podemos cancelar tu
        cuenta si incumples estas condiciones de forma grave, o por causa justificada con aviso
        previo. Al terminar, aplicamos lo que se dice en la política de privacidad sobre
        conservación y borrado de datos.
      </p>

      <h3>9. Modificaciones de estos términos</h3>
      <p>
        Podemos actualizar estas condiciones. Te avisaremos con antelación razonable cuando el
        cambio sea relevante. Si no estás de acuerdo, puedes darte de baja antes de que entre en
        vigor; si sigues usando el servicio, entendemos que lo aceptas.
      </p>

      <h3>10. Ley aplicable y jurisdicción</h3>
      <p>
        Estas condiciones se rigen por la ley española. Para cualquier conflicto, las partes se
        someten a los juzgados y tribunales de Córdoba, salvo que la ley establezca otro fuero
        imperativo.
      </p>
      {/* TODO: confirmar con un abogado que el fuero de Córdoba es adecuado para clientes autónomos y empresas (si algún cliente pudiera ser consumidor, el fuero imperativo es el suyo). */}

      <h2 id="chatbot">Cardan Chatbot</h2>

      <h3>11. Qué es</h3>
      <p>
        Cardan Chatbot es un asistente de WhatsApp para negocios. Atiende a los clientes de tu negocio
        en tu número de WhatsApp Business, recoge solicitudes (citas, pedidos, presupuestos) y las
        deja en una bandeja, una aplicación web instalable donde tú las revisas y confirmas. Usa
        inteligencia artificial para entender y redactar los mensajes.
      </p>

      <h3>12. Precio, cobro y baja</h3>
      <ul>
        <li>El precio es de 19,99 € al mes.</li>
        <li>No hay pago inicial ni permanencia.</li>
        <li>El cobro es mensual y se hace con Stripe.</li>
        <li>
          Puedes darte de baja en cualquier momento. La baja surte efecto al final del periodo ya
          pagado y no se devuelven los importes de periodos ya iniciados, salvo que la ley lo exija.
        </li>
      </ul>
      {/* TODO: decidir y precisar si los 19,99 €/mes llevan el IVA incluido o se suma aparte, y escribirlo aquí de forma explícita. */}
      {/* TODO: decidir la política de reembolsos y de impago (qué pasa si falla un cobro) y reflejarla aquí. */}

      <h3>13. Qué necesitas</h3>
      <ul>
        <li>Una cuenta de WhatsApp Business (la app para negocios, no la normal).</li>
        <li>Una cuenta de Facebook para autorizar la conexión con Meta.</li>
        <li>
          Mantener tu número registrado en la app de WhatsApp Business. Si lo das de baja allí, la
          conexión deja de funcionar, porque se basa en que tu móvil y el asistente compartan el
          mismo número (modo coexistence de Meta).
        </li>
      </ul>
      <p>Seguirás usando la app de WhatsApp Business en tu móvil como siempre.</p>

      <h3>14. Tus obligaciones como negocio</h3>
      <ul>
        <li>
          Cumplir las políticas de Meta que te aplican, entre ellas las condiciones de WhatsApp
          Business, la Commerce Policy y la Business Messaging Policy.
        </li>
        <li>
          Responder de la información que das al asistente (servicios, precios, horarios y
          condiciones) y mantenerla correcta y actualizada.
        </li>
        <li>
          Tener base legal para escribir a tus clientes y cumplir la normativa de protección de
          datos y de consumo respecto a ellos.
        </li>
      </ul>

      <h3>15. Inteligencia artificial y bandeja</h3>
      <p>
        El asistente usa IA y puede equivocarse o malinterpretar un mensaje. Por eso trabaja en
        modo bandeja: recoge la solicitud y tú la revisas y confirmas antes de darla por buena. Eres
        responsable de lo que confirmes y de comprobar que los datos de cada solicitud son
        correctos.
      </p>

      <h3>16. Límites y costes de Meta</h3>
      <p>
        El servicio depende de la plataforma de Meta (WhatsApp Business Platform) y de sus normas,
        límites y precios, que pueden cambiar. Hoy Meta ofrece un cupo mensual de mensajes de
        servicio gratuitos por número y cobra los que pasen de ese cupo. No controlamos esas
        condiciones ni podemos garantizar que se mantengan.
      </p>
      {/* TODO: decidir quién asume los costes de Meta por encima del cupo gratuito (Cardan, el negocio o repercusión al negocio) y escribirlo aquí con claridad. No publicar sin decidirlo. */}
      <p>
        Si Meta limita, suspende o cierra tu cuenta de WhatsApp Business, o interrumpe su
        plataforma, el asistente puede dejar de funcionar sin que sea responsabilidad nuestra. Te
        avisaremos si lo sabemos.
      </p>

      <h3>17. Protección de datos y contrato de encargo</h3>
      <p>
        Sobre los mensajes de tus clientes, tú eres el responsable del tratamiento y {EMPRESA.marca}
        es tu encargada. Al darte de alta aceptas el contrato de encargo del tratamiento
        (acuerdo de tratamiento de datos) que regula esa relación y forma parte de estas
        condiciones. Cómo tratamos los datos en cada papel está en la{" "}
        <Link href="/privacidad">política de privacidad</Link>.
      </p>
      {/* TODO: redactar el contrato de encargo (DPA) que se acepta en el alta y enlazarlo aquí; revisarlo con un abogado. */}

      <h3>18. Contacto</h3>
      <p>
        Para dudas, incidencias o bajas, escríbenos a{" "}
        <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>.
      </p>
    </LegalPage>
  );
}
