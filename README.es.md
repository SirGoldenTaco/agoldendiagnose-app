<!-- source-sha256: 1a710c462b05b30683a942d5459c49ca907e333beb1240f0e82d1d74d221e9f2 -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenDiagnose

Una aplicación para Windows y Linux que observa tus juegos, tu PC y tu conexión a internet, y recopila todo sobre un fallo o una caída en un informe que puedes leer.

Es gratuita y de código abierto: el código en este repositorio es exactamente con lo que se construyen las descargas, por lo que cualquiera puede comprobar lo que hace antes de ejecutarlo.

> [!WARNING]
> **Si se usa incorrectamente, esto puede cambiar el comportamiento de Windows o de tu conexión a internet.** La mayor parte solo lee,
> pero los botones **⚡ … para mí** cambian la configuración de Windows (la configuración de la tarjeta de red) y se pueden activar volcados de memoria para un juego. Cada una de las soluciones de red tiene un **Deshacer**. Utiliza una solución a la vez y pulsa **Deshacer** si algo empeora.

## Agradecimientos especiales

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

| Tus juegos | Un informe de fallo |
|---|---|
| [![La pestaña de Juegos](screenshots/games.png)](screenshots/games.png) | [![Un informe de fallo: qué ocurrió, qué probar, soluciones que puedes deshacer, la prueba](screenshots/report.png)](screenshots/report.png) |
| **Todos los informes: historial de fallos, patrones, la lista** | **PC e internet (con "Observar mi PC" y "Observar mi internet" activados)** |
| [![Todos los informes](screenshots/reports-all.png)](screenshots/reports-all.png) | [![La pestaña de PC](screenshots/pc.png)](screenshots/pc.png) |
| **Configuración (todo comienza aquí)** | **Buscar actualizaciones** |
| [![La pestaña de Configuración](screenshots/settings.png)](screenshots/settings.png) | [![La pantalla de actualización](screenshots/update.png)](screenshots/update.png) |

| Elige el juego: Buscar en Steam | Elige el juego: Buscar en PCGamingWiki |
|---|---|
| [![¿Qué juego es este? después de Buscar en Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![¿Qué juego es este? después de Buscar en PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

Los juegos y los PCs en estas imágenes son ficticios para el ejemplo.

## Qué hace

- **Fallos del juego.** Eliges los juegos a observar. Cuando uno de ellos se cierra solo, se congela o sale con un error, la app recopila los archivos de registro y los volcados de memoria de ese juego, y lo que el sistema registró en ese momento, en un informe, con la causa probable en la parte superior. Los informes se pueden exportar como un .zip para enviarlos a alguien que pueda ayudar.
- **Monitor de PC e internet.** Procesador, memoria, tarjeta gráfica, unidades y conexión, mostrados en vivo. Cuando algo sale mal (la memoria está casi llena, la tarjeta gráfica está demasiado caliente, la conexión se interrumpe) se registra con la hora.
- **Revisión de estado.** Una revisión de las causas habituales de problemas: errores en el registro del sistema, espacio libre, controladores, memoria.
- **Patrones.** La pestaña Informes también analiza los informes en conjunto: el mismo juego fallando una y otra vez, el mismo archivo de controlador en los fallos de diferentes juegos, o varios juegos fallando a los pocos minutos unos de otros (lo que apunta al PC, no a los juegos).
- **Soluciones de la web.** Un informe tiene botones que buscan en la web ese juego y ese error.
- **Compartir un informe.** Exporte como un .zip; puede elegir que su nombre de usuario y el nombre de su PC se reemplacen con asteriscos en cada archivo del .zip primero (el informe guardado en su PC no se modifica).
- **Pedir ayuda en Discord.** **Copiar para Discord** pone una versión abreviada del informe en el portapapeles (con su nombre de usuario y el nombre de su PC ocultos), listo para pegar.
- **Historial de fallos.** La pestaña Informes muestra qué juegos han tenido más problemas recientemente, y para un juego: cuántos, los últimos 7 y 30 días, cuánto tiempo suele funcionar antes de fallar, los tipos de problema y una barra por semana durante las últimas 12 semanas.
- **Soluciones que puedes deshacer** (Windows). En un informe, cambios que puedes probar uno a la vez, con una búsqueda. Solo para ese juego: desactivar las optimizaciones de pantalla completa, la tarjeta gráfica de alto rendimiento, ejecutar como administrador (le da al juego acceso total a tu PC, Windows pregunta cada vez que se inicia, y algunos juegos o anti-trampas se niegan a ejecutarse de esa manera), el juego hace su propia escala de alta resolución DPI, Auto HDR desactivado, optimizaciones para juegos en ventana desactivadas, modo de compatibilidad de Windows 8 o Windows 7. Para cada juego: desactivar la grabación en segundo plano de Xbox Game Bar, sus capturas desactivadas, el botón Xbox del mando ya no lo abre, Modo Juego desactivado, tasa de actualización variable para juegos en ventana desactivada y el plan de energía de alto rendimiento de Windows. Nada cambia hasta que pulses **Activar**; **Deshacer** restaura exactamente lo que había antes, y Restablecer y Desinstalar en la Zona Peligrosa los deshacen todos primero. Cada solución que la app haya activado muestra los informes de problemas de los 7 días anteriores y posteriores, contados a partir de tus propios informes en tu PC, y los que ayudaron se enumeran primero.
- **Iniciar un juego en una ventana.** Para juegos construidos con Unity, Unreal Engine o Source, un informe muestra la opción de inicio que inicia ese juego en una ventana o sin bordes, para pegar en su lanzador. La app identifica el motor a partir de los archivos junto al juego; no cambia nada por sí misma.
- **Problemas conocidos y parches para un juego.** En un informe, un botón para cada sitio, preguntado solo cuando lo pulses: [PCGamingWiki](https://www.pcgamingwiki.com) (los títulos de las secciones de solución de problemas del juego, cada uno abriendo la wiki), Steam (las últimas noticias y notas de parche del juego; uno de los 3 días anteriores al problema señalado), y en Linux [ProtonDB](https://www.protondb.com) y [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Debajo de ellos, **Más cosas que probar**: la propia lista de soluciones de la app, que **Buscar nuevas soluciones** actualiza desde esta página sin una nueva versión de la app.
- **¿No es el juego correcto? Elige tú mismo.** La app nombra un juego a partir de los detalles del archivo de su programa, que puede ser el nombre de otra edición. **Elegir el juego…** en un juego, o **¿No es el juego correcto?** en un informe, establece su nombre y, si quieres, qué juego es: **Buscar en Steam** y **Buscar en PCGamingWiki** (cada uno solo cuando lo pulses) enumeran las coincidencias para el nombre que escribas, o pegas el enlace o número de Steam del juego. El nombre se utiliza para los informes y búsquedas de ese juego, el número de Steam para las notas de parche y la página de PCGamingWiki para ese botón en un informe.
- **Soluciones rápidas en un informe.** **Verificar los archivos del juego** pide al lanzador del juego que compruebe sus archivos: Steam los comprueba por sí solo, el Lanzador de Epic Games abre su propia verificación, GOG Galaxy abre la página del juego, y para Battle.net, la app de EA, Ubisoft Connect y la app de Xbox dice dónde está su reparación; **Borrar cachés de shaders…** borra las cachés de shaders de los controladores gráficos y los de Steam del juego después de mostrarte sus tamaños (se reconstruyen solos).
- **Cambios de controlador.** La pestaña Informes señala cuando los problemas comenzaron después de actualizar el controlador de la tarjeta gráfica o el sistema.
- **Interrupciones de internet investigadas.** Después de una interrupción, la app lee el nombre, el controlador y la configuración de la tarjeta de red y dice qué probar. Un botón **… para mí** cambia una configuración de la tarjeta por ti (Windows pregunta primero), y **Deshacer** la restaura. El **informe de interrupción** enumera cada interrupción con su hora y duración, listo para enviarlo a tu proveedor.
- **Lo que cambiaste.** Anota lo que cambiaste tú mismo (por ejemplo, "nuevo cable Cat 6"), junto a los cambios que la app hizo por ti, con las interrupciones por día antes y después de cada uno, para que puedas ver si ayudó.
- **Explicar con IA (opcional).** Un informe o un problema pueden ser explicados por la IA que elijas en Configuración → IA, siempre con tu propia clave: Claude, OpenRouter (modelos gratuitos marcados), cualquier servicio compatible con OpenAI, o un modelo de IA local en tu PC. **Preguntar al respecto** toma una pregunta sobre un problema en la pestaña PC. **Explicar cada informe por sí solo** explica un nuevo informe de fallo la primera vez que lo abras. Todos estos están desactivados hasta que los configures.
- **La IA se mantiene fuera de la vista hasta que la quieras.** Configuración → IA → **Mostrar funciones de IA** comienza desactivado: hasta que lo actives, nada sobre la IA se muestra en ninguna parte de la app (sin botones Explicar o Preguntar, sin configuración de IA), cada configuración de IA está desactivada y nada se envía nunca a una IA. Volver a desactivarlo también desactiva su configuración de IA.
- **Listas largas ordenadas.** Cada lista que pueda ser larga tiene una caja de búsqueda, y cualquier cosa que se acumule se puede descartar, ocultar o archivar.
- **Enlace "Hecho con" (desactivado por defecto).** Una casilla de verificación **Añadir un enlace "Hecho con"** se encuentra junto a **Copiar el resumen** y **Copiar para Discord** en un informe. Cuando está marcada, el texto copiado termina con una línea en blanco y `Hecho con aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`. No se añade nada más y no se envía nada; la app recuerda tu elección en este PC.
- **Actualizaciones que eliges.** **Buscar actualizaciones** se encuentra en la parte superior. La app nunca comprueba por sí sola a menos que actives **Configuración → Buscar actualizaciones cuando la app se abra** (desactivado por defecto). Cuando hay una nueva versión, el botón se convierte en **Actualizar a v…**. **Configuración → Actualizaciones** también tiene **Forzar actualización**, que instala la última versión de nuevo incluso cuando es la que tienes (útil cuando una actualización se quedó atascada). **Configuración → Actualizaciones → Instalar inmediatamente cuando pulse Buscar actualizaciones** (desactivado por defecto): si está activado, una comprobación que inicies va directamente a la pantalla de **Aceptar y actualizar** para la versión que encontró; si está desactivado, solo muestra lo que encontró y espera a **Actualizar a v…**.
- **Tu aspecto.** Tema oscuro, claro o AMOLED, tamaño del texto y minimizar o cerrar a la bandeja del sistema.
- **Iniciar configuración.** La primera vez que la abras (y una vez después de una actualización), una configuración corta revisa cada configuración, una pantalla a la vez, todas desactivadas hasta que las actives. **Omitir la configuración inicial** deja todo desactivado; **Configuración → Configuración inicial → Ejecutar la configuración inicial de nuevo** la ejecuta de nuevo.
- **Preguntar antes de salir** (desactivado por defecto): la X y **Salir** preguntan primero. La pregunta tiene una casilla **No preguntar de nuevo**: marcarla y pulsar **Salir** desactiva esta configuración de nuevo.
- **Configuración → Zona Peligrosa** (plegada hasta que la abras): **Restablecer la app**, **Desinstalar** y **Desinstalar y eliminar su configuración**. Cada botón debe pulsarse 3 veces, luego la app pregunta una vez más y muestra exactamente lo que se eliminará. Los archivos que guardaste con ella permanecen.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français (traducido a mano), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Los otros 13 fueron traducidos con un modelo de IA local y luego revisados: algunas líneas pueden permanecer en inglés o leerse un poco rígidas. Las correcciones son bienvenidas (abre un issue).

El inicio de la configuración pregunta primero (Igual que Windows, o un idioma). **Settings → Language** lo cambia en cualquier momento: un menú que se puede
plegar, con una caja de búsqueda (por el nombre propio del idioma, su nombre en inglés o su código). Cada texto está en la app misma
(`web/lang/`): nada se traduce en línea y nada se descarga. Los informes de fallos, las copias y las respuestas de la IA siguen el
idioma; los registros del juego y los mensajes propios de Windows permanecen como están.

## Download y ejecución

Todo comienza **desactivado** en ambos sistemas: cada interruptor en **Configuración** está apagado la primera vez que lo abres, incluyendo la supervisión de tu PC, tu internet y tus juegos, notificaciones, inicio con Windows, mantener activo, las opciones de la bandeja del sistema, las opciones de la IA y **Buscar actualizaciones al abrir la aplicación**. (Las pocas configuraciones que son valores, como cuándo la memoria se considera casi llena, comienzan con un valor sensato pero no hacen nada hasta que enciendas la supervisión). Abre **Configuración** y activa lo que desees.

**Windows 10 y 11 (64-bit)**

1. Obtén **aGoldenDiagnose.exe** desde la [última versión](../../releases/latest).
2. Ejecútalo desde cualquier carpeta que te guste (Descargas, Escritorio, una memoria USB…). No hay nada que instalar, y puedes mover el
   .exe a otra ubicación más tarde: sigue funcionando.

Dondequiera que esté el .exe, todo lo que la aplicación guarda va en una carpeta, `C:\Users\<you>\aGolden\aGoldenDiagnose`:
sus configuraciones en `Settings` y sus informes en `Files` (a menos que elijas otra carpeta en Configuración). No hay un programa auxiliar: desde la versión 2.0, la aplicación le pregunta directamente a Windows (un `bin\agd-helper.exe` de una versión anterior se elimina la primera vez que se inicia la 2.0
o posterior). (La aplicación en sí, como cualquier aplicación de un solo archivo construida con Electron, desempaqueta sus propios archivos de programa en
`%LOCALAPPDATA%\Temp\aGoldenDiagnose` cada vez que se abre; nada tuyo se guarda allí).

Actualizar desde una versión anterior mueve su configuración una vez desde `%APPDATA%\aGoldenDiagnose` a esa carpeta (la carpeta antigua se elimina solo después de que se verifica la copia). Tus configuraciones e informes se conservan. (Una copia de la edición antigua,
1.78 a 1.118, se actualiza al .exe único a través de `aGoldenDiagnose-windows.zip` en la página de lanzamiento; ese zip
contiene el .exe y un archivo marcador de posición inofensivo llamado `agd-helper.exe` (unas pocas palabras de texto, no un programa), y el .exe único limpia la carpeta antigua en la primera ejecución. Una copia que se actualizó con la versión 1.119 a 1.146 aún puede tener una carpeta `resources` junto a
el .exe, que contiene `app.asar` y `elevate.exe`: nada los usa, elimina esa carpeta manualmente. Las nuevas descargas nunca
necesitan el zip).

O instálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala y actualiza las aplicaciones aGolden en Windows (coloca aGoldenDiagnose.exe en `C:\Users\<you>\aGolden\aGoldenDiagnose`; tus configuraciones e informes se conservan). Solo muestra lo que encontró cuando presionas **Buscar actualizaciones**, y no instala nada hasta que presionas **Actualizar**.

Windows puede mostrar "Windows protegió tu PC" la primera vez, porque el archivo no tiene una firma de pago. Elige **Más información → Ejecutar de todos modos**.

**Cómo se comunica con Windows (sin programa auxiliar).** Todo lo que aGoldenDiagnose necesita de Windows lo solicita la propia aplicación, desde su propio código, a través de las funciones propias de Windows (las mismas que usa el Administrador de tareas y el Visor de eventos), con la pequeña biblioteca de código abierto [koffi](https://koffi.dev) (licencia MIT) que permite a la aplicación llamarlas. No se escribe ni se ejecuta ningún otro programa en el disco para ello. Ese código es [`desktop/win-reader.js`](desktop/win-reader.js), un único archivo que puedes leer; se ejecuta como una segunda copia del propio ejecutable de la aplicación, iniciada por la misma.

- **Qué hace:** observa los juegos desde fuera, como lo hace el Administrador de tareas (si se está ejecutando, cuánto procesador,
  memoria y tarjeta gráfica utiliza, si su ventana responde, cómo terminó), lee el registro de eventos de Windows sobre un fallo,
  encuentra y copia los registros y archivos de fallos del juego en el informe, lee las temperaturas y el estado de la tarjeta de
  red para la pestaña PC, lee lo que **Check my PC** revisa (unidades, memoria, Windows Update, Windows Security, el plan de energía,
  la configuración de la tarjeta de red y sus entradas en el registro de eventos, y para los juegos: si están instalados los runtimes de Microsoft Visual C++ y los archivos DirectX antiguos, la configuración de tiempo de espera del controlador de gráficos, la programación de la GPU, la integridad de la memoria, el Modo Juego y la grabación en segundo plano de la Barra de juegos, leídos del registro, el código de error en la parte superior de cada volcado de pantalla azul en C:\Windows\Minidump cuando Windows permite leerlo, y las fechas de instalación de programas, controladores y actualizaciones de Windows de los últimos 60 días, para mostrar qué cambió justo antes de que comenzaran los fallos; Preguntar al respecto (Claude) obtiene solo la cantidad, nunca los nombres. El informe enumera los programas y actualizaciones instalados en los últimos 60 días: revísalo antes de compartirlo.), y abre las propias herramientas de Windows (Administrador de dispositivos y similares) cuando presionas sus botones.
- **Qué puede hacer que haga algo:** solo aGoldenDiagnose. La aplicación lo inicia y se comunica con él a través de su propia tubería privada (su entrada estándar); ningún otro programa puede escribir en ella, y no abre ningún puerto de red, tubería con nombre ni archivo para recibir órdenes.
- **Qué nunca hace:** no inyecta nada en los juegos ni lee su memoria, no descarga nada y no envía nada a ninguna parte. Los únicos programas que inicia son `nvidia-smi` de NVIDIA (para la temperatura de la tarjeta gráfica, si tienes una), las herramientas de Windows cuando presionas sus botones, Windows PowerShell para los casos enumerados a continuación y aGoldenDiagnose nuevamente si **Keep alive** está activado (y solo un archivo cuyos propios detalles indican que es aGoldenDiagnose).
- **Cerrar a la fuerza** (ofrecido cuando abres una segunda copia mientras una ya está abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, aparece un mensaje emergente que lo indica y pregunta primero. Solo después de **Sí** la aplicación inicia Windows PowerShell una vez, sin ventana, para pedir a Windows derechos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.
- **Dónde se usa Windows PowerShell** (el propio de Windows, oculto, nunca en segundo plano con un temporizador): cuando presionas
  **Check my PC**, abres la página de la tarjeta de red o un informe comprueba lo que necesitan los juegos (para leer los datos de administración de Windows: la salud de las unidades, la memoria, las actualizaciones de Windows, Windows Security, la configuración de la tarjeta de red); en los dos pasos que solicitan derechos de administrador, solo después de que los presiones (Windows pregunta primero cada vez): **Deep check (as administrator)** y los botones **⚡ … for me** (y su **Undo**) de la tarjeta de red; y cuando activas o desactivas los volcados de memoria de Windows para un juego, que escribe la propia configuración de Windows a través de `reg.exe` de Windows, como administrador (Windows pregunta primero), con solo el nombre del juego y una carpeta.

**Linux (64-bit)**

1. Obtén **aGoldenDiagnose.AppImage** desde la [última versión](../../releases/latest).
2. Hazlo ejecutable e inícialo: haz clic derecho sobre él → Propiedades → "Permitir ejecutar el archivo como programa", o en una terminal `chmod +x aGoldenDiagnose.AppImage` luego `./aGoldenDiagnose.AppImage`. No hay nada que instalar.

Si no se inicia, es posible que tu sistema no tenga FUSE 2, que utilizan las AppImages (en Ubuntu 22.04 y posteriores: `sudo apt install libfuse2`, o `libfuse2t64` en 24.04). Nunca solicita derechos de administrador por sí mismo.

## Qué funciona solo como administrador

Todo funciona sin derechos de administrador. Como administrador (clic derecho → Ejecutar como administrador, o el interruptor **Ejecutar como administrador** de aGoldenHub en su tarjeta), aGoldenDiagnose hace esto sin que Windows pregunte cada vez (sin esto, el propio aviso de Windows pregunta primero, cada vez):

- **Volcados de memoria** activar o desactivar para un juego.
- La comprobación de la **salud del disco** (desgaste, temperatura, errores).
- Las soluciones **⚡ … para mí** de la tarjeta de red (y su **Deshacer**).

## Qué toca en tu PC

**Windows**

| | |
|---|---|
| **Lee** | La lista de programas en ejecución (para detectar el inicio y cierre de un juego observado), los archivos de registro y volcado de fallos en las carpetas de los juegos que observas, el registro de eventos de Windows y lecturas de hardware (procesador, memoria, tarjeta gráfica, unidades y sus sensores de temperatura, adaptadores de red y la configuración de ahorro de energía del adaptador de red después de una caída de internet, todo en modo de solo lectura). |
| **Escribe** | Todo en una carpeta, `C:\Users\<you>\aGolden\aGoldenDiagnose`: sus informes y registros en `Files` (o `Documents\aGolden\aGoldenDiagnose\Files` o `Documents\aGoldenDiagnose`, si una versión anterior ya los guardaba allí: nada se mueve por sí solo), su configuración en `Settings` (movida allí una vez desde `%APPDATA%\aGoldenDiagnose`), tu clave de Claude (si agregas una) encriptada para tu cuenta de Windows (DPAPI) en `Settings\vault.json`, nunca en texto plano, y un informe que exportas como un .zip, o un informe de fallo que guardas como un .txt, en `Exports` junto a los informes (o `Downloads\aGoldenDiagnose` si todavía contiene archivos). Cuando presionas **Actualizar** o **Forzar actualización**, descarga la nueva versión y reemplaza su propio .exe con ella. Mientras **Vigila mi PC** está activado, también guarda sus últimas dos minutos de lecturas (uso y temperaturas del procesador, tarjeta gráfica y memoria, y hasta 5 nombres de programas más activos) en `last-readings.json` en su carpeta de configuración, para que un apagón repentino pueda explicarse después del reinicio; desactivar **Vigila mi PC** elimina ese archivo. Nada más. |
| **Una nota de aGoldenHub** | Solo si usas [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) y haces clic en esta aplicación allí mientras ya está abierta, y Windows no permite que el Hub eleve la ventana por sí solo (la aplicación está en la bandeja del sistema): el Hub escribe `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt`, que contiene una marca de tiempo y nada más. La aplicación busca ese archivo aproximadamente dos veces por segundo, lo elimina y trae su ventana al frente. Si la aplicación no lo toma después de aproximadamente un segundo, el Hub lo elimina por sí mismo; la aplicación también elimina uno sobrante cuando se inicia. No se lee nada de la nota y nada se envía en línea. `quit.txt` funciona de la misma manera: aGoldenHub lo deja antes de actualizar o cerrar la aplicación, y una segunda copia de esta aplicación lo deja cuando eliges **Forzar el cierre y abrir esta**; la copia abierta lo elimina y sale de la manera normal. |
| **Cambios en Windows** | Ninguno, a menos que presiones **Activar** en una de las **Soluciones que puedes deshacer** (a continuación), o actives **Iniciar con Windows** o **Mantener activo**, que agregan la aplicación a los programas que se inician cuando inicias sesión (la forma normal de Windows, sin tarea programada ni servicio). Desactivarlos lo elimina nuevamente. Con **Mantener activo** activado, la aplicación y su pequeño asistente también se reinician si uno de ellos se cierra. El botón **Volcados de fallos…** en un juego, si lo usas, le pide a Windows (una vez, con una solicitud de administrador) que guarde un pequeño volcado de fallos para ese juego en particular; presionarlo nuevamente lo desactiva. Los botones **… para mí** debajo de una caída de internet, si presionas uno (dos veces) y aceptas la solicitud de administrador de Windows, cambian esa configuración específica de tu tarjeta de red a una de las opciones que la propia tarjeta enumera; **Deshacer** debajo de **Lo que cambiaste** lo devuelve a su estado original. Los **Accesos directos de Windows** en la pestaña PC solo abren las propias herramientas de Windows (como el Administrador de dispositivos); no cambian nada por sí solos. |
| **Derechos de administrador** | No son necesarios. Solo los botones opcionales **Comprobación profunda (como administrador)** y **Volcados de fallos…** los solicitan, una vez cada uno, y solo cuando los presionas. |
| **Archivos del juego** | Nunca se modifican. Solo lee registros y volcados de fallos. No toca la memoria de un juego ni su sistema anti-tramas. **Verificar los archivos del juego** solo le pide al lanzador del juego que los compruebe (el lanzador realiza la comprobación). De dónde proviene un juego se lee de los archivos que mantienen los propios lanzadores (los manifiestos de instalación de Epic en `C:\ProgramData\Epic`, el `goggame-<id>.info`, `.build.info`, `__Installer`, `uplay_install.state` de un juego de GOG, las carpetas XboxGames / WindowsApps). |
| **Soluciones que puedes deshacer** | Solo cuando presionas **Activar** en un informe, y solo en tu propia configuración de Windows (HKCU, sin administrador): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (una palabra en la línea del .exe de ese juego: optimizaciones de pantalla completa desactivadas, ejecutar como administrador, escalado de alta densidad por el juego, modo de compatibilidad con Windows 8 o 7), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (una configuración en la línea del .exe de ese juego: la tarjeta gráfica de alto rendimiento, Auto HDR desactivado, optimizaciones para juegos en ventana desactivadas; y en su línea `DirectXUserGlobalSettings`, frecuencia de actualización variable desactivada para todos los juegos), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (grabación en segundo plano de la Barra de juegos), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (capturas de la Barra de juegos), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 y `AutoGameModeEnabled` = 0 (el botón de Xbox, Modo juego), y el plan de energía en uso (la aplicación ejecuta el propio `powercfg.exe` de Windows para leerlo, para establecer Alto rendimiento y en Deshacer para establecer el que estaba en uso antes; sin administrador). Una línea de un juego puede contener varias de estas; activar una o deshacerla cambia solo su propia palabra o configuración. **Ejecutar como administrador** le da a ese juego acceso total a tu PC; Windows pregunta cada vez que se inicia, y algunos juegos o sistemas anti-tramas se niegan a ejecutarse de esa manera. Lo que había antes se guarda en `fixes.json` en su carpeta de configuración, con la ruta del .exe de cada juego que modificó (una ruta puede contener tu nombre de usuario de Windows); permanece en tu PC y nunca está en un informe o una exportación. **Deshacer** lo devuelve exactamente. Restablecer o Desinstalar (Zona de peligro) los devuelve a todos primero. |
| **Cachés de shaders** | Solo cuando presionas **Limpiar cachés de shaders…** en un informe y confirmas: vacía las cachés de shaders de los controladores gráficos en `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) y `C:\ProgramData\NVIDIA Corporation\NV_Cache`, y la caché de shaders de Steam del juego. |

**Linux**

| | |
|---|---|
| **Reads** | Lo que Linux publica sobre la ejecución de programas en `/proc` (el mismo lugar que lee `top`), los archivos de registro y fallos de los juegos que observas (para juegos ejecutados a través de Proton o Wine, dentro del propio prefijo del juego), el registro del sistema a través de `journalctl` (fallos, el controlador de gráficos, falta de memoria, errores de hardware y de la unidad), y lecturas de hardware de `/sys`, `df` y, en las tarjetas NVIDIA, `nvidia-smi`. |
| **Writes** | Todo en una carpeta, `~/aGolden/aGoldenDiagnose`: sus informes y registros en `Files` (o `~/Documents/aGoldenDiagnose`, si una versión anterior ya los guardaba allí), su configuración en `Settings` (movida allí desde `~/.config/aGoldenDiagnose`), y un informe que exportas como un .zip, o un informe de fallo que guardas como un .txt, en `Exports` junto a los informes (o `~/Downloads/aGoldenDiagnose` mientras todavía contenga archivos). Cuando presionas **Update** o **Force update**, descarga la nueva AppImage y la coloca en lugar de la antigua. Si usas la opción de lanzamiento de Steam (abajo): el script `~/aGolden/aGoldenDiagnose/agd-run.sh`, y algunos archivos pequeños por juego ejecutado en `~/aGolden/aGoldenDiagnose/runs`, borrados una vez que se crea el informe (o después de 7 días). Mientras **Watch my PC** está activado, también guarda sus últimos dos minutos de lecturas (uso y temperaturas del procesador, tarjeta gráfica y memoria, y hasta 5 nombres de programas más ocupados) en `last-readings.json` en su carpeta de configuración; desactivar **Watch my PC** borra ese archivo. Nada más. |
| **Cambios en el sistema** | Ninguno, a menos que actives **Start when I sign in** o **Keep alive**, que colocan un archivo pequeño, `~/.config/autostart/aGoldenDiagnose.desktop`, en tu propia carpeta de inicio automático, o **Show in the applications menu**, que coloca uno en `~/.local/share/applications`. Desactivarlos los borra. Con **Keep alive** activado, su asistente reinicia la aplicación si se cierra. |
| **Administrator rights** | Nunca necesarios. Solo el botón opcional **Deep check (asks for your password)**, cuando lo presionas, ejecuta `smartctl` a través de la solicitud de contraseña de tu sistema (`pkexec`) para leer el estado de salud de cada unidad. Solo lee. |
| **Game files** | Nunca modificados. No se adjunta a los juegos (sin ptrace), no lee su memoria y no toca su anti-trampas. **Verify the game's files** solo le pide a Steam que los compruebe. |
| **Shader caches** | Solo cuando presionas **Clear shader caches…** en un informe y confirmas: vacía `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` y la caché de shaders de Steam del juego. |

Linux no permite que un programa externo vea cómo terminó un juego, o si su ventana dejó de responder. Por sí solo, la app reconoce un fallo por lo que deja atrás: un volcado de memoria registrado por systemd, un informe de fallo en `/var/crash` (Ubuntu, Mint), una línea en el registro del sistema, los propios archivos de registro y fallo del juego. El botón **Crash dumps…** (Volcados de memoria…) no se muestra.

### La opción de lanzamiento de Steam (Linux, opcional)

Para tener una imagen completa, inicia un juego a través de un pequeño script: **Settings → Linux → Copy the launch option** (Configuración → Linux → Copiar la opción de lanzamiento), luego en Steam pégalo en las **Properties → General → Launch options** (Propiedades → General → Opciones de lanzamiento) del juego. Se ve así: `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`.

¿Usabas la opción de lanzamiento antes de esta versión? Estaba en `~/.local/share/aGoldenDiagnose`; la app la movió y dejó un archivo de dos líneas en el lugar anterior que pasa el control al nuevo script, para que tus juegos sigan iniciando. Pega la nueva opción de lanzamiento una vez (Configuración la muestra), luego ese archivo antiguo puede eliminarse.

- El informe entonces tiene el **código de salida real** del juego (o la señal que lo terminó, como un fallo de segmentación) y **todo lo que el juego imprimió** mientras se ejecutaba, lo que a menudo indica qué salió mal.
- Los juegos iniciados de esta manera se vigilan incluso cuando **Watch games from my launchers by themselves** (Vigilar juegos desde mis lanzadores por sí solos) está desactivado.
- Si aGoldenDiagnose se cerró mientras el juego se ejecutaba, el informe se crea la próxima vez que se abra.
- Opcional: **Proton's own log** (El propio registro de Proton) (desactivado hasta que lo actives) le pide a Proton que escriba su registro detallado para esas ejecuciones y lo agrega al informe. Puede ralentizar un juego y crecer mucho.
- El script es un archivo de texto plano que puedes leer: inicia el juego exactamente como Steam lo solicitó, anota cuándo comenzó y terminó y su código de salida, y guarda lo que el juego imprimió. No inicia nada más y no envía nada a ninguna parte. Para dejar de usarlo, elimina la opción de lanzamiento en Steam.

## Lo que envía a través de internet

Por sí solo: nada. No hay cuenta, ni seguimiento ni "llamada a casa". Nada se carga de Internet cuando se abre: el corrector ortográfico de Windows está desactivado, por lo que no se descarga ningún diccionario de ortografía.

**Las versiones anteriores se conectaban a internet por sí solas.** Las versiones 1.73 y anteriores comprobaban esta página en busca de una nueva versión por sí solas, aproximadamente un segundo después de abrirse (y de nuevo después de volver a la aplicación tras 30 minutos), y en Windows descargaban un diccionario de ortografía de Google al abrirse. No se instalaba nada, ni se enviaba ninguna información sobre usted o su PC más allá de lo que muestra cualquier solicitud web (su dirección IP, y a GitHub el nombre de la aplicación), pero ocurría sin que lo solicitara. La versión 1.75 soluciona ambos problemas, y esas descargas más antiguas se eliminaron de la página de Releases (su código permanece en el historial de este repositorio).

Solo se conecta a internet para esto, y únicamente cuando se utiliza la función correspondiente:

- **Buscar actualizaciones** (solo cuando lo pulses, o cada vez que se abra la app si activas **Buscar actualizaciones al abrir la app**, desactivado por defecto) pregunta a la página de Releases de este repositorio por la versión más reciente. **Actualizar** primero muestra las notas de esa versión, la fecha, el tamaño y el SHA-256, y la descarga de allí solo si pulsas **Aceptar y actualizar** (GitHub ve tu dirección IP, como con cualquier descarga). **Forzar actualización** (Ajustes → Actualizaciones, después de pulsarla una segunda vez) hace lo mismo con la versión más reciente incluso si ya la tienes. Nunca se actualiza por sí sola, y **Ajustes → Avisarme cuando haya una actualización disponible** desactiva el aviso cuando salga una nueva versión.
- **Vigilar mi internet** (desactivado por defecto) hace ping a tu router, `1.1.1.1` y `8.8.8.8` y busca `example.com`, para indicar si tu conexión funciona.
- **Los botones de búsqueda** en un informe abren una búsqueda web en tu navegador (Brave Search), incluyendo la fila de **Parches y modificaciones de la comunidad**, que busca en Nexus Mods, GitHub, ModDB y el Steam Workshop para ese juego. La app en sí no pregunta nada a esos sitios ni descarga ningún mod.
- **Problemas conocidos y parches** (en un informe, cada uno solo cuando pulses su botón) pregunta a un sitio sobre ese juego en particular, por su número de Steam, o por su nombre cuando no sea un juego de Steam. No se envía nada sobre ti ni sobre tu PC. **PCGamingWiki**: `www.pcgamingwiki.com` (su página para el juego y la lista de secciones de esa página). **Steam: notas del parche**: `api.steampowered.com` (la lista de noticias del juego). **Linux: ProtonDB y anti-cheat** (solo Linux): `www.protondb.com` (la calificación del juego) y `raw.githubusercontent.com` (la lista de Are We Anti-Cheat Yet, todo el archivo). Solo se muestran los títulos y los enlaces; las páginas se abren en tu navegador.
- **Buscar en Steam** (en **Elegir el juego…** / **¿No es el juego correcto?**, solo cuando lo pulses) envía el nombre del juego que hayas escrito a `store.steampowered.com` y lista las coincidencias, para que puedas indicar qué programa es realmente. **Buscar en PCGamingWiki**, junto a él, envía ese nombre a `www.pcgamingwiki.com` y lista sus páginas (un original y su remaster son páginas separadas). No se envía nada más.
- **Carátulas de los juegos de las tiendas** (Ajustes, desactivado por defecto) muestra la propia imagen de cada juego en su portada en la pestaña Juegos. Los juegos de Steam utilizan primero la imagen que Steam ya guarda en tu PC: la app la lee de tu carpeta de Steam (`appcache\librarycache`), solo mientras el ajuste esté activado, y no se carga nada para ello; de lo contrario, la app pregunta a `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (juegos de Epic), `api.gog.com` (juegos de GOG) o `store.steampowered.com` (cualquier otro juego, solo cuando un juego de Steam tenga exactamente el mismo nombre). Solo se envía el número o el nombre del juego, nada sobre ti ni sobre tu PC. Una imagen que elijas tú mismo (clic derecho en una portada → **Imagen de portada…**) se queda en tu PC y nunca se envía.
- **Buscar nuevos arreglos** (en un informe, solo cuando lo pulses) descarga un archivo, `fixes.json`, de este repositorio a través de `raw.githubusercontent.com`. No se envía nada. El archivo contiene textos, enlaces y los nombres de los arreglos que la app ya tiene; no puede añadir un cambio a tu PC que la app no ofrezca ya.
- **Explicar con IA** (opcional; nada se muestra hasta que **Mostrar funciones de IA** esté activado, y nada se envía hasta que elijas una IA y pulses **✨ Explicar**) envía el texto de ese informe únicamente a la IA elegida en **Ajustes → IA**, con tu propia clave:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. Se lee su lista de modelos de `openrouter.ai/api/v1/models` cuando abres esa opción (no se envía nada sobre ti con ella). **Los modelos gratuitos son ejecutados por proveedores que pueden guardar lo que envíes o entrenar con ello**; la app lo indica junto a la opción, y la **Privacidad → Ajustes** de tu cuenta de OpenRouter puede desactivar esos proveedores.
  - **Otro servicio:** solo la dirección que escribas (debe empezar con `https://`, o `http://` para un servicio en tu propio PC); la app añade `/chat/completions` a ella. Nada se envía a ningún sitio hasta que escribas una.
  - **En este PC (Ollama):** solo `127.0.0.1`: nada sale del PC.
  - Tu clave se guarda encriptada en tu PC (para tu cuenta de Windows) y solo va a la dirección de la IA a la que pertenece. **Probar** envía una palabra ("Responder con la palabra OK").
- **Explicar cada informe por sí solo** (opcional, desactivado por defecto) hace lo mismo que pulsar **Explicar**, por sí solo, la primera vez que se abra un informe de fallo: el texto de ese informe va a la IA que hayas configurado (la IA elegida en Ajustes → IA). Los informes de juegos que se cerraron normalmente se dejan solos.
- **Preguntar sobre ello** (en la pestaña PC, solo cuando pulses **✨ Preguntar**) envía tu pregunta, con lo que la app encontró y sugirió para ese problema en particular (para una caída de internet: el nombre de la tarjeta de red, el controlador y la configuración), a la misma IA (la que elegiste en Ajustes → IA, en su dirección anterior). Una respuesta larga puede requerir hasta 3 peticiones para una pregunta (cuando una respuesta alcanza el límite de longitud, la app le pide que continúe, como máximo dos veces); cada petición cuenta en tu propia clave. **Informar de ello** solo abre el formulario de incidencias de esta página en tu navegador; no se publica nada hasta que lo publiques.
- **Buscar arreglos en la web** (en un informe, solo cuando lo pulses; necesita **Mostrar funciones de IA**, desactivado por defecto, y Claude, o OpenRouter con **Permitir que "Buscar arreglos" busque en la web a través de OpenRouter** activado, también desactivado por defecto) envía ese informe a tu propia IA, que busca en la web arreglos: el juego, el error, lo que muestra la página del informe (los números, las cosas que probar, los arreglos que activaste y cómo funcionaron, lo que más se estaba ejecutando) y, de cada registro que la app recopiló, cada línea de error y las últimas 50 líneas (como máximo unas 14.000 caracteres de registros). Tu nombre de usuario de Windows y el nombre de tu PC se reemplazan con `*` antes de enviar algo. Va a `api.anthropic.com` (Claude) o `openrouter.ai` (OpenRouter) únicamente.
- **Temperaturas de LibreHardwareMonitor** (solo si lo ejecutas): la app lee las temperaturas del procesador, la memoria y la placa base desde el propio servidor web de LibreHardwareMonitor en tu PC (`127.0.0.1:8085`), porque Windows no puede proporcionarlas sin un controlador. Nada sale del PC, y no se pregunta nada mientras no se esté ejecutando (vuelve a comprobar cada 2 minutos).
- **Lecturas de MSI Afterburner** (solo con el interruptor **Usar lecturas de una herramienta de monitorización que ya se esté ejecutando** activado; está desactivado por defecto, y solo si ejecutas MSI Afterburner): la app lee el bloque de lecturas que MSI Afterburner comparte en tu PC (su memoria compartida, de solo lectura) y lo utiliza solo para una lectura que no pudiera obtener por sí misma: la carga, la temperatura, la memoria de vídeo y la potencia de la tarjeta gráfica (así es como las tarjetas AMD e Intel las obtienen), y la carga y la temperatura del procesador. Sus otras lecturas (velocidades de los ventiladores, voltajes, relojes, velocidad de fotogramas…) se muestran debajo del mosaico al que pertenecen, con los nombres de la propia herramienta. Nada sale del PC, no se inicia ni se instala nada, y no se tocan los ajustes de MSI Afterburner. Idea: B.K.
- **Temperaturas en Celsius, Fahrenheit o Kelvin**: Ajustes → PC e internet → **Mostrar temperaturas en** (Celsius por defecto; el gráfico de temperatura de un informe se mantiene en °C).
- **De dónde proviene una lectura** se escribe junto a ella: pulsa el mosaico de Procesador, Memoria o Tarjeta gráfica en la pestaña PC, y cada valor termina con su origen (Windows, la propia herramienta del controlador de la gráfica, LibreHardwareMonitor o MSI Afterburner). Una lista de **Orígenes** debajo de ellos muestra cada origen que tiene un valor en este momento; con dos o más, pulsa el que el mosaico debe mostrar (guardado en la configuración de la app; **Predeterminado** lo deshace).

## Comprobando por ti mismo

No hay nada oculto ni complicado: los archivos en las descargas son estos mismos, tal cual. Puedes abrir el .exe con 7-Zip, o ejecutar el AppImage con `--appimage-extract`, y comparar.

- **El código** está en `desktop/` (la aplicación en sí), `web/` (las pantallas), `desktop/win-reader.js` (la parte que le pide a Windows la lista de procesos, el registro de eventos y el hardware; ver "Cómo se comunica con Windows" arriba) y `desktop/linux-helper.js` (lo mismo para Linux).
- **Verifica el SHA-256 de una descarga.** Las notas de la versión enumeran el SHA-256 de cada archivo (GitHub también lo muestra, junto a cada archivo en la página de lanzamiento). En Windows, en PowerShell:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

En Linux: `sha256sum aGoldenDiagnose.AppImage`. Los dos deben coincidir.
- **Las descargas se crean aquí, de forma abierta.** Cada versión se crea con las propias máquinas de GitHub a partir del código de este repositorio: consulta la pestaña **Actions**. Las notas de la versión proporcionan el SHA-256 de cada archivo y un enlace a la ejecución que lo creó. Cada versión se crea primero como un **borrador**: sus archivos se escanean y se prueban, y solo entonces se publica manualmente. La función de verificación de actualizaciones de la app solo ve las versiones publicadas.
- **Cada descarga lleva una declaración firmada.** GitHub firma un registro que indica exactamente qué ejecución de compilación, a partir de qué commit de este repositorio, creó cada archivo. Con la [herramienta de línea de comandos de GitHub](https://cli.github.com) puedes verificar una descarga tú mismo:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

- **Escaneos de virus:** cuando las notas de la versión incluyen enlaces de VirusTotal, `aGoldenDiagnose.exe`, el AppImage y `aGoldenDiagnose-windows.zip` se enviaron allí justo después de su compilación, y los enlaces muestran lo que aproximadamente 70 motores antivirus opinan sobre ellos.
- **Sin servidor de registro, sin carga oculta.** El registro propio de la aplicación permanece en tu PC. Los únicos lugares a los que se conecta son los que se enumeran arriba, en "Qué envía a través de Internet".
- **Compílalo tú mismo en Windows,** con Node.js 22:

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

El resultado es `desktop\dist\aGoldenDiagnose.exe`.
- **Compílalo tú mismo en Linux,** con Node.js 22:

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

El resultado es `desktop/dist/aGoldenDiagnose.AppImage`.

## Eliminándolo

**Windows:** la forma más sencilla es **Configuración → Zona de peligro → Desinstalar**: restaura los **Arreglos que puedes deshacer**, elimina la aplicación del inicio con Windows y el menú Inicio, borra su configuración en `C:\Users\<you>\aGolden\aGoldenDiagnose` y luego te indica dónde se encuentra `aGoldenDiagnose.exe` para que puedas eliminarlo. Tus informes (su carpeta `Files`) se conservan a menos que marques **También eliminar mis archivos guardados** en la ventana emergente; una carpeta que hayas elegido tú para los informes siempre se conserva. Manualmente: desactiva primero los arreglos (**Deshacer** en un informe, o elimina los valores enumerados en **Arreglos que puedes deshacer** arriba), desactiva **Iniciar con Windows** y **Mantener activo** si están activados, ciérralo (clic derecho en su icono junto al reloj → Salir), luego elimina `aGoldenDiagnose.exe` y `C:\Users\<you>\aGolden\aGoldenDiagnose` (o desinstálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)).

**Linux:** **Configuración → Zona de peligro → Desinstalar** elimina su configuración en `~/aGolden/aGoldenDiagnose` y sus entradas de inicio automático y menú, y te indica dónde se encuentra el AppImage; tus informes se conservan a menos que marques la casilla. Manualmente: desactiva **Iniciar al iniciar sesión**, **Mantener activo** y **Mostrar en el menú de aplicaciones** si los habías activado, elimina la opción de inicio de tus juegos en Steam si la usaste, ciérralo desde su icono de bandeja, elimina el AppImage y `~/aGolden/aGoldenDiagnose` (y `~/.local/share/aGoldenDiagnose/agd-run.sh`, si aún está allí de una versión anterior).

## Notas

- **No hay sincronización en esta copia.** Esta copia no tiene sincronización ni forma de iniciar sesión en un servidor de sincronización. Las versiones hasta la 1.118 mostraban un interruptor **Usar Claude a través de mi servidor de sincronización** en la Configuración por error; nunca hizo nada aquí (no se envió nada), y esta página describió incorrectamente la sincronización hasta el 1 de diciembre de 2026.
- Windows 10 y 11, 64 bits. Linux, 64 bits, con systemd (la mayoría de las distribuciones) para la lectura de los registros del sistema.
- Para leer la temperatura y el consumo de energía de la tarjeta gráfica, se necesita una tarjeta NVIDIA en Windows, o MSI Afterburner en ejecución con el interruptor activado (cualquier tarjeta); en Linux también funcionan las tarjetas AMD. El resto funciona con cualquier tarjeta.
- Ocultar tus nombres al exportar reemplaza tu nombre de usuario, el nombre de tu carpeta de inicio y el nombre de tu PC dondequiera que aparezcan (los nombres de menos de 3 letras se dejan solos, ya que coincidirían con palabras comunes). Otras cosas que un juego escribe en sus propios registros, como un nombre de jugador dentro del juego, permanecen como están: revisa el .zip antes de enviarlo si eso te importa.
- El icono de la bandeja en Linux necesita un escritorio que muestre iconos de la bandeja (KDE, Cinnamon, Xfce lo hacen; GNOME necesita la extensión AppIndicator).
- **Steam Deck:** úsalo en Modo Escritorio. En Modo Juego no hay bandeja ni ventana a la que cambiar; la opción de lanzamiento de Steam sigue registrando cada ejecución, y el informe se genera la próxima vez que abras la aplicación en Modo Escritorio.
- **Steam instalado como Flatpak:** Steam no puede ver el script de la opción de lanzamiento hasta que lo permitas una vez: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Uso de gráficos por juego: tarjetas NVIDIA a través de `nvidia-smi`; tarjetas AMD e Intel a través de los contadores por programa del propio kernel (no se necesita ninguna herramienta adicional).
- Este es un proyecto de aficionado, proporcionado tal cual, sin garantía. No está afiliado a ningún juego, lanzador o fabricante de hardware.
- ¿Encontraste un problema? Abre un problema en este repositorio (el formulario te recuerda que no incluyas datos personales). ¿Encontraste un problema de seguridad? Por favor, repórtalo de forma privada, como explica [SECURITY.md](.github/SECURITY.md).

## ¿Qué cambió

Cada versión y todos los cambios que contiene se encuentran en el [changelog](CHANGELOG.md). Cada lanzamiento también lista los archivos que se modificaron y enlaces a las diferencias exactas.

## Licencia

MIT: ver [LICENSE](LICENSE).
