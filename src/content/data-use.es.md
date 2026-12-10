# Política de uso de datos

*Fecha de entrada en vigor: 1 de junio de 2026*

*Este texto es una traducción del original en inglés; en caso de discrepancia, prevalece la versión en inglés.*

Pheron Agent se basa en una **arquitectura soberana en el dispositivo**. Esta política describe cómo se usan, almacenan y procesan los datos al utilizar la aplicación.

---

## 1. Procesamiento en el dispositivo y principio de no transmisión

Pheron Agent ejecuta la inferencia del modelo en local usando el Apple Neural Engine y la GPU a través del framework MLX de Apple.

- **Datos de inferencia**: todas las instrucciones, contenidos de archivos, historiales de ejecución del terminal y registros del sistema se procesan al 100 % en el dispositivo. No se transmite nada a servidores externos.
- **Conservación del contexto**: un sistema de memoria de cinco capas (identidad del usuario, notas diarias, una base de conocimiento, historial entre sesiones y hábitos aprendidos) se almacena exclusivamente en el dispositivo —sobre todo como archivos Markdown, con un plist para el historial de sesiones y una base de datos SQLite para los hábitos— en `~/Library/Application Support/PheronAgent/`.

---

## 2. Almacenamiento de claves de API y datos sensibles

Para garantizar la máxima seguridad en macOS, todas las claves de configuración sensibles y las credenciales se aíslan del almacenamiento de la aplicación:

- **Almacenamiento en el Llavero**: las claves de API de los servicios que conectas (como GitHub o Brave Search) se guardan en el Llavero seguro de macOS.
- **Plist de configuración**: los ajustes no sensibles y los endpoints de API se guardan en un archivo plist estándar (`vault.plist`), que hace referencia a los elementos del Llavero mediante identificadores únicos.
- **Centinela de seguridad**: la aplicación no lee ni analiza directamente claves secretas en texto plano desde archivos de configuración.

---

## 3. Servicios remotos e integraciones opcionales

Las principales conexiones de red se resumen a continuación; la lista completa está en la [Política de privacidad](/privacy/es), que prevalece si ambas difieren.

1. **Autenticación**: el inicio de sesión en la app usa Iniciar sesión con Apple. Nuestro backend (Supabase, alojado en la UE) almacena tu ID de usuario y tu correo para verificar el estado de tu cuenta y, una vez que activas una licencia, tu clave de licencia, el ID de activación y el nombre del Mac.
2. **Validación de la licencia**: Lemon Squeezy valida la clave en cada inicio de la app mientras estés en línea (sin conexión, la app sigue funcionando hasta 7 días después de la última comprobación correcta), verificando solo la clave de licencia y el nombre de host de tu dispositivo. Lemon Squeezy conserva tus registros de compra y facturación conforme a su propia política de privacidad; para eliminarlos, contacta directamente con Lemon Squeezy además de enviarnos cualquier solicitud de eliminación.
3. **Comprobación de actualizaciones**: el framework Sparkle busca nuevas versiones. Puedes desactivar las actualizaciones automáticas en los ajustes.
4. **Inferencia en la nube (opcional)**: si añades y configuras expresamente proveedores de API externos, el contenido de las instrucciones se enviará a los modelos de terceros correspondientes. Está desactivada por defecto y se indica claramente.

---

## 4. Control del usuario y portabilidad de los datos

Como todos los datos están en tu disco local, mantienes el control total:

- **Eliminación manual**: puedes borrar al instante todo el historial de chat, los scripts de habilidades aprendidas (`.skill.md`) y las bases de datos de memoria desde **Settings → Privacy**.
- **Eliminación de datos**: desinstalar la app y eliminar la carpeta `~/Library/Application Support/PheronAgent/` borra por completo todos los datos de tu ordenador.

Para cualquier pregunta sobre el uso de los datos, escríbenos a **support@pheronagent.com**.
