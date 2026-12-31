# aGoldenDiagnose

An app for Windows and Linux that watches your games, your PC and your internet connection, and gathers everything about a crash or a drop into one report you can read.

It is free and open source: the code in this repository is exactly what the downloads are built from, so anyone can check what it does before running it.

> [!WARNING]
> **Used the wrong way, this can change how Windows or your internet connection behaves.** Most of it only reads,
> but the **⚡ … for me** buttons change Windows settings (the network card's settings), and crash dumps can be turned
> on for a game. The network fixes each have an **Undo**. Use one fix at a time, and press **Undo** if something gets worse.
> The **Game settings** tab writes a game's settings file (or its registry key) only when you press **Save changes**, a
> preset, or **All … games** (which lists the games and asks first), after keeping a copy as it was: **Put back** restores it.

## Special thanks

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

| Your games | A crash report |
|---|---|
| [![The Games tab](screenshots/games.png)](screenshots/games.png) | [![A crash report: what happened, what to try, fixes you can undo, the proof](screenshots/report.png)](screenshots/report.png) |
| **All reports: crash history, patterns, the list** | **PC and internet (with "Watch my PC" and "Watch my internet" turned on)** |
| [![All reports](screenshots/reports-all.png)](screenshots/reports-all.png) | [![The PC tab](screenshots/pc.png)](screenshots/pc.png) |
| **Settings (everything starts off)** | **Check for updates** |
| [![The Settings tab](screenshots/settings.png)](screenshots/settings.png) | [![The update screen](screenshots/update.png)](screenshots/update.png) |
| **Game settings: where each game keeps its settings, and the settings themselves** | **Reports: a crash, and the games list sorted by most crashes** |
| [![The Game settings tab](screenshots/game-settings.png)](screenshots/game-settings.png) | [![A report with the games list sorted](screenshots/reports-sort.png)](screenshots/reports-sort.png) |

| Choose the game: Search Steam | Choose the game: Search PCGamingWiki |
|---|---|
| [![Which game is this? after Search Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Which game is this? after Search PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

The games and the PCs in these pictures are made up for the example.

## What it does

Four tabs: **Games**, **Reports**, **Game settings** and **PC**, with **Settings** beside **Check for updates** at the top.

- **Game crashes.** You pick the games to watch. When one of them closes by itself, freezes or exits with an error, the app collects that game's log files and crash dumps and what the system wrote down at that moment into a report, with the likely cause at the top. Reports can be exported as a .zip to send to someone who can help.
- **PC and internet monitor.** Processor, memory, graphics card, drives and connection, shown live. When something goes wrong (memory almost full, graphics card too hot, connection dropping) it is written down with the time.
- **One line per program.** The lists of what uses the processor and the memory most add up all copies of a program and say how many there are (× 12). The memory is each copy's own part, as Windows' Task Manager counts it.
- **What is this program?** Press a program in the "Using the processor most" or "Using the most memory" list to see what its own file says about it: what it is, who made it, its version, how many copies run, its folder and who signed it. It is read on your PC and sent nowhere. With an AI set up, **✨ Look it up** answers **Safe**, **Unsafe** or **Unknown** first, with the reason. The AI's word alone never makes a program Safe: its file also needs a valid signature, or a folder only an administrator can put files in, and a file that was changed after it was signed is always Unsafe. Protected programs, such as the antivirus, are in the lists too.
- **Leftover firewall rules** (Windows). The end of the PC tab lists the games and programs that are gone but still have rules in Windows' firewall. Tick them and **Remove the ticked**; what was removed is kept, and **Put back** writes the same rules again. Rules of anything still on your PC, of Windows itself and of Store apps are left alone.
- **Health check.** A look at the usual causes of trouble: errors in the system's log, free space, drivers, memory.
- **Game settings** (Windows, its own tab). A map of every place on the PC where games keep their settings (Documents\My Games, Documents, AppData, Saved Games, the registry under `HKEY_CURRENT_USER\Software`, each watched game's own folder, Steam's `userdata` cloud copies), with what was found in each. Pick a game to see its settings files as plain settings with friendly names (Display, Graphics, Sound, Controls), with choices for the window mode and sliders for quality, or as the file itself. Nothing is written until you press **Save changes**, and a copy of the file as it was is kept first (**Backups**, **Put back**). A game that isn't installed shows where its settings would be. See **What it touches on your PC** for exactly what it reads and writes.
- **Reports, games list sorted your way:** A–Z, latest report, most reports or most crashes (remembered on this PC).
- **Crash reports take little room.** A crash dump that an earlier report of the same game already holds isn't copied again (it's read where it is), and a big dump (32 MB or more) is kept only in that game's newest 2 reports (the older ones keep what it said). **Settings → Space for crash reports** (No limit at first; 1, 2, 5 or 10 GB): over it, older reports' big dumps go first, then the oldest reports; the newest report of each game is always kept.
- **Patterns.** The Reports tab also looks at the reports together: the same game failing again and again, the same driver file in the crashes of different games, or several games failing within minutes of each other (which points to the PC, not the games).
- **Fixes from the web.** A report has buttons that search the web for that game and that error.
- **Sharing a report.** Export it as a .zip; you can choose to have your user name and your PC's name replaced with stars in every file of the .zip first (the report kept on your PC isn't changed).
- **Asking for help on Discord.** **Copy for Discord** puts a short version of the report on the clipboard (with your user and PC names hidden), ready to paste.
- **Crash history.** The Reports tab shows which games had the most problems lately, and for one game: how many, the last 7 and 30 days, how long it usually runs before failing, the kinds of problem, and one bar a week for the last 12 weeks.
- **Fixes you can undo** (Windows). On a report, changes you can try one at a time, with a search. For that game only: fullscreen optimizations off, the high-performance graphics card, run as administrator (it gives the game full access to your PC, Windows asks every time it starts, and some games or anti-cheats refuse to run that way), the game does its own high-DPI scaling, Auto HDR off, optimizations for windowed games off, Windows 8 or Windows 7 compatibility mode. For every game: Xbox Game Bar's background recording off, its captures off, the controller's Xbox button no longer opening it, Game Mode off, variable refresh rate for windowed games off, and Windows' High performance power plan. Nothing changes until you press **Turn on**; **Undo** puts back exactly what was there before, and Reset and Uninstall in the Danger zone undo them all first. The fixes the app turned on are folded together on top, with how many there are (a search opens them; they stay open or folded as you left them). Each fix the app turned on shows the problem reports in the 7 days before it and since, counted from your own reports on your PC, and the ones that helped are listed first.
- **Start a game in a window.** For games built on Unity, Unreal Engine or Source, a report shows the launch option that starts that game in a window or borderless, to paste into its launcher. The app tells the engine from the files beside the game; it changes nothing itself.
- **Known issues and patches for a game.** On a report, a button for each site, asked only when you press it: [PCGamingWiki](https://www.pcgamingwiki.com) (the titles of the game's fix sections, each opening the wiki), Steam (the game's latest news and patch notes; one from the 3 days before the problem is pointed out), and on Linux [ProtonDB](https://www.protondb.com) and [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Below them, **More things to try**: the app's own fix list, which **Check for new fixes** updates from this page without a new version of the app.
- **Not the right game? Choose it yourself.** The app names a game from its program's file details, which can be another edition's name. **Choose the game…** on a game, or **Not the right game?** on a report, sets its name and, if you want, which game it is: **Search Steam** and **Search PCGamingWiki** (each only when you press it) list the matches for the name you typed, or you paste the game's Steam link or number. The name is used for that game's reports and searches, the Steam number for the patch notes, and the PCGamingWiki page for that button on a report.
- **Quick fixes on a report.** **Verify the game's files** asks the game's launcher to check its files: Steam checks them by itself, the Epic Games Launcher opens its own verify, GOG Galaxy opens the game's page, and for Battle.net, the EA app, Ubisoft Connect and the Xbox app it says where their repair is; **Clear shader caches…** clears the graphics drivers' shader caches and the game's Steam one after showing you their sizes (they're rebuilt by themselves).
- **Driver changes.** The Reports tab points out when problems started after the graphics driver or the system was updated.
- **Internet drops looked into.** After a drop, the app reads the network card's name, driver and settings and says what to try. A **… for me** button changes one setting of the card for you (Windows asks first), and **Undo** puts it back. The **outage report** lists every drop with its time and length, ready to send to your provider.
- **What you changed.** Note what you changed yourself (for example "new Cat 6 cable"), next to the changes the app made for you, with the drops per day before and after each one, so you can see whether it helped.
- **Explain with AI (optional).** A report or a problem can be explained by the AI you choose in Settings → AI, always with your own key: Claude, OpenRouter (free models marked, each model's context size shown, and the list can be sorted by largest context or lowest price), any OpenAI-compatible service, or a local AI model on your PC. **Ask about it** takes a question about one problem on the PC tab. **Look it up** says what a program in the processor and memory lists is, and if its use is normal. **Explain each report by itself** explains a new crash report the first time you open it. All of these are off until you set them up.
- **AI starts at Off.** Settings → **AI/Internet** → who answers. While it is Off no ✨ button shows anywhere, and nothing is ever sent to an AI.
- **Long lists stay tidy.** Every list that can get long has a search box, and anything that piles up can be dismissed, hidden or archived.
- **"Made with" link (off by default).** A tick box **Add a "Made with" link** sits beside **Copy the summary** and **Copy for Discord** on a report. When ticked, the copied text ends with a blank line and `Made with aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`. Nothing else is added and nothing is sent; the app remembers your choice on this PC.
- **Updates you choose.** **Check for updates** sits at the top. The app never checks by itself unless you turn on **Settings → Check for updates when the app opens** (off by default). When a new version is out, the button turns into **Update to v…**. **Settings → Updates** also has **Force update**, which installs the newest version again even when it's the one you have (handy when an update got stuck). **Settings → Updates → Install right away when I press Check for updates** (off by default): on, a check you start goes straight to the **Agree and update** screen for the version it found; off, it only shows what it found and waits for **Update to v…**.
- **Your look.** Dark, Light or AMOLED theme, text size, and minimize or close to the tray. **Motion** (Full, Calm or Off) is off until you pick it.
- **Start setup.** The first time you open it (and once after an update), a short setup goes through every setting, one screen at a time, all off until you turn them on. **Skip the start setup** leaves everything off; **Settings → Start setup → Run the start setup again** runs it again.
- **Ask before quitting** (off by default): the X and **Quit** ask first. The question has a **Don't ask again** box: ticking it and pressing **Quit** turns this setting off again.
- **Settings → Danger zone** (folded until you open it): **Reset the app**, **Uninstall**, and **Uninstall and delete its settings**. Each button has to be pressed 3 times, then the app asks once more and shows exactly what will be deleted. Files you saved with it stay.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français (translated by hand), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. The other 13 were translated with a local AI
model and then checked: a few lines may stay in English or read a little stiffly. Corrections welcome (open an issue).

The Start setup asks first (Same as Windows, or a language). **Settings → Language** changes it any time: a menu you can
fold, with a search box (by the language's own name, its English name or its code). Every text is in the app itself
(`web/lang/`): nothing is translated online and nothing is downloaded. Crash reports, copies and AI answers follow the
language; game logs and Windows' own messages stay as they are.

## Download and run

Everything starts **switched off** on both systems: every switch in **Settings** is off the first time you open it, including watching your PC, your internet and your games, notifications, start with Windows, keep alive, the tray options, the AI options and **Check for updates when the app opens**. (The few settings that are values, like when memory counts as almost full, start at a sensible value but do nothing until you turn watching on.) Open **Settings** and turn on what you want.

**Windows 10 and 11 (64-bit)**

1. Get **aGoldenDiagnose.exe** from the [latest release](../../releases/latest).
2. Run it from any folder you like (Downloads, Desktop, a USB key…). There is nothing to install, and you can move the
   .exe somewhere else later: it keeps working.

Wherever the .exe is, everything the app keeps goes in one folder, `C:\Users\<you>\aGolden\aGoldenDiagnose`:
its settings in `Settings` and its reports in `Files` (unless you pick another folder in Settings). There is no helper
program: since 2.0 the app asks Windows itself (an earlier version's `bin\agd-helper.exe` is deleted the first time 2.0
or later starts). (The app itself, like any one-file app built with Electron, unpacks its own program files into
`%LOCALAPPDATA%\Temp\aGoldenDiagnose` each time it opens; nothing of yours is kept there.)

Updating from an earlier version moves its settings once from `%APPDATA%\aGoldenDiagnose` into that folder (the old
folder is deleted only after the copy is checked). Your settings and reports are kept. (A copy of the old folder edition,
1.78 to 1.118, updates itself to the single .exe through `aGoldenDiagnose-windows.zip` on the release page; that zip
holds the .exe and a harmless placeholder file named `agd-helper.exe` (a few words of text, not a program), and the single .exe cleans the old
folder up on first run. A copy that updated with version 1.119 to 1.146 can still have a `resources` folder next to
the .exe, holding `app.asar` and `elevate.exe`: nothing uses them, delete that folder by hand. New downloads never
need the zip.)

Or install it from [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), which installs and updates the aGolden apps on Windows (it puts aGoldenDiagnose.exe in `C:\Users\<you>\aGolden\aGoldenDiagnose`; your settings and reports are kept). It only shows what it found when you press **Check for updates**, and installs nothing until you press **Update**.

Windows may show "Windows protected your PC" the first time, because the file has no paid signature. Choose **More info → Run anyway**.

**How it talks to Windows (no helper program).** Everything aGoldenDiagnose needs from Windows is asked by the app
itself, from its own code, through Windows' own functions (the same ones Task Manager and the Event Viewer use), with the
small open-source library [koffi](https://koffi.dev) (MIT licence) that lets the app call them. No other program is written to disk
or run for it. That code is [`desktop/win-reader.js`](desktop/win-reader.js), one file you can read; it runs as a second
copy of the app's own exe, started by the app.

- **What it does:** it watches games from the outside, the way Task Manager does (is it running, how much processor,
  memory and graphics card it uses, is its window answering, how it ended), reads Windows' event log about a crash,
  finds and copies the game's log and crash files into the report, reads temperatures and the network card's state for
  the PC tab, reads what **Check my PC** looks at (drives, memory, Windows Update, Windows Security, the power plan,
  the network card's settings and its entries in the event log, and for games: whether the Microsoft Visual C++ runtimes and the older DirectX files are installed, the graphics driver's time-out settings, GPU scheduling, Memory integrity, Game Mode and Game Bar's background recording, read from the registry, the stop code at the top of each blue-screen dump in C:\Windows\Minidump when Windows lets it be read, and the install dates of programs, drivers and Windows updates from the last 60 days, to show what changed just before crashes started; Ask about it (Claude) gets only how many, never the names. The report lists programs and updates installed in the last 60 days: check it before you share it.), and opens Windows' own tools (Device Manager and the like) when you press their buttons.
- **What can make it do anything:** only aGoldenDiagnose. The app starts it and talks to it through its own private
  pipe (its standard input); no other program can write to that, and it opens no network port, no named pipe and no
  file to take orders from.
- **What it never does:** it doesn't inject anything into games or read their memory, downloads nothing and sends
  nothing anywhere. The only programs it starts are NVIDIA's own `nvidia-smi` (for the graphics card's temperature, if
  you have one), Windows' tools when you press their buttons, Windows PowerShell for the cases listed below, and
  aGoldenDiagnose itself again if **Keep alive** is on (and only a file whose own details say it is aGoldenDiagnose).
- **Force close** (offered when you open a second copy while one is already open): if the open copy runs as administrator and Windows refuses to close it, a pop-up says so and asks first. Only after **Yes** does the app start Windows PowerShell once, without a window, to ask Windows for administrator rights (Windows shows its own question) and close that copy; nothing else is run. **No** leaves everything as it is.
- **Where Windows PowerShell is used** (Windows' own, hidden, never in the background on a timer): when you press
  **Check my PC**, open the network card's page, or a report checks what games need (to read Windows' management data:
  drives' health, memory, Windows updates, Windows Security, the network card's settings); in the two steps that ask for
  administrator rights, only after you press them (Windows asks first every time): **Deep check (as administrator)** and
  the network card's **⚡ … for me** buttons (and their **Undo**); and when you turn Windows' crash dumps on or off for one
  game, which writes Windows' own setting through Windows' `reg.exe`, as administrator (Windows asks first), with only a
  plain game name and a folder.

**Linux (64-bit)**

1. Get **aGoldenDiagnose.AppImage** from the [latest release](../../releases/latest).
2. Make it runnable and start it: right-click it → Properties → "Allow executing file as program", or in a terminal `chmod +x aGoldenDiagnose.AppImage` then `./aGoldenDiagnose.AppImage`. There is nothing to install.

If it doesn't start, your system may be missing FUSE 2, which AppImages use (on Ubuntu 22.04 and newer: `sudo apt install libfuse2`, or `libfuse2t64` on 24.04). It never asks for administrator rights itself.

## Check this game (from another program)

Any program can hand it a game: `aGoldenDiagnose.exe --check "C:\Games\Made Up Game\game.exe"`. The game joins the watched games and is shown on the Games tab. When the app is already open, the game goes to the open window.

## What works only as administrator

Everything works without administrator rights. As administrator (right-click → Run as administrator, or aGoldenHub's
**Run as administrator** switch on its card), aGoldenDiagnose does these without Windows asking each time (without it,
Windows' own prompt asks first, every time):

- **Crash dumps** on or off for a game.
- The check's **drive health** (wear, temperature, errors).
- The network card's **⚡ … for me** fixes (and their **Undo**).

## What it touches on your PC

**Windows**

| | |
|---|---|
| **Reads** | The list of running programs (to notice a watched game starting and closing), the log and crash-dump files in the folders of the games you watch, the Windows event log, and hardware readings (processor, memory, graphics card, drives and their temperature sensors, network adapters, and the network adapter's driver and power-saving settings after an internet drop, all read-only). |
| **Writes** | Everything in one folder, `C:\Users\<you>\aGolden\aGoldenDiagnose`: its reports and logs in `Files` (or `Documents\aGolden\aGoldenDiagnose\Files` or `Documents\aGoldenDiagnose`, if an earlier version already kept them there: nothing is moved by itself), its settings in `Settings` (moved there once from `%APPDATA%\aGoldenDiagnose`), your Claude key (if you add one) encrypted for your Windows account (DPAPI) in `Settings\vault.json`, never in plain text, and a report you export as a .zip, or an outage report you save as a .txt, in `Exports` beside the reports (or `Downloads\aGoldenDiagnose` while that one still holds files). When you press **Update** or **Force update**, it downloads the new version and replaces its own .exe with it. While **Watch my PC** is on, it also keeps its last two minutes of readings (processor, graphics card and memory use and temperatures, and up to 5 busiest program names) in `last-readings.json` in its settings folder, so a sudden shutdown can be explained after the restart; turning **Watch my PC** off deletes that file. Nothing else. |
| **A note from aGoldenHub** | Only if you use [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) and click this app there while it is already open, and Windows won't let the Hub raise the window itself (the app sits in the tray): the Hub writes `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt`, holding a time stamp and nothing else. The app looks for that file about twice a second, deletes it and brings its window to the front. If the app hasn't taken it after about a second, the Hub deletes it itself; the app also deletes a leftover one when it starts. Nothing is read from the note and nothing goes online. `quit.txt` works the same way: aGoldenHub leaves it before it updates or closes the app, and a second copy of this app leaves it when you choose **Force close it and open this one**; the open copy deletes it and quits the normal way. |
| **Changes to Windows** | None, unless you press **Turn on** on one of the **Fixes you can undo** (below), or turn on **Start with Windows** or **Keep alive**, which add the app to the programs that start when you sign in (the normal Windows way, no scheduled task or service). Turning them off removes it again. With **Keep alive** on, the app and its small helper also start each other again if one of them is ended. The **Crash dumps…** button on a game, if you use it, asks Windows (once, with an administrator prompt) to keep a small crash dump for that one game; pressing it again turns that off. The **… for me** buttons under an internet drop, if you press one (twice) and agree to Windows' administrator prompt, change that one setting of your network card to one of the choices the card itself lists; **Undo** under **What you changed** puts it back. The **Windows shortcuts** on the PC tab only open Windows' own tools (like Device Manager); they change nothing by themselves. |
| **Administrator rights** | Not needed. Only the optional **Deep check (as administrator)** and **Crash dumps…** buttons, and removing or putting back leftover firewall rules, ask for them, once each time, and only when you press them. |
| **Game files** | Never changed, except a game's settings files you choose to save in the **Game settings** tab (next line). Otherwise it only reads logs and crash dumps. It doesn't touch a game's memory or its anti-cheat. **Verify the game's files** only asks the game's launcher to check them (the launcher does the checking). Which launcher a game is from is read from the files the launchers keep themselves (Epic's install manifests in `C:\ProgramData\Epic`, a GOG game's `goggame-<id>.info`, `.build.info`, `__Installer`, `uplay_install.state`, the XboxGames / WindowsApps folders). |
| **Game settings** | **Reads** only when you open the Game settings tab or press **Look again** (the list is reused for a minute; nothing runs in the background): small settings files (ini, cfg, json, xml and the like) in Documents\My Games, Documents, AppData\Local, AppData\LocalLow, AppData\Roaming, Saved Games, each watched game's own folder and Steam's `userdata` folder, and the registry under `HKEY_CURRENT_USER\Software`. **Writes** only when you press **Save changes** or **Put back**, and only the file or registry key you are looking at: a settings file is written after a copy of it as it was is kept; for a game that keeps its settings in `HKEY_CURRENT_USER\Software\<company>\<game>`, the values you changed are set with Windows' own `reg.exe`, after `reg export` of the whole key. **Backups** go to `C:\Users\<you>\aGolden\aGoldenDiagnose\Files\Game settings\Backups`, one folder per file, the newest 10 kept (Settings → Backups kept per file); **Put back** restores one (a registry backup is imported with `reg.exe`). Off at first: **Make a file read-only after saving it** (sets the file's read-only mark) and **Wait while the game is running** (a change made while it runs is written when it closes). Nothing is sent anywhere, except the optional PCGamingWiki look-up (below). |
| **Fixes you can undo** | Only when you press **Turn on** on a report, and only in your own Windows settings (HKCU, no administrator): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (one word on that game's .exe line: fullscreen optimizations off, run as administrator, high-DPI scaling by the game, Windows 8 or 7 compatibility mode), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (one setting on that game's .exe line: the high-performance graphics card, Auto HDR off, optimizations for windowed games off; and on its `DirectXUserGlobalSettings` line, variable refresh rate off for every game), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (Game Bar's background recording), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (Game Bar's captures), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 and `AutoGameModeEnabled` = 0 (the Xbox button, Game Mode), and the power plan in use (the app runs Windows' own `powercfg.exe` to read it, to set High performance, and on Undo to set the one that was in use before; no administrator). A game's line can hold several of these; turning one on or undoing it changes only its own word or setting. **Run as administrator** gives that game full access to your PC; Windows asks every time it starts, and some games or anti-cheats refuse to run that way. What was there before is kept in `fixes.json` in its settings folder, with the path of each game's .exe it changed (a path can contain your Windows user name); it stays on your PC and is never in a report or an export. **Undo** puts it back exactly. Reset or Uninstall (Danger zone) puts them all back first. |
| **Shader caches** | Only when you press **Clear shader caches…** on a report and confirm: it empties the graphics drivers' shader caches in `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) and `C:\ProgramData\NVIDIA Corporation\NV_Cache`, and the game's Steam shader cache. |
| **Firewall rules** | Only the leftover ones you tick in **Leftover firewall rules** (PC tab), after the app and then Windows ask (administrator rights, for that one step). They are kept in the app's settings folder first, so **Put back** writes them again. |

**Linux**

| | |
|---|---|
| **Reads** | What Linux publishes about running programs in `/proc` (the same place `top` reads), the log and crash files of the games you watch (for games run through Proton or Wine, inside that game's own prefix), the system log through `journalctl` (crashes, the graphics driver, out-of-memory, hardware and drive errors), and hardware readings from `/sys`, `df` and, on NVIDIA cards, `nvidia-smi`. |
| **Writes** | Everything in one folder, `~/aGolden/aGoldenDiagnose`: its reports and logs in `Files` (or `~/Documents/aGoldenDiagnose`, if an earlier version already kept them there), its settings in `Settings` (moved there once from `~/.config/aGoldenDiagnose`), and a report you export as a .zip, or an outage report you save as a .txt, in `Exports` beside the reports (or `~/Downloads/aGoldenDiagnose` while that one still holds files). When you press **Update** or **Force update**, it downloads the new AppImage and puts it in place of the old one. If you use the Steam launch option (below): the script `~/aGolden/aGoldenDiagnose/agd-run.sh`, and a few small files per game run in `~/aGolden/aGoldenDiagnose/runs`, deleted once the report is made (or after 7 days). While **Watch my PC** is on, it also keeps its last two minutes of readings (processor, graphics card and memory use and temperatures, and up to 5 busiest program names) in `last-readings.json` in its settings folder; turning **Watch my PC** off deletes that file. Nothing else. |
| **Changes to the system** | None, unless you turn on **Start when I sign in** or **Keep alive**, which put one small file, `~/.config/autostart/aGoldenDiagnose.desktop`, in your own autostart folder, or **Show in the applications menu**, which puts one in `~/.local/share/applications`. Turning them off deletes them. With **Keep alive** on, its helper starts the app again if the app is ended. |
| **Administrator rights** | Never needed. Only the optional **Deep check (asks for your password)** button, when you press it, runs `smartctl` through your system's password prompt (`pkexec`) to read each drive's own health. It only reads. |
| **Game files** | Never changed. It doesn't attach to games (no ptrace), doesn't read their memory and doesn't touch their anti-cheat. **Verify the game's files** only asks Steam to check them. |
| **Shader caches** | Only when you press **Clear shader caches…** on a report and confirm: it empties `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` and the game's Steam shader cache. |

Linux doesn't let an outside program see how a game ended, or whether its window stopped answering. By itself the app recognises a crash from what it leaves behind: a core dump recorded by systemd, a crash report in `/var/crash` (Ubuntu, Mint), a line in the system log, the game's own crash files and log. The Windows-only **Crash dumps…** button isn't shown.

### The Steam launch option (Linux, optional)

For the full picture, start a game through a small script: **Settings → Linux → Copy the launch option**, then in Steam paste it into the game's **Properties → General → Launch options**. It looks like `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`.

Used the launch option before this version? It was in `~/.local/share/aGoldenDiagnose`; the app moved it, and left a two-line file at the old place that hands over to the new script, so your games keep starting. Paste the new launch option once (Settings shows it), then that old file can go.

- The report then has the game's **real exit code** (or the signal that ended it, like a segmentation fault) and **everything the game printed** while it ran, which often says what went wrong.
- Games started this way are watched even when **Watch games from my launchers by themselves** is off.
- If aGoldenDiagnose was closed while the game ran, the report is made the next time it opens.
- Optional: **Proton's own log** (off until you turn it on) asks Proton to write its detailed log for those runs, and adds it to the report. It can slow a game down and grow large.
- The script is a plain text file you can read: it starts the game exactly as Steam asked, notes when it started and ended and its exit code, and saves what the game printed. It starts nothing else and sends nothing anywhere. To stop using it, delete the launch option in Steam.

## What it sends over the internet

By itself: nothing. There is no account, no tracking and no "phone home". Nothing is loaded from the internet when it opens: Windows' spell checker is off, so no spelling dictionary is downloaded.

**Earlier versions did go online by themselves.** Versions 1.73 and older checked this page for a new version by themselves, about a second after opening (and again after you came back to the app after 30 minutes), and on Windows they downloaded a spelling dictionary from Google when they opened. Nothing was installed, and nothing about you or your PC was sent beyond what any web request shows (your IP address, and to GitHub the app's name), but it happened without you asking. Version 1.75 fixes both, and those older downloads were removed from the Releases page (their code stays in this repository's history).

It goes online only for these, and only when the matching feature is used:

- **Check for updates** (only when you press it, or each time the app opens if you turn on **Check for updates when the app opens**, off by default) asks this repository's Releases page for the newest version. **Update** first shows that version's notes, date, size and SHA-256, and downloads it from there only if you press **Agree and update** (GitHub sees your IP address, like for any download). **Force update** (Settings → Updates, after pressing it a second time) does the same with the newest version even when you already have it. It never updates by itself, and **Settings → Tell me when an update is available** turns off the notice when a new version is out.
- **Watch my internet** (off by default) pings your router, `1.1.1.1` and `8.8.8.8` and looks up `example.com`, to tell whether your connection works.
- **The search buttons** in a report open a web search in your browser (Brave Search), including the **Community patches and fix mods** row, which searches Nexus Mods, GitHub, ModDB and the Steam Workshop for that game. The app itself asks those sites nothing and downloads no mod.
- **Known issues and patches** (on a report, each only when you press its button) asks one site about that one game, by its Steam number, or by its name when it isn't a Steam game. Nothing about you or your PC is sent. **PCGamingWiki**: `www.pcgamingwiki.com` (its page for the game and the list of that page's sections). **Steam: patch notes**: `api.steampowered.com` (the game's news list). **Linux: ProtonDB and anti-cheat** (Linux only): `www.protondb.com` (the game's rating) and `raw.githubusercontent.com` (the Are We Anti-Cheat Yet list, the whole file). Only titles and links are shown; the pages open in your browser.
- **Search Steam** (in **Choose the game…** / **Not the right game?**, only when you press it) sends the game name you typed to `store.steampowered.com` and lists the matches, so you can say which game a program really is. **Search PCGamingWiki**, next to it, sends that name to `www.pcgamingwiki.com` and lists its pages (an original and its remaster are separate pages). Nothing else is sent.
- **Game covers from the stores** (Settings, off by default) shows each game's own picture on its cover in the Games tab. Steam games use the picture Steam already keeps on your PC first: the app reads it from your Steam folder (`appcache\librarycache`), only while the setting is on, and nothing is loaded for it; otherwise the app asks `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (Epic games), `api.gog.com` (GOG games) or `store.steampowered.com` (any other game, only when a Steam game has the same name, spaces, dashes and ™ marks aside, so "Forza Horizon5" finds "Forza Horizon 5" but never one of its add-on packs; if the name is off, **Rename** the game and it is looked for again; a program with a short name, like `PWAAT.exe`, is also looked for by the name of its own folder, "Phoenix Wright Ace Attorney Trilogy", but a helper program in a game's folder never takes that game's cover). A picture that is another game's: right-click the cover → **Wrong cover**, and the letters show instead (**Look for its cover again** undoes it). Only the game's store number or name is sent, nothing about you or your PC. A picture you choose yourself (right-click a cover → **Cover picture…**) stays on your PC and is never sent. **Find a cover by name…** in the same menu works with the switch on or off: you type a name and press Search (the name goes to `store.steampowered.com`, nothing else), pick the game in the list (its small pictures load from `steamstatic.com`), and its cover is downloaded once from `steamstatic.com` and kept on your PC as that game's own picture. It changes the cover only, not which game the app takes it for.
- **Game settings: Look up where a game keeps its settings on PCGamingWiki** (Settings, off by default): when on and you press the look-up, only the game's name goes to `pcgamingwiki.com`; the answer is the list of places the wiki names, shown as "would be here" when they aren't on this PC.
- **Check for new fixes** (on a report, only when you press it) downloads one file, `fixes.json`, from this repository through `raw.githubusercontent.com`. Nothing is sent. The file holds texts, links and the names of fixes the app already has; it can't add a change to your PC that the app doesn't already offer.
- **Explain with AI** (optional; it starts at Off, and nothing is sent until you choose an AI and press **✨ Explain**) sends the text of that one report only to the AI chosen in **Settings → AI**, with your own key:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. Its list of models is read from `openrouter.ai/api/v1/models` when you open that choice (nothing about you is sent with it). **Free models are run by providers that may keep what you send or train on it**; the app says so beside the choice, and your OpenRouter account's **Settings → Privacy** can turn those providers off.
  - **Other service:** only the address you type (it must start with `https://`, or `http://` for a service on your own PC); the app adds `/chat/completions` to it. Nothing is sent anywhere until you type one.
  - **On this PC (Ollama):** `127.0.0.1` only: nothing leaves the PC.
  - Your key is kept encrypted on your PC (for your Windows account) and goes only to the address of the AI it belongs to. **Test** sends one word ("Reply with the single word OK").
- **Explain each report by itself** (optional, off by default) does the same as pressing **Explain**, by itself, the first time a crash report is opened: that report's text goes to the AI you set up (the AI chosen in Settings → AI). Reports of games that closed normally are left alone.
- **Ask about it** (on the PC tab, only when you press **✨ Ask**) sends your question, with what the app found and suggested for that one problem (for an internet drop: the network card's name, driver and settings), to the same AI (the one chosen in Settings → AI, at its address above). A long answer can take up to 3 requests for one question (when an answer reaches the length limit, the app asks it to carry on, at most twice); each request counts on your own key. **✨ Ask AI about this game** (on the Games tab, for a game with problem reports, only when you press **Ask** in its window) sends that game's name, its last 6 problem reports (what the app found in each: its title and why, the findings, the facts, the module it stopped in, the log lines that matter and Windows' error events), the Windows fixes for it that are on (with the problem-report counts before and since each one the app turned on) and how many times it closed normally since, to the same AI. User and PC names are taken out first. The last answer is kept on your PC for that game. Up to 3 requests, as above. **Report it** only opens this page's issue form in your browser; nothing is posted until you post it.
- **✨ Look it up** (on the PC tab, for a program in the processor and memory lists, only when you press it) sends that program's name, what its file says about it (what it is, its maker, version, folder, who signed it and how many copies run), how much it uses and how busy the PC is now to the same AI. **✨ Look them all up** sends the names in both lists with each one's maker, signer and folder, and how much each uses. User and PC names are taken out first. Up to 3 requests, as above. The last answers are kept on your PC. **Search the web** in the same window opens Google in your browser with the program's name.
- **Find fixes on the web** (on a report, only when you press it; needs Claude, or OpenRouter with **Let "Find fixes" search the web through OpenRouter** on, also off by default) sends that one report to your own AI, which searches the web for fixes: the game, the error, what the report page shows (the numbers, things to try, fixes you turned on and how they did, what else was running) and, from each log the app collected, every error line and the last 50 lines (at most about 14,000 characters of logs). Your Windows user name and PC name are replaced with `*` before anything is sent. It goes to `api.anthropic.com` (Claude) or `openrouter.ai` (OpenRouter) only.
- **Temperatures from LibreHardwareMonitor** (only if you run it): the app reads the processor's, the memory's and the motherboard's temperatures from LibreHardwareMonitor's own web server on your PC (`127.0.0.1:8085`), because Windows can't give them without a driver. Nothing leaves the PC, and nothing is asked for while it isn't running (it looks again every 2 minutes).
- **Readings from MSI Afterburner** (only with the switch **Use readings from a monitoring tool that is already running** on; it is off by default, and only if you run MSI Afterburner): the app reads the block of readings MSI Afterburner shares on your PC (its shared memory, read-only) and uses it only for a reading it couldn't get itself: the graphics card's load, temperature, video memory and power (this is how AMD and Intel cards get them), and the processor's load and temperature. Its other readings (fan speeds, voltages, clocks, frame rate…) are listed under the tile they belong to, by the tool's own names. Nothing leaves the PC, nothing is started or installed, and MSI Afterburner's settings are not touched. Idea: B.K.
- **Temperatures in Celsius, Fahrenheit or Kelvin**: Settings → PC and internet → **Show temperatures in** (Celsius by default; a report's temperature graph stays in °C).
- **Where a reading comes from** is written beside it: click the Processor, Memory or Graphics card tile on the PC tab, and each value ends with its source (Windows, the graphics driver's own tool, LibreHardwareMonitor or MSI Afterburner). A **Sources** list under them shows every source that has a value right now; with two or more, you click the one the tile should show (kept in the app's settings; **Default** undoes it).

## Checking it yourself

Nothing here is hidden or scrambled: the files in the downloads are these files, as they are. You can open the .exe with 7-Zip, or run the AppImage with `--appimage-extract`, and compare.

- **The code** is in `desktop/` (the app itself), `web/` (the screens), `desktop/win-reader.js` (the part that asks Windows for the process list, the event log and the hardware; see "How it talks to Windows" above) and `desktop/linux-helper.js` (the same for Linux).
- **Check a download's SHA-256.** The release notes list the SHA-256 of each file (GitHub shows it too, next to each file on the release page). On Windows, in PowerShell:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

  On Linux: `sha256sum aGoldenDiagnose.AppImage`. The two must be the same.
- **The downloads are built here, in the open.** Each release is made by GitHub's own machines from the code in this repository: see the **Actions** tab. The release notes give the SHA-256 of each file and a link to the run that built it. Each release is first made as a **draft**: its files are scanned and tested, and only then is it published by hand. The app's Check for updates only ever sees published releases.
- **Each download carries a signed attestation.** GitHub signs a record saying exactly which build run, from which commit of this repository, made each file. With the [GitHub command-line tool](https://cli.github.com) you can check a download yourself:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

  (or `aGoldenDiagnose.AppImage`). If the file was changed in any way after it was built here, the check fails.
- **Virus scans:** when the release notes list VirusTotal links, `aGoldenDiagnose.exe`, the AppImage and `aGoldenDiagnose-windows.zip` were sent there right after they were built, and the links show what about 70 antivirus engines think of them.
- **No log server, no hidden upload.** The app's own log stays on your PC. The only places it connects to are listed above, under "What it sends over the internet".
- **Build it yourself on Windows,** with Node.js 22:

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

  The result is `desktop\dist\aGoldenDiagnose.exe`.
- **Build it yourself on Linux,** with Node.js 22:

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

  The result is `desktop/dist/aGoldenDiagnose.AppImage`.

## Removing it

**Windows:** the simplest way is **Settings → Danger zone → Uninstall**: it puts the **Fixes you can undo** back, takes the app out of starting with Windows and the Start menu, deletes its settings in `C:\Users\<you>\aGolden\aGoldenDiagnose`, and then tells you where `aGoldenDiagnose.exe` is so you can delete it. Your reports (its `Files` folder) stay unless you tick **Also delete my saved files** in the pop-up; a folder you picked yourself for the reports always stays. By hand: turn the fixes off first (**Undo** on a report, or remove the values listed under **Fixes you can undo** above), turn off **Start with Windows** and **Keep alive** if they're on, quit it (right-click its icon next to the clock → Quit), then delete `aGoldenDiagnose.exe` and `C:\Users\<you>\aGolden\aGoldenDiagnose` (or uninstall it from [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)).

**Linux:** **Settings → Danger zone → Uninstall** deletes its settings in `~/aGolden/aGoldenDiagnose` and its autostart and menu entries, and tells you where the AppImage is; your reports stay unless you tick the box. By hand: turn off **Start when I sign in**, **Keep alive** and **Show in the applications menu** if you had turned them on, remove the launch option from your games in Steam if you used it, quit it from its tray icon, delete the AppImage and `~/aGolden/aGoldenDiagnose` (and `~/.local/share/aGoldenDiagnose/agd-run.sh`, if it's still there from an older version).

## Notes

- **No sync in this copy.** This copy has no sync and no way to sign in to a sync server. Versions up to 1.118 showed a Claude switch in Settings by mistake (it belongs to the owner's own copy); it never did anything here (nothing was sent), and this page wrongly described sync until 1 December 2026.
- Windows 10 and 11, 64-bit. Linux, 64-bit, with systemd (most distributions) for the system-log readings.
- Graphics-card temperature and power readings need an NVIDIA card on Windows, or MSI Afterburner running with the switch for it on (any card); on Linux they also work on AMD cards. The rest works on any.
- Hiding your names when exporting replaces your user name, your home folder's name and your PC's name wherever they appear (names shorter than 3 letters are left alone, since they would match ordinary words). Other things a game writes in its own logs, like an in-game player name, stay as they are: look through the .zip before sending it if that matters to you.
- The tray icon on Linux needs a desktop that shows tray icons (KDE, Cinnamon, Xfce do; GNOME needs the AppIndicator extension).
- **Steam Deck:** use it in Desktop Mode. In Game Mode there's no tray and no window to switch to; the Steam launch option still records each run, and the report is made the next time you open the app in Desktop Mode.
- **Steam installed as a Flatpak:** Steam can't see the launch-option script until you allow it once: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Graphics use per game: NVIDIA cards through `nvidia-smi`; AMD and Intel cards through the kernel's own per-program counters (no extra tool needed).
- This is a hobby project, provided as it is, with no warranty. It is not affiliated with any game, launcher or hardware maker.
- Found a problem? Open an issue on this repository (the form reminds you to keep personal details out of it). Found a security problem? Please report it privately, as [SECURITY.md](.github/SECURITY.md) explains. In the app: **Settings → Suggest or report a bug** (it opens this page; the app itself sends nothing).

## What changed

Every version and everything that changed in it is in the [changelog](CHANGELOG.md). Each release also lists the files that changed and links to the exact differences.

## Licence

MIT: see [LICENSE](LICENSE).
