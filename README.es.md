<!-- source-sha256: 575d51e198432bac89c2a6eefe728575a6f3b332187a4e2531f178fa2d7a11cc -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenDiagnose

Una aplicación para Windows y Linux que supervisa tus juegos, tu PC y tu conexión a internet, y recopila todo sobre un fallo o una caída en un único informe que puedes leer.

Es gratuita y de código abierto: el código de este repositorio es exactamente el que se utiliza para crear las descargas, por lo que cualquiera puede comprobar qué hace antes de ejecutarla.

> [!WARNING]
> **Usado de forma incorrecta, esto puede cambiar el comportamiento de Windows o de tu conexión a internet.** La mayor parte solo lee,
> pero los botones **⚡ … for me** cambian la configuración de Windows (la configuración de la tarjeta de red), y los volcados de memoria por fallo pueden activarse
> para un juego. Cada solución de red tiene un **Deshacer**. Usa una solución a la vez y pulsa **Deshacer** si algo empeora.
> La pestaña **Game settings** escribe el archivo de configuración de un juego (o su clave del registro) solo cuando pulsas **Save changes**, un
> preset, o **All … games** (que lista los juegos y pregunta primero), después de guardar una copia de cómo estaba: **Put back** la restaura.

## Agradecimientos especiales

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

| Tus juegos | Un informe de error |
|---|---|
| [![La pestaña Juegos](screenshots/games.png)](screenshots/games.png) | [![Un informe de error: qué pasó, qué probar, correcciones que puedes deshacer, la prueba](screenshots/report.png)](screenshots/report.png) |
| **Todos los informes: historial de errores, patrones, la lista** | **PC e internet (con "Vigilar mi PC" y "Vigilar mi internet" activados)** |
| [![Todos los informes](screenshots/reports-all.png)](screenshots/reports-all.png) | [![La pestaña PC](screenshots/pc.png)](screenshots/pc.png) |
| **Ajustes (todo empieza desactivado)** | **Buscar actualizaciones** |
| [![La pestaña Ajustes](screenshots/settings.png)](screenshots/settings.png) | [![La pantalla de actualización](screenshots/update.png)](screenshots/update.png) |
| **Ajustes del juego: dónde guarda cada juego sus ajustes, y los ajustes en sí** | **Informes: un error, y la lista de juegos ordenada por más errores** |
| [![La pestaña Ajustes del juego](screenshots/game-settings.png)](screenshots/game-settings.png) | [![Un informe con la lista de juegos ordenada](screenshots/reports-sort.png)](screenshots/reports-sort.png) |

| Elige el juego: Buscar en Steam | Elige el juego: Buscar en PCGamingWiki |
|---|---|
| [![¿Qué juego es este? después de Buscar en Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![¿Qué juego es este? después de Buscar en PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

Los juegos y los PCs de estas imágenes son ficticios para el ejemplo.

## Qué hace

Cuatro pestañas: **Juegos**, **Informes**, **Ajustes del juego** y **PC**, con **Ajustes** junto a **Buscar actualizaciones** en la parte superior.

- **Bloqueos del juego.** Tú eliges los juegos a vigilar. Cuando uno de ellos se cierra por sí solo, se congela o sale con un error, la app recopila los archivos de registro y volcados de bloqueo de ese juego y lo que el sistema anotó en ese momento en un informe, con la causa probable al principio. Los informes se pueden exportar como un .zip para enviarlos a alguien que pueda ayudar.
- **Monitor de PC e internet.** Procesador, memoria, tarjeta gráfica, unidades y conexión, mostrados en vivo. Cuando algo falla (memoria casi llena, tarjeta gráfica demasiado caliente, conexión intermitente), se anota con la hora.
- **Una línea por programa.** Las listas de lo que más usa el procesador y la memoria suman todas las copias de un programa y dicen cuántas hay (× 12). La memoria es la parte propia de cada copia, como en el Administrador de tareas.
- **¿Qué es este programa?** Pulsa un programa de esas listas para ver lo que dice su archivo: qué es, quién lo hizo, su versión, su carpeta y quién lo firmó. Se lee en tu PC y no se envía a ningún sitio. Con una IA configurada, **✨ Consultar** responde primero **Seguro**, **No seguro** o **Desconocido**, con el motivo. La palabra de la IA sola nunca hace seguro un programa: también necesita una firma válida o una carpeta en la que solo un administrador pueda escribir.
- **Reglas de firewall sobrantes** (Windows). El final de la pestaña PC lista los juegos y programas que ya no están pero aún tienen reglas en el firewall de Windows. Márcalos y pulsa **Quitar las marcadas**; lo quitado se guarda, y **Restaurar** vuelve a escribir las mismas reglas. No se toca nada de lo que sigue en tu PC.
- **Comprobación de salud.** Una mirada a las causas habituales de problemas: errores en el registro del sistema, espacio libre, controladores, memoria.
- **Configuración del juego** (Windows, su propia pestaña). Un mapa de cada lugar del PC donde los juegos guardan su configuración (Documents\My Games, Documentos, AppData, Saved Games, el registro bajo `HKEY_CURRENT_USER\Software`, la carpeta propia de cada juego vigilado, las copias en la nube de `userdata` de Steam), con lo que se encontró en cada uno. Elige un juego para ver sus archivos de configuración como ajustes planos con nombres amigables (Pantalla, Gráficos, Sonido, Controles), con opciones para el modo de ventana y deslizadores para la calidad, o como el propio archivo. No se escribe nada hasta que presiones **Guardar cambios**, y se guarda primero una copia del archivo tal como estaba (**Copias de seguridad**, **Restaurar**). Un juego que no está instalado muestra dónde estarían sus ajustes. Consulta **Qué toca en tu PC** para saber exactamente qué lee y escribe.
- **Informes, lista de juegos ordenada a tu manera:** A–Z, informe más reciente, más informes o más bloqueos (recordado en este PC).
- **Los informes de bloqueo ocupan poco espacio.** Un volcado de bloqueo que un informe anterior del mismo juego ya contiene no se copia de nuevo (se lee donde está), y un volcado grande (32 MB o más) se conserva solo en los 2 informes más recientes de ese juego (los anteriores conservan lo que decía). **Ajustes → Espacio para informes de bloqueo** (Sin límite al principio; 1, 2, 5 o 10 GB): al superarlo, primero se eliminan los volcados grandes de informes antiguos, luego los informes más antiguos; el informe más reciente de cada juego se conserva siempre.
- **Patrones.** La pestaña Informes también examina los informes juntos: el mismo juego fallando una y otra vez, el mismo archivo de controlador en los bloqueos de juegos diferentes, o varios juegos fallando en cuestión de minutos entre sí (lo que apunta al PC, no a los juegos).
- **Soluciones de la web.** Un informe tiene botones que buscan en la web por ese juego y ese error.
- **Compartir un informe.** Expórtalo como un .zip; puedes elegir que tu nombre de usuario y el nombre de tu PC se reemplacen por estrellas en todos los archivos del .zip primero (el informe guardado en tu PC no cambia).
- **Pedir ayuda en Discord.** **Copiar para Discord** pone una versión corta del informe en el portapapeles (con tus nombres de usuario y PC ocultos), listo para pegar.
- **Historial de bloqueos.** La pestaña Informes muestra qué juegos tuvieron más problemas recientemente, y para un juego: cuántos, los últimos 7 y 30 días, cuánto tiempo suele funcionar antes de fallar, los tipos de problema, y una barra por semana para las últimas 12 semanas.
- **Soluciones que puedes deshacer** (Windows). En un informe, cambios que puedes probar uno a la vez, con una búsqueda. Solo para ese juego: optimizaciones de pantalla completa desactivadas, la tarjeta gráfica de alto rendimiento, ejecutar como administrador (le da al juego acceso completo a tu PC, Windows pregunta cada vez que se inicia, y algunos juegos o anti-cheats se niegan a ejecutarse así), el juego hace su propio escalado de alta DPI, Auto HDR desactivado, optimizaciones para juegos en ventana desactivadas, modo de compatibilidad de Windows 8 o Windows 7. Para todos los juegos: grabación en segundo plano de Xbox Game Bar desactivada, sus capturas desactivadas, el botón Xbox del controlador ya no lo abre, Modo de juego desactivado, tasa de refresco variable para juegos en ventana desactivada, y el plan de energía Alto rendimiento de Windows. Nada cambia hasta que presiones **Activar**; **Deshacer** restaura exactamente lo que había antes, y Restablecer y Desinstalar en la Zona de peligro los deshacen todos primero. Las soluciones que la app activó están plegadas juntas arriba, con cuántas hay (una búsqueda las abre; se quedan abiertas o plegadas como las dejaste). Cada solución que la app activó muestra los informes de problema de los 7 días antes y desde entonces, contados desde tus propios informes en tu PC, y las que ayudaron se listan primero.
- **Iniciar un juego en una ventana.** Para juegos construidos en Unity, Unreal Engine o Source, un informe muestra la opción de inicio que inicia ese juego en una ventana o sin bordes, para pegar en su lanzador. La app indica el motor desde los archivos junto al juego; no cambia nada por sí misma.
- **Problemas conocidos y parches para un juego.** En un informe, un botón para cada sitio, preguntado solo cuando lo presionas: [PCGamingWiki](https://www.pcgamingwiki.com) (los títulos de las secciones de solución del juego, cada uno abriendo la wiki), Steam (las últimas noticias y notas de parche del juego; se señala una de los 3 días antes del problema), y en Linux [ProtonDB](https://www.protondb.com) y [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Debajo, **Más cosas para probar**: la propia lista de soluciones de la app, que **Buscar nuevas soluciones** actualiza desde esta página sin una nueva versión de la app.
- **¿No es el juego correcto? Elígelo tú mismo.** La app nombra un juego desde los detalles de su archivo de programa, lo que puede ser el nombre de otra edición. **Elegir el juego…** en un juego, o **¿No es el juego correcto?** en un informe, establece su nombre y, si quieres, qué juego es: **Buscar en Steam** y **Buscar en PCGamingWiki** (cada uno solo cuando lo presionas) listan las coincidencias para el nombre que escribiste, o pegas el enlace o número de Steam del juego. El nombre se usa para los informes y búsquedas de ese juego, el número de Steam para las notas de parche, y la página de PCGamingWiki para ese botón en un informe.
- **Soluciones rápidas en un informe.** **Verificar los archivos del juego** pide al lanzador del juego que compruebe sus archivos: Steam los comprueba por sí mismo, el Epic Games Launcher abre su propia verificación, GOG Galaxy abre la página del juego, y para Battle.net, la app de EA, Ubisoft Connect y la app de Xbox dice dónde está su reparación; **Limpiar caché de shaders…** limpia las cachés de shaders de los controladores de la tarjeta gráfica y la de Steam del juego después de mostrarte sus tamaños (se reconstruyen por sí mismos).
- **Cambios de controlador.** La pestaña Informes señala cuándo empezaron los problemas después de que el controlador de la tarjeta gráfica o el sistema se actualizaran.
- **Caídas de internet investigadas.** Después de una caída, la app lee el nombre, controlador y ajustes de la tarjeta de red y dice qué probar. Un botón **… para mí** cambia un ajuste de la tarjeta por ti (Windows pregunta primero), y **Deshacer** lo restaura. El **informe de caída** lista cada caída con su hora y duración, listo para enviar a tu proveedor.
- **Lo que cambiaste.** Anota lo que cambiaste tú mismo (por ejemplo "nuevo cable Cat 6"), junto a los cambios que la app hizo por ti, con las caídas por día antes y después de cada uno, para que puedas ver si ayudó.
- **Explicar con IA (opcional).** Un informe o un problema puede ser explicado por la IA que elijas en Ajustes → IA, siempre con tu propia clave: Claude, OpenRouter (modelos gratuitos marcados, tamaño de contexto de cada modelo mostrado, y la lista se puede ordenar por mayor contexto o menor precio), cualquier servicio compatible con OpenAI, o un modelo de IA local en tu PC. **Preguntar sobre esto** toma una pregunta sobre un problema en la pestaña PC. **Consultar** dice qué es un programa de las listas de procesador y memoria, y si su uso es normal. **Explicar cada informe por separado** explica un nuevo informe de bloqueo la primera vez que lo abres. Todo esto está desactivado hasta que lo configures.
- **La IA empieza apagada.** Ajustes → **IA/Internet** → quién responde. Mientras esté en Apagado no aparece ningún botón ✨ y nunca se envía nada a una IA.
- **Las listas largas se mantienen ordenadas.** Cada lista que puede hacerse larga tiene una caja de búsqueda, y cualquier cosa que se acumule puede descartarse, ocultarse o archivarse.
- **Enlace "Hecho con" (desactivado por defecto).** Una casilla **Añadir un enlace "Hecho con"** está junto a **Copiar el resumen** y **Copiar para Discord** en un informe. Cuando está marcada, el texto copiado termina con una línea en blanco y `Made with aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`. No se añade nada más y no se envía nada; la app recuerda tu elección en este PC.
- **Actualizaciones que eliges.** **Buscar actualizaciones** está arriba. La app nunca comprueba por sí misma a menos que actives **Ajustes → Buscar actualizaciones cuando la app se abre** (desactivado por defecto). Cuando hay una nueva versión, el botón se convierte en **Actualizar a v…**. **Ajustes → Actualizaciones** también tiene **Forzar actualización**, que instala la versión más nueva de nuevo incluso si es la que tienes (útil cuando una actualización se atascó). **Ajustes → Actualizaciones → Instalar de inmediato cuando presiono Buscar actualizaciones** (desactivado por defecto): activado, una comprobación que inicies va directamente a la pantalla **Aceptar y actualizar** para la versión que encontró; desactivado, solo muestra lo que encontró y espera por **Actualizar a v…**.
- **Tu apariencia.** Tema Oscuro, Claro o AMOLED, tamaño de texto, y minimizar o cerrar a la bandeja. El **movimiento** (Completo, Suave o Apagado) está apagado hasta que lo elijas.
- **Inicio de configuración.** La primera vez que lo abres (y una vez después de una actualización), una configuración breve pasa por cada ajuste, una pantalla a la vez, todo desactivado hasta que los actives. **Omitir la configuración inicial** deja todo desactivado; **Ajustes → Configuración inicial → Ejecutar la configuración inicial de nuevo** la ejecuta de nuevo.
- **Preguntar antes de salir** (desactivado por defecto): la X y **Cerrar** preguntan primero. La pregunta tiene una casilla **No preguntar de nuevo**: marcarla y presionar **Cerrar** vuelve a desactivar este ajuste.
- **Ajustes → Zona de peligro** (plegado hasta que lo abras): **Restablecer la app**, **Desinstalar**, y **Desinstalar y borrar sus ajustes**. Cada botón tiene que presionarse 3 veces, luego la app pregunta una vez más y muestra exactamente lo que se borrará. Los archivos que guardaste con ella se quedan.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français (traducido a mano), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Los otros 13 fueron traducidos con un modelo de IA
local y luego revisados: algunas líneas pueden permanecer en inglés o leerse un poco rígidas. Se aceptan correcciones (abrir una issue).

El inicio de la configuración pregunta primero (Igual que Windows, o un idioma). **Ajustes → Idioma** lo cambia en cualquier momento: un menú que se puede
plegar, con un cuadro de búsqueda (por el nombre propio del idioma, su nombre en inglés o su código). Todo el texto está en la propia aplicación
(`web/lang/`): nada se traduce en línea y nada se descarga. Los informes de bloqueo, las copias y las respuestas de IA siguen el
idioma; los registros del juego y los propios mensajes de Windows se mantienen como están.

## Descargar y ejecutar

Todo comienza **desactivado** en ambos sistemas: cada interruptor en **Ajustes** está desactivado la primera vez que lo abres, incluida la supervisión de tu PC, tu internet y tus juegos, las notificaciones, iniciar con Windows, mantener activo, las opciones de la bandeja, las opciones de IA y **Buscar actualizaciones al abrir la aplicación**. (Los pocos ajustes que son valores, como cuándo la memoria se considera casi llena, comienzan con un valor razonable pero no hacen nada hasta que actives la supervisión.) Abre **Ajustes** y activa lo que quieras.

**Windows 10 y 11 (64 bits)**

1. Consigue **aGoldenDiagnose.exe** de la [última versión](../../releases/latest).
2. Ejecútalo desde cualquier carpeta que quieras (Descargas, Escritorio, una unidad USB…). No hay nada que instalar, y puedes mover el
   .exe a otro lugar más tarde: sigue funcionando.

Dondequiera que esté el .exe, todo lo que la aplicación guarda va en una sola carpeta, `C:\Users\<you>\aGolden\aGoldenDiagnose`:
sus ajustes en `Settings` y sus informes en `Archivos` (a menos que elijas otra carpeta en Ajustes). No hay ningún programa
auxiliar: desde la versión 2.0, la aplicación le pide directamente a Windows (el `bin\agd-helper.exe` de una versión anterior se elimina la primera vez que se inicia
la versión 2.0 o posterior). (La aplicación en sí, como cualquier aplicación de un solo archivo construida con Electron, descomprime sus propios archivos de programa en
`%LOCALAPPDATA%\Temporal\aGoldenDiagnose` cada vez que se abre; no se guarda nada tuyo allí.)

Al actualizar desde una versión anterior, sus ajustes se mueven una vez desde `%APPDATA%\aGoldenDiagnose` a esa carpeta (la carpeta
antigua se elimina solo después de verificar la copia). Tus ajustes e informes se conservan. (Una copia de la edición de la carpeta antigua,
de la versión 1.78 a la 1.118, se actualiza sola al .exe único a través de `aGoldenDiagnose-windows.zip` en la página de versiones; ese zip
contiene el .exe y un archivo de marcador inofensivo llamado `agd-helper.exe` (unas pocas palabras de texto, no un programa), y el .exe único limpia la carpeta
antigua en la primera ejecución. Una copia que se actualizó con las versiones de la 1.119 a la 1.146 aún puede tener una carpeta `resources` junto al
.exe, que contiene `app.asar` y `elevate.exe`: nada los usa, elimina esa carpeta manualmente. Las nuevas descargas nunca
necesitan el zip.)

O instálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala y actualiza las aplicaciones aGolden en Windows (coloca aGoldenDiagnose.exe en `C:\Users\<you>\aGolden\aGoldenDiagnose`; tus ajustes e informes se conservan). Solo muestra lo que encontró cuando presionas **Buscar actualizaciones**, y no instala nada hasta que presionas **Actualizar**.

Windows puede mostrar "Windows ha protegido tu PC" la primera vez, porque el archivo no tiene una firma de pago. Elige **Más información → Ejecutar de todos modos**.

**Cómo se comunica con Windows (sin programa auxiliar).** Todo lo que aGoldenDiagnose necesita de Windows se solicita por la propia aplicación, desde su propio código, a través de las funciones propias de Windows (las mismas que usan el Administrador de tareas y el Visor de eventos), con la pequeña biblioteca de código abierto [koffi](https://koffi.dev) (licencia MIT) que permite a la aplicación llamarlas. No se escribe ni se ejecuta ningún otro programa en el disco para ello. Ese código es [`desktop/win-reader.js`](desktop/win-reader.js), un archivo que puedes leer; se ejecuta como una segunda copia del propio exe de la aplicación, iniciado por la aplicación.

- **Qué hace:** observa los juegos desde fuera, de la misma manera que lo hace el Administrador de tareas (si está en ejecución, cuánto procesador,
  memoria y tarjeta gráfica utiliza, si su ventana responde, cómo terminó), lee el registro de eventos de Windows sobre un error,
  encuentra y copia los archivos de registro y de error del juego en el informe, lee las temperaturas y el estado de la tarjeta de red para
  la pestaña del PC, lee lo que **Revisar mi PC** examina (unidades, memoria, Actualizaciones de Windows, Seguridad de Windows, el plan de energía,
  la configuración de la tarjeta de red y sus entradas en el registro de eventos, y para los juegos: si los runtime de Microsoft Visual C++ y los archivos antiguos de DirectX están instalados, la configuración de tiempo de espera del controlador de la tarjeta gráfica, la programación de GPU, la integridad de la memoria, el modo de juego y la grabación en segundo plano de la barra de juegos, leídos del registro, el código de detención en la parte superior de cada volcado de pantalla azul en C:\Windows\Minidump cuando Windows permite leerlo, y las fechas de instalación de programas, controladores y actualizaciones de Windows de los últimos 60 días, para mostrar qué cambió justo antes de que comenzaran los errores; Preguntar sobre esto (Claude) solo recibe la cantidad, nunca los nombres. El informe lista los programas y actualizaciones instalados en los últimos 60 días: revísalo antes de compartirlo.), y abre las propias herramientas de Windows (Administrador de dispositivos y similares) cuando presionas sus botones.
- **Qué puede hacer que haga algo:** solo aGoldenDiagnose. La aplicación lo inicia y se comunica con él a través de su propia tubería privada
  (su entrada estándar); ningún otro programa puede escribir en ella, y no abre ningún puerto de red, ninguna tubería con nombre y ningún
  archivo para recibir órdenes.
- **Qué nunca hace:** no inyecta nada en los juegos ni lee su memoria, no descarga nada y no envía nada a ningún lugar. Los únicos programas que inicia son el propio `nvidia-smi` de NVIDIA (para la temperatura de la tarjeta gráfica, si tienes una), las herramientas de Windows cuando presionas sus botones, Windows PowerShell para los casos enumerados a continuación, y
  aGoldenDiagnose de nuevo si **Mantener activo** está activado (y solo un archivo cuyos propios detalles indican que es aGoldenDiagnose).
- **Forzar cierre** (se ofrece cuando abres una segunda copia mientras ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, aparece una ventana emergente que lo indica y pregunta primero. Solo después de **Sí**, la aplicación inicia Windows PowerShell una vez, sin ventana, para solicitar a Windows permisos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.
- **Dónde se usa Windows PowerShell** (el propio de Windows, oculto, nunca en segundo plano con un temporizador): cuando presionas
  **Revisar mi PC**, abres la página de la tarjeta de red, o un informe verifica lo que necesitan los juegos (para leer los datos de administración de Windows:
  salud de las unidades, memoria, actualizaciones de Windows, Seguridad de Windows, la configuración de la tarjeta de red); en los dos pasos que solicitan
  permisos de administrador, solo después de que los presiones (Windows pregunta primero cada vez): **Comprobación profunda (como administrador)** y
  los botones **⚡ … para mí** de la tarjeta de red (y su **Deshacer**); y cuando activas o desactivas los volcados de error de Windows para un
  juego, lo cual escribe la propia configuración de Windows a través de `reg.exe` de Windows, como administrador (Windows pregunta primero), con solo un
  nombre de juego simple y una carpeta.

**Linux (64-bit)**

1. Consigue **aGoldenDiagnose.AppImage** de la [última versión](../../releases/latest).
2. Hazlo ejecutable y arráncalo: clic derecho → Propiedades → "Permitir ejecutar el archivo como programa", o en una terminal `chmod +x aGoldenDiagnose.AppImage` y luego `./aGoldenDiagnose.AppImage`. No hay nada que instalar.

Si no se inicia, es posible que a tu sistema le falte FUSE 2, que utilizan los AppImages (en Ubuntu 22.04 y versiones posteriores: `sudo apt install libfuse2`, o `libfuse2t64` en 24.04). Nunca solicita permisos de administrador por sí mismo.

## Revisar este juego (desde otro programa)

Cualquier programa puede pasarle un juego: `aGoldenDiagnose.exe --check "C:\Games\Made Up Game\game.exe"`. El juego se une a los juegos vigilados y se muestra en la pestaña Juegos. Cuando la aplicación ya está abierta, el juego se envía a la ventana abierta.

## Qué funciona solo como administrador

Todo funciona sin derechos de administrador. Como administrador (clic derecho → Ejecutar como administrador, o el interruptor **Ejecutar como administrador** de aGoldenHub en su tarjeta), aGoldenDiagnose realiza estas acciones sin que Windows lo pida cada vez (sin esto, el propio aviso de Windows lo solicita primero, cada vez):

- **Bloqueos** activados o desactivados para un juego.
- La **salud del disco** de la comprobación (desgaste, temperatura, errores).
- Las correcciones **⚡ … para mí** de la tarjeta de red (y su **Deshacer**).

## Qué toca en tu PC

**Windows**

| | |
|---|---|
| **Lecturas** | La lista de programas en ejecución (para detectar el inicio y cierre de un juego observado), los archivos de registro y volcados de memoria en las carpetas de los juegos que observas, el registro de eventos de Windows y las lecturas de hardware (procesador, memoria, tarjeta gráfica, unidades y sus sensores de temperatura, adaptadores de red, y el controlador y los ajustes de ahorro de energía del adaptador de red tras una caída de internet, todo en solo lectura). |
| **Escrituras** | Todo en una sola carpeta, `C:\Users\<you>\aGolden\aGoldenDiagnose`: sus informes y registros en `Files` (o `Documents\aGolden\aGoldenDiagnose\Files` o `Documents\aGoldenDiagnose`, si una versión anterior ya los guardaba allí: nada se mueve por sí solo), sus ajustes en `Settings` (movidos allí una vez desde `%APPDATA%\aGoldenDiagnose`), tu clave de Claude (si añades una) cifrada para tu cuenta de Windows (DPAPI) en `Settings\vault.json`, nunca en texto plano, y un informe que exportas como .zip, o un informe de interrupción que guardas como .txt, en `Exports` junto a los informes (o `Downloads\aGoldenDiagnose` mientras esa carpeta siga conteniendo archivos). Cuando pulsas **Update** o **Force update**, descarga la nueva versión y reemplaza su propio .exe con ella. Mientras **Vigilar mi PC** está activo, también conserva sus dos últimos minutos de lecturas (uso y temperaturas de procesador, tarjeta gráfica y memoria, y hasta 5 nombres de programas más activos) en `last-readings.json` en su carpeta de ajustes, para que un apagado repentino pueda explicarse tras el reinicio; al apagar **Vigilar mi PC** se elimina ese archivo. Nada más. |
| **Una nota de aGoldenHub** | Solo si usas [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) y haces clic en esta aplicación allí mientras ya está abierta, y Windows no permite que el Hub eleve la ventana por sí mismo (la aplicación está en la bandeja): el Hub escribe `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt`, que contiene una marca de tiempo y nada más. La aplicación busca ese archivo unas dos veces por segundo, lo elimina y lleva su ventana al frente. Si la aplicación no lo ha tomado tras unos segundos, el Hub lo elimina por sí mismo; la aplicación también elimina uno residual al iniciar. No se lee nada de la nota y nada se envía a internet. `quit.txt` funciona de la misma manera: aGoldenHub lo deja antes de actualizar o cerrar la aplicación, y una segunda copia de esta aplicación lo deja cuando eliges **Force close it and open this one**; la copia abierta lo elimina y se cierra de la forma normal. |
| **Cambios en Windows** | Ninguno, a menos que pulses **Turn on** en uno de los **Fixes you can undo** (abajo), o actives **Iniciar con Windows** o **Mantener activo**, que añaden la aplicación a los programas que se inician al iniciar sesión (la forma normal de Windows, sin tarea programada ni servicio). Al desactivarlos se elimina de nuevo. Con **Mantener activo** activado, la aplicación y su pequeño asistente también se reinician mutuamente si uno de ellos se termina. El botón **Volcados de memoria…** en un juego, si lo usas, pide a Windows (una vez, con un aviso de administrador) que conserve un pequeño volcado de memoria para ese juego; al pulsarlo de nuevo se desactiva. Los botones **… for me** bajo una caída de internet, si pulsas uno (dos veces) y aceptas el aviso de administrador de Windows, cambian ese único ajuste de tu tarjeta de red a una de las opciones que la propia tarjeta lista; **Deshacer** bajo **What you changed** lo restaura. Los **Atajos de Windows** en la pestaña PC solo abren las propias herramientas de Windows (como Administrador de dispositivos); no cambian nada por sí mismos. |
| **Permisos de administrador** | No necesarios. Solo los botones opcionales **Comprobación profunda (como administrador)** y **Volcados de memoria…**, y quitar o devolver reglas de firewall sobrantes, los piden, una vez cada vez, y solo cuando los pulsas. |
| **Archivos del juego** | Nunca se modifican, excepto los archivos de configuración de un juego que elijas guardar en la pestaña **Game settings** (línea siguiente). De lo contrario, solo lee registros y volcados de memoria. No toca la memoria de un juego ni su anti-cheat. **Verificar los archivos del juego** solo pide al lanzador del juego que los compruebe (el lanzador realiza la comprobación). De qué lanzador es un juego se lee de los archivos que los lanzadores conservan por sí mismos (los manifiestos de instalación de Epic en `C:\ProgramData\Epic`, el `goggame-<id>.info`, `.build.info`, `__Installer`, `uplay_install.state` de un juego de GOG, las carpetas XboxGames / WindowsApps). |
| **Game settings** | **Lecturas** solo cuando abres la pestaña Game settings o pulsas **Volver a revisar** (la lista se reutiliza durante un minuto; nada se ejecuta en segundo plano): pequeños archivos de configuración (ini, cfg, json, xml y similares) en Documents\My Games, Documents, AppData\Local, AppData\LocalLow, AppData\Itinerante, Juegos guardados, la propia carpeta de cada juego observado y la carpeta `userdata` de Steam, y el registro bajo `HKEY_CURRENT_USER\Software`. **Escrituras** solo cuando pulsas **Save changes** o **Put back**, y solo el archivo o clave de registro que estás viendo: un archivo de configuración se escribe después de conservar una copia de cómo estaba; para un juego que conserva sus ajustes en `HKEY_CURRENT_USER\Software\<company>\<game>`, los valores que cambiaste se establecen con el propio `reg.exe` de Windows, después de `reg export` de toda la clave. Las **Copias de seguridad** van a `C:\Users\<you>\aGolden\aGoldenDiagnose\Files\Game settings\Backups`, una carpeta por archivo, conservando las 10 más recientes (Ajustes → Copias de seguridad conservadas por archivo); **Put back** restaura una (una copia de seguridad del registro se importa con `reg.exe`). Apagado al principio: **Make a file read-only after saving it** (establece la marca de solo lectura del archivo) y **Wait while the game is running** (un cambio realizado mientras se ejecuta se escribe cuando se cierra). Nada se envía a ningún lugar, excepto la búsqueda opcional en PCGamingWiki (abajo). |
| **Fixes you can undo** | Solo cuando pulsas **Turn on** en un informe, y solo en tus propios ajustes de Windows (HKCU, sin administrador): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (una palabra en la línea del .exe de ese juego: optimizaciones de pantalla completa desactivadas, ejecutar como administrador, escalado de alta DPI por el juego, modo de compatibilidad de Windows 8 o 7), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (un ajuste en la línea del .exe de ese juego: la tarjeta gráfica de alto rendimiento, Auto HDR desactivado, optimizaciones para juegos en ventana desactivadas; y en su línea `DirectXUserGlobalSettings`, tasa de refresco variable desactivada para todos los juegos), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (grabación en segundo plano de Game Bar), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (capturas de Game Bar), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 y `AutoGameModeEnabled` = 0 (el botón Xbox, Game Mode), y el plan de energía en uso (la aplicación ejecuta el propio `powercfg.exe` de Windows para leerlo, para establecer Alto rendimiento, y al Deshacer para establecer el que estaba en uso antes; sin administrador). La línea de un juego puede contener varios de estos; activar uno o deshacerlo cambia solo su propia palabra o ajuste. **Run as administrator** otorga a ese juego acceso completo a tu PC; Windows lo pide cada vez que se inicia, y algunos juegos o anti-cheats se niegan a ejecutarse así. Lo que había antes se conserva en `fixes.json` en su carpeta de ajustes, con la ruta del .exe de cada juego que modificó (una ruta puede contener tu nombre de usuario de Windows); permanece en tu PC y nunca está en un informe o exportación. **Deshacer** lo restaura exactamente. Restablecer o Desinstalar (Zona de peligro) los restaura todos primero. |
| **Caché de shaders** | Solo cuando pulsas **Limpiar caché de shaders…** en un informe y confirmas: vacía las cachés de shaders de los controladores gráficos en `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) y `C:\ProgramData\NVIDIA Corporation\NV_Cache`, y la caché de shaders de Steam del juego. |
| **Reglas de firewall** | Solo las que marcas en **Reglas de firewall sobrantes** (pestaña PC), después de que pregunten la app y luego Windows (permisos de administrador, para ese paso). Antes se guardan, y **Restaurar** las vuelve a escribir. |

**Linux**

| | |
|---|---|
| **Lee** | Lo que Linux publica sobre los programas en ejecución en `/proc` (el mismo lugar donde lee `top`), los registros y archivos de error de los juegos que observas (para juegos ejecutados a través de Proton o Wine, dentro del prefijo propio de ese juego), el registro del sistema a través de `journalctl` (errores, el controlador de la tarjeta gráfica, falta de memoria, errores de hardware y de unidades) y las lecturas de hardware de `/sys`, `df` y, en tarjetas NVIDIA, `nvidia-smi`. |
| **Escribe** | Todo en una sola carpeta, `~/aGolden/aGoldenDiagnose`: sus informes y registros en `Archivos` (o `~/Documentos/aGoldenDiagnose`, si una versión anterior ya los guardaba allí), sus ajustes en `Ajustes` (movidos allí una vez desde `~/.config/aGoldenDiagnose`) y un informe que exportas como .zip, o un informe de interrupción que guardas como .txt, en `Exports` junto a los informes (o `~/Downloads/aGoldenDiagnose` mientras esa carpeta aún contenga archivos). Cuando pulsas **Actualizar** o **Forzar actualización**, descarga el nuevo AppImage y lo coloca en lugar del anterior. Si usas la opción de lanzamiento de Steam (abajo): el script `~/aGolden/aGoldenDiagnose/agd-run.sh` y algunos archivos pequeños por juego ejecutado en `~/aGolden/aGoldenDiagnose/runs`, eliminados una vez creado el informe (o después de 7 días). Mientras **Vigilar mi PC** está activado, también conserva sus últimas dos minutos de lecturas (uso y temperaturas del procesador, la tarjeta gráfica y la memoria, y hasta 5 nombres de programas más activos) en `last-readings.json` en su carpeta de ajustes; desactivar **Vigilar mi PC** elimina ese archivo. Nada más. |
| **Cambios en el sistema** | Ninguno, a menos que actives **Iniciar al iniciar sesión** o **Mantener activo**, que colocan un pequeño archivo, `~/.config/autostart/aGoldenDiagnose.desktop`, en tu propia carpeta de inicio automático, o **Mostrar en el menú de aplicaciones**, que coloca uno en `~/.local/share/applications`. Desactivarlos los elimina. Con **Mantener activo** activado, su asistente vuelve a iniciar la aplicación si esta se cierra. |
| **Permisos de administrador** | Nunca necesarios. Solo el botón opcional **Comprobación profunda (pide tu contraseña)**, cuando lo pulsas, ejecuta `smartctl` a través del prompt de contraseña de tu sistema (`pkexec`) para leer la salud propia de cada unidad. Solo lee. |
| **Archivos del juego** | Nunca modificados. No se adjunta a los juegos (sin ptrace), no lee su memoria y no toca su anti-cheat. **Verificar los archivos del juego** solo pide a Steam que los compruebe. |
| **Caché de shaders** | Solo cuando pulsas **Limpiar caché de shaders…** en un informe y confirmas: vacía `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` y la caché de shaders de Steam del juego. |

Linux no permite que un programa externo vea cómo terminó un juego, ni si su ventana dejó de responder. Por sí solo, la aplicación reconoce un bloqueo a partir de lo que deja atrás: un volcado de núcleo (core dump) registrado por systemd, un informe de bloqueo en `/var/crash` (Ubuntu, Mint), una línea en el registro del sistema, los propios archivos de bloqueo y registro del juego. El botón exclusivo de Windows **Volcados de memoria…** no se muestra.

### La opción de lanzamiento de Steam (Linux, opcional)

Para tener el panorama completo, inicia un juego a través de un pequeño script: **Ajustes → Linux → Copiar la opción de lanzamiento**, y luego en Steam pégala en las **Properties → General → Launch options** del juego. Se ve así: `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`.

¿Usaste la opción de lanzamiento antes de esta versión? Estaba en `~/.local/share/aGoldenDiagnose`; la aplicación la movió y dejó un archivo de dos líneas en el lugar antiguo que transfiere al nuevo script, para que tus juegos sigan iniciándose. Pega la nueva opción de lanzamiento una vez (Ajustes la muestra) y luego ese archivo antiguo puede eliminarse.

- El informe entonces tiene el **código de salida real** del juego (o la señal que lo terminó, como un error de segmentación) y **todo lo que el juego imprimió** mientras se ejecutaba, lo cual a menudo indica qué salió mal.
- Los juegos iniciados de esta manera se observan incluso cuando **Observar juegos desde mis lanzadores por sí mismos** está desactivado.
- Si aGoldenDiagnose se cerró mientras el juego se ejecutaba, el informe se genera la próxima vez que se abre.
- Opcional: **El propio registro de Proton** (desactivado hasta que lo actives) le pide a Proton que escriba su registro detallado para esas ejecuciones y lo añade al informe. Puede ralentizar un juego y crecer en tamaño.
- El script es un archivo de texto plano que puedes leer: inicia el juego exactamente como Steam lo pidió, anota cuándo comenzó y terminó y su código de salida, y guarda lo que el juego imprimió. No inicia nada más y no envía nada a ningún lugar. Para dejar de usarlo, elimina la opción de lanzamiento en Steam.

## Lo que envía por internet

Por sí solo: nada. No hay cuenta, no hay seguimiento y no hay "phone home". No se carga nada de internet al abrirlo: el corrector ortográfico de Windows está desactivado, por lo que no se descarga ningún diccionario de ortografía.

**Las versiones anteriores se conectaban a internet por sí solas.** Las versiones 1.73 y anteriores comprobaban esta página en busca de una nueva versión por sí solas, aproximadamente un segundo después de abrirse (y de nuevo después de volver a la aplicación tras 30 minutos), y en Windows descargaban un diccionario de ortografía de Google al abrirse. No se instaló nada, y no se envió nada sobre ti o tu PC más allá de lo que cualquier solicitud web muestra (tu dirección IP, y a GitHub el nombre de la aplicación), pero ocurrió sin que tú lo pidieras. La versión 1.75 corrige ambos problemas, y esas descargas antiguas fueron eliminadas de la página Releases (su código permanece en el historial de este repositorio).

Solo se conecta a internet para estos, y solo cuando se utiliza la función correspondiente:

- **Buscar actualizaciones** (solo cuando lo presionas, o cada vez que la app se abre si activas **Buscar actualizaciones cuando la app se abre**, desactivado por defecto) consulta la página Releases de este repositorio para la versión más reciente. **Actualizar** primero muestra las notas, la fecha, el tamaño y el SHA-256 de esa versión, y la descarga de allí solo si presionas **Aceptar y actualizar** (GitHub ve tu dirección IP, como en cualquier descarga). **Forzar actualización** (Ajustes → Actualizaciones, después de presionarlo una segunda vez) hace lo mismo con la versión más reciente incluso si ya la tienes. Nunca se actualiza por sí solo, y **Ajustes → Avisarme cuando haya una actualización disponible** desactiva la notificación cuando hay una nueva versión.
- **Vigilar mi internet** (desactivado por defecto) envía pings a tu router, `1.1.1.1` y `8.8.8.8` y busca `example.com`, para decir si tu conexión funciona.
- **Los botones de búsqueda** en un informe abren una búsqueda web en tu navegador (Brave Search), incluida la fila **Parches de la comunidad y mods de corrección**, que busca en Nexus Mods, GitHub, ModDB y el Steam Workshop para ese juego. La app en sí no le pide nada a esos sitios y no descarga ningún mod.
- **Problemas conocidos y parches** (en un informe, cada uno solo cuando presionas su botón) consulta un sitio sobre ese único juego, por su número de Steam, o por su nombre cuando no es un juego de Steam. No se envía nada sobre ti o tu PC. **PCGamingWiki**: `www.pcgamingwiki.com` (su página para el juego y la lista de las secciones de esa página). **Steam: notas del parche**: `api.steampowered.com` (la lista de noticias del juego). **Linux: ProtonDB y anti-cheat** (Solo Linux): `www.protondb.com` (la calificación del juego) y `raw.githubusercontent.com` (la lista Are We Anti-Cheat Yet, el archivo completo). Solo se muestran títulos y enlaces; las páginas se abren en tu navegador.
- **Buscar en Steam** (en **Elegir el juego…** / **¿No es el juego correcto?**, solo cuando lo presionas) envía el nombre del juego que escribiste a `store.steampowered.com` y lista las coincidencias, para que puedas decir qué juego es realmente un programa. **Buscar en PCGamingWiki**, junto a él, envía ese nombre a `www.pcgamingwiki.com` y lista sus páginas (un original y su remaster son páginas separadas). No se envía nada más.
- **Portadas de juegos de las tiendas** (Ajustes, desactivado por defecto) muestra la propia imagen de cada juego en su portada en la pestaña Juegos. Los juegos de Steam usan primero la imagen que Steam ya guarda en tu PC: la app la lee de tu carpeta de Steam (`appcache\librarycache`), solo mientras el ajuste está activado, y no se carga nada para ello; de lo contrario, la app consulta `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (juegos de Epic), `api.gog.com` (juegos de GOG) o `store.steampowered.com` (cualquier otro juego, solo cuando un juego de Steam tiene el mismo nombre, dejando de lado espacios, guiones y marcas ™, para que "Forza Horizon5" encuentre "Forza Horizon 5" pero nunca uno de sus packs de contenido adicional; si el nombre no coincide, **Renombrar** el juego y se buscará de nuevo; un programa con un nombre corto, como `PWAAT.exe`, también se busca por el nombre de su propia carpeta, "Phoenix Wright Ace Attorney Trilogy", pero un programa auxiliar en la carpeta de un juego nunca toma la portada de ese juego). Una imagen que sea de otro juego: clic derecho en la portada → **Portada incorrecta**, y se muestran las letras en su lugar (**Buscar su portada de nuevo** lo deshace). Solo se envía el número de tienda o el nombre del juego, nada sobre ti o tu PC. Una imagen que elijas tú mismo (clic derecho en una portada → **Imagen de portada…**) se queda en tu PC y nunca se envía. **Buscar una portada por nombre…** en el mismo menú funciona con el interruptor activado o desactivado: escribes un nombre y presionas Buscar (el nombre va a `store.steampowered.com`, nada más), eliges el juego en la lista (sus pequeñas imágenes se cargan desde `steamstatic.com`) y su portada se descarga una vez desde `steamstatic.com` y se guarda en tu PC como la imagen propia de ese juego. Solo cambia la portada, no el juego para el que la app la toma.
- **Ajustes del juego: Buscar dónde guarda un juego sus ajustes en PCGamingWiki** (Ajustes, desactivado por defecto): cuando está activado y presionas la búsqueda, solo el nombre del juego va a `pcgamingwiki.com`; la respuesta es la lista de lugares que la wiki nombra, mostrados como "estarían aquí" cuando no están en este PC.
- **Buscar nuevas correcciones** (en un informe, solo cuando lo presionas) descarga un archivo, `fixes.json`, de este repositorio a través de `raw.githubusercontent.com`. No se envía nada. El archivo contiene textos, enlaces y los nombres de correcciones que la app ya tiene; no puede añadir un cambio a tu PC que la app no ofrezca ya.
- **Explicar con IA** (opcional; empieza apagado; nada se envía hasta que elijas una IA y presiones **✨ Explicar**) envía el texto de ese único informe solo a la IA elegida en **Ajustes → IA**, con tu propia clave:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. Su lista de modelos se lee desde `openrouter.ai/api/v1/models` cuando abres esa opción (no se envía nada sobre ti con ella). **Los modelos gratuitos son ejecutados por proveedores que pueden guardar lo que envías o entrenar con ello**; la app lo indica junto a la opción, y los **Ajustes → Privacidad** de tu cuenta de OpenRouter pueden desactivar esos proveedores.
  - **Otro servicio:** solo la dirección que escribas (debe comenzar con `https://`, o `http://` para un servicio en tu propio PC); la app le añade `/chat/completions`. No se envía nada a ningún lado hasta que escribas uno.
  - **En este PC (Ollama):** solo `127.0.0.1`: nada sale del PC.
  - Tu clave se guarda cifrada en tu PC (para tu cuenta de Windows) y va solo a la dirección de la IA a la que pertenece. **Probar** envía una palabra ("Responde con la única palabra OK").
- **Explicar cada informe por separado** (opcional, desactivado por defecto) hace lo mismo que presionar **Explicar**, por sí solo, la primera vez que se abre un informe de error: el texto de ese informe va a la IA que configuraste (la IA elegida en Ajustes → IA). Los informes de juegos que cerraron normalmente se dejan solos.
- **Preguntar sobre esto** (en la pestaña PC, solo cuando presionas **✨ Preguntar**) envía tu pregunta, con lo que la app encontró y sugirió para ese único problema (para una caída de internet: el nombre, el controlador y los ajustes de la tarjeta de red), a la misma IA (la elegida en Ajustes → IA, en su dirección anterior). Una respuesta larga puede tomar hasta 3 solicitudes para una pregunta (cuando una respuesta alcanza el límite de longitud, la app le pide que continúe, como máximo dos veces); cada solicitud cuenta en tu propia clave. **✨ Pregúntale a la IA sobre esto** (en la pestaña Juegos, para un juego con informes de problemas, solo cuando presionas **Preguntar** en su ventana) envía el nombre de ese juego, sus últimos 6 informes de problemas (lo que la app encontró en cada uno: su título y por qué, los hallazgos, los hechos, el módulo donde se detuvo, las líneas del registro que importan y los eventos de error de Windows), las correcciones de Windows para él que están activas (con los conteos de informes de problemas antes y desde que la app activó cada una) y cuántas veces cerró normalmente desde entonces, a la misma IA. Los nombres de usuario y de PC se eliminan primero. La última respuesta se guarda en tu PC para ese juego. Hasta 3 solicitudes, como arriba. **Reportarlo** solo abre el formulario de problemas de esta página en tu navegador; no se publica nada hasta que lo publiques tú.
- **✨ Consultar** (en la pestaña PC, sobre un programa de las listas, solo cuando lo pulsas) envía su nombre, lo que dice su archivo (qué es, su fabricante, versión, carpeta, quién lo firmó y cuántas copias hay), cuánto usa y lo ocupado que está el PC a la misma IA. **✨ Consultar todos** envía los nombres de las dos listas con el fabricante, el firmante y la carpeta de cada uno. Los nombres de usuario y de PC se quitan antes. **Buscar en la web** abre Google en tu navegador con el nombre del programa.
- **Buscar correcciones en la web** (en un informe, solo cuando lo presionas; requiere Claude, o OpenRouter con **Dejar que "Buscar correcciones" busque en la web a través de OpenRouter** activado, también desactivado por defecto) envía ese único informe a tu propia IA, que busca correcciones en la web: el juego, el error, lo que muestra la página del informe (los números, cosas a probar, correcciones que activaste y cómo funcionaron, qué más estaba ejecutándose) y, de cada registro que la app recopiló, cada línea de error y las últimas 50 líneas (como máximo unos 14,000 caracteres de registros). Tu nombre de usuario de Windows y el nombre de tu PC se reemplazan con `*` antes de que se envíe algo. Solo va a `api.anthropic.com` (Claude) o `openrouter.ai` (OpenRouter).
- **Temperaturas de LibreHardwareMonitor** (solo si lo ejecutas): la app lee las temperaturas del procesador, de la memoria RAM y de la placa base desde el propio servidor web de LibreHardwareMonitor en tu PC (`127.0.0.1:8085`), porque Windows no puede darlas sin un controlador. Nada sale del PC, y no se pide nada mientras no esté ejecutándose (lo vuelve a mirar cada 2 minutos).
- **Lecturas de MSI Afterburner** (solo con el interruptor **Uso lecturas de una herramienta de monitoreo que ya está ejecutándose** activado; está desactivado por defecto, y solo si ejecutas MSI Afterburner): la app lee el bloque de lecturas que MSI Afterburner comparte en tu PC (su memoria compartida, solo lectura) y lo usa solo para una lectura que no pudo obtener por sí misma: la carga, la temperatura, la memoria de video y la potencia de la tarjeta gráfica (así es como las tarjetas AMD e Intel las obtienen), y la carga y la temperatura del procesador. Sus otras lecturas (velocidades de ventilador, voltajes, relojes, tasa de fotogramas…) se listan bajo la ficha a la que pertenecen, con los propios nombres de la herramienta. Nada sale del PC, nada se inicia o instala, y los ajustes de MSI Afterburner no se tocan. Idea: B.K.
- **Temperaturas en Celsius, Fahrenheit o Kelvin**: Ajustes → PC e internet → **Mostrar temperaturas en** (Celsius por defecto; el gráfico de temperatura de un informe se queda en °C).
- **De dónde viene una lectura** se escribe junto a ella: haz clic en la ficha de Procesador, Memoria RAM o Tarjeta gráfica en la pestaña PC, y cada valor termina con su fuente (Windows, la propia herramienta del controlador de la tarjeta gráfica, LibreHardwareMonitor o MSI Afterburner). Una lista de **Fuentes** debajo de ellas muestra cada fuente que tiene un valor ahora mismo; con dos o más, haces clic en la que la ficha debería mostrar (guardado en los ajustes de la app; **Predeterminado** lo deshace).

## Compruébalo tú mismo

Nada aquí está oculto ni ofuscado: los archivos en las descargas son estos archivos, tal cual son. Puedes abrir el .exe con 7-Zip, o ejecutar el AppImage con `--appimage-extract`, y comparar.

- **El código** está en `desktop/` (la propia aplicación), `web/` (las pantallas), `desktop/win-reader.js` (la parte que le pide a Windows la lista de procesos, el registro de eventos y el hardware; ver "Cómo se comunica con Windows" arriba) y `desktop/linux-helper.js` (lo mismo para Linux).
- **Verifica el SHA-256 de una descarga.** Las notas de la versión enumeran el SHA-256 de cada archivo (GitHub también lo muestra, junto a cada archivo en la página de la versión). En Windows, en PowerShell:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

  En Linux: `sha256sum aGoldenDiagnose.AppImage`. Ambos deben ser iguales.
- **Las descargas se crean aquí, de forma abierta.** Cada versión se genera con las propias máquinas de GitHub a partir del código de este repositorio: consulta la pestaña **Actions**. Las notas de la versión indican el SHA-256 de cada archivo y un enlace a la ejecución que lo generó. Cada versión se crea primero como **borrador**: sus archivos se analizan y prueban, y solo entonces se publica manualmente. La función Buscar actualizaciones de la aplicación solo ve versiones publicadas.
- **Cada descarga incluye una atestación firmada.** GitHub firma un registro que indica exactamente qué ejecución de compilación, desde qué commit de este repositorio, generó cada archivo. Con la [herramienta de línea de comandos de GitHub](https://cli.github.com) puedes verificar una descarga tú mismo:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

  (o `aGoldenDiagnose.AppImage`). Si el archivo fue modificado de alguna manera después de ser compilado aquí, la verificación falla.
- **Escaneos de virus:** cuando las notas de la versión incluyen enlaces de VirusTotal, `aGoldenDiagnose.exe`, el AppImage y `aGoldenDiagnose-windows.zip` se enviaron allí inmediatamente después de ser compilados, y los enlaces muestran lo que aproximadamente 70 motores antivirus opinan sobre ellos.
- **Sin servidor de registros, sin carga oculta.** El registro propio de la aplicación permanece en tu PC. Los únicos lugares a los que se conecta están enumerados arriba, bajo "Lo que envía por internet".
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

## Eliminarlo

**Windows:** la forma más sencilla es **Ajustes → Zona de peligro → Desinstalar**: restaura los **Arreglos que puedes deshacer**, elimina la app de iniciar con Windows y del menú Inicio, borra sus ajustes en `C:\Users\<you>\aGolden\aGoldenDiagnose` y luego te indica dónde está `aGoldenDiagnose.exe` para que puedas eliminarlo. Tus informes (su carpeta `Archivos`) se conservan a menos que marques **También eliminar mis archivos guardados** en la ventana emergente; una carpeta que hayas elegido tú mismo para los informes siempre se conserva. Manualmente: primero desactiva los arreglos (**Deshacer** en un informe, o elimina los valores enumerados bajo **Arreglos que puedes deshacer** arriba), desactiva **Iniciar con Windows** y **Mantener activo** si están activados, ciérralo (clic derecho en su icono junto al reloj → Cerrar) y luego elimina `aGoldenDiagnose.exe` y `C:\Users\<you>\aGolden\aGoldenDiagnose` (o desinstálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)).

**Linux:** **Ajustes → Zona de peligro → Desinstalar** elimina sus ajustes en `~/aGolden/aGoldenDiagnose` y sus entradas de inicio automático y menú, e indica dónde está el AppImage; tus informes se conservan a menos que marques la casilla. Manualmente: desactiva **Iniciar al iniciar sesión**, **Mantener activo** y **Mostrar en el menú de aplicaciones** si los habías activado, elimina la opción de lanzamiento de tus juegos en Steam si la usaste, ciérralo desde su icono en la bandeja, elimina el AppImage y `~/aGolden/aGoldenDiagnose` (y `~/.local/share/aGoldenDiagnose/agd-run.sh`, si aún está presente de una versión anterior).

## Notas

- **Sin sincronización en esta copia.** Esta copia no tiene sincronización ni forma de iniciar sesión en un servidor de sincronización. Las versiones hasta la 1.118 mostraban un interruptor de Claude en Ajustes por error (pertenece a la copia del propietario); nunca hacía nada aquí (no se enviaba nada) y esta página describía incorrectamente la sincronización hasta el 1 de diciembre de 2026.
- Windows 10 y 11, de 64 bits. Linux, de 64 bits, con systemd (la mayoría de las distribuciones) para las lecturas del registro del sistema.
- Las lecturas de temperatura y consumo de la tarjeta gráfica requieren una tarjeta NVIDIA en Windows, o MSI Afterburner en ejecución con el interruptor para ello activado (cualquier tarjeta); en Linux también funcionan con tarjetas AMD. El resto funciona con cualquier tarjeta.
- Ocultar tus nombres al exportar reemplaza tu nombre de usuario, el nombre de tu carpeta de inicio y el nombre de tu PC dondequiera que aparezcan (los nombres de menos de 3 letras se dejan tal cual, ya que coincidirían con palabras comunes). Otras cosas que un juego escribe en sus propios registros, como un nombre de jugador dentro del juego, se mantienen como están: revisa el .zip antes de enviarlo si eso te importa.
- El icono de la bandeja en Linux necesita un escritorio que muestre iconos de bandeja (KDE, Cinnamon y Xfce lo hacen; GNOME necesita la extensión AppIndicator).
- **Steam Deck:** úsalo en Modo Escritorio. En Modo Juego no hay bandeja ni ventana a la que cambiar; la opción de lanzamiento de Steam sigue registrando cada ejecución, y el informe se genera la próxima vez que abras la app en Modo Escritorio.
- **Steam instalado como Flatpak:** Steam no puede ver el script de la opción de lanzamiento hasta que lo permitas una vez: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Uso de gráficos por juego: tarjetas NVIDIA a través de `nvidia-smi`; tarjetas AMD e Intel a través de los contadores por programa del propio kernel (no se necesita herramienta adicional).
- Este es un proyecto de ocio, proporcionado tal cual, sin garantía. No está afiliado a ningún juego, lanzador o fabricante de hardware.
- ¿Encontraste un problema? Abre un issue en este repositorio (el formulario te recuerda mantener los detalles personales fuera de él). ¿Encontraste un problema de seguridad? Por favor, repórtalo de forma privada, como explica [SECURITY.md](.github/SECURITY.md). En la app: **Ajustes → Proponer una idea o informar de un error** (abre esta página; la app no envía nada).

## Qué ha cambiado

Cada versión y todo lo que cambió en ella está en el [registro de cambios](CHANGELOG.md). Cada lanzamiento también enumera los archivos que cambiaron y enlaza a las diferencias exactas.

## Licencia

MIT: ver [LICENSE](LICENSE).
