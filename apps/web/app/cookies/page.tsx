import type { Metadata } from "next";
import { LegalPage } from "../../components/LegalPage";
import { EMPRESA } from "../../lib/site";

export const metadata: Metadata = {
  title: "Política de cookies",
  description:
    "Cardan no usa cookies propias ni de terceros en cardan.dev. Te explicamos qué son, qué haremos si algún día las añadimos y cómo gestionarlas desde tu navegador.",
};

export default function CookiesPage() {
  return (
    <LegalPage titulo="Política de cookies">
      <p className="lead">
        En resumen: {EMPRESA.dominio} no usa cookies de analítica, de publicidad ni de terceros, y
        tampoco fija cookies propias. Por eso no verás un aviso de cookies al entrar.
      </p>

      <h2>1. Qué son las cookies</h2>
      <p>
        Las cookies son pequeños archivos que un sitio web guarda en tu dispositivo para recordar
        información, como tu sesión o tus preferencias. Existen tecnologías parecidas, como el
        almacenamiento local del navegador, y esta política las incluye también.
      </p>

      <h2>2. Qué usamos hoy en este sitio</h2>
      <p>
        Hoy este sitio no guarda cookies ni datos en tu dispositivo, ni propios ni de terceros. No
        usamos herramientas de analítica, ni píxeles de seguimiento, ni publicidad, ni botones o
        contenidos incrustados de redes sociales que puedan instalar cookies.
      </p>

      <table>
        <thead>
          <tr>
            <th>Cookie</th>
            <th>Titular</th>
            <th>Finalidad</th>
            <th>Duración</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={4}>
              Ninguna. Este sitio no instala cookies propias ni de terceros.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>3. Si algún día añadimos cookies</h2>
      <p>
        Las cookies estrictamente necesarias para que el sitio funcione no requieren tu
        consentimiento. Si en el futuro añadimos cookies que no lo sean (por ejemplo, de analítica
        o de publicidad), te pediremos tu consentimiento antes de instalarlas, con la opción de
        aceptarlas, rechazarlas o configurarlas, y actualizaremos esta página con el detalle de cada
        cookie.
      </p>

      <h2>4. Cómo gestionar las cookies desde tu navegador</h2>
      <p>
        Aunque hoy no instalamos ninguna, puedes revisar, bloquear o borrar las cookies de cualquier
        sitio desde la configuración de tu navegador. Suele estar en el apartado de privacidad o de
        seguridad. Estas son las guías de los más usados:
      </p>
      <ul>
        <li>
          <a href="https://support.google.com/chrome/answer/95647" rel="noopener noreferrer">
            Google Chrome
          </a>
        </li>
        <li>
          <a
            href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias"
            rel="noopener noreferrer"
          >
            Mozilla Firefox
          </a>
        </li>
        <li>
          <a
            href="https://support.apple.com/es-es/guide/safari/sfri11471/mac"
            rel="noopener noreferrer"
          >
            Safari
          </a>
        </li>
        <li>
          <a
            href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
            rel="noopener noreferrer"
          >
            Microsoft Edge
          </a>
        </li>
      </ul>

      <h2>5. Más información</h2>
      <p>
        El responsable de este sitio es {EMPRESA.razonSocial} (NIF {EMPRESA.nif}). Puedes saber cómo
        tratamos tus datos personales en la <a href="/privacidad">política de privacidad</a>. Si
        tienes cualquier duda sobre cookies, escríbenos a{" "}
        <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>.
      </p>
    </LegalPage>
  );
}
