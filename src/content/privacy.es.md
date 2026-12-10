# Política de privacidad

*Fecha de entrada en vigor: 1 de junio de 2026 · Última actualización: 10 de diciembre de 2026*

*Este texto es una traducción del original en inglés; en caso de discrepancia, prevalece la versión en inglés.*

Esta política abarca **Pheron Agent** para macOS y su app complementaria para iPhone, **Pheron Agent Remote**.

**Tus conversaciones no se nos envían.** Ni mensajes, ni archivos, ni historial de tareas: nada de lo que escribes en Pheron Agent se transmite jamás a nuestros servidores. El contenido solo sale de tu Mac cuando usas una función que lo necesita, y solo hacia donde esa función lo necesita: un iPhone que hayas enlazado con tu Mac, una búsqueda o página web que el agente abra por ti, un servicio de terceros que conectes o la inferencia en la nube una vez que la actives. Cada caso se describe a continuación.

---

## Lo que Pheron Agent no hace

- No nos transmite tus instrucciones, respuestas ni historial de tareas, nunca; y tampoco a nadie más, salvo lo descrito más abajo en **Qué se transmite**.
- No recopila analíticas de uso por defecto. Hay un interruptor opcional de informes anónimos en **Settings → Privacy**, desactivado por defecto.
- No incluye SDK publicitarios ni bibliotecas de seguimiento de terceros.
- No vende tus datos a ningún tercero.

## Lo que Pheron Agent necesita

Pheron Agent usa **Supabase Auth** para gestionar las cuentas, con **Iniciar sesión con Apple** como método de autenticación. Al iniciar sesión, te autenticas directamente con Apple (Face ID, Touch ID o contraseña): tus credenciales de Apple ID nunca se comparten con nosotros. Apple confirma tu identidad a Supabase, que crea tu cuenta y emite un token de sesión para la app. Nuestro backend de Supabase solo almacena:

- tu ID de usuario y la dirección de correo que Apple nos facilita (una dirección de reenvío privada de Apple si elegiste **Ocultar mi correo electrónico**), y tu nombre solo si Apple lo comparte;
- una vez que activas una licencia, tu clave de licencia, el ID de activación de Lemon Squeezy y el nombre del Mac que la activó, vinculados a tu ID de usuario, para poder ayudarte con consultas y transferencias de licencia e impedir que una licencia se use en más Mac de los que permite. Si se detecta una licencia activa en demasiados Mac, o se rechaza una activación por ese motivo, también registramos ese evento (ID de usuario, clave de licencia, nombre del Mac y número de activaciones).

Tus conversaciones y archivos nunca se envían a Supabase. Nuestro proyecto de Supabase está alojado en la UE (Fráncfort, Alemania).

Si activas los informes de uso anónimos en los ajustes, los eventos de uso (nombres de herramientas, duración, códigos de error, sin contenido) también se almacenan en Supabase con un ID aleatorio creado en tu Mac, que no está vinculado a tu cuenta ni a tu correo. Puedes desactivarlo en cualquier momento, y los datos se eliminan a petición.

---

## Lo que Pheron Agent almacena localmente

Todo lo que guarda Pheron Agent permanece en tu Mac:

| Datos | Ubicación | Finalidad |
|---|---|---|
| Conversaciones | `~/Library/Application Support/PheronAgent/sessions/` | Continuidad de las sesiones |
| Memoria y resúmenes | `~/Library/Application Support/PheronAgent/memory/` | Contexto entre sesiones |
| Habilidades aprendidas | `~/Library/Application Support/PheronAgent/skills/` | Procedimientos que se mejoran solos |
| Métricas de rendimiento | `~/Library/Application Support/PheronAgent/telemetry/` | Panel de Analytics en el dispositivo |
| Ajustes | macOS UserDefaults | Configuración de la app |
| Credencial de licencia | Llavero de macOS | Validación de la licencia |
| iPhones enlazados (nombre del dispositivo, ID, clave pública) | Llavero de macOS (`remote.pairedDevices.v1`) | Pheron Agent Remote: qué iPhones pueden conectarse |
| Certificado y clave de acceso remoto | Llavero de macOS (`remote.serverIdentity.v1`) | Pheron Agent Remote: cifrado de la conexión con el iPhone |
| Claves de API y tokens de los servicios que conectas | Llavero de macOS | Usar esos servicios en tu nombre |

Puedes eliminar el historial de chat en cualquier momento desde **Settings → Privacy → Delete All Chat History**.

---

## Pheron Agent Remote — app complementaria para iPhone (opcional, desactivada por defecto)

Pheron Agent Remote te permite usar Pheron Agent en tu Mac desde tu iPhone. Funciona solo entre tu iPhone y tu propio Mac dentro de tu red local. **No hay ningún servidor de Pheron de por medio, no hay cuenta y la app para iPhone no funciona fuera de tu red local.**

**En tu Mac**

- **Desactivada por defecto.** El acceso remoto solo se inicia cuando activas **Allow iPhone remote access** en **Settings → AI → PheronAgent Remote (iPhone)**, y un iPhone solo puede conectarse después de enlazarlo escaneando un código que aparece en la pantalla de tu Mac.
- **Solo red local.** Mientras el acceso remoto está activado, tu Mac se anuncia en tu red local (Bonjour) con su nombre de equipo para que tu iPhone pueda encontrarlo. Los dispositivos de la misma red pueden ver ese nombre.
- **Qué se envía a un iPhone enlazado:** lo que muestra la ventana de conversación —títulos de conversaciones, mensajes, progreso de tareas y solicitudes de aprobación— y, para las notificaciones, avisos breves (si una tarea terminó o necesita tu aprobación, el título de la conversación y hasta 400 caracteres de la respuesta).
- **Qué puede hacer un iPhone enlazado:** lo mismo que la ventana de conversación: enviar mensajes, responder a solicitudes de aprobación, detener una tarea, y crear, seleccionar, renombrar o eliminar una conversación.
- **Cifrado y autenticación.** Cada conexión se cifra con TLS 1.3 mediante un certificado creado en tu Mac; el iPhone lo comprueba con la huella incluida en el código de enlace. Cada iPhone demuestra su identidad con una clave privada que nunca sale del iPhone (guardada en su Secure Enclave cuando está disponible).
- **Se almacena:** los nombres, ID y claves públicas de los iPhones enlazados y el certificado de acceso remoto de tu Mac, en el Llavero de macOS (ver la tabla anterior). Puedes quitar un iPhone en cualquier momento en la misma sección; desactivar el acceso remoto detiene todas las conexiones.

**En tu iPhone**

- **Sin recopilación de datos.** Pheron Agent Remote no tiene cuenta, analíticas, publicidad ni seguimiento, y no envía nada ni a nosotros ni a terceros. Solo se comunica con tu Mac enlazado.
- **Se almacena en el iPhone:** el nombre y la huella del certificado del Mac enlazado y la clave propia del iPhone (Llavero de iOS, solo este dispositivo, no incluida en las copias de seguridad), tu elección de apariencia y —si configuras las notificaciones— los nombres de tus redes Wi-Fi de casa (ajustes de la extensión de red de iOS). Las conversaciones se muestran mientras la app está conectada y no se guardan en el iPhone.
- **Notificaciones (opcionales).** Si añades redes Wi-Fi de casa y permites las notificaciones, iOS mantiene una conexión con tu Mac mientras tu iPhone esté en esas redes, incluso con la app cerrada, y muestra los avisos del Mac como notificaciones. Según tus ajustes de notificaciones de iOS, su texto puede aparecer en la pantalla bloqueada. Puedes quitar las redes en los ajustes de la app o desactivar las notificaciones en Ajustes de iOS en cualquier momento.
- **Permisos.** Cámara: solo para escanear el código de enlace. Red local: para encontrar tu Mac y conectarse a él. Notificaciones: solo si decides configurarlas.
- **Eliminación.** **Unpair This iPhone** en los ajustes de la app elimina el enlace y la configuración de notificaciones; eliminar la app borra todo lo que almacenó. Quita también el iPhone en los ajustes de tu Mac.

---

## Archivo de conversaciones (opcional, desactivado por defecto)

Pheron Agent puede importar opcionalmente tu historial de iMessage/SMS, WhatsApp y/o Mail para que el agente responda preguntas sobre conversaciones pasadas («¿qué le dije a X?»). Es totalmente opcional y se hace canal por canal:

- **Ya no se inicia desde los ajustes.** Los controles de importación de la app (antes **Settings → Data & Privacy → Conversation Archive**) se eliminaron el 12/10/2026; ya no se importa nada nuevo al Archivo de conversaciones desde la app. Los resúmenes y perfiles importados anteriormente permanecen en tu base de datos local hasta que los elimines (ver Eliminación de datos más abajo). La importación anterior era opcional por canal (iMessage/SMS, WhatsApp, Mail), solo se iniciaba con una pulsación aparte en **Import** y abarcaba 3, 6 o 9 meses.
- **Solo local.** Nada de lo que se lee de estas fuentes se transmite jamás a ningún sitio. Todos los resúmenes se generan en el dispositivo con el modelo local; nunca se envían a la inferencia en la nube, aunque tengas configurado el modo Cloud para el chat.
- **Los mensajes originales nunca se almacenan.** Durante una importación, el texto original de tus mensajes solo se mantiene en memoria el tiempo justo para que el modelo local lo condense, y luego se descarta; no se escribe en disco de ninguna forma. En su lugar, Pheron Agent almacena **datos derivados**:
  - un breve resumen por tema de lo que se habló (p. ej., «konser rezervasyonu — Cuma akşamı için masa ayrıldı»), y
  - un perfil recalculado por contacto (relación supuesta, tono, temas recurrentes y compromisos/promesas encontrados, extraídos solo de lo que dicen realmente los resúmenes, nunca deducidos).

  Ambos se cifran en reposo (AES-256-GCM, con la clave en el Llavero de macOS) en la misma base de datos local que el resto de la memoria a largo plazo (`~/Library/Application Support/PheronAgent/experience_vault.sqlite`), y se eliminan de la misma forma (ver Eliminación de datos más abajo). El nombre visible de la otra persona, si está disponible, se guarda junto a su identificador original (número de teléfono, correo o ID de WhatsApp); no cruzamos de ninguna otra forma los identificadores con tus Contactos.
- **No se recuperan automáticamente.** Estos resúmenes y perfiles solo se consultan cuando preguntas algo que los necesita; nunca se añaden en silencio a cada turno del chat.
- **Nota importante sobre WhatsApp:** el almacén local de mensajes de WhatsApp en tu Mac no tiene protección de acceso a nivel de macOS (a diferencia de iMessage y Mail, que requieren Acceso total al disco): cualquier app que se ejecute con tu usuario podría leerlo técnicamente. Activar aquí el interruptor de WhatsApp es lo único que separa esa situación de que Pheron Agent lo lea realmente; te lo decimos para que tomes una decisión informada, no porque Pheron Agent añada un riesgo que no existiera ya.
- **iMessage/SMS y Mail** requieren además que concedas Acceso total al disco en Ajustes del Sistema (ver Settings → Permissions): el propio macOS bloquea su lectura sin él.

## Memoria externa (opcional, desactivada por defecto)

Aparte del Archivo de conversaciones, Pheron Agent puede crear un índice privado y consultable de tu propio correo, notas y chats de WhatsApp para que el agente responda preguntas como «¿qué le escribí a X sobre Y?» o «¿qué ponía en la nota que tomé el mes pasado?». Es una función distinta del Archivo de conversaciones: aquel es una importación manual de resúmenes escritos por el modelo; esta guarda fragmentos breves y depurados de tus propios mensajes y los busca cuando se lo pides.

- **Desactivada por defecto, por fuente.** En **Settings → Memory** hay un interruptor principal y uno para cada fuente: Mail, Notas y WhatsApp. Todos empiezan DESACTIVADOS. No se lee, indexa ni abre nada hasta que activas el interruptor principal y al menos una fuente.
- **Qué se lee.** Mail: los buzones Entrada y Enviados (en el periodo de importación que elijas en **Settings → Memory**: 3, 6 o 9 meses, o 2 años, el valor por defecto; se omiten Correo no deseado, Papelera, Borradores y Archivo). Notas: las notas no protegidas con contraseña y que no están en Eliminado recientemente. WhatsApp: las exportaciones de chats que coloques en `~/Documents/PheronAgent Chat Exports` y la base de datos local de WhatsApp Desktop si existe.
- **Permisos.** Mail necesita Acceso total al disco (Settings → Permissions). Notas muestra un aviso único de macOS para permitir que Pheron Agent controle Notas. El almacenamiento local de WhatsApp no tiene protección a nivel de macOS, así que su interruptor es la única barrera; ver la nota en Archivo de conversaciones.
- **Solo local.** Todo permanece en tu Mac y nunca se envía a la inferencia en la nube ni a ningún servidor, aunque el modo Cloud esté configurado para el chat.
- **Cómo se almacena.** En `~/Library/Application Support/PheronAgent/ExternalMemory/ExternalMemory.sqlite`, con títulos, personas y texto cifrados en reposo (AES-256-GCM). La clave es un elemento independiente de tu Llavero de macOS (`external_memory_key`), no la que se usa para el resto de la memoria. Las fechas, el tipo de fuente y una huella del contenido se guardan sin cifrar para poder mantener el índice. Un pequeño archivo junto a ella registra hasta dónde se ha leído cada fuente, de modo que las sincronizaciones solo revisan elementos nuevos.
- **Cuándo se sincroniza.** Una vez poco después del arranque y luego cada pocas horas, en segundo plano y solo cuando el agente está inactivo (no durante la inferencia, no con presión térmica o de memoria, no en Modo de bajo consumo), y además cada vez que pulsas **Sync Now**. La clave de cifrado solo se crea cuando activas la función o pulsas Sync Now, nunca en una ejecución en segundo plano.
- **Cuándo se usa.** Solo cuando preguntas algo que hace referencia a tu correo, notas o chats anteriores. Se entregan como máximo 3 fragmentos breves al modelo local por pregunta, cada uno etiquetado con su fuente y fecha y marcado como datos y no como instrucciones; el texto que parece una instrucción para el agente se elimina antes de almacenarlo y de nuevo antes de usarlo. Cada consulta escribe una línea en el registro de auditoría local (fuente, fechas, recuentos); la pregunta y el texto de los fragmentos no se escriben en el registro.
- **Eliminación.**
  - Desactivar el **interruptor de una fuente** pide confirmación, detiene la sincronización de esa fuente y elimina de forma permanente todo lo indexado de ella.
  - **Delete External Memory Index** (Settings → Memory) elimina todos los elementos indexados, el historial de sincronización y la clave del Llavero, y desactiva la función.
  - **Factory Reset** (Settings → Advanced) hace lo mismo antes de borrar el resto de los datos de la app.
  - **Delete All Chat History** (Settings → Privacy) NO afecta a la Memoria externa, y los botones anteriores no afectan a tu Archivo de conversaciones.
  - Pheron Agent nunca modifica ni elimina tus datos originales de Mail, Notas y WhatsApp.

## API del sistema a las que accede Pheron Agent

La app lee información estándar del sistema macOS para funcionar. Nada de ello se transmite al exterior.

| API | Para qué |
|---|---|
| Marcas de tiempo de archivos | Indicar las fechas de modificación de archivos en la salida de las herramientas |
| Espacio en disco | Avisar antes de descargas de modelos grandes |
| Tiempo de actividad del sistema | Medir la duración de las tareas en el panel de Analytics |
| UserDefaults | Guardar los ajustes de la app |

---

## Qué se transmite — la lista completa

### 1. Autenticación (Supabase Auth + Iniciar sesión con Apple) — siempre activa

Pheron Agent usa Supabase Auth con Iniciar sesión con Apple como proveedor. El proceso al iniciar sesión:

1. Te autenticas con Apple (Face ID, Touch ID o contraseña).
2. Apple devuelve un token a la app: tus credenciales de Apple ID nunca salen de Apple.
3. La app envía ese token a Supabase, que lo verifica y devuelve a la app un token de sesión.

Supabase almacena tu **ID de usuario** y tu **correo electrónico** para mantener tu sesión (además de los datos de licencia descritos en **Lo que Pheron Agent necesita**). Tu sesión se guarda localmente en el Llavero de macOS y se renueva automáticamente. No vendemos ni compartimos estos datos.

### 2. Comprobación automática de actualizaciones (Sparkle)

Pheron Agent usa el framework Sparkle para buscar actualizaciones. Al hacerlo, envía:

- Número de versión de la app
- Versión de macOS
- Arquitectura de CPU (Apple Silicon)
- Dirección IP (inherente a cualquier solicitud de red)

Ningún identificador personal, ningún dato de uso, ningún contenido de conversaciones. No usamos la dirección IP para nada; nuestro proveedor de alojamiento puede conservarla brevemente en registros de acceso estándar.

### 3. Analíticas anónimas opcionales (Supabase) — desactivadas por defecto

Si activas **Share Anonymous Usage Data** en **Settings → Privacy**, Pheron Agent envía a Supabase:

- Nombre de la herramienta, duración en milisegundos y código de error (si lo hay), nunca el contenido de tu tarea
- Eventos de inicio y fin de sesión, y el ID del modelo en uso
- Versión de la app y versión de macOS
- Un ID aleatorio creado en tu Mac para esta instalación: no es tu ID de cuenta ni se deriva de tu hardware

Nunca se incluyen instrucciones, contenido de archivos ni información personal. Puedes desactivarlo en cualquier momento, y todos los eventos almacenados se eliminan a petición en support@pheronagent.com.

### 4. Validación de la licencia (Lemon Squeezy)

Al activar tu clave de licencia, Pheron Agent envía a Lemon Squeezy:

- Tu clave de licencia
- Un nombre de dispositivo (p. ej., «Pheron on MacBook Pro»), derivado del nombre de host de tu Mac

Esto ocurre una vez al activarla y después en cada inicio de la app mientras estés en línea: solo se envían la clave de licencia y un identificador de dispositivo para comprobar que la licencia sigue siendo válida. La app no envía tu nombre, tu correo ni ningún dato personal: Lemon Squeezy ya tiene tu correo de la compra y no lo volvemos a enviar.

Si tu Mac está sin conexión, Pheron Agent sigue funcionando con normalidad. El uso sin conexión no bloquea ni desactiva la app: la validación simplemente se reanuda la próxima vez que haya conexión a internet.

Política de privacidad de Lemon Squeezy: [lemonsqueezy.com/privacy](https://www.lemonsqueezy.com/privacy)

> **Nota:** Lemon Squeezy es el comerciante registrado (merchant of record) de Pheron Agent: vende la licencia, cobra el pago y gestiona los reembolsos. Tu nombre, tu correo y tus datos de pago los recopila Lemon Squeezy en el momento de la compra y se rigen por su política de privacidad; según esa política, se almacenan en Estados Unidos. Nunca recibimos ni almacenamos los datos de tu tarjeta. Si nos solicitas la eliminación de tu cuenta (support@pheronagent.com), eliminaremos tus datos de nuestros sistemas; sin embargo, debes contactar con Lemon Squeezy por separado para eliminar tus registros de compra y facturación de su plataforma.

### 5. Inferencia en la nube (opcional, aún no disponible)

Por defecto, Pheron Agent usa un modelo totalmente local. La inferencia en la nube mediante OpenRouter está integrada en la app, pero aún no está habilitada en esta versión. Cuando esté disponible, añadir una clave de API de OpenRouter en **Settings → AI** enviará tus instrucciones a los servidores de OpenRouter para su procesamiento. Esto:

- Será totalmente opcional
- Requerirá que configures activamente una clave de API
- Se indicará con una insignia visible en la ventana de chat cuando esté activa

Cuando la inferencia en la nube esté activa, se aplicarán las mismas expectativas de privacidad que a cualquier servicio de IA en la nube. Consulta [openrouter.ai/privacy](https://openrouter.ai/privacy).

### 6. Descarga de modelos (Hugging Face)

Los modelos de IA locales que ejecuta Pheron Agent se descargan de Hugging Face (huggingface.co) cuando instalas o cambias de modelo. La solicitud contiene los nombres de archivo del modelo y tu dirección IP (inherente a cualquier solicitud de red); no se envían cuentas, instrucciones ni contenido. Política de privacidad de Hugging Face: [huggingface.co/privacy](https://huggingface.co/privacy)

### 7. Búsqueda web y páginas web

Cuando una tarea necesita información actual, el agente busca en la web y puede abrir páginas web. La consulta de búsqueda (redactada por el agente a partir de tu petición) y las direcciones de las páginas se envían al proveedor de búsqueda o al sitio web, junto con tu dirección IP. Proveedores de búsqueda, por orden: Serper y Brave Search (solo si añades sus claves de API en los ajustes), después DuckDuckGo y Google; como último recurso, Safari. Tu conversación en sí no se envía. A los datos que recibe cada proveedor se aplica su propia política de privacidad.

### 8. Servicios que conectas

Puedes conectar servicios de terceros (por ejemplo GitHub, Notion, Slack, Figma, Adobe, Autodesk, Stripe o redes sociales) en **Settings → Connections**. No se envía nada a un servicio hasta que lo conectas con tu propia cuenta o clave, y después solo lo que necesita una tarea que pidas (por ejemplo, el texto de una publicación que pides al agente que publique, o una búsqueda en tu espacio de trabajo de Notion). Tus claves y tokens se guardan en el Llavero de macOS. A los datos que recibe cada servicio se aplica su propia política de privacidad; puedes desconectar un servicio en cualquier momento en los ajustes.

---

## Eliminación de datos

Para eliminar todos los datos que ha almacenado Pheron Agent:

1. Cierra Pheron Agent.
2. Elimina `~/Library/Application Support/PheronAgent/` de tu Mac.
3. Abre **Acceso a Llaveros**, busca «supabase_session», «license_credential», «external_memory_key», «remote.pairedDevices.v1» y «remote.serverIdentity.v1», y elimina las entradas que encuentres.
4. Elimina la app de tu carpeta Aplicaciones.
5. En tu iPhone, elimina Pheron Agent Remote (se borra todo lo que almacenó).

---

## Tus derechos

### UE / EEE (RGPD)

Si te encuentras en la UE o el EEE, tienes derechos en virtud del Reglamento General de Protección de Datos, entre ellos el derecho de acceso, rectificación, supresión, limitación del tratamiento y oposición al tratamiento de tus datos personales. Conservamos en Supabase los datos de cuenta y licencia enumerados en **Lo que Pheron Agent necesita**. Los usamos para proporcionarte tu cuenta y tu licencia (ejecución de nuestro contrato contigo); los datos de uso anónimos solo se envían con tu consentimiento, que puedes retirar en los ajustes. Conservamos estos datos hasta que nos pidas que los eliminemos. Para solicitar el acceso o la eliminación, escríbenos a la dirección indicada abajo; responderemos en un plazo de 30 días.

### Turquía (KVKK)

El responsable del tratamiento conforme a la Ley turca de Protección de Datos Personales (KVKK, n.º 6698) es Turgay Savacı, Estambul, Turquía. Puedes preguntar si se tratan tus datos, solicitar el acceso, la rectificación o la eliminación y ejercer tus demás derechos del artículo 11 escribiendo a la dirección indicada abajo; responderemos en un plazo de 30 días.

### California (CCPA / CPRA)

Si resides en California, tienes derecho a saber qué información personal se recopila, a eliminarla, a excluirte de su venta (no vendemos datos) y a no sufrir discriminación por ejercer estos derechos.

### Terceros

No vendemos tus datos ni los compartimos con nadie más. Los servicios enumerados en **Qué se transmite** reciben datos directamente de tu Mac solo cuando usas la función correspondiente, y los tratan según sus propias políticas de privacidad. Supabase almacena nuestros datos de cuenta por cuenta nuestra, en la UE, conforme a su acuerdo de tratamiento de datos.

### Otras jurisdicciones

Respetamos los derechos de privacidad de los usuarios en todas las jurisdicciones. Escríbenos si tienes cualquier pregunta.

---

## Contacto

Preguntas sobre privacidad: **support@pheronagent.com**

Desarrollador: Turgay Savacı — Estambul, Turquía
