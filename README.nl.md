<!-- source-sha256: 575d51e198432bac89c2a6eefe728575a6f3b332187a4e2531f178fa2d7a11cc -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenDiagnose

Een app voor Windows en Linux die je spellen, je PC en je internetverbinding bewaakt en alles over een crash of dip verzamelt in één rapport dat je kunt lezen.

Het is gratis en open source: de code in deze repository is precies waaruit de downloads zijn gebouwd, zodat iedereen kan controleren wat het doet voordat het wordt uitgevoerd.

> [!WARNING]
> **Gebruikt op de verkeerde manier, kan dit het gedrag van Windows of je internetverbinding veranderen.** Het grootste deel leest alleen,
> maar de **⚡ … voor mij** knoppen wijzigen Windows-instellingen (de instellingen van de netwerkkaart), en crash dumps kunnen voor een spel worden ingeschakeld. Elke netwerkfix heeft een **Ongedaan maken**. Gebruik één fix tegelijk en druk op **Ongedaan maken** als het erger wordt.
> Het tabblad **Spelinstellingen** schrijft het instellingenbestand van een spel (of de registerkey) alleen wanneer je op **Wijzigingen opslaan**, een
> preset of **Alle … spellen** (wat de spellen toont en eerst vraagt) drukt, na een kopie te hebben bewaard zoals het was: **Terugzetten** herstelt het.

## Speciale dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

| Uw spellen | Een crashrapport |
|---|---|
| [![Het tabblad Spellen](screenshots/games.png)](screenshots/games.png) | [![Een crashrapport: wat er is gebeurd, wat u kunt proberen, oplossingen die u kunt ongedaan maken, het bewijs](screenshots/report.png)](screenshots/report.png) |
| **Alle rapporten: crashgeschiedenis, patronen, de lijst** | **PC en internet (met "Bekijk mijn PC" en "Bekijk mijn internet" ingeschakeld)** |
| [![Alle rapporten](screenshots/reports-all.png)](screenshots/reports-all.png) | [![Het tabblad PC](screenshots/pc.png)](screenshots/pc.png) |
| **Instellingen (alles staat standaard uit)** | **Controleer op updates** |
| [![Het tabblad Instellingen](screenshots/settings.png)](screenshots/settings.png) | [![Het updatescherm](screenshots/update.png)](screenshots/update.png) |
| **Spelinstellingen: waar elk spel zijn instellingen bewaart, en de instellingen zelf** | **Rapporten: een crash, en de spellenlijst gesorteerd op meest crashes** |
| [![Het tabblad Spelinstellingen](screenshots/game-settings.png)](screenshots/game-settings.png) | [![Een rapport met de gesorteerde spellenlijst](screenshots/reports-sort.png)](screenshots/reports-sort.png) |

| Kies het spel: Zoeken Steam | Kies het spel: Zoeken PCGamingWiki |
|---|---|
| [![Welk spel is dit? na Zoeken Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Welk spel is dit? na Zoeken PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

De spellen en de PC's op deze afbeeldingen zijn verzonnen voor het voorbeeld.

## Wat het doet

Vier tabs: **Spellen**, **Rapporten**, **Spelinstellingen** en **PC**, met **Instellingen** naast **Controleer op updates** bovenaan.

- **Spel crasht.** Je kiest de spellen om te bewaken. Wanneer een van deze vanzelf sluit, bevriest of met een fout afsluit, verzamelt de app de logbestanden en crash dumps van dat spel en wat het systeem op dat moment heeft vastgelegd in een rapport, met de waarschijnlijke oorzaak bovenaan. Rapporten kunnen als .zip worden geëxporteerd om naar iemand te sturen die kan helpen.
- **PC- en internetmonitor.** Processor, geheugen, grafische kaart, schijven en verbinding, live weergegeven. Wanneer er iets misgaat (geheugen bijna vol, grafische kaart te heet, verbinding verbroken) wordt dit met de tijd vastgelegd.
- **Eén regel per programma.** De lijsten van wat de processor en het geheugen het meest gebruikt tellen alle kopieën van een programma op en zeggen hoeveel het er zijn (× 12). Het geheugen is het eigen deel van elke kopie, zoals in Taakbeheer.
- **Wat is dit programma?** Druk in die lijsten op een programma om te zien wat het bestand zegt: wat het is, wie het maakte, de versie, de map en wie het ondertekende. Dat wordt op je pc gelezen en nergens heen gestuurd. Met een AI ingesteld antwoordt **✨ Opzoeken** eerst **Veilig**, **Onveilig** of **Onbekend**, met de reden. Het woord van de AI alleen maakt een programma nooit veilig: er is ook een geldige handtekening nodig, of een map waarin alleen een beheerder kan schrijven.
- **Achtergebleven firewallregels** (Windows). Onderaan het tabblad PC staan de spellen en programma's die weg zijn maar nog regels in de firewall van Windows hebben. Vink ze aan en kies **Aangevinkte verwijderen**; wat verwijderd is wordt bewaard, en **Terugzetten** schrijft dezelfde regels weer. Wat nog op je pc staat, blijft ongemoeid.
- **Gezondheidscheck.** Een blik op de gebruikelijke oorzaken van problemen: fouten in het logboek van het systeem, vrije ruimte, stuurprogramma's, geheugen.
- **Spelinstellingen** (Windows, een eigen tab). Een kaart van elke plek op de PC waar spellen hun instellingen bewaren (Documents\My Games, Documenten, AppData, Opgeslagen Spellen, het register onder `HKEY_CURRENT_USER\Software`, de eigen map van elk bewaakt spel, de `userdata` cloudkopieën van Steam), met wat er in elk is gevonden. Kies een spel om de instellingsbestanden ervan te zien als gewone instellingen met vriendelijke namen (Beeldscherm, Grafica, Geluid, Bediening), met opties voor de venstermodus en schuifregelaars voor kwaliteit, of als het bestand zelf. Er wordt niets geschreven totdat je **Wijzigingen opslaan** indrukt, en er wordt eerst een kopie van het bestand zoals het was bewaard (**Backups**, **Terugzetten**). Een spel dat niet is geïnstalleerd toont waar de instellingen ervan zouden zijn. Zie **Wat het op je PC aanraakt** voor precies wat het leest en schrijft.
- **Rapporten, spellenlijst gesorteerd naar jouw voorkeur:** A–Z, nieuwste rapport, meeste rapporten of meeste crashes (onthouden op deze PC).
- **Crashrapporten nemen weinig ruimte in beslag.** Een crash dump die een eerdere rapport van hetzelfde spel al bevat, wordt niet opnieuw gekopieerd (het wordt gelezen waar het is), en een grote dump (32 MB of meer) wordt alleen bewaard in de 2 nieuwste rapporten van dat spel (de oudere bewaren wat het zei). **Instellingen → Ruimte voor crashrapporten** (Geen limiet in het begin; 1, 2, 5 of 10 GB): als de limiet wordt overschreden, gaan eerst de grote dumps van oudere rapporten weg, dan de oudste rapporten; het nieuwste rapport van elk spel wordt altijd bewaard.
- **Patronen.** De tab Rapporten kijkt ook naar de rapporten samen: hetzelfde spel faalt steeds opnieuw, hetzelfde stuurprogrammabestand in de crashes van verschillende spellen, of meerdere spellen falen binnen enkele minuten van elkaar (wat wijst op de PC, niet de spellen).
- **Oplossingen van het web.** Een rapport heeft knoppen die het web doorzoeken naar dat spel en die fout.
- **Een rapport delen.** Exporteer het als .zip; je kunt kiezen om je gebruikersnaam en de naam van je PC eerst te vervangen door sterretjes in elk bestand van de .zip (het rapport dat op je PC wordt bewaard, wordt niet gewijzigd).
- **Om hulp vragen op Discord.** **Kopieer voor Discord** plaatst een korte versie van het rapport op het klembord (met je gebruikers- en PC-namen verborgen), klaar om te plakken.
- **Crashgeschiedenis.** De tab Rapporten toont welke spellen de meeste problemen hebben gehad de laatste tijd, en voor één spel: hoeveel, de laatste 7 en 30 dagen, hoe lang het meestal draait voordat het faalt, de soorten problemen, en één balk per week voor de laatste 12 weken.
- **Oplossingen die je kunt ongedaan maken** (Windows). Op een rapport, wijzigingen die je één voor één kunt proberen, met een zoekfunctie. Alleen voor dat spel: fullscreen optimalisaties uit, de hoogpresterende grafische kaart, uitvoeren als beheerder (dit geeft het spel volledige toegang tot je PC, Windows vraagt elke keer dat het start, en sommige spellen of anti-cheats weigeren zo te draaien), het spel doet zijn eigen high-DPI schaling, Auto HDR uit, optimalisaties voor vensterspellen uit, Windows 8 of Windows 7 compatibiliteitsmodus. Voor elk spel: achtergrondopname van Xbox Game Bar uit, captures uit, de Xbox-knop van de controller opent het niet langer, Game Mode uit, variabele verversingsfrequentie voor vensterspellen uit, en het Windows-energieplan Hoog rendement. Er verandert niets totdat je **Inschakelen** indrukt; **Ongedaan maken** zet precies terug wat daar was, en Reset en Verwijderen in het Gevaarzone ongedaan maken ze eerst allemaal. De oplossingen die de app heeft ingeschakeld, zijn samengevouwen bovenaan, met hoeveel er zijn (een zoekopdracht opent ze; ze blijven open of samengevouwen zoals je ze hebt achtergelaten). Elke oplossing die de app heeft ingeschakeld, toont de probleemrapporten in de 7 dagen ervoor en sindsdien, geteld uit je eigen rapporten op je PC, en degenen die geholpen hebben, worden eerst vermeld.
- **Start een spel in een venster.** Voor spellen gebouwd op Unity, Unreal Engine of Source, toont een rapport de startoptie die dat spel in een venster of randloos start, om te plakken in de launcher. De app vertelt de engine aan de hand van de bestanden naast het spel; het verandert niets zelf.
- **Bekende problemen en patches voor een spel.** Op een rapport, een knop voor elke site, alleen gevraagd wanneer je erop drukt: [PCGamingWiki](https://www.pcgamingwiki.com) (de titels van de oplossingssecties van het spel, elk openend de wiki), Steam (de nieuwste nieuws en patchnotities van het spel; één van de 3 dagen vóór het probleem wordt aangegeven), en op Linux [ProtonDB](https://www.protondb.com) en [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Daaronder, **Meer dingen om te proberen**: de eigen oplossingslijst van de app, die **Controleer op nieuwe oplossingen** bijwerkt vanaf deze pagina zonder een nieuwe versie van de app.
- **Niet het juiste spel? Kies het zelf.** De app noemt een spel aan de hand van de bestandsdetails van het programma, wat de naam van een andere editie kan zijn. **Kies het spel…** op een spel, of **Niet het juiste spel?** op een rapport, stelt de naam in en, als je wilt, welk spel het is: **Zoek Steam** en **Zoek PCGamingWiki** (elk alleen wanneer je erop drukt) tonen de matches voor de naam die je typte, of je plakt de Steam-link of het nummer van het spel. De naam wordt gebruikt voor de rapporten en zoekopdrachten van dat spel, het Steam-nummer voor de patchnotities, en de PCGamingWiki-pagina voor die knop op een rapport.
- **Snelle oplossingen op een rapport.** **Controleer de bestanden van het spel** vraagt de launcher van het spel om de bestanden te controleren: Steam controleert ze zelf, de Epic Games Launcher opent zijn eigen verificatie, GOG Galaxy opent de pagina van het spel, en voor Battle.net, de EA app, Ubisoft Connect en de Xbox app zegt het waar hun reparatie is; **Wis shader caches…** wist de shader caches van de grafische drivers en die van Steam van het spel na het tonen van hun groottes (ze worden zelf opnieuw opgebouwd).
- **Stuurprogrammawijzigingen.** De tab Rapporten wijst erop wanneer problemen begonnen na een update van de grafische driver of het systeem.
- **Internetuitval onderzocht.** Na een uitval leest de app de naam, het stuurprogramma en de instellingen van de netwerkkaart en zegt wat te proberen. Een **… voor mij** knop wijst één instelling van de kaart voor je aan (Windows vraagt eerst), en **Ongedaan maken** zet het terug. Het **uitvalrapport** noemt elke uitval met de tijd en duur, klaar om naar je provider te sturen.
- **Wat je hebt gewijzigd.** Noteer wat je zelf hebt gewijzigd (bijvoorbeeld "nieuwe Cat 6 kabel"), naast de wijzigingen die de app voor je heeft gemaakt, met de uitval per dag vóór en na elk, zodat je kunt zien of het geholpen heeft.
- **Uitleggen met AI (optioneel).** Een rapport of een probleem kan worden uitgelegd door de AI die je kiest in Instellingen → AI, altijd met je eigen sleutel: Claude, OpenRouter (gratis modellen gemarkeerd, de contextgrootte van elk model weergegeven, en de lijst kan worden gesorteerd op grootste context of laagste prijs), elke OpenAI-compatibele service, of een lokaal AI-model op je PC. **Stel een vraag** stelt een vraag over één probleem op de PC-tab. **Opzoeken** zegt wat een programma in de lijsten voor processor en geheugen is, en of het gebruik normaal is. **Elk rapport apart uitleggen** legt een nieuw crashrapport uit de eerste keer dat je het opent. Al deze functies zijn uit totdat je ze instelt.
- **AI staat eerst uit.** Instellingen → **AI/Internet** → wie antwoordt. Zolang dat Uit is, verschijnt er nergens een ✨-knop en wordt er nooit iets naar een AI gestuurd.
- **Lange lijsten blijven netjes.** Elke lijst die lang kan worden, heeft een zoekveld, en alles dat zich ophoopt, kan worden genegeerd, verborgen of gearchiveerd.
- **"Gemaakt met"-link (standaard uit).** Een selectievakje **Voeg een "Gemaakt met"-link toe** staat naast **Kopieer de samenvatting** en **Kopieer voor Discord** op een rapport. Wanneer aangevinkt, eindigt de gekopieerde tekst met een lege regel en `Made with aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`. Er wordt niets anders toegevoegd en niets gestuurd; de app onthoudt je keuze op deze PC.
- **Updates die je kiest.** **Controleer op updates** staat bovenaan. De app controleert nooit zelf, tenzij je **Instellingen → Controleer op updates wanneer de app opent** inschakelt (standaard uit). Wanneer een nieuwe versie beschikbaar is, verandert de knop in **Update naar v…**. **Instellingen → Updates** heeft ook **Forceer update**, die de nieuwste versie opnieuw installeert, zelfs als het de versie is die je hebt (handig wanneer een update vastliep). **Instellingen → Updates → Installeer direct wanneer ik op Controleer op updates druk** (standaard uit): aan, een controle die je start gaat direct naar het **Akkoord en update** scherm voor de versie die het vond; uit, het toont alleen wat het vond en wacht op **Update naar v…**.
- **Jouw uiterlijk.** Donker, Licht of AMOLED thema, tekstgrootte, en minimaliseren of sluiten naar het systeemvak. **Beweging** (Volledig, Rustig of Uit) staat uit tot je iets kiest.
- **Startopstelling.** De eerste keer dat je het opent (en een keer na een update), gaat een korte opstelling door elke instelling, één scherm tegelijk, allemaal uit totdat je ze inschakelt. **Sla de startopstelling over** laat alles uit; **Instellingen → Startopstelling → Voer de startopstelling opnieuw uit** voert het opnieuw uit.
- **Vragen voordat je afsluit** (standaard uit): het X-icoon en **Afsluiten** vragen eerst. De vraag heeft een **Vraag niet opnieuw** vak: dit aanvinken en **Afsluiten** indrukken zet deze instelling weer uit.
- **Instellingen → Gevaarzone** (samengevouwen totdat je het opent): **Zet de app terug**, **Verwijderen**, en **Verwijderen en zijn instellingen wissen**. Elke knop moet 3 keer worden ingedrukt, dan vraagt de app nog een keer en toont precies wat er zal worden gewist. Bestanden die je ermee hebt opgeslagen, blijven bewaard.

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français (handmatig vertaald), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 en 繁體中文. De overige 13 zijn vertaald met een lokaal AI-model
en vervolgens gecontroleerd: enkele regels kunnen in het Engels blijven of wat stijf overkomen. Correcties zijn welkom (open een issue).

De Start setup vraagt eerst (Zelfde als Windows, of een taal). **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt
vouwbaar maken, met een zoekvak (op de eigen naam van de taal, de Engelse naam of de code). Alle tekst zit in de app zelf
(`web/lang/`): er wordt niets online vertaald en er wordt niets gedownload. Crashrapporten, kopieën en AI-antwoorden volgen de
taal; spellogs en de eigen berichten van Windows blijven zoals ze zijn.

## Downloaden en starten

Alles begint **uitgeschakeld** op beide systemen: elke schakelaar in **Instellingen** staat de eerste keer dat je de app opent uit, inclusief het bewaken van je PC, je internet en je games, meldingen, starten met Windows, actief houden, de systeemvakopties en de AI-opties en **Controleer op updates wanneer de app opent**. (De weinige instellingen die waarden zijn, zoals wanneer geheugen als bijna vol wordt beschouwd, starten met een redelijke waarde, maar doen niets totdat je het bewaken inschakelt.) Open **Instellingen** en schakel in wat je wilt.

**Windows 10 en 11 (64-bit)**

1. Haal **aGoldenDiagnose.exe** op van de [nieuwste release](../../releases/latest).
2. Voer het uit vanuit een willekeurige map (Downloads, Bureaublad, een USB-stick…). Er is niets te installeren en je kunt het
   .exe later ergens anders naartoe verplaatsen: het blijft werken.

Waar het .exe ook staat, alles wat de app bewaart, komt in één map terecht, `C:\Users\<you>\aGolden\aGoldenDiagnose`:
de instellingen in `Instellingen` en de rapporten in `Bestanden` (tenzij je een andere map kiest in Instellingen). Er is geen
hulpprogramma: sinds 2.0 vraagt de app het zelf aan Windows (een `bin\agd-helper.exe` van een eerdere versie wordt verwijderd de eerste keer dat 2.0
of later start). (De app zelf, zoals elke één-bestandsapp gebouwd met Electron, ontgrendelt haar eigen programmabestanden in
`%LOCALAPPDATA%\Temp\aGoldenDiagnose` elke keer dat ze opent; er wordt niets van jou daar bewaard.)

Bijwerken van een eerdere versie verplaatst de instellingen ervan één keer van `%APPDATA%\aGoldenDiagnose` naar die map (de oude
map wordt alleen verwijderd nadat de kopie is gecontroleerd). Je instellingen en rapporten worden bewaard. (Een kopie van de oude mapeditie,
1.78 tot 1.118, werkt zichzelf bij naar het enkele .exe via `aGoldenDiagnose-windows.zip` op de releasepagina; die zip
bevat het .exe en een onschadelijk placeholder-bestand genaamd `agd-helper.exe` (enkele woorden tekst, geen programma), en het enkele .exe ruimt de oude
map op bij de eerste keer starten. Een kopie die bijgewerkt is met versie 1.119 tot 1.146 kan nog steeds een `resources`-map naast
het .exe hebben, met daarin `app.asar` en `elevate.exe`: niets gebruikt ze, verwijder die map handmatig. Nieuwe downloads hebben
nooit de zip nodig.)

Of installeer het via [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), dat de aGolden-apps op Windows installeert en bijwerkt (het plaatst aGoldenDiagnose.exe in `C:\Users\<you>\aGolden\aGoldenDiagnose`; je instellingen en rapporten worden bewaard). Het toont alleen wat het vond wanneer je op **Controleer op updates** drukt, en installeert niets totdat je op **Bijwerken** drukt.

Windows kan de eerste keer "Windows heeft uw PC beschermd" tonen, omdat het bestand geen betaalde handtekening heeft. Kies **Meer info → Tochtijd uitvoeren**.

**Hoe het communiceert met Windows (geen hulpprogramma).** Alles wat aGoldenDiagnose van Windows nodig heeft, wordt door de app zelf, vanuit de eigen code, gevraagd via de eigen functies van Windows (dezelfde functies die Taakbeheer en Logboekweergave gebruiken), met de kleine open-source-bibliotheek [koffi](https://koffi.dev) (MIT-licentie) die de app in staat stelt ze aan te roepen. Er wordt geen ander programma naar schijf geschreven of voor uitgevoerd. Die code is [`desktop/win-reader.js`](desktop/win-reader.js), één bestand dat je kunt lezen; het wordt uitgevoerd als een tweede kopie van de eigen exe van de app, gestart door de app.

- **Wat het doet:** het bewaakt spellen van buitenaf, op dezelfde manier als Taakbeheer (draait het, hoeveel processor,
  geheugen en videokaart het gebruikt, antwoordt het venster, hoe het is afgesloten), leest het gebeurtenislogboek van Windows over een crash,
  vindt en kopieert de log- en crashbestanden van het spel naar het rapport, leest temperaturen en de status van de netwerkadapter voor
  het PC-tabblad, leest wat **Check mijn PC** bekijkt (schijven, geheugen, Windows Update, Windows Beveiliging, het energieplan,
  de instellingen van de netwerkadapter en de bijbehorende vermeldingen in het gebeurtenislogboek, en voor spellen: of de Microsoft Visual C++ runtimes en de oudere DirectX-bestanden zijn geïnstalleerd, de time-out-instellingen van de grafische driver, GPU-scheduling, geheugenintegriteit, Spelmodus en de opname op de achtergrond van Game Bar, gelezen uit het register, de stopcode bovenaan elke blue-screen dump in C:\Windows\Minidump wanneer Windows dit toestaat, en de installatiedata van programma's, drivers en Windows-updates van de afgelopen 60 dagen, om te laten zien wat er net vóór het begin van de crashes is veranderd; Stel een vraag (Claude) krijgt alleen te zien hoeveel, nooit de namen. Het rapport noemt programma's en updates die in de afgelopen 60 dagen zijn geïnstalleerd: controleer dit voordat u het deelt.), en opent de eigen tools van Windows (Apparaatbeheer en dergelijke) wanneer u op de knoppen drukt.
- **Wat het kan doen:** alleen aGoldenDiagnose. De app start dit en communiceert ermee via een eigen privé-
  pipe (de standaard invoer); geen ander programma kan daar naar schrijven, en het opent geen netwerkpoort, geen
  genamede pipe en geen
  bestand om opdrachten uit te halen.
- **Wat het nooit doet:** het injecteert niets in spellen of leest hun geheugen, downloadt niets en stuurt
  niets ergens naartoe. De enige programma's die het start, zijn NVIDIA's eigen `nvidia-smi` (voor de temperatuur van de videokaart, als
  u er een heeft), de tools van Windows wanneer u op de knoppen drukt, Windows PowerShell voor de hieronder genoemde gevallen, en
  aGoldenDiagnose zelf opnieuw als **Opstarten bij afsluiten** aan staat (en alleen een bestand waarvan de eigen details aangeven dat het aGoldenDiagnose is).
- **Force close** (aangeboden wanneer u een tweede kopie opent terwijl er al één open is): als de open kopie als beheerder draait en Windows weigert deze te sluiten, zegt een pop-up dit en vraagt eerst. Pas na **Ja** start de app Windows PowerShell één keer, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en die kopie te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.
- **Waar Windows PowerShell wordt gebruikt** (de eigen, verborgen, nooit op de achtergrond op een timer): wanneer u op
  **Check mijn PC** drukt, de pagina van de netwerkadapter opent, of een rapport controleert wat spellen nodig hebben (om het beheersdata van Windows te lezen:
  gezondheid van schijven, geheugen, Windows-updates, Windows Beveiliging, de instellingen van de netwerkadapter); in de twee stappen die om
  beheerdersrechten vragen, alleen nadat u erop drukt (Windows vraagt elke keer eerst): **Diepgaande controle (als beheerder)** en
  de **⚡ … voor mij** knoppen van de netwerkadapter (en hun **Ongedaan maken**); en wanneer u de crash dumps van Windows aan of uit zet voor één
  spel, wat de eigen instelling van Windows schrijft via Windows' `reg.exe`, als beheerder (Windows vraagt eerst), met alleen een
  gewoon spelnaam en een map.

**Linux (64-bit)**

1. Haal **aGoldenDiagnose.AppImage** op van de [nieuwste release](../../releases/latest).
2. Maak het uitvoerbaar en start het: klik er met de rechtermuisknop op → Eigenschappen → "Toestaan om bestand als programma uit te voeren", of in een terminal `chmod +x aGoldenDiagnose.AppImage` en daarna `./aGoldenDiagnose.AppImage`. Er hoeft niets geïnstalleerd te worden.

Als het niet start, mist je systeem mogelijk FUSE 2, dat AppImages gebruiken (op Ubuntu 22.04 en nieuwer: `sudo apt install libfuse2`, of `libfuse2t64` op 24.04). Het vraagt zelf nooit om administratieve rechten.

## Controleer dit spel (vanuit een ander programma)

Elk programma kan een spel doorgeven: `aGoldenDiagnose.exe --check "C:\Games\Made Up Game\game.exe"`. Het spel wordt toegevoegd aan de bewaakte spellen en wordt weergegeven op het tabblad Spellen. Als de app al open is, gaat het spel naar het open venster.

## Wat alleen werkt als beheerder

Alles werkt zonder beheerdersrechten. Als beheerder (rechtermuisknop → Uitvoeren als beheerder, of de schakelaar **Uitvoeren als beheerder** op de kaart van aGoldenHub), voert aGoldenDiagnose de volgende handelingen uit zonder dat Windows hier telkens om vraagt (zonder dit vraagt de eigen prompt van Windows eerst, elke keer):

- **Crash dumps** aan of uit voor een spel.
- De **schijfgesondheid** van de controle (slijtage, temperatuur, fouten).
- De **⚡ … voor mij** reparaties van de netwerkkaart (en hun **Ongedaan maken**).

## Wat het op je pc aanraakt

**Windows**

| | |
|---|---|
| **Leest** | De lijst met lopende programma's (om te merken wanneer een bewaakt spel start en sluit), de log- en crashdumpbestanden in de mappen van de spellen die je bekijkt, het Windows-gebeurtenislogboek en hardwaremetingen (processor, geheugen, grafische kaart, schijven en hun temperatuursensoren, netwerkadapters, en de driver- en energiebesparingsinstellingen van de netwerkadapter na een internetuitval, alles alleen-lezen). |
| **Schrijft** | Alles in één map, `C:\Users\<you>\aGolden\aGoldenDiagnose`: de rapporten en logs in `Files` (of `Documents\aGolden\aGoldenDiagnose\Files` of `Documents\aGoldenDiagnose`, als een eerdere versie ze daar al bewaarde: er wordt niets vanzelf verplaatst), de instellingen in `Settings` (eenmalig verplaatst vanuit `%APPDATA%\aGoldenDiagnose`), je Claude-sleutel (als je er een toevoegt) versleuteld voor je Windows-account (DPAPI) in `Settings\vault.json`, nooit in platte tekst, en een rapport dat je exporteert als .zip, of een storingrapport dat je opslaat als .txt, in `Exports` naast de rapporten (of `Downloads\aGoldenDiagnose` zolang die map nog bestanden bevat). Als je **Update** of **Force update** indrukt, downloadt het de nieuwe versie en vervangt het zijn eigen .exe ermee. Zolang **Bekijk mijn PC** aan staat, bewaakt het ook de laatste twee minuten metingen (processor-, grafische kaart- en geheugengebruik en temperaturen, en tot 5 drukste programmnamen) in `last-readings.json` in de instellingenmap, zodat een plotselinge uitschakeling na de herstart uitgelegd kan worden; als je **Bekijk mijn PC** uitzet, wordt dat bestand verwijderd. Niets anders. |
| **Een opmerking van aGoldenHub** | Alleen als je [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) gebruikt en in die hub op deze app klikt terwijl deze al open is, en Windows de Hub niet toelaat om het venster zelf naar voren te halen (de app zit in het systeemvak): de Hub schrijft `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt`, met alleen een tijdstempel en niets anders. De app zoekt ongeveer twee keer per seconde naar dat bestand, verwijdert het en brengt zijn venster naar voren. Als de app het na ongeveer een seconde niet heeft opgepakt, verwijdert de Hub het zelf; de app verwijdert ook een overgebleven bestand bij het opstarten. Er wordt niets gelezen uit de opmerking en er gaat niets online. `quit.txt` werkt op dezelfde manier: aGoldenHub laat dit bestand achter voordat het de app bijwerkt of sluit, en een tweede exemplaar van deze app laat het achter als je kiest voor **Force close it and open this one**; het open exemplaar verwijdert het en sluit op de gebruikelijke manier. |
| **Wijzigingen aan Windows** | Geen, tenzij je **Turn on** indrukt bij een van de **Fixes you can undo** (hieronder), of **Start met Windows** of **Opstarten bij afsluiten** aanzet, wat de app toevoegt aan de programma's die starten wanneer je aanmeldt (de normale Windows-methode, geen geplande taak of service). Als je ze uitzet, wordt het weer verwijderd. Met **Opstarten bij afsluiten** aan, starten de app en zijn kleine helper elkaar opnieuw op als een van hen wordt beëindigd. De knop **Crashdumps…** bij een spel, als je die gebruikt, vraagt Windows (eenmalig, met een beheerdersprompt) om een kleine crashdump voor dat ene spel te bewaren; als je hem opnieuw indrukt, wordt dat uitgeschakeld. De knoppen **… for me** onder een internetuitval, als je er een (tweemaal) indrukt en akkoord gaat met de beheerdersprompt van Windows, wijzigen die ene instelling van je netwerkkaart naar een van de opties die de kaart zelf vermeldt; **Ongedaan maken** onder **What you changed** zet het terug. De **Windows sneltoetsen** op het PC-tabblad openen alleen de eigen tools van Windows (zoals Apparaatbeheer); ze wijzigen niets vanzelf. |
| **Beheerdersrechten** | Niet nodig. Alleen de optionele knoppen **Diepgaande controle (als beheerder)** en **Crashdumps…**, en het verwijderen of terugzetten van achtergebleven firewallregels, vragen er om, elk eenmalig per keer, en alleen als je ze indrukt. |
| **Spelbestanden** | Nooit gewijzigd, behalve de instellingenbestanden van een spel die je kiest om op te slaan in het tabblad **Game settings** (volgende regel). Anders leest het alleen logs en crashdumps. Het raakt het geheugen van een spel of de anti-cheat niet aan. **Controleer de bestanden van het spel** vraagt alleen de launcher van het spel om ze te controleren (de launcher doet de controle). Van welke launcher een spel afkomstig is, wordt gelezen uit de bestanden die de launchers zelf bewaren (de installatiemanifesten van Epic in `C:\ProgramData\Epic`, `goggame-<id>.info`, `.build.info`, `__Installer`, `uplay_install.state` van een GOG-spel, de XboxGames / WindowsApps-mappen). |
| **Game settings** | **Leest** alleen als je het tabblad Game settings opent of **Opnieuw bekijken** indrukt (de lijst wordt een minuut hergebruikt; er draait niets op de achtergrond): kleine instellingenbestanden (ini, cfg, json, xml en dergelijke) in Documents\My Games, Documents, AppData\Local, AppData\LocalLow, AppData\Roaming, Opgeslagen Spellen, de eigen map van elk bewaakt spel en de `userdata`-map van Steam, en het register onder `HKEY_CURRENT_USER\Software`. **Schrijft** alleen als je **Save changes** of **Put back** indrukt, en alleen het bestand of de registerkey waar je naar kijkt: een instellingenbestand wordt geschreven nadat een kopie ervan zoals het was is bewaard; voor een spel dat zijn instellingen bewaart in `HKEY_CURRENT_USER\Software\<company>\<game>`, worden de waarden die je hebt gewijzigd ingesteld met de eigen `reg.exe` van Windows, na `reg export` van de hele key. **Backups** gaan naar `C:\Users\<you>\aGolden\aGoldenDiagnose\Files\Game settings\Backups`, één map per bestand, de nieuwste 10 worden bewaard (Instellingen → Backups kept per file); **Put back** herstelt er één (een registerbackup wordt geïmporteerd met `reg.exe`). Uit bij het opstarten: **Make a file read-only after saving it** (zet de alleen-lezen-markering van het bestand) en **Wait while the game is running** (een wijziging die wordt aangebracht terwijl het spel draait, wordt geschreven wanneer het sluit). Er wordt niets ergens naartoe gestuurd, behalve de optionele PCGamingWiki-opzoekactie (hieronder). |
| **Fixes you can undo** | Alleen als je **Turn on** indrukt bij een rapport, en alleen in je eigen Windows-instellingen (HKCU, geen beheerder): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (één woord op de .exe-regel van dat spel: fullscreen-optimalisaties uit, uitvoeren als beheerder, high-DPI-schaal door het spel, Windows 8- of 7-compatibiliteitsmodus), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (één instelling op de .exe-regel van dat spel: de high-performance grafische kaart, Auto HDR uit, optimalisaties voor venstergespeelde spellen uit; en op de regel `DirectXUserGlobalSettings`, variabele verversingsfrequentie uit voor elk spel), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (achtergrondopname van Game Bar), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (opnames van Game Bar), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 en `AutoGameModeEnabled` = 0 (de Xbox-knop, Game Mode), en het gebruikte energieplan (de app voert de eigen `powercfg.exe` van Windows uit om het te lezen, om High performance in te stellen, en bij Ongedaan maken om het plan in te stellen dat daarvoor in gebruik was; geen beheerder). Een spelregel kan meerdere van deze bevatten; als je er één aanzet of ongedaan maakt, wijzigt dat alleen zijn eigen woord of instelling. **Run as administrator** geeft dat spel volledige toegang tot je PC; Windows vraagt dit elke keer dat het start, en sommige spellen of anti-cheats weigeren zo te draaien. Wat daarvoor stond, wordt bewaard in `fixes.json` in de instellingenmap, met het pad van de .exe van elk spel dat het heeft gewijzigd (een pad kan je Windows-gebruikersnaam bevatten); het blijft op je PC en staat nooit in een rapport of export. **Ongedaan maken** zet het exact terug. Reset of Uninstall (Danger zone) zet ze eerst allemaal terug. |
| **Shader caches** | Alleen als je **Wis shader caches…** indrukt bij een rapport en bevestigt: het leegt de shadercaches van de grafische drivers in `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) en `C:\ProgramData\NVIDIA Corporation\NV_Cache`, en de Steam-shadercache van het spel. |
| **Firewallregels** | Alleen de regels die je aanvinkt bij **Achtergebleven firewallregels** (tabblad PC), nadat de app en daarna Windows het vragen (beheerdersrechten, alleen voor die stap). Ze worden eerst bewaard, en **Terugzetten** schrijft ze weer. |

**Linux**

| | |
|---|---|
| **Leest** | Wat Linux publiceert over draaiende programma's in `/proc` (dezelfde plek waar `top` leest), de log- en crashbestanden van de spellen die je bekijkt (voor spellen die via Proton of Wine worden uitgevoerd, binnen de eigen prefix van dat spel), het systeemlogboek via `journalctl` (crashes, de grafische driver, out-of-memory, hardware- en schijffouten) en hardwaremetingen uit `/sys`, `df` en, op NVIDIA-kaarten, `nvidia-smi`. |
| **Schrijft** | Alles in één map, `~/aGolden/aGoldenDiagnose`: de rapporten en logs in `Bestanden` (of `~/Documenten/aGoldenDiagnose`, als een eerdere versie ze daar al bewaarde), de instellingen in `Instellingen` (eenmalig verplaatst van `~/.config/aGoldenDiagnose`) en een rapport dat je exporteert als .zip, of een storingrapport dat je opslaat als .txt, in `Exports` naast de rapporten (of `~/Downloads/aGoldenDiagnose` zolang die map nog bestanden bevat). Als je op **Bijwerken** of **Force update** drukt, downloadt het de nieuwe AppImage en plaatst die ter vervanging van de oude. Als je de Steam opstartoptie gebruikt (hieronder): het script `~/aGolden/aGoldenDiagnose/agd-run.sh` en een paar kleine bestanden per spelrun in `~/aGolden/aGoldenDiagnose/runs`, verwijderd zodra het rapport is gemaakt (of na 7 dagen). Zolang **Bekijk mijn PC** aan staat, bewaart het ook de laatste twee minuten metingen (gebruik en temperaturen van processor, grafische kaart en geheugen, en tot 5 drukste programmnamen) in `last-readings.json` in de instellingenmap; als je **Bekijk mijn PC** uitzet, wordt dat bestand verwijderd. Niets anders. |
| **Wijzigingen aan het systeem** | Geen, tenzij je **Start bij aanmelden** of **Opstarten bij afsluiten** aanzet, die elk één klein bestand, `~/.config/autostart/aGoldenDiagnose.desktop`, plaatsen in je eigen autostartmap, of **Toon in het applicatiemenu**, die er één plaatst in `~/.local/share/applications`. Als je ze uitzet, worden ze verwijderd. Met **Opstarten bij afsluiten** aan, start de helper de app opnieuw als de app wordt beëindigd. |
| **Beheerdersrechten** | Nooit nodig. Alleen de optionele knop **Diepe controle (vraagt om je wachtwoord)**, als je die indrukt, voert `smartctl` uit via het wachtwoordvenster van je systeem (`pkexec`) om de eigen gezondheid van elke schijf te lezen. Het leest alleen. |
| **Spelbestanden** | Nooit gewijzigd. Het hecht zich niet aan spellen (geen ptrace), leest hun geheugen niet en raakt hun anti-cheat niet aan. **Controleer de bestanden van het spel** vraagt alleen Steam ze te controleren. |
| **Shader caches** | Alleen als je op **Wis shader caches…** drukt in een rapport en bevestigt: het leegt `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` en de Steam shader cache van het spel. |

Linux laat een extern programma niet zien hoe een spel is afgebroken of of het venster niet meer reageert. Op zichzelf herkent de app een crash aan wat er achterblijft: een core dump geregistreerd door systemd, een crashrapport in `/var/crash` (Ubuntu, Mint), een regel in het systeemlogboek, de eigen crashbestanden en het logboek van het spel. De alleen voor Windows bestaande knop **Crashdumps…** wordt niet weergegeven.

### De Steam opstartoptie (Linux, optioneel)

Voor het volledige plaatje, start een spel via een klein script: **Instellingen → Linux → Kopieer de opstartoptie**, en plak het in Steam in de **Properties → General → Launch options** van het spel. Het ziet eruit als `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`.

Gebruikte je de opstartoptie vóór deze versie? Die stond in `~/.local/share/aGoldenDiagnose`; de app heeft deze verplaatst en achtergelaten een bestand van twee regels op de oude plek dat overgaat naar het nieuwe script, zodat je spellen blijven starten. Plak de nieuwe opstartoptie één keer (Instellingen toont deze), daarna kan dat oude bestand weg.

- Het rapport bevat dan de **echte exit code** van het spel (of het signaal dat het beëindigde, zoals een segmentation fault) en **alles wat het spel weergaf** tijdens het draaien, wat vaak aangeeft wat er misging.
- Spellen die op deze manier worden gestart, worden bewaakt, zelfs wanneer **Bekijken spellen uit mijn launchers zelfstandig** uit staat.
- Als aGoldenDiagnose gesloten was terwijl het spel draaide, wordt het rapport gemaakt de volgende keer dat het wordt geopend.
- Optioneel: **Proton's eigen log** (uit totdat je het aanzet) vraagt Proton om zijn gedetailleerde log te schrijven voor die runs, en voegt deze toe aan het rapport. Het kan een spel vertragen en groot worden.
- Het script is een gewoon tekstbestand dat je kunt lezen: het start het spel precies zoals Steam vroeg, noteert wanneer het startte en eindigde en zijn exit code, en bewaart wat het spel weergaf. Het start niets anders en stuurt niets ergens naartoe. Om het gebruik te stoppen, verwijder je de opstartoptie in Steam.

## Wat het via internet verstuurt

Op zichzelf: niets. Er is geen account, geen tracking en geen "phone home". Er wordt niets van het internet geladen bij het openen: de spellingscontrole van Windows is uitgeschakeld, dus er wordt geen spellingswoordenboek gedownload.

**Eerdere versies gingen zelfstandig online.** Versies 1.73 en ouder controleerden deze pagina zelfstandig op een nieuwe versie, ongeveer een seconde na het openen (en opnieuw na 30 minuten nadat je terugkwam naar de app), en op Windows downloadde ze een spellingswoordenboek van Google bij het openen. Er werd niets geïnstalleerd, en er werd niets over jou of je PC verstuurd behalve wat elke webverzoek toont (je IP-adres, en naar GitHub de naam van de app), maar het gebeurde zonder dat je het vroeg. Versie 1.75 lost beide op, en die oudere downloads zijn verwijderd van de Releases-pagina (de code blijft in de geschiedenis van deze repository).

Het gaat alleen online voor deze, en alleen wanneer de bijbehorende functie wordt gebruikt:

- **Controleer op updates** (alleen wanneer je erop klikt, of elke keer dat de app opent als je **Controleer op updates wanneer de app opent** aanzet, standaard uit) vraagt de Releases-pagina van deze repository om de nieuwste versie. **Update** toont eerst de notities, datum, grootte en SHA-256 van die versie, en downloadt deze alleen van daar als je op **Akkoord en bijwerken** drukt (GitHub ziet je IP-adres, zoals bij elke download). **Forceer update** (Instellingen → Updates, na het tweede keer erop drukken) doet hetzelfde met de nieuwste versie, zelfs als je die al hebt. Het werkt nooit zelfstandig bij, en **Instellingen → Laat me weten wanneer een update beschikbaar is** schakelt de melding uit wanneer een nieuwe versie uit is.
- **Bekijk mijn internet** (standaard uit) pinguut je router, `1.1.1.1` en `8.8.8.8` en zoekt `example.com` op, om te zeggen of je verbinding werkt.
- **De zoekknoppen** in een rapport openen een webzoekopdracht in je browser (Brave Search), inclusief de rij **Community-patches en fix-mods**, die Nexus Mods, GitHub, ModDB en de Steam Workshop doorzoekt voor dat spel. De app zelf vraagt die sites niets en downloadt geen mod.
- **Bekende problemen en patches** (in een rapport, elk alleen wanneer je op de knop drukt) vraagt één site over dat ene spel, via het Steam-nummer, of via de naam als het geen Steam-spel is. Er wordt niets over jou of je PC verzonden. **PCGamingWiki**: `www.pcgamingwiki.com` (de pagina voor het spel en de lijst met secties van die pagina). **Steam: patchnotities**: `api.steampowered.com` (de nieuwslijst van het spel). **Linux: ProtonDB en anti-cheat** (Alleen Linux): `www.protondb.com` (de beoordeling van het spel) en `raw.githubusercontent.com` (de Are We Anti-Cheat Yet-lijst, het hele bestand). Er worden alleen titels en links getoond; de pagina's openen in je browser.
- **Zoek Steam** (in **Kies het spel…** / **Niet het juiste spel?**, alleen wanneer je erop drukt) stuurt de spelnamen die je hebt getypt naar `store.steampowered.com` en toont de overeenkomsten, zodat je kunt aangeven welk spel een programma echt is. **Zoek PCGamingWiki**, ernaast, stuurt die naam naar `www.pcgamingwiki.com` en toont de pagina's (een origineel en een remaster zijn aparte pagina's). Er wordt niets anders verzonden.
- **Spelomslagen uit de winkels** (Instellingen, standaard uit) toont het eigen afbeelding van elk spel op de omslag in het tabblad Spellen. Steam-spellen gebruiken eerst de afbeelding die Steam al op je PC bewaart: de app leest deze uit je Steam-map (`appcache\librarycache`), alleen terwijl de instelling aan is, en er wordt niets voor geladen; anders vraagt de app het aan `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (Epic-spellen), `api.gog.com` (GOG-spellen) of `store.steampowered.com` (elk ander spel, alleen wanneer een Steam-spel dezelfde naam heeft, spaties, streepjes en ™-tekens na, zodat "Forza Horizon5" "Forza Horizon 5" vindt, maar nooit een van de add-on-packs; als de naam niet klopt, **Naam wijzigen** het spel en het wordt opnieuw gezocht; een programma met een korte naam, zoals `PWAAT.exe`, wordt ook gezocht op de naam van de eigen map, "Phoenix Wright Ace Attorney Trilogy", maar een hulpprogramma in de map van een spel neemt nooit de omslag van dat spel over). Een afbeelding die van een ander spel is: rechtermuisknop op de omslag → **Verkeerde omslag**, en de letters worden in plaats daarvan getoond (**Zoek de omslag opnieuw** ongedaan). Er wordt alleen het winkelnnummer of de naam van het spel verzonden, niets over jou of je PC. Een afbeelding die je zelf kiest (rechtermuisknop op een omslag → **Omslagafbeelding…**) blijft op je PC en wordt nooit verzonden. **Zoek een omslag op naam…** in hetzelfde menu werkt met de schakelaar aan of uit: je typt een naam en drukt op Zoeken (de naam gaat naar `store.steampowered.com`, niets anders), kiest het spel in de lijst (de kleine afbeeldingen worden geladen van `steamstatic.com`) en de omslag wordt een keer gedownload van `steamstatic.com` en op je PC bewaard als de eigen afbeelding van dat spel. Het wijzigt alleen de omslag, niet welk spel de app ervan uitmaakt.
- **Spelinstellingen: Zoek op waar een spel zijn instellingen bewaart op PCGamingWiki** (Instellingen, standaard uit): wanneer aan en je op de opzoekknop drukt, gaat alleen de spelnamen naar `pcgamingwiki.com`; het antwoord is de lijst met locaties die de wiki noemt, getoond als "zou hier staan" als ze niet op deze PC staan.
- **Controleer op nieuwe fixes** (in een rapport, alleen wanneer je erop drukt) downloadt één bestand, `fixes.json`, van deze repository via `raw.githubusercontent.com`. Er wordt niets verzonden. Het bestand bevat teksten, links en de namen van fixes die de app al heeft; het kan geen wijziging toevoegen aan je PC die de app niet al aanbiedt.
- **Leg uit met AI** (optioneel; staat eerst uit; er wordt niets verzonden totdat je een AI kiest en op **✨ Leg uit** drukt) stuurt alleen de tekst van dat ene rapport naar de AI die is gekozen in **Instellingen → AI**, met je eigen sleutel:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. De lijst met modellen wordt gelezen van `openrouter.ai/api/v1/models` wanneer je die keuze opent (er wordt niets over jou mee verzonden). **Vrije modellen worden uitgevoerd door providers die wat je verstuurt kunnen bewaren of ermee kunnen trainen**; de app zegt dit naast de keuze, en **Instellingen → Privacy** van je OpenRouter-account kan die providers uitschakelen.
  - **Andere dienst:** alleen het adres dat je typt (het moet beginnen met `https://`, of `http://` voor een dienst op je eigen PC); de app voegt `/chat/completions` toe. Er wordt niets ergens verzonden totdat je er één typt.
  - **Op deze PC (Ollama):** alleen `127.0.0.1`: er verlaat niets de PC.
  - Je sleutel wordt versleuteld op je PC bewaard (voor je Windows-account) en gaat alleen naar het adres van de AI waartoe het behoort. **Test** stuurt één woord ("Beantwoord met het ene woord OK").
- **Leg elk rapport afzonderlijk uit** (optioneel, standaard uit) doet hetzelfde als op **Leg uit** drukken, vanzelf, de eerste keer dat een crashrapport wordt geopend: de tekst van dat rapport gaat naar de AI die je hebt ingesteld (de AI die is gekozen in Instellingen → AI). Rapporten van spellen die normaal zijn gesloten worden links laten.
- **Stel een vraag** (in het tabblad PC, alleen wanneer je op **✨ Vraag** drukt) stuurt je vraag, met wat de app heeft gevonden en voorgesteld voor dat ene probleem (voor een internetuitval: de naam, driver en instellingen van de netwerkkaart), naar dezelfde AI (de one die is gekozen in Instellingen → AI, op het adres hierboven). Een lang antwoord kan tot 3 verzoeken kosten voor één vraag (wanneer een antwoord de lengtelimiet bereikt, vraagt de app om door te gaan, maximaal twee keer); elk verzoek telt op je eigen sleutel. **✨ Vraag AI hierover** (in het tabblad Spellen, voor een spel met probleemrapporten, alleen wanneer je op **Vraag** drukt in het venster) stuurt de naam van dat spel, de laatste 6 probleemrapporten (wat de app in elk heeft gevonden: de titel en waarom, de bevindingen, de feiten, de module waarin het stopte, de logregels die ertoe doen en de foutgebeurtenissen van Windows), de Windows-fixes die voor het spel aan staan (met het aantal probleemrapporten vóór en sinds elk dat de app heeft aangezet) en hoe vaak het sindsdien normaal is gesloten, naar dezelfde AI. Gebruikers- en PC-namen worden eerst verwijderd. Het laatste antwoord wordt op je PC bewaard voor dat spel. Maximaal 3 verzoeken, zoals hierboven. **Rapporteer het** opent alleen het issue-formulier van deze pagina in je browser; er wordt niets gepost totdat je het zelf post.
- **✨ Opzoeken** (in het tabblad PC, bij een programma uit de lijsten, alleen wanneer je erop drukt) stuurt de naam, wat het bestand zegt (wat het is, maker, versie, map, wie het ondertekende, hoeveel kopieën draaien), hoeveel het gebruikt en hoe druk de pc is naar dezelfde AI. **✨ Alles opzoeken** stuurt de namen uit beide lijsten met de maker, de ondertekenaar en de map. Gebruikers- en pc-namen worden eerst weggehaald. **Zoek op het web** opent Google in je browser met de naam van het programma.
- **Zoek fixes op het web** (in een rapport, alleen wanneer je erop drukt; vereist Claude, of OpenRouter met **Laat "Zoek fixes" het web doorzoeken via OpenRouter** aan, ook standaard uit) stuurt dat ene rapport naar je eigen AI, die het web doorzoekt naar fixes: het spel, de fout, wat de rapportpagina toont (de nummers, dingen om te proberen, fixes die je hebt aangezet en hoe ze deden, wat er anders liep) en, van elk log dat de app heeft verzameld, elke foutregel en de laatste 50 regels (maximaal ongeveer 14.000 tekens aan logs). Je Windows-gebruikersnaam en PC-naam worden vervangen door `*` voordat er iets wordt verzonden. Het gaat alleen naar `api.anthropic.com` (Claude) of `openrouter.ai` (OpenRouter).
- **Temperaturen van LibreHardwareMonitor** (alleen als je het draait): de app leest de temperaturen van de processor, het geheugen en het moederbord van de eigen webserver van LibreHardwareMonitor op je PC (`127.0.0.1:8085`), omdat Windows ze niet kan geven zonder een driver. Er verlaat niets de PC, en er wordt niets gevraagd terwijl het niet draait (het kijkt opnieuw elke 2 minuten).
- **Waarden van MSI Afterburner** (alleen met de schakelaar **Gebruik waarden van een monitoringstool die al draait** aan; die is standaard uit, en alleen als je MSI Afterburner draait): de app leest het blok met waarden dat MSI Afterburner deelt op je PC (de gedeelde geheugen, alleen-lezen) en gebruikt het alleen voor een waarde die het zelf niet kon krijgen: de belasting, temperatuur, videogeheugen en stroom van de grafische kaart (zo krijgen AMD- en Intel-kaarten ze), en de belasting en temperatuur van de processor. De andere waarden (ventilatorsnelheden, spanningen, klokken, framerate…) worden opgesomd onder de tegel waartoe ze behoren, met de eigen namen van de tool. Er verlaat niets de PC, er wordt niets gestart of geïnstalleerd, en de instellingen van MSI Afterburner worden niet aangeraakt. Idee: B.K.
- **Temperaturen in Celsius, Fahrenheit of Kelvin**: Instellingen → PC en internet → **Toon temperaturen in** (standaard Celsius; de temperatuurgrafiek van een rapport blijft in °C).
- **Waar een waarde vandaan komt** staat ernaast: klik op de tegel Processor, Geheugen of Grafische kaart in het tabblad PC, en elke waarde eindigt met de bron (Windows, de eigen tool van de grafische driver, LibreHardwareMonitor of MSI Afterburner). Een lijst **Bronnen** daaronder toont elke bron die nu een waarde heeft; met twee of meer, klik je op de one die de tegel moet tonen (bewaard in de instellingen van de app; **Standaard** ongedaan).

## Zelf controleren

Niets hier is verborgen of gecodeerd: de bestanden in de downloads zijn precies deze bestanden, zoals ze zijn. Je kunt de .exe openen met 7-Zip, of de AppImage uitvoeren met `--appimage-extract`, en vergelijken.

- **De code** staat in `desktop/` (de app zelf), `web/` (de schermen), `desktop/win-reader.js` (het deel dat Windows vraagt om de proceslijst, het gebeurtenislogboek en de hardware; zie "Hoe het communiceert met Windows" hierboven) en `desktop/linux-helper.js` (hetzelfde voor Linux).
- **Controleer de SHA-256 van een download.** De release-opmerkingen bevatten de SHA-256 van elk bestand (GitHub toont deze ook, naast elk bestand op de releasepagina). Op Windows, in PowerShell:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

  Op Linux: `sha256sum aGoldenDiagnose.AppImage`. De twee moeten hetzelfde zijn.
- **De downloads worden hier, in het openbaar, gebouwd.** Elke release wordt gemaakt door de eigen machines van GitHub uit de code in deze repository: zie het tabblad **Actions**. De release-opmerkingen geven de SHA-256 van elk bestand en een link naar de run die het heeft gebouwd. Elke release wordt eerst als **draft** gemaakt: de bestanden worden gescand en getest, en pas daarna wordt het handmatig gepubliceerd. Controleer op updates van de app ziet alleen gepubliceerde releases.
- **Elke download bevat een ondertekende attestatie.** GitHub ondertekent een record dat precies aangeeft welke build-run, vanuit welke commit van deze repository, elk bestand heeft gemaakt. Met de [GitHub command-line tool](https://cli.github.com) kun je een download zelf controleren:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

  (of `aGoldenDiagnose.AppImage`). Als het bestand op enige manier is gewijzigd nadat het hier is gebouwd, mislukt de controle.
- **Virusscans:** als de release notes VirusTotal-links vermelden, zijn `aGoldenDiagnose.exe`, de AppImage en `aGoldenDiagnose-windows.zip` daar direct na het bouwen naartoe gestuurd, en tonen de links wat ongeveer 70 antivirus-engines ervan denken.
- **Geen logserver, geen verborgen upload.** De eigen log van de app blijft op je PC. De enige plekken waar hij verbinding mee maakt, staan hierboven vermeld, onder "Wat het via internet verstuurt".
- **Bouw het zelf op Windows,** met Node.js 22:

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

  Het resultaat is `desktop\dist\aGoldenDiagnose.exe`.
- **Bouw het zelf op Linux,** met Node.js 22:

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

  Het resultaat is `desktop/dist/aGoldenDiagnose.AppImage`.

## Verwijderen

**Windows:** de eenvoudigste manier is **Instellingen → Danger zone → Uninstall**: dit zet de **Fixes die je ongedaan kunt maken** terug, haalt de app uit het opstarten met Windows en het Startmenu, verwijdert de instellingen in `C:\Users\<you>\aGolden\aGoldenDiagnose` en vertelt je daarna waar `aGoldenDiagnose.exe` staat, zodat je deze kunt verwijderen. Je rapporten (de `Bestanden`-map) blijven behouden, tenzij je in het pop-upvenster **Ook mijn opgeslagen bestanden verwijderen** aanvinkt; een map die je zelf hebt gekozen voor de rapporten blijft altijd behouden. Handmatig: schakel eerst de fixes uit (**Ongedaan maken** op een rapport, of verwijder de waarden die onder **Fixes die je ongedaan kunt maken** hierboven staan), schakel **Start met Windows** en **Opstarten bij afsluiten** uit als deze aan staan, sluit de app (rechtsklik op het icoon naast de klok → Afsluiten) en verwijder daarna `aGoldenDiagnose.exe` en `C:\Users\<you>\aGolden\aGoldenDiagnose` (of installeer het via [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ongedaan).

**Linux:** **Instellingen → Danger zone → Uninstall** verwijdert de instellingen in `~/aGolden/aGoldenDiagnose` en de autostart- en menu-items en vertelt je waar de AppImage staat; je rapporten blijven behouden, tenzij je het vakje aanvinkt. Handmatig: schakel **Start bij aanmelden**, **Opstarten bij afsluiten** en **Toon in het applicatiemenu** uit als je deze had aangezet, verwijder het opstartoptie uit je spellen in Steam als je deze hebt gebruikt, sluit de app via het icoon in het systeemvak, en verwijder de AppImage en `~/aGolden/aGoldenDiagnose` (en `~/.local/share/aGoldenDiagnose/agd-run.sh`, als deze nog aanwezig is van een oudere versie).

## Opmerkingen

- **Geen synchronisatie in deze versie.** Deze versie heeft geen synchronisatie en geen manier om aan te melden bij een synchronisatieserver. Versies tot en met 1.118 toonden per ongeluk een Claude-schakelaar in Instellingen (die hoort bij de eigenaar's eigen versie); die deed hier nooit iets (er werd niets verzonden) en deze pagina beschreef synchronisatie ten onrechte tot 1 december 2026.
- Windows 10 en 11, 64-bit. Linux, 64-bit, met systemd (de meeste distributies) voor het lezen van de systeemlogs.
- Temperatuur- en vermogensmetingen van de grafische kaart vereisen een NVIDIA-kaart op Windows, of MSI Afterburner die draait met de schakelaar daarvoor ingeschakeld (elke kaart); op Linux werken ze ook op AMD-kaarten. De rest werkt op elke kaart.
- Het verbergen van je namen bij het exporteren vervangt je gebruikersnaam, de naam van je home-map en de naam van je PC overal waar ze voorkomen (namen korter dan 3 letters blijven ongewijzigd, omdat ze zouden kunnen overeenkomen met gewone woorden). Andere dingen die een Spel in zijn eigen logs schrijft, zoals een speler-naam in het spel, blijven zoals ze zijn: controleer de .zip voordat je hem verstuurt als dat voor jou belangrijk is.
- Het systeemvakpictogram op Linux heeft een bureaublad nodig dat systeemvakpictogrammen toont (KDE, Cinnamon en Xfce doen dat; GNOME heeft de AppIndicator-extensie nodig).
- **Steam Deck:** gebruik het in Desktop Mode. In Game Mode is er geen systeemvak en geen venster waarnaar je kunt wisselen; de Steam opstartoptie registreert nog steeds elke run, en het rapport wordt gemaakt de volgende keer dat je de app opent in Desktop Mode.
- **Steam geïnstalleerd als Flatpak:** Steam kan het opstartoptiescript niet zien totdat je het een keer toestaat: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Grafisch gebruik per Spel: NVIDIA-kaarten via `nvidia-smi`; AMD- en Intel-kaarten via de eigen per-programma-tellers van de kernel (geen extra tool nodig).
- Dit is een hobbyproject, aangeboden zoals het is, zonder garantie. Het is niet gelieerd aan enig Spel, launcher of hardwarefabrikant.
- Een probleem gevonden? Open een issue in deze repository (het formulier herinnert je eraan om persoonlijke gegevens eruit te laten). Een beveiligingsprobleem gevonden? Meld het dan privé, zoals [SECURITY.md](.github/SECURITY.md) uitlegt. In de app: **Instellingen → Idee voorstellen of bug melden** (opent deze pagina; de app zelf verstuurt niets).

## Wat er veranderd is

Elke versie en alles wat erin is gewijzigd staat in de [wijzigingslog](CHANGELOG.md). Elke release bevat ook een lijst met de gewijzigde bestanden en links naar de exacte verschillen.

## Licentie

MIT: zie [LICENSE](LICENSE).
