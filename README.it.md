<!-- source-sha256: 329a7a6293a54911df3832c466789d248a5f97aed1aa75861a806547ba9350eb -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

# aGoldenDiagnose

Un'app per Windows e Linux che monitora i tuoi giochi, il tuo PC e la tua connessione internet, raccogliendo tutte le informazioni su un crash o un calo di prestazioni in un unico rapporto che puoi leggere.

È gratuita e open source: il codice in questo repository è esattamente quello da cui vengono create le versioni scaricabili, quindi chiunque può controllare cosa fa prima di eseguirla.

> [!WARNING]
> **Se usata in modo improprio, questa app può modificare il comportamento di Windows o della tua connessione internet.** La maggior parte delle funzionalità si limita alla lettura,
> ma i pulsanti **⚡ … per me** modificano le impostazioni di Windows (le impostazioni della scheda di rete) e i dump di crash possono essere attivati per un gioco. Ogni correzione di rete ha un pulsante **Annulla**. Utilizza una correzione alla volta e premi **Annulla** se la situazione peggiora.
> La scheda **Impostazioni dei giochi** scrive il file di impostazioni di un gioco (o la sua chiave di registro) solo quando premi **Salva le modifiche**,
> dopo averne tenuto una copia com'era: **Ripristina** la riporta.

## Ringraziamenti speciali

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mente umana, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mente umana, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mente umana, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mente umana, test e idee

## Anteprima

| I tuoi giochi | Un rapporto di errore |
|---|---|
| [![La scheda Giochi](screenshots/games.png)](screenshots/games.png) | [![Un rapporto di errore: cosa è successo, cosa provare, correzioni che puoi annullare, la prova](screenshots/report.png)](screenshots/report.png) |
| **Tutti i rapporti: cronologia degli errori, schemi, l'elenco** | **PC e internet (con "Monitora il mio PC" e "Monitora il mio internet" attivati)** |
| [![Tutti i rapporti](screenshots/reports-all.png)](screenshots/reports-all.png) | [![La scheda PC](screenshots/pc.png)](screenshots/pc.png) |
| **Impostazioni (tutto inizia da qui)** | **Controlla aggiornamenti** |
| [![La scheda Impostazioni](screenshots/settings.png)](screenshots/settings.png) | [![La schermata di aggiornamento](screenshots/update.png)](screenshots/update.png) |
| **Impostazioni dei giochi: dove ogni gioco tiene le impostazioni, e le impostazioni stesse** | **Report: un arresto anomalo, e l'elenco dei giochi ordinato per più arresti** |
| [![La scheda Impostazioni dei giochi](screenshots/game-settings.png)](screenshots/game-settings.png) | [![Un report con l'elenco dei giochi ordinato](screenshots/reports-sort.png)](screenshots/reports-sort.png) |

| Scegli il gioco: Cerca Steam | Scegli il gioco: Cerca PCGamingWiki |
|---|---|
| [![Qual è questo gioco? dopo la ricerca su Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Qual è questo gioco? dopo la ricerca su PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

I giochi e i PC in queste immagini sono stati creati a scopo dimostrativo.

## A cosa serve

Quattro schede: **Giochi**, **Report**, **Impostazioni dei giochi** e **PC**, con **Impostazioni** accanto a **Verifica aggiornamenti** in alto.

- **Crash del gioco.** Scegli i giochi da monitorare. Quando uno di essi si chiude da solo, si blocca o esce con un errore, l'app raccoglie i file di registro e i dump di crash di quel gioco e ciò che il sistema ha registrato in quel momento in un report, con la causa più probabile in cima. I report possono essere esportati come .zip per essere inviati a qualcuno che può aiutare.
- **Monitoraggio PC e internet.** Processore, memoria, scheda grafica, unità e connessione, mostrati in tempo reale. Quando qualcosa va storto (memoria quasi piena, scheda grafica troppo calda, connessione che cade) viene registrato con l'ora.
- **Controllo dello stato di salute.** Uno sguardo alle cause comuni di problemi: errori nel registro di sistema, spazio libero, driver, memoria.
- **Impostazioni dei giochi** (Windows, scheda propria). Una mappa di ogni posto del PC dove i giochi tengono le impostazioni (Documents\My Games, Documents, AppData, Saved Games, il registro sotto `HKEY_CURRENT_USER\Software`, la cartella di ogni gioco monitorato, le copie cloud in `userdata` di Steam), con ciò che è stato trovato in ciascuno. Scegli un gioco per vedere i suoi file di impostazioni come impostazioni chiare dai nomi semplici (Schermo, Grafica, Audio, Comandi), con scelte per la modalità finestra e cursori per la qualità, oppure come il file stesso. Nulla viene scritto finché non premi **Salva le modifiche**, e prima viene tenuta una copia del file com'era (**Backup**, **Ripristina**). Un gioco non installato mostra dove sarebbero le sue impostazioni. Vedi **Cosa tocca sul tuo PC** per sapere esattamente cosa legge e cosa scrive.
- **Report, elenco dei giochi ordinato come vuoi:** A–Z, report più recente, più report o più arresti anomali (ricordato su questo PC).
- **I report di arresto anomalo occupano poco spazio.** Un dump che un report precedente dello stesso gioco contiene già non viene copiato di nuovo (viene letto dov'è), e un dump grande (32 MB o più) viene tenuto solo nei 2 report più recenti di quel gioco (i più vecchi tengono ciò che diceva). **Impostazioni → Spazio per i report di arresto anomalo** (Nessun limite all'inizio; 1, 2, 5 o 10 GB): oltre il limite vanno via prima i dump grandi dei report più vecchi, poi i report più vecchi; il report più recente di ogni gioco viene sempre tenuto.
- **Modelli.** La scheda Reports analizza anche i report insieme: lo stesso gioco che fallisce ripetutamente, lo stesso file driver negli arresti anomali di giochi diversi, o più giochi che falliscono entro pochi minuti l'uno dall'altro (il che indica il PC, non i giochi).
- **Soluzioni dal web.** Un report ha pulsanti che cercano sul web quel gioco e quell'errore.
- **Condivisione di un report.** Esportalo come .zip; puoi scegliere di sostituire il tuo nome utente e il nome del tuo PC con asterischi in ogni file dello .zip prima (il report conservato sul tuo PC non viene modificato).
- **Chiedere aiuto su Discord.** **Copia per Discord** mette una versione breve del report negli appunti (con il tuo nome utente e il nome del tuo PC nascosti), pronto per essere incollato.
- **Cronologia degli arresti anomali.** La scheda Reports mostra quali giochi hanno avuto più problemi di recente e, per un gioco: quanti, negli ultimi 7 e 30 giorni, per quanto tempo di solito funziona prima di fallire, i tipi di problemi e una barra a settimana per le ultime 12 settimane.
- **Soluzioni che puoi annullare** (Windows). Su un report, modifiche che puoi provare una alla volta, con una ricerca. Solo per quel gioco: ottimizzazioni a schermo intero disattivate, la scheda grafica ad alte prestazioni, esegui come amministratore (concede al gioco l'accesso completo al tuo PC, Windows chiede ogni volta che si avvia e alcuni giochi o anti-cheat rifiutano di funzionare in questo modo), il gioco esegue il suo ridimensionamento DPI, Auto HDR disattivato, ottimizzazioni per giochi in finestra disattivate, modalità compatibilità Windows 8 o Windows 7. Per ogni gioco: registrazione in background di Xbox Game Bar disattivata, le sue acquisizioni disattivate, il pulsante Xbox del controller non apre più, Game Mode disattivato, frequenza di aggiornamento variabile per giochi in finestra disattivata e piano di risparmio energetico ad alte prestazioni di Windows. Nulla cambia finché non premi **Attiva**; **Annulla** ripristina esattamente ciò che c'era prima e Reset e Disinstalla nella Zona Pericolosa li annullano tutti per primi. Ogni soluzione attivata dall'app mostra i report dei problemi nei 7 giorni precedenti e successivi, conteggiati dai tuoi report sul tuo PC, e quelli che hanno aiutato sono elencati per primi.
- **Avvia un gioco in una finestra.** Per i giochi creati su Unity, Unreal Engine o Source, un report mostra l'opzione di avvio che avvia quel gioco in una finestra o senza bordi, da incollare nel suo launcher. L'app identifica l'engine dai file accanto al gioco; non modifica nulla da sola.
- **Problemi noti e patch per un gioco.** Su un report, un pulsante per ogni sito, richiesto solo quando lo premi: [PCGamingWiki](https://www.pcgamingwiki.com) (i titoli delle sezioni di correzione del gioco, ognuno che apre la wiki), Steam (le ultime notizie e note di patch del gioco; uno dai 3 giorni precedenti al problema segnalato) e su Linux [ProtonDB](https://www.protondb.com) e [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Sotto di essi, **Altre cose da provare**: l'elenco delle correzioni dell'app, che **Verifica nuove correzioni** aggiorna da questa pagina senza una nuova versione dell'app.
- **Gioco sbagliato? Sceglilo tu stesso.** L'app nomina un gioco dai dettagli del file del suo programma, che può essere il nome di un'altra edizione. **Scegli il gioco…** su un gioco, o **Gioco sbagliato?** su un report, imposta il suo nome e, se vuoi, a quale gioco appartiene: **Cerca su Steam** e **Cerca su PCGamingWiki** (ognuno solo quando lo premi) elencano le corrispondenze per il nome digitato, oppure incolli il link o il numero Steam del gioco. Il nome viene utilizzato per i report e le ricerche del gioco, il numero Steam per le note di patch e la pagina PCGamingWiki per quel pulsante su un report.
- **Correzioni rapide su un report.** **Verifica i file del gioco** chiede al launcher del gioco di controllare i suoi file: Steam li controlla da solo, l'Epic Games Launcher apre la sua verifica, GOG Galaxy apre la pagina del gioco e per Battle.net, l'app EA, Ubisoft Connect e l'app Xbox indica dove si trova la sua riparazione; **Cancella le cache degli shader…** cancella le cache degli shader dei driver grafici e quelle di Steam del gioco dopo averne mostrato le dimensioni (vengono ricostruite da soli).
- **Modifiche del driver.** La scheda Reports indica quando i problemi sono iniziati dopo l'aggiornamento del driver grafico o del sistema.
- **Interruzioni di internet analizzate.** Dopo un'interruzione, l'app legge il nome, il driver e le impostazioni della scheda di rete e dice cosa provare. Un pulsante **… per me** modifica un'impostazione della scheda per te (Windows chiede prima) e **Annulla** la ripristina. Il **report delle interruzioni** elenca ogni interruzione con l'ora e la durata, pronto per essere inviato al tuo provider.
- **Cosa hai modificato.** Annota ciò che hai modificato tu stesso (ad esempio "nuovo cavo Cat 6"), accanto alle modifiche apportate dall'app per te, con le interruzioni al giorno prima e dopo ciascuna di esse, in modo da poter vedere se ha aiutato.
- **Spiega con l'IA (facoltativo).** Un report o un problema può essere spiegato dall'IA che scegli in Impostazioni → IA, sempre con la tua chiave: Claude, OpenRouter (modelli gratuiti segnati, dimensione del contesto di ogni modello mostrata, e l'elenco si può ordinare per contesto più grande o prezzo più basso), qualsiasi servizio compatibile con OpenAI, o un modello di IA locale sul tuo PC. **Chiedi informazioni** accetta una domanda su un problema della scheda PC. **Spiega ogni report singolarmente** spiega un nuovo report di arresto anomalo la prima volta che lo apri. Tutto questo è disattivato finché non lo configuri.
- **L'IA rimane fuori dalla vista finché non la vuoi.** Impostazioni → IA → **Mostra le funzionalità IA** inizia disattivato: finché non lo attivi, nulla sull'IA viene visualizzato da nessuna parte nell'app (nessun pulsante Spiega o Chiedi, nessuna impostazione IA), ogni impostazione IA è disattivata e nulla viene mai inviato a un'IA. Disattivandolo di nuovo, disattiva anche le sue impostazioni IA.
- **Elenco lunghi rimangono ordinati.** Ogni elenco che può diventare lungo ha una casella di ricerca e qualsiasi cosa che si accumula può essere ignorata, nascosta o archiviata.
- **Link "Realizzato con" (disattivato per impostazione predefinita).** Una casella di controllo **Aggiungi un link "Realizzato con"** si trova accanto a **Copia il riepilogo** e **Copia per Discord** su un report. Quando è selezionata, il testo copiato termina con una riga vuota e `Realizzato con aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`. Nient'altro viene aggiunto e nulla viene inviato; l'app ricorda la tua scelta su questo PC.
- **Aggiornamenti che scegli.** **Verifica la presenza di aggiornamenti** si trova in alto. L'app non controlla mai da sola a meno che tu non attivi **Impostazioni → Verifica la presenza di aggiornamenti all'apertura dell'app** (disattivato per impostazione predefinita). Quando è disponibile una nuova versione, il pulsante diventa **Aggiorna alla v…**. **Impostazioni → Aggiornamenti** ha anche **Forza aggiornamento**, che reinstalla l'ultima versione anche quando è quella che hai (utile quando un aggiornamento si è bloccato). **Impostazioni → Aggiornamenti → Installa subito quando premo Verifica aggiornamenti** (disattivato per impostazione predefinita): su, un controllo che avvii va direttamente alla schermata **Accetta e aggiorna** per la versione trovata; disattivato, mostra solo ciò che ha trovato e attende **Aggiorna alla v…**.
- **Il tuo aspetto.** Tema scuro, chiaro o AMOLED, dimensione del testo e minimizza o chiudi nella barra delle applicazioni.
- **Avvia la configurazione.** La prima volta che lo apri (e una volta dopo un aggiornamento), una breve configurazione esamina ogni impostazione, una schermata alla volta, tutte disattivate finché non le attivi. **Salta la configurazione iniziale** lascia tutto disattivato; **Impostazioni → Configurazione iniziale → Esegui di nuovo la configurazione iniziale** la esegue di nuovo.
- **Chiedi prima di uscire** (disattivato per impostazione predefinita): la X e **Esci** chiedono prima. La domanda ha una casella **Non chiedere più** : selezionandola e premendo **Esci** disattiva di nuovo questa impostazione.
- **Impostazioni → Zona pericolosa** (chiusa finché non la apri): **Ripristina l'app**, **Disinstalla** e **Disinstalla ed elimina le sue impostazioni**. Ogni pulsante deve essere premuto 3 volte, quindi l'app chiede una volta di più e mostra esattamente cosa verrà eliminato. I file salvati con essa rimangono.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français (tradotto a mano), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Le altre 13 sono state tradotte con un modello AI locale e poi verificate: alcune righe potrebbero rimanere in inglese o risultare un po' rigide. Benvenuti i suggerimenti (apri una segnalazione).

La configurazione iniziale chiede per prima (Come Windows, o una lingua). **Settings → Language** la modifica in qualsiasi momento: un menu che puoi
chiudere, con una casella di ricerca (per il nome della lingua, il suo nome inglese o il suo codice). Ogni testo è all'interno dell'app stessa
(`web/lang/`): nulla viene tradotto online e nulla viene scaricato. I rapporti di errore, le copie e le risposte dell'AI seguono la
lingua; i log di gioco e i messaggi di Windows rimangono come sono.

## Download e avvio

All'inizio, tutto è **disattivato** su entrambi i sistemi: ogni interruttore in **Impostazioni** è spento la prima volta che lo apri, inclusi il monitoraggio del tuo PC, della tua connessione internet e dei tuoi giochi, le notifiche, l'avvio con Windows, il mantenimento attivo, le opzioni della tray, le opzioni AI e **Controlla aggiornamenti all'apertura dell'app**. (Le poche impostazioni che sono valori, come quando la memoria è considerata quasi piena, partono da un valore sensato ma non fanno nulla finché non attivi il monitoraggio.) Apri **Impostazioni** e attiva ciò che desideri.

**Windows 10 e 11 (64-bit)**

1. Scarica **aGoldenDiagnose.exe** dall' [ultima versione](../../releases/latest).
2. Esegui il file da qualsiasi cartella desideri (Download, Desktop, una chiavetta USB…). Non c'è nulla da installare e puoi spostare il
   .exe altrove in seguito: continua a funzionare.

Ovunque si trovi il .exe, tutto ciò che l'app conserva viene memorizzato in una cartella, `C:\Users\<you>\aGolden\aGoldenDiagnose`:
le sue impostazioni in `Settings` e i suoi report in `Files` (a meno che tu non scelga un'altra cartella in Impostazioni). Non esiste un programma di supporto: dalla versione 2.0 l'app chiede direttamente a Windows (un precedente `bin\agd-helper.exe` viene eliminato la prima volta che la versione 2.0
o successiva si avvia). (L'app stessa, come qualsiasi app monofile creata con Electron, estrae i propri file di programma in
`%LOCALAPPDATA%\Temp\aGoldenDiagnose` ogni volta che si apre; nulla di tuo viene conservato lì.)

L'aggiornamento da una versione precedente sposta le sue impostazioni una volta da `%APPDATA%\aGoldenDiagnose` in quella cartella (la vecchia
cartella viene eliminata solo dopo che la copia è stata verificata). Le tue impostazioni e i tuoi report vengono conservati. (Una copia della vecchia edizione,
dalla 1.78 alla 1.118, si aggiorna al singolo .exe tramite `aGoldenDiagnose-windows.zip` nella pagina delle release; quel zip
contiene il .exe e un innocuo file segnaposto chiamato `agd-helper.exe` (alcune parole di testo, non un programma), e il singolo .exe pulisce la vecchia
cartella al primo avvio. Una copia che si è aggiornata con la versione 1.119 alla 1.146 può ancora avere una cartella `resources` accanto
al .exe, contenente `app.asar` e `elevate.exe`: nulla li utilizza, elimina quella cartella manualmente. I nuovi download non
hanno bisogno dello zip.)

Oppure installalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), che installa e aggiorna le app aGolden su Windows (inserisce aGoldenDiagnose.exe in `C:\Users\<you>\aGolden\aGoldenDiagnose`; le tue impostazioni e i tuoi report vengono conservati). Mostra solo ciò che ha trovato quando premi **Controlla aggiornamenti** e non installa nulla finché non premi **Aggiorna**.

Windows potrebbe mostrare "Windows ha protetto il tuo PC" la prima volta, perché il file non ha una firma a pagamento. Seleziona **Maggiori informazioni → Esegui comunque**.

**Come comunica con Windows (nessun programma di supporto).** Tutto ciò di cui aGoldenDiagnose ha bisogno da Windows viene richiesto dall'app
stessa, dal suo codice, tramite le funzioni native di Windows (le stesse utilizzate da Task Manager e Visualizzatore eventi), con la
piccola libreria open-source [koffi](https://koffi.dev) (licenza MIT) che permette all'app di chiamarle. Nessun altro programma viene scritto su disco
o eseguito per esso. Quel codice è [`desktop/win-reader.js`](desktop/win-reader.js), un singolo file che puoi leggere; viene eseguito come una seconda
copia dell'exe dell'app, avviata dall'app stessa.

- **Cosa fa:** osserva i giochi dall'esterno, come Task Manager (se è in esecuzione, quanta CPU,
  memoria e scheda grafica utilizza, se la sua finestra risponde, come è terminato), legge il registro eventi di Windows in caso di crash,
  trova e copia i log di gioco e i file di crash nel report, legge le temperature e lo stato della scheda di rete per
  la scheda PC, legge ciò che **Check my PC** controlla (unità, memoria, Windows Update, Windows Security, il piano di risparmio energetico,
  le impostazioni della scheda di rete e le sue voci nel registro eventi, e per i giochi: se i runtime Microsoft Visual C++ e i vecchi file DirectX sono installati, le impostazioni di timeout del driver grafico, la pianificazione GPU, l'integrità della memoria, la modalità gioco e la registrazione in background di Game Bar, letti dal registro di sistema, il codice di arresto in cima a ogni dump di schermata blu in C:\Windows\Minidump quando Windows lo consente di leggere, e le date di installazione di programmi, driver e aggiornamenti di Windows degli ultimi 60 giorni, per mostrare cosa è cambiato appena prima che iniziassero i crash; Ask about it (Claude) ottiene solo il numero, mai i nomi. Il report elenca i programmi e gli aggiornamenti installati negli ultimi 60 giorni: controllalo prima di condividerlo.), e apre gli strumenti di Windows (Gestione dispositivi e simili) quando premi i loro pulsanti.
- **Cosa può farlo fare:** solo aGoldenDiagnose. L'app lo avvia e comunica con esso tramite la sua pipe privata
  (il suo input standard); nessun altro programma può scriverci, e non apre alcuna porta di rete, pipe denominata o
  file per ricevere ordini.
- **Cosa non fa mai:** non inietta nulla nei giochi o legge la loro memoria, non scarica nulla e non invia
  nulla da nessuna parte. Gli unici programmi che avvia sono `nvidia-smi` di NVIDIA (per la temperatura della scheda grafica, se
  ne hai una), gli strumenti di Windows quando premi i loro pulsanti, Windows PowerShell per i casi elencati di seguito, e
  aGoldenDiagnose stesso di nuovo se **Keep alive** è attivo (e solo un file i cui dettagli indicano che è aGoldenDiagnose).
- **Chiudi forzatamente** (offerto quando apri una seconda copia mentre una è già aperta): se la copia aperta è in esecuzione come amministratore e Windows rifiuta di chiuderla, appare un messaggio che lo indica e chiede prima. Solo dopo **Sì** l'app avvia Windows PowerShell una volta, senza finestra, per chiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiude quella copia; non viene eseguito altro. **No** lascia tutto invariato.
- **Dove viene utilizzato Windows PowerShell** (quello di Windows, nascosto, mai in background su un timer): quando premi
  **Check my PC**, apri la pagina della scheda di rete, o un report controlla di cosa hanno bisogno i giochi (per leggere i dati di gestione di Windows:
  stato delle unità, memoria, aggiornamenti di Windows, Windows Security, impostazioni della scheda di rete); nei due passaggi che richiedono
  i diritti di amministratore, solo dopo averli premuti (Windows chiede prima ogni volta): **Controllo approfondito (come amministratore)** e
  i pulsanti **⚡ … per me** della scheda di rete (e i loro **Annulla**); e quando attivi o disattivi i dump di crash di Windows per un
  gioco, che scrive l'impostazione di Windows tramite `reg.exe` di Windows, come amministratore (Windows chiede prima), con solo un
  nome di gioco semplice e una cartella.

**Linux (64-bit)**

1. Scarica **aGoldenDiagnose.AppImage** dall' [ultima versione](../../releases/latest).
2. Rendilo eseguibile e avvialo: clic destro → Proprietà → "Consenti l'esecuzione del file come programma", oppure in un terminale `chmod +x aGoldenDiagnose.AppImage` e poi `./aGoldenDiagnose.AppImage`. Non c'è nulla da installare.

Se non si avvia, il tuo sistema potrebbe non avere FUSE 2, che viene utilizzato dalle AppImage (su Ubuntu 22.04 e successive: `sudo apt install libfuse2`, oppure `libfuse2t64` su 24.04). Non richiede mai i diritti di amministratore da solo.

## Cosa funziona solo come amministratore

Tutto funziona senza diritti di amministratore. Come amministratore (clic destro → Esegui come amministratore, oppure l'interruttore **Esegui come amministratore** sulla sua scheda in aGoldenHub), aGoldenDiagnose esegue queste operazioni senza che Windows chieda ogni volta (senza, il prompt di Windows chiede prima, ogni volta):

- **Dump di crash** attivati o disattivati per un gioco.
- Lo stato di salute del **disco** (usura, temperatura, errori).
- Le correzioni **⚡ … per me** della scheda di rete (e la loro **Annulla**).

## Cosa tocca sul tuo PC

**Windows**

| | |
|---|---|
| **Letture** | L'elenco dei programmi in esecuzione (per rilevare l'avvio e la chiusura di un gioco monitorato), i file di registro e dump di crash nelle cartelle dei giochi che monitori, il registro eventi di Windows e le letture hardware (processore, memoria, scheda grafica, unità e i loro sensori di temperatura, adattatori di rete e le impostazioni di risparmio energetico dell'adattatore di rete dopo una disconnessione da internet, tutte in sola lettura). |
| **Scritture** | Tutto in una cartella, `C:\Users\<you>\aGolden\aGoldenDiagnose`: i suoi report e log in `Files` (o `Documents\aGolden\aGoldenDiagnose\Files` o `Documents\aGoldenDiagnose`, se una versione precedente li aveva già salvati lì: nulla viene spostato automaticamente), le sue impostazioni in `Settings` (trasferite lì una volta da `%APPDATA%\aGoldenDiagnose`), la tua chiave Claude (se ne aggiungi una) crittografata per il tuo account Windows (DPAPI) in `Settings\vault.json`, mai in testo semplice, e un report che esporti come .zip, o un report di errore che salvi come .txt, in `Exports` accanto ai report (o `Downloads\aGoldenDiagnose` se lì ci sono ancora file). Quando premi **Aggiorna** o **Forza aggiornamento**, scarica la nuova versione e sostituisce il suo .exe con essa. Quando **Monitora il mio PC** è attivo, conserva anche gli ultimi due minuti di letture (utilizzo e temperature di processore, scheda grafica e memoria, e fino a 5 nomi di programmi più attivi) in `last-readings.json` nella sua cartella delle impostazioni, in modo che un arresto improvviso possa essere spiegato dopo il riavvio; disattivando **Monitora il mio PC** quel file viene eliminato. Nient'altro. |
| **Un messaggio da aGoldenHub** | Solo se usi [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) e clicchi su questa app lì mentre è già aperta, e Windows non permette all'Hub di alzare la finestra: l'Hub scrive `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt`, contenente un timestamp e nient'altro. L'app cerca quel file circa due volte al secondo, lo elimina e porta la sua finestra in primo piano. Se l'app non lo ha preso dopo circa un secondo, l'Hub lo elimina da solo; l'app elimina anche un eventuale file residuo all'avvio. Nulla viene letto dalla nota e nulla va online. `quit.txt` funziona allo stesso modo: aGoldenHub lo lascia prima di aggiornare o chiudere l'app, e una seconda copia di questa app lo lascia quando scegli **Forza chiusura e apri questa**; la copia aperta lo elimina e si chiude normalmente. |
| **Modifiche a Windows** | Nessuna, a meno che tu non prema **Attiva** su una delle **Correzioni annullabili** (sotto), o attivi **Avvia con Windows** o **Mantieni attivo**, che aggiungono l'app ai programmi che si avviano all'accesso (il metodo Windows normale, senza attività pianificate o servizi). Disattivandoli, viene rimossa di nuovo. Con **Mantieni attivo** attivato, l'app e il suo piccolo helper si riavviano a vicenda se uno dei due viene terminato. Il pulsante **Dump di crash…** su un gioco, se lo usi, chiede a Windows (una volta, con una richiesta di amministratore) di conservare un piccolo dump di crash per quel gioco; premendolo di nuovo lo disattiva. I pulsanti **… per me** sotto una disconnessione da internet, se ne premi uno (due volte) e accetti la richiesta di amministratore di Windows, modificano quell'impostazione specifica della tua scheda di rete in una delle scelte elencate dalla scheda stessa; **Annulla** sotto **Cosa hai modificato** la ripristina. Le **Scorciatoie di Windows** nella scheda PC aprono solo gli strumenti di Windows (come Gestione dispositivi); non modificano nulla da soli. |
| **Privilegi di amministratore** | Non necessari. Solo i pulsanti opzionali **Controllo approfondito (come amministratore)** e **Dump di crash…** li richiedono, una volta ciascuno, e solo quando li premi. |
| **File dei giochi** | Mai modificati, tranne i file di impostazioni di un gioco che scegli di salvare nella scheda **Impostazioni dei giochi** (riga seguente). Altrimenti legge solo log e dump di arresti anomali. Non tocca la memoria di un gioco né il suo anti-cheat. **Verifica i file del gioco** chiede solo al launcher del gioco di controllarli (il controllo lo fa il launcher). Da quale launcher viene un gioco si legge nei file che i launcher stessi tengono (i manifesti di installazione di Epic in `C:\ProgramData\Epic`, il `goggame-<id>.info` di un gioco GOG, `.build.info`, `__Installer`, `uplay_install.state`, le cartelle XboxGames / WindowsApps). |
| **Impostazioni dei giochi** | **Legge** solo quando apri la scheda Impostazioni dei giochi o premi **Ricerche ripetute** (l'elenco viene riusato per un minuto; nulla gira in background): piccoli file di impostazioni (ini, cfg, json, xml e simili) in Documents\My Games, Documents, AppData\Local, AppData\LocalLow, AppData\Roaming, Saved Games, la cartella di ogni gioco monitorato e la cartella `userdata` di Steam, e il registro sotto `HKEY_CURRENT_USER\Software`. **Scrive** solo quando premi **Salva le modifiche** o **Ripristina**, e solo il file o la chiave di registro che stai guardando: un file di impostazioni viene scritto dopo averne tenuto una copia com'era; per un gioco che tiene le impostazioni in `HKEY_CURRENT_USER\Software\<company>\<game>`, i valori che hai cambiato vengono scritti con il `reg.exe` di Windows, dopo un `reg export` dell'intera chiave. I **Backup** vanno in `C:\Users\<you>\aGolden\aGoldenDiagnose\Files\Game settings\Backups`, una cartella per file, tenuti i 10 più recenti (Impostazioni → Backup tenuti per file); **Ripristina** ne riporta uno (un backup del registro viene importato con `reg.exe`). Disattivati all'inizio: **Rendi un file di sola lettura dopo averlo salvato** (mette il segno di sola lettura al file) e **Aspetta mentre il gioco è in esecuzione** (una modifica fatta mentre gira viene scritta quando si chiude). Nulla viene inviato da nessuna parte, tranne la ricerca facoltativa su PCGamingWiki (sotto). |
| **Correzioni annullabili** | Solo quando premi **Attiva** su un report, e solo nelle tue impostazioni Windows (HKCU, senza amministratore): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (una parola sulla riga del .exe di quel gioco: ottimizzazioni a schermo intero disattivate, esegui come amministratore, scalatura DPI elevata da parte del gioco, compatibilità con Windows 8 o 7), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (un'impostazione sulla riga del .exe di quel gioco: la scheda grafica ad alte prestazioni, Auto HDR disattivato, ottimizzazioni per giochi in finestra disattivate; e sulla sua riga `DirectXUserGlobalSettings`, frequenza di aggiornamento variabile disattivata per ogni gioco), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (registrazione in background della Barra di gioco), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (acquisizioni della Barra di gioco), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 e `AutoGameModeEnabled` = 0 (il pulsante Xbox, Modalità gioco), e il piano di alimentazione in uso (l'app esegue `powercfg.exe` di Windows per leggerlo, per impostare Alte prestazioni e su Annulla per impostare quello che era in uso prima; senza amministratore). Una riga di un gioco può contenere diverse di queste; attivandone una o annullandola, si modifica solo la sua parola o impostazione. **Esegui come amministratore** dà a quel gioco pieno accesso al tuo PC; Windows chiede ogni volta che si avvia, e alcuni giochi o anti-cheat rifiutano di eseguirsi in quel modo. Ciò che c'era prima viene conservato in `fixes.json` nella sua cartella delle impostazioni, con il percorso del .exe di ogni gioco che ha modificato (un percorso può contenere il tuo nome utente Windows); rimane sul tuo PC e non è mai in un report o un'esportazione. **Annulla** lo ripristina esattamente. Ripristina o Disinstalla (Zona pericolosa) li rimette tutti a posto prima. |
| **Cache shader** | Solo quando premi **Cancella cache shader…** su un report e confermi: svuota le cache shader dei driver grafici in `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) e `C:\ProgramData\NVIDIA Corporation\NV_Cache`, e la cache shader di Steam del gioco. |

**Linux**

| | |
|---|---|
| **Reads** | Ciò che Linux pubblica sulla esecuzione dei programmi in `/proc` (lo stesso posto da cui legge `top`), i file di registro e di crash dei giochi che osservi (per i giochi eseguiti tramite Proton o Wine, all'interno del loro prefisso), il registro di sistema tramite `journalctl` (crash, driver della scheda grafica, esaurimento della memoria, errori hardware e del disco) e le letture hardware da `/sys`, `df` e, sulle schede NVIDIA, `nvidia-smi`. |
| **Writes** | Tutto in una cartella, `~/aGolden/aGoldenDiagnose`: i suoi report e log in `Files` (o `~/Documents/aGoldenDiagnose`, se una versione precedente li conservava già lì), le sue impostazioni in `Settings` (trasferite lì una volta da `~/.config/aGoldenDiagnose`) e un report che esporti come .zip, o un report di errore che salvi come .txt, in `Exports` accanto ai report (o `~/Downloads/aGoldenDiagnose` se lì sono ancora presenti dei file). Quando premi **Update** o **Force update**, scarica la nuova AppImage e la mette al posto di quella vecchia. Se usi l'opzione di avvio di Steam (sotto): lo script `~/aGolden/aGoldenDiagnose/agd-run.sh` e alcuni piccoli file per ogni gioco eseguito in `~/aGolden/aGoldenDiagnose/runs`, eliminati una volta creato il report (o dopo 7 giorni). Quando **Watch my PC** è attivo, conserva anche gli ultimi due minuti di letture (utilizzo e temperature di processore, scheda grafica e memoria, e fino a 5 nomi dei programmi più attivi) in `last-readings.json` nella sua cartella delle impostazioni; disattivando **Watch my PC** quel file viene eliminato. Nient'altro. |
| **Modifiche al sistema** | Nessuna, a meno che tu non attivi **Start when I sign in** o **Keep alive**, che inseriscono un piccolo file, `~/.config/autostart/aGoldenDiagnose.desktop`, nella tua cartella di avvio automatico, o **Show in the applications menu**, che ne inserisce uno in `~/.local/share/applications`. Disattivandoli, vengono eliminati. Con **Keep alive** attivo, il suo helper riavvia l'app se l'app viene terminata. |
| **Administrator rights** | Mai richiesti. Solo il pulsante opzionale **Deep check (asks for your password)**, quando lo premi, esegue `smartctl` tramite la richiesta di password del tuo sistema (`pkexec`) per leggere lo stato di salute di ciascun disco. Legge soltanto. |
| **Game files** | Mai modificati. Non si attacca ai giochi (nessun ptrace), non legge la loro memoria e non tocca i loro sistemi anti-cheat. **Verify the game's files** chiede solo a Steam di controllarli. |
| **Shader caches** | Solo quando premi **Clear shader caches…** su un report e confermi: svuota `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` e la cache degli shader di Steam del gioco. |

Linux non permette a un programma esterno di vedere come è terminato un gioco, o se la sua finestra ha smesso di rispondere. Da solo, l'app riconosce un crash da ciò che lascia dietro di sé: un core dump registrato da systemd, un crash report in `/var/crash` (Ubuntu, Mint), una riga nel log di sistema, i file di crash e i log del gioco stesso. Il pulsante **Crash dumps…** (solo Windows) non viene mostrato.

### L'opzione di lancio di Steam (Linux, opzionale)

Per avere il quadro completo, avvia un gioco tramite un piccolo script: **Impostazioni → Linux → Copia l'opzione di lancio**, quindi in Steam incollala in **Proprietà → Generale → Opzioni di lancio**. Assomiglia a `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`.

Hai utilizzato l'opzione di lancio prima di questa versione? Era in `~/.local/share/aGoldenDiagnose`; l'app l'ha spostata e ha lasciato un file di due righe nel vecchio posto che passa al nuovo script, in modo che i tuoi giochi continuino ad avviarsi. Incolla la nuova opzione di lancio una volta (Impostazioni la mostra), quindi quel vecchio file può essere eliminato.

- Il report ha quindi il **vero codice di uscita** del gioco (o il segnale che lo ha terminato, come un segmentation fault) e **tutto ciò che il gioco ha stampato** durante l'esecuzione, il che spesso indica cosa è andato storto.
- I giochi avviati in questo modo vengono monitorati anche quando **Monitora i giochi dai miei launcher separatamente** è disattivato.
- Se aGoldenDiagnose è stato chiuso mentre il gioco era in esecuzione, il report viene creato la prossima volta che viene aperto.
- Opzionale: **Il log di Proton** (disattivato finché non lo attivi) chiede a Proton di scrivere il suo log dettagliato per quelle esecuzioni e lo aggiunge al report. Può rallentare un gioco e diventare di grandi dimensioni.
- Lo script è un file di testo semplice che puoi leggere: avvia il gioco esattamente come richiesto da Steam, annota quando è iniziato e terminato e il suo codice di uscita, e salva ciò che il gioco ha stampato. Non avvia nient'altro e non invia nulla da nessuna parte. Per smettere di usarlo, elimina l'opzione di lancio in Steam.

## Cosa invia su Internet

Da solo: niente. Non c'è account, nessun tracciamento e nessun "chiamata a casa". Niente viene caricato da Internet quando si apre: il correttore ortografico di Windows è disattivato, quindi nessun dizionario ortografico viene scaricato.

**Le versioni precedenti si connettevano a internet da sole.** Le versioni 1.73 e precedenti controllavano autonomamente questa pagina per una nuova versione, circa un secondo dopo l'apertura (e di nuovo dopo essere tornati all'app dopo 30 minuti) e, su Windows, scaricavano un dizionario ortografico da Google all'avvio. Non veniva installato nulla e nessuna informazione su di te o sul tuo PC veniva inviata oltre a quanto mostrato da una normale richiesta web (il tuo indirizzo IP e, su GitHub, il nome dell'app), ma avveniva senza che tu lo richiedessi. La versione 1.75 risolve entrambi i problemi e i download più vecchi sono stati rimossi dalla pagina delle Release (il loro codice rimane nella cronologia di questo repository).

Si connette a internet solo per questi scopi, e solo quando viene utilizzata la funzionalità corrispondente:

- **Verifica aggiornamenti** (solo quando lo premi, o ogni volta che l'app si apre se attivi **Verifica aggiornamenti all'apertura dell'app**, disattivato per impostazione predefinita) chiede alla pagina Releases di questo repository per la versione più recente. **Aggiorna** mostra prima le note, la data, le dimensioni e l'SHA-256 di quella versione, e la scarica da lì solo se premi **Accetto e aggiorna** (GitHub vede il tuo indirizzo IP, come per qualsiasi download). **Forza aggiornamento** (Impostazioni → Aggiornamenti, dopo averlo premuto una seconda volta) fa lo stesso con l'ultima versione anche se la possiedi già. Non si aggiorna mai da solo, e **Impostazioni → Avvisami quando è disponibile un aggiornamento** disattiva la notifica quando esce una nuova versione.
- **Monitora la mia connessione internet** (disattivato per impostazione predefinita) esegue il ping del tuo router, `1.1.1.1` e `8.8.8.8` e cerca `example.com`, per verificare se la tua connessione funziona.
- **I pulsanti di ricerca** in un report aprono una ricerca web nel tuo browser (Brave Search), inclusa la riga **Patch e mod della community**, che cerca su Nexus Mods, GitHub, ModDB e il Workshop di Steam per quel gioco. L'app stessa non chiede nulla a questi siti e non scarica alcuna mod.
- **Problemi noti e patch** (su un report, ciascuno solo quando ne premi il pulsante) chiede a un sito informazioni su quel gioco specifico, tramite il suo numero Steam, o tramite il suo nome se non è un gioco Steam. Nessuna informazione su di te o sul tuo PC viene inviata. **PCGamingWiki**: `www.pcgamingwiki.com` (la sua pagina per il gioco e l'elenco delle sezioni di quella pagina). **Steam: note patch**: `api.steampowered.com` (l'elenco delle notizie del gioco). **Linux: ProtonDB e anti-cheat** (solo Linux): `www.protondb.com` (la valutazione del gioco) e `raw.githubusercontent.com` (l'elenco Are We Anti-Cheat Yet, l'intero file). Vengono mostrati solo i titoli e i link; le pagine si aprono nel tuo browser.
- **Cerca su Steam** (in **Scegli il gioco…** / **Non è il gioco giusto?**, solo quando lo premi) invia il nome del gioco digitato a `store.steampowered.com` ed elenca le corrispondenze, in modo che tu possa specificare a quale programma appartiene un programma. **Cerca su PCGamingWiki**, accanto, invia quel nome a `www.pcgamingwiki.com` ed elenca le sue pagine (un gioco originale e il suo remaster sono pagine separate). Nient'altro viene inviato.
- **Copertine dei giochi dai negozi** (Impostazioni, disattivato di default) mostra sulla copertina di ogni gioco nella scheda Giochi la sua immagine. I giochi Steam usano prima l'immagine che Steam tiene già sul tuo PC: l'app la legge dalla tua cartella di Steam (`appcache\librarycache`), solo mentre l'impostazione è attiva, e non viene scaricato nulla; altrimenti l'app chiede a `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (giochi Epic), `api.gog.com` (giochi GOG) o `store.steampowered.com` (qualsiasi altro gioco, solo quando un gioco Steam ha lo stesso nome, spazi, trattini e marchi ™ a parte, così «Forza Horizon5» trova «Forza Horizon 5» ma mai uno dei suoi pacchetti aggiuntivi; se il nome è sbagliato, usa **Rinomina** sul gioco e viene cercato di nuovo). Viene inviato solo il numero del negozio o il nome del gioco, nulla su di te o sul tuo PC. Un'immagine scelta da te (clic destro su una copertina → **Immagine di copertina…**) resta sul tuo PC e non viene mai inviata. **Trova una copertina per nome…** nello stesso menu funziona con l'interruttore attivo o no: scrivi un nome e premi Cerca (il nome va a `store.steampowered.com`, nient'altro), scegli il gioco nell'elenco (le sue immagini piccole si caricano da `steamstatic.com`), e la sua copertina viene scaricata una volta da `steamstatic.com` e tenuta sul tuo PC come immagine di quel gioco. Cambia solo la copertina, non il gioco per cui l'app lo prende.
- **Impostazioni dei giochi: Cerca su PCGamingWiki dove un gioco tiene le impostazioni** (Impostazioni, disattivato di default): quando è attivo e premi la ricerca, solo il nome del gioco va a `pcgamingwiki.com`; la risposta è l'elenco dei posti che il wiki nomina, mostrati come «sarebbe qui» quando non sono su questo PC.
- **Verifica nuove correzioni** (su un report, solo quando lo premi) scarica un file, `fixes.json`, da questo repository tramite `raw.githubusercontent.com`. Niente viene inviato. Il file contiene testi, link e i nomi delle correzioni che l'app ha già; non può aggiungere una modifica al tuo PC che l'app non offra già.
- **Spiega con l'IA** (opzionale; nulla viene mostrato finché **Mostra funzionalità IA** non è attivo, e nulla viene inviato finché non scegli un'IA e premi **✨ Spiega**) invia il testo di quel report specifico solo all'IA scelta in **Impostazioni → IA**, con la tua chiave:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. Il suo elenco di modelli viene letto da `openrouter.ai/api/v1/models` quando apri quella scelta (nessuna informazione su di te viene inviata con esso). **I modelli gratuiti sono gestiti da fornitori che potrebbero conservare ciò che invii o addestrarsi su di esso**; l'app lo dice accanto alla scelta, e le **Impostazioni → Privacy** del tuo account OpenRouter possono disattivare quei fornitori.
  - **Altro servizio:** solo l'indirizzo che digiti (deve iniziare con `https://`, o `http://` per un servizio sul tuo PC); l'app aggiunge `/chat/completions` ad esso. Nulla viene inviato da nessuna parte finché non ne digiti uno.
  - **Su questo PC (Ollama):** solo `127.0.0.1`: nulla lascia il PC.
  - La tua chiave viene conservata in modo crittografato sul tuo PC (per il tuo account Windows) e va solo all'indirizzo dell'IA a cui appartiene. **Test** invia una parola ("Rispondi con la singola parola OK").
- **Spiega ogni report singolarmente** (opzionale, disattivato per impostazione predefinita) fa lo stesso di premere **Spiega**, da solo, la prima volta che viene aperto un report di crash: il testo di quel report va all'IA che hai impostato (l'IA scelta in Impostazioni → IA). I report di giochi che si sono chiusi normalmente vengono lasciati inalterati.
- **Chiedi informazioni** (nella scheda PC, solo quando premi **✨ Chiedi**) invia la tua domanda, con ciò che l'app ha trovato e suggerito per quel problema specifico (per un'interruzione di internet: il nome, il driver e le impostazioni della scheda di rete), alla stessa IA (quella scelta in Impostazioni → IA, al suo indirizzo sopra). Una risposta lunga può richiedere fino a 3 richieste per una domanda (quando una risposta raggiunge il limite di lunghezza, l'app le chiede di continuare, al massimo due volte); ogni richiesta conta sulla tua chiave. **Segnala** apre solo il modulo dei problemi di questa pagina nel tuo browser; nulla viene pubblicato finché non lo pubblichi tu.
- **Trova correzioni sul web** (su un report, solo quando lo premi; richiede **Mostra funzionalità IA**, disattivato per impostazione predefinita, e Claude, o OpenRouter con **Consenti a "Trova correzioni" di cercare sul web tramite OpenRouter** attivo, anch'esso disattivato per impostazione predefinita) invia quel report specifico alla tua IA, che cerca sul web correzioni: il gioco, l'errore, ciò che mostra la pagina del report (i numeri, le cose da provare, le correzioni che hai attivato e come hanno funzionato, cosa altro era in esecuzione) e, da ogni log che l'app ha raccolto, ogni riga di errore e le ultime 50 righe (al massimo circa 14.000 caratteri di log). Il tuo nome utente Windows e il nome del tuo PC vengono sostituiti con `*` prima che venga inviato qualsiasi cosa. Va a `api.anthropic.com` (Claude) o `openrouter.ai` (OpenRouter) solo.
- **Temperature da LibreHardwareMonitor** (solo se lo esegui): l'app legge le temperature della CPU, della memoria e della scheda madre dal server web di LibreHardwareMonitor sul tuo PC (`127.0.0.1:8085`), perché Windows non può fornirle senza un driver. Nulla lascia il PC, e nulla viene richiesto mentre non è in esecuzione (controlla di nuovo ogni 2 minuti).
- **Letture da MSI Afterburner** (solo con l'interruttore **Usa le letture da uno strumento di monitoraggio già in esecuzione** attivo; è disattivato per impostazione predefinita, e solo se esegui MSI Afterburner): l'app legge il blocco di letture che MSI Afterburner condivide sul tuo PC (la sua memoria condivisa, in sola lettura) e lo utilizza solo per una lettura che non poteva ottenere da solo: il carico, la temperatura, la memoria video e la potenza della scheda grafica (è così che le schede AMD e Intel le ottengono), e il carico e la temperatura della CPU. Le sue altre letture (velocità delle ventole, tensioni, clock, frame rate…) sono elencate sotto la riquadro a cui appartengono, con i nomi propri dello strumento. Nulla lascia il PC, nulla viene avviato o installato, e le impostazioni di MSI Afterburner non vengono toccate. Idea: B.K.
- **Temperature in Celsius, Fahrenheit o Kelvin**: Impostazioni → PC e internet → **Mostra temperature in** (Celsius per impostazione predefinita; il grafico della temperatura di un report rimane in °C).
- **Da dove proviene una lettura** è scritto accanto ad essa: fai clic sul riquadro Processore, Memoria o Scheda grafica nella scheda PC, e ogni valore termina con la sua fonte (Windows, lo strumento proprietario del driver grafico, LibreHardwareMonitor o MSI Afterburner). Un elenco **Fonti** sotto di essi mostra ogni fonte che ha un valore in questo momento; con due o più, fai clic su quello che il riquadro dovrebbe mostrare (conservato nelle impostazioni dell'app; **Predefinito** annulla).

## Verifica manuale

Non c'è nulla di nascosto o offuscato: i file negli scaricabili sono questi, così come sono. Puoi aprire il .exe con 7-Zip, o eseguire l'AppImage con `--appimage-extract`, e confrontare.

- **Il codice** si trova in `desktop/` (l'app stessa), `web/` (le schermate), `desktop/win-reader.js` (la parte che chiede a Windows la lista dei processi, il registro eventi e l'hardware; vedi "Come comunica con Windows" sopra) e `desktop/linux-helper.js` (lo stesso per Linux).
- **Verifica l'SHA-256 di un download.** Le note di rilascio elencano l'SHA-256 di ogni file (GitHub lo mostra anche, accanto a ciascun file nella pagina di rilascio). Su Windows, in PowerShell:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

Su Linux: `sha256sum aGoldenDiagnose.AppImage`. I due valori devono corrispondere.
- **I download vengono creati qui, in trasparenza.** Ogni release è realizzata dalle macchine di GitHub a partire dal codice presente in questo repository: consulta la scheda **Actions**. Le note di rilascio indicano l'hash SHA-256 di ogni file e un link all'esecuzione che l'ha creato. Ogni release viene inizialmente creata come **bozza**: i suoi file vengono scansionati e testati, e solo successivamente viene pubblicata manualmente. La funzione di controllo aggiornamenti dell'app considera solo le release pubblicate.
- **Ogni download include un'attestazione firmata.** GitHub firma un record che indica esattamente quale esecuzione di build, da quale commit di questo repository, ha creato ogni file. Con lo [strumento da riga di comando GitHub](https://cli.github.com) puoi verificare un download da solo:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

- **File integrity:** Se il file scaricato è `aGoldenDiagnose.exe` (su Windows), `aGoldenDiagnose.AppImage` (su Linux) o `aGoldenDiagnose-windows.zip`, allora è esattamente quello che è stato costruito qui. Se il file è stato modificato in qualsiasi modo dopo la compilazione, il controllo fallisce.
- **Scansioni antivirus:** Quando le note di rilascio elencano i link di VirusTotal, `aGoldenDiagnose.exe`, l'AppImage e `aGoldenDiagnose-windows.zip` sono stati inviati lì subito dopo la compilazione, e i link mostrano cosa ne pensano circa 70 motori antivirus.
- **Nessun server di log, nessun caricamento nascosto.** I log dell'app rimangono sul tuo PC. Gli unici luoghi a cui si connette sono elencati sopra, nella sezione "Cosa invia su Internet".
- **Compilalo tu stesso su Windows,** con Node.js 22:

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

Il risultato è `desktop\dist\aGoldenDiagnose.exe`.
- **Compilalo tu stesso su Linux,** con Node.js 22:

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

Il risultato è `desktop/dist/aGoldenDiagnose.AppImage`.

## Rimuovendolo

**Windows:** il modo più semplice è **Impostazioni → Zona pericolosa → Disinstalla**: ripristina le **Correzioni che puoi annullare**, rimuove l'app dall'avvio con Windows e dal menu Start, elimina le sue impostazioni in `C:\Users\<you>\aGolden\aGoldenDiagnose`, e poi ti indica dove si trova `aGoldenDiagnose.exe` in modo che tu possa eliminarlo. I tuoi report (la sua cartella `Files`) rimangono a meno che tu non spunti **Elimina anche i miei file salvati** nella finestra pop-up; una cartella che hai scelto tu per i report rimane sempre. Manualmente: disattiva prima le correzioni (**Annulla** su un report, o rimuovi i valori elencati sotto **Correzioni che puoi annullare** sopra), disattiva **Avvia con Windows** e **Mantieni attivo** se sono attivi, chiudilo (clicca con il tasto destro sull'icona accanto all'orologio → Esci), quindi elimina `aGoldenDiagnose.exe` e `C:\Users\<you>\aGolden\aGoldenDiagnose` (o disinstallalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)).

**Linux:** **Impostazioni → Zona pericolosa → Disinstalla** elimina le sue impostazioni in `~/aGolden/aGoldenDiagnose` e le sue voci di avvio automatico e del menu, e ti indica dove si trova l'AppImage; i tuoi report rimangono a meno che tu non spunti la casella. Manualmente: disattiva **Avvia quando effettuo l'accesso**, **Mantieni attivo** e **Mostra nel menu applicazioni** se li avevi attivati, rimuovi l'opzione di avvio dai tuoi giochi in Steam se l'hai utilizzata, chiudilo dall'icona nella barra delle applicazioni, elimina l'AppImage e `~/aGolden/aGoldenDiagnose` (e `~/.local/share/aGoldenDiagnose/agd-run.sh`, se è ancora presente da una versione precedente).

## Note

- **Nessuna sincronizzazione in questa copia.** Questa copia non ha sincronizzazione e nessun modo per accedere a un server di sincronizzazione. Le versioni fino alla 1.118 mostravano un interruttore **Usa Claude tramite il mio server di sincronizzazione** nelle Impostazioni per errore; non faceva nulla qui (non è stato inviato nulla) e questa pagina descriveva erroneamente la sincronizzazione fino al 1° dicembre 2026.
- Windows 10 e 11, 64 bit. Linux, 64 bit, con systemd (la maggior parte delle distribuzioni) per la lettura dei log di sistema.
- La lettura della temperatura e del consumo energetico della scheda grafica richiede una scheda NVIDIA su Windows, oppure MSI Afterburner in esecuzione con l'opzione attivata (qualsiasi scheda); su Linux funzionano anche con le schede AMD. Il resto funziona con qualsiasi scheda.
- Nascondere i tuoi nomi durante l'esportazione sostituisce il tuo nome utente, il nome della tua cartella home e il nome del tuo PC ovunque appaiano (i nomi più corti di 3 lettere vengono lasciati invariati, poiché corrisponderebbero a parole ordinarie). Altre cose che un gioco scrive nei propri log, come un nome giocatore in-game, rimangono invariate: controlla lo .zip prima di inviarlo se ti interessa.
- L'icona nella tray su Linux richiede un desktop che mostri le icone nella tray (KDE, Cinnamon, Xfce lo fanno; GNOME richiede l'estensione AppIndicator).
- **Steam Deck:** usalo in Modalità Desktop. In Modalità Gioco non c'è tray e nessuna finestra a cui passare; l'opzione di avvio di Steam registra comunque ogni esecuzione e il report viene creato la prossima volta che apri l'app in Modalità Desktop.
- **Steam installato come Flatpak:** Steam non può vedere lo script dell'opzione di avvio finché non lo autorizzi una volta: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Utilizzo della grafica per gioco: schede NVIDIA tramite `nvidia-smi`; schede AMD e Intel tramite i contatori per programma del kernel (nessuno strumento aggiuntivo necessario).
- Questo è un progetto amatoriale, fornito così com'è, senza garanzia. Non è affiliato a nessun produttore di giochi, launcher o hardware.
- Hai trovato un problema? Apri una segnalazione in questo repository (il modulo ti ricorda di non includere dati personali). Hai trovato un problema di sicurezza? Segnalalo privatamente, come spiega [SECURITY.md](.github/SECURITY.md).

## Cosa è cambiato

Ogni versione e tutte le modifiche apportate sono disponibili nel [changelog](CHANGELOG.md). Ogni rilascio elenca anche i file modificati e fornisce collegamenti alle differenze esatte.

## Licenza

MIT: consulta [LICENSE](LICENSE).
