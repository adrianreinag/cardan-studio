import { COLUMNAS, FILAS, dibujarDocumentos } from "./documentos";

/**
 * Papeles que entran revueltos por la derecha y quedan ordenados a la
 * izquierda, debajo del titular. La posición de cada hoja depende solo del tiempo, así que todo el
 * movimiento se calcula en el vertex shader y la CPU no toca las hojas.
 *
 * Es WebGL2 sin librerías: una malla, un dibujo por fotograma.
 */

const CARRILES = 17;
const POR_CARRIL = 62;
const PASO_X = 1.16;
const PASO_Z = 1.6;
const DIV_X = 6;
const DIV_Y = 8;

const VERTICES = /* glsl */ `#version 300 es
precision highp float;

in vec2 aPunto;      // esquina de la hoja, de -0.5 a 0.5
in vec2 aLugar;      // carril y puesto en la fila
in vec4 aAzar;

uniform mat4 uCamara;
uniform float uTiempo;
uniform float uFrente;   // recorrido a partir del cual todo está en orden
uniform float uVuelo;    // altura del vendaval
uniform vec3 uRaton;     // punto del plano bajo el puntero, y su fuerza

out vec2 vUv;
out vec3 vNormal;
out vec3 vPos;
flat out vec4 vAzar;
out float vMarca;

mat3 girar(vec3 a) {
  vec3 s = sin(a), c = cos(a);
  return mat3(c.y, 0., -s.y, 0., 1., 0., s.y, 0., c.y)
       * mat3(1., 0., 0., 0., c.x, s.x, 0., -s.x, c.x)
       * mat3(c.z, s.z, 0., -s.z, c.z, 0., 0., 0., 1.);
}

void main() {
  const float LARGO = float(${POR_CARRIL}) * ${PASO_X};
  float d = mod(aLugar.y * ${PASO_X} + uTiempo * .62, LARGO) - LARGO * .5;
  // Antes del frente las hojas van más juntas: ahí está el atasco.
  float r = d - uFrente;
  float x = uFrente + .74 * r + .26 * sqrt(r * r + 9.) - .78;

  float caos = 1. - smoothstep(-7.5, .5, r + (aAzar.x - .5) * 3.5);
  float lejos = smoothstep(0., 16., -r);
  float t = uTiempo;
  vec4 f = aAzar * 6.2832;

  // El recorrido va hacia la izquierda.
  vec3 lugar = vec3(-x, 0., (aLugar.x - float(${CARRILES - 1}) * .5) * ${PASO_Z});
  vec3 vuelo = vec3(
    sin(t * .31 + f.x) * 1.6 + (aAzar.y - .5) * 5.,
    1.2 + aAzar.z * aAzar.z * (4.5 + 5.5 * lejos) + sin(t * .47 + f.y + x * .35) * 1.1,
    (aAzar.w - .5) * 9. + sin(t * .27 + f.z + x * .22) * 2.2);
  vuelo.y *= uVuelo;
  lugar += vuelo * caos;

  // El puntero levanta las hojas ordenadas y aparta las que vuelan.
  vec2 dr = lugar.xz - uRaton.xy;
  float viento = exp(-dot(dr, dr) / 5.) * uRaton.z;
  lugar.y += viento * 1.5;
  lugar.xz += normalize(dr + .001) * viento * .5 * caos;

  vec3 giro = vec3(
    sin(t * (.35 + aAzar.x * .5) + f.y) * 1.5 + (aAzar.z - .5) * 2.4,
    sin(t * (.30 + aAzar.y * .4) + f.z) * 1.3 + (aAzar.w - .5) * 3.,
    sin(t * (.22 + aAzar.z * .4) + f.x) * 1.2 + (aAzar.x - .5) * 3.4) * caos;
  giro.x += viento * .55 * sin(t * 1.7 + f.x);
  giro.z += viento * .35 * sin(t * 1.3 + f.y);

  // Curvatura del papel, con su normal.
  vec2 eje = normalize(vec2(cos(f.w), sin(f.w)) + .001);
  float s = dot(aPunto, eje);
  float k = (caos * (.35 + .75 * aAzar.y) + viento * .5) * sin(t * .9 + f.z + s * 2.);
  vec3 local = vec3(aPunto.x, k * s * s * 1.6, -aPunto.y * 1.414);
  vec3 n = normalize(vec3(-3.2 * k * s * eje.x, 1., 3.2 * k * s * eje.y / 1.414));

  mat3 g = girar(giro);
  vec3 pos = lugar + g * local;

  vUv = aPunto + .5;
  vNormal = g * n;
  vPos = pos;
  vAzar = aAzar;
  vMarca = smoothstep(1.5, 4.5, r - aAzar.y * 2.5);
  gl_Position = uCamara * vec4(pos, 1.);
}`;

const FRAGMENTOS = /* glsl */ `#version 300 es
precision highp float;

in vec2 vUv;
in vec3 vNormal;
in vec3 vPos;
flat in vec4 vAzar;
in float vMarca;

uniform sampler2D uPapeles;
uniform vec3 uOjo;
uniform vec3 uFondo;
uniform float uNiebla;

out vec4 color;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uOjo - vPos);
  bool cara = dot(n, v) > 0.;
  if (!cara) n = -n;

  float pagina = floor(vAzar.w * ${COLUMNAS * FILAS - 0.01});
  vec2 casilla = vec2(mod(pagina, ${COLUMNAS}.), floor(pagina / ${COLUMNAS}.));
  vec2 uv = (casilla + clamp(vec2(vUv.x, 1. - vUv.y), .004, .996)) / vec2(${COLUMNAS}., ${FILAS}.);
  vec3 t = texture(uPapeles, uv).rgb;
  if (!cara) t = vec3(mix(1., t.r, .08), 0., 0.);

  vec3 papel = mix(vec3(.965, .975, .98), vec3(.86, .90, .97), step(.8, vAzar.z));
  float subrayado = t.g * smoothstep(0., .06, vMarca * 1.06 - vUv.x);
  papel = mix(papel, vec3(.56, .67, 1.), subrayado);
  vec3 c = mix(vec3(.09, .15, .19), papel, t.r);
  c = mix(c, vec3(.05, .16, .56), t.b);

  vec3 l = normalize(vec3(-.35, .85, .5));
  float difusa = max(dot(n, l), 0.);
  float trasluz = max(dot(-n, l), 0.) * .32;
  vec3 luz = vec3(.25, .31, .37) + vec3(.80, .79, .77) * (difusa + trasluz);
  c *= luz;

  float dist = length(uOjo - vPos);
  float niebla = 1. - exp(-pow(max(dist - 7., 0.) * uNiebla, 1.6));
  color = vec4(mix(c, uFondo, clamp(niebla, 0., 1.)), 1.);
}`;

type V3 = [number, number, number];
const resta = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cruz = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const punto = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unidad = (a: V3): V3 => {
  const m = Math.hypot(...a);
  return [a[0] / m, a[1] / m, a[2] / m];
};
const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;
const mezcla3 = (a: V3, b: V3, t: number): V3 => [
  mezcla(a[0], b[0], t),
  mezcla(a[1], b[1], t),
  mezcla(a[2], b[2], t),
];
const suave = (t: number) => t * t * (3 - 2 * t);

function programa(gl: WebGL2RenderingContext) {
  const p = gl.createProgram();
  for (const [tipo, codigo] of [
    [gl.VERTEX_SHADER, VERTICES],
    [gl.FRAGMENT_SHADER, FRAGMENTOS],
  ] as const) {
    const s = gl.createShader(tipo)!;
    gl.shaderSource(s, codigo);
    gl.compileShader(s);
    gl.attachShader(p, s);
    gl.deleteShader(s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    const info = gl
      .getAttachedShaders(p)!
      .map((s) => gl.getShaderInfoLog(s))
      .join("\n");
    throw new Error(`Vendaval: ${gl.getProgramInfoLog(p)}\n${info}`);
  }
  return p;
}

/** Azar fijo, para que la composición sea siempre la misma. */
function azar(semilla: number) {
  let a = semilla;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Vendaval = {
  /** Cuánto se ha bajado por la portada, de 0 a 1. */
  avance(p: number): void;
  /** Puntero en coordenadas de -1 a 1, o null si ha salido. */
  puntero(p: [number, number] | null): void;
  medir(): void;
  activar(si: boolean): void;
  destruir(): void;
};

export function crearVendaval(
  lienzo: HTMLCanvasElement,
  opciones: { fuente: string; fuenteBoli: string; quieto: boolean },
): Vendaval | null {
  const gl = lienzo.getContext("webgl2", {
    alpha: false,
    antialias: true,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const prog = programa(gl);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  const malla: number[] = [];
  for (let j = 0; j < DIV_Y; j++)
    for (let i = 0; i < DIV_X; i++)
      for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]] as const)
        malla.push((i + a) / DIV_X - 0.5, (j + b) / DIV_Y - 0.5);

  const rnd = azar(20418);
  const hojas: number[] = [];
  for (let c = 0; c < CARRILES; c++)
    for (let i = 0; i < POR_CARRIL; i++)
      hojas.push(c, i, rnd(), rnd(), rnd(), rnd());
  const total = CARRILES * POR_CARRIL;

  const atributo = (nombre: string, n: number, zancada: number, desde: number, porHoja: boolean) => {
    const l = gl.getAttribLocation(prog, nombre);
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, n, gl.FLOAT, false, zancada, desde);
    if (porHoja) gl.vertexAttribDivisor(l, 1);
  };
  const bufMalla = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, bufMalla);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(malla), gl.STATIC_DRAW);
  atributo("aPunto", 2, 0, 0, false);
  const bufHojas = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, bufHojas);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(hojas), gl.STATIC_DRAW);
  atributo("aLugar", 2, 24, 0, true);
  atributo("aAzar", 4, 24, 8, true);

  const textura = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, textura);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    dibujarDocumentos(opciones.fuente, opciones.fuenteBoli),
  );
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  if (aniso)
    gl.texParameterf(
      gl.TEXTURE_2D,
      aniso.TEXTURE_MAX_ANISOTROPY_EXT,
      Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)),
    );

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uCamara = u("uCamara");
  const uTiempo = u("uTiempo");
  const uFrente = u("uFrente");
  const uRaton = u("uRaton");
  const uVuelo = u("uVuelo");
  const uOjo = u("uOjo");
  const uNiebla = u("uNiebla");
  gl.useProgram(prog);
  gl.uniform3f(u("uFondo"), 28 / 255, 43 / 255, 51 / 255);
  gl.clearColor(28 / 255, 43 / 255, 51 / 255, 1);
  gl.enable(gl.DEPTH_TEST);

  let cuadro = 0;
  let antes = 0;
  let tiempo = 40;
  let entrada = opciones.quieto ? 1 : 0;
  let meta = 0;
  let avance = 0;
  let raton: [number, number] | null = null;
  const viento = { x: 0, z: 0, fuerza: 0 };
  let activo = false;

  function medir() {
    const escala = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = Math.round(lienzo.clientWidth * escala);
    const h = Math.round(lienzo.clientHeight * escala);
    if (w && h && (lienzo.width !== w || lienzo.height !== h)) {
      lienzo.width = w;
      lienzo.height = h;
    }
    if (!activo) pintar();
  }

  function pintar() {
    const aspecto = lienzo.width / Math.max(1, lienzo.height);
    const p = suave(avance);
    // En vertical se ve menos ancho: la cámara se aleja y sigue al frente.
    const alto = Math.max(0, Math.min(1, (1.5 - aspecto) / 1));
    const ojo = mezcla3(
      mezcla3([-3.6, 6.2, 15.5], [-1.6, 9.5, 20], alto),
      mezcla3([-15, 5, 13], [-13, 7.5, 18], alto),
      p,
    );
    const mira = mezcla3(
      mezcla3([-2.6, 4.1, 0], [-1.2, 5.4, 0], alto),
      mezcla3([-19, 2.3, -4], [-14.5, 4.2, -2], alto),
      p,
    );
    const atras = unidad(resta(ojo, mira));
    const lado = unidad(cruz([0, 1, 0], atras));
    const arriba = cruz(atras, lado);
    const f = 1 / Math.tan((40 * Math.PI) / 360);
    const fx = f / aspecto;
    const cerca = 0.5;
    const lejos = 90;
    const a = (lejos + cerca) / (cerca - lejos);
    const b = (2 * lejos * cerca) / (cerca - lejos);
    const tx = -punto(lado, ojo);
    const ty = -punto(arriba, ojo);
    const tz = -punto(atras, ojo);
    // prettier-ignore
    const camara = [
      fx * lado[0], f * arriba[0], a * atras[0], -atras[0],
      fx * lado[1], f * arriba[1], a * atras[1], -atras[1],
      fx * lado[2], f * arriba[2], a * atras[2], -atras[2],
      fx * tx,      f * ty,        a * tz + b,   -tz,
    ];

    let hay = 0;
    if (raton) {
      const [rx, ry] = raton;
      const dir: V3 = [0, 1, 2].map(
        (i) => (rx / fx) * lado[i]! + (ry / f) * arriba[i]! - atras[i]!,
      ) as V3;
      const s = -ojo[1] / dir[1];
      if (dir[1] < -0.02 && s < 45) {
        hay = 1;
        const x = ojo[0] + dir[0] * s;
        const z = ojo[2] + dir[2] * s;
        const salto = viento.fuerza < 0.02 ? 1 : 0.12;
        viento.x = mezcla(viento.x, x, salto);
        viento.z = mezcla(viento.z, z, salto);
      }
    }
    viento.fuerza = mezcla(viento.fuerza, hay, 0.06);

    const e = 1 - Math.pow(1 - entrada, 3);
    gl!.viewport(0, 0, lienzo.width, lienzo.height);
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    gl!.uniformMatrix4fv(uCamara, false, camara);
    gl!.uniform1f(uTiempo, tiempo);
    gl!.uniform1f(uFrente, mezcla(24, mezcla(-0.7, -0.5, alto), e));
    gl!.uniform1f(uVuelo, mezcla(1, 0.55, alto));
    gl!.uniform3f(uRaton, viento.x, viento.z, viento.fuerza);
    gl!.uniform3f(uOjo, ...ojo);
    gl!.uniform1f(uNiebla, mezcla(0.036, 0.03, alto));
    gl!.drawArraysInstanced(gl!.TRIANGLES, 0, malla.length / 2, total);
  }

  function bucle(ahora: number) {
    const dt = Math.min(0.05, (ahora - antes) / 1000 || 0);
    antes = ahora;
    tiempo += dt;
    entrada = Math.min(1, entrada + dt / 2.6);
    avance = mezcla(avance, meta, 1 - Math.exp(-dt * 9));
    pintar();
    cuadro = requestAnimationFrame(bucle);
  }

  return {
    avance: (p) => {
      meta = p;
    },
    puntero: (p) => {
      raton = p;
    },
    medir,
    activar(si) {
      if (opciones.quieto || si === activo) return;
      activo = si;
      cancelAnimationFrame(cuadro);
      if (si) {
        antes = performance.now();
        cuadro = requestAnimationFrame(bucle);
      }
    },
    destruir() {
      cancelAnimationFrame(cuadro);
      gl.deleteTexture(textura);
      gl.deleteBuffer(bufMalla);
      gl.deleteBuffer(bufHojas);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
    },
  };
}
