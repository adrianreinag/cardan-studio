# Chatbot

Plan para montar una empresa de chatbots de WhatsApp para pymes. Tres partes: la estrategia y el modelo de negocio, cómo conectar a los clientes de forma escalable sin dejar inutilizado su móvil, y cuánto cuesta captarlos con anuncios de Meta.

## Estrategia y modelo de negocio

### Tesis

Con la IA, hacer software es casi gratis, así que lo que vale es el canal de distribución. El objetivo no es ganar dinero desde el primer día, sino conseguir muchos clientes pyme y su confianza, y más adelante venderles más (o sustituirles herramientas como Booksy o su CRM).

### Contexto

- En software, la adopción de IA es casi universal, pero no hay un roadmap estándar: hay muchos modelos de madurez que coinciden en una progresión parecida.
- En la pyme española la adopción todavía es baja y entra sobre todo por tareas administrativas y documentales. Hay mucho margen.

### Producto

- **Puerta de entrada**: agente de IA en WhatsApp Business centrado en el negocio del cliente (Meta prohíbe los asistentes genéricos).
- **Modo bandeja como base**: el bot recoge solicitudes estructuradas (cita, pedido, presupuesto) y el negocio confirma con un toque desde una PWA. Funciona sin integraciones y con validación humana.
- **Camino de subida**: bandeja → aprobación automática → integración con su sistema. Integrar solo con el software dominante de cada sector y con un diseño de adaptadores, sin automatizar webs con navegador.
- **Detalles de la PWA**: en iPhone, instalarla en la pantalla de inicio para que lleguen las notificaciones, aviso por WhatsApp como respaldo, acceso sin contraseñas y botones grandes.

### Sectores

Peluquerías como piloto. Con más potencial: clínicas (fisio, estética, dental), veterinarias, talleres, inmobiliarias, alojamientos turísticos, academias y distribuidores B2B.

### Modelo económico

- **Precio**: 19,99 €/mes, sin pago inicial. Para que salgan las cuentas, cada cliente tiene que costar casi cero: alta autoservicio, un solo producto sin desarrollos a medida, modelo de IA barato para el día a día, aprovechar los 1.000 mensajes de servicio gratis de Meta y soporte al dueño automatizado.
- **Riesgos**: la retención (que su día a día y sus datos pasen por tu bandeja) y que Meta lance su propio agente. Tu ventaja frente a eso es la integración con su sistema y la relación con el cliente.

### Captación

- **Descartados**: visitas presenciales (te cuestan demasiado tiempo) y partners a comisión (con ese ticket no hay nada que repartir).
- **Principal**: anuncios en Meta que acaban en tu propio bot, que hace la demo y el alta él solo. El detalle está en «Captación con chatbot en Meta», más abajo.
- **Complemento**: llamadas cortas pidiendo permiso para mandar por WhatsApp una demo generada a partir de su ficha de Google. Siempre con una persona al teléfono, nada de voz de IA en frío, y mejor revisar la base legal con un abogado antes de hacerlo a escala.
- **Métrica clave**: el coste de captar un cliente tiene que quedar por debajo de lo que te deja. Por ejemplo, con 20 meses de permanencia, unos 80-100 € como máximo.

## Conexión escalable: coexistence

**Pregunta de partida:** quiero ser una empresa que monte chatbots, pero de manera muy escalable y sin que el móvil de la empresa quede inutilizado: debería ser el mismo. ¿Cómo lo hago?

Lo que buscas existe: Meta lo llama **coexistence**. Para ofrecerlo a tus clientes de forma escalable, el camino es hacerte **Tech Provider** y montar **Embedded Signup** con coexistence. Cada cliente conecta su número en un par de minutos desde tu web y sigue usando la app de WhatsApp Business en su móvil como siempre.

### Cómo funciona para el cliente

- Entra en tu web, pulsa «Conectar WhatsApp» y se abre el popup de Meta. Si mete un número que ya usa la app Business, Embedded Signup entra automáticamente en el flujo de coexistence. (Fuente: developers.facebook.com)
- No tiene que borrar nada ni cambiar de número. De hecho, no debe dar de baja el número en la app de WhatsApp Business, porque coexistence necesita ese registro. (Fuente: developers.telnyx.com)
- Las empresas que se conectan por Embedded Signup son dueñas de todos sus activos de WhatsApp, y pueden usarlos con otras soluciones de Meta, como los anuncios de clic para WhatsApp. (Fuente: developers.facebook.com)

### Requisitos para ti

Meta pide que ya seas Solution Partner o Tech Provider, sepas usar la Cloud API, tengas un webhook que acepte y procese bien los eventos y uses Embedded Signup con registro de sesión. El webhook ya lo tienes funcionando. (Fuente: developers.facebook.com)

### Hoja de ruta

1. **Papeleo** (empieza ya, es lo que más tarda)
   - Cambia el nombre del portfolio a Cardan y rellena los datos fiscales de CRISOPA SOFTWARE, SLU, que es la titular de la marca. La web y la política de privacidad que pide Meta están en cardan.dev.
   - Verifica el negocio.
   - Date de alta como Tech Provider y pasa la revisión de la app para los permisos `whatsapp_business_management` y `whatsapp_business_messaging`. Te pedirán un vídeo de demo del flujo.
   - Configura Embedded Signup con la opción de coexistence.
2. **Backend multi-cliente** (partiendo de lo que ya hay)
   - Una tabla de clientes con el ID de su cuenta de WhatsApp Business (WABA), el `phone_number_id`, su token cifrado, su base de conocimiento y su configuración.
   - Al terminar el Embedded Signup: cambias el código por el token del cliente y suscribes tu app a su WABA. Es el mismo `subscribed_apps` que hiciste a mano con curl, ahora automático.
   - Un solo webhook para todos los clientes: cada mensaje lleva `metadata.phone_number_id`, y con eso sabes de qué cliente es.
   - Cobro con Stripe, y un panel donde el cliente edita servicios, horarios y tono del bot.
3. **El detalle que lo hace bueno con coexistence**: cuando el dueño contesta desde su móvil, Meta manda ese mensaje a tu webhook como un «eco». Tu bot lo detecta y se calla con ese cliente durante un rato, como el escalado que ya tenemos. Así el bot y la persona no se pisan, y el negocio siente que sigue teniendo el control. Antes de construirlo, confirma en la documentación de coexistence el nombre exacto de esos campos del webhook.
4. **Primer cliente: tú mismo**. Conecta el número de empresa de Crisopa por tu propio Embedded Signup. Si funciona, ya tienes el bot de Crisopa en tu número y la demo para vender.

### Riesgos a tener en cuenta

- **No está garantizado que puedas conectar tu propio número así.** En el foro de Meta hay empresas que han intentado conectar su número con su propio Embedded Signup y no les apareció la opción. Si te pasa, el plan B para tu número es un proveedor como 360dialog; para tus clientes no cambia nada.
- **Hay un límite de velocidad por número**: Meta limita cada número con coexistence a 20 mensajes por segundo a través de la Cloud API. Para un salón o una pyme sobra. (Fuente: developers.telnyx.com)
- **Fricción para el cliente**: necesita WhatsApp Business (no el normal) y una cuenta de Facebook para el popup. Esto conviene explicarlo bien en tu onboarding, porque es donde más se van a atascar.

## Captación con chatbot en Meta

Investigación del 16 de diciembre de 2026 sobre cuánto cuesta captar clientes pyme (piloto: peluquerías) con anuncios de Meta que llevan a nuestro propio bot de WhatsApp.

**En resumen:** cada conversación que abre el anuncio cuesta unos 2-8 €. Cada cliente que paga cuesta unos 100 € en el escenario medio, justo en el límite de 80-100 € que nos permite el modelo de 19,99 €/mes. El margen es mínimo y el resultado depende casi entero de cuántas conversaciones acaban en alta.

### 1. Qué tipo de anuncio

Un **anuncio de clic a WhatsApp**: la persona toca «Enviar mensaje» y se abre un chat con el bot. No hay web ni formulario intermedio; el propio bot hace la demo y el alta.

#### Configuración en Meta

- **Objetivo**: «Interacción» (o «Clientes potenciales») con WhatsApp como destino de los mensajes.
- **Mensaje ya escrito**: el chat se abre con algo como «Quiero probarlo en mi peluquería». La persona solo tiene que enviarlo.
- **Ubicaciones**: Reels y Stories de Instagram, más el feed de Facebook. Las peluquerías viven en Instagram.
- **Público**: España, amplio (Advantage+). La segmentación por intereses da poco de sí para llegar a dueños de peluquería; lo que filtra de verdad es el propio anuncio. Si arranca con «Si tienes una peluquería…», solo se para quien la tiene.

#### Formato: vídeo vertical de 15-30 segundos

Grabación de pantalla con esta secuencia:

1. **Gancho (2 s)**: «Son las 23:40 y una clienta quiere cita para el sábado. ¿Quién le contesta?»
2. **El bot en acción**: la clienta pide cita y el bot pregunta servicio y hora.
3. **El toque del dueño**: por la mañana le llega la notificación y confirma con un botón.
4. **Cierre**: «19,99 €/mes, sin permanencia. Escríbenos y te enseñamos cómo atendería a TUS clientas.»

#### Lo que pasa después del clic

1. El bot pide el nombre de la peluquería o su enlace de Google Maps.
2. Con la ficha de Google (servicios, horario, dirección) monta una demo en directo, y el dueño hace de clienta y pide una cita.
3. Si le convence, se da de alta en el mismo chat, sin salir de WhatsApp.

El segundo paso es la mejor baza: ver su propio negocio respondiendo convence mucho más que cualquier vídeo, y la conversión de chat a alta decide si el coste por cliente sale a 20 € o a 400 €.

#### Ángulos para probar (un vídeo por ángulo)

| Ángulo | Gancho |
|---|---|
| Citas perdidas | «¿Cuántas citas pierdes por no contestar mientras cortas el pelo?» |
| Fuera de horario | «Tus clientas escriben a las 11 de la noche. Tu WhatsApp ya contesta.» |
| Precio frente a Booksy | «Citas por WhatsApp, sin comisiones, por 19,99 €» |
| Demo personalizada | «Mándanos el nombre de tu peluquería y mira cómo atendería a tus clientas» |

#### Optimización

1. **Primero**: optimizar para conversaciones, que es lo único que Meta puede medir de entrada.
2. **Después**: cuando haya altas, enviárselas a Meta como eventos con la Conversions API para mensajería y optimizar por ellas. En las pruebas A/B que publica Meta, optimizar por lead o compra en vez de por conversación bajó el coste entre un 12 % y un 79 %. No son datos de España, pero el salto puede ser grande.

### 2. Cómo cobra Meta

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

### 3. Cuánto cuesta el anuncio

| Métrica | España | Fuente |
|---|---|---|
| CPM (1.000 impresiones) | 9,94 € de mediana en 12 meses; de 5,78 € (enero) a 15,67 € (junio); 14,76 € en noviembre de 2026 | Superads, datos agregados |
| CPC (clic) | 0,71 € de media; entre 0,32 € y 1,41 € | Superads |
| Coste por conversación en clic a WhatsApp | 1,50-8 € según el sector; no hay benchmark independiente para España | Blogs de proveedores |
| Impuesto sobre servicios digitales | +3 % sobre el gasto en España desde julio de 2026 | Meta |

Para un anuncio dirigido a **dueños de negocio** (B2B, con un público más estrecho que el del consumidor final) contamos con **3-6 € por conversación**. Las cifras de SaaS B2B que circulan (unos 140 $ por lead) no sirven: son de empresas que venden a empresas grandes. Este caso se parece más a un servicio local barato.

### 4. Del anuncio al cliente que paga

Coste por cliente = coste por conversación ÷ (% de conversaciones que acaban en alta × % de altas que acaban pagando)

| Escenario | € por conversación | Conversación → alta | Alta → pago | **Coste por cliente** |
|---|---|---|---|---|
| Optimista | 2 € | 20 % | 50 % | **20 €** |
| Medio | 4 € | 10 % | 40 % | **100 €** |
| Pesimista | 7 € | 5 % | 30 % | **≈470 €** |

Las dos tasas de conversión son supuestos, no datos medidos, y ahí está todo el riesgo. El precio del clic lo pone Meta, pero lo que pasa dentro del bot depende de nosotros. Si la demo engancha y el alta se hace en menos de 3 minutos, nos acercamos al escenario optimista.

### 5. Reglas de Meta que afectan a las cuentas

- **Los mensajes del bot de captación salen gratis.** Cuando alguien llega desde un anuncio de clic a WhatsApp y se le responde en menos de 24 h, se abre una ventana gratuita de hasta 7 días (solo si escribe desde la app de móvil). En esa ventana no se paga ningún mensaje.
- **Corrección al plan: los mensajes de servicio ya no son gratis sin límite.** Desde el 1 de octubre de 2026 vuelven a cobrarse a partir del 1.001 de cada mes. El cupo es de 1.000 gratis al mes **por número de teléfono**. Si cada peluquería tiene su número, casi ninguna llegará al límite, pero lo que pase de ahí sale de los 19,99 €.
- **En Europa Meta no da todas las métricas de mensajería.** Hay que medir conversaciones y altas en nuestro propio backend, no en el Administrador de Anuncios.
- **El precio cambia mucho según la época.** El CPM baja de 14,76 € en noviembre a unos 6 € en enero. Lanzar la prueba en enero o febrero puede salir a mitad de precio.

### 6. Presupuesto de la primera prueba

Con unas 300 conversaciones y unas 20-30 altas ya tenemos un coste por cliente real. A 4 € la conversación son **unos 1.200-1.500 €**, gastando 40-50 €/día durante 3-4 semanas.

Plan:

1. Empezar solo con peluquerías.
2. Probar 3-4 vídeos, uno por ángulo.
3. Medir por separado el coste por conversación (depende del anuncio) y la conversión de conversación a alta (depende del bot).

### Fuentes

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
