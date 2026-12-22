import type { Metadata } from "next";
import { LegalPage } from "../../components/LegalPage";
import { EMPRESA } from "../../lib/site";

export const metadata: Metadata = {
  title: "Aviso legal",
  description:
    "Datos identificativos del titular de cardan.dev, condiciones de uso del sitio, propiedad intelectual, responsabilidad y legislación aplicable.",
};

export default function AvisoLegalPage() {
  return (
    <LegalPage titulo="Aviso legal">
      {/* TODO: si se quiere, añadir los datos de inscripción en el Registro Mercantil
          (registro, tomo, folio y hoja). No los tenemos; el art. 10 de la LSSI-CE
          los exige solo cuando la sociedad está inscrita, así que conviene confirmarlos. */}
      <p className="lead">
        Este aviso legal regula el acceso y el uso del sitio web {EMPRESA.dominio}. Al navegar por
        él, aceptas estas condiciones.
      </p>

      <h2>1. Titular del sitio web</h2>
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la
        Información y de Comercio Electrónico (LSSI-CE), te informamos de que el titular de este
        sitio web es:
      </p>
      <ul>
        <li>
          <strong>Denominación social:</strong> {EMPRESA.razonSocial}
        </li>
        <li>
          <strong>NIF:</strong> {EMPRESA.nif}
        </li>
        <li>
          <strong>Domicilio social:</strong> {EMPRESA.domicilio}
        </li>
        <li>
          <strong>Correo electrónico de contacto:</strong>{" "}
          <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>
        </li>
      </ul>
      <p>
        {EMPRESA.marca} es una marca comercial de {EMPRESA.razonSocial}. Bajo esta marca ofrecemos
        servicios de consultoría y desarrollo de software, y productos propios, como Cardan
        Chatbot.
      </p>

      <h2>2. Objeto del sitio web</h2>
      <p>
        {EMPRESA.dominio} presenta la actividad de {EMPRESA.marca} y sus productos, y reúne la
        información legal que los acompaña (privacidad, términos, cookies y eliminación de datos).
        También es el canal para ponerte en contacto con nosotros.
      </p>

      <h2>3. Condiciones de uso</h2>
      <p>
        Te comprometes a usar el sitio de forma lícita y de buena fe, y a no hacer nada que pueda
        dañarlo, sobrecargarlo o impedir que otras personas lo usen con normalidad. En particular,
        no puedes:
      </p>
      <ul>
        <li>intentar acceder sin autorización a nuestros sistemas o a los de terceros;</li>
        <li>introducir virus u otros programas que puedan causar daños;</li>
        <li>usar el sitio con fines ilícitos o contrarios a este aviso.</li>
      </ul>

      <h2>4. Propiedad intelectual e industrial</h2>
      <p>
        Los textos, diseños, imágenes, logotipos, código y demás contenidos del sitio, así como la
        marca y el nombre comercial {EMPRESA.marca}, son propiedad de {EMPRESA.razonSocial} o se
        usan con la autorización de sus titulares. Están protegidos por la normativa de propiedad
        intelectual e industrial.
      </p>
      <p>
        Puedes ver el sitio y enlazarlo. No puedes copiar, reproducir, distribuir, modificar ni
        comunicar públicamente sus contenidos sin nuestro permiso previo y por escrito, salvo en los
        casos que permita la ley.
      </p>

      <h2>5. Responsabilidad sobre los contenidos</h2>
      <p>
        Nos esforzamos por mantener la información del sitio correcta y actualizada, pero no
        garantizamos que esté libre de errores ni que esté siempre disponible. Podemos modificar,
        suspender o retirar contenidos o el propio sitio en cualquier momento y sin aviso previo.
      </p>
      <p>
        La información del sitio tiene carácter informativo y no sustituye al asesoramiento
        profesional. No respondemos de los daños que puedan derivarse de un uso indebido del sitio
        ni de interrupciones del servicio ajenas a nuestro control, salvo que la ley establezca lo
        contrario.
      </p>

      <h2>6. Enlaces a otros sitios</h2>
      <p>
        El sitio puede incluir enlaces a páginas de terceros. Los ponemos para que te resulte más
        cómodo, pero no controlamos esos sitios y no respondemos de sus contenidos ni de sus
        políticas. Si crees que algún enlace es inadecuado o lleva a contenido ilícito, escríbenos a{" "}
        <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a> y lo revisaremos.
      </p>
      <p>
        Si quieres enlazar {EMPRESA.dominio} desde tu web, puedes hacerlo siempre que el enlace sea
        a una página existente, no sugiera una relación con nosotros que no exista y no dañe nuestra
        imagen.
      </p>

      <h2>7. Protección de datos</h2>
      <p>
        Tratamos tus datos personales como se explica en nuestra{" "}
        <a href="/privacidad">política de privacidad</a>. Para saber cómo usamos cookies, consulta
        la <a href="/cookies">política de cookies</a>.
      </p>

      <h2>8. Legislación aplicable y jurisdicción</h2>
      <p>
        Este aviso legal se rige por la legislación española. Para cualquier controversia sobre el
        sitio o sobre este aviso, las partes se someten a los juzgados y tribunales de Córdoba
        (España), salvo que la normativa de protección de consumidores y usuarios establezca otro
        fuero que no se pueda excluir.
      </p>

      <h2>9. Cambios en este aviso</h2>
      <p>
        Podemos actualizar este aviso para adaptarlo a cambios legales o del sitio. Siempre
        indicaremos arriba la fecha de la última revisión.
      </p>
    </LegalPage>
  );
}
