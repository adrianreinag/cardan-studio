/**
 * Dibuja los papeles del vendaval en una sola textura de 4 × 2.
 *
 * Canal rojo: lo impreso (blanco = papel). Canal verde: los datos que se
 * subrayan cuando la hoja queda en su sitio. Canal azul: la tinta de boli.
 */
export const COLUMNAS = 4;
export const FILAS = 2;

const W = 512;
const H = 724;
const M = 48;

type Lienzo = CanvasRenderingContext2D;

export function dibujarDocumentos(fuente: string, fuenteBoli: string) {
  const nuevo = () => {
    const c = document.createElement("canvas");
    c.width = W * COLUMNAS;
    c.height = H * FILAS;
    const g = c.getContext("2d", { willReadFrequently: true })!;
    g.textBaseline = "alphabetic";
    return g;
  };
  const tinta = nuevo();
  const datos = nuevo();
  const mano = nuevo();
  tinta.fillStyle = "#fff";
  tinta.fillRect(0, 0, W * COLUMNAS, H * FILAS);
  for (const g of [datos, mano]) {
    g.fillStyle = "#000";
    g.fillRect(0, 0, W * COLUMNAS, H * FILAS);
    g.fillStyle = "#fff";
  }

  const texto = (
    t: string,
    x: number,
    y: number,
    px = 20,
    { peso = 400, gris = 30, derecha = false } = {},
  ) => {
    tinta.font = `${peso} ${px}px ${fuente}`;
    tinta.fillStyle = `rgb(${gris},${gris},${gris})`;
    tinta.textAlign = derecha ? "right" : "left";
    tinta.fillText(t, x, y);
  };
  const raya = (y: number, grosor = 1, x0 = M, x1 = W - M) => {
    tinta.fillStyle = grosor > 1 ? "#1e1e1e" : "#b4b4b4";
    tinta.fillRect(x0, y, x1 - x0, grosor);
  };
  const marca = (x: number, y: number, w: number, h = 32) =>
    datos.fillRect(x, y - h * 0.76, w, h);
  const aBoli = (t: string, xDerecha: number, y: number, px = 46) => {
    mano.font = `400 ${px}px ${fuenteBoli}`;
    mano.textAlign = "right";
    mano.fillText(t, xDerecha, y);
    const w = mano.measureText(t).width;
    marca(xDerecha - w - 8, y - 2, w + 16, 38);
  };
  const parrafo = (y: number, anchos: number[]) => {
    tinta.fillStyle = "#9a9a9a";
    anchos.forEach((a, i) =>
      tinta.fillRect(M, y + i * 26, (W - 2 * M) * a, 9),
    );
  };
  const cabecera = (izq: string, der: string) => {
    texto(izq, M, 82, 26, { peso: 700 });
    texto(der, W - M, 82, 20, { derecha: true });
    raya(108, 3);
  };

  const albaran = (
    casa: string,
    numero: string,
    lineas: [string, string, string][],
    firma: string,
  ) => {
    cabecera(casa, numero);
    lineas.forEach(([n, que, nota], i) => {
      const y = 170 + i * 62;
      texto(n, M, y);
      texto(que, M + 62, y);
      raya(y + 18);
      if (nota) aBoli(nota, W - M - 6, y + 6);
    });
    texto("Recibido", M, 640, 18, { gris: 110 });
    aBoli(firma, W - M - 6, 646, 54);
  };

  const factura = (casa: string, numero: string, total: string) => {
    texto("Factura", M, 96, 46, { peso: 600 });
    texto(numero, W - M, 96, 20, { derecha: true });
    marca(W - M - 118, 98, 124, 30);
    texto(casa, M, 146, 20, { gris: 90 });
    raya(178, 3);
    for (let i = 0; i < 6; i++) {
      const y = 226 + i * 44;
      tinta.fillStyle = "#9a9a9a";
      tinta.fillRect(M, y - 9, 130 + ((i * 67) % 120), 9);
      tinta.fillRect(W - M - 62, y - 9, 62, 9);
      raya(y + 14);
    }
    texto("Total", M, 584, 28, { peso: 600 });
    texto(total, W - M, 584, 34, { peso: 700, derecha: true });
    marca(W - M - 176, 586, 184, 48);
    parrafo(630, [0.7, 0.45]);
  };

  const correo = (de: string, asunto: string, dato: string) => {
    texto(de, M, 86, 26, { peso: 700 });
    texto(asunto, M, 122, 20, { gris: 100 });
    raya(150, 1);
    parrafo(196, [1, 0.94, 0.98, 0.6]);
    texto(dato, M, 342, 24, { peso: 600 });
    tinta.font = `600 24px ${fuente}`;
    marca(M - 6, 344, tinta.measureText(dato).width + 12, 40);
    parrafo(384, [0.96, 1, 0.88, 0.97, 0.35]);
    parrafo(560, [0.3, 0.4]);
  };

  const hojaDeCalculo = () => {
    texto("Existencias", M, 82, 26, { peso: 700 });
    for (let f = 0; f < 15; f++) {
      const y = 112 + f * 36;
      tinta.fillStyle = f ? "#fff" : "#d6d6d6";
      tinta.fillRect(M, y, W - 2 * M, 36);
      raya(y);
      for (let c = 0; c < 4; c++) {
        tinta.fillStyle = f ? "#8d8d8d" : "#333";
        tinta.fillRect(M + 12 + c * 104, y + 14, 34 + ((f * 31 + c * 47) % 44), 9);
      }
      if (f === 4 || f === 9 || f === 12) marca(M + 312, y + 27, 104, 36);
    }
    raya(652);
    tinta.fillStyle = "#b4b4b4";
    for (let c = 0; c <= 4; c++) tinta.fillRect(M + c * 104, 112, 1, 540);
  };

  const pedido = () => {
    cabecera("Pedido", "Grupo Alcor");
    (
      [
        ["350", "AX-28"],
        ["800", "AX-20"],
        ["0", "AX-35"],
      ] as const
    ).forEach(([n, ref], i) => {
      const y = 200 + i * 96;
      texto(n, M, y, 58, { peso: 600 });
      texto(ref, W - M, y, 26, { derecha: true });
      marca(M - 8, y + 2, n.length * 34 + 16, 66);
      raya(y + 28);
    });
    parrafo(500, [0.9, 0.7]);
    aBoli("nave de Getafe", W - M - 6, 640, 52);
  };

  const paginas = [
    () =>
      albaran(
        "Mobiliario Ortega",
        "Albarán 20418",
        [
          ["40", "Silla operativa", "faltan 2"],
          ["20", "Mesa 160 cm", "ok"],
          ["20", "Cajonera", "1 golpeada"],
          ["12", "Armario bajo", "ok"],
          ["6", "Mesa reunión", ""],
        ],
        "14/12, Luis",
      ),
    () => factura("Envases Duero", "2026-0311", "4.218,60 €"),
    () => correo("Compras, Grupo Alcor", "Repetir pedido", "200 unidades más de la AX-20"),
    hojaDeCalculo,
    pedido,
    () =>
      albaran(
        "Envases Duero",
        "Albarán 7702",
        [
          ["90", "Caja 40 × 30", "ok"],
          ["15", "Film estirable", "faltan 3"],
          ["60", "Cantonera", "ok"],
          ["4", "Precinto", "roto"],
        ],
        "9/12, Eva",
      ),
    () => factura("Mobiliario Ortega", "2026-1187", "1.904,00 €"),
    () => correo("Marina, compras", "Oferta para 2027", "40.000 unidades al mes"),
  ];
  paginas.forEach((pintar, i) => {
    const x = (i % COLUMNAS) * W;
    const y = Math.floor(i / COLUMNAS) * H;
    for (const g of [tinta, datos, mano]) {
      g.save();
      g.beginPath();
      g.rect(x, y, W, H);
      g.clip();
      g.translate(x, y);
    }
    pintar();
    for (const g of [tinta, datos, mano]) g.restore();
  });

  const salida = tinta.getImageData(0, 0, W * COLUMNAS, H * FILAS);
  const d = datos.getImageData(0, 0, W * COLUMNAS, H * FILAS).data;
  const m = mano.getImageData(0, 0, W * COLUMNAS, H * FILAS).data;
  for (let i = 0; i < salida.data.length; i += 4) {
    salida.data[i + 1] = d[i]!;
    salida.data[i + 2] = m[i]!;
  }
  return salida;
}
