import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { EMPRESA, ENLACES_LEGALES } from "../lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(EMPRESA.url),
  title: {
    default: "Cardan: software y consultoría para pymes",
    template: "%s | Cardan",
  },
  description:
    "Cardan construye productos de software e IA para pequeñas y medianas empresas.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="site-header">
          <div className="contenedor site-header__fila">
            <Link href="/" className="marca">
              cardan<span className="marca__punto">.</span>
            </Link>
            <nav aria-label="Principal" className="site-nav">
              <Link href="/chatbot">Chatbot</Link>
              <a href={`mailto:${EMPRESA.email}`}>Contacto</a>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <div className="contenedor site-footer__fila">
            <p className="site-footer__titular">
              Cardan es una marca de {EMPRESA.razonSocial} (NIF {EMPRESA.nif}).
              <br />
              <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>
            </p>
            <nav aria-label="Legal" className="site-footer__legal">
              {ENLACES_LEGALES.map((enlace) => (
                <Link key={enlace.href} href={enlace.href}>
                  {enlace.texto}
                </Link>
              ))}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
