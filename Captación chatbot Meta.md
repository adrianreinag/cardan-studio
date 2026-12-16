# Captación con chatbot en Meta

Investigación del 16 de diciembre de 2026 sobre cuánto cuesta captar clientes pyme (piloto: peluquerías) con anuncios de Meta que llevan a nuestro propio bot de WhatsApp.

**En resumen:** cada conversación que abre el anuncio cuesta unos 2-8 €. Cada cliente que paga cuesta unos 100 € en el escenario medio, justo en el límite de 80-100 € que nos permite el modelo de 19,99 €/mes. El margen es mínimo y el resultado depende casi entero de cuántas conversaciones acaban en alta.

## 1. Qué tipo de anuncio

Un **anuncio de clic a WhatsApp**: la persona toca «Enviar mensaje» y se abre un chat con el bot. No hay web ni formulario intermedio; el propio bot hace la demo y el alta.

### Configuración en Meta

- **Objetivo**: «Interacción» (o «Clientes potenciales») con WhatsApp como destino de los mensajes.
- **Mensaje ya escrito**: el chat se abre con algo como «Quiero probarlo en mi peluquería». La persona solo tiene que enviarlo.
- **Ubicaciones**: Reels y Stories de Instagram, más el feed de Facebook. Las peluquerías viven en Instagram.
- **Público**: España, amplio (Advantage+). La segmentación por intereses da poco de sí para llegar a dueños de peluquería; lo que filtra de verdad es el propio anuncio. Si arranca con «Si tienes una peluquería…», solo se para quien la tiene.

### Formato: vídeo vertical de 15-30 segundos

Grabación de pantalla con esta secuencia:

1. **Gancho (2 s)**: «Son las 23:40 y una clienta quiere cita para el sábado. ¿Quién le contesta?»
2. **El bot en acción**: la clienta pide cita y el bot pregunta servicio y hora.
3. **El toque del dueño**: por la mañana le llega la notificación y confirma con un botón.
4. **Cierre**: «19,99 €/mes, sin permanencia. Escríbenos y te enseñamos cómo atendería a TUS clientas.»

### Lo que pasa después del clic

1. El bot pide el nombre de la peluquería o su enlace de Google Maps.
2. Con la ficha de Google (servicios, horario, dirección) monta una demo en directo, y el dueño hace de clienta y pide una cita.
3. Si le convence, se da de alta en el mismo chat, sin salir de WhatsApp.

El segundo paso es la mejor baza: ver su propio negocio respondiendo convence mucho más que cualquier vídeo, y la conversión de chat a alta decide si el coste por cliente sale a 20 € o a 400 €.

### Ángulos para probar (un vídeo por ángulo)

| Ángulo | Gancho |
|---|---|
| Citas perdidas | «¿Cuántas citas pierdes por no contestar mientras cortas el pelo?» |
| Fuera de horario | «Tus clientas escriben a las 11 de la noche. Tu WhatsApp ya contesta.» |
| Precio frente a Booksy | «Citas por WhatsApp, sin comisiones, por 19,99 €» |
| Demo personalizada | «Mándanos el nombre de tu peluquería y mira cómo atendería a tus clientas» |

### Optimización

1. **Primero**: optimizar para conversaciones, que es lo único que Meta puede medir de entrada.
2. **Después**: cuando haya altas, enviárselas a Meta como eventos con la Conversions API para mensajería y optimizar por ellas. En las pruebas A/B que publica Meta, optimizar por lead o compra en vez de por conversación bajó el coste entre un 12 % y un 79 %. No son datos de España, pero el salto puede ser grande.

## 2. Cómo cobra Meta

**Se paga por cada vez que el anuncio aparece en pantalla**, aunque la persona siga deslizando sin pararse. Es el pago por impresiones (CPM). Con un CPM de unos 10 €, cada aparición cuesta alrededor de 1 céntimo.

| Forma de cobro | Cuándo se paga | ¿Disponible en anuncios a WhatsApp? |
|---|---|---|
| Impresiones (CPM) | Cada vez que el anuncio sale en pantalla | Sí; hasta donde sabemos, es la única |
| Clic en el enlace (CPC) | Solo cuando alguien toca | Solo en campañas de tráfico a una web |
| ThruPlay | Cuando ven 15 s del vídeo (o el vídeo entero si es más corto) | Solo en campañas de reproducciones de vídeo |

No es tan grave como suena:

- Meta enseña el anuncio sobre todo a gente parecida a la que ya ha escrito, porque optimiza para el objetivo que le pongas.
- La subasta premia a los anuncios que enganchan. Con un gancho bueno se para más gente, Meta lo considera relevante y baja el CPM. Con uno flojo se pagan impresiones inútiles y además más caras. Por eso importan tanto los 2 primeros segundos del vídeo.

Con números: a 10 € de CPM y 4 € por conversación sale una conversación por cada 400 impresiones. Las otras 399 también se pagan; el precio por conversación sale de dividir lo gastado entre las que escriben.

## 3. Cuánto cuesta el anuncio

| Métrica | España | Fuente |
|---|---|---|
| CPM (1.000 impresiones) | 9,94 € de mediana en 12 meses; de 5,78 € (enero) a 15,67 € (junio); 14,76 € en noviembre de 2026 | Superads, datos agregados |
| CPC (clic) | 0,71 € de media; entre 0,32 € y 1,41 € | Superads |
| Coste por conversación en clic a WhatsApp | 1,50-8 € según el sector; no hay benchmark independiente para España | Blogs de proveedores |
| Impuesto sobre servicios digitales | +3 % sobre el gasto en España desde julio de 2026 | Meta |

Para un anuncio dirigido a **dueños de negocio** (B2B, con un público más estrecho que el del consumidor final) contamos con **3-6 € por conversación**. Las cifras de SaaS B2B que circulan (unos 140 $ por lead) no sirven: son de empresas que venden a empresas grandes. Este caso se parece más a un servicio local barato.

## 4. Del anuncio al cliente que paga

Coste por cliente = coste por conversación ÷ (% de conversaciones que acaban en alta × % de altas que acaban pagando)

| Escenario | € por conversación | Conversación → alta | Alta → pago | **Coste por cliente** |
|---|---|---|---|---|
| Optimista | 2 € | 20 % | 50 % | **20 €** |
| Medio | 4 € | 10 % | 40 % | **100 €** |
| Pesimista | 7 € | 5 % | 30 % | **≈470 €** |

Las dos tasas de conversión son supuestos, no datos medidos, y ahí está todo el riesgo. El precio del clic lo pone Meta, pero lo que pasa dentro del bot depende de nosotros. Si la demo engancha y el alta se hace en menos de 3 minutos, nos acercamos al escenario optimista.

## 5. Reglas de Meta que afectan a las cuentas

- **Los mensajes del bot de captación salen gratis.** Cuando alguien llega desde un anuncio de clic a WhatsApp y se le responde en menos de 24 h, se abre una ventana gratuita de hasta 7 días (solo si escribe desde la app de móvil). En esa ventana no se paga ningún mensaje.
- **Corrección al plan: los mensajes de servicio ya no son gratis sin límite.** Desde el 1 de octubre de 2026 vuelven a cobrarse a partir del 1.001 de cada mes. El cupo es de 1.000 gratis al mes **por número de teléfono**. Si cada peluquería tiene su número, casi ninguna llegará al límite, pero lo que pase de ahí sale de los 19,99 €.
- **En Europa Meta no da todas las métricas de mensajería.** Hay que medir conversaciones y altas en nuestro propio backend, no en el Administrador de Anuncios.
- **El precio cambia mucho según la época.** El CPM baja de 14,76 € en noviembre a unos 6 € en enero. Lanzar la prueba en enero o febrero puede salir a mitad de precio.

## 6. Presupuesto de la primera prueba

Con unas 300 conversaciones y unas 20-30 altas ya tenemos un coste por cliente real. A 4 € la conversación son **unos 1.200-1.500 €**, gastando 40-50 €/día durante 3-4 semanas.

Plan:

1. Empezar solo con peluquerías.
2. Probar 3-4 vídeos, uno por ángulo.
3. Medir por separado el coste por conversación (depende del anuncio) y la conversión de conversación a alta (depende del bot).

## Fuentes

- [Superads: CPM de Facebook en España](https://www.superads.ai/facebook-ads-costs/cpm-cost-per-mille/spain)
- [Superads: CPC de Facebook en España](https://www.superads.ai/facebook-ads-costs/cpc-cost-per-click/spain)
- [Meta: precios de WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/pricing)
- [Kanal: benchmarks de anuncios de clic a WhatsApp 2026](https://getkanal.com/blog/click-to-whatsapp-ads-benchmarks-2026)
- [Spur: benchmarks de anuncios de clic a WhatsApp](https://www.spurnow.com/es/blogs/click-to-whatsapp-ads-benchmarks)
- [Wati: coste de los anuncios de clic a WhatsApp](https://www.wati.io/en/blog/click-to-whatsapp-ads-cost/)
- [Metadata: informe de benchmarks B2B 2026](https://www.metadata.io/benchmark/metadata-b2b-benchmark-report-2026.pdf)
- [WordStream: benchmarks de Facebook Ads 2025](https://www.wordstream.com/blog/facebook-ads-benchmarks-2025)
- [Influee: cuánto cuestan los anuncios de Facebook](https://influee.co/es/blog/how-much-do-facebook-ads-cost)
- [Gurusup: precios de la API de WhatsApp en España](https://gurusup.com/blog/whatsapp-api-pricing)
