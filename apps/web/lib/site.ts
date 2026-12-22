export const EMPRESA = {
  marca: "Cardan",
  descriptor: "Software e IA para empresas",
  lema: "Hacemos que la IA encaje en tu negocio",
  dominio: "cardan.dev",
  url: "https://cardan.dev",
  razonSocial: "CRISOPA SOFTWARE, SLU",
  nif: "B05415808",
  domicilio: "Calle Huerta de Santa Isabel, 12, 1º 1, 14011 Córdoba (España)",
  email: "hola@cardan.dev",
} as const;

/** Fecha de la última revisión de los textos legales, en formato legible. */
export const LEGAL_ACTUALIZADO = "21 de diciembre de 2026";

export const PRODUCTOS = [
  {
    slug: "chatbot",
    nombre: "Cardan Chatbot",
    resumen:
      "Un asistente de WhatsApp para negocios que atiende a tus clientes, recoge citas y pedidos, y te deja confirmarlos con un toque.",
  },
] as const;

export const ENLACES_LEGALES = [
  { href: "/aviso-legal", texto: "Aviso legal" },
  { href: "/privacidad", texto: "Privacidad" },
  { href: "/terminos", texto: "Términos" },
  { href: "/cookies", texto: "Cookies" },
  { href: "/eliminar-datos", texto: "Eliminar tus datos" },
] as const;
