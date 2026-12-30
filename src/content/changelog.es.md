# Registro de cambios

Todos los cambios notables de este proyecto se documentan en este archivo.

El formato se basa en [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), y este proyecto se adhiere al [Versionado Semántico](https://semver.org/spec/v2.0.0.html).

## [1.1.2] - 2026-12-30

### Añadido
- **Dashboards HTML Interactivos sin Conexión (`dashboard_builder`)** — Paneles HTML autónomos con cuadrículas KPI, tablas ordenables, gráficos SVG y vista previa en el chat.
- **Dictado por Voz y Entrenador Multilingüe** — Dictado en el dispositivo desde la barra de entrada con selector rápido de 5 idiomas (`TR`, `EN`, `DE`, `FR`, `ES`) y velocidades TTS (`0.8×`, `1.0×`, `1.15×`).
- **Enlaces a Archivos y Tarjetas de Acción** — Cada archivo creado incluye un enlace clicable y una tarjeta **Abrir / Mostrar en Finder**.
- **Edición de Vídeo Headless y Transcripción Local** — `video_processor` (FFmpeg / VideoToolbox / Apple Vision, `yt-dlp`) y `media_transcribe` (Whisper / Apple Speech local con exportación `.srt`, `.vtt`, `.ass`).
- **32 Paquetes de Especialización y System Design** — Ampliado a **32 paquetes**: **Diseño Gráfico**, **Three.js & WebGL 3D**, **Animación 2D & Manim**, **Tutor de Idiomas** (MCER A1–C2), **Ingeniería de Videojuegos** (Godot 4, Unity 6, Unreal 5.9) y **Entrenador Fitness** (rutinas en casa/gimnasio, RPE/RIR, sustitución de ejercicios, tarjeta HTML5).
- **96 Herramientas Nativas: Unity 6 MCP, ArchiCAD BIM y Apps por Defecto** — Añadidos `unity_engine_tool`, `archicad_bim_tool`, soporte **Unreal Engine 5.9**, consulta/cambio de apps predeterminadas en macOS y bloques Blender 5.2 Cycles.

### Corregido
- **Cambio de Chats, Cierre al Pulsar Micrófono y Estabilidad** — Corregido el cambio de conversación en la barra lateral, claves de privacidad de micrófono/voz, bucles de repetición y etiquetas de pasos fallidos.
- **Enrutamiento de herramientas, integridad documental y mejoras de interfaz** — Corregidos el bloqueo de idioma objetivo en el Tutor de Idiomas, los saltos de línea doblemente escapados en `write_file`, las etiquetas prematuras de pasos completados, el conteo real de herramientas activas/totales en Barra de Menú y Analítica, la selección/copia completa de respuestas, el cálculo matemático local instantáneo en lenguaje natural y el diseño de Ajustes → AI.

## [1.1.1] - 2026-12-15

### Añadido
- **Pheron Agent Remote para iPhone (iOS 26)** — App complementaria en red Wi-Fi local con emparejamiento QR (TLS 1.3 + Secure Enclave), espejo de chat y aprobaciones en vivo, progreso de tareas, Local Push y soporte EN/TR.
- **26 paquetes de especialización integrados y 7 perfiles de rol** — Guías bajo demanda en 9 disciplinas (0 tokens extra en chats normales) con búsqueda, filtros, vista previa y selector opcional en Onboarding.
- **Importación/exportación `agentskills.io` y `.skillsbundle`** — Revisión previa de seguridad, symlinks y scripts en **Settings → AI → Skills Options…**, evidencias **Origin & Impact**, aviso **Broad scope**, **Undo** y **Disable / Enable / Delete / Export…**.
- **Integraciones de Xcode 27.3** — Flujo nativo de String Catalog (`.xcstrings`) en `xcode_mcp_tool`, soporte oficial `xcrun lldb-mcp` (`lldb_mcp_tool`), **Import from Xcode…** (`xcrun agent skills export`) e indexación local CoreSpotlight / App Intents 27.3 para conversaciones.
- **Verificación inteligente de registros (Record Verification)** — El modelo local verifica recordatorios de Mail, Notas y WhatsApp antes de mostrarlos, con calibración automática de 20 casos o **Verify Now**.
- **Polar.sh MCP (`polar_tool`) y 108 herramientas** — Servidor remoto oficial Polar.sh (OAuth Production y Sandbox); 32 servicios y 108 herramientas en total.
- **Ubicación híbrida (`get_current_location`)** — Consulta de solo lectura de ciudad/distrito (nunca coordenadas exactas) para preguntas locales.
- **Guías integradas y documentos legales en turco** — Guías completas de usuario y ajustes (EN/TR) y documentos legales en turco.

### Mejorado
- **Ajustes en 11 pestañas y Apple HIG** — **Automations** y **Timeline** integrados en **Settings → Advanced**, gestión de habilidades en **Settings → AI → Skills Options…** y ventana de informe Cost ajustada.
- **Inferencia 100 % local** — Se eliminó el enrutamiento en la nube (OpenRouter).
- **Aprendizaje más seguro** — Claves ausentes, servicios offline y aprobaciones rechazadas no se guardan como reglas.

### Corregido
- **Fallo `SIGSEGV` en `AccessibilityTool`** — Las consultas sobre la propia ventana se ejecutan en el hilo principal con límite de recorrido.
- **Deduplicación de `browser_snapshot`** — Las inspecciones en vivo ya no se bloquean tras clics o cambios de página.
- **Barra de menús al iniciar** — Responde inmediatamente sin cambiar de aplicación.
- **Enrutamiento, parser y etiquetas de estado** — Mejor precisión en prompts de diseño/paquetes, etiquetas HTML/JSX/Swift intactas, textos negativos en pasos fallidos y marcas de tiempo en vivo.
- **Notas, imágenes, titulares web y paquetes de especialidad** — Listar notas ya no falla con un error de AppleScript; el texto, los números y los códigos de las imágenes se leen con exactitud mediante el reconocimiento de texto en el dispositivo; las preguntas sobre titulares se responden desde la página ya abierta; las tareas de paquetes de especialidad van al especialista correcto, entregan un documento completo con marcadores en lugar de un título o preguntas, y terminan en cuanto se guarda el documento.

## [1.1.0] - 2026-12-08

### Añadido
- **Agente de informes** — Los informes siguen ahora un proceso de investigación fijo: varios buscadores, páginas realmente leídas, un registro de evidencias y cada frase escrita a partir de una fuente citada y comprobada con ella antes de la entrega. Las fuentes oficiales se verifican con Wikidata, puede aprobar primero el plan de investigación (Ajustes > General > Reports) y un informe detenido entrega igualmente las secciones ya escritas.
- **Análisis mensual de tareas y costes** — Ajustes > Coste muestra un resumen mensual y un informe de tres pestañas (Tareas por categoría, Eficiencia y medición, Canales, modelos y días) con el consumo de energía medido según su propia tarifa, además de exportación a Markdown. El agente responde «¿cuánto ha costado este mes?» con la nueva herramienta `monthly_cost_report`.
- **Visión en el modelo principal** — Los modelos que incluyen torre de visión (Qwen3.5/3.6/3.8, Gemma 3/4, Ministral 3, Devstral Small) se cargan con soporte de imágenes y responden ellos mismos a preguntas sobre imágenes, sin un segundo modelo en memoria, incluido Qwen3.5 9B en Macs de 16 GB.
- **Infraestructura LLM y catálogo** — MLX actualizado a mlx-swift 0.33.0 / mlx-swift-lm 3.33.0; los modelos se cargan tal como se publican, con los ajustes de muestreo de su editor, y el motor decide si un modelo puede ejecutarse antes de descargar nada. Nuevos: Qwen3.8 27B, NVIDIA Nemotron 3.5 Lightning 30B-A3B, LFM2.5 24B-A2B, Qwen3.5 4B 3D-Coder y MiniCPM5 2B.
- **Memoria que aprende sola** — El aprendizaje en segundo plano espera 45 segundos de inactividad, las habilidades aprendidas se validan antes de guardarse, cada actualización conserva la versión anterior y las habilidades que fallan se reparan o retiran automáticamente.
- **Edición de audio sin interfaz (`audio_processor`)** — Reducción de ruido, normalización, recorte, fundidos, EQ, compresor, tempo, tono y eliminación de silencios con FFmpeg sin abrir ningún editor de audio, más un motor completo y no destructivo de etiquetas ID3v2.3/2.4.
- **Integraciones de Adobe y CAD** — Adobe Creativity (Cloud OAuth), Adobe Desktop Suite, Autodesk APS y un motor local de AutoCAD / DXF con exportación a SVG.
- **Centro de conexiones y MCP Dual-Era** — Prueba de conexión para los 31 servicios, un botón a la página de claves o al portal de desarrolladores allí donde se necesita una clave o una app, y copia de la Redirect URI con un clic; las conexiones MCP negocian primero el protocolo 2026-07-28 con retroceso automático. 105 herramientas en total.
- **Exportar diagnóstico anónimo** (Ajustes > Privacidad) — Un paquete de soporte depurado sin historial de chat, rutas, correos ni tokens.
- **Vista de actividad en vivo y menú Ventana** — Una tarea en curso muestra una tarjeta plegable con cada paso, una vista previa en vivo del razonamiento y cifras reales de caché y velocidad; la app incorpora un menú Ventana estándar (Minimizar, Zoom, Chat ⌘0, Traer todo al frente) y Cerrar ⌘W.
- **Aprobar una vez, Aprobar siempre o Cancelar** — Las acciones de alto riesgo muestran botones bajo la tarjeta de aprobación (en la app "Approve Once", "Always Approve", "Cancel"). "Always Approve" guarda la aprobación para ese tipo de acción; Ajustes > Security muestra cuántas hay guardadas y Manage… las lista para eliminar cualquiera.
- **Respuestas de ubicación** — "¿Dónde estoy?" se responde con los servicios de ubicación de este Mac cuando se concede el permiso de ubicación (Ajustes > Permissions), en el idioma de la pregunta.
- **Copias de seguridad de archivos** — Antes de sobrescribir un archivo, el agente guarda una copia en la carpeta propia de la app; Ajustes > General > File Backups fija cuánto espacio pueden ocupar.
- **OrbStack (`orbstack_control`)** — Contenedores, proyectos de Docker Compose y máquinas Linux. Ejecutar contenedores o comandos, dar a una máquina Linux acceso a archivos y borrar piden confirmación.
- **Modelos MoE grandes para Macs de 96–512 GB** — Qwen3.5 397B-A17B y 122B-A10B (texto + imágenes), Qwen3-Coder 480B-A35B, Qwen3 235B-A22B 2507 Instruct/Thinking, Qwen3-Next 80B-A3B Instruct/Thinking, Qwen3-Coder-Next, GLM-4.7, GLM-4.5-Air y Nemotron 3 Super, con variantes de 6 y 8 bits. Solo se instalan si los elige en el Model Hub; la configuración inicial descarga como máximo 20 GB.
- **Claves de búsqueda web** — Serper y Brave tienen sus propias tarjetas en el MCP Hub, con un botón Get API Key y una prueba de clave en vivo.
- **Licencias** — Una licencia funciona en un Mac (se traslada con Ajustes > Profile > Deactivate on This Mac…), cada tarea comprueba la licencia y la app funciona sin conexión hasta 7 días.

### Corregido
- **Estabilidad de la ventana de chat** — Las conversaciones se mantienen separadas (una tarea en curso ya no aparece en otro chat), las respuestas se muestran una sola vez y en orden, y una tarea terminada ya no acaba con el error «planning loop».
- **Copiar y pegar** — ⌘C, ⌘V, ⌘X, ⌘A y ⌘Z vuelven a funcionar en todas las ventanas; el menú Edición ha vuelto.
- **Audacity** — Audacity 4 (sin soporte de scripts) ya no se abre; se le remite a Audacity 3.7.x o a `audio_processor`, y un comando que no se ejecutó ya no se notifica como completado.
- **Confirmación de envío** — Los mensajes de Apple Mail y Lark piden ahora confirmación antes de enviarse, como el resto de herramientas de mensajería.
- **Tarjetas de aprobación** — Detalles legibles, se muestran una sola vez e indican el servicio real (WhatsApp o iMessage) y el destinatario; no aparecen para un servicio no conectado, y una acción aprobada que falla ya no se vuelve a pedir ni se notifica como «completada».
- **Guardado en memoria** — Las peticiones en turco «…hatırla» se guardan de verdad, y el comportamiento del propio asistente ya no se registra como preferencia suya.
- **Duración de las conexiones** — Instagram ya no caduca a los 60 días, los tokens de Slack se renuevan correctamente y Stripe se conecta al servidor alojado por Stripe.
- **Servidores MCP a mitad de tarea** — El navegador y otros servidores MCP ya no se cierran 15–30 segundos después de iniciarse, en plena tarea.
- **Arranque del motor y visión** — La primera petición tras el arranque espera al modelo en lugar de fallar con «Engine not primed», y los modelos de visión Qwen3.5 ya no fallan tras la primera respuesta.
- **Velocidad** — Las instrucciones fijas del agente se mantienen en caché entre tareas: las tareas repetidas responden aproximadamente el doble de rápido y los pasos posteriores de una tarea de varios pasos tardan segundos.
- **Refuerzo de seguridad** — El texto que el agente pone en comandos de AppleScript, JavaScript, Python o shell se escapa para que nunca pueda ejecutarse como código. Escribir en GitHub, Notion, Linear, Jira, Zapier, Sentry, Postgres o Kit, borrar una carpeta y hacer clic en sitios sociales durante un plan de varios pasos piden aprobación; los ID de X y LinkedIn se validan, una publicación ya no puede adjuntar un archivo local ni una dirección de la red local, y los servidores MCP se ejecutan en versiones fijas.
- **API local** — Las solicitudes necesitan el token que la app escribe al iniciarse (la línea de comandos `pheron` lo lee), y una aprobación enviada por la API local no se acepta.
- **Privacidad** — Los registros de inicio de sesión ya no contienen tokens ni direcciones de correo, y la telemetría usa un ID de instalación aleatorio.
- **Fiabilidad** — Un aviso de permiso de carpeta pendiente ya no congela la app, las automatizaciones ya no pierden ejecuciones, y Audacity rechaza un archivo de entrada inexistente y comprueba que la exportación existe de verdad.
- **Informes y archivos** — Pedir que se escriba un archivo como "rapor.md" ya no inicia un informe de investigación web, y un informe pedido "en el Escritorio" se guarda allí.

## [1.0.7] - 2026-09-19

### Añadido
- **Integración con Xcode/Simulator** — Conecta con el servidor MCP oficial de Apple integrado en Xcode: compila/prueba/lee/escribe un proyecto Xcode o Swift Package, y controla un Simulator real (tocar/escribir/deslizar, botones físicos) de extremo a extremo — sin dependencias de terceros.
- **Integración con TikTok** — Conexión de tipo "trae tu propia app" (Ajustes > Conexiones > TikTok): publica un vídeo o carrusel de fotos directamente, o envíalo como borrador a tu propia bandeja de entrada de TikTok. También lee tu propio perfil/info de creador, lista de vídeos y estado de procesamiento.
- **X (Twitter) — Marcadores, seguir, silenciar, bloquear, listas y mensajes directos** — Ampliado más allá de publicar/eliminar/dar me gusta/retuitear: ahora incluye marcadores, seguir/dejar de seguir, silenciar/bloquear, ocultar respuestas, citar publicaciones, encuestas, gestión de tus propias Listas y envío/lectura de Mensajes Directos.
- **LinkedIn — Republicar, artículos, multiimagen, encuestas y documentos** — Republica una publicación ajena, comparte un enlace con título/descripción, publica hasta 20 imágenes, crea una encuesta, adjunta un documento (PDF/PPT/DOC), añade un botón de llamada a la acción y edita el texto de una publicación ya publicada.
- **Facebook — Gestión de página y álbumes de fotos** — Actualiza el perfil de tu página, crea y sube fotos a álbumes, además de estadísticas por publicación y un desglose completo de reacciones.
- **Instagram — Moderación de comentarios** — Oculta/muestra un comentario en tu propia publicación sin eliminarlo, además de leer tu propio perfil y contenido reciente.
- **Archivo de conversaciones** (Ajustes > Datos y privacidad) — Búsqueda opcional y local en el dispositivo entre tus conversaciones pasadas de iMessage/SMS, WhatsApp y Mail. Nada se envía a la nube; el texto sin procesar nunca se almacena, solo resúmenes por tema cifrados en reposo.
- **Jira, Slack, Notion y Zapier — ahora completamente probados en vivo y funcionando**, cada uno con un flujo de conexión más simple o fiable.
- **Hooks** — Ejecuta automáticamente una tarea de seguimiento cuando una llamada a herramienta específica tiene éxito.

### Corregido
- **Fechas de vencimiento de recordatorios** — Un recordatorio creado con fecha/hora podía guardarse silenciosamente sin fecha de vencimiento; corregido.
- **Expiración de tokens de Instagram y Facebook** — Ambas conexiones podían dejar de funcionar silenciosamente una hora después de conectarse porque el token de corta duración nunca se intercambiaba por el real de ~60 días; corregido — reconecta una vez para aplicarlo.
- **Fiabilidad del OAuth de TikTok** — Tres causas distintas de un error genérico de "scope"/"malformed request", todas corregidas.
- **Conexión con Notion** — Tres problemas distintos hacían imposible conectar Notion (servidor OAuth incorrecto, registro manual en vez de automático, codificación de solicitud incorrecta); corregido — conectar ahora es un solo clic en "Conectar vía OAuth".
- **Desvío de estadísticas de redes sociales** — Preguntar por las estadísticas de "rendimiento" de una página de Facebook o Instagram podía responderse con la telemetría de CPU/RAM del propio Mac; corregido.
- **Desambiguación de herramientas de X** — Las cinco herramientas de X podían confundirse entre sí en una sola solicitud; ahora cada solicitud se resuelve con la herramienta que realmente corresponde.
- **Recuperación de conversaciones y habilidades** — Preguntas como "qué hablé con X" podían responderse con la imaginación del modelo en lugar de tus datos reales; corregido.
- **Parpadeo de disponibilidad de conexión** — Una integración conectada podía desaparecer brevemente bajo mucha carga del sistema aunque ya se hubiera confirmado que funcionaba; ahora un resultado confirmado se confía durante mucho más tiempo.
- **Fiabilidad de la búsqueda web** — La búsqueda ahora es una cadena de respaldo de 5 niveles (Serper → Brave → DuckDuckGo → Google → Safari) que realmente pasa al siguiente nivel si uno falla, en vez de detenerse por completo; una consulta ambigua de una sola palabra (p. ej. "Swift 6") ahora se desambigua automáticamente; y el nivel de respaldo de Safari ya no toca ni cierra ninguna de tus propias ventanas de Safari ya abiertas.
- **Tiempo de espera en análisis de audio largos** — Un análisis `music_dna` muy largo sobre un archivo grande podía interrumpirse a mitad de camino por un límite de seguridad que no comprobaba si seguía progresando; corregido.
- **Fiabilidad de Jira** — Se corrigió un bucle de reintentos infinito en algunas solicitudes, y un cambio de estado completado con éxito que aun así podía reportarse como "fallido".
- **Bucle de reintentos de Sentry** — Se corrigió quedarse atascado en un bucle infinito cuando Sentry aún no estaba conectado — ahora solo lo indica una vez.
- **Consistencia de enrutamiento de integraciones** — Las solicitudes sobre Jira, Sentry, Linear, Slack o Postgres ahora se enrutan de forma consistente.
- **Suposición incorrecta de nombre de acción** — Jira, Linear y Slack podían adivinar en el primer intento un nombre de acción plausible pero inexistente; cada uno ahora usa la acción real y confirmada para las operaciones comunes.
- **Falso positivo de cita fabricada** — Un enlace real correctamente citado aún podía rechazarse como fuente fabricada debido a un salto de línea incrustado que corrompía la comparación; corregido.
- **Fallo de inicio de Postgres** — Se corrigió una incompatibilidad de dependencia de un paquete previo que podía impedir por completo el inicio de una conexión Postgres.
- **Valor predeterminado de analíticas** — Las analíticas de uso anónimas ahora están realmente desactivadas por defecto, coincidiendo con lo que Ajustes > Privacidad siempre ha indicado.
- **Servicio en segundo plano de Xcode** — La app podía lanzar silenciosamente el propio servicio de herramientas de desarrollo en segundo plano de Xcode en cada inicio (visible como un icono de martillo que aparece por sí solo en la barra de menú), incluso sin tocar nunca la automatización de Xcode; ahora solo se inicia en el momento en que realmente se solicita.
- **Fuga de recursos (seguimiento de energía y caché KV)** — El seguimiento del uso de energía y la caché KV del modelo local podían no liberarse/limpiarse si una tarea terminaba con error a mitad de camino, en vez de solo al finalizar limpiamente; corregido en los tres puntos afectados usando el nuevo soporte de `defer` asíncrono de Swift 6.4.

## [1.0.6] - 2026-08-01

### Añadido
- **Integración con Lark Suite** — Conecta el servidor MCP oficial de Lark/Feishu para mensajería, chats, calendario, Base, documentos y tareas mediante una conexión de tipo "trae tu propia app".
- **Integración con LemonSqueezy** — Puente REST directo para gestionar pedidos, clientes, suscripciones, descuentos y claves de licencia.
- **Integración con Kit (ConvertKit)** — Puente REST directo para gestionar suscriptores, difusiones, secuencias y etiquetas.
- **Soporte de desconexión en MCP Hub** — Cada servicio conectado ahora tiene una forma de un clic para borrar sus credenciales y desconectarse.
- **Integración con Audacity** — Controla una instancia de Audacity en ejecución directamente mediante su propio protocolo de scripting para edición de audio y efectos.
- **Notas de Apple, Recordatorios y exportación de Office** — Soporte nativo de Notas/Recordatorios, exportación real a Excel/PowerPoint/Word desde Numbers/Keynote/Pages, y eliminación de fondo en el dispositivo.

### Corregido
- **Fiabilidad de búsqueda web y citas** — Se corrigió un conjunto de problemas en las respuestas de investigación, incluyendo resultados de búsqueda perdidos, rechazos falsos de "respuesta incompleta" y citas marcadas incorrectamente.
- **Detectabilidad de nuevas herramientas** — Notas, Recordatorios, eliminación de fondo y las herramientas de documentos de Office ahora son correctamente accesibles con solicitudes simples.
- **Finalización de tareas de varios pasos** — Se corrigieron casos en los que el agente podía describir un siguiente paso sin ejecutarlo, o marcar un informe como completado sin haberlo escrito.
- **Fiabilidad de memoria y recuerdo** — Las solicitudes de "recuerda esto" ahora se guardan de forma fiable en lugar de no hacer nada silenciosamente.
- **Lógica de reintento de herramientas más segura** — Una herramienta desactivada tras fallos repetidos ahora se recupera automáticamente, y las restricciones permanentes se informan de inmediato en lugar de reintentarse.
- **Precisión de fechas en el calendario** — Se corrigió un error por el que los eventos podían guardarse silenciosamente con una fecha incorrecta.
- **Correcciones de integración con Stripe y Git** — Se corrigió el conjunto de acciones de Stripe tras un cambio previo y se estabilizó la integración con Git MCP.
- **Seguridad en operaciones de archivos y carpetas** — Se corrigieron casos límite en las comprobaciones de permisos de ruta y en el comportamiento de mover/copiar carpetas.
- **Fiabilidad general** — Correcciones menores en la entrega de telemetría, automatización del navegador, presupuestos de tiempo de espera y detección de carga del sistema.

## [1.0.5] - 2026-07-24

### Corregido
- **Seguridad en la citación de fuentes** — Se corrigió un problema por el que el agente podía citar URLs de origen, fechas o números de versión inexistentes, trasladando las comprobaciones de seguridad de citas a la ruta de ejecución activa.
- **Ejecución de solicitudes compuestas** — Se corrigió un problema por el que las solicitudes compuestas de varias partes (p. ej., pedir telemetría y versión del sistema operativo a la vez) podían devolver solo la mitad de la respuesta, forzando las llamadas a herramientas faltantes.
- **Seguridad en la redirección de salida de shell** — Se impidió que las redirecciones de shell de un solo archivo (`command > file`) eludieran la protección binaria y las comprobaciones de seguridad de escritura.
- **Detección de bots y filtrado de CAPTCHA** — La búsqueda web ahora detecta y filtra páginas de CAPTCHA/desafío de bots de los motores de búsqueda para evitar que el razonamiento se vea afectado por el texto del desafío.
- **Estabilización de JS en la búsqueda de Google** — Se mejoró la obtención de resultados de búsqueda de Google esperando a que se complete el renderizado de JavaScript del lado del cliente.
- **Resiliencia del respaldo de Safari** — Abre pestañas de Safari realmente visibles para el respaldo de búsqueda, con orientación clara de permisos cuando es necesario.
- **Concurrencia biométrica y de Keychain** — Se corrigió el manejo de tiempo de espera de Touch ID y se desbloquearon las lecturas de Keychain en segundo plano que bloqueaban las comprobaciones de disponibilidad de herramientas.
- **Límites de reintento del daemon** — Se impidió que las conexiones fallidas del daemon en segundo plano se reintentaran indefinidamente.

### Añadido
- **Investigación de fuentes autorizadas** — El agente ahora prioriza los datos oficiales del proyecto, las especificaciones estructuradas y la documentación directa por encima de fragmentos de búsqueda de terceros.
- **Conjuntos de herramientas de GitHub ampliados** — Se añadió acceso a GitHub Actions, seguridad de código, Dependabot, discusiones, avisos, gists, proyectos, etiquetas y notificaciones.

## [1.0.4] - 2026-07-06

### Añadido
- **Puentes de herramientas MCP** — Pheron Agent ahora se integra con servidores externos de Model Context Protocol (MCP), incluyendo Git, automatización de navegador con Playwright, búsqueda web con Perplexity, Stripe, GitHub, Notion, Unreal Engine y Zapier.
- **MCP Hub y Conexiones** — Se añadió un asistente dedicado en forma de cuadrícula de tarjetas en Configuración > Conexiones para configurar, guardar y probar fácilmente las credenciales de conexiones con herramientas externas.
- **Recomendaciones sensibles al contexto** — El agente ahora sugiere conectar integraciones faltantes en Configuración > Conexiones cuando una tarea requiere una herramienta que necesita credenciales.
- **Razonamiento unificado de pantalla y accesibilidad** — Se encadenaron descripciones de capturas de pantalla, OCR y análisis del árbol de accesibilidad (AX) para acciones más coherentes y fiables relacionadas con el navegador/pantalla.
- **Perfil de usuario local** — Las preferencias descubiertas por el agente y la información de identidad del usuario ahora se guardan en un perfil Markdown legible (`UserProfile.md`).
- **Rediseño de la pestaña de rendimiento** — Se combinaron las pestañas Salud y Analítica en Configuración en una sola pestaña con gráficos de tendencia en tiempo real de uso de CPU, memoria y velocidad.
- **Soporte de telemetría de disco** — Los informes de telemetría ahora incluyen el espacio libre del volumen de arranque junto con las estadísticas de CPU y memoria.

### Corregido
- **Contexto de conversación de varios turnos** — Se corrigió la pérdida de contexto entre turnos consecutivos en el mismo hilo de conversación, asegurando que el agente recuerde el contexto inmediato.
- **Límites de contexto del modelo** — Se corrigieron problemas de escalado del presupuesto de contexto del modelo local que restringían artificialmente las ventanas de tokens utilizables en sistemas con más RAM.
- **Correcciones de bucles de memoria** — Se resolvió un disparador de bucle de llamada a herramientas al buscar detalles de recuerdo del usuario (p. ej., "¿recuerdas mi nombre?").
- **Estabilidad de Keychain y autenticación** — Se corrigieron las devoluciones de llamada del flujo OAuth para Notion/Zapier y se restauraron las entradas de Keychain eliminadas durante las ejecuciones de pruebas locales.
- **Rendimiento al cambiar de tarea** — Se detuvieron inmediatamente los procesos en segundo plano y las ejecuciones de comandos al agotarse el tiempo o cancelar la tarea, para evitar fugas de CPU.
- **Enrutamiento de preposiciones en comandos en turco** — Se corrigió un error de enrutamiento incorrecto por el que las indicaciones en turco que contenían "üzerinden" (a través de) se enviaban incorrectamente a la ruta de matemáticas/cálculo.

## [1.0.3] - 2026-06-19

### Añadido
- **Memoria personal y recuerdo** — el agente ahora recuerda y muestra de forma fiable los datos que has compartido explícitamente (antecedentes, currículum, preferencias) cuando le preguntas por ellos; se cerró una brecha profunda de recuperación en la que los datos guardados podían volverse efectivamente imposibles de buscar
- **Comandos de archivos/carpetas multilingües** — las solicitudes tipo "organiza esta carpeta" ahora se reconocen en 13 idiomas (se añadieron ES, FR, DE, PT, IT, RU, ZH, JA, KO, AR además de TR/EN), no solo turco/inglés
- **Acciones de informe de MusicDNA** — los resultados del análisis ahora incluyen botones "Abrir informe" y "Mostrar en Finder" para saltar directamente a los archivos `.dna.md` / `.report.plist` generados
- **Telemetría — integración con Supabase:** todos los eventos de telemetría ahora fluyen a través de `telemetry_events` con solicitudes autenticadas, lógica de reintento y un vaciado síncrono al salir
- **Seguimiento de energía — basado en IOKit:** mediciones reales de julios de CPU+GPU+ANE mediante `powermetrics`, mostradas en vivo en el indicador de esfuerzo de la barra de menús
- **Analítica activada por defecto:** la analítica ahora está habilitada por defecto cuando no se ha establecido una preferencia explícita

### Corregido
- **Pérdida de contexto tras una pregunta aclaratoria** — responder a la pregunta de seguimiento del agente (p. ej., "¿qué formato de fecha?") anteriormente podía desviar la conversación hacia resultados no relacionados (una coincidencia parcial errónea con "ram" desviaba estas respuestas); el agente ahora permanece en la tarea original después de que respondas
- **Respuestas de recuerdo personal más rápidas** — se eliminó un turno de razonamiento desperdiciado cuando el agente busca algo que le dijiste anteriormente
- Reproducción de Apple Music y control de volumen: la confirmación ahora refleja el estado real del reproductor, corrigiendo fallos silenciosos cuando Music no estaba ya en ejecución
- Telemetría: las métricas de RAM/inferencia y la autenticación ya no informan valores obsoletos o en cero; los lotes de analítica fallidos ya no fallan silenciosamente
- Las compilaciones de depuración ahora se firman con el equipo de desarrollo correcto, corrigiendo derechos (entitlements) faltantes

## [1.0.2] - 2026-06-03

### Añadido
- **Procesamiento de tareas en segundo plano** — inicia una nueva conversación mientras una tarea sigue en ejecución; la conversación antigua permanece en la barra lateral con un indicador ⟳ y continúa en segundo plano
- **Interrupción de tareas** — El botón Detener (y la tecla Escape) cancela una tarea en ejecución a mitad de la ejecución
- **Model Hub** — catálogo completo de modelos: más de 30 modelos MLX locales (Qwen3, Llama 4, Gemma 3/4, Mistral, Devstral, Phi-4, DeepSeek) en una cuadrícula de 3 columnas; visualización adaptada al hardware
- Soporte de **VLM (Visión)** ampliado: se añadió Qwen2.5-VL 7B para sistemas con 48 GB o más
- Sección de documentación **Ayuda → Catálogo de modelos** con listas completas de archivos y requisitos de RAM
- **Enlace directo de licencia** — esquema de URL `pheron://activate?key=...` para activación con un clic
- Qwen3 Dense: 0.6B · 1.7B · 4B · 8B · 14B · 32B
- Qwen3 MoE: 30B-A3B · Coder-30B-A3B · Next-80B-A3B · 235B-A22B · Coder-480B-A35B
- Llama 4 Maverick (512 GB)
- Mistral Small 3.2 24B · Devstral Small 24B · Mistral Large 123B · Devstral 2 123B
- DeepSeek V4 Flash (192 GB)
- VLM: Qwen2.5-VL 7B (48 GB+)

### Cambiado
- Los títulos de sesión ahora usan el primer mensaje en lugar del nombre del modelo
- La sección VLM de Model Hub se muestra por separado
- La pestaña Configuración → IA ahora contiene la sección de Configuración
- Mejoras de fiabilidad en WebSearchTool

### Corregido
- La ventana de activación de licencia ahora se recrea correctamente al abrirse con una clave precargada

## [1.0.1] - 2026-06-01

### Cambiado
- RAM mínima actualizada a 16 GB en toda la documentación e Info.plist

### Corregido
- Visualización del Apple ID de relé privado en el panel de perfil (muestra "Cuenta de Apple" + logotipo de Apple)
- Redimensionamiento de la ventana de Configuración para las pestañas Perfil y Analítica
- Elemento de Política de reembolso faltante en el menú de Ayuda
- Ruta del paquete de Ayuda dentro de la app (los documentos no se cargaban)
- Rutas de navegación de la interfaz de documentación corregidas en todo el sistema

## [1.0.0] - 2026-06-01
Lanzamiento público

### Añadido
- Inicio de sesión con Apple mediante autenticación de Supabase
- Activación de licencia a través de Lemon Squeezy

### Corregido
- La ventana de Configuración ahora se redimensiona automáticamente según el contenido de la pestaña
- Corrección del tamaño de ventana de la pestaña Analítica (carga de datos asíncrona)
- Corrección del tamaño de ventana del panel de perfil
