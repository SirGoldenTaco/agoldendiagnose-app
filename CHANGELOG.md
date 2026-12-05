# Changelog

Every version of aGoldenDiagnose, and everything that changed in it. Nothing is left out: each release on this page also
lists the files that changed and links to the exact line-by-line differences, which GitHub produces from the code itself,
so this list can always be checked against what really changed.

## 2.0–2.11 - 2026-12-05

**Version 2.0: a new look for the Games, Reports, PC and Settings tabs, an update screen, and "Show AI features" (off at first).**

- **New look for the Games tab.** Your games are now one aligned line each in a table: name and program, last problem, whether it is playing now, how many reports it has, when it was last seen, and a button that opens its reports. Click a line and that game shows under the table: on the left the card you already know (live readings while it runs, Crash dumps…, Rename, Choose the game…, Stop watching, Remove), on the right **What happened with it**: each time it was played and each crash, newest first, with "Open the report" on the ones that have a report. The search box appears from six games on, as before. On a narrow window the table keeps the name, the state and the button, and the history moves under the card. `web/diagnose.js`, `web/index.html`.
- **New: the app notes when a game was played, even when it closed normally.** Until now a normal close left no trace unless "Keep a report when a game closes normally too" was on. Now each normal close adds one line to that game's history: when it started and when it ended, nothing else. The newest 30 per game are kept, in the app's own settings file on this PC (`games` → `hist`); nothing is sent anywhere. **Clear the normal sessions** above the history removes them for that game; reports are not touched. `desktop/watch.js`.
- **While a game runs, its readings are tiles with a small graph each** (CPU, Memory, GPU, Video memory, Card), in place of the row of small labels. The graphs show the last few minutes and are kept in the open window only: nothing is saved. `web/diagnose.js`.
- **Easier to read at a glance:** each game has its two letters on its own colour, the state is a small label (green for Playing now), a game without a problem says "No problem seen", the history is split by day (Today, Yesterday, the date), and Remove is red. `web/diagnose.js`, `web/index.html`.
- **The four tabs moved into the top row,** next to the app's name, on a computer. `web/diagnose.js`, `web/index.html`.
- **New look for the Reports tab: one report at a time, as a board.** Opening Reports now shows the newest report straight away instead of a list. On top: the game filter, **All reports**, and **Newer / Older** to step through them ("2 of 7"). Then the verdict with its facts, and under it two columns of boxes: on the left Things to try, Fixes you can undo, **The proof** (the log lines that matter, the first 8 with "Show all", and what a crash dump says) and Also noticed; on the right Fixes from the web, Known issues and patches, the AI explanation when there is one, and the **Files collected** (with a search box from six files on). Under the board: the graph of what the game was using, Windows events and This PC. The report's buttons (Export as a .zip, Copy the summary, Open the folder, Copy for Discord, Verify the game's files, Clear shader caches…, Delete) are in their own box at the bottom. Nothing was removed: **All reports** opens the list as it was, with the crash history, the patterns and the archive. Pressing the Reports tab again switches between the two. After deleting a report the next one shows. `web/diagnose.js`, `web/index.html`.
- **Fixed: the "All reports" list was laid out badly on a wide window** (a column left empty, the archive squeezed into a third of the width under the crash history). The list is now laid out by hand: the crash history and the patterns side by side on top, each half the window; the reports under them over the whole width, under a "Reports" heading with the search box; the archive last, over the whole width, its reports in two columns. A **‹ Back to the report** button next to the game filter returns to the board, and the number of reports shows on the right. `web/diagnose.js`, `web/index.html`.
- **New look for the PC tab: a table on top, the details under it.** Every part is one line: Processor, Memory, Graphics card, Internet, Network, with what it reads now, its graph of the last 10 minutes (20 for the internet), the **highest** and the **average** over that time, and **how it is doing**: "Fine", or the last thing that went wrong with it in the past 7 days and how long ago, or what is wrong right now. Its other readings (temperature, threads, video memory…) are in small text under its name. **Each drive is a line too, with a round gauge and a bar** showing how full it is, the free room and the size; a drive that is getting full or has a problem turns amber or red. Click a line and it shows under the table with a bigger graph and its readings; **Open in detail** (or a double click) opens the full page for that part, as before. Under the table, three columns: What went wrong, the part you clicked, and Check my PC with Right now. Windows shortcuts are at the bottom. Nothing was removed, and nothing new is measured or saved: the highest and the average come from the readings the tab already showed. `web/pc.js`, `web/index.html`.
- **A long "What went wrong" list is now one card per kind.** When several things went wrong, the PC tab groups them: Internet, Network, Processor, Memory, Graphics card, Drives, Programs, The PC itself. Each card says how many times it happened and on how many days, shows the newest one, the longest one and when it last happened, and has three buttons: **See the lines** (lists each time under the cards, with the search box), **Open the newest** and **Dismiss these**. Problems come before warnings. Nothing changed in what is recorded or kept; with three entries or fewer of one kind the plain list stays. `web/pc.js`, `web/index.html`.
- **The PC tab is laid out to leave nothing empty:** the part you clicked (its graph grows with the window) and the Windows shortcuts on the left; Check my PC, Right now and What went wrong on the right. `web/index.html`, `web/pc.js`.
- **All reports: three boxes side by side, as tall as the window.** Crash history, Patterns and Reports each scroll inside their own box, so a long list no longer pushes the others down or leaves a hole beside it. Crash history lists every game (it stopped at twelve), each with a bar for its share of the problems of the last 30 days. Patterns get a search box and **Dismiss all**. Reports keep their chips to show one kind of problem (Crash, Froze, Error exit…), their search, and the archive, now at the bottom of their box. On a narrow window the three boxes stack. `web/diagnose.js`, `web/index.html`.
- **Inside a report: the boxes flow into columns, so opening one never leaves a hole beside it.** Under the verdict there are no rows any more: Things to try, Fixes from the web, Known issues, Fixes you can undo, the proof, Also noticed, the files and Windows' events flow down up to three columns, like a newspaper (two on a smaller window, one on a narrow one). When a box is opened (the wiki's entries under Known issues, all the log lines) or is short, the boxes under it move and the columns even out by themselves. A box taller than the window scrolls inside itself. The "What it was using" graph keeps the whole width under them. Nothing was added or removed. `web/diagnose.js`, `web/index.html`.
- **Fixes you can undo: a fix that is already on can now be turned off.** A fix that was on without having been turned on from this version (set in Windows itself, by another program, or by an earlier version of the app) only said "Already on" and had no button. It now says "On · set outside this app, or by an earlier version of it" and has **Turn off**. Since the app does not know what was there before, Turn off puts Windows' usual setting back (the value or the word this fix uses is removed from your own part of the registry; the power plan goes back to Balanced), after asking. A fix turned on from here keeps its exact **Undo**. `web/diagnose.js`, `desktop/watch.js`.
- **New look for the Settings tab: the groups are listed on the left.** PC and internet, Keeping it running, Watching, Reports, AI, Language, Display, Start setup, Updates, Danger zone: the list follows the page while you scroll and marks the group you are in; click a name to jump to it. The settings themselves are in one column on the right, with the search box on top. On a narrow window the list becomes a row at the top. No setting was added, removed or changed. `web/diagnose.js`, `web/index.html`.
- **The app can be asked to close itself for an update.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) updates this app while it is open, it leaves a small note file (`quit.txt`) in this app's own settings folder; the app sees it within half a second, deletes it and quits the normal way. Until now the update could fail with "Windows still has it open" when the app ran as administrator or had Keep alive on. Nothing is sent anywhere: it is one file on this PC. `desktop/single.js`.
- **"Force close it and open this one" now works when the open copy runs as administrator.** When you start the app while it is already open and choose that button, the new copy first asks the open one to quit by itself (the same `quit.txt` note), then ends it, and if Windows refuses, ends it with administrator rights: Windows shows one prompt. Before, it could only say "The open copy couldn't be closed". `desktop/single.js`.
- **New: an update screen.** Pressing Check for updates now opens a full page that shows each step with its time: checked, the version found and the one you have, the download with a bar, installing. Up to date: it says so, with Back to the app. A new version with "Install right away" off: **Update now** and **Later**. Something failed: the reason, and **Try again**. Nothing about how updates are fetched or checked has changed; this is only what you see while it happens. `web/index.html`.
- **The update screen says how it closes.** After a check that went through, under "Back to the app": with "Close the update screen by itself" off, one line says that this switch exists and where (Settings, Updates); with it on, a countdown shows the seconds left before the screen closes. `web/index.html`.
- **New, off by default: "Close the update screen by itself"** (Settings, Updates). Off: the screen stays until you press Back. On: it closes after the seconds you choose (2 to 120, 8 to start with), only when everything went through. Kept on this PC. `web/index.html`.
- **A game that runs as two programs is shown once.** Many games start through a small launcher that then starts the real game, both with the same name, one inside the other's folder. They used to be two lines in the table; now it is one line that names both programs, with one history (two endings at the same moment count once). Rename, Stop watching, Remove and Clear act on both. Reports are not changed or merged on disk. `web/diagnose.js`.
- **Fixed: the line at the top named a game twice** when it runs as two programs (a launcher and the game itself). `web/diagnose.js`.
- **Fixed: "1 days ago".** A game or problem last seen one day ago now reads "1 day ago", in all 15 languages.
- **New: Settings → AI → "Show AI features" (off at first).** Until you turn it on, nothing about AI shows anywhere in the app and nothing is sent to an AI; the start setup shows only this switch. Turning it off also turns its AI settings off.
- **When GitHub's hourly limit on update checks is reached, the message now gives the time to try again** (instead of "in an hour").
- **Every text is translated in all 15 languages.** About 100 lines that still showed in English in another language are translated now: the fixes you can undo and their explanations, the crash history, the report's boxes (Things to try, The proof, Fixes you can undo), the game's readings, the community and mod links, the monitoring-tool and temperature settings, and the lines made of several parts (dates, "played…", counts). Lines that put a plural ending on a number now read naturally in every language. `web/lang/*.json`, `web/index.html`.
- **Dates and numbers follow the language you picked in the app** ("2 déc.", "16 946" in French), not only Windows' own language. `web/index.html`.

- **No helper program any more.** Until now aGoldenDiagnose carried a small helper program (`agd-helper.exe`) that it wrote to its `bin` folder and ran, to ask Windows about games, the event log and the hardware. A few antivirus engines that judge programs by how they look called that helper a "miner" (a false alarm). The app now asks Windows itself, from its own code, through Windows' own functions (with the small open-source library koffi, version 2.15.6: its Windows file scanned 0/69 on VirusTotal, where 2.16.4's had 1 flag), so no other program is written to disk or run for it. An earlier version's `bin\agd-helper.exe` is deleted the first time this version starts. **Check my PC**, the network card's page and the check of what games need now read Windows' management data through Windows PowerShell (hidden, only when you open or press them); turning crash dumps on or off for a game writes Windows' setting with Windows' own `reg.exe` as administrator (Windows asks first). Everything works as before. Each build now also starts the built app's reader and asks it everything the app asks it; the build stops if it fails to answer (this check only reads). `desktop/win-reader.js` (new), `desktop/reader-check.js` (new), `desktop/helper/AgdHelper.cs` (removed), `desktop/watch.js`, `desktop/package.json`, `README.md`, `workflow/build.yml`.
- **Releases are now made as drafts first:** the files are built by GitHub, scanned and tested, and only then published by hand. A release that already exists (a draft under test or a published one) is never rebuilt or replaced, and the app's Check for updates only sees published releases. Nothing changes in the app. `workflow/build.yml`, `README.md`.

**Also in 2.0: readings from a monitoring tool, temperatures in °C, °F or K, one layout for every page, a searchable Settings, and the owner-only parts removed for good.**

- **New, off by default: "Use readings from a monitoring tool that is already running"** (Settings, PC and internet). When Windows gives the app no reading for the processor or the graphics card (temperature, load, video memory, power), it takes it from MSI Afterburner if that is open. This is what gives graphics-card readings on AMD and Intel cards. Only read on this PC: nothing is sent, started or installed, and a reading the app gets itself is never replaced. Thanks to B.K for the idea.
- **The PC tab says where each reading comes from, and you choose.** Click the Processor, Memory or Graphics card tile: each value in the details ends with its source, and a new **Sources** list shows every source that has a value right now with its own number (Windows, the graphics driver's own tool nvidia-smi, LibreHardwareMonitor, MSI Afterburner). When two or more have one, click the source you want on the tile; **Default** lets the app choose again. If the chosen source stops giving a value, the app goes back to its own choice.
- **More from the monitoring tool.** With that switch on, whatever MSI Afterburner shows beyond the app's own rows (fan speeds, voltages, clocks, per-core readings, frame rate…) is shown under the tile it belongs to, in small cards by kind (use, clocks, fans, power, temperatures) that fill the width of the window, and follows what the tool is set to show. A card with many lines (one per processor core) spreads them over several columns. When the tool sees two graphics cards (one built into the processor and a real one), the real one is used for the tile and the page says which. Read on this PC only.
- **New: show temperatures in Celsius, Fahrenheit or Kelvin** (Settings, PC and internet). It applies to the tiles, the details, the problems the app writes down, the PC check and the report sentences. Celsius stays the default. The temperature graph on a report still uses °C.
- **The PC tab is more compact on a wide window.** Drives sit side by side, each with its own bar; "Using the processor most", "Using the most memory" and the details of a tile are laid out in several short columns, so a value is never at the far side of the window from its name.
- **Fixed: choosing another language sent you back to the first tab.** The page opens again in the new language on the tab you were on (Settings), at the same place.
- **New layout: nothing folds any more.** Every group of Settings and every card with a title is always open: no arrows, no Expand all / Collapse all. Two things stay folded on purpose: the Danger zone and the Language list. A row that opens for its detail (a problem, a Windows log line) and the piles of dismissed or ignored things work as before. Settings uses the same layout as the other pages (below), with its search box.
- **One layout for every page.** Where a page had cards stacked one under the other, each as wide as the window, they now sit in columns, as many as fit (one on a narrow window, up to four on a wide one), and in each column the cards sit right under each other. There are never more columns than cards, so two cards share the window in halves and three in thirds. Nothing folds any more, so the cards stay where they are. Settings uses the same columns, with its search box.
- **Fixed: plain grey boxes.** The "What did you change?" box, its date box, the "Search problems" box and the "Ask about it" box were drawn in the system's look; they now have the app's.
- **Fixed: the Processor tile stayed on "…" for ever** on PCs where Windows' performance counters are broken. The load is now also read from Windows' own clock of busy and idle time, and a tile whose value can't be read says "not read" instead of "…".
- **Settings: search.** Under the Settings title, a search box keeps only the settings that hold the words you type (what you type stays in the app: nothing is saved or sent). `web/index.html`.
- **Fixed: a folder-edition copy (1.78 to 1.118) that updated itself kept a `resources` folder.** Two files stayed behind, unused: `resources\app.asar` (the old version's code, which the clean-up never recognised as a file) and `resources\elevate.exe` (a helper the packaging tool adds, which was not on the old copy's file list). Both are removed now, each only when it is exactly the file the folder edition came with (`app.asar`: same size and SHA-256 as on the copy's own file list; `elevate.exe`: the packaging tool's file, same size and SHA-256). A file of yours in that folder stays, and the `resources` folder itself goes only when it is empty. A copy that already updated with 1.119 to 1.146 keeps them: delete its `resources` folder by hand (see the README). `desktop/main.js`.
- **Fixed: the aGoldenHub bar sat over the start setup.** With the bar turned on, it covered the setup's own buttons at the bottom. The bar now stays hidden until the start setup is closed. `web/index.html`.
- **Fixed: on a wide window, a start-setup step could squeeze into a narrow column.** Settings puts its cards in 2 or 3 columns when the window is wide; that also applied inside the start setup, where the Updates step ended up in a third of the width with a second "Settings" title above it. In the start setup there is one column now, and no extra title or search row. `web/index.html`.
- **The open app can be asked to come to the front.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) is used and you click this app there while it is already open, the Hub leaves a small note file, `raise.txt`, in this app's own settings folder; the app sees it within half a second, deletes it, and brings its window up. It works when the app sits in the tray, and no second copy is started for it. If the app hasn't taken the note after about a second, the Hub deletes it; the app also deletes a leftover one when it starts. Nothing is read from the note and nothing goes online. `desktop/single.js`.
- **Fixed: on a wide window, Settings could leave a column almost empty.** A group of cards that the page keeps together counted as one block, so it all went to one column. Each card is placed by itself now, and the columns come out even. `web/index.html`.
- **Fixed: on the PC tab, the findings of Check my PC and the lines of Windows' log were squeezed into a narrow column** on the right, with an empty gap after the Problem / Warning mark (in the live 1.146). The rows of the crash history used the same style name and their layout was applied to these rows too; each has its own now. `web/index.html`, `web/diagnose.js`.
- **Removed for good:** parts that belonged to the developer's own setup and did nothing in this public copy (earlier versions carried them switched off, hidden or empty), plus the empty update-key file and the code that read it. Nothing you could use is gone. The build now refuses to make this copy if any of it comes back. Building it yourself no longer needs the line that created `update-config.json`. `desktop/share-edition.js`, `desktop/public-guard.js`, `desktop/watch.js`, `desktop/preload.js`, `web/diagnose.js`, `web/index.html`, `README.md`, `.github/workflows/build.yml`, `.gitignore`.
- **Fixed: "The network is disconnected" could stay on the PC tab after the network was back.** If the app was closed or the PC restarted while that warning was open, the next start forgot which state it was in, so the first good readings no longer closed the warning: the red line stayed while the Internet tile said Online. The app now carries the open warning's state over when it starts, and closes it as soon as the network answers again. `desktop/pc.js`.
- **Fixed: "a Unreal Engine game"** is now "an Unreal Engine game" in the launch-option line on a report. `web/diagnose.js`.

## 1.129–1.146 - 2026-12-02

**More fixes you can undo, known issues for the game, choose the game yourself; the whole window is used, answers aren't cut off, pop-ups tidied.**

- **The helper now ships only inside `aGoldenDiagnose.exe`.** The small background helper is packed inside the one .exe and is never handed out as a separate file; it is written to `...\aGolden\aGoldenDiagnose\bin` only when the app runs. `aGoldenDiagnose-windows.zip` (still there only so the old folder edition, 1.78–1.118, can update itself) holds the .exe and a harmless placeholder of the helper's name, not the helper. The helper's source is `desktop/helper/AgdHelper.cs`, and its SHA-256 and build attestation are listed on the release page so the copy in `bin` can be checked. See the README for what the helper does and reads. `.github/workflows/build.yml`.
- **Eleven more fixes you can undo** (Windows, on a report; all off until you press Turn on). For that game: run as administrator (it gives the game full access to your PC, Windows asks every time it starts, and some games or anti-cheats refuse to run that way), the game does its own high-DPI scaling, Auto HDR off, optimizations for windowed games off, Windows 8 or Windows 7 compatibility mode. For every game: Game Bar's captures off, the controller's Xbox button no longer opening Game Bar, Game Mode off, variable refresh rate for windowed games off, Windows' High performance power plan. Only your own Windows settings (no administrator); Undo puts back what was there. The list has a search. `desktop/helper/AgdHelper.cs`, `desktop/watch.js`, `web/diagnose.js`.
- **Changed: undoing one fix no longer touches the others on the same game.** Several fixes share one line in the registry per game; Undo now takes out only its own word or setting instead of putting the whole line back as it was. `desktop/helper/AgdHelper.cs`.
- **Did it help?** Each fix the app turned on shows the problem reports in the 7 days before it and since (this game's for a per-game fix, every game's for the others), and the ones after which problems went down are listed first. Counted from your own reports; nothing is sent. `desktop/watch.js`.
- **New: the launch option that starts a game in a window.** For games built on Unity, Unreal Engine or Source, a report shows the option to paste into the launcher (window or borderless). The app tells the engine from the files beside the game and changes nothing itself. `desktop/watch.js`, `web/diagnose.js`.
- **The power plan fix uses Windows' own `powercfg.exe`** (run by the app, hidden, only when you press Turn on or Undo); the app's helper program is not involved. `desktop/watch.js`.
- **New: Known issues and patches for this game** (on a report). Three buttons, each asking one site only when pressed, about that one game (its Steam number, or its name): **PCGamingWiki** (`www.pcgamingwiki.com`: the titles of the game's fix sections, each opening the wiki), **Steam: patch notes** (`api.steampowered.com`; a patch from the 3 days before the problem is pointed out), and on Linux **ProtonDB and anti-cheat** (`www.protondb.com`, and the Are We Anti-Cheat Yet list on `raw.githubusercontent.com`). Nothing about you or your PC is sent. `desktop/watch.js`, `web/diagnose.js`.
- **New: More things to try, and Check for new fixes.** A list of general advice that fits the kind of problem in the report. **Check for new fixes** (only when pressed) downloads `fixes.json` from this repository, so the list can grow without a new version; nothing is sent, and the file can only hold texts, links and the names of fixes the app already has. `fixes.json`, `desktop/watch.js`.
- **New: Not the right game? Choose it yourself.** The app names a game from its program's file details, which can be another edition's name (a remaster that kept the old one, say). **Choose the game…** on a game, or **Not the right game?** on a report, lets you set its name and, if you want, which game it is on Steam: **Search Steam** sends the name you typed to `store.steampowered.com` (only when pressed, nothing else is sent) and lists the matches to pick from, or you paste its shop link or number. **Search PCGamingWiki** does the same on `www.pcgamingwiki.com` (only when pressed), so you can pick the exact page: an original game and its remaster are separate pages with different fixes, and Steam often lists only the newer one. The name is used for that game's reports (the ones already made too) and searches; the Steam number for the patch notes, and the PCGamingWiki page for that button on a report. `desktop/watch.js`, `web/diagnose.js`.
- **Fixes that are mods.** **Fixes from the web** has a new row, **Community patches and fix mods**, with a search for this game on Nexus Mods, GitHub, ModDB and the Steam Workshop (each opens in your browser, like the other searches), and a short warning: get a mod only from its own page, and not for online games with anti-cheat. The Claude search also looks for such fixes, says when a fix is a mod, links only its own page and gives the same warning. The fix list has an entry for it. `web/diagnose.js`, `fixes.json`.
- **Find fixes on the web (Claude)** is told to look first on PCGamingWiki, then the game's Steam discussions and patch notes, the graphics driver's release notes, the Widescreen Gaming Forum for ultrawide problems, and ProtonDB on Linux. `web/diagnose.js`.

- **The app uses the window's whole width** and adapts when you resize it, on every tab. Settings shows its cards in two or three columns on a wide window and in one on a narrow one. `web/index.html`.
- **Ask about it / Ask AI about this: longer answers are no longer cut off.** The length limit was too low and is higher. A long answer can take up to 3 requests to Claude for one question (when an answer still reaches the limit, the app asks it to carry on, at most twice); each request counts on your own key. A local model is asked once, as before. `web/diagnose.js`.
- **Answers show bold and `code` as such** instead of with ** and ` marks. They are built as plain text pieces: nothing in an answer is run or loaded. `web/pc.js`.

- **Fixed: an empty tick box in pop-ups.** Pop-ups that have no tick box (such as **Quit aGoldenDiagnose?**) showed an empty one. `desktop/agdialog.js`.
- **The Quit question has a tick box: Don't ask again.** Ticking it and pressing **Quit** turns **Ask before quitting** off; Settings → Window turns it back on. No other pop-up has it: Danger zone and anything that moves or deletes files ask every time. `desktop/tray.js`.
- **Pop-ups are easier to read:** a line under the app's name, a bigger title and bigger buttons. `desktop/agdialog.js`.
- **Settings:** a group that is split out of a card the app keeps hidden now stays hidden with it. Nothing changes on screen in this app; the shared Settings code was corrected. `web/index.html`.

## 1.119–1.128 - 2026-12-01

**Back to one aGoldenDiagnose.exe, and everything in one folder.**

- **One aGoldenDiagnose.exe** that runs from any folder (Downloads, Desktop, a USB key…); you can move it any time. The folder edition and **Move it now** are gone.
- **Everything the app keeps is in one folder:** `C:\Users\<you>\aGolden\aGoldenDiagnose` on Windows, `~/aGolden/aGoldenDiagnose` on Linux, with its settings in `Settings`, its reports in `Files` (unless you picked another folder) and its helper in `bin`. Its settings are moved there once, by themselves, from `%APPDATA%\aGoldenDiagnose` (Linux: `~/.config/aGoldenDiagnose` and `~/.local/share/aGoldenDiagnose`); the old folder is deleted only after the copy is checked. `desktop/home.js`.
- **Secrets kept encrypted:** your Claude key is never written in plain text: Windows encrypts it for your account (DPAPI), Linux with its keyring (without one, it's kept only until the app closes). One an older version saved in plain text is moved over the first time. `desktop/home.js`, `web/common.js`.
- **The helper never runs from Temp:** it is copied into `bin` and checked against its SHA-256 before every start; if it doesn't match, it isn't run. `desktop/home.js`, `desktop/watch.js`.
- **Coming from the folder edition (1.78 to 1.118):** **Update** brings the single .exe into that folder and removes what the folder edition was made of (only its own files, exactly as built). Settings and reports are kept. `desktop/main.js`.
- **Linux, Steam launch option:** the script moved to `~/aGolden/aGoldenDiagnose/agd-run.sh`. Paste the new launch option once (Settings → Linux shows it); until then, the old one still works (a two-line file at the old place hands over to the new script). `desktop/linux-runs.js`.
- **Danger zone → Uninstall** deletes the app's settings and helper and its start-at-sign-in entry, then tells you where the .exe is so you can delete it. Files you saved stay unless you tick **Also delete my saved files** (the pop-up says how many and how big); a folder you picked yourself always stays. **Reset** empties only `Settings`. `desktop/danger.js`.
- **Fixed:** "already open" when the other copy had just closed: the app now waits a few seconds and opens, without asking. `desktop/single.js`.
- **This page:** Download and run, What it touches on your PC, the Steam launch option and Removing it follow the new layout.
- **Every pop-up is the app's own**, in its look (questions, Danger zone, updates). A command window (while an update installs, or for Reset / Uninstall) is announced first by a pop-up that says what it does. `desktop/agdialog.js`, `web/index.html`.
- **Settings is one panel with a card per group;** each group's title folds it (remembered on this device). The tray switches have their own **Window** card, and **Check for updates when the app opens** sits in **Updates**. Nothing was switched on or off by this. `web/index.html`.
- **New, off: Settings → aGoldenHub**, a card showing one of the other public aGolden apps with a link to [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), and **Show the aGoldenHub bar at the bottom of the app** (off). Plain links: nothing is loaded or sent. `web/index.html`.
- **A switch that showed by mistake is gone:** Settings showed **Use Claude through my sync server**, but this copy has no sync sign-in, so it never worked here and nothing was ever sent. It is no longer shown, and the page no longer describes sync.

## 1.82–1.118 - 2026-12-01

**Game crashes: more ways to find and fix them.** Read-only checks of the usual causes, a crash history for each game, launcher file checks beyond Steam, and three fixes you can undo.

- **Crash history.** The Reports tab shows which games had the most problems lately, and for one game how its problems went: the last 7 and 30 days, how long it usually runs before failing, the kinds, and one bar a week for the last 12 weeks. Read from your reports only. `web/diagnose.js`.
- **Fixes you can undo** (Windows). On a report: fullscreen optimizations off for that game, the high-performance graphics card for that game, Xbox Game Bar's background recording off (for every game). Only on a press, only your own settings (no administrator); Undo puts back exactly what was there, and Reset and Uninstall in the Danger zone undo them all first. `desktop/helper/AgdHelper.cs`, `desktop/watch.js`, `web/diagnose.js`.
- **Verify the game's files** now works for Epic Games (its own verify) and GOG Galaxy (the game's page), and says where the repair is in Battle.net, the EA app, Ubisoft Connect and the Xbox app. It opens the launcher on your PC; nothing goes online from the app. `desktop/watch.js`.
- **Blue screens in plain words.** Check my PC → Stability names each blue screen by its stop code (22 common ones) with what to try, from Windows' log and from the dumps in `C:\Windows\Minidump` when they can be read. `desktop/pc.js`.
- **Games checks.** Check my PC → Games: whether the Microsoft Visual C++ 2015-2022 runtimes (64- and 32-bit) and the older DirectX files are installed, the graphics driver's time-out (TDR) settings, GPU scheduling, Memory integrity, Game Mode and Game Bar's background recording, each with what it means for crashes. Only read; nothing is changed. `desktop/helper/AgdHelper.cs`, `desktop/pc.js`.
- **What changed before the problems started.** Programs, drivers and Windows updates installed in the 3 days before the first crash, blue screen or driver reset of the last 30 days, with how to undo each. Read only: the update list is read inside the helper through Windows' management interface, so no program is started. Ask about it (Claude) gets only how many, never their names. The report lists programs and updates installed in the last 60 days: check it before you share it. `desktop/helper/AgdHelper.cs`, `desktop/pc.js`, `web/pc.js`.
- **Check my PC and the network card pages read through the helper**, not PowerShell. `desktop/pc.js`.
- **15 languages.** English, Français and 13 more (translated with a local AI model, then checked). The Start setup asks first; **Settings → Language** is a menu with a search box, each language written in its own language. The lines new in this version (the crash history, fixes and launcher checks) show in English until the next translation. Fixed: picking a language did nothing until the app restarted. `web/lang/`.
- **Start setup.** The first time the app opens (and once after an update), a few screens go through every setting as it is now; nothing is set by it, and **Skip the start setup** is on every screen.
- **Ask before quitting** (Settings, off at first): the X and Quit ask first.
- **Install right away when I press Check for updates** (Settings → Updates, off at first).
- **Check for updates** says why GitHub said no (its hourly limit for your network, no release right now) instead of a vague error.
- **Danger zone** (Settings, folded): reset the app, or uninstall it without anything else installed. Uninstall removes only the files the app came with that are still exactly as they were built (listed inside the app), and the folder only if nothing else is in it.
- **Where reports go.** By default `C:\Users\<you>\aGolden\aGoldenDiagnose\Files` (each Windows account has its own); a folder that already holds your reports stays in use. Moving to a new folder takes only the app's own files, never anything else in the folder you picked.
- **Fixed:** opened from another app, it could take that app's file for its own (for Uninstall, updating and Start with Windows).
- **Settings no longer flickers.**
- **This page:** a warning near the top about what the fixes change, a Languages section, What works only as administrator, Start setup / Ask before quitting / Danger zone, Removing it (undo the fixes first if you delete the app by hand), and Special thanks.

## 1.78–1.81 - 2026-11-29

**Its helper was flagged by Microsoft Defender.** On at least one PC, Defender quarantined `agd-helper.exe`, the small Windows helper inside the app, as a Trojan ("executes commands from an attacker"). It's a false alarm: the helper only takes orders from aGoldenDiagnose itself, through a private pipe no other program can write to. But it had a few leftovers and habits that look like malware to antivirus programs, and a few things that were looser than they should be. This version removes them; nothing you use is lost.

- **The helper refuses anything it wasn't built for.** Started without aGoldenDiagnose's private pipe, or with any other command line, it now does nothing. Two old command-line modes are gone: one that started whatever program a small text file named (left over from an older way of keeping the app running), and one that read a crash dump. The administrator step (crash dumps for one game) only accepts a plain game name, "on" or "off" and a full folder path, checked before Windows is asked anything. **Keep alive** only ever starts aGoldenDiagnose itself again (a file whose own details say so), directly, never through the shell. `desktop/helper/AgdHelper.cs`.
- **The helper starts fewer programs.** It reads Windows' event log through Windows' own event-log functions instead of running `wevtutil`, and opens the PC tab's Windows tools (Device Manager, Task Manager, Event Viewer…) itself, by name from a fixed list, instead of through the command prompt. `desktop/helper/AgdHelper.cs`, `desktop/pc.js`.
- **The helper has its own details** (right-click → Properties → Details): "aGoldenDiagnose helper", product aGoldenDiagnose, by SirGoldenTaco, version 2.0. `desktop/helper/AgdHelper.cs`.
- **PowerShell without the tricks malware uses.** The PC tab's checks (Check my PC, the network card) hand their PowerShell script over as plain text, and no longer switch off PowerShell's script policy (`-ExecutionPolicy Bypass`) or send the script as a base64 "encoded command". The one exception is the step you start yourself that needs administrator rights (Windows asks first): an encoded command is still how a script reaches a PowerShell started as administrator. `desktop/pc.js`.
- **Updates are checked before they're used.** **Update** now compares the downloaded file's SHA-256 with the one GitHub lists for that release, and doesn't use it if they differ. `desktop/main.js`, `web/common.js`.
- **Windows: a zip instead of a single file.** The Windows download is now **aGoldenDiagnose-windows.zip**: unzip it anywhere you like and run **aGoldenDiagnose.exe**. The app and its helper (`agd-helper.exe`) sit side by side in that folder and run from there, so nothing is unpacked into `%LOCALAPPDATA%\Temp` any more (that is where Defender found the helper). Your settings and reports stay where they were. **Update** inside the app works with the zip: it downloads it into the app's own folder, checks its SHA-256 against the one GitHub lists, unpacks it with Windows' own `tar.exe`, and the new version replaces the old one when it closes (no batch file, no PowerShell). **Coming from 1.77 or older** (the single `aGoldenDiagnose.exe`): your copy updates as usual to a last single-file `aGoldenDiagnose.exe`, kept in this release only for that. When it opens, it offers to move itself to the folder: **Move it now** downloads the zip from this page, checks its SHA-256, unzips it next to the single file (or in its place, if it already sits in a folder named `aGoldenDiagnose`), opens the folder copy, and that copy deletes the single file. **Later** leaves everything as it is; it asks again the next time you open it. Your settings and reports carry over either way. `desktop/main.js`, `desktop/watch.js`, `package.json`.
- **This page** says plainly that Defender may flag the helper, what the helper does and what can start it, and how to check a download and the helper (SHA-256, attestation), and explains the zip. `README.md`.

## 1.77 - 2026-11-29

- **The last-readings file is kept only while Watch my PC is on.** In 1.76 the app also wrote an empty `last-readings.json` (no readings, only the time it closed) when it was closed with **Watch my PC** off. Now nothing is written unless **Watch my PC** is on, and turning it off, or opening the app with it off, deletes the file. `desktop/pc.js`.
- **This page:** it now lists every switch that starts off, says that Windows' spell checker is off so nothing is downloaded when the app opens, explains the last-readings file, and links [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), which can install and update aGoldenDiagnose on Windows. The pictures were taken again from this version, with made-up games and a made-up PC (Settings shows every switch off). `README.md`, `screenshots/`.

## 1.75–1.76 - 2026-11-29

**Earlier versions went online by themselves.** Versions 1.73 and older checked this page for a new version by themselves about a second after opening (and again when you came back after 30 minutes), and on Windows they downloaded a spelling dictionary from Google when they opened. Nothing was installed, and nothing about you or your PC was sent beyond what any web request shows (your IP address, and to GitHub the app's name), but it happened without you asking. This version fixes both (the first two points below), and the older downloads that did this were removed from the Releases page; their code stays in this repository's history.

- **Fixed: the app checked for updates by itself when it opened.** Every copy asked GitHub for the newest version a second after it opened (and again when you came back to it after 30 minutes), even though nothing should go online until you ask. Now it only checks when you press **Check for updates**. The setting "Tell me when an update is available" is now **Check for updates when the app opens**, and it starts off; turn it on if you want the check at start. Nothing ever updates without you pressing Update and then agreeing. `web/common.js`, `web/index.html`.
- **Fixed: Windows' spell checker downloaded a dictionary from Google when the app opened.** The spell checker is now off, so nothing is downloaded. `desktop/main.js`.
- **The theme follows your Windows light or dark setting** until you pick one in Settings (it always started dark). `web/index.html`.
- **Its own Windows app ID** (`app.agolden.diagnose`), which Windows uses for its notifications and for starting it with Windows. `desktop/main.js`.
- **Sudden shutdowns now say what most likely caused them.** "The PC shut down or restarted without warning" is written when Windows starts again, so until now the card could only list every possible cause. While the app runs, it now keeps its last two minutes of readings on this PC (in its own settings folder, updated every 15 seconds; nothing is sent anywhere), so after a sudden shutdown the card shows the last readings from just before the PC went off: processor and graphics card use and temperature, and memory. When the processor or graphics card was very hot just before, the card says so in its title ("it was very hot just before") and says what to do. It also tells you when the power button was held down, or when Windows stopped with a blue screen just before, and when the app wasn't running then (so it has no readings). `desktop/pc.js`, `web/pc.js`.
- **Fixed: problems found later in Windows' log showed readings from the wrong time.** A shutdown or a disk error that happened while the app wasn't watching (found in Windows' log afterwards) showed the internet and the busiest programs from the moment the app read the log, under "At that moment". It now shows only readings from when it really happened, or none. `desktop/pc.js`.

## 1.71–1.73 - 2026-11-27

- **Fixed: Rename on the Games tab did nothing but show "prompt() is not supported".** The name is now edited right in the game's card: type it, then Save (or Enter); Cancel (or Esc) keeps the old one. The list holds still while you type. `web/diagnose.js`, `web/index.html`.
- **Crashes caught by a game's own crash handler** (new, for every game): when a game crashes, many start a crash handler of their own (Unity's UnityCrashHandler, Unreal's CrashReportClient, or another one in the game's folder) that writes the report, and the game then ends as if nothing happened (code 0, no Windows error). The app now notices the crash handler still open when the game ends, waits for it to finish writing (up to 90 seconds), and reports a crash ("its crash handler caught it"). It also looks in the Temp folder, where Unity games put their crash reports (`Crashes\Crash_<date>`, with the dump and error.log), and recognises Unity's crash lines in its log (`Crash!!!` and the stack trace that follows). Crash handlers of other programs (a browser's, a chat app's) are left out. Works on Windows and on Linux (Proton). `desktop/watch.js`, `web/analyze.js`.
- **Fixed: "Force close it and open this one" could leave you with no copy open.** When the open copy runs as administrator, Windows refuses to close it; the app now says so ("close it from its tray icon, then open it again") instead of quitting. Closing that question's window can no longer end the app before your choice is carried out. `desktop/single.js`.
- **Inside the app:** the file behind "Minimize / Close to the system tray" and reopening where the window was is now the same as in the author's other apps (nothing changes in how it works). `desktop/tray.js`.

## 1.70 - 2026-11-27

- **✨ Ask AI about this** (new): every problem on the PC tab (an internet drop, a freeze, the PC running hot…) and every item of **Check my PC** now has an **✨ Ask AI about this** button. One press, nothing to type: what the app found and suggested for that problem is sent to the AI you set up in **Settings → AI** (your own Claude API key, or a local AI model on this PC, where nothing leaves the PC), which explains what most likely happened, what in the details points to it, and what to try first on your PC. The answer stays in the problem's card, with **Ask again** and **✕ Hide**. Without an AI set up, the button only says how to set one up; nothing is sent. `web/pc.js`, `web/index.html`.
- **A question box on every problem**: "Something doesn't match, or a question? Ask about it" was only under internet drops; every problem has it now. `web/pc.js`.
- **Fixed: Windows' log lines around an internet drop were still cut mid-word**, like "…causing all available lo". Windows shortened the message before the app could end it at a sentence; the app now reads the whole message and cuts it at the end of a sentence. `desktop/pc.js`.

## 1.68 - 2026-11-27

- **New pictures on this page.** The five screenshots now show the app as it is today (they were from version 1.20): the Games tab, a crash report, the PC tab with Windows shortcuts and the lined-up drives, Settings, and a report on Linux. The games and the PC in them are still made up for the example. `screenshots/`.

## 1.67 - 2026-11-27

- **This page now lists everything the app does and everything it can send** (only the page changed; the app is the same as 1.66). "What it does" adds internet drops and the outage report, What you changed, explaining with AI, Sync, search and tidy lists, updates and Force update, and themes. "What it sends over the internet" adds **Sync**, **Claude through your own sync server** and **Explain each report by itself**, which were missing: all three are optional and off until you turn them on. `README.md`.

## 1.61–1.66 - 2026-11-27

- **Fixed: "Update available" but no way to update.** The row at the top only shows the **Check for updates** button, and the line holding the real **Update** button was folded away, so the button flashed "Update available" and nothing could be pressed. The button itself now becomes **Update to v1.66** (for example) when a new version is waiting; pressing it shows the update screen as before, then the download progress and "Installing… reopening". `web/common.js`.
- **Fixed: nothing at the top can stay hidden any more.** What the top row folds away (an empty box, a repeat of the name and version) now comes back as soon as the app shows a button or a message in it again, and the text-size row at the bottom of the page always has room below it, so a bar fixed to the bottom of the window can't cover it. Checked at 11 window shapes, from a phone to an ultrawide, and at 150% text size. `web/index.html`.
- **Updates at the bottom of Settings** (new): **Check for updates** and **Force update** are always the last thing in Settings. **Force update** downloads the newest version and installs it again even when it's the one you have, which helps when an update got stuck; it asks you to press it a second time first. `web/index.html`.
- **Fixed: Windows' messages were cut off mid-word**, like "…was recently used to connect to th". Messages from Windows' log and from a game's own log now end at the end of a sentence, or at a whole word followed by "…", and longer ones fit. `desktop/pc.js`, `web/analyze.js`.

## 1.58–1.60 - 2026-11-27

- **Explain each report by itself** (new, off unless you switch it on): **Settings → AI → Explain each report by itself**. The first time a crash report is opened, its explanation is asked for right away from whichever AI is set up there, instead of pressing **✨ Explain**. Reports of games that closed normally are left alone. `web/diagnose.js`, `web/index.html`.
- **Drives line up:** on the PC tab, every drive's bar now starts and ends at the same place, whatever the length of its name or numbers. `web/index.html`.

## 1.57 - 2026-11-27

- **Fixed: the update notice changed the version shown at the top.** When an update was available, the version beside the app's name showed the new version instead of the one you have, and the notice lost its start ("Is available (you have …)"). It now reads **Version 1.57 is available (you have 1.56).** and the top keeps your version. `web/common.js`.
- **Fixed: the update screen said "No changelog entry was written for this version"** for 1.56, whose entry is under a grouped heading (1.55–1.56). The release page now finds an entry under a grouped heading too. `.github/workflows/build.yml` (the step that writes the release page).

## 1.55–1.56 - 2026-11-27

- **Search on every long list** (new): the lists that can get long now have a search box at the top once they hold 6 or more entries: Games and its Hidden list, Reports and Archived reports, the PC tab's What went wrong and Check my PC, a problem's detail page (its problems and Windows' log), and each of their Dismissed / ignored lists. Typing shows only the entries that contain every word you typed, and says so when nothing matches; Esc clears it. What you typed stays put while the app refreshes the list. `web/diagnose.js` (`listSearch`), `web/pc.js`, `web/index.html`.

## 1.54 - 2026-11-27

- **File names an older game can't read** (new, for every game; it replaces the GTA San Andreas check from 1.53): when a game closes with an error, the app checks whether it is one of the older programs that read file names with Windows' older "language for non-Unicode programs" setting (its program lists folders the older way). If it is, the app checks the game's own folder and the folders in Documents the game wrote to while it ran (its saves, mods, music…). Names with characters outside that setting (Japanese, Chinese, Korean, Cyrillic, emoji…) can't be opened by such a game, and scanning a folder that holds one can make it fail or crash: **Things to try** puts the fix first (rename them using plain letters and numbers, or switch the language for non-Unicode programs to match them) and **Also noticed** lists them. The check is exact on PCs where that setting is a Western language (English, French, Spanish, German…, the usual case); with any other setting it lists nothing rather than guessing. Games that read every name correctly are left out. The app only reads names: it doesn't rename, move or send anything. `desktop/watch.js` (`ansiNames`), `web/analyze.js`.

## 1.53 - 2026-11-27

- **GTA San Andreas: songs it can't read** (new): when GTA San Andreas (`gta_sa.exe`) closes unexpectedly, the report looks at its User Tracks folder (`Documents\GTA San Andreas User Files\User Tracks`, and the folders inside it). If some songs have names with characters the game can't read on this PC (Japanese, Chinese, Korean, Cyrillic, emoji…), **Things to try** puts the fix first and **Also noticed** lists those songs. GTA San Andreas reads file names with Windows' older "language for non-Unicode programs" setting, so it can't open these names, and scanning them can crash it. The fix it suggests: rename those songs using plain letters and numbers, or switch Windows' language for non-Unicode programs to match them. The check is exact on PCs where that setting is a Western language (English, French, Spanish, German…, the usual case); with any other setting it lists nothing rather than guessing. The app only reads the names in that folder: it doesn't rename, move or send anything. `desktop/watch.js` (`gtaTracks`), `web/analyze.js`.
- The notes under **Also noticed** keep their line breaks. `web/index.html`.

## 1.52 - 2026-11-27

- **Check for updates shows what it's doing:** pressing it, the button reads **Checking for updates…**, then the result for a couple of seconds (**✓ Up to date**, **Update available** or **Couldn't check**), then fades back to **Check for updates**. `web/common.js` (`updBtnFlash`), `web/index.html`.
- Two code comments in `web/index.html` are now worded for this app only.
- `CHANGELOG.md`: versions that were never published on their own are now grouped under one heading (1.34–1.38, 1.40–1.41, 1.47–1.51) instead of one heading each.

## 1.47–1.51 - 2026-11-26

- Never published on their own: everything in them is listed under 1.52 above.

## 1.46 - 2026-11-26

- **You choose every update** (new): **Update** no longer starts the download right away. It first shows, over the page, what's in the new version (its notes from the release page), when it came out, how big it is and its SHA-256, with a link to the release page. Nothing is downloaded unless you press **Agree and update**. **Not now** closes it; **Skip this version** also stops the notice for that version when the app starts (Check for updates still finds it). `web/common.js` (`askUpdate`), `desktop/main.js` (`update-check`).
- **Update notices can be turned off** (new): **Settings → Tell me when an update is available**, or the tick box on the update screen. When it's off, the app doesn't mention new versions by itself; **Check for updates** still finds them. `web/common.js`, `web/index.html`.
- **Fix it for me** (new): after an internet drop, the steps that change a network card setting have a **… for me** button: for example “Set Green Ethernet to Disabled for me” or “Set it to 2.5 Gbps Full Duplex for me”. The first click says what will happen, the second does it, after Windows' administrator prompt. It only offers settings and choices the card itself lists, read again right before the change. `desktop/pc.js` (`netFix`), `web/pc.js` (`fixBtn`).
- **What you changed** (new), on the Internet and Network pages: note what you try (a new driver, another cable, another router port…) with its date, and the app shows the drops per day in the 7 days before and in the days since, and says whether it looks like it helped. Changes made with **… for me** are added by themselves, with **Undo** to put the setting back. The outage report lists them too. `desktop/pc.js` (`changeStats`), `web/pc.js` (`changesSection`).
- `README.md`: the update screen, the update-notice setting, and what **… for me** changes.

## 1.45 - 2026-11-26

- **Everything that piles up can now be dismissed** (new): in **What went wrong** each entry has a **✕**, and **Dismiss all** clears the list in one go; dismissed entries wait folded under **Dismissed** at the bottom, where **Bring back** (or **Bring them all back**) returns them. Nothing is deleted (**Clear the list** still deletes). Something still going on can't be dismissed until it's over. The same ✕ and **Dismiss them all** are on each tile's page, for **Problems seen** and for the entries **In Windows' log** (those are remembered on this PC for 30 days). Questions saved under **Ask about it** have **Clear these questions**. `web/pc.js`, `web/index.html`, `desktop/pc.js` (`pc-dismiss`), `desktop/preload.js`.

## 1.44 - 2026-11-26

- **Fixed: “Look again” seemed to do nothing.** On a tile's page (for example Internet → Problems seen) it looked at the network card again but didn't redraw the page, and nowhere did it show that it was working. It now says “Looking…” while it reads, redraws the drop where you are and keeps it open, shows when it last looked, and tells you whether anything changed. `web/pc.js` (`lookInto`).
- **Fixed: the buttons that open Windows' tools didn't open some of them.** Device Manager, Task Manager, Event Viewer, Disk Management, Reliability history, Resource Monitor and Windows Memory Diagnostic ask Windows for administrator rights when they open, and Windows refused to start them the way the app did it, without showing anything. They're now started the same way as from Win+R (Windows' own “start”), so they open, with Windows' usual prompt where that tool needs one. If one still can't open, the reason is written in the app's log. `desktop/pc.js` (`pc-open`).

## 1.43 - 2026-11-26

- Never published on its own: everything in it is listed under 1.44 above.

## 1.42 - 2026-11-26

- **Windows shortcuts** (new): a row on the PC tab, under the tiles, with buttons that open Windows' own tools: Device Manager, Task Manager, Startup apps, Windows Update, Network connections and settings, Display, Graphics settings, Sound, Power, Storage, Disk Management, Reliability history, Event Viewer, Resource Monitor, Advanced system settings, Installed apps, Windows Security and About this PC. It folds away (click its heading). Each tile's page also has the few that go with it (for example Network: Device Manager, Network connections, Network settings). Only this fixed list can be opened. `web/pc.js` (`quickRow`), `desktop/pc.js` (`pc-open`).
- **Fixed: a wrong step for some network cards.** After an internet drop, the app could say to set “EEE Max Support Speed” to Disabled, a choice that setting doesn't have: it isn't an on/off switch, it only sets up to which speed power saving is used. The app now reads each setting's own list of choices, only suggests turning off real on/off switches, suggests the exact “off” choice that list offers (Disabled, Off…), and says so when Energy-Efficient Ethernet is already off. The “test at a lower link speed” step now points at “Speed & Duplex”, not at the power-saving speed. `desktop/pc.js` (`netAdvice`).
- **Buttons and links next to the steps** (new): a step that names a Windows tool has a button that opens it (Device Manager, Task Manager's Startup apps, Windows Update, Storage, Power, Backup, Windows Security, Windows Memory Diagnostic, Advanced system settings, Disk Cleanup, Troubleshoot). Steps that need a download link to it (graphics drivers from NVIDIA, AMD or Intel, MemTest86, WinDbg, BlueScreenView, LibreHardwareMonitor, cloning tools), and driver and BIOS steps open a search for your exact network card or motherboard. Only that fixed list of Windows tools can be opened this way. `web/pc.js` (`stepButtons`), `desktop/pc.js` (`pc-open`).
- **Ask about it** (new): under each internet drop, each Check my PC finding and each tile's page, a box to say what doesn't match or to ask a question. **✨ Ask** sends your question, with what the app found and suggested (and, for a network card, each setting's list of choices), to the AI you set up in Settings → AI (your own Claude key, or a local AI model on this PC), and the answer stays under that problem. Nothing is sent unless you press it. **Report it** opens this page's issue form in your browser, filled in with your message and what the app suggested, for you to check and post. `web/pc.js` (`askBox`), `web/diagnose.js` (`askAI`).
- `README.md`: “What it sends over the internet” now lists **Ask about it**, and says **Report it** only opens the issue form.

## 1.40–1.41 - 2026-11-26

- Never published on their own: everything in them is listed under 1.42 above.

## 1.39 - 2026-11-26

**The PC tab**

- **Each tile opens in detail** (new): click Processor, Memory, Graphics card, Internet or Network. The page shows a bigger chart, everything the app reads about it right now (model, driver, temperatures, video memory, reply times, the network card and its settings…), the programs using it most, every problem the app saw with it, what Windows' own log wrote about it in the last 14 days, and what you can do. **← Back** or **Esc** returns. `web/pc.js`, `web/index.html`, `desktop/pc.js` (`detail`).
- **Easier to read tiles:** each tile has the same labelled lines (Temp, Threads, Used, VRAM, Router…) instead of one sentence, and the numbers keep the same width, so the tile no longer grows or shrinks while the values change. `web/pc.js`, `web/index.html`.
- **Temperatures** (new): each drive's own sensor (Windows' storage temperature query, no administrator rights needed for most drives) in the Drives list and on the Processor page, with a warning when a drive passes its own limit; the motherboard's ACPI zone when Windows reports one; and the processor's, the memory's and the motherboard's sensors when LibreHardwareMonitor is running (see the README: Windows has no way to read those without a driver, and this app doesn't install one). The graphics card's was already there. A warning when the processor stays at 90 °C or more. On Linux all of them come from the kernel's sensors. `desktop/helper/AgdHelper.cs` (`Temps`), `desktop/pc.js` (`tempTick`, `readLhm`, `readHwmon`).
- **Internet drops are looked into** (new): when a drop ends, the app reads (without changing anything) the network card in use, its driver and its date, its power-saving settings (Energy-Efficient Ethernet, Green Ethernet…), whether Windows may turn it off, what Windows wrote in its log around the drop, and how often the card reported its link going down in the last 7 days. Opening the drop shows **What the app found** and **What to try**, step by step, for that kind of drop: this PC's connection, the router, or past the router. Older drops have a **Look into it** button. `desktop/pc.js` (`netDiag`, `netAdvice`), `web/pc.js`.
- **Check my PC: what to do, and Ignore** (new): each finding has **What to do**, with steps for that finding (a worn SSD, startup programs, an old BIOS, blue-screen dumps, drivers, memory…). **Ignore** hides a finding and leaves it out of the count; it waits under "ignored", where **Unignore** brings it back. `desktop/pc.js` (`healthSteps`), `web/pc.js`.

**Also in this version**

- **Archive old reports** (new): on the Reports tab, each report has a **✕** that moves it to **Archived reports** at the bottom of the list, and when some are older than 30 days, **Archive them** does those all at once. Archiving only hides a report from the list: its folder and files stay where they are, it can still be opened from the archive, **Bring back** (or **Bring them all back**) returns it, and Patterns still count it. The archive is kept with the app's other settings on this PC. `web/diagnose.js`.
- **Internet outage report** (new): PC tab → What went wrong → **Outage report**. Pick two dates and it lists every time the internet dropped or was unstable in between: the date, when it started and ended, how long it lasted, and which part was down (this PC's connection, the router, or the internet past the router). A summary at the top counts the drops, the total time down, the longest one and the worst days, and says how many were past the router, which points to the modem or the internet provider rather than the home network. **Copy** puts it on the clipboard to paste in an e-mail or a chat with your provider; **Save as a .txt** puts it in `Downloads\aGoldenDiagnose`. Nothing is sent anywhere. `web/pc.js`, `web/index.html`, `desktop/pc.js`, `desktop/preload.js`.
- Drops are now kept in their own list (up to about 3000), so the report can go back months instead of only as far as the newest 400 entries of "What went wrong". Drops from before this version are taken from that list. `desktop/pc.js`.
- The check that runs before this page is updated now lives in its own file, `desktop/public-guard.js`, which stays with the author and isn't part of this page or the app. It checks the same things as before, and also the author's personal details. `desktop/public-source.js`.
- `CHANGELOG.md`: the heading of 1.33 below had been left out by mistake; it's back.

## 1.34–1.38 - 2026-11-26

- Never published on their own: everything in them is listed under 1.39 above. The build of 1.37 stopped itself before anything was made (a check found that a shared copy would have included a part that only applies to the author's own PC), so nothing was released for it.

## 1.33 - 2026-11-26

- **This page was cleaned up.** Some code comments and some notes below mentioned things that are not part of aGoldenDiagnose. They were reworded or taken out, and code that only applied to the author's own PC is no longer in this copy. No change to what the app does for you. `CHANGELOG.md`, comments in `web/` and `desktop/`, `desktop/watch.js`, `desktop/helper/AgdHelper.cs`.
- Because of that, this repository's history starts again from this version: the downloads and line-by-line differences of earlier versions are no longer on this page. Their notes are all kept below.

## 1.32 - 2026-11-26

- **Short internet drops are written down.** A drop that ended before it counted as "No internet" (under about 30 seconds) left only a red mark on the chart. Now, once it's over, the PC tab notes "The internet dropped for about N s", with whether the cable or Wi-Fi, the router or the internet past it was gone, and you get the usual notification if that's on. `desktop/pc.js`.
- **Patterns** on the Reports tab fold away (click the heading; it stays the way you left it), and each pattern has a **✕** that dismisses it into an **Archive** at the bottom of the card, where **Bring back** returns it. `web/diagnose.js`, `web/analyze.js` (each pattern has a stable key).

## 1.31 - 2026-11-26

- No change to the app in this copy. This version only changed something specific to the author's own PC, which isn't part of this copy.

## 1.30 - 2026-11-26

- **Claude through your own sync server** (optional, off by default): when you're signed in to your own sync server in Settings → Sync and it offers this, Settings → AI can send "Explain" and "Find fixes" through that server instead of using a key typed into this app (the server keeps the key). Nothing changes unless you turn it on. `web/diagnose.js` (`claude`), `web/index.html`, `desktop/watch.js` (`diag-ai`), `desktop/preload.js`.

## 1.29 - 2026-11-26

- **Explain with a local AI model** (new, off by default): Settings → AI → "Explain with a local AI model instead". With [Ollama](https://ollama.com) running on the same PC and a model downloaded (for example `ollama pull qwen3:32b`), **✨ Explain (local AI)** on a report sends the report only to that model on your own PC, so it never leaves it and costs nothing. "Find fixes" still uses Claude, since it searches the web. The app only ever talks to `127.0.0.1` / `localhost` for this. `web/diagnose.js`, `web/index.html`, `desktop/watch.js`.

## 1.28 - 2026-11-26

**New on a report** (`web/diagnose.js`, `desktop/watch.js`, `desktop/preload.js`)

- **Copy for Discord:** a short version of the report (under Discord's 2000-character limit) with the error lines in a code block, ready to paste when asking for help. Your user name, your home folder's name and your PC's name are replaced with stars in it. `web/analyze.js` (`discordText`).
- **Verify the game's files** (games in a Steam library): asks Steam to check the game's files and replace any that are damaged or missing, the same as Steam's own Properties → Installed files → Verify. The app finds the game's Steam number from the library's own `appmanifest` files.
- **Clear shader caches…:** lists the shader caches the graphics drivers keep (NVIDIA, AMD, Intel, DirectX on Windows; NVIDIA and Mesa in `~/.cache` on Linux) and this game's Steam shader cache, with their sizes, and clears them only after you confirm. They're rebuilt by themselves. Files in use are left alone. Nothing else is deleted.
- **Linux:** a report shows which **Proton** version the game ran with (read from the game's `compatdata` folder).

**Patterns**

- **Problems since the graphics driver changed**, or since Windows (or the Linux kernel) changed: when most of the last 30 days' problems came after such a change, the Reports tab says so, with the version before and after. Each report now remembers the main graphics card, its driver version and the system's version for this. `web/analyze.js` (`patterns`).

**Other** (no change to what this app does)

- `web/index.html`: the theme code can also tell an Android wrapper which colour to give the phone's status bar. This app has no Android version, so here it does nothing.

## 1.27 - 2026-11-26

**Themes and layout**

- **Theme: Dark, Light or AMOLED** (new): Settings → Display → Theme. AMOLED is pure black, which switches those pixels off on a phone or OLED screen. The choice is kept in the app's own settings on your PC. Dark stays the default. `web/index.html`, `web/common.css` (colours that were written out by hand now follow the theme; Dark looks exactly as before).
- **Settings → Display**: Text size moved into its own Display card, next to Theme.
- Section headings in Settings use gold small capitals, and on/off rows all look the same (text on the left, switch on the right).
- **Back** is the same everywhere: the report's back button now says **← Back**, and **Esc** closes a report or an inner screen. `web/diagnose.js`, `web/index.html`.

## 1.26 - 2026-11-26

- No change to the app. It was built to publish the note under 1.25 below; no entry was written for it at the time.

## 1.25 - 2026-11-26

**Safety and trust**

- **Electron updated from 33 to 45** (45.4.1), the part that runs the app's window. Version 33 no longer got security fixes. The build tool (electron-builder) went from 25 to 26 with it. `desktop/package.json`.
- **Signed build attestations:** each download now carries a record, signed by GitHub, of which build run and which commit of this repository made it. `gh attestation verify <file> -R SirGoldenTaco/agoldendiagnose-app` checks it. The release notes say how.
- **Virus scans** (optional): when this repository has a VirusTotal key, both downloads are sent to VirusTotal right after they are built, and the release notes link to the results.
- **The log-upload code is gone from this copy.** It was already switched off here (no address, no key), but it was still in `web/common.js`. Now the app's own log only goes to the window's developer console.
- **Issue forms** that remind people to keep personal details out of what they post, and a **security policy** (`.github/SECURITY.md`) for reporting security problems privately.

**New for both systems**

- **Patterns** on the Reports tab: what the reports say together. The same game failing again and again (with how often, what kind of failure, and in which file), the same failure or the same driver file in the crashes of different games, and several games failing within 15 minutes of each other, which points to the PC rather than the games. `web/analyze.js` (`patterns`), `web/diagnose.js`. Each report now also remembers which file the crash happened in (`desktop/watch.js`).

**This page, after the 1.25 release** (no change to the app)

- Virus scans are on: both 1.25 downloads were sent to VirusTotal and the links were added to the 1.25 release notes. A release that has no scan yet gets one within the hour.
- Every GitHub action the build uses is pinned to an exact commit, so nothing can change underneath it; the two build jobs can only read the code; and the checkouts that don't push don't keep a token.

**Linux**

- The app tells the desktop which menu entry it belongs to, so its windows group under the right icon (`desktopName` in `desktop/package.json`).

## 1.24 - 2026-11-26

**Linux**

- **Steam launch option** (new, optional): Settings → Linux → **Copy the launch option** writes a small script, `~/.local/share/aGoldenDiagnose/agd-run.sh`, and copies the line to paste into a game's launch options in Steam. A game started that way gets its real exit code (or the signal that ended it) and everything it printed into its report; it is watched even when watching by itself is off; and if the app was closed during the run, the report is made the next time it opens. The script writes a few small files per run in `~/.local/share/aGoldenDiagnose/runs`, which the app deletes once the report is made (anything left is deleted after 7 days). New file: `desktop/linux-runs.js`.
- **Proton's own log** (new, off by default): for games started through the launch option, Proton writes its detailed log, which is added to the report.
- **Crash reports from Ubuntu and Mint**: crashes recorded in `/var/crash` (apport) are now read, not only systemd's core dumps.
- **Graphics use per game on AMD and Intel cards**, from the kernel's own per-program counters. Before, only NVIDIA cards showed it.
- **Deep check (asks for your password)**: reads each drive's own health with `smartctl` after one password prompt from the system (`pkexec`). It only reads, and only when you press the button. If `smartctl` isn't installed, the check says so.
- **Show in the applications menu** (new, off by default): adds the app to the desktop's applications menu; turning it off removes it.
- Reports on Linux: lines from Proton and Wine (unhandled page faults, device lost, GPU hangs) are recognised in logs; a graphics-driver failure quotes the system log's own line; the web searches use the words Linux players use ("Proton segfault crash"); a game ended by force (SIGKILL) or asked to close (SIGTERM) is said so plainly.
- Fixed: games found through the launch option weren't picked up when "Watch games from my launchers by themselves" was off.

**Both systems**

- **Hide your names when exporting** (new): exporting a report as a .zip asks whether to replace your user name, your home folder's name and your PC's name with stars in every file of the .zip. The report kept on your PC isn't changed. Cancel stops the export.
- The message after exporting names the right folder on Linux.
- This page: a picture of a Linux report, and the README explains all of the above, plus notes for the Steam Deck and for Steam installed as a Flatpak.

## 1.23 - 2026-11-26

**New: a Linux version** (`aGoldenDiagnose.AppImage`), built here from the same code as the Windows one.

- `desktop/linux-helper.js` (new): the Linux side of the watcher. It finds games in Steam, Heroic, Lutris, Bottles, GOG and itch folders, and games run through Proton or Wine by their .exe; reads each game's processor and memory use from `/proc`; reads the graphics card from `nvidia-smi` or, for AMD cards, from `/sys`; reads crashes, graphics-driver resets, out-of-memory kills and hardware and drive errors from the system log (`journalctl`); searches the game's folder, its Proton / Wine prefix and the usual folders in your home folder for the log and crash files of the session; makes the .zip of a report itself. It never attaches to a game, never reads its memory and never asks for administrator rights.
- `desktop/autostart.js` (new): **Start when I sign in** and **Keep alive** on Linux write one file, `~/.config/autostart/aGoldenDiagnose.desktop`, and turning them off deletes it. On Windows nothing changed: it is still the normal Windows login item.
- `desktop/watch.js`: starts the Linux helper on Linux; looks in the Linux places for a game's files; accepts a game's program that isn't an .exe when added by hand; reports made on Linux are marked as such.
- `desktop/pc.js`: **Check my PC** on Linux reads the system name and kernel, whether an update is waiting for a restart, the motherboard and its firmware, and the power profile, all without administrator rights. It says when a drive's own health can't be read (that needs administrator rights on Linux) instead of guessing. It doesn't claim "no blue screens", since Linux keeps no record of past kernel panics that a program can read.
- `desktop/main.js`: **Update** on Linux downloads the new AppImage and puts it in place of the old one.
- `desktop/single.js`: the "already open" message's force-close works on Linux.
- `web/analyze.js`: the reading of a report knows Linux's graphics drivers and system libraries, gives Linux advice (Proton versions, ProtonDB, updating the driver through the distribution) instead of Windows-only advice, and doesn't show an exit code it doesn't have.
- `web/index.html`, `web/diagnose.js`: on Linux the screens use the Linux words (system log, system tray, sign-in), and the Windows-only **Crash dumps…** and **Deep check (as administrator)** buttons are hidden. Text from your own files is never changed.
- `desktop/package.json`: the Linux build (`npm run dist:linux`).

Changed for everyone:

- **Close to the system tray** now starts off like every other switch: closing the window quits the app until you turn it on in Settings. (It was the one switch that started on.)
- `desktop/package.json`: the build no longer tries to make auto-update files it doesn't use.
- This page: the README explains the Linux version, what it reads and writes, and how to build it.

## 1.22 - 2026-11-26

- No change to what the app does.
- Added this changelog. It ships with the source and is shown on every release.
- Releases now list the files that changed since the version before and link to the full differences.

## 1.21 - 2026-11-26

- Settings: the description of **Keep alive** was wrong. It said Windows checks every 3 minutes that the app is running; that was removed in an earlier version. It now says what happens: the app and its helper start each other again if one is ended, and the app opens when you sign in to Windows. The behaviour itself did not change.
- This page: preview pictures added (made with invented games and an invented PC).

## 1.20 - 2026-11-26

- No change to the app.
- This page: the README now also says that a report exported as a .zip goes to `Downloads\aGoldenDiagnose`, that **Update** downloads the new version and replaces the app's own .exe, and how **Keep alive** works.

## 1.19 - 2026-11-26

- The source code is public, and the download is now built by GitHub from that code instead of being uploaded ready-made.
- No change to what the app does.

## 1.18 - 2026-11-26

- First public version.
- Every switch starts off: watching the PC, watching the internet, notifications, watching games from launchers by itself, Keep alive, Start with Windows.
- Updates are checked against this page only, and only when you press **Check for updates**.
