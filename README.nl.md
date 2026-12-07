<!-- source-sha256: 1a710c462b05b30683a942d5459c49ca907e333beb1240f0e82d1d74d221e9f2 -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenDiagnose

Een app voor Windows en Linux die je games, je PC en je internetverbinding in de gaten houdt en alles over een crash of een dip verzamelt in één rapport dat je kunt lezen.

Het is gratis en open source: de code in deze repository is precies waaruit de downloads zijn gebouwd, dus iedereen kan controleren wat het doet voordat je het uitvoert.

> [!WARNING]
> **Gebruik je het verkeerd, dan kan dit het gedrag van Windows of je internetverbinding veranderen.** Het meeste leest alleen,
> maar de **⚡ … voor mij** knoppen veranderen Windows-instellingen (de instellingen van de netwerkkaart) en crashdumps kunnen worden
> ingeschakeld voor een game. Elke netwerkreparatie heeft een **Ongedaan maken**. Gebruik één reparatie tegelijk en druk op **Ongedaan maken** als iets erger wordt.

## Speciale dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): hersenen, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): hersenen, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): hersenen, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): hersenen, testen & ideeën

## Voorbeeld

| Je spellen | Een crashrapport |
|---|---|
| [![Het tabblad Spellen](screenshots/games.png)](screenshots/games.png) | [![Een crashrapport: wat er gebeurde, wat je kunt proberen, oplossingen die je ongedaan kunt maken, het bewijs](screenshots/report.png)](screenshots/report.png) |
| **Alle rapporten: crashgeschiedenis, patronen, de lijst** | **PC en internet (met "Bekijk mijn PC" en "Bekijk mijn internet" ingeschakeld)** |
| [![Alle rapporten](screenshots/reports-all.png)](screenshots/reports-all.png) | [![Het PC tabblad](screenshots/pc.png)](screenshots/pc.png) |
| **Instellingen (alles begint hier)** | **Controleer op updates** |
| [![Het Instellingen tabblad](screenshots/settings.png)](screenshots/settings.png) | [![Het updatescherm](screenshots/update.png)](screenshots/update.png) |

| Kies het spel: Zoek Steam | Kies het spel: Zoek PCGamingWiki |
|---|---|
| [![Welk spel is dit? na Zoek Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Welk spel is dit? na Zoek PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

De spellen en de PC's op deze afbeeldingen zijn verzonnen voor het voorbeeld.

## Wat het doet

- **Gamecrashes.** Je kiest de games die je wilt volgen. Wanneer een van hen zelf sluit, vastloopt of met een fout afsluit, verzamelt de app de logbestanden en crashdumps van dat spel en wat het systeem op dat moment heeft vastgelegd in een rapport, met de waarschijnlijke oorzaak bovenaan. Rapporten kunnen worden geëxporteerd als een .zip om naar iemand te sturen die kan helpen.
- **PC- en internetmonitor.** Processor, geheugen, videokaart, schijven en verbinding, live weergegeven. Wanneer er iets misgaat (geheugen bijna vol, videokaart te heet, verbinding valt weg) wordt dit met de tijd vastgelegd.
- **Gezondheidscheck.** Een overzicht van de gebruikelijke oorzaken van problemen: fouten in het systeemlogboek, vrije ruimte, drivers, geheugen.
- **Patronen.** Het tabblad Rapporten bekijkt de rapporten ook samen: hetzelfde spel dat steeds opnieuw faalt, hetzelfde driverbestand in de crashes van verschillende games, of meerdere games die binnen enkele minuten van elkaar falen (wat wijst op de PC, niet de games).
- **Oplossingen van het web.** Een rapport heeft knoppen die op het web zoeken naar dat spel en die fout.
- **Een rapport delen.** Exporteer het als een .zip; je kunt ervoor kiezen om je gebruikersnaam en de naam van je PC in elk bestand van de .zip te vervangen door sterren (het rapport dat op je PC is opgeslagen, blijft ongewijzigd).
- **Hulp vragen op Discord.** **Kopieer voor Discord** plaatst een korte versie van het rapport op het klembord (met je gebruikers- en PC-naam verborgen), klaar om te plakken.
- **Crashgeschiedenis.** Het tabblad Rapporten toont welke games de meeste problemen hebben gehad de laatste tijd, en voor één game: hoeveel, de laatste 7 en 30 dagen, hoe lang het meestal draait voordat het faalt, de soorten problemen en één balk per week voor de laatste 12 weken.
- **Oplossingen die je kunt ongedaan maken** (Windows). Op een rapport kun je wijzigingen één voor één proberen, met een zoekfunctie. Alleen voor dat spel: fullscreen-optimalisaties uitschakelen, de krachtige videokaart, uitvoeren als administrator (het geeft het spel volledige toegang tot je PC, Windows vraagt dit elke keer bij het opstarten, en sommige games of anti-cheats weigeren om op die manier te draaien), het spel doet zijn eigen high-DPI-scaling, Auto HDR uitschakelen, optimalisaties voor venstergames uitschakelen, Windows 8 of Windows 7-compatibiliteitsmodus. Voor elk spel: Xbox Game Bar's achtergrondopname uitschakelen, de captures uitschakelen, de controller's Xbox-knop opent het niet meer, Game Mode uitschakelen, variabele refresh rate voor venstergames uitschakelen, en Windows' High performance-energieplan. Niets verandert totdat je op **Inschakelen** drukt; **Ongedaan maken** zet precies terug wat er was, en Reset en Uninstall in de Gevaarzone maken ze eerst allemaal ongedaan. Elke oplossing die de app heeft ingeschakeld, toont de probleemrapporten van de 7 dagen ervoor en erna, geteld van je eigen rapporten op je PC, en de rapporten die hebben geholpen, worden eerst weergegeven.
- **Start een game in een venster.** Voor games die zijn gebouwd op Unity, Unreal Engine of Source, toont een rapport de opstartoptie die dat spel in een venster of randloos start, om te plakken in de launcher. De app herkent de engine van de bestanden naast het spel; het verandert zelf niets.
- **Bekende problemen en patches voor een game.** Op een rapport is er een knop voor elke site, gevraagd alleen wanneer je erop drukt: [PCGamingWiki](https://www.pcgamingwiki.com) (de titels van de fix-secties van het spel, die elk de wiki openen), Steam (het laatste nieuws en de patch-notities van het spel; één van de 3 dagen voor het probleem wordt aangewezen), en op Linux [ProtonDB](https://www.protondb.com) en [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Daaronder staat **Meer dingen om te proberen**: de eigen fix-lijst van de app, die **Controleer op nieuwe fixes** bijwerkt vanaf deze pagina zonder een nieuwe versie van de app.
- **Niet het juiste spel? Kies het zelf.** De app noemt een spel op basis van de bestandsgegevens van het programma, wat de naam van een andere editie kan zijn. **Kies het spel…** bij een spel, of **Niet het juiste spel?** op een rapport, stelt de naam ervan in en, indien gewenst, welk spel het is: **Zoek Steam** en **Zoek PCGamingWiki** (elk alleen wanneer je erop drukt) tonen de overeenkomsten voor de naam die je hebt getypt, of je plakt de Steam-link of het nummer van het spel. De naam wordt gebruikt voor de rapporten en zoekopdrachten van dat spel, het Steam-nummer voor de patch-notities en de PCGamingWiki-pagina voor die knop op een rapport.
- **Snelle oplossingen op een rapport.** **Verifieer de bestanden van het spel** vraagt de launcher van het spel om de bestanden te controleren: Steam controleert ze zelf, de Epic Games Launcher opent zijn eigen verificatie, GOG Galaxy opent de pagina van het spel, en voor Battle.net, de EA-app, Ubisoft Connect en de Xbox-app staat er waar hun reparatie is; **Wis shader-caches…** wist de shader-caches van de videokaart en de Steam-cache nadat het je hun grootte heeft laten zien (ze worden automatisch herbouwd).
- **Driverwijzigingen.** Het tabblad Rapporten wijst erop wanneer problemen begonnen na een update van de videokaartdriver of het systeem.
- **Internetonderbrekingen onderzocht.** Na een onderbreking leest de app de naam, driver en instellingen van de netwerkkaart en geeft aan wat je kunt proberen. Een **… voor mij**-knop wijzigt één instelling van de kaart voor je (Windows vraagt eerst), en **Ongedaan maken** zet het terug. Het **uitvalrapport** geeft elke onderbreking met de tijd en duur weer, klaar om naar je provider te sturen.
- **Wat je hebt gewijzigd.** Noteer wat je zelf hebt gewijzigd (bijvoorbeeld "nieuwe Cat 6-kabel"), naast de wijzigingen die de app voor je heeft aangebracht, met het aantal onderbrekingen per dag voor en na elke wijziging, zodat je kunt zien of het heeft geholpen.
- **Uitleg met AI (optioneel).** Een rapport of een probleem kan worden uitgelegd door de AI die je kiest in Instellingen → AI, altijd met je eigen sleutel: Claude, OpenRouter (gratis modellen gemarkeerd), elke OpenAI-compatibele service, of een lokaal AI-model op je PC. **Vraag erover** stelt een vraag over één probleem op het tabblad PC. **Leg elk rapport afzonderlijk uit** legt een nieuw crashrapport uit de eerste keer dat je het opent. Deze zijn allemaal uitgeschakeld totdat je ze instelt.
- **AI blijft uit het zicht totdat je het wilt.** Instellingen → AI → **Toon AI-functies** start uit: totdat je het inschakelt, wordt er nergens in de app iets over AI weergegeven (geen Uitleg- of Vraagknoppen, geen AI-instellingen), elke AI-instelling is uitgeschakeld en er wordt nooit iets naar een AI gestuurd. Het uitschakelen schakelt ook de AI-instellingen uit.
- **Lange lijsten blijven overzichtelijk.** Elke lijst die lang kan worden, heeft een zoekvak en alles wat zich ophoopt, kan worden verworpen, verborgen of gearchiveerd.
- **"Gemaakt met" link (standaard uitgeschakeld).** Een vinkvak **Voeg een "Gemaakt met" link toe** staat naast **Kopieer de samenvatting** en **Kopieer voor Discord** op een rapport. Wanneer aangevinkt, eindigt de gekopieerde tekst met een lege regel en `Gemaakt met aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`. Er wordt niets anders toegevoegd en er wordt niets verzonden; de app onthoudt je keuze op deze PC.
- **Updates die je kiest.** **Controleer op updates** staat bovenaan. De app controleert nooit vanzelf, tenzij je **Instellingen → Controleer op updates wanneer de app opent** inschakelt (standaard uitgeschakeld). Wanneer er een nieuwe versie beschikbaar is, verandert de knop in **Update naar v…**. **Instellingen → Updates** heeft ook **Forceer update**, die de nieuwste versie opnieuw installeert, zelfs als het de versie is die je al hebt (handig als een update vastloopt). **Instellingen → Updates → Installeer direct wanneer ik op Controleer op updates druk** (standaard uitgeschakeld): aan, een controle die je start, gaat rechtstreeks naar het scherm **Akkoord en bijwerken** voor de versie die het heeft gevonden; uit, het toont alleen wat het heeft gevonden en wacht op **Update naar v…**.
- **Jouw uiterlijk.** Donker, Licht of AMOLED-thema, tekstgrootte en minimaliseren of sluiten naar het systeemvak.
- **Startinstellingen.** De eerste keer dat je het opent (en één keer na een update), gaat een korte instelling door elke instelling, één scherm per keer, allemaal uitgeschakeld totdat je ze inschakelt. **Sla de startinstellingen over** laat alles uitgeschakeld; **Instellingen → Startinstellingen → Voer de startinstellingen opnieuw uit** voert ze opnieuw uit.
- **Vraag voordat je afsluit** (standaard uitgeschakeld): de X en **Sluit af** vragen eerst. De vraag heeft een vakje **Niet nogmaals vragen**: het aanvinken en drukken op **Sluit af** schakelt deze instelling opnieuw uit.
- **Instellingen → Gevaarzone** (ingeklapt totdat je het opent): **Reset de app**, **Verwijderen** en **Verwijderen en de instellingen verwijderen**. Elke knop moet 3 keer worden ingedrukt, waarna de app één keer vraagt en precies laat zien wat er wordt verwijderd. Bestanden die je ermee hebt opgeslagen, blijven behouden.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: Engels, Français (handmatig vertaald), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 en 繁體中文. De overige 13 zijn vertaald met een lokaal AI
model en daarna gecontroleerd: enkele regels kunnen in het Engels blijven staan of wat stijfjes lezen. Correcties zijn welkom (open een issue).

De Start-installatie vraagt eerst (Hetzelfde als Windows, of een taal). **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt
inklappen, met een zoekvak (op de naam van de taal zelf, de Engelse naam of de code). Alle tekst bevindt zich in de app zelf
(`web/lang/`): er wordt niets online vertaald en niets gedownload. Crashrapporten, kopieën en AI-antwoorden volgen de
taal; spel-logs en berichten van Windows blijven zoals ze zijn.

## Download en uitvoeren

Alles staat **uitgeschakeld** op beide systemen: elke schakelaar in **Instellingen** staat uit de eerste keer dat je het opent, inclusief het bewaken van je PC, je internet en je games, notificaties, opstarten met Windows, actief houden, de tray-opties, de AI-opties en **Controleren op updates wanneer de app opent**. (De paar instellingen die waarden zijn, zoals wanneer geheugen als bijna vol wordt beschouwd, starten met een redelijke waarde maar doen niets totdat je het bewaken inschakelt.) Open **Instellingen** en schakel in wat je wilt.

**Windows 10 en 11 (64-bit)**

1. Download **aGoldenDiagnose.exe** van de [laatste release](../../releases/latest).
2. Voer het uit vanaf elke map die je wilt (Downloads, Bureaublad, een USB-stick…). Er is niets te installeren en je kunt de
   .exe later naar een andere locatie verplaatsen: het blijft werken.

Waar de .exe zich ook bevindt, alles wat de app bewaart komt in één map: `C:\Users\<you>\aGolden\aGoldenDiagnose`:
de instellingen in `Settings` en de rapporten in `Files` (tenzij je een andere map kiest in Instellingen). Er is geen helper
programma: sinds 2.0 vraagt de app Windows zelf (een eerdere versie's `bin\agd-helper.exe` wordt verwijderd de eerste keer dat 2.0
of later start). (De app zelf, zoals elke one-file app gebouwd met Electron, pakt zijn eigen programmabestanden uit in
`%LOCALAPPDATA%\Temp\aGoldenDiagnose` elke keer dat hij wordt geopend; niets van jou wordt daar bewaard.)

Updaten vanaf een eerdere versie verplaatst de instellingen één keer van `%APPDATA%\aGoldenDiagnose` naar die map (de oude
map wordt pas verwijderd nadat de kopie is gecontroleerd). Je instellingen en rapporten worden bewaard. (Een kopie van de oude editie,
1.78 tot 1.118, werkt zichzelf bij naar het enkele .exe via `aGoldenDiagnose-windows.zip` op de releasepagina; die zip
bevat het .exe en een onschuldig placeholder-bestand genaamd `agd-helper.exe` (een paar woorden tekst, geen programma), en het enkele .exe ruimt de oude
map op bij de eerste keer uitvoeren. Een kopie die is bijgewerkt met versie 1.119 tot 1.146 kan nog steeds een `resources` map naast
de .exe hebben, met `app.asar` en `elevate.exe` erin: niets gebruikt ze, verwijder die map handmatig. Nieuwe downloads hebben de zip nooit
nodig.)

Of installeer het via [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), dat de aGolden apps op Windows installeert en bijwerkt (het plaatst aGoldenDiagnose.exe in `C:\Users\<you>\aGolden\aGoldenDiagnose`; je instellingen en rapporten worden bewaard). Het toont alleen wat het heeft gevonden wanneer je op **Controleren op updates** drukt, en installeert niets totdat je op **Bijwerken** drukt.

Windows kan de eerste keer de melding "Windows heeft je PC beschermd" weergeven, omdat het bestand geen betaalde handtekening heeft. Kies **Meer informatie → Desondanks uitvoeren**.

**Hoe het met Windows communiceert (geen helperprogramma).** Alles wat aGoldenDiagnose van Windows nodig heeft, wordt door de app zelf
gevraagd, vanuit de eigen code, via de eigen functies van Windows (dezelfde die Taakbeheer en de Gebeurtenisweergave gebruiken), met de
kleine open-source bibliotheek [koffi](https://koffi.dev) (MIT licentie) die de app in staat stelt deze aan te roepen. Er wordt geen ander programma naar schijf
geschreven of uitgevoerd. Die code is [`desktop/win-reader.js`](desktop/win-reader.js), één bestand dat je kunt lezen; het wordt uitgevoerd als een tweede
exemplaar van de eigen .exe van de app, gestart door de app.

- **Wat het doet:** het observeert games van buitenaf, net zoals Taakbeheer (of het spel draait, hoeveel processor,
  geheugen en grafische kaart het gebruikt, of het venster reageert, hoe het is geëindigd), leest het Windows-gebeurtenislogboek over een crash,
  vindt en kopieert de game-logboeken en crashbestanden naar het rapport, leest temperaturen en de status van de netwerkkaart voor
  het tabblad PC, leest wat **Check my PC** bekijkt (stations, geheugen, Windows Update, Windows Security, het energiebeheerschema,
  de instellingen van de netwerkkaart en de vermeldingen in het gebeurtenislogboek, en voor games: of de Microsoft Visual C++ runtimes en de oudere DirectX-bestanden zijn geïnstalleerd, de time-out instellingen van de grafische kaart, GPU scheduling, Memory integrity, Game Mode en Game Bar's achtergrondopname, uitgelezen uit het register, de stopcode bovenaan elke blue-screen dump in C:\Windows\Minidump wanneer Windows het toestaat om te lezen, en de installatiedata van programma's, stuurprogramma's en Windows-updates van de afgelopen 60 dagen, om te zien wat er veranderd is vlak voordat crashes begonnen; Vraag ernaar (Claude) krijgt alleen het aantal, nooit de namen. Het rapport toont programma's en updates die de afgelopen 60 dagen zijn geïnstalleerd: controleer dit voordat je het deelt.), en opent Windows' eigen tools (Apparaatbeheer en dergelijke) wanneer je op hun knoppen drukt.
- **Wat het aan de praat kan krijgen:** alleen aGoldenDiagnose. De app start het en communiceert ermee via zijn eigen private
  pipe (de standaardinvoer); geen ander programma kan hiernaar schrijven, en het opent geen netwerkpoort, geen named pipe en geen
  bestand om opdrachten te ontvangen.
- **Wat het nooit doet:** het injecteert niets in games of leest hun geheugen, downloadt niets en stuurt niets ergens heen. De enige programma's die het start zijn NVIDIA's eigen `nvidia-smi` (voor de temperatuur van de grafische kaart, als
  je die hebt), Windows' tools wanneer je op hun knoppen drukt, Windows PowerShell voor de gevallen hieronder, en
  aGoldenDiagnose opnieuw als **Keep alive** is ingeschakeld (en alleen een bestand waarvan de eigen details aangeven dat het aGoldenDiagnose is).
- **Geforceerd sluiten** (aangeboden wanneer je een tweede kopie opent terwijl er al een open staat): als de open kopie als administrator draait en Windows weigert deze te sluiten, verschijnt er een pop-up die dit aangeeft en eerst om bevestiging vraagt. Pas na **Ja** start de app één keer Windows PowerShell, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en sluit die kopie; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.
- **Waar Windows PowerShell wordt gebruikt** (Windows' eigen, verborgen, nooit op een timer op de achtergrond): wanneer je **Check my PC** drukt, de pagina van de netwerkkaart opent, of een rapport controleert wat games nodig hebben (om Windows' beheergegevens te lezen:
  de status van stations, geheugen, Windows-updates, Windows Security, de instellingen van de netwerkkaart); in de twee stappen die om beheerdersrechten vragen, pas nadat je erop hebt gedrukt (Windows vraagt elke keer eerst): **Diepgaande controle (als administrator)** en
  de **⚡ … voor mij** knoppen van de netwerkkaart (en hun **Ongedaan maken**); en wanneer je Windows' crashdumps aan of uitzet voor één
  game, die Windows' eigen instelling schrijft via Windows' `reg.exe`, als administrator (Windows vraagt eerst), met alleen een
  eenvoudige gamenaam en een map.

**Linux (64-bit)**

1. Haal **aGoldenDiagnose.AppImage** op van de [laatste release](../../releases/latest).
2. Maak het uitvoerbaar en start het: rechtsklik erop → Eigenschappen → "Sta toe dat het bestand als programma wordt uitgevoerd", of in een terminal `chmod +x aGoldenDiagnose.AppImage` en dan `./aGoldenDiagnose.AppImage`. Er hoeft niets te worden geïnstalleerd.

Als het niet start, kan het zijn dat FUSE 2 ontbreekt op je systeem, wat AppImages gebruiken (op Ubuntu 22.04 en nieuwer: `sudo apt install libfuse2`, of `libfuse2t64` op 24.04). Het vraagt nooit zelf om beheerdersrechten.

## Wat alleen als administrator werkt

Alles werkt zonder beheerdersrechten. Als administrator (rechtsklik → Uitvoeren als administrator, of de **Als administrator uitvoeren** schakelaar op de kaart van aGoldenHub), doet aGoldenDiagnose dit zonder dat Windows telkens om toestemming vraagt (zonder dit, vraagt de eigen prompt van Windows eerst, telkens):

- **Crash dumps** aan of uit zetten voor een spel.
- De **status van de schijf** (slijtage, temperatuur, fouten).
- De **⚡ … voor mij** oplossingen van de netwerkkaart (en hun **Ongedaan maken**).

## Wat het op je PC aanraakt

**Windows**

| | |
|---|---|
| **Leest** | De lijst met actieve programma's (om een gestart en gestopt spel te detecteren), de log- en crash-dumpbestanden in de mappen van de spellen die je bekijkt, het Windows-gebeurtenislogboek en hardware-uitlezingen (processor, geheugen, grafische kaart, schijven en hun temperatuursensoren, netwerkadapters en de driver en energiebesparende instellingen van de netwerkadapter na een internetonderbreking, alles alleen-lezen). |
| **Schrijft** | Alles in één map, `C:\Users\<jouw gebruikersnaam>\aGolden\aGoldenDiagnose`: de rapporten en logs in `Files` (of `Documents\aGolden\aGoldenDiagnose\Files` of `Documents\aGoldenDiagnose`, als een eerdere versie ze daar al bewaarde: er wordt niets zelfstandig verplaatst), de instellingen in `Settings` (eens verplaatst vanuit `%APPDATA%\aGoldenDiagnose`), je Claude-sleutel (als je die toevoegt) versleuteld voor je Windows-account (DPAPI) in `Settings\vault.json`, nooit in platte tekst, en een rapport dat je exporteert als een .zip, of een uitvalrapport dat je opslaat als een .txt, in `Exports` naast de rapporten (of `Downloads\aGoldenDiagnose` als die map nog bestanden bevat). Wanneer je op **Bijwerken** of **Geforceerd bijwerken** drukt, downloadt het de nieuwe versie en vervangt het zijn eigen .exe-bestand daarmee. Terwijl **Bekijk mijn PC** is ingeschakeld, bewaart het ook de laatste twee minuten aan uitlezingen (processor-, grafische kaart- en geheugengebruik en temperaturen, en tot 5 meest actieve programmanamen) in `last-readings.json` in de instellingenmap, zodat een plotselinge uitschakeling na het opnieuw opstarten kan worden verklaard; het uitschakelen van **Bekijk mijn PC** verwijdert dat bestand. Niets anders. |
| **Een bericht van aGoldenHub** | Alleen als je [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) gebruikt en op deze app klikt terwijl deze al open is, en Windows de Hub niet toestaat het venster zelf te verhogen (de app zit in het systeemvak): de Hub schrijft `C:\Users\<jouw gebruikersnaam>\aGolden\aGoldenDiagnose\Settings\raise.txt`, met een tijdstempel en niets anders. De app zoekt naar dat bestand ongeveer twee keer per seconde, verwijdert het en brengt zijn venster naar de voorgrond. Als de app het niet heeft opgepikt na ongeveer een seconde, verwijdert de Hub het zelf; de app verwijdert ook een achtergebleven bestand bij het opstarten. Er wordt niets uit de aantekening gelezen en er gaat niets online. `quit.txt` werkt op dezelfde manier: aGoldenHub laat het achter voordat het de app bijwerkt of sluit, en een tweede kopie van deze app laat het achter wanneer je **Geforceerd sluiten en deze openen** kiest; de open kopie verwijdert het en sluit op de normale manier. |
| **Wijzigingen aan Windows** | Geen, tenzij je op **Inschakelen** drukt op een van de **Herstelopties die je kunt ongedaan maken** (hieronder), of **Opstarten met Windows** of **Actief houden** inschakelt, wat de app toevoegt aan de programma's die starten wanneer je aanmeldt (de normale Windows-manier, geen geplande taak of service). Het uitschakelen verwijdert het weer. Met **Actief houden** ingeschakeld, starten de app en zijn kleine helper elkaar opnieuw op als er een van beide wordt beëindigd. De **Crash dumps…**-knop op een spel, als je die gebruikt, vraagt Windows (eenmaal, met een beheerdersprompt) om een kleine crash dump voor dat spel te bewaren; het opnieuw indrukken schakelt dat uit. De **… voor mij**-knoppen onder een internetonderbreking, als je er op drukt (tweemaal) en akkoord gaat met de beheerdersprompt van Windows, wijzigen die ene instelling van je netwerkkaart naar een van de keuzes die de kaart zelf aanbiedt; **Ongedaan maken** onder **Wat je hebt gewijzigd** zet het terug. De **Windows-sneltoetsen** op het tabblad PC openen alleen de eigen tools van Windows (zoals Apparaatbeheer); ze veranderen niets zelfstandig. |
| **Beheerdersrechten** | Niet nodig. Alleen de optionele **Diepgaande controle (als beheerder)** en **Crash dumps…**-knoppen vragen erom, eenmaal per keer, en alleen wanneer je erop drukt. |
| **Spelbestanden** | Nooit gewijzigd. Het leest alleen logs en crash dumps. Het raakt het geheugen van een spel of de anti-cheat niet aan. **Controleer de bestanden van het spel** vraagt alleen de launcher van het spel om ze te controleren (de launcher voert de controle uit). Van welk spel een spel afkomstig is, wordt gelezen uit de bestanden die de launchers zelf bijhouden (Epic's installatiemanifesten in `C:\ProgramData\Epic`, een GOG-spel's `goggame-<id>.info`, `.build.info`, `__Installer`, `uplay_install.state`, de XboxGames / WindowsApps-mappen). |
| **Herstelopties die je kunt ongedaan maken** | Alleen wanneer je op **Inschakelen** drukt op een rapport, en alleen in je eigen Windows-instellingen (HKCU, geen beheerder): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (één woord op de .exe-regel van dat spel: fullscreen-optimalisaties uit, uitvoeren als beheerder, hoge-DPI-schaal door het spel, Windows 8 of 7-compatibiliteitsmodus), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (één instelling op de .exe-regel van dat spel: de krachtige grafische kaart, Auto HDR uit, optimalisaties voor venstergames uit; en op de `DirectXUserGlobalSettings`-regel, variabele verversingssnelheid uit voor elk spel), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (achtergrondopname van de Game Bar), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (opnames van de Game Bar), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 en `AutoGameModeEnabled` = 0 (de Xbox-knop, Game Mode), en het gebruikte energieplan (de app voert de eigen `powercfg.exe` van Windows uit om het te lezen, om High Performance in te stellen, en bij Ongedaan maken om de in gebruik zijnde in te stellen; geen beheerder). Op een regel van een spel kunnen er meerdere van deze staan; het inschakelen of ongedaan maken van een regel wijzigt alleen het eigen woord of de eigen instelling. **Uitvoeren als beheerder** geeft dat spel volledige toegang tot je PC; Windows vraagt dit elke keer bij het opstarten, en sommige spellen of anti-cheats weigeren om op die manier uit te voeren. Wat er eerder was, wordt bewaard in `fixes.json` in de instellingenmap, met het pad van de .exe van elk spel dat is gewijzigd (een pad kan je Windows-gebruikersnaam bevatten); het blijft op je PC en komt nooit in een rapport of export terecht. **Ongedaan maken** zet het precies terug. Resetten of Deïnstalleren (Gevaarlijk gebied) zet ze allemaal eerst terug. |
| **Shader-caches** | Alleen wanneer je op **Shader-caches wissen…** op een rapport drukt en bevestigt: het leegt de shader-caches van de grafische drivers in `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) en `C:\ProgramData\NVIDIA Corporation\NV_Cache`, en de Steam shader-cache van het spel. |

**Linux**

| | |
|---|---|
| **Leest** | Wat Linux publiceert over het uitvoeren van programma's in `/proc` (dezelfde plek waar `top` leest), de log- en crashbestanden van de games die je bekijkt (voor games die via Proton of Wine worden uitgevoerd, binnen de eigen prefix van dat spel), het systeemlogboek via `journalctl` (crashes, de grafische driver, onvoldoende geheugen, hardware- en schijffouten), en hardwaremetingen van `/sys`, `df` en, op NVIDIA-kaarten, `nvidia-smi`. |
| **Schrijft** | Alles in één map, `~/aGolden/aGoldenDiagnose`: de rapporten en logs in `Files` (of `~/Documents/aGoldenDiagnose`, als een eerdere versie ze daar al bewaarde), de instellingen in `Settings` (verplaatst daarheen vanaf `~/.config/aGoldenDiagnose`), en een rapport dat je exporteert als een .zip, of een uitvalrapport dat je opslaat als een .txt, in `Exports` naast de rapporten (of `~/Downloads/aGoldenDiagnose` als die map nog bestanden bevat). Wanneer je op **Update** of **Forceer update** drukt, downloadt het de nieuwe AppImage en plaatst deze in plaats van de oude. Als je de Steam-lanceeroptie gebruikt (hieronder): het script `~/aGolden/aGoldenDiagnose/agd-run.sh`, en een paar kleine bestanden per uitgevoerde game in `~/aGolden/aGoldenDiagnose/runs`, verwijderd zodra het rapport is gemaakt (of na 7 dagen). Terwijl **Bekijk mijn PC** is ingeschakeld, bewaart het ook de laatste twee minuten aan metingen (processor-, grafische kaart- en geheugengebruik en temperaturen, en tot 5 drukste programmanamen) in `last-readings.json` in de instellingenmap; het uitschakelen van **Bekijk mijn PC** verwijdert dat bestand. Niets anders. |
| **Wijzigingen aan het systeem** | Geen, tenzij je **Start bij aanmelden** of **Actief houden** inschakelt, die één klein bestand, `~/.config/autostart/aGoldenDiagnose.desktop`, in je eigen autostartmap plaatsen, of **Toon in het applicatiemenu**, die er één in `~/.local/share/applications` plaatst. Het uitschakelen ervan verwijdert ze. Met **Actief houden** ingeschakeld, start de helper de app opnieuw op als de app wordt beëindigd. |
| **Administratorrechten** | Nooit nodig. Alleen de optionele knop **Diepgaande controle (vraagt om je wachtwoord)**, wanneer je erop drukt, voert `smartctl` uit via het wachtwoordprompt van je systeem (`pkexec`) om de gezondheid van elke schijf te lezen. Het leest alleen. |
| **Gamebestanden** | Nooit gewijzigd. Het koppelt zich niet aan games (geen ptrace), leest hun geheugen niet en raakt hun anti-cheat niet aan. **Controleer de bestanden van het spel** vraagt Steam alleen om ze te controleren. |
| **Shadercaches** | Alleen wanneer je op **Shadercaches wissen…** op een rapport drukt en bevestigt: het leegt `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` en de Steam-shadercache van het spel. |

Linux laat een extern programma niet zien hoe een spel is geëindigd, of of het venster niet meer reageert. De app herkent zelf een crash aan wat het achterlaat: een core dump die is vastgelegd door systemd, een crashrapport in `/var/crash` (Ubuntu, Mint), een regel in het systeemlogboek, de eigen crashbestanden en logboeken van het spel. De Windows-only **Crash dumps…** knop wordt niet weergegeven.

### De Steam launchoptie (Linux, optioneel)

Voor het volledige plaatje, start je een spel via een klein script: **Instellingen → Linux → Kopieer de launchoptie**, en plak deze vervolgens in Steam onder **Eigenschappen → Algemeen → Launchopties**. Het ziet eruit als `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`.

Gebruikte je de launchoptie al voor deze versie? Deze bevond zich in `~/.local/share/aGoldenDiagnose`; de app heeft deze verplaatst en een bestand met twee regels op de oude locatie achtergelaten dat doorverwijst naar het nieuwe script, zodat je spellen blijven starten. Plak de nieuwe launchoptie één keer (Instellingen toont deze), dan kan dat oude bestand verwijderd worden.

- Het rapport bevat dan de **werkelijke exitcode** van het spel (of het signaal dat het beëindigde, zoals een segmentatiefout) en **alles wat het spel heeft geprint** tijdens het uitvoeren, wat vaak aangeeft wat er misging.
- Spellen die op deze manier worden gestart, worden gevolgd, zelfs als **Spellen van mijn launchers zelf volgen** is uitgeschakeld.
- Als aGoldenDiagnose werd gesloten terwijl het spel draaide, wordt het rapport gemaakt de volgende keer dat het wordt geopend.
- Optioneel: **Proton's eigen logboek** (uitgeschakeld tot je het inschakelt) vraagt Proton om zijn gedetailleerde logboek voor die uitvoeringen te schrijven en voegt dit toe aan het rapport. Dit kan een spel vertragen en groot worden.
- Het script is een plat tekstbestand dat je kunt lezen: het start het spel precies zoals Steam heeft gevraagd, noteert wanneer het is gestart en gestopt en de exitcode, en slaat op wat het spel heeft geprint. Het start niets anders en stuurt niets naar ergens toe. Om het te stoppen met gebruiken, verwijder je de launchoptie in Steam.

## Wat het via het internet verzendt

Op zichzelf: niets. Er is geen account, geen tracking en geen "telemetry". Er wordt niets gedownload van het internet wanneer het wordt geopend: de spellingscontrole van Windows is uitgeschakeld, dus er wordt geen spellingwoordenboek gedownload.

**Earlier versions gingen zelf online.** Versies 1.73 en ouder controleerden deze pagina zelf op een nieuwe versie, ongeveer een seconde na het openen (en opnieuw nadat je terugkeerde naar de app na 30 minuten), en op Windows downloadden ze bij het openen een spellingwoordenboek van Google. Er werd niets geïnstalleerd en er werd niets over jou of je PC verzonden, behalve wat elke webverzoek laat zien (je IP-adres en naar GitHub de naam van de app), maar dit gebeurde zonder dat je erom vroeg. Versie 1.75 verhelpt dit, en die oudere downloads zijn verwijderd van de Releases pagina (hun code blijft in de geschiedenis van deze repository).

Het gaat alleen online voor deze, en alleen wanneer de bijbehorende functie wordt gebruikt:

- **Controleren op updates** (alleen wanneer je erop drukt, of bij elke keer dat de app opent als je **Controleren op updates bij het openen van de app** inschakelt, standaard uitgeschakeld) vraagt de Releases-pagina van deze repository om de nieuwste versie. **Bijwerken** toont eerst de release-informatie, datum, grootte en SHA-256, en downloadt deze alleen als je op **Akkoord en bijwerken** drukt (GitHub ziet je IP-adres, net als bij elke download). **Geforceerde update** (Instellingen → Updates, nadat je er een tweede keer op hebt gedrukt) doet hetzelfde met de nieuwste versie, zelfs als je die al hebt. Het werkt nooit vanzelf, en **Instellingen → Laat me weten wanneer er een update beschikbaar is** schakelt de melding uit wanneer er een nieuwe versie is.
- **Mijn internet in de gaten houden** (standaard uitgeschakeld) pingt je router, `1.1.1.1` en `8.8.8.8` en zoekt `example.com` op, om te bepalen of je verbinding werkt.
- **De zoekknoppen** in een rapport openen een webzoekopdracht in je browser (Brave Search), inclusief de rij **Community patches en fix mods**, die zoekt op Nexus Mods, GitHub, ModDB en de Steam Workshop voor dat spel. De app zelf vraagt niets van deze sites en downloadt geen mod.
- **Bekende problemen en patches** (op een rapport, alleen wanneer je op de knop drukt) vraagt één site over dat specifieke spel, aan de hand van het Steam-nummer, of aan de hand van de naam als het geen Steam-spel is. Er wordt niets over jou of je PC verzonden. **PCGamingWiki**: `www.pcgamingwiki.com` (de pagina voor het spel en de lijst met secties van die pagina). **Steam: patch notes**: `api.steampowered.com` (de nieuwslijst van het spel). **Linux: ProtonDB en anti-cheat** (alleen Linux): `www.protondb.com` (de beoordeling van het spel) en `raw.githubusercontent.com` (de lijst 'Are We Anti-Cheat Yet', het hele bestand). Alleen titels en links worden weergegeven; de pagina's openen in je browser.
- **Zoeken op Steam** (in **Kies het spel…** / **Niet het juiste spel?**, alleen wanneer je erop drukt) stuurt de spelnaam die je hebt getypt naar `store.steampowered.com` en toont de overeenkomsten, zodat je kunt aangeven welk spel een programma echt is. **Zoeken op PCGamingWiki**, ernaast, stuurt die naam naar `www.pcgamingwiki.com` en toont de pagina's (een origineel en een remaster zijn aparte pagina's). Er wordt niets anders verzonden.
- **Spelafbeeldingen van de winkels** (Instellingen, standaard uitgeschakeld) toont de eigen afbeelding van elk spel op de omslag in het tabblad Spellen. Steam-spellen gebruiken eerst de afbeelding die Steam al op je PC heeft staan: de app leest deze vanuit je Steam-map (`appcache\librarycache`), alleen terwijl de instelling is ingeschakeld, en er wordt niets voor geladen; anders vraagt de app `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (Epic Games), `api.gog.com` (GOG-spellen) of `store.steampowered.com` (elk ander spel, alleen wanneer een Steam-spel precies dezelfde naam heeft). Er wordt alleen het winkelnummer of de naam van het spel verzonden, niets over jou of je PC. Een afbeelding die je zelf kiest (rechtsklik op een omslag → **Omslagafbeelding…**) blijft op je PC en wordt nooit verzonden.
- **Controleren op nieuwe fixes** (op een rapport, alleen wanneer je erop drukt) downloadt één bestand, `fixes.json`, van deze repository via `raw.githubusercontent.com`. Er wordt niets verzonden. Het bestand bevat teksten, links en de namen van fixes die de app al heeft; het kan geen wijziging aan je PC toevoegen die de app niet al aanbiedt.
- **Uitleggen met AI** (optioneel; er wordt niets weergegeven totdat **AI-functies weergeven** is ingeschakeld, en er wordt niets verzonden totdat je een AI kiest en op **✨ Uitleggen** drukt) stuurt de tekst van dat specifieke rapport alleen naar de AI die is gekozen in **Instellingen → AI**, met je eigen sleutel:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. De lijst met modellen wordt gelezen van `openrouter.ai/api/v1/models` wanneer je die keuze opent (er wordt niets over jou meegestuurd). **Gratis modellen worden uitgevoerd door aanbieders die mogelijk opslaan wat je verstuurt of erop trainen**; de app geeft dit aan naast de keuze, en de **Instellingen → Privacy** van je OpenRouter-account kan deze aanbieders uitschakelen.
  - **Andere service:** alleen het adres dat je typt (het moet beginnen met `https://`, of `http://` voor een service op je eigen PC); de app voegt `/chat/completions` toe. Er wordt niets verzonden totdat je er één typt.
  - **Op deze PC (Ollama):** alleen `127.0.0.1`: niets verlaat de PC.
  - Je sleutel wordt versleuteld op je PC bewaard (voor je Windows-account) en gaat alleen naar het adres van de AI waartoe het behoort. **Test** stuurt één woord ("Antwoord met het enkele woord OK").
- **Elk rapport afzonderlijk uitleggen** (optioneel, standaard uitgeschakeld) doet hetzelfde als het drukken op **Uitleggen**, automatisch de eerste keer dat een crash-rapport wordt geopend: de tekst van dat rapport gaat naar de AI die je hebt ingesteld (de AI die is gekozen in Instellingen → AI). Rapporten van spellen die normaal zijn gesloten, blijven ongemoeid.
- **Ernaar vragen** (op het tabblad PC, alleen wanneer je op **✨ Vragen** drukt) stuurt je vraag, met wat de app heeft gevonden en gesuggereerd voor dat specifieke probleem (bij een internetonderbreking: de naam, driver en instellingen van de netwerkkaart), naar dezelfde AI (de AI die is gekozen in Instellingen → AI, op het bovenstaande adres). Een lang antwoord kan tot 3 verzoeken voor één vraag duren (wanneer een antwoord de lengtelimiet bereikt, vraagt de app om door te gaan, maximaal twee keer); elk verzoek telt voor je eigen sleutel. **Het melden** opent alleen het formulier voor het indienen van een issue op deze pagina in je browser; er wordt niets gepost totdat je het post.
- **Fixes op het web zoeken** (op een rapport, alleen wanneer je erop drukt; vereist **AI-functies weergeven**, standaard uitgeschakeld, en Claude, of OpenRouter met **Laat "Fixes zoeken" zoeken op het web via OpenRouter** ingeschakeld, ook standaard uitgeschakeld) stuurt dat specifieke rapport naar je eigen AI, die op het web zoekt naar fixes: het spel, de fout, wat de rapportpagina toont (de getallen, dingen om te proberen, fixes die je hebt ingeschakeld en hoe ze werkten, wat er nog meer draaide) en, van elk log dat de app heeft verzameld, elke foutregel en de laatste 50 regels (maximaal ongeveer 14.000 tekens aan logs). Je Windows-gebruikersnaam en PC-naam worden vervangen door `*` voordat er iets wordt verzonden. Het gaat naar `api.anthropic.com` (Claude) of `openrouter.ai` (OpenRouter) alleen.
- **Temperaturen van LibreHardwareMonitor** (alleen als je het uitvoert): de app leest de temperaturen van de processor, het geheugen en het moederbord van de eigen webserver van LibreHardwareMonitor op je PC (`127.0.0.1:8085`), omdat Windows deze niet kan geven zonder een driver. Niets verlaat de PC, en er wordt niets gevraagd terwijl het niet draait (het kijkt elke 2 minuten opnieuw).
- **Waarden van MSI Afterburner** (alleen met de schakelaar **Gebruik waarden van een monitoringtool die al draait** ingeschakeld; deze is standaard uitgeschakeld, en alleen als je MSI Afterburner uitvoert): de app leest de blok waarden die MSI Afterburner deelt op je PC (het gedeelde geheugen, alleen-lezen) en gebruikt deze alleen voor een waarde die het zelf niet kan krijgen: de belasting, temperatuur, videogeheugen en het vermogen van de grafische kaart (zo worden de temperaturen van AMD- en Intel-kaarten verkregen), en de belasting en temperatuur van de processor. De andere waarden (fansnelheden, voltages, kloksnelheden, framerate…) worden weergegeven onder de tegel waartoe ze behoren, met de eigen namen van het hulpprogramma. Niets verlaat de PC, er wordt niets gestart of geïnstalleerd, en de instellingen van MSI Afterburner worden niet aangepast. Idee: B.K.
- **Temperaturen in Celsius, Fahrenheit of Kelvin**: Instellingen → PC en internet → **Temperaturen weergeven in** (Celsius standaard; de temperatuurgrafiek van een rapport blijft in °C).
- **Waar een waarde vandaan komt** staat ernaast geschreven: klik op de tegel Processor, Geheugen of Grafische kaart op het tabblad PC, en elke waarde eindigt met de bron (Windows, de eigen tool van de grafische driver, LibreHardwareMonitor of MSI Afterburner). Een lijst met **Bronnen** eronder toont elke bron die momenteel een waarde heeft; met twee of meer klik je op de tegel die je wilt weergeven (opgeslagen in de instellingen van de app; **Standaard** maakt het ongedaan).

## Controleren

Er is hier niets verborgen of geëncrypteerd: de bestanden in de downloads zijn deze bestanden, zoals ze zijn. Je kunt de .exe openen met 7-Zip, of de AppImage uitvoeren met `--appimage-extract`, en vergelijken.

- **De code** staat in `desktop/` (de app zelf), `web/` (de schermen), `desktop/win-reader.js` (het deel dat Windows vraagt om de processenlijst, het eventlogboek en de hardware; zie "Hoe het met Windows communiceert" hierboven) en `desktop/linux-helper.js` (hetzelfde voor Linux).
- **Controleer de SHA-256 van een download.** De release notes vermelden de SHA-256 van elk bestand (GitHub toont het ook, naast elk bestand op de releasepagina). Op Windows, in PowerShell:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

Op Linux: `sha256sum aGoldenDiagnose.AppImage`. Deze moeten overeenkomen.
- **De downloads worden hier, in het openbaar, gebouwd.** Elke release wordt gemaakt door de machines van GitHub op basis van de code in deze repository: bekijk het tabblad **Actions**. De release-informatie geeft de SHA-256 van elk bestand en een link naar de run die het heeft gebouwd. Elke release wordt eerst gemaakt als een **concept**: de bestanden worden gescand en getest, en pas daarna handmatig gepubliceerd. De functie 'Controleer op updates' van de app ziet alleen gepubliceerde releases.
- **Elke download bevat een ondertekende verklaring.** GitHub ondertekent een record waarin precies staat welke build run, van welke commit van deze repository, elk bestand heeft gemaakt. Met het [GitHub commandoregelprogramma](https://cli.github.com) kunt u zelf een download controleren:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

- **Virus scans:** wanneer de release notes links naar VirusTotal vermelden, zijn `aGoldenDiagnose.exe`, de AppImage en `aGoldenDiagnose-windows.zip` direct na het bouwen daarheen gestuurd, en de links tonen wat ongeveer 70 antivirusprogramma's ervan vinden.
- **Geen logserver, geen verborgen upload.** De eigen log van de app blijft op jouw PC staan. De enige plaatsen waarmee het verbinding maakt, staan hierboven vermeld onder "Wat het via het internet verstuurt".
- **Zelf bouwen op Windows,** met Node.js 22:

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

De resultaat is `desktop\dist\aGoldenDiagnose.exe`.
- **Bouw het zelf op Linux,** met Node.js 22:

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

Het resultaat is `desktop/dist/aGoldenDiagnose.AppImage`.

## Removing it

**Windows:** de eenvoudigste manier is **Instellingen → Gevaarlijke zone → Verwijderen**: het zet de **Fixes die je kunt ongedaan maken** terug, verwijdert de app uit de automatische opstart met Windows en het Startmenu, verwijdert de instellingen in `C:\Users\<you>\aGolden\aGoldenDiagnose`, en vertelt je vervolgens waar `aGoldenDiagnose.exe` staat zodat je het kunt verwijderen. Je rapporten (de `Files` map) blijven bewaard, tenzij je **Ook mijn opgeslagen bestanden verwijderen** aanvinkt in het pop-upvenster; een map die je zelf hebt gekozen voor de rapporten blijft altijd bewaard. Handmatig: schakel eerst de fixes uit (**Ongedaan maken** op een rapport, of verwijder de waarden die onder **Fixes die je kunt ongedaan maken** hierboven staan vermeld), schakel **Start met Windows** en **Actief houden** uit als ze aan staan, sluit het af (rechtsklik op het pictogram naast de klok → Afsluiten), verwijder vervolgens `aGoldenDiagnose.exe` en `C:\Users\<you>\aGolden\aGoldenDiagnose` (of verwijder het via [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)).

**Linux:** **Instellingen → Gevaarlijke zone → Uninstall** verwijdert de instellingen in `~/aGolden/aGoldenDiagnose` en de autostart- en menu-items, en vertelt je waar de AppImage staat; je rapporten blijven bewaard, tenzij je de vakje aanvinkt. Handmatig: schakel **Start bij inloggen**, **Actief houden** en **Toon in het applicatiemenu** uit als je ze hebt ingeschakeld, verwijder de opstartoptie uit je games in Steam als je die hebt gebruikt, sluit het af via het systeemvakpictogram, verwijder de AppImage en `~/aGolden/aGoldenDiagnose` (en `~/.local/share/aGoldenDiagnose/agd-run.sh`, als het er nog steeds is van een oudere versie).

## Notes

- **Geen synchronisatie in deze kopie.** Deze kopie heeft geen synchronisatie en geen manier om in te loggen op een synchronisatieserver. Versies tot 1.118 toonden per ongeluk een **Gebruik Claude via mijn synchronisatieserver** schakelaar in Instellingen; deze deed hier nooit iets (er werd niets verzonden), en deze pagina beschreef synchronisatie verkeerd tot 1 december 2026.
- Windows 10 en 11, 64-bit. Linux, 64-bit, met systemd (de meeste distributies) voor het uitlezen van systeemlogs.
- Voor het uitlezen van de temperatuur en het stroomverbruik van de grafische kaart is een NVIDIA-kaart vereist op Windows, of MSI Afterburner die met de schakelaar is ingeschakeld (voor elke kaart); op Linux werken ze ook op AMD-kaarten. De rest werkt op elke kaart.
- Het verbergen van je namen bij het exporteren vervangt je gebruikersnaam, de naam van je home-map en de naam van je pc waar ze ook voorkomen (namen korter dan 3 letters blijven ongewijzigd, omdat ze overeen zouden kunnen komen met gewone woorden). Andere dingen die een spel in zijn eigen logs schrijft, zoals een in-game spelersnaam, blijven zoals ze zijn: bekijk de .zip voordat je deze verzendt als dat belangrijk voor je is.
- Het systeemvakpictogram op Linux vereist een desktop die systeemvakpictogrammen toont (KDE, Cinnamon, Xfce doen dit; GNOME heeft de AppIndicator-extensie nodig).
- **Steam Deck:** gebruik het in Desktop Mode. In Game Mode is er geen systeemvak en geen venster om naar over te schakelen; de Steam-launchoptie registreert nog steeds elke uitvoering en het rapport wordt gemaakt de volgende keer dat je de app opent in Desktop Mode.
- **Steam geïnstalleerd als een Flatpak:** Steam kan het launch-optie script niet zien totdat je het één keer toestaat: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Grafisch gebruik per spel: NVIDIA-kaarten via `nvidia-smi`; AMD- en Intel-kaarten via de eigen per-programma-tellers van de kernel (er is geen extra tool nodig).
- Dit is een hobbyproject, geleverd zoals het is, zonder garantie. Het is niet aangesloten bij een spel, launcher of hardwarefabrikant.
- Een probleem gevonden? Open een issue op dit repository (het formulier herinnert je eraan om persoonlijke gegevens eruit te laten). Een beveiligingsprobleem gevonden? Meld dit alsjeblieft privé, zoals in [SECURITY.md](.github/SECURITY.md) wordt uitgelegd.

## Wat er veranderd is

Elke versie en alle wijzigingen daarin zijn te vinden in de [changelog](CHANGELOG.md). Elke release bevat ook een lijst met gewijzigde bestanden en links naar de exacte verschillen.

## Licentie

MIT: bekijk [LICENSE](LICENSE).
