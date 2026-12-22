// Uso: node texturas.mjs <carpeta de salida>   (necesita playwright)
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? "playwright");
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1240, height: 2000 } });
await p.goto(new URL("texturas.html", import.meta.url).href, { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
for (const id of ["pantalla", "papel"]) await p.locator("#" + id).screenshot({ path: `${process.argv[2]}/${id}.png` });
await b.close();
