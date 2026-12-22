import type { ReactNode } from "react";
import { LEGAL_ACTUALIZADO } from "../lib/site";

/**
 * Envoltorio común de las páginas legales: título, fecha de revisión y
 * cuerpo con tipografía de lectura (h2, p, ul, table se estilan solos).
 */
export function LegalPage({
  titulo,
  children,
}: {
  titulo: string;
  children: ReactNode;
}) {
  return (
    <article className="contenedor legal">
      <header className="legal__cabecera">
        <h1>{titulo}</h1>
        <p className="legal__fecha">Última actualización: {LEGAL_ACTUALIZADO}</p>
      </header>
      <div className="legal__cuerpo">{children}</div>
    </article>
  );
}
