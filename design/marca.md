# Marca Cardan

Guía de logo, descriptor, lema, color y tipografía. Actualizada el 22 de diciembre de 2026.

Lo marcado como **propuesta** es un valor de partida que todavía no se ha validado. El resto está decidido.

## Lo esencial

| Elemento | Decisión |
| --- | --- |
| Nombre | Cardan. En el logo, siempre en minúscula; en los textos, con mayúscula inicial |
| Descriptor | Software e IA para empresas |
| Lema | Hacemos que la IA encaje en tu negocio |
| Público | Empresas con equipo y procesos propios (por ejemplo, una distribuidora de 60 empleados), a menudo sin equipo técnico |
| Criterio general | Claridad antes que ingenio |

## La idea

Un cardán es una junta mecánica que transmite el giro entre dos ejes que no están alineados. Cardan hace eso entre un negocio y la tecnología.

La idea está en el logo de forma discreta: la «n» tiene el hombro cortado y de ese corte sale una pieza azul, el segundo eje. **No hace falta que nadie la descubra.** El logo tiene que funcionar para quien no sepa qué es un cardán, y de explicar qué hacemos se encargan el descriptor y los textos.

Si alguien pregunta por el nombre, o en una página sobre nosotros:

> Un cardán transmite el movimiento entre dos ejes que no están alineados. Nosotros hacemos eso entre tu negocio y la tecnología.

## Logo

### Construcción

- **Letras «c», «a», «r», «d»:** Outfit SemiBold 600, con sus trazados y su espaciado originales.
- **«n»:** dibujada aparte, toda de tramos rectos. Mantiene el ancho y la altura de la «n» de Outfit, y todos sus tramos miden 131 unidades, el grosor de los trazos verticales de la fuente.
- **Corte:** a 45°, de 164 unidades por lado.
- **Pieza azul:** un rectángulo tan ancho como el corte (232 unidades) y de 145 de largo, separado 34 unidades de la «n».

Outfit tiene licencia SIL OFL, que permite usarla en un logo comercial. Cualquiera puede escribir «cardan» con ella: lo distintivo es la «n» con su eje.

### Versiones

Todas están en `design/logo/final/`.

| Archivo | Cuándo usarlo |
| --- | --- |
| `cardan-logo.svg` | Por defecto, sobre blanco o acero |
| `cardan-logo-negativo.svg` | Sobre grafito u otros fondos oscuros |
| `cardan-logo-grafito.svg` | Una sola tinta sobre fondo claro: sellos, facturas, fax o grabado |
| `cardan-logo-blanco.svg` | Una sola tinta sobre fondo oscuro o de color |
| `cardan-logo-descriptor.svg` y `-negativo` | Donde no hay contexto: tarjetas, firma de correo, propuestas |
| `cardan-simbolo.svg` y variantes | La «n» sola, donde el nombre ya aparece cerca: foto de perfil, avatar |
| `favicon.svg` | Solo por debajo de 32 px. Es otro dibujo, con el doble de separación para que las piezas no se peguen |
| `apple-icon.svg` | Icono de pantalla de inicio, con fondo blanco |

### Espacio y tamaño (propuesta)

- **Margen libre:** alrededor del logo, como mínimo, el ancho de la «n».
- **Logo solo:** mínimo 20 px de alto en pantalla. En la cabecera de la web va a 28 px.
- **Logo con descriptor:** mínimo 56 px de alto. Por debajo, el descriptor no se lee; usa el logo solo.
- **Símbolo:** mínimo 32 px. Por debajo, usa `favicon.svg`.

### Sí

- Usa los archivos de `final/` tal cual, y el componente `Logo` en la web.
- Elige la versión según el fondo: color sobre claro, negativo sobre oscuro.
- Deja que sea lo único con esa forma en la página.
- Si solo hay una tinta, usa la versión de una tinta completa.

### No

- **No lo escribas con la fuente Outfit.** Sale una «n» redonda y sin eje: no es el logo.
- **No lo conviertas en ilustración ni le pongas etiquetas.** Se probó en la portada, con «Tu negocio» en la «n» e «IA» en la pieza azul, y parecía una diapositiva.
- No alargues la pieza azul ni la reduzcas a un punto: se lee como una tilde o se pierde la idea.
- No quites la pieza azul, no la muevas ni la juntes con la «n».
- No redondees las esquinas de la «n» ni de la pieza.
- No cambies los colores ni pintes otras letras de azul.
- No lo inclines, no lo deformes y no le pongas sombras, degradados, contornos ni volumen.
- No pongas otro símbolo al lado: la «n» ya es el símbolo.
- No uses la versión en color sobre grafito: el azul oscuro casi no se ve (contraste 1,5).

## Descriptor

> Software e IA para empresas

Dice qué hacemos. Es soso a propósito.

**Sí:** tarjetas, firma de correo, perfiles en redes, portada de propuestas, título de la web en buscadores.

**No:**

- No lo pongas en la cabecera de la web: a ese tamaño no se lee y el titular ya lo explica.
- No lo cambies según la ocasión («soluciones de IA», «transformación digital»…).
- No le pongas punto final.

## Lema

> Hacemos que la IA encaje en tu negocio

Dice qué gana el cliente. Se eligió por ser el más claro de los que se barajaron.

**Sí:** pie de la web, cierre de propuestas y presentaciones, biografía de redes si hay sitio.

**No:**

- No lo uses como titular de una página: el titular tiene que hablar de algo concreto.
- No lo pegues al logo. Junto al logo va el descriptor.
- No juntes lema y descriptor en la misma línea.
- No le pongas punto final cuando vaya suelto.

## Color

| Nombre | Hex | Uso |
| --- | --- | --- |
| Blanco | `#FFFFFF` | Fondo principal |
| Acero | `#E9EDEF` | Fondo de secciones destacadas |
| Grafito | `#1C2B33` | Texto, letras del logo, pie |
| Azul | `#1238A8` | Pieza del logo, botones y enlaces |
| Azul claro | `#7F9BFF` | Solo sobre grafito: pieza del logo en negativo y foco |

Apoyo: `#43545D` para texto secundario, `#566770` para texto terciario, `#CFD7DB` para líneas, `#E4EAF8` para fondos azulados y `#0C2878` para botones al pasar el ratón.

Contraste medido (el mínimo para texto normal es 4,5):

| Color | Sobre blanco | Sobre acero | Sobre grafito |
| --- | --- | --- | --- |
| Grafito | 14,6 | 12,4 | – |
| Texto secundario | 7,9 | 6,7 | – |
| Texto terciario | 5,9 | 5,0 | – |
| Azul | 9,7 | 8,3 | 1,5, no usar |
| Azul claro | 2,6, no usar | 2,2, no usar | 5,6 |

**Sí:** reserva el azul para lo que se puede pulsar y para el logo.

**No:** no vuelvas al fondo crema ni al verde de la primera versión, y no añadas un segundo color de acento.

## Tipografía

**Archivo**, para todo salvo el logo. Se sirve desde nuestro dominio, así que se ve igual en todos los dispositivos.

- **Titulares:** peso 500 y ancho 110 %.
- **Texto:** peso 400 y ancho normal.
- **Botones y datos destacados:** peso 600.

**No** uses Outfit en titulares: se parecería demasiado al logo y le quitaría fuerza.

## Cómo escribimos

- Con palabras que usaría el cliente: «contestar mensajes», «apuntar citas», «copiar datos de un papel».
- Tratamos de tú y somos concretos: qué hace, cuánto cuesta y qué pasa después.
- Si algo no merece la pena, lo decimos.

**No:**

- «Pyme»: una empresa de 60 empleados no se reconoce en la palabra. Decimos «empresa», o «negocio» en el chatbot.
- Ejemplos de autónomos o de bar en la web general. Que sean de almacén, comercial, compras o administración. El chatbot sí habla de peluquerías, que es por donde empieza.
- Jerga: «soluciones», «potenciar», «sinergias», «transformación digital».
- Metáforas mecánicas para explicar el servicio.
- Clientes, cifras o testimonios que no sean reales.
- Separadores « · » en los textos de la web.

## Aspecto general

**Buscamos:** geometría limpia, sobriedad y un solo detalle con carácter. Enseñar el producto o el trabajo real.

**Evitamos,** por lo descartado al diseñar el logo:

- Piezas mecánicas, engranajes o cardanes dibujados: demasiado explícito.
- Cruces, que recuerdan a una farmacia o una veterinaria.
- Bordes blandos y letras hinchadas.
- Letras gruesas e inclinadas, que parecen de tienda de deportes.
- Letras cuadradas de dos colores, que parecen de tienda de ordenadores de los 90 o de taller.

### En la web

- **Enseñar antes que contar.** La portada abre con un trabajo resuelto («Te llega así», «Te queda así») y el chatbot, con una conversación. Los ejemplos inventados se presentan como ejemplos.
- **Bloques de color de lado a lado**, no cajas con borde sobre blanco.
- **Mucho contraste de tamaño:** titulares muy grandes y texto normal, con poco en medio.
- **Esquinas rectas,** como las de la «n». Solo se redondean las burbujas de chat, que en la realidad lo son.
- **Un bloque entero en azul** solo si todo él es un enlace, como el del chatbot en la portada.
- **Un solo efecto grande por página,** y que cuente lo que hacemos. El de la portada es el vendaval: albaranes, facturas y correos entran revueltos y quedan en filas, con los datos subrayados. Lo demás se mueve poco o nada.
- **Nada tapa el texto.** Los papeles vuelan por la derecha; el titular va sobre fondo limpio.
- **Imágenes propias, no de archivo.** Objetos de trabajo reconocibles (papeles, un móvil), en blanco, grafito, acero y azul. Se renderizan con Blender desde `design/imagenes/`.

## Cómo se llegó aquí

1. **Primera tanda, 24 bocetos hechos con Codex.** Solo gustó de verdad C8: «cardan» en letras geométricas, de un color y con el hombro de la «n» cortado.
2. **Segunda tanda, en SVG** (`design/logo/lamina.html`). Pablo propuso que una forma de otro color hiciera de segundo eje. Se eligió P6, con el eje saliendo del corte.
3. **Tercera tanda, sobre Outfit 600** (`design/logo/outfit/lamina.html`). Se sustituyeron las letras dibujadas a mano por una fuente real.
4. **Cuarta tanda, «n» recta** (`design/logo/outfit/lamina-n-recta.html`). Se eligió **R1**, que es el logo actual.

## Archivos y cómo regenerarlos

| Ruta | Qué es |
| --- | --- |
| `design/logo/final/` | Los únicos archivos que se deben usar |
| `design/logo/outfit/generar.py` | Dibuja las variantes sobre Outfit |
| `design/logo/outfit/cerrar.py` | Exporta el logo y escribe `apps/web/components/Logo.tsx` |
| `design/logo/outfit/descriptor.py` | Añade el descriptor |
| `design/imagenes/` | Texturas (`texturas.html`) y escenas (`render.py`) de la torre de papeles y el móvil |
| `apps/web/components/vendaval/` | Efecto 3D de la portada, en WebGL2 sin librerías |
| `apps/web/app/globals.css` | Colores y tipografía de la web, en variables |
| `apps/web/lib/site.ts` | Textos del descriptor y del lema |

Los scripts necesitan Python con `fonttools`, `skia-pathops` y `uharfbuzz`, y las fuentes Outfit 600 y Archivo 500 en TTF, que se descargan de Google Fonts y no están en el repo. Desde `design/logo/outfit/`, y en este orden:

```bash
python cerrar.py ruta/a/Outfit-600.ttf
python descriptor.py ruta/a/Outfit-600.ttf ruta/a/Archivo-500.ttf
```

Los scripts no actualizan los iconos de la web. `icon.svg` es una copia de `favicon.svg`; `favicon.ico` y `apple-icon.png` hay que volver a exportarlos desde `favicon.svg` y `apple-icon.svg`.

## Pendiente

- **Comprobar que no haya marcas registradas parecidas** antes de imprimir o anunciar nada. «Cardan» es un término técnico común.
- Validar los tamaños mínimos y el margen propuestos.
- Equivalencias de color para imprenta (CMYK y Pantone).
- Imagen para compartir enlaces (Open Graph).
