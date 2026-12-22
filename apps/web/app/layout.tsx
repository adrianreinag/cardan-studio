import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo } from "next/font/google";
import Link from "next/link";
import { Logo } from "../components/Logo";
import { EMPRESA, ENLACES_LEGALES } from "../lib/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--fuente-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL(EMPRESA.url),
  title: {
    default: `${EMPRESA.marca}: ${EMPRESA.descriptor}`,
    template: "%s | Cardan",
  },
  description:
    "Cardan construye productos de software e IA para pequeñas y medianas empresas.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={archivo.variable}>
      <body>
        <header className="site-header">
          <div className="contenedor site-header__fila">
            <Link href="/" className="marca">
              <Logo className="marca__logo" />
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
            <div className="site-footer__marca">
              <Logo className="marca__logo" />
              <p>{EMPRESA.lema}</p>
            </div>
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
