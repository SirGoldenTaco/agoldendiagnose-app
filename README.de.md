<!-- source-sha256: 329a7a6293a54911df3832c466789d248a5f97aed1aa75861a806547ba9350eb -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

# aGoldenDiagnose

Eine App für Windows und Linux, die deine Spiele, deinen PC und deine Internetverbindung überwacht und alles über einen Absturz oder einen Einbruch in einem Bericht zusammenfasst, den du lesen kannst.

Sie ist kostenlos und Open Source: Der Code in diesem Repository ist genau das, aus dem die Downloads erstellt werden, sodass jeder überprüfen kann, was es tut, bevor er es ausführt.

> [!WARNING]
> **Bei falscher Anwendung kann dies das Verhalten von Windows oder deiner Internetverbindung ändern.** Der Großteil liest lediglich Daten aus,
> aber die Schaltflächen **⚡ … für mich** ändern Windows-Einstellungen (die Einstellungen der Netzwerkkarte) und Crashdumps können für ein Spiel aktiviert werden. Jede Netzwerkreparatur hat eine Funktion **Rückgängig**. Verwende jeweils nur eine Reparatur und drücke **Rückgängig**, wenn sich etwas verschlechtert.
> Der Tab **Spieleinstellungen** schreibt die Einstellungsdatei eines Spiels (oder seinen Registrierungsschlüssel) nur, wenn du **Änderungen speichern** drückst,
> nachdem eine Kopie behalten wurde, wie sie war: **Zurücklegen** stellt sie wieder her.

## Besonderer Dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

| Deine Spiele | Ein Absturzbericht |
|---|---|
| [![Der Spiele-Tab](screenshots/games.png)](screenshots/games.png) | [![Ein Absturzbericht: Was passiert ist, was du versuchen kannst, Behebungen, die du rückgängig machen kannst, der Beweis](screenshots/report.png)](screenshots/report.png) |
| **Alle Berichte: Absturzverlauf, Muster, die Liste** | **PC und Internet (mit "PC überwachen" und "Internet überwachen" aktiviert)** |
| [![Alle Berichte](screenshots/reports-all.png)](screenshots/reports-all.png) | [![Der PC-Tab](screenshots/pc.png)](screenshots/pc.png) |
| **Einstellungen (alles beginnt hier)** | **Auf Updates prüfen** |
| [![Der Einstellungs-Tab](screenshots/settings.png)](screenshots/settings.png) | [![Der Update-Bildschirm](screenshots/update.png)](screenshots/update.png) |
| **Spieleinstellungen: wo jedes Spiel seine Einstellungen speichert, und die Einstellungen selbst** | **Berichte: ein Absturz, und die Spieleliste nach den meisten Abstürzen sortiert** |
| [![Der Tab Spieleinstellungen](screenshots/game-settings.png)](screenshots/game-settings.png) | [![Ein Bericht mit sortierter Spieleliste](screenshots/reports-sort.png)](screenshots/reports-sort.png) |

| Spiel auswählen: Steam durchsuchen | Spiel auswählen: PCGamingWiki durchsuchen |
|---|---|
| [![Welches Spiel ist das? nach Steam-Suche](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Welches Spiel ist das? nach PCGamingWiki-Suche](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

Die Spiele und PCs in diesen Bildern sind für das Beispiel erfunden.

## Was es tut

Vier Tabs: **Spiele**, **Berichte**, **Spieleinstellungen** und **PC**, mit **Einstellungen** neben **Nach Updates suchen** oben.

- **Spielabstürze.** Sie wählen die Spiele aus, die überwacht werden sollen. Wenn eines davon sich selbst schließt, einfriert oder mit einem Fehler beendet wird, sammelt die App die Protokolldateien und Absturzdumps dieses Spiels sowie die Systemaufzeichnungen des Moments in einem Bericht, wobei die wahrscheinliche Ursache oben steht. Berichte können als .zip exportiert werden, um sie an jemanden zur Hilfe zu senden.
- **PC- und Internetüberwachung.** Prozessor, Speicher, Grafikkarte, Laufwerke und Verbindung, live angezeigt. Wenn etwas schiefgeht (Speicher fast voll, Grafikkarte zu heiß, Verbindung bricht ab), wird dies mit der Uhrzeit aufgezeichnet.
- **Gesundheitscheck.** Ein Blick auf die üblichen Problemursachen: Fehler im Systemprotokoll, freier Speicherplatz, Treiber, Speicher.
- **Spieleinstellungen** (Windows, eigener Tab). Eine Karte jedes Ortes auf dem PC, an dem Spiele ihre Einstellungen speichern (Documents\My Games, Documents, AppData, Saved Games, die Registrierung unter `HKEY_CURRENT_USER\Software`, der eigene Ordner jedes überwachten Spiels, die Cloud-Kopien in Steams `userdata`), mit dem, was an jedem gefunden wurde. Wähle ein Spiel, um seine Einstellungsdateien als verständliche Einstellungen mit einfachen Namen (Anzeige, Grafik, Ton, Steuerung) zu sehen, mit Auswahlen für den Fenstermodus und Schiebereglern für die Qualität, oder als die Datei selbst. Nichts wird geschrieben, bevor du **Änderungen speichern** drückst, und zuerst wird eine Kopie der Datei behalten, wie sie war (**Sicherungen**, **Zurücklegen**). Ein Spiel, das nicht installiert ist, zeigt, wo seine Einstellungen wären. Siehe **Was es auf deinem PC berührt** für genau das, was es liest und schreibt.
- **Berichte, Spieleliste nach deiner Wahl sortiert:** A–Z, neuester Bericht, die meisten Berichte oder die meisten Abstürze (auf diesem PC gemerkt).
- **Absturzberichte brauchen wenig Platz.** Ein Absturzabbild, das ein früherer Bericht desselben Spiels schon enthält, wird nicht noch einmal kopiert (es wird dort gelesen, wo es ist), und ein großes Abbild (32 MB oder mehr) wird nur in den 2 neuesten Berichten dieses Spiels behalten (die älteren behalten, was es aussagte). **Einstellungen → Platz für Absturzberichte** (anfangs Keine Grenze; 1, 2, 5 oder 10 GB): Darüber gehen zuerst die großen Abbilder älterer Berichte, dann die ältesten Berichte; der neueste Bericht jedes Spiels wird immer behalten.
- **Muster.** Der Reiter „Berichte“ betrachtet auch die Berichte zusammen: dasselbe Spiel fällt immer wieder aus, dieselbe Treiberdatei bei Abstürzen verschiedener Spiele oder mehrere Spiele fallen innerhalb weniger Minuten nacheinander aus (was auf den PC und nicht auf die Spiele hindeutet).
- **Web-Fixes.** Ein Bericht hat Schaltflächen, die im Web nach diesem Spiel und diesem Fehler suchen.
- **Bericht teilen.** Exportieren Sie ihn als .zip; Sie können wählen, ob Ihr Benutzername und der Name Ihres PCs in jeder Datei des .zip durch Sterne ersetzt werden sollen (der Bericht, der auf Ihrem PC gespeichert bleibt, wird nicht geändert).
- **Hilfe auf Discord anfordern.** **Für Discord kopieren** legt eine kurze Version des Berichts in die Zwischenablage (mit Ihrem Benutzernamen und PC-Namen ausgeblendet), bereit zum Einfügen.
- **Absturzhistorie.** Der Reiter „Berichte“ zeigt, welche Spiele in letzter Zeit die meisten Probleme hatten, und für ein Spiel: wie viele, die letzten 7 und 30 Tage, wie lange es normalerweise läuft, bevor es ausfällt, die Arten von Problemen und einen Balken pro Woche für die letzten 12 Wochen.
- **Fixes, die Sie rückgängig machen können** (Windows). In einem Bericht können Sie Änderungen einzeln ausprobieren, mit einer Suche. Nur für dieses Spiel: Deaktivieren Sie Bildschirmoptimierungen, die Hochleistungs-Grafikkarte, als Administrator ausführen (es gibt dem Spiel vollen Zugriff auf Ihren PC, Windows fragt jedes Mal beim Start nach, und einige Spiele oder Anti-Cheat-Programme weigern sich, so auszuführen), das Spiel führt seine eigene hochauflösende Skalierung durch, Auto HDR deaktivieren, Optimierungen für Fenster-Spiele deaktivieren, Windows 8- oder Windows 7-Kompatibilitätsmodus. Für jedes Spiel: Deaktivieren Sie die Hintergrundaufzeichnung der Xbox Game Bar, deren Aufnahmen, die Xbox-Taste des Controllers öffnet sie nicht mehr, den Spielmodus deaktivieren, die variable Bildwiederholfrequenz für Fenster-Spiele deaktivieren und den Windows-Energiesparplan „Höchstleistung“. Nichts ändert sich, bis Sie auf **Aktivieren** drücken; **Rückgängig** stellt genau wieder her, was vorher da war, und Zurücksetzen und Deinstallieren in der Gefahrenzone heben sie zuerst alle auf. Für jedes Fix, das die App aktiviert hat, werden die Problemberichte der letzten 7 Tage und seitdem angezeigt, gezählt anhand Ihrer eigenen Berichte auf Ihrem PC, und die hilfreichen werden zuerst aufgelistet.
- **Spiel in einem Fenster starten.** Für Spiele, die auf Unity, Unreal Engine oder Source basieren, zeigt ein Bericht die Startoption an, die dieses Spiel in einem Fenster oder randlos startet, zum Einfügen in seinen Launcher. Die App erkennt die Engine anhand der Dateien neben dem Spiel; sie ändert nichts selbst.
- **Bekannte Probleme und Patches für ein Spiel.** In einem Bericht befindet sich für jede Seite eine Schaltfläche, die nur beim Drücken abgefragt wird: [PCGamingWiki](https://www.pcgamingwiki.com) (die Titel der Fix-Abschnitte des Spiels, die jeweils die Wiki öffnen), Steam (die neuesten Nachrichten und Patch-Notes des Spiels; eine von 3 Tagen vor dem Zeitpunkt des Problems), und unter Linux [ProtonDB](https://www.protondb.com) und [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Darunter befindet sich **Weitere Dinge, die Sie ausprobieren können**: die eigene Fix-Liste der App, die **Nach neuen Fixes suchen** von dieser Seite ohne eine neue Version der App aktualisiert.
- **Nicht das richtige Spiel? Wählen Sie es selbst aus.** Die App benennt ein Spiel anhand der Dateiinformationen seines Programms, was der Name einer anderen Edition sein kann. **Spiel auswählen…** bei einem Spiel oder **Nicht das richtige Spiel?** in einem Bericht legt seinen Namen fest und, wenn Sie möchten, welches Spiel es ist: **Auf Steam suchen** und **Auf PCGamingWiki suchen** (jeweils nur beim Drücken) listen die Übereinstimmungen für den eingegebenen Namen auf, oder Sie fügen den Steam-Link oder die Nummer des Spiels ein. Der Name wird für die Berichte und Suchen dieses Spiels verwendet, die Steam-Nummer für die Patch-Notes und die PCGamingWiki-Seite für die Schaltfläche in einem Bericht.
- **Schnelle Fixes in einem Bericht.** **Spieldateien überprüfen** fordert den Launcher des Spiels auf, seine Dateien zu überprüfen: Steam überprüft sie selbst, der Epic Games Launcher öffnet seine eigene Überprüfung, GOG Galaxy öffnet die Seite des Spiels, und für Battle.net, die EA-App, Ubisoft Connect und die Xbox-App wird angegeben, wo sich deren Reparatur befindet; **Shader-Caches löschen…** löscht die Shader-Caches der Grafiktreiber und von Steam, nachdem es Ihnen deren Größe angezeigt hat (sie werden von selbst wieder aufgebaut).
- **Treiberänderungen.** Der Reiter „Berichte“ weist darauf hin, wann Probleme nach der Aktualisierung des Grafiktreibers oder des Systems auftraten.
- **Internetausfälle untersucht.** Nach einem Ausfall liest die App den Namen, den Treiber und die Einstellungen der Netzwerkkarte und sagt, was Sie ausprobieren sollten. Eine Schaltfläche **… für mich** ändert eine Einstellung der Karte für Sie (Windows fragt zuerst), und **Rückgängig** stellt sie wieder her. Der **Ausfallbericht** listet jeden Ausfall mit seiner Zeit und Dauer auf, bereit zur Zusendung an Ihren Anbieter.
- **Was Sie geändert haben.** Notieren Sie, was Sie selbst geändert haben (z. B. „neues Cat 6-Kabel“), neben den Änderungen, die die App für Sie vorgenommen hat, mit den Ausfällen pro Tag vor und nach jeder Änderung, damit Sie sehen können, ob es geholfen hat.
- **Mit KI erklären (optional).** Ein Bericht oder ein Problem kann von der KI erklärt werden, die du in Einstellungen → KI wählst, immer mit deinem eigenen Schlüssel: Claude, OpenRouter (kostenlose Modelle markiert, die Kontextgröße jedes Modells angezeigt, und die Liste lässt sich nach größtem Kontext oder niedrigstem Preis sortieren), jeder OpenAI-kompatible Dienst oder ein lokales KI-Modell auf deinem PC. **Darüber fragen** nimmt eine Frage zu einem Problem auf dem PC-Tab an. **Jeden Bericht einzeln erklären** erklärt einen neuen Absturzbericht, wenn du ihn zum ersten Mal öffnest. All das ist aus, bis du es einrichtest.
- **KI bleibt außer Sicht, bis Sie sie wünschen.** Einstellungen → KI → **KI-Funktionen anzeigen** startet ausgeschaltet: Bis Sie es einschalten, wird nirgendwo in der App etwas über KI angezeigt (keine Erklären- oder Fragen-Schaltflächen, keine KI-Einstellungen), jede KI-Einstellung ist deaktiviert und nichts wird jemals an eine KI gesendet. Das erneute Ausschalten schaltet auch dessen KI-Einstellungen aus.
- **Lange Listen bleiben übersichtlich.** Jede Liste, die lang werden kann, hat ein Suchfeld, und alles, was sich ansammelt, kann verworfen, ausgeblendet oder archiviert werden.
- **„Mit“ Link (standardmäßig deaktiviert).** Ein Kontrollkästchen **„Mit“-Link hinzufügen** befindet sich neben **Zusammenfassung kopieren** und **Für Discord kopieren** in einem Bericht. Wenn es aktiviert ist, endet der kopierte Text mit einer Leerzeile und `Mit aGoldenDiagnose erstellt · github.com/SirGoldenTaco/agoldendiagnose-app`. Nichts anderes wird hinzugefügt und nichts wird gesendet; die App merkt sich Ihre Wahl auf diesem PC.
- **Updates, die Sie wählen.** **Nach Updates suchen** befindet sich oben. Die App überprüft nie von selbst, es sei denn, Sie aktivieren **Einstellungen → Nach Updates suchen, wenn die App geöffnet wird** (standardmäßig deaktiviert). Wenn eine neue Version verfügbar ist, wird die Schaltfläche zu **Auf v… aktualisieren**. **Einstellungen → Updates** hat auch **Update erzwingen**, das die neueste Version erneut installiert, auch wenn es die ist, die Sie haben (nützlich, wenn ein Update hängen geblieben ist). **Einstellungen → Updates → Sofort installieren, wenn ich nach Updates suche** (standardmäßig deaktiviert): Bei Aktivierung führt eine von Ihnen gestartete Überprüfung direkt zum Bildschirm **Zustimmen und aktualisieren** für die gefundene Version; bei Deaktivierung zeigt es nur, was es gefunden hat, und wartet auf **Auf v… aktualisieren**.
- **Ihr Aussehen.** Dunkles, helles oder AMOLED-Theme, Textgröße und Minimieren oder Schließen in den Tray.
- **Einrichtung starten.** Beim ersten Öffnen (und einmal nach einem Update) führt eine kurze Einrichtung Sie durch jede Einstellung, jeweils ausgeschaltet, bis Sie sie einschalten. **Start-Einrichtung überspringen** lässt alles ausgeschaltet; **Einstellungen → Start-Einrichtung → Start-Einrichtung erneut ausführen** führt sie erneut aus.
- **Vor dem Beenden fragen** (standardmäßig deaktiviert): Das X und **Beenden** fragen zuerst. Die Frage hat ein Kontrollkästchen **Nicht erneut fragen**: Wenn Sie es aktivieren und auf **Beenden** drücken, wird diese Einstellung wieder deaktiviert.
- **Einstellungen → Gefahrenzone** (eingeklappt, bis Sie sie öffnen): **App zurücksetzen**, **Deinstallieren** und **Deinstallieren und ihre Einstellungen löschen**. Jede Schaltfläche muss 3 Mal gedrückt werden, dann fragt die App einmal mehr und zeigt genau, was gelöscht wird. Dateien, die Sie mit ihr gespeichert haben, bleiben erhalten.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: Englisch, Français (von Hand übersetzt), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 und 繁體中文. Die anderen 13 wurden mit einem lokalen KI-
Modell übersetzt und dann überprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (öffnen Sie ein Issue).

Die Ersteinrichtung fragt zuerst (Gleiche wie Windows, oder eine Sprache). **Settings → Language** ändert dies jederzeit: ein Menü, das Sie
aufklappen können, mit einem Suchfeld (nach dem Namen der Sprache, ihrem englischen Namen oder ihrem Code). Jeder Text befindet sich in der App selbst
(`web/lang/`): Nichts wird online übersetzt und nichts heruntergeladen. Absturzberichte, Kopien und KI-Antworten folgen der
Sprache; Spiellogdateien und Windows-eigene Nachrichten bleiben unverändert.

## Download und Ausführen

Alles ist **deaktiviert**, wenn Sie das Programm auf beiden Systemen starten: Jeder Schalter in **Einstellungen** ist beim ersten Öffnen ausgeschaltet, einschließlich der Überwachung Ihres PCs, Ihres Internets und Ihrer Spiele, Benachrichtigungen, Start mit Windows, Aktiv halten, der Tray-Optionen, der KI-Optionen und **Auf Updates prüfen, wenn die App geöffnet wird**. (Die wenigen Einstellungen, die Werte sind, wie z. B. wann Speicher als fast voll gilt, beginnen mit einem sinnvollen Wert, werden aber erst aktiv, wenn Sie die Überwachung einschalten.) Öffnen Sie **Einstellungen** und aktivieren Sie, was Sie möchten.

**Windows 10 und 11 (64-Bit)**

1. Laden Sie **aGoldenDiagnose.exe** von der [neuesten Version](../../releases/latest) herunter.
2. Führen Sie es aus einem beliebigen Ordner aus (Downloads, Desktop, USB-Stick…). Es muss nichts installiert werden, und Sie können die
   .exe später an einen anderen Ort verschieben: Sie funktioniert weiterhin.

Wo immer sich die .exe befindet, speichert die App alles in einem Ordner: `C:\Users\<you>\aGolden\aGoldenDiagnose`:
Ihre Einstellungen in `Settings` und Ihre Berichte in `Files` (es sei denn, Sie wählen in den Einstellungen einen anderen Ordner). Es gibt kein Hilfsprogramm: Seit Version 2.0 fragt die App Windows selbst ab (eine frühere Version's `bin\agd-helper.exe` wird beim ersten Start von 2.0
oder höher gelöscht). (Die App selbst, wie jede Ein-Datei-App, die mit Electron erstellt wurde, entpackt ihre eigenen Programmdateien jedes Mal, wenn sie geöffnet wird, nach
`%LOCALAPPDATA%\Temp\aGoldenDiagnose`; nichts von Ihnen wird dort gespeichert.)

Beim Aktualisieren von einer früheren Version werden die Einstellungen einmal von `%APPDATA%\aGoldenDiagnose` in diesen Ordner verschoben (der alte
Ordner wird erst nach der Überprüfung der Kopie gelöscht). Ihre Einstellungen und Berichte werden beibehalten. (Eine Kopie der alten Ordnerversion,
1.78 bis 1.118, aktualisiert sich selbst auf die einzelne .exe über `aGoldenDiagnose-windows.zip` auf der Release-Seite; diese Zip-Datei
enthält die .exe und eine harmlose Platzhalterdatei namens `agd-helper.exe` (ein paar Textwörter, kein Programm), und die einzelne .exe räumt den alten
Ordner beim ersten Ausführen auf. Eine Kopie, die mit Version 1.119 bis 1.146 aktualisiert wurde, kann immer noch einen Ordner `resources` neben
der .exe haben, der `app.asar` und `elevate.exe` enthält: Nichts davon wird verwendet, löschen Sie diesen Ordner manuell. Neue Downloads benötigen das Zip-Archiv nie.)

Oder installieren Sie es von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), das die aGolden-Apps unter Windows installiert und aktualisiert (es legt aGoldenDiagnose.exe in `C:\Users\<you>\aGolden\aGoldenDiagnose`; Ihre Einstellungen und Berichte werden beibehalten). Es zeigt nur, was es gefunden hat, wenn Sie auf **Auf Updates prüfen** drücken, und installiert nichts, bis Sie auf **Aktualisieren** drücken.

Windows zeigt möglicherweise beim ersten Start "Windows hat Ihren PC geschützt", da die Datei keine kostenpflichtige Signatur besitzt. Wählen Sie **Weitere Informationen → Trotzdem ausführen**.

**Wie es mit Windows kommuniziert (kein Hilfsprogramm).** Alles, was aGoldenDiagnose von Windows benötigt, wird von der App
selbst abgefragt, aus ihrem eigenen Code heraus, über die eigenen Funktionen von Windows (die gleichen, die der Task-Manager und die Ereignisanzeige verwenden), mit der
kleinen Open-Source-Bibliothek [koffi](https://koffi.dev) (MIT-Lizenz), die es der App ermöglicht, diese aufzurufen. Es wird kein anderes Programm auf die Festplatte
geschrieben oder ausgeführt. Dieser Code ist [`desktop/win-reader.js`](desktop/win-reader.js), eine Datei, die Sie einsehen können; sie wird als zweite
Kopie der eigenen .exe-Datei der App gestartet, durch die App selbst.

- **Was es tut:** Es beobachtet Spiele von außen, so wie der Task-Manager (ob es läuft, wie viel Prozessor-,
  Arbeitsspeicher- und Grafikkartenleistung es verbraucht, ob sein Fenster reagiert, wie es beendet wurde), liest das Windows-Ereignisprotokoll über einen Absturz,
  findet und kopiert die Spielprotokolle und Absturzdumpfiles in den Bericht, liest Temperaturen und den Status der Netzwerkkarte für
  den PC-Tab, liest, was **Check my PC** betrachtet (Laufwerke, Speicher, Windows Update, Windows Security, der Energiesparplan,
  die Einstellungen der Netzwerkkarte und deren Einträge im Ereignisprotokoll, und für Spiele: ob die Microsoft Visual C++-Laufzeitbibliotheken und die älteren DirectX-Dateien installiert sind, die Timeout-Einstellungen des Grafikkartentreibers, GPU-Scheduling, Speicherintegrität, Game Mode und Hintergrundaufzeichnung von Game Bar, ausgelesen aus der Registrierung, der Stoppcode oben in jedem Blue-Screen-Dump in C:\Windows\Minidump, wenn Windows ihn lesen lässt, und die Installationsdaten von Programmen, Treibern und Windows-Updates der letzten 60 Tage, um zu zeigen, was sich kurz vor den Abstürzen geändert hat; Ask about it (Claude) erhält nur die Anzahl, niemals die Namen). Der Bericht listet in den letzten 60 Tagen installierte Programme und Updates auf: überprüfen Sie dies, bevor Sie ihn weitergeben.), und öffnet die eigenen Tools von Windows (Geräte-Manager und ähnliches), wenn Sie deren Schaltflächen drücken.
- **Was es zu irgendetwas bringen kann:** nur aGoldenDiagnose. Die App startet es und kommuniziert über ihre eigene private
  Pipe (ihre Standardeingabe); kein anderes Programm kann dorthin schreiben, und es öffnet keinen Netzwerkport, keine benannte Pipe und kein
  Datei, um Befehle entgegenzunehmen.
- **Was es niemals tut:** Es injiziert nichts in Spiele oder liest deren Speicher, lädt nichts herunter und sendet
  nichts wohin. Die einzigen Programme, die es startet, sind NVIDIAs eigenes `nvidia-smi` (für die Temperatur der Grafikkarte, falls
  Sie eine haben), Windows-Tools, wenn Sie deren Schaltflächen drücken, Windows PowerShell für die unten aufgeführten Fälle, und
  aGoldenDiagnose selbst erneut, wenn **Keep alive** aktiviert ist (und nur eine Datei, deren eigene Details angeben, dass es sich um aGoldenDiagnose handelt).
- **Erzwungenes Schließen** (angeboten, wenn Sie eine zweite Kopie öffnen, während eine bereits geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows sie nicht schließt, wird dies in einem Popup-Fenster angezeigt und zuerst gefragt. Erst nach **Ja** startet die App einmal Windows PowerShell ohne Fenster, um Windows nach Administratorrechten zu fragen (Windows zeigt seine eigene Frage an) und schließt diese Kopie; nichts anderes wird ausgeführt. **Nein** lässt alles wie es ist.
- **Wo Windows PowerShell verwendet wird** (das eigene von Windows, versteckt, niemals im Hintergrund auf einem Timer): Wenn Sie
  **Check my PC** drücken, die Seite der Netzwerkkarte öffnen oder ein Bericht überprüft, was Spiele benötigen (um die Verwaltungsdaten von Windows auszulesen:
  Zustand der Laufwerke, Speicher, Windows-Updates, Windows Security, Einstellungen der Netzwerkkarte); in den beiden Schritten, die nach Administratorrechten fragen, nur nachdem Sie sie gedrückt haben (Windows fragt jedes Mal zuerst): **Deep check (as administrator)** und
  die Schaltflächen **⚡ … für mich** der Netzwerkkarte (und deren **Undo**); und wenn Sie die Windows-Absturzdumps für ein
  Spiel aktivieren oder deaktivieren, was die eigenen Einstellungen von Windows über Windows' `reg.exe` als Administrator schreibt (Windows fragt zuerst), mit nur einem
  einfachen Spielnamen und einem Ordner.

**Linux (64-bit)**

1. Holen Sie sich **aGoldenDiagnose.AppImage** von der [neuesten Version](../../releases/latest).
2. Machen Sie es ausführbar und starten Sie es: Rechtsklick darauf → Eigenschaften → "Datei als Programm ausführbar erlauben", oder im Terminal `chmod +x aGoldenDiagnose.AppImage` dann `./aGoldenDiagnose.AppImage`. Es muss nichts installiert werden.

Wenn es nicht startet, fehlen Ihrem System möglicherweise FUSE 2, das von AppImages verwendet wird (unter Ubuntu 22.04 und neuer: `sudo apt install libfuse2`, oder `libfuse2t64` auf 24.04). Es fragt niemals selbst nach Administratorrechten.

## Was nur als Administrator funktioniert

Alles funktioniert ohne Administratorrechte. Als Administrator (Rechtsklick → Als Administrator ausführen, oder der **Als Administrator ausführen**-Schalter auf seiner Karte), macht aGoldenDiagnose dies, ohne dass Windows jedes Mal fragt (ohne dies fragt Windows' eigene Abfrage zuerst, jedes Mal):

- **Absturzprotokolle** für ein Spiel ein- oder ausschalten.
- Die Überprüfung der **Festplattenintegrität** (Verschleiß, Temperatur, Fehler).
- Die **⚡ … für mich**-Korrekturen der Netzwerkkarte (und deren **Rückgängig**-Funktion).

## Was es auf Ihrem PC berührt

**Windows**

| | |
|---|---|
| **Liest** | Die Liste der laufenden Programme (um den Start und das Beenden eines beobachteten Spiels zu erkennen), die Log- und Crashdump-Dateien in den Ordnern der Spiele, die Sie beobachten, das Windows-Ereignisprotokoll und Hardware-Messwerte (Prozessor, Speicher, Grafikkarte, Laufwerke und deren Temperatursensoren, Netzwerkadapter und die Treiber- und Energiespareinstellungen des Netzwerkadapters nach einem Internetausfall, alles nur lesend). |
| **Schreibt** | Alles in einem Ordner, `C:\Users\<you>\aGolden\aGoldenDiagnose`: seine Berichte und Protokolle in `Files` (oder `Documents\aGolden\aGoldenDiagnose\Files` oder `Documents\aGoldenDiagnose`, falls eine frühere Version sie dort bereits gespeichert hat: nichts wird von selbst verschoben), seine Einstellungen in `Settings` (einmal von `%APPDATA%\aGoldenDiagnose` dorthin verschoben), Ihren Claude-Schlüssel (falls Sie einen hinzufügen) für Ihr Windows-Konto verschlüsselt (DPAPI) in `Settings\vault.json`, niemals im Klartext, und einen Bericht, den Sie als .zip exportieren oder einen Ausfallbericht, den Sie als .txt speichern, in `Exports` neben den Berichten (oder `Downloads\aGoldenDiagnose`, falls dort noch Dateien vorhanden sind). Wenn Sie **Update** oder **Erzwingen Update** drücken, wird die neue Version heruntergeladen und die eigene .exe-Datei damit ersetzt. Während **PC überwachen** aktiviert ist, werden auch die letzten zwei Minuten der Messwerte (Prozessor-, Grafik- und Speichernutzung und -temperaturen sowie bis zu 5 der aktivsten Programmnamen) in `last-readings.json` im Einstellungsordner gespeichert, damit ein plötzliches Herunterfahren nach dem Neustart erklärt werden kann; das Deaktivieren von **PC überwachen** löscht diese Datei. Nichts anderes. |
| **Eine Nachricht von aGoldenHub** | Nur wenn Sie [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) verwenden und diese App dort anklicken, während sie bereits geöffnet ist, und Windows dem Hub nicht erlaubt, das Fenster anzuheben (die App befindet sich im Tray): Der Hub schreibt `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt`, das einen Zeitstempel enthält und sonst nichts. Die App sucht etwa zweimal pro Sekunde nach dieser Datei, löscht sie und bringt ihr Fenster in den Vordergrund. Wenn die App sie nach etwa einer Sekunde nicht übernommen hat, löscht der Hub sie selbst; die App löscht auch eine verbleibende Datei beim Start. Nichts wird aus der Notiz gelesen und nichts geht online. `quit.txt` funktioniert auf die gleiche Weise: aGoldenHub hinterlässt sie, bevor es die App aktualisiert oder schließt, und eine zweite Kopie dieser App hinterlässt sie, wenn Sie **Erzwingen Schließen und diese öffnen** wählen; die offene Kopie löscht sie und beendet sich auf normalem Weg. |
| **Änderungen an Windows** | Keine, es sei denn, Sie drücken **Aktivieren** bei einer der **Behebungen, die Sie rückgängig machen können** (unten) oder aktivieren **Mit Windows starten** oder **Aktiv halten**, was die App zu den Programmen hinzufügt, die beim Anmelden gestartet werden (auf die normale Windows-Art, keine geplante Aufgabe oder Dienst). Das Deaktivieren entfernt sie wieder. Wenn **Aktiv halten** aktiviert ist, starten die App und ihr kleines Helferprogramm sich gegenseitig neu, wenn eines von beiden beendet wird. Die Schaltfläche **Crashdumps…** bei einem Spiel fordert Sie (wenn Sie sie verwenden), Windows (einmal mit einer Administratoraufforderung) auf, einen kleinen Crashdump für dieses Spiel zu speichern; das erneute Drücken deaktiviert dies. Die Schaltflächen **… für mich** unter einem Internetausfall ändern (wenn Sie eine (zweimal) drücken und der Windows-Administratoraufforderung zustimmen) diese eine Einstellung Ihrer Netzwerkkarte auf eine der Optionen, die die Karte selbst auflistet; **Rückgängig** unter **Was Sie geändert haben** setzt sie zurück. Die **Windows-Verknüpfungen** auf der PC-Registerkarte öffnen nur die eigenen Tools von Windows (z. B. Geräte-Manager); sie ändern nichts von selbst. |
| **Administratorrechte** | Nicht erforderlich. Nur die optionalen Schaltflächen **Tiefe Überprüfung (als Administrator)** und **Crashdumps…** fordern diese jeweils einmal an, und nur wenn Sie sie drücken. |
| **Spieldateien** | Nie geändert, außer den Einstellungsdateien eines Spiels, die du im Tab **Spieleinstellungen** speicherst (nächste Zeile). Sonst liest es nur Protokolle und Absturzabbilder. Es berührt weder den Speicher eines Spiels noch seinen Anti-Cheat. **Spieldateien überprüfen** bittet nur den Launcher des Spiels, sie zu prüfen (der Launcher prüft). Von welchem Launcher ein Spiel stammt, wird aus den Dateien gelesen, die die Launcher selbst anlegen (Epics Installationsmanifeste in `C:\ProgramData\Epic`, die `goggame-<id>.info` eines GOG-Spiels, `.build.info`, `__Installer`, `uplay_install.state`, die Ordner XboxGames / WindowsApps). |
| **Spieleinstellungen** | **Liest** nur, wenn du den Tab Spieleinstellungen öffnest oder **Erneut untersuchen** drückst (die Liste wird eine Minute lang wiederverwendet; nichts läuft im Hintergrund): kleine Einstellungsdateien (ini, cfg, json, xml und ähnliche) in Documents\My Games, Documents, AppData\Local, AppData\LocalLow, AppData\Roaming, Saved Games, dem eigenen Ordner jedes überwachten Spiels und Steams Ordner `userdata`, und die Registrierung unter `HKEY_CURRENT_USER\Software`. **Schreibt** nur, wenn du **Änderungen speichern** oder **Zurücklegen** drückst, und nur die Datei oder den Registrierungsschlüssel, den du gerade ansiehst: Eine Einstellungsdatei wird geschrieben, nachdem eine Kopie von ihr, wie sie war, behalten wurde; bei einem Spiel, das seine Einstellungen in `HKEY_CURRENT_USER\Software\<company>\<game>` speichert, werden die geänderten Werte mit Windows' eigenem `reg.exe` gesetzt, nach einem `reg export` des ganzen Schlüssels. **Sicherungen** landen in `C:\Users\<you>\aGolden\aGoldenDiagnose\Files\Game settings\Backups`, ein Ordner pro Datei, die neuesten 10 behalten (Einstellungen → Sicherungen pro Datei); **Zurücklegen** stellt eine wieder her (eine Registrierungssicherung wird mit `reg.exe` importiert). Anfangs aus: **Eine Datei nach dem Speichern schreibschützen** (setzt das Schreibschutz-Merkmal der Datei) und **Warten, während das Spiel läuft** (eine Änderung, die während des Spiels gemacht wird, wird geschrieben, wenn es geschlossen wird). Nichts wird irgendwohin gesendet, außer bei der optionalen PCGamingWiki-Suche (unten). |
| **Behebungen, die Sie rückgängig machen können** | Nur wenn Sie **Aktivieren** bei einem Bericht drücken und nur in Ihren eigenen Windows-Einstellungen (HKCU, kein Administrator): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (ein Wort auf der .exe-Zeile des Spiels: Deaktivierung der Vollbildoptimierungen, Ausführen als Administrator, Hochskalierung mit hoher DPI durch das Spiel, Kompatibilitätsmodus für Windows 8 oder 7), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (eine Einstellung auf der .exe-Zeile des Spiels: die Hochleistungs-Grafikkarte, Auto-HDR deaktiviert, Optimierungen für Fenster-Spiele deaktiviert; und auf seiner `DirectXUserGlobalSettings`-Zeile, variable Bildwiederholfrequenz für jedes Spiel deaktiviert), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (Hintergrundaufzeichnung der Game Bar), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (Aufnahmen der Game Bar), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 und `AutoGameModeEnabled` = 0 (die Xbox-Taste, Spielmodus) und der verwendete Energiesparplan (die App führt die eigene `powercfg.exe` von Windows aus, um ihn zu lesen, um Hochleistung einzustellen und bei Rückgängig zu setzen, was zuvor verwendet wurde; kein Administrator). Auf einer Zeile eines Spiels können mehrere davon stehen; das Aktivieren oder Rückgängigmachen einer Einstellung ändert nur ihr eigenes Wort oder ihre eigene Einstellung. **Als Administrator ausführen** gibt diesem Spiel vollen Zugriff auf Ihren PC; Windows fragt jedes Mal beim Start nach, und einige Spiele oder Anti-Cheat-Systeme weigern sich, auf diese Weise auszuführen. Was zuvor vorhanden war, wird in `fixes.json` im Einstellungsordner gespeichert, zusammen mit dem Pfad der .exe-Datei jedes Spiels, das Sie geändert haben (ein Pfad kann Ihren Windows-Benutzernamen enthalten); es bleibt auf Ihrem PC und ist niemals in einem Bericht oder Export enthalten. **Rückgängig** setzt es genau so zurück. Zurücksetzen oder Deinstallieren (Gefahrenzone) setzt sie alle zuerst zurück. |
| **Shader-Caches** | Nur wenn Sie **Shader-Caches löschen…** bei einem Bericht drücken und bestätigen: Es leert die Shader-Caches der Grafikkartentreiber in `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) und `C:\ProgramData\NVIDIA Corporation\NV_Cache` sowie den Steam-Shader-Cache des Spiels. |

**Linux**

| | |
|---|---|
| **Reads** | Was Linux über das Ausführen von Programmen in `/proc` veröffentlicht (demselben Ort, an dem `top` liest), die Log- und Crash-Dateien der Spiele, die Sie beobachten (für Spiele, die über Proton oder Wine ausgeführt werden, innerhalb des eigenen Prefixes des Spiels), das Systemprotokoll über `journalctl` (Abstürze, der Grafiktreiber, Speichermangel, Hardware- und Laufwerksfehler) und Hardware-Messwerte aus `/sys`, `df` und auf NVIDIA-Karten `nvidia-smi`. |
| **Writes** | Alles in einem Ordner, `~/aGolden/aGoldenDiagnose`: seine Berichte und Protokolle in `Files` (oder `~/Documents/aGoldenDiagnose`, wenn eine frühere Version sie dort bereits gespeichert hat), seine Einstellungen in `Settings` (dorthin verschoben, nachdem sie sich einst in `~/.config/aGoldenDiagnose` befanden) und einen Bericht, den Sie als .zip exportieren oder einen Ausfallbericht, den Sie als .txt speichern, in `Exports` neben den Berichten (oder `~/Downloads/aGoldenDiagnose`, während sich dort noch Dateien befinden). Wenn Sie **Update** oder **Force update** drücken, lädt es die neue AppImage herunter und ersetzt die alte. Wenn Sie die Steam-Startoption (unten) verwenden: das Skript `~/aGolden/aGoldenDiagnose/agd-run.sh` und ein paar kleine Dateien pro ausgeführtem Spiel in `~/aGolden/aGoldenDiagnose/runs`, die gelöscht werden, sobald der Bericht erstellt wurde (oder nach 7 Tagen). Während **Watch my PC** aktiviert ist, speichert es auch seine letzten zwei Minuten an Messwerten (Prozessor-, Grafikkarte- und Speichernutzung und -temperaturen sowie bis zu 5 aktivste Programmnamen) in `last-readings.json` in seinem Einstellungsordner; das Deaktivieren von **Watch my PC** löscht diese Datei. Nichts anderes. |
| **Änderungen am System** | Keine, es sei denn, Sie aktivieren **Start when I sign in** oder **Keep alive**, die eine kleine Datei, `~/.config/autostart/aGoldenDiagnose.desktop`, in Ihrem eigenen Autostart-Ordner platzieren, oder **Show in the applications menu**, die eine in `~/.local/share/applications` platziert. Das Deaktivieren löscht sie. Mit aktiviertem **Keep alive** startet der Helfer die App neu, wenn die App beendet wird. |
| **Administrator rights** | Niemals erforderlich. Nur die optionale Schaltfläche **Deep check (asks for your password)**, wenn Sie sie drücken, führt `smartctl` über die Passwortabfrage Ihres Systems (`pkexec`) aus, um den Gesundheitszustand jeder Festplatte auszulesen. Es liest nur. |
| **Game files** | Niemals geändert. Es hängt sich nicht an Spiele an (kein ptrace), liest nicht ihren Speicher und berührt nicht ihren Anti-Cheat. **Verify the game's files** fordert Steam lediglich auf, sie zu überprüfen. |
| **Shader caches** | Nur wenn Sie **Clear shader caches…** in einem Bericht drücken und bestätigen: es leert `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` und den Steam-Shader-Cache des Spiels. |

Linux lässt nicht zu, dass ein externes Programm erkennt, wie ein Spiel beendet wurde oder ob sein Fenster nicht mehr reagiert. Die App erkennt einen Absturz eigenständig anhand der Hinterlassenschaften: ein Core Dump, der von systemd aufgezeichnet wurde, ein Crash-Report in `/var/crash` (Ubuntu, Mint), ein Eintrag im Systemprotokoll, die eigenen Crash-Dateien und Protokolle des Spiels. Der Windows-spezifische Button **Crash dumps…** wird nicht angezeigt.

### Die Steam-Startoption (Linux, optional)

Für das vollständige Bild starten Sie ein Spiel über ein kleines Skript: **Einstellungen → Linux → Startoption kopieren**, und fügen es dann in Steam unter **Eigenschaften → Allgemein → Startoptionen** ein. Es sieht wie `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%` aus.

Haben Sie die Startoption vor dieser Version verwendet? Sie befand sich in `~/.local/share/aGoldenDiagnose`; die App hat sie verschoben und eine zweizeilige Datei an der alten Stelle hinterlassen, die an das neue Skript übergibt, damit Ihre Spiele weiterhin starten. Fügen Sie die neue Startoption einmal ein (Einstellungen zeigt sie an), dann kann die alte Datei gelöscht werden.

- Der Bericht enthält dann den **tatsächlichen Exit-Code** des Spiels (oder das Signal, das es beendet hat, wie z. B. ein Segmentierungsfehler) und **alles, was das Spiel ausgegeben hat**, während es lief, was oft sagt, was schief gelaufen ist.
- Spiele, die auf diese Weise gestartet werden, werden überwacht, auch wenn **Spiele von meinen Launchern selbst überwachen** ausgeschaltet ist.
- Wenn aGoldenDiagnose geschlossen wurde, während das Spiel lief, wird der Bericht beim nächsten Öffnen erstellt.
- Optional: **Proton's eigenes Protokoll** (standardmäßig deaktiviert) fordert Proton auf, sein detailliertes Protokoll für diese Ausführungen zu schreiben und es dem Bericht hinzuzufügen. Dies kann ein Spiel verlangsamen und die Dateigröße erhöhen.
- Das Skript ist eine einfache Textdatei, die Sie lesen können: Es startet das Spiel genau so, wie Steam es angefordert hat, notiert den Start- und Endzeitpunkt sowie den Exit-Code und speichert die Ausgabe des Spiels. Es startet nichts anderes und sendet nichts wohin. Um es nicht mehr zu verwenden, löschen Sie die Startoption in Steam.

## Was es über das Internet sendet

Von selbst: nichts. Es gibt kein Konto, keine Nachverfolgung und keine "Heimkehr". Beim Öffnen wird nichts aus dem Internet geladen: Die Windows-Rechtschreibprüfung ist deaktiviert, sodass kein Wörterbuch heruntergeladen wird.

**Ältere Versionen gingen von selbst online.** Versionen 1.73 und älter prüften beim Öffnen (und wieder 30 Minuten später) selbstständig nach einer neuen Version auf dieser Seite, und unter Windows luden sie beim Öffnen ein Rechtschreibwörterbuch von Google herunter. Es wurde nichts installiert und keine Informationen über Sie oder Ihren PC über das hinaus übertragen, was eine normale Webanfrage zeigt (Ihre IP-Adresse und den App-Namen an GitHub), aber dies geschah ohne Ihre Zustimmung. Version 1.75 behebt beides, und diese älteren Downloads wurden von der Releases-Seite entfernt (ihr Code verbleibt jedoch in der Historie dieses Repositorys).

Es wird nur für Folgendes online geschaltet, und zwar nur, wenn die entsprechende Funktion verwendet wird:

- **Nach Updates suchen** (nur beim Drücken, oder jedes Mal, wenn die App geöffnet wird, wenn Sie **Nach Updates beim Öffnen der App suchen** aktivieren, standardmäßig deaktiviert) fragt die Releases-Seite dieses Repositorys nach der neuesten Version ab. **Aktualisieren** zeigt zuerst die Versionshinweise, das Datum, die Größe und den SHA-256 an und lädt sie nur dann herunter, wenn Sie **Zustimmen und aktualisieren** drücken (GitHub sieht Ihre IP-Adresse, wie bei jedem Download). **Update erzwingen** (Einstellungen → Updates, nachdem Sie es ein zweites Mal gedrückt haben) macht dasselbe mit der neuesten Version, auch wenn Sie sie bereits haben. Es aktualisiert niemals von selbst, und **Einstellungen → Benachrichtigen, wenn ein Update verfügbar ist** deaktiviert die Benachrichtigung, wenn eine neue Version veröffentlicht wird.
- **Internetverbindung prüfen** (standardmäßig deaktiviert) pingt Ihren Router, `1.1.1.1` und `8.8.8.8` und sucht `example.com` ab, um festzustellen, ob Ihre Verbindung funktioniert.
- **Die Suchschaltflächen** in einem Bericht öffnen eine Websuche in Ihrem Browser (Brave Search), einschließlich der Zeile **Community-Patches und Fix-Mods**, die Nexus Mods, GitHub, ModDB und den Steam Workshop nach diesem Spiel durchsucht. Die App selbst fragt diese Seiten nicht ab und lädt keine Mods herunter.
- **Bekannte Probleme und Patches** (in einem Bericht, jeweils nur beim Drücken der Schaltfläche) fragt eine Website nach diesem bestimmten Spiel ab, entweder anhand seiner Steam-Nummer oder anhand seines Namens, wenn es kein Steam-Spiel ist. Nichts über Sie oder Ihren PC wird gesendet. **PCGamingWiki**: `www.pcgamingwiki.com` (seine Seite für das Spiel und die Liste der Abschnitte dieser Seite). **Steam: Patch Notes**: `api.steampowered.com` (die Nachrichtenliste des Spiels). **Linux: ProtonDB und Anti-Cheat** (nur Linux): `www.protondb.com` (die Bewertung des Spiels) und `raw.githubusercontent.com` (die Liste „Are We Anti-Cheat Yet“, die gesamte Datei). Es werden nur Titel und Links angezeigt; die Seiten öffnen sich in Ihrem Browser.
- **Steam durchsuchen** (in **Spiel auswählen…** / **Falsches Spiel?**, nur beim Drücken) sendet den von Ihnen eingegebenen Spielnamen an `store.steampowered.com` und listet die Übereinstimmungen auf, damit Sie angeben können, um welches Programm es sich wirklich handelt. **PCGamingWiki durchsuchen**, daneben, sendet diesen Namen an `www.pcgamingwiki.com` und listet seine Seiten auf (ein Original und sein Remaster sind separate Seiten). Nichts anderes wird gesendet.
- **Spielecover aus den Stores** (Einstellungen, standardmäßig aus) zeigt auf dem Cover jedes Spiels im Tab Spiele sein eigenes Bild. Steam-Spiele nutzen zuerst das Bild, das Steam schon auf deinem PC hat: Die App liest es aus deinem Steam-Ordner (`appcache\librarycache`), nur solange die Einstellung an ist, und nichts wird dafür geladen; sonst fragt die App `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (Epic-Spiele), `api.gog.com` (GOG-Spiele) oder `store.steampowered.com` (jedes andere Spiel, nur wenn ein Steam-Spiel denselben Namen hat, Leerzeichen, Bindestriche und ™-Zeichen nicht mitgezählt, sodass „Forza Horizon5“ „Forza Horizon 5“ findet, aber nie eines seiner Zusatzpakete; stimmt der Name nicht, **Umbenennen** und es wird erneut gesucht). Nur die Store-Nummer oder der Name des Spiels wird gesendet, nichts über dich oder deinen PC. Ein Bild, das du selbst wählst (Rechtsklick auf ein Cover → **Coverbild…**), bleibt auf deinem PC und wird nie gesendet. **Cover nach Namen suchen…** im selben Menü funktioniert mit dem Schalter an oder aus: Du tippst einen Namen und drückst Suchen (der Name geht an `store.steampowered.com`, sonst nichts), wählst das Spiel in der Liste (seine kleinen Bilder laden von `steamstatic.com`), und sein Cover wird einmal von `steamstatic.com` heruntergeladen und als eigenes Bild dieses Spiels auf deinem PC behalten. Es ändert nur das Cover, nicht, für welches Spiel die App es hält.
- **Spieleinstellungen: Auf PCGamingWiki nachschlagen, wo ein Spiel seine Einstellungen speichert** (Einstellungen, standardmäßig aus): Wenn es an ist und du die Suche drückst, geht nur der Name des Spiels an `pcgamingwiki.com`; die Antwort ist die Liste der Orte, die das Wiki nennt, als „wäre hier“ gezeigt, wenn sie nicht auf diesem PC sind.
- **Nach neuen Fixes suchen** (in einem Bericht, nur beim Drücken) lädt eine Datei, `fixes.json`, von diesem Repository über `raw.githubusercontent.com` herunter. Nichts wird gesendet. Die Datei enthält Texte, Links und die Namen der Fixes, die die App bereits hat; sie kann keine Änderung an Ihrem PC vornehmen, die die App nicht bereits anbietet.
- **Mit KI erklären** (optional; nichts wird angezeigt, bis **KI-Funktionen anzeigen** aktiviert ist, und nichts wird gesendet, bis Sie eine KI auswählen und **✨ Erklären** drücken) sendet den Text dieses Berichts nur an die in **Einstellungen → KI** ausgewählte KI, mit Ihrem eigenen Schlüssel:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. Seine Liste der Modelle wird beim Öffnen dieser Auswahl gelesen (`openrouter.ai/api/v1/models`, es wird nichts über Sie mitgesendet). **Kostenlose Modelle werden von Anbietern betrieben, die möglicherweise das Senden speichern oder darauf trainieren**; die App sagt dies neben der Auswahl und Ihre **Einstellungen → Datenschutz** in Ihrem OpenRouter-Konto können diese Anbieter deaktivieren.
  - **Anderer Dienst:** nur die von Ihnen eingegebene Adresse (sie muss mit `https://` oder `http://` für einen Dienst auf Ihrem eigenen PC beginnen); die App fügt `/chat/completions` hinzu. Nichts wird gesendet, bis Sie eines eingeben.
  - **Auf diesem PC (Ollama):** nur `127.0.0.1`: nichts verlässt den PC.
  - Ihr Schlüssel wird verschlüsselt auf Ihrem PC gespeichert (für Ihr Windows-Konto) und geht nur an die Adresse der KI, zu der er gehört. **Test** sendet ein Wort („Antworten Sie mit dem einzelnen Wort OK“).
- **Jeden Bericht einzeln erklären** (optional, standardmäßig deaktiviert) macht dasselbe wie das Drücken von **Erklären**, automatisch beim ersten Öffnen eines Crash-Berichts: Der Text dieses Berichts wird an die von Ihnen konfigurierte KI (die in Einstellungen → KI ausgewählte KI) gesendet. Berichte von Spielen, die normal geschlossen wurden, werden in Ruhe gelassen.
- **Darüber fragen** (auf dem PC-Tab, nur beim Drücken von **✨ Fragen**) sendet Ihre Frage zusammen mit dem, was die App für dieses Problem gefunden und vorgeschlagen hat (bei einem Internetausfall: der Name, der Treiber und die Einstellungen der Netzwerkkarte) an die gleiche KI (die in Einstellungen → KI ausgewählte KI, an ihre oben genannte Adresse). Eine lange Antwort kann bis zu 3 Anfragen für eine Frage erfordern (wenn eine Antwort die Längenbegrenzung erreicht, bittet die App sie, fortzufahren, höchstens zweimal); jede Anfrage zählt auf Ihren eigenen Schlüssel. **Melden** öffnet nur das Problemformular dieser Seite in Ihrem Browser; nichts wird gepostet, bis Sie es posten.
- **Fixes im Web finden** (in einem Bericht, nur beim Drücken; benötigt **KI-Funktionen anzeigen**, standardmäßig deaktiviert, und Claude, oder OpenRouter mit **"Fixes im Web finden" über OpenRouter suchen lassen** aktiviert, ebenfalls standardmäßig deaktiviert) sendet diesen Bericht an Ihre eigene KI, die im Web nach Fixes sucht: das Spiel, der Fehler, was die Berichtseite zeigt (die Zahlen, die auszuprobierenden Dinge, die aktivierten Fixes und wie sie funktionierten, was sonst noch lief) und aus jedem von der App gesammelten Log jede Fehlerzeile und die letzten 50 Zeilen (maximal etwa 14.000 Zeichen Logs). Ihr Windows-Benutzername und Ihr PC-Name werden durch `*` ersetzt, bevor etwas gesendet wird. Es geht nur an `api.anthropic.com` (Claude) oder `openrouter.ai` (OpenRouter).
- **Temperaturen von LibreHardwareMonitor** (nur wenn Sie es ausführen): Die App liest die Temperaturen von Prozessor, Speicher und Motherboard vom eigenen Webserver von LibreHardwareMonitor auf Ihrem PC (`127.0.0.1:8085`), da Windows diese nicht ohne Treiber liefern kann. Nichts verlässt den PC, und nichts wird angefordert, während es nicht ausgeführt wird (es schaut alle 2 Minuten erneut nach).
- **Messwerte von MSI Afterburner** (nur mit dem Schalter **Messwerte von einem bereits laufenden Überwachungstool verwenden** aktiviert; standardmäßig deaktiviert, und nur wenn Sie MSI Afterburner ausführen): Die App liest den Block von Messwerten, die MSI Afterburner im gemeinsam genutzten Speicher auf Ihrem PC teilt (schreibgeschützt), und verwendet sie nur für eine Messung, die es nicht selbst erhalten kann: die Auslastung, Temperatur, Videospeicher und Leistungsaufnahme der Grafikkarte (so erhalten AMD- und Intel-Karten diese) sowie die Auslastung und Temperatur des Prozessors. Seine anderen Messwerte (Lüfterdrehzahlen, Spannungen, Taktraten, Bildrate…) werden unter der entsprechenden Kachel mit den eigenen Namen des Tools aufgelistet. Nichts verlässt den PC, nichts wird gestartet oder installiert, und die Einstellungen von MSI Afterburner werden nicht berührt. Idee: B.K.
- **Temperaturen in Celsius, Fahrenheit oder Kelvin**: Einstellungen → PC und Internet → **Temperaturen in** anzeigen (standardmäßig Celsius; das Temperaturdiagramm in einem Bericht bleibt in °C).
- **Woher eine Messung stammt** wird daneben geschrieben: Klicken Sie auf die Kachel Prozessor, Speicher oder Grafikkarte auf dem PC-Tab, und jeder Wert endet mit seiner Quelle (Windows, das eigene Tool des Grafikkartentreibers, LibreHardwareMonitor oder MSI Afterburner). Eine **Quellen**-Liste darunter zeigt alle Quellen, die derzeit einen Wert haben; bei zwei oder mehr klicken Sie auf die, die die Kachel anzeigen soll (wird in den App-Einstellungen gespeichert; **Standard** setzt sie zurück).

## Selbst nachprüfen

Nichts hier ist versteckt oder verschlüsselt: Die Dateien in den Downloads sind diese Dateien, wie sie sind. Sie können die .exe mit 7-Zip öffnen oder die AppImage mit `--appimage-extract` ausführen und vergleichen.

- **Der Code** befindet sich in `desktop/` (die App selbst), `web/` (die Bildschirme), `desktop/win-reader.js` (der Teil, der Windows nach der Prozessliste, dem Ereignisprotokoll und der Hardware fragt; siehe oben "How it talks to Windows") und `desktop/linux-helper.js` (dasselbe für Linux).
- **Überprüfen Sie den SHA-256 eines Downloads.** Die Versionshinweise listen den SHA-256 jeder Datei auf (GitHub zeigt ihn auch neben jeder Datei auf der Release-Seite an). Unter Windows, in PowerShell:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

Auf Linux: `sha256sum aGoldenDiagnose.AppImage`. Die beiden Werte müssen übereinstimmen.
- **Die Downloads werden hier, im offenen Bereich, erstellt.** Jede Version wird von den eigenen Maschinen von GitHub aus dem Code in diesem Repository erstellt: siehe den Reiter **Actions**. Die Versionshinweise geben den SHA-256 jeder Datei und einen Link zur Ausführung an, die sie erstellt hat. Jede Version wird zuerst als **Entwurf** erstellt: Ihre Dateien werden gescannt und getestet, und erst dann wird sie manuell veröffentlicht. Die Funktion "Nach Updates suchen" der App sieht nur veröffentlichte Versionen.
- **Jeder Download enthält eine signierte Bestätigung.** GitHub signiert einen Datensatz, der genau angibt, welche Build-Ausführung aus welchem Commit dieses Repository jede Datei erstellt hat. Mit dem [GitHub-Befehlszeilentool](https://cli.github.com) können Sie einen Download selbst überprüfen:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

- **Virus-Scans:** Wenn die Versionshinweise Links zu VirusTotal enthalten, wurden `aGoldenDiagnose.exe`, die AppImage und `aGoldenDiagnose-windows.zip` direkt nach dem Erstellen dorthin gesendet, und die Links zeigen, was etwa 70 Antiviren-Engines darüber denken.
- **Kein Log-Server, kein versteckter Upload.** Die eigenen Logs der App bleiben auf Ihrem PC. Die einzigen Orte, mit denen sie sich verbindet, sind oben unter "Was sie über das Internet sendet" aufgeführt.
- **Selbst auf Windows bauen,** mit Node.js 22:

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

Das Ergebnis ist `desktop\dist\aGoldenDiagnose.exe`.
- **Selbst auf Linux bauen,** mit Node.js 22:

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

Das Ergebnis ist `desktop/dist/aGoldenDiagnose.AppImage`.

## Removing it

**Windows:** Der einfachste Weg ist **Einstellungen → Gefahrenbereich → Deinstallieren**: Dadurch werden die **Behebungen, die Sie rückgängig machen können**, wiederhergestellt, die App wird aus dem Autostart von Windows und dem Startmenü entfernt, ihre Einstellungen in `C:\Users\<you>\aGolden\aGoldenDiagnose` gelöscht und Ihnen dann mitgeteilt, wo sich `aGoldenDiagnose.exe` befindet, damit Sie sie löschen können. Ihre Berichte (ihr `Files`-Ordner) bleiben erhalten, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen** im Popup-Fenster; ein Ordner, den Sie selbst für die Berichte ausgewählt haben, bleibt immer erhalten. Manuell: Deaktivieren Sie zuerst die Behebungen (**Rückgängig** in einem Bericht, oder entfernen Sie die oben unter **Behebungen, die Sie rückgängig machen können** aufgeführten Werte), deaktivieren Sie **Mit Windows starten** und **Im Hintergrund ausführen**, falls sie aktiviert sind, beenden Sie die App (Rechtsklick auf das Symbol neben der Uhr → Beenden), löschen Sie dann `aGoldenDiagnose.exe` und `C:\Users\<you>\aGolden\aGoldenDiagnose` (oder deinstallieren Sie sie von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)).

**Linux:** **Einstellungen → Gefahrenbereich → Deinstallieren** löscht die Einstellungen in `~/aGolden/aGoldenDiagnose` sowie die Autostart- und Menüeinträge und teilt Ihnen mit, wo sich die AppImage befindet; Ihre Berichte bleiben erhalten, es sei denn, Sie aktivieren das Kontrollkästchen. Manuell: Deaktivieren Sie **Beim Anmelden starten**, **Im Hintergrund ausführen** und **Im Anwendungsmenü anzeigen**, falls Sie diese aktiviert hatten, entfernen Sie die Startoption aus Ihren Spielen in Steam, falls Sie sie verwendet haben, beenden Sie die App über das Symbol im Systray, löschen Sie die AppImage und `~/aGolden/aGoldenDiagnose` (und `~/.local/share/aGoldenDiagnose/agd-run.sh`, falls es von einer älteren Version noch vorhanden ist).

## Hinweise

- **Keine Synchronisierung in dieser Kopie.** Diese Kopie hat keine Synchronisierung und keine Möglichkeit, sich bei einem Synchronisierungsserver anzumelden. Versionen bis 1.118 zeigten fälschlicherweise einen Schalter **Claude über meinen Synchronisierungsserver verwenden** in den Einstellungen; er hat hier nie etwas bewirkt (nichts wurde gesendet), und diese Seite beschrieb die Synchronisierung bis zum 1. Dezember 2026 falsch.
- Windows 10 und 11, 64-Bit. Linux, 64-Bit, mit systemd (die meisten Distributionen) für das Auslesen der Systemprotokolle.
- Für die Anzeige von Grafikartentemperatur und -leistungsaufnahme wird unter Windows eine NVIDIA-Karte benötigt, oder MSI Afterburner muss mit aktiviertem Schalter laufen (jede Karte); unter Linux funktioniert es auch mit AMD-Karten. Der Rest funktioniert mit jeder Karte.
- Das Ausblenden Ihrer Namen beim Exportieren ersetzt Ihren Benutzernamen, den Namen Ihres Home-Ordners und den Namen Ihres PCs, wo immer sie erscheinen (Namen kürzer als 3 Buchstaben bleiben unverändert, da sie mit gewöhnlichen Wörtern übereinstimmen könnten). Andere Dinge, die ein Spiel in seine eigenen Protokolle schreibt, wie z. B. ein In-Game-Spielername, bleiben unverändert: Sehen Sie sich das .zip an, bevor Sie es senden, falls dies wichtig ist.
- Das Tray-Symbol unter Linux benötigt einen Desktop, der Tray-Symbole anzeigt (KDE, Cinnamon, Xfce tun dies; GNOME benötigt die AppIndicator-Erweiterung).
- **Steam Deck:** Verwenden Sie es im Desktop-Modus. Im Spielmodus gibt es kein Tray und kein Fenster, zu dem Sie wechseln können; die Steam-Startoption zeichnet jede Ausführung weiterhin auf, und der Bericht wird erstellt, wenn Sie die App das nächste Mal im Desktop-Modus öffnen.
- **Steam als Flatpak installiert:** Steam kann das Startoption-Skript erst dann sehen, wenn Sie es einmal zulassen: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Grafikauslastung pro Spiel: NVIDIA-Karten über `nvidia-smi`; AMD- und Intel-Karten über die eigenen Per-Programm-Zähler des Kernels (kein zusätzliches Tool erforderlich).
- Dies ist ein Hobbyprojekt, das wie es ist bereitgestellt wird, ohne jegliche Garantie. Es ist nicht mit einem Spiel, einem Launcher oder einem Hardwarehersteller verbunden.
- Ein Problem gefunden? Eröffnen Sie ein Issue in diesem Repository (das Formular erinnert Sie daran, persönliche Daten auszuschließen). Ein Sicherheitsproblem gefunden? Bitte melden Sie es privat, wie in [SECURITY.md](.github/SECURITY.md) erläutert.

## Was hat sich geändert

Jede Version und alle Änderungen darin finden sich in der [Changelog](CHANGELOG.md). Jede Veröffentlichung listet auch die geänderten Dateien auf und verlinkt zu den genauen Unterschieden.

## Lizenz

MIT: siehe [LICENSE](LICENSE).
