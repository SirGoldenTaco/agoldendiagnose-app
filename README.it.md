<!-- source-sha256: 575d51e198432bac89c2a6eefe728575a6f3b332187a4e2531f178fa2d7a11cc -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

# aGoldenDiagnose

Un'app per Windows e Linux che monitora i tuoi giochi, il tuo PC e la tua connessione internet, raccogliendo tutto ciò che riguarda un crash o un calo delle prestazioni in un unico report leggibile.

È gratuita e open source: il codice in questo repository è esattamente quello da cui vengono costruiti i download, quindi chiunque può verificare cosa fa prima di eseguirlo.

> [!WARNING]
> **Utilizzato in modo errato, può modificare il comportamento di Windows o della tua connessione internet.** La maggior parte delle funzioni è in sola lettura,
> ma i pulsanti **⚡ … per me** modificano le impostazioni di Windows (le impostazioni della scheda di rete) e i dump di crash possono essere
> attivati per un gioco. Ogni correzione di rete ha un **Annulla**. Usa una correzione alla volta e premi **Annulla** se le cose peggiorano.
> La scheda **Impostazioni di gioco** scrive il file delle impostazioni di un gioco (o la sua chiave di registro) solo quando premi **Salva modifiche**, un
> preset o **Tutti … giochi** (che elenca i giochi e chiede prima), dopo averne conservato una copia originale: **Ripristina** la ripristina.

## Ringraziamenti speciali

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

| I tuoi giochi | Un report di crash |
|---|---|
| [![La scheda Giochi](screenshots/games.png)](screenshots/games.png) | [![Un report di crash: cosa è successo, cosa provare, correzioni che puoi annullare, la prova](screenshots/report.png)](screenshots/report.png) |
| **Tutti i report: cronologia dei crash, schemi, l'elenco** | **PC e internet (con "Monitora il mio PC" e "Monitora la mia connessione internet" attivati)** |
| [![Tutti i report](screenshots/reports-all.png)](screenshots/reports-all.png) | [![La scheda PC](screenshots/pc.png)](screenshots/pc.png) |
| **Impostazioni (tutto è disattivato)** | **Verifica aggiornamenti** |
| [![La scheda Impostazioni](screenshots/settings.png)](screenshots/settings.png) | [![La schermata di aggiornamento](screenshots/update.png)](screenshots/update.png) |
| **Impostazioni del gioco: dove ogni gioco conserva le sue impostazioni, e le impostazioni stesse** | **Report: un crash, e l'elenco dei giochi ordinato per numero di crash** |
| [![La scheda Impostazioni del gioco](screenshots/game-settings.png)](screenshots/game-settings.png) | [![Un report con l'elenco dei giochi ordinato](screenshots/reports-sort.png)](screenshots/reports-sort.png) |

| Scegli il gioco: Cerca Steam | Scegli il gioco: Cerca PCGamingWiki |
|---|---|
| [![Quale gioco è questo? dopo Cerca Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Quale gioco è questo? dopo Cerca PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

I giochi e i PC in queste immagini sono inventati per l'esempio.

## Cosa fa

Quattro schede: **Giochi**, **Report**, **Impostazioni gioco** e **PC**, con **Impostazioni** accanto a **Verifica aggiornamenti** in alto.

- **Il gioco si blocca.** Tu scegli i giochi da monitorare. Quando uno di questi si chiude da solo, si blocca o esce con un errore, l'app raccoglie i file di log e i dump di crash di quel gioco e quanto il sistema ha registrato in quel momento in un rapporto, con la probabile causa in cima. I rapporti possono essere esportati come .zip da inviare a qualcuno che può aiutare.
- **Monitor di PC e internet.** Processore, memoria, scheda grafica, unità e connessione, mostrati in tempo reale. Quando qualcosa va storto (memoria quasi piena, scheda grafica troppo calda, connessione che cade) viene registrato con l'ora.
- **Una riga per programma.** Le liste di ciò che usa di più il processore e la memoria sommano tutte le copie di un programma e dicono quante sono (× 12). La memoria è la parte propria di ogni copia, come in Gestione attività.
- **Che programma è?** Premi un programma in quelle liste per vedere cosa dice il suo file: che cos'è, chi l'ha fatto, la versione, la cartella e chi l'ha firmato. Viene letto sul tuo PC e non inviato da nessuna parte. Con un'AI configurata, **✨ Cerca** risponde prima **Sicuro**, **Non sicuro** o **Sconosciuto**, con il motivo. La parola dell'AI da sola non rende mai sicuro un programma: serve anche una firma valida o una cartella in cui può scrivere solo un amministratore.
- **Regole del firewall rimaste** (Windows). In fondo alla scheda PC ci sono i giochi e i programmi che non ci sono più ma hanno ancora regole nel firewall di Windows. Selezionali e premi **Rimuovi le selezionate**; ciò che è rimosso viene conservato, e **Ripristina** riscrive le stesse regole. Ciò che è ancora sul PC non viene toccato.
- **Controllo di salute.** Un'occhiata alle cause abituali di problemi: errori nel log del sistema, spazio libero, driver, memoria.
- **Impostazioni di gioco** (Windows, la sua scheda). Una mappa di ogni luogo sul PC dove i giochi conservano le loro impostazioni (Documents\My Games, Documents, AppData, Salvataggi, il registro sotto `HKEY_CURRENT_USER\Software`, la cartella specifica di ogni gioco monitorato, le copie cloud `userdata` di Steam), con ciò che è stato trovato in ciascuno. Scegli un gioco per vedere i suoi file di impostazioni come impostazioni semplici con nomi chiari (Schermo, Grafica, Audio, Controlli), con opzioni per la modalità finestra e cursori per la qualità, o come il file stesso. Nulla viene scritto finché non premi **Salva modifiche**, e una copia del file com'era viene conservata prima (**Backup**, **Ripristina**). Un gioco non installato mostra dove sarebbero le sue impostazioni. Vedi **Cosa tocca sul tuo PC** per esattamente cosa legge e scrive.
- **Rapporti, elenco giochi ordinato a modo tuo:** A–Z, ultimo rapporto, più rapporti o più crash (ricordato su questo PC).
- **I rapporti di crash occupano poco spazio.** Un dump di crash che un rapporto precedente dello stesso gioco detiene già non viene copiato di nuovo (viene letto dove si trova), e un dump grande (32 MB o più) viene conservato solo nei 2 rapporti più recenti di quel gioco (i più vecchi conservano cosa diceva). **Impostazioni → Spazio per i rapporti di crash** (Nessun limite all'inizio; 1, 2, 5 o 10 GB): oltre il limite, i dump grandi dei rapporti più vecchi vanno per primi, poi i rapporti più vecchi; il rapporto più recente di ogni gioco viene sempre conservato.
- **Pattern.** La scheda Rapporti guarda anche i rapporti insieme: lo stesso gioco che fallisce di nuovo e di nuovo, lo stesso file del driver nei crash di giochi diversi, o diversi giochi che falliscono entro pochi minuti l'uno dall'altro (il che indica il PC, non i giochi).
- **Soluzioni dal web.** Un rapporto ha pulsanti che cercano sul web per quel gioco e quell'errore.
- **Condivisione di un rapporto.** Esportalo come .zip; puoi scegliere di avere il tuo nome utente e il nome del tuo PC sostituiti con stelle in ogni file del .zip prima (il rapporto conservato sul tuo PC non viene modificato).
- **Chiedere aiuto su Discord.** **Copia per Discord** mette una versione breve del rapporto negli appunti (con i tuoi nomi utente e PC nascosti), pronta da incollare.
- **Cronologia dei crash.** La scheda Rapporti mostra quali giochi hanno avuto più problemi di recente, e per un gioco: quanti, gli ultimi 7 e 30 giorni, quanto tempo dura di solito prima di fallire, i tipi di problema, e una barra a settimana per le ultime 12 settimane.
- **Correzioni che puoi annullare** (Windows). Su un rapporto, modifiche che puoi provare una alla volta, con una ricerca. Solo per quel gioco: ottimizzazioni a schermo intero off, la scheda grafica ad alte prestazioni, esegui come amministratore (dà al gioco accesso completo al tuo PC, Windows chiede ogni volta che si avvia, e alcuni giochi o anti-cheat rifiutano di eseguirsi così), il gioco fa la sua propria scalatura ad alta DPI, Auto HDR off, ottimizzazioni per giochi a finestra off, modalità di compatibilità Windows 8 o Windows 7. Per ogni gioco: registrazione in background di Xbox Game Bar off, le sue catture off, il pulsante Xbox del controller non lo apre più, Game Mode off, frequenza di aggiornamento variabile per giochi a finestra off, e il piano di alimentazione Prestazione elevata di Windows. Nulla cambia finché non premi **Attiva**; **Annulla** ripristina esattamente ciò che c'era prima, e Reset e Disinstalla nella zona di pericolo li annullano tutti prima. Le correzioni che l'app ha attivato sono raggruppate in cima, con quante sono (una ricerca le apre; restano aperte o chiuse come le hai lasciate). Ogni correzione che l'app ha attivato mostra i rapporti di problema nei 7 giorni prima e da allora, contati dai tuoi rapporti sul tuo PC, e quelli che hanno aiutato sono elencati per primi.
- **Avvia un gioco in una finestra.** Per giochi basati su Unity, Unreal Engine o Source, un rapporto mostra l'opzione di avvio che avvia quel gioco in una finestra o senza bordi, da incollare nel suo launcher. L'app dice il motore dai file accanto al gioco; non cambia nulla da sola.
- **Problemi noti e patch per un gioco.** Su un rapporto, un pulsante per ogni sito, chiesto solo quando lo premi: [PCGamingWiki](https://www.pcgamingwiki.com) (i titoli delle sezioni di correzione del gioco, ognuno che apre la wiki), Steam (le ultime notizie e note di patch del gioco; una dei 3 giorni prima del problema viene indicata), e su Linux [ProtonDB](https://www.protondb.com) e [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Sotto di essi, **Altre cose da provare**: l'elenco di correzioni dell'app, che **Verifica nuove correzioni** aggiorna da questa pagina senza una nuova versione dell'app.
- **Non il gioco giusto? Scegli tu.** L'app nomina un gioco dai dettagli del file del suo programma, che può essere il nome di un'altra edizione. **Scegli il gioco…** su un gioco, o **Non il gioco giusto?** su un rapporto, imposta il suo nome e, se vuoi, quale gioco è: **Cerca su Steam** e **Cerca su PCGamingWiki** (ognuno solo quando lo premi) elencano le corrispondenze per il nome che hai digitato, o incolli il link o il numero Steam del gioco. Il nome viene usato per i rapporti e le ricerche di quel gioco, il numero Steam per le note di patch, e la pagina PCGamingWiki per quel pulsante su un rapporto.
- **Correzioni rapide su un rapporto.** **Verifica i file del gioco** chiede al launcher del gioco di controllare i suoi file: Steam li controlla da solo, Epic Games Launcher apre la sua verifica, GOG Galaxy apre la pagina del gioco, e per Battle.net, l'app EA, Ubisoft Connect e l'app Xbox dice dove si trova la loro riparazione; **Cancella le cache shader…** cancella le cache shader dei driver della scheda grafica e quella Steam del gioco dopo averne mostrato le dimensioni (vengono ricostruite da sole).
- **Cambiamenti dei driver.** La scheda Rapporti segnala quando i problemi sono iniziati dopo che il driver della scheda grafica o il sistema è stato aggiornato.
- **Cadute di internet investigate.** Dopo una caduta, l'app legge il nome, il driver e le impostazioni della scheda di rete e dice cosa provare. Un pulsante **… per me** cambia un'impostazione della scheda per te (Windows chiede prima), e **Annulla** la ripristina. Il **rapporto di interruzione** elenca ogni caduta con la sua ora e durata, pronto da inviare al tuo provider.
- **Cosa hai cambiato.** Annota cosa hai cambiato tu (ad esempio "nuovo cavo Cat 6"), accanto alle modifiche che l'app ha fatto per te, con le cadute al giorno prima e dopo ciascuna, così puoi vedere se ha aiutato.
- **Spiega con AI (opzionale).** Un rapporto o un problema può essere spiegato dall'AI che scegli in Impostazioni → AI, sempre con la tua chiave: Claude, OpenRouter (modelli gratuiti marcati, dimensione del contesto di ogni modello mostrata, e l'elenco può essere ordinato per contesto più grande o prezzo più basso), qualsiasi servizio compatibile con OpenAI, o un modello AI locale sul tuo PC. **Chiedi informazioni** prende una domanda su un problema nella scheda PC. **Cerca** dice che cos'è un programma degli elenchi di processore e memoria, e se il suo uso è normale. **Spiega ogni rapporto da solo** spiega un nuovo rapporto di crash la prima volta che lo apri. Tutte queste sono off finché non le configuri.
- **L'AI parte spenta.** Impostazioni → **AI/Internet** → chi risponde. Finché è su Spento non compare nessun pulsante ✨ e nulla viene mai inviato a un'AI.
- **Elenco lunghi restano ordinati.** Ogni elenco che può diventare lungo ha una casella di ricerca, e qualsiasi cosa che si accumula può essere scartata, nascosta o archiviata.
- **Link "Creato con" (off di default).** Una casella di controllo **Aggiungi un link "Creato con"** si trova accanto a **Copia il riepilogo** e **Copia per Discord** su un rapporto. Quando spuntata, il testo copiato finisce con una riga vuota e `Made with aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`. Null'altro viene aggiunto e nulla viene inviato; l'app ricorda la tua scelta su questo PC.
- **Aggiornamenti che scegli.** **Verifica aggiornamenti** si trova in cima. L'app non verifica mai da sola a meno che tu non attivi **Impostazioni → Verifica aggiornamenti quando l'app si apre** (off di default). Quando una nuova versione è disponibile, il pulsante diventa **Aggiorna a v…**. **Impostazioni → Aggiornamenti** ha anche **Forza aggiornamento**, che installa di nuovo la versione più recente anche se è quella che hai (utile quando un aggiornamento si è bloccato). **Impostazioni → Aggiornamenti → Installa subito quando premo Verifica aggiornamenti** (off di default): on, una verifica che avvii va direttamente alla schermata **Accetta e aggiorna** per la versione trovata; off, mostra solo cosa ha trovato e aspetta **Aggiorna a v…**.
- **Il tuo aspetto.** Tema Scuro, Chiaro o AMOLED, dimensione del testo, e minimizza o chiudi nella tray. Il **movimento** (Completo, Calmo o Spento) è spento finché non lo scegli.
- **Avvio configurazione.** La prima volta che lo apri (e una volta dopo un aggiornamento), una breve configurazione passa attraverso ogni impostazione, una schermata alla volta, tutte off finché non le attivi. **Salta l'avvio configurazione** lascia tutto off; **Impostazioni → Avvio configurazione → Esegui di nuovo l'avvio configurazione** lo esegue di nuovo.
- **Chiedi prima di uscire** (off di default): la X e **Chiudi** chiedono prima. La domanda ha una casella **Non chiedere più**: spuntandola e premendo **Chiudi** disattiva di nuovo questa impostazione.
- **Impostazioni → Zona di pericolo** (piegata finché non la apri): **Reimposta l'app**, **Disinstalla**, e **Disinstalla e cancella le sue impostazioni**. Ogni pulsante deve essere premuto 3 volte, poi l'app chiede di nuovo e mostra esattamente cosa verrà cancellato. I file che hai salvato con essa restano.

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français (tradotto a mano), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Le altre 13 sono state tradotte con un modello di AI
locale e poi verificate: alcune righe potrebbero restare in inglese o risultare un po' rigide. Correzioni benvenute (apri un issue).

La configurazione iniziale chiede prima (Stessa di Windows, o una lingua). **Impostazioni → Lingua** la modifica in qualsiasi momento: un menu che puoi
piegare, con una casella di ricerca (per il nome proprio della lingua, il suo nome in inglese o il suo codice). Tutto il testo è nell'app stessa
(`web/lang/`): nulla viene tradotto online e nulla viene scaricato. I report di crash, le copie e le risposte dell'IA seguono la
lingua; i log di gioco e i messaggi di Windows restano come sono.

## Scarica ed esegui

Tutto parte **disattivato** su entrambi i sistemi: ogni interruttore in **Impostazioni** è spento la prima volta che lo apri, incluso il monitoraggio del tuo PC, della tua connessione internet e dei tuoi giochi, le notifiche, l'avvio con Windows, il mantenimento attivo, le opzioni della tray e le opzioni AI e **Controlla aggiornamenti all'avvio dell'app**. (Le poche impostazioni che sono valori, come quando la memoria conta come quasi piena, partono da un valore sensato ma non fanno nulla finché non attivi il monitoraggio.) Apri **Impostazioni** e attiva ciò che desideri.

**Windows 10 e 11 (64-bit)**

1. Ottieni **aGoldenDiagnose.exe** dalla [ultima release](../../releases/latest).
2. Esegui da qualsiasi cartella tu preferisca (Download, Desktop, una chiavetta USB…). Non c'è nulla da installare e puoi spostare il
   .exe in un'altra posizione in seguito: continuerà a funzionare.

Dove si trova il .exe, tutto ciò che l'app conserva va in un'unica cartella, `C:\Users\<you>\aGolden\aGoldenDiagnose`:
le sue impostazioni in `Impostazioni` e i suoi report in `File` (a meno che tu non scelga un'altra cartella in Impostazioni). Non c'è un
programma di supporto: dalla 2.0 l'app chiede direttamente a Windows (una `bin\agd-helper.exe` di una versione precedente viene eliminata la prima volta che parte la 2.0
o successiva). (L'app stessa, come qualsiasi app a file singolo costruita con Electron, espande i propri file di programma in
`%LOCALAPPDATA%\Temp\aGoldenDiagnose` ogni volta che si apre; nulla di tuo viene conservato lì.)

L'aggiornamento da una versione precedente sposta le sue impostazioni una sola volta da `%APPDATA%\aGoldenDiagnose` in quella cartella (la vecchia
cartella viene eliminata solo dopo che la copia è stata verificata). Le tue impostazioni e i tuoi report vengono conservati. (Una copia della vecchia edizione della cartella,
1.78 a 1.118, si aggiorna al singolo .exe tramite `aGoldenDiagnose-windows.zip` nella pagina di release; quel zip
contiene il .exe e un file segnaposto innocuo chiamato `agd-helper.exe` (poche parole di testo, non un programma) e il singolo .exe pulisce la vecchia
cartella al primo avvio. Una copia aggiornata con la versione 1.119 a 1.146 può ancora avere una cartella `resources` accanto
al .exe, contenente `app.asar` e `elevate.exe`: nulla li usa, elimina quella cartella a mano. I nuovi download non
hanno mai bisogno dello zip.)

Oppure installalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), che installa e aggiorna le app aGolden su Windows (mette aGoldenDiagnose.exe in `C:\Users\<you>\aGolden\aGoldenDiagnose`; le tue impostazioni e i tuoi report vengono conservati). Mostra solo ciò che ha trovato quando premi **Verifica aggiornamenti** e non installa nulla finché non premi **Aggiorna**.

Windows potrebbe mostrare "Windows ha protetto il tuo PC" la prima volta, perché il file non ha una firma a pagamento. Scegli **Altre informazioni → Esegui comunque**.

**Come comunica con Windows (nessun programma ausiliario).** Tutto ciò che aGoldenDiagnose richiede da Windows viene richiesto dall'app
stessa, dal suo stesso codice, attraverso le funzioni di Windows (le stesse utilizzate da Gestione attività e Visualizzatore eventi), con la
piccola libreria open-source [koffi](https://koffi.dev) (licenza MIT) che consente all'app di chiamarle. Nessun altro programma viene scritto su disco
o eseguito per questo scopo. Quel codice è [`desktop/win-reader.js`](desktop/win-reader.js), un file che puoi leggere; viene eseguito come una seconda
copia dell'exe stesso dell'app, avviato dall'app.

- **Cosa fa:** monitora i giochi dall'esterno, come fa Gestione attività (se è in esecuzione, quanta CPU,
  memoria e scheda grafica utilizza, se la sua finestra risponde, come si è conclusa), legge il registro eventi di Windows su un crash,
  trova e copia i file di log e crash del gioco nel report, legge le temperature e lo stato della scheda di rete per
  la scheda PC, legge ciò che **Verifica il mio PC** esamina (unità, memoria, Aggiornamenti Windows, Sicurezza Windows, il piano di alimentazione,
  le impostazioni della scheda di rete e le sue voci nel registro eventi, e per i giochi: se i runtime Microsoft Visual C++ e i file DirectX più vecchi sono installati, le impostazioni di timeout del driver della scheda grafica, la pianificazione GPU, l'integrità della memoria, la Modalità Gioco e la registrazione in background della Game Bar, letti dal registro di sistema, il codice di arresto in cima a ogni dump dello schermo blu in C:\Windows\Minidump quando Windows lo consente, e le date di installazione di programmi, driver e aggiornamenti Windows degli ultimi 60 giorni, per mostrare cosa è cambiato poco prima che iniziassero i crash; Chiedi informazioni (Claude) riceve solo il numero, mai i nomi. Il report elenca i programmi e gli aggiornamenti installati negli ultimi 60 giorni: controllalo prima di condividerlo.), e apre gli strumenti di Windows (Gestione dispositivi e simili) quando premi i loro pulsanti.
- **Cosa può farlo fare:** solo aGoldenDiagnose. L'app lo avvia e comunica con lui tramite il suo pipe privato
  (il suo standard input); nessun altro programma può scrivere lì, e non apre nessuna porta di rete, nessun pipe nominato e nessun
  file per ricevere ordini.
- **Cosa non fa mai:** non inietta nulla nei giochi né legge la loro memoria, non scarica nulla e non invia
  nulla da nessuna parte. Gli unici programmi che avvia sono `nvidia-smi` di NVIDIA (per la temperatura della scheda grafica, se
  ne hai una), gli strumenti di Windows quando premi i loro pulsanti, Windows PowerShell per i casi elencati di seguito, e
  aGoldenDiagnose stesso di nuovo se **Riavvio automatico** è attivo (e solo un file i cui dettagli indicano che è aGoldenDiagnose).
- **Chiusura forzata** (offerta quando apri una seconda copia mentre una è già aperta): se la copia aperta viene eseguita come amministratore e Windows rifiuta di chiuderla, un popup lo indica e chiede prima. Solo dopo **Sì** l'app avvia Windows PowerShell una volta, senza finestra, per chiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiudere quella copia; non viene eseguito nulla altro. **No** lascia tutto com'è.
- **Dove viene usato Windows PowerShell** (quello di Windows, nascosto, mai in background su un timer): quando premi
  **Verifica il mio PC**, apri la pagina della scheda di rete, o un report verifica ciò di cui hanno bisogno i giochi (per leggere i dati di gestione di Windows:
  salute delle unità, memoria, aggiornamenti di Windows, Sicurezza Windows, le impostazioni della scheda di rete); nei due passaggi che richiedono
  diritti di amministratore, solo dopo che li hai premuti (Windows chiede prima ogni volta): **Controllo approfondito (come amministratore)** e
  i pulsanti **⚡ … per me** della scheda di rete (e il loro **Annulla**); e quando attivi o disattivi i dump di crash di Windows per un
  singolo gioco, che scrive l'impostazione di Windows tramite `reg.exe` di Windows, come amministratore (Windows chiede prima), con solo un
  semplice nome di gioco e una cartella.

**Linux (64-bit)**

1. Scarica **aGoldenDiagnose.AppImage** dalla [ultima release](../../releases/latest).
2. Rendilo eseguibile e avvialo: tasto destro → Proprietà → "Consenti l'esecuzione del file come programma", oppure in un terminale `chmod +x aGoldenDiagnose.AppImage` poi `./aGoldenDiagnose.AppImage`. Non c'è nulla da installare.

Se non si avvia, il tuo sistema potrebbe non avere FUSE 2, utilizzato dagli AppImage (su Ubuntu 22.04 e versioni successive: `sudo apt install libfuse2`, oppure `libfuse2t64` su 24.04). Non richiede mai autonomamente i diritti di amministratore.

## Controlla questo gioco (da un altro programma)

Qualsiasi programma può passargli un gioco: `aGoldenDiagnose.exe --check "C:\Games\Made Up Game\game.exe"`. Il gioco viene aggiunto ai giochi monitorati e viene visualizzato nella scheda Giochi. Se l'app è già aperta, il gioco viene inviato alla finestra aperta.

## Cosa funziona solo come amministratore

Tutto funziona senza diritti di amministratore. Come amministratore (tasto destro → Esegui come amministratore, o l'interruttore **Esegui come amministratore** di aGoldenHub sulla sua scheda), aGoldenDiagnose esegue queste operazioni senza che Windows lo chieda ogni volta (senza di ciò, la finestra di dialogo di Windows stessa chiede prima, ogni volta):

- **Crash dumps** attivi o disattivati per un gioco.
- Il controllo dello **stato del disco** (usura, temperatura, errori).
- Le correzioni **⚡ … per me** della scheda di rete (e il loro **Annulla**).

## Cosa tocca sul tuo PC

**Windows**

| | |
|---|---|
| **Lettura** | L'elenco dei programmi in esecuzione (per notare l'avvio e la chiusura di un gioco monitorato), i file di registro e dump di crash nelle cartelle dei giochi che monitori, il registro eventi di Windows e le letture hardware (processore, memoria, scheda grafica, unità e i relativi sensori di temperatura, adattatori di rete, e il driver dell'adattatore di rete e le impostazioni di risparmio energetico dopo un'interruzione di internet, tutto in sola lettura). |
| **Scrittura** | Tutto in un'unica cartella, `C:\Users\<you>\aGolden\aGoldenDiagnose`: i suoi rapporti e registri in `Files` (o `Documents\aGolden\aGoldenDiagnose\Files` o `Documents\aGoldenDiagnose`, se una versione precedente li conservava già lì: nulla viene spostato automaticamente), le sue impostazioni in `Settings` (spostate lì una volta da `%APPDATA%\aGoldenDiagnose`), la tua chiave Claude (se ne aggiungi una) cifrata per il tuo account Windows (DPAPI) in `Settings\vault.json`, mai in testo normale, e un rapporto che esporti come .zip, o un rapporto di interruzione che salvi come .txt, in `Exports` accanto ai rapporti (o `Downloads\aGoldenDiagnose` finché quella cartella contiene ancora file). Quando premi **Aggiorna** o **Aggiornamento forzato**, scarica la nuova versione e sostituisce il suo .exe con essa. Mentre **Monitora il mio PC** è attivo, conserva anche le sue ultime due letture (utilizzo e temperature di processore, scheda grafica e memoria, e fino a 5 nomi dei programmi più attivi) in `last-readings.json` nella sua cartella delle impostazioni, in modo che un arresto improvviso possa essere spiegato dopo il riavvio; spegnendo **Monitora il mio PC** quel file viene eliminato. Nient'altro. |
| **Una nota da aGoldenHub** | Solo se usi [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) e clicchi questa app lì mentre è già aperta, e Windows non permette all'Hub di portare in primo piano la finestra da solo (l'app si trova nella tray): l'Hub scrive `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt`, contenente un timestamp e nient'altro. L'app cerca quel file circa due volte al secondo, lo elimina e porta la sua finestra in primo piano. Se l'app non lo ha preso dopo circa un secondo, l'Hub lo elimina da solo; l'app elimina anche un file residuo all'avvio. Nulla viene letto dalla nota e nulla viene inviato online. `quit.txt` funziona allo stesso modo: aGoldenHub lo lascia prima di aggiornare o chiudere l'app, e una seconda copia di questa app lo lascia quando scegli **Chiudila forzatamente e apri questa**; la copia aperta lo elimina ed esce nel modo normale. |
| **Modifiche a Windows** | Nessuna, a meno che tu non prema **Attiva** su una delle **Correzioni che puoi annullare** (di seguito), o non attivi **Avvia con Windows** o **Riavvio automatico**, che aggiungono l'app ai programmi che avviano all'accesso (il modo normale di Windows, nessun task pianificato o servizio). Disattivandoli viene rimossa di nuovo. Con **Riavvio automatico** attivo, l'app e il suo piccolo helper si riavviano a vicenda se uno dei due viene terminato. Il pulsante **Dump di crash…** su un gioco, se lo usi, chiede a Windows (una volta, con un prompt di amministratore) di conservare un piccolo dump di crash per quel singolo gioco; premendolo di nuovo lo disattiva. I pulsanti **… per me** sotto un'interruzione di internet, se ne premi uno (due volte) e accetti il prompt di amministratore di Windows, modificano quell'unica impostazione della tua scheda di rete in una delle scelte che la scheda stessa elenca; **Annulla** sotto **Cosa hai modificato** la ripristina. Le **Scorciatoie Windows** nella scheda PC aprono solo gli strumenti di Windows (come Gestione dispositivi); non modificano nulla di per sé. |
| **Diritti di amministratore** | Non necessari. Solo i pulsanti opzionali **Controllo approfondito (come amministratore)** e **Dump di crash…**, e la rimozione o il ripristino delle regole del firewall rimaste, li richiedono, una volta per ciascuna pressione, e solo quando li premi. |
| **File di gioco** | Mai modificati, tranne i file di impostazioni di un gioco che scegli di salvare nella scheda **Impostazioni del gioco** (riga successiva). Altrimenti legge solo registri e dump di crash. Non tocca la memoria di un gioco o il suo anti-cheat. **Verifica i file del gioco** chiede solo al launcher del gioco di verificarli (è il launcher a effettuare la verifica). Da quale launcher provenga un gioco viene letto dai file che i launcher conservano da soli (i manifesti di installazione di Epic in `C:\ProgramData\Epic`, il `goggame-<id>.info`, `.build.info`, `__Installer`, `uplay_install.state` di un gioco GOG, le cartelle XboxGames / WindowsApps). |
| **Impostazioni del gioco** | **Lettura** solo quando apri la scheda Impostazioni del gioco o premi **Ricerche ripetute** (l'elenco viene riutilizzato per un minuto; nulla viene eseguito in background): piccoli file di impostazioni (ini, cfg, json, xml e simili) in Documents\My Games, Documents, AppData\Local, AppData\LocalLow, AppData\Itinerante, Salvataggi, la cartella propria di ogni gioco monitorato e la cartella `userdata` di Steam, e il registro sotto `HKEY_CURRENT_USER\Software`. **Scrittura** solo quando premi **Salva modifiche** o **Ripristina**, e solo il file o la chiave di registro che stai visualizzando: un file di impostazioni viene scritto dopo che una copia di come era viene conservata; per un gioco che conserva le sue impostazioni in `HKEY_CURRENT_USER\Software\<company>\<game>`, i valori che hai modificato vengono impostati con `reg.exe` di Windows, dopo un `reg export` dell'intera chiave. I **Backup** vanno in `C:\Users\<you>\aGolden\aGoldenDiagnose\Files\Game settings\Backups`, una cartella per file, i 10 più recenti conservati (Impostazioni → Backup conservati per file); **Ripristina** ne ripristina uno (un backup del registro viene importato con `reg.exe`). Disattivate all'inizio: **Rendi un file di sola lettura dopo averlo salvato** (imposta il flag di sola lettura del file) e **Attendi mentre il gioco è in esecuzione** (una modifica fatta mentre è in esecuzione viene scritta quando si chiude). Nulla viene inviato da nessuna parte, tranne la ricerca opzionale su PCGamingWiki (di seguito). |
| **Correzioni che puoi annullare** | Solo quando premi **Attiva** su un rapporto, e solo nelle tue impostazioni Windows personali (HKCU, nessun amministratore): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (una parola sulla riga del .exe di quel gioco: ottimizzazioni a schermo intero disattivate, esegui come amministratore, scalatura ad alta DPI gestita dal gioco, modalità di compatibilità Windows 8 o 7), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (un'impostazione sulla riga del .exe di quel gioco: scheda grafica ad alte prestazioni, Auto HDR disattivato, ottimizzazioni per giochi a finestra disattivate; e sulla sua riga `DirectXUserGlobalSettings`, frequenza di aggiornamento variabile disattivata per ogni gioco), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (registrazione in background di Game Bar), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (capture di Game Bar), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 e `AutoGameModeEnabled` = 0 (pulsante Xbox, Game Mode), e il piano di alimentazione in uso (l'app esegue `powercfg.exe` di Windows per leggerlo, per impostare Prestazioni elevate, e per Annulla per impostare quello che era in uso prima; nessun amministratore). La riga di un gioco può contenere diverse di queste; attivarne una o annullarla modifica solo la sua parola o impostazione. **Esegui come amministratore** dà a quel gioco accesso completo al tuo PC; Windows lo chiede ogni volta che si avvia, e alcuni giochi o anti-cheat rifiutano di essere eseguiti in quel modo. Ciò che c'era prima viene conservato in `fixes.json` nella sua cartella delle impostazioni, con il percorso del .exe di ogni gioco che ha modificato (un percorso può contenere il tuo nome utente Windows); resta sul tuo PC e non è mai in un rapporto o un'esportazione. **Annulla** lo ripristina esattamente. Reset o Disinstalla (Zona pericolosa) li ripristina tutti prima. |
| **Cache shader** | Solo quando premi **Cancella le cache shader…** su un rapporto e confermi: svuota le cache shader dei driver grafici in `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) e `C:\ProgramData\NVIDIA Corporation\NV_Cache`, e la cache shader di Steam del gioco. |
| **Regole del firewall** | Solo quelle che selezioni in **Regole del firewall rimaste** (scheda PC), dopo la domanda dell'app e poi di Windows (diritti di amministratore, solo per quel passo). Prima vengono conservate, e **Ripristina** le riscrive. |

**Linux**

| | |
|---|---|
| **Lettura** | Ciò che Linux pubblica sui programmi in esecuzione in `/proc` (lo stesso luogo da cui legge `top`), i file di registro e di crash dei giochi che monitori (per i giochi eseguiti tramite Proton o Wine, all'interno del prefisso specifico di quel gioco), il registro di sistema tramite `journalctl` (crash, driver della scheda grafica, esaurimento di memoria, errori hardware e di unità) e le letture hardware da `/sys`, `df` e, sulle schede NVIDIA, `nvidia-smi`. |
| **Scrittura** | Tutto in un'unica cartella, `~/aGolden/aGoldenDiagnose`: i suoi rapporti e registri in `File` (o `~/Documenti/aGoldenDiagnose`, se una versione precedente li aveva già salvati lì), le sue impostazioni in `Impostazioni` (spostate lì una volta da `~/.config/aGoldenDiagnose`) e un rapporto che esporti come .zip, o un rapporto di interruzione che salvi come .txt, in `Esportazioni` accanto ai rapporti (o `~/Download/aGoldenDiagnose` finché quella cartella contiene ancora file). Quando premi **Aggiorna** o **Aggiornamento forzato**, scarica il nuovo AppImage e lo sostituisce a quello vecchio. Se usi l'opzione di avvio Steam (di seguito): lo script `~/aGolden/aGoldenDiagnose/agd-run.sh` e alcuni piccoli file per ogni esecuzione del gioco in `~/aGolden/aGoldenDiagnose/runs`, eliminati una volta creato il rapporto (o dopo 7 giorni). Mentre **Monitora il mio PC** è attivo, conserva anche le sue ultime due minuti di letture (utilizzo e temperature di processore, scheda grafica e memoria, e fino a 5 nomi dei programmi più attivi) in `last-readings.json` nella sua cartella delle impostazioni; disattivando **Monitora il mio PC** quel file viene eliminato. Nient'altro. |
| **Modifiche al sistema** | Nessuna, a meno che non attivi **Avvia all'accesso** o **Riavvio automatico**, che inseriscono un piccolo file, `~/.config/autostart/aGoldenDiagnose.desktop`, nella tua cartella di avvio automatico, oppure **Mostra nel menu applicazioni**, che ne inserisce uno in `~/.local/share/applications`. Disattivandoli, vengono eliminati. Con **Riavvio automatico** attivo, il suo helper riavvia l'app se questa viene terminata. |
| **Permessi di amministratore** | Mai necessari. Solo il pulsante facoltativo **Controllo approfondito (richiede la password)**, quando lo premi, esegue `smartctl` tramite la richiesta di password del tuo sistema (`pkexec`) per leggere la salute di ciascuna unità. Legge solo. |
| **File di gioco** | Mai modificati. Non si aggancia ai giochi (nessun ptrace), non legge la loro memoria e non tocca il loro anti-cheat. **Verifica i file del gioco** chiede solo a Steam di verificarli. |
| **Cache shader** | Solo quando premi **Cancella le cache shader…** su un rapporto e confermi: svuota `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` e la cache shader di Steam del gioco. |

Linux non consente a un programma esterno di vedere come è terminato un gioco, o se la sua finestra ha smesso di rispondere. Da solo, l'app riconosce un crash da ciò che lascia dietro di sé: un core dump registrato da systemd, un report di crash in `/var/crash` (Ubuntu, Mint), una riga nel registro di sistema, i file di crash e il log del gioco stesso. Il pulsante **Dump di crash…**, disponibile solo su Windows, non viene mostrato.

### L'opzione di avvio Steam (Linux, facoltativa)

Per il quadro completo, avvia un gioco tramite uno script: **Impostazioni → Linux → Copia l'opzione di avvio**, quindi in Steam incollala nelle **Proprietà → Generale → Opzioni di avvio** del gioco. Ha l'aspetto di `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`.

Hai usato l'opzione di avvio prima di questa versione? Si trovava in `~/.local/share/aGoldenDiagnose`; l'app l'ha spostata e ha lasciato un file di due righe nel vecchio posto che passa il controllo al nuovo script, in modo che i tuoi giochi continuino ad avviarsi. Incolla una volta l'opzione di avvio nuova (Impostazioni la mostra), poi quel vecchio file può essere eliminato.

- Il report avrà quindi il **codice di uscita reale** del gioco (o il segnale che lo ha terminato, come un segmentation fault) e **tutto ciò che il gioco ha stampato** durante l'esecuzione, il che spesso indica cosa è andato storto.
- I giochi avviati in questo modo sono monitorati anche quando **Monitora i giochi dai miei launcher in autonomia** è disattivato.
- Se aGoldenDiagnose era chiuso mentre il gioco era in esecuzione, il report viene creato la prossima volta che si apre.
- Facoltativo: il **log di Proton stesso** (disattivato finché non lo attivi) chiede a Proton di scrivere il suo log dettagliato per quelle esecuzioni e lo aggiunge al report. Può rallentare un gioco e diventare grande.
- Lo script è un file di testo semplice che puoi leggere: avvia il gioco esattamente come richiesto da Steam, annota quando è iniziato e terminato e il suo codice di uscita, e salva ciò che il gioco ha stampato. Non avvia nient'altro e non invia nulla da nessuna parte. Per smettere di usarlo, elimina l'opzione di avvio in Steam.

## Cosa invia su internet

Da solo: niente. Non ci sono account, né tracciamento e nessun "phone home". Nulla viene caricato da internet all'avvio: il correttore ortografico di Windows è disattivato, quindi non viene scaricato alcun dizionario ortografico.

**Le versioni precedenti andavano online da sole.** Le versioni 1.73 e precedenti controllavano questa pagina per una nuova versione in autonomia, circa un secondo dopo l'apertura (e di nuovo dopo che si è tornati all'app dopo 30 minuti), e su Windows scaricavano un dizionario ortografico da Google all'apertura. Nulla veniva installato, e nulla su di te o sul tuo PC veniva inviato oltre a ciò che qualsiasi richiesta web mostra (il tuo indirizzo IP, e a GitHub il nome dell'app), ma accadeva senza che tu lo richiedesse. La versione 1.75 risolve entrambi i problemi, e quei download più vecchi sono stati rimossi dalla pagina Releases (il loro codice resta nella cronologia di questo repository).

Va online solo per questi, e solo quando viene utilizzata la funzione corrispondente:

- **Verifica aggiornamenti** (solo quando lo premi, oppure ogni volta che l'app si apre se attivi **Verifica aggiornamenti all'avvio dell'app**, disattivato di default) interroga la pagina Releases di questo repository per la versione più recente. **Aggiornamento** mostra prima le note, la data, le dimensioni e il SHA-256 di quella versione, e la scarica da lì solo se premi **Accetta e aggiorna** (GitHub vede il tuo indirizzo IP, come per qualsiasi download). **Forza aggiornamento** (Impostazioni → Aggiornamenti, dopo averlo premuto una seconda volta) fa la stessa cosa con la versione più recente anche se l'hai già. Non si aggiorna mai da solo, e **Impostazioni → Avvisami quando è disponibile un aggiornamento** disattiva l'avviso quando esce una nuova versione.
- **Monitora la mia connessione internet** (disattivato di default) invia ping al tuo router, a `1.1.1.1` e `8.8.8.8` e cerca `example.com`, per dire se la tua connessione funziona.
- **I pulsanti di ricerca** in un report aprono una ricerca web nel tuo browser (Brave Search), inclusa la riga **Patch della community e mod di correzione**, che cerca su Nexus Mods, GitHub, ModDB e Steam Workshop per quel gioco. L'app stessa non chiede nulla a quei siti e non scarica nessuna mod.
- **Problemi noti e patch** (su un report, ciascuno solo quando premi il suo pulsante) interroga un sito su quel singolo gioco, tramite il suo numero Steam, o tramite il suo nome se non è un gioco Steam. Non viene inviato nulla su di te o sul tuo PC. **PCGamingWiki**: `www.pcgamingwiki.com` (la sua pagina per il gioco e l'elenco delle sezioni di quella pagina). **Steam: note di patch**: `api.steampowered.com` (l'elenco delle notizie del gioco). **Linux: ProtonDB e anti-cheat** (Solo Linux): `www.protondb.com` (la valutazione del gioco) e `raw.githubusercontent.com` (l'elenco Are We Anti-Cheat Yet, l'intero file). Vengono mostrati solo titoli e link; le pagine si aprono nel tuo browser.
- **Cerca su Steam** (in **Scegli il gioco…** / **Non è il gioco giusto?**, solo quando lo premi) invia il nome del gioco che hai digitato a `store.steampowered.com` ed elenca le corrispondenze, così puoi dire quale gioco sia in realtà un programma. **Cerca su PCGamingWiki**, accanto, invia quel nome a `www.pcgamingwiki.com` ed elenca le sue pagine (un originale e il suo remaster sono pagine separate). Non viene inviato nient'altro.
- **Copertine dei giochi dai negozi** (Impostazioni, disattivato di default) mostra l'immagine propria di ogni gioco sulla sua copertina nella scheda Giochi. I giochi Steam usano prima l'immagine che Steam ha già sul tuo PC: l'app la legge dalla tua cartella Steam (`appcache\librarycache`), solo mentre l'impostazione è attiva, e non viene caricato nulla per essa; altrimenti l'app interroga `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (giochi Epic), `api.gog.com` (giochi GOG) o `store.steampowered.com` (qualsiasi altro gioco, solo quando un gioco Steam ha lo stesso nome, a parte spazi, trattini e segni ™, così "Forza Horizon5" trova "Forza Horizon 5" ma mai uno dei suoi pacchetti aggiuntivi; se il nome è sbagliato, **Rinomina** il gioco e verrà cercato di nuovo; un programma con un nome breve, come `PWAAT.exe`, viene cercato anche con il nome della sua cartella, "Phoenix Wright Ace Attorney Trilogy", ma un programma di supporto nella cartella di un gioco non prende mai la copertina di quel gioco). Un'immagine che è di un altro gioco: tasto destro sulla copertina → **Copertina errata**, e le lettere vengono mostrate al posto dell'immagine (**Cerca di nuovo la sua copertina** annulla l'operazione). Viene inviato solo il numero del negozio o il nome del gioco, nulla su di te o sul tuo PC. Un'immagine che scegli tu (tasto destro su una copertina → **Immagine copertina…**) resta sul tuo PC e non viene mai inviata. **Trova una copertina per nome…** nello stesso menu funziona con l'interruttore attivo o disattivato: digiti un nome e premi Cerca (il nome va a `store.steampowered.com`, nient'altro), scegli il gioco nell'elenco (le sue piccole immagini vengono caricate da `steamstatic.com`) e la sua copertina viene scaricata una volta da `steamstatic.com` e conservata sul tuo PC come immagine propria di quel gioco. Cambia solo la copertina, non il gioco per cui l'app la prende.
- **Impostazioni del gioco: Cerca dove un gioco conserva le sue impostazioni su PCGamingWiki** (Impostazioni, disattivato di default): quando è attivo e premi la ricerca, solo il nome del gioco va a `pcgamingwiki.com`; la risposta è l'elenco dei luoghi indicati dalla wiki, mostrati come "sarebbero qui" se non sono su questo PC.
- **Verifica nuove correzioni** (su un report, solo quando lo premi) scarica un file, `fixes.json`, da questo repository tramite `raw.githubusercontent.com`. Non viene inviato nulla. Il file contiene testi, link e i nomi di correzioni che l'app ha già; non può aggiungere una modifica al tuo PC che l'app non offra già.
- **Spiega con AI** (facoltativo; parte spento; nulla viene inviato finché non scegli un'AI e premi **✨ Spiega**) invia il testo di quel singolo report solo all'AI scelta in **Impostazioni → AI**, con la tua chiave:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. La sua lista di modelli viene letta da `openrouter.ai/api/v1/models` quando apri quella scelta (nulla su di te viene inviato con essa). **I modelli Libero sono eseguiti da provider che potrebbero conservare ciò che invii o addestrarsi su di esso**; l'app lo dice accanto alla scelta, e le **Impostazioni → Privacy** del tuo account OpenRouter possono disattivare quei provider.
  - **Altro servizio:** solo l'indirizzo che digiti (deve iniziare con `https://`, o `http://` per un servizio sul tuo PC); l'app aggiunge `/chat/completions` ad esso. Nulla viene inviato da nessuna parte finché non ne digiti uno.
  - **Su questo PC (Ollama):** solo `127.0.0.1`: nulla lascia il PC.
  - La tua chiave viene conservata cifrata sul tuo PC (per il tuo account Windows) e va solo all'indirizzo dell'AI a cui appartiene. **Test** invia una parola ("Rispondi con la singola parola OK").
- **Spiega ogni report singolarmente** (facoltativo, disattivato di default) fa la stessa cosa di premere **Spiega**, da solo, la prima volta che viene aperto un report di crash: il testo di quel report va all'AI che hai configurato (l'AI scelta in Impostazioni → AI). I report di giochi che si sono chiusi normalmente vengono lasciati soli.
- **Chiedi informazioni** (nella scheda PC, solo quando premi **✨ Chiedi**) invia la tua domanda, con ciò che l'app ha trovato e suggerito per quel singolo problema (per un'interruzione di internet: il nome, il driver e le impostazioni della scheda di rete), alla stessa AI (quella scelta in Impostazioni → AI, al suo indirizzo sopra). Una risposta lunga può richiedere fino a 3 richieste per una domanda (quando una risposta raggiunge il limite di lunghezza, l'app le chiede di continuare, al massimo due volte); ogni richiesta conta sulla tua chiave. **✨ Chiedi all'AI** (nella scheda Giochi, per un gioco con report di problemi, solo quando premi **Chiedi** nella sua finestra) invia il nome di quel gioco, i suoi ultimi 6 report di problemi (ciò che l'app ha trovato in ciascuno: il suo titolo e perché, i risultati, i fatti, il modulo in cui si è fermato, le righe di log importanti e gli eventi di errore di Windows), le correzioni di Windows per esso che sono attive (con il conteggio dei report di problemi prima e dopo ciascuna di esse che l'app ha attivato) e quante volte si è chiuso normalmente da allora, alla stessa AI. I nomi utente e PC vengono rimossi prima. L'ultima risposta viene conservata sul tuo PC per quel gioco. Fino a 3 richieste, come sopra. **Segnalalo** apre solo il modulo di issue di questa pagina nel tuo browser; nulla viene pubblicato finché non lo pubblichi tu.
- **✨ Cerca** (nella scheda PC, su un programma delle liste, solo quando lo premi) invia il nome, ciò che dice il file (che cos'è, produttore, versione, cartella, chi l'ha firmato, quante copie girano), quanto usa e quanto è occupato il PC alla stessa AI. **✨ Cerca tutti** invia i nomi delle due liste con produttore, firma e cartella di ciascuno. I nomi dell'utente e del PC vengono tolti prima. **Cerca sul web** apre Google nel browser con il nome del programma.
- **Trova correzioni sul web** (su un report, solo quando lo premi; richiede Claude, o OpenRouter con **Lascia a "Trova correzioni" di cercare sul web tramite OpenRouter** attivo, anche questo disattivato di default) invia quel singolo report alla tua AI, che cerca correzioni sul web: il gioco, l'errore, ciò che la pagina del report mostra (i numeri, cose da provare, correzioni che hai attivato e come hanno funzionato, cosa altro era in esecuzione) e, da ogni log raccolto dall'app, ogni riga di errore e le ultime 50 righe (al massimo circa 14.000 caratteri di log). Il tuo nome utente Windows e il nome del PC vengono sostituiti con `*` prima che venga inviato qualcosa. Va solo a `api.anthropic.com` (Claude) o `openrouter.ai` (OpenRouter).
- **Temperature da LibreHardwareMonitor** (solo se lo esegui): l'app legge le temperature del Processore, della Memoria e della scheda madre dal server web proprio di LibreHardwareMonitor sul tuo PC (`127.0.0.1:8085`), perché Windows non può fornirle senza un driver. Nulla lascia il PC, e nulla viene richiesto mentre non è in esecuzione (ricerca di nuovo ogni 2 minuti).
- **Letture da MSI Afterburner** (solo con l'interruttore **Utilizza letture da uno strumento di monitoraggio già in esecuzione** attivo; è disattivato di default, e solo se esegui MSI Afterburner): l'app legge il blocco di letture che MSI Afterburner condivide sul tuo PC (la sua memoria condivisa, in sola lettura) e lo usa solo per una lettura che non poteva ottenere da solo: il carico, la temperatura, la memoria video e la potenza della Scheda grafica (è così che le schede AMD e Intel le ottengono), e il carico e la temperatura del Processore. Le sue altre letture (velocità ventole, tensioni, clock, frame rate…) sono elencate sotto il tile a cui appartengono, con i nomi propri dello strumento. Nulla lascia il PC, nulla viene avviato o installato, e le impostazioni di MSI Afterburner non vengono toccate. Idea: B.K.
- **Temperature in Celsius, Fahrenheit o Kelvin**: Impostazioni → PC e internet → **Mostra temperature in** (Celsius di default; il grafico delle temperature di un report resta in °C).
- **Da dove proviene una lettura** è scritto accanto ad essa: clicca sul tile Processore, Memoria o Scheda grafica nella scheda PC, e ogni valore termina con la sua origine (Windows, lo strumento proprio del driver della scheda grafica, LibreHardwareMonitor o MSI Afterburner). Un elenco **Origini** sotto di essi mostra ogni origine che ha un valore in questo momento; con due o più, clicchi quella che il tile dovrebbe mostrare (conservata nelle impostazioni dell'app; **Predefinito** annulla l'operazione).

## Verificalo tu stesso

Niente di nascosto o cifrato qui: i file nei download sono proprio questi file, così come sono. Puoi aprire il .exe con 7-Zip, oppure eseguire l'AppImage con `--appimage-extract`, e confrontare.

- **Il codice** si trova in `desktop/` (l'app stessa), `web/` (le schermate), `desktop/win-reader.js` (la parte che chiede a Windows l'elenco dei processi, il registro eventi e l'hardware; vedi "Come comunica con Windows" sopra) e `desktop/linux-helper.js` (lo stesso per Linux).
- **Verifica il SHA-256 di un download.** Le note di rilascio elencano il SHA-256 di ogni file (GitHub lo mostra anche, accanto a ogni file nella pagina di rilascio). Su Windows, in PowerShell:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

  Su Linux: `sha256sum aGoldenDiagnose.AppImage`. I due valori devono essere identici.
- **I download vengono creati qui, in modo trasparente.** Ogni rilascio è prodotto dalle macchine di GitHub a partire dal codice in questo repository: consulta la scheda **Actions**. Le note di rilascio riportano il SHA-256 di ogni file e un link all'esecuzione che lo ha generato. Ogni rilascio viene prima creato come **draft**: i suoi file vengono scansionati e testati, e solo dopo viene pubblicato manualmente. La funzione Verifica aggiornamenti dell'app rileva esclusivamente i rilasci pubblicati.
- **Ogni download include un'attestazione firmata.** GitHub firma un record che specifica esattamente quale esecuzione di build, da quale commit di questo repository, ha generato ciascun file. Con lo [strumento da riga di comando GitHub](https://cli.github.com) puoi verificare un download in autonomia:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

  (o `aGoldenDiagnose.AppImage`). Se il file è stato modificato in qualsiasi modo dopo essere stato compilato qui, il controllo fallisce.
- **Scansioni antivirus:** quando le note di rilascio elencano i link di VirusTotal, `aGoldenDiagnose.exe`, l'AppImage e `aGoldenDiagnose-windows.zip` sono stati inviati lì subito dopo la compilazione, e i link mostrano cosa ne pensano circa 70 motori antivirus.
- **Nessun server di log, nessun caricamento nascosto.** Il log dell'app stessa rimane sul tuo PC. Gli unici luoghi a cui si connette sono elencati sopra, sotto "Cosa invia su Internet".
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

## Rimuoverlo

**Windows:** il modo più semplice è **Impostazioni → Danger zone → Uninstall**: ripristina le **Correzioni che puoi annullare**, rimuove l'app dall'avvio con Windows e dal menu Start, elimina le sue impostazioni in `C:\Users\<you>\aGolden\aGoldenDiagnose` e poi ti indica dove si trova `aGoldenDiagnose.exe` in modo che tu possa eliminarlo. I tuoi report (la cartella `File`) restano a meno che tu non spunti **Also delete my saved files** nella finestra pop-up; una cartella che hai scelto tu per i report resta sempre. Manualmente: prima disattiva le correzioni (**Annulla** su un report, o rimuovi i valori elencati sotto **Correzioni che puoi annullare** sopra), disattiva **Avvia con Windows** e **Riavvio automatico** se sono attivi, chiudilo (tasto destro sull'icona accanto all'orologio → Chiudi), poi elimina `aGoldenDiagnose.exe` e `C:\Users\<you>\aGolden\aGoldenDiagnose` (o disinstallalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)).

**Linux:** **Impostazioni → Danger zone → Uninstall** elimina le sue impostazioni in `~/aGolden/aGoldenDiagnose` e le sue voci di avvio automatico e menu, e ti indica dove si trova l'AppImage; i tuoi report restano a meno che tu non spunti la casella. Manualmente: disattiva **Avvia all'accesso**, **Riavvio automatico** e **Mostra nel menu applicazioni** se li avevi attivati, rimuovi l'opzione di avvio dai tuoi giochi in Steam se l'hai usata, chiudilo dalla sua icona nella tray, elimina l'AppImage e `~/aGolden/aGoldenDiagnose` (e `~/.local/share/aGoldenDiagnose/agd-run.sh`, se è ancora presente da una versione precedente).

## Note

- **Nessuna sincronizzazione in questa copia.** Questa copia non ha sincronizzazione e nessun modo per accedere a un server di sincronizzazione. Le versioni fino alla 1.118 mostravano erroneamente un interruttore Claude in Impostazioni (appartiene alla copia personale del proprietario); non ha mai fatto nulla qui (niente è stato inviato) e questa pagina descriveva erroneamente la sincronizzazione fino al 1 dicembre 2026.
- Windows 10 e 11, 64 bit. Linux, 64 bit, con systemd (la maggior parte delle distribuzioni) per la lettura dei log di sistema.
- La lettura della temperatura e del consumo della scheda grafica richiede una scheda NVIDIA su Windows, oppure MSI Afterburner in esecuzione con l'interruttore per essa attivato (qualsiasi scheda); su Linux funzionano anche con schede AMD. Il resto funziona con qualsiasi scheda.
- Nascondere i nomi durante l'esportazione sostituisce il tuo nome utente, il nome della tua cartella home e il nome del tuo PC ovunque compaiano (i nomi più corti di 3 lettere vengono lasciati così come sono, poiché corrisponderebbero a parole comuni). Altre cose che un gioco scrive nei propri log, come un nome di giocatore in-game, restano invariati: controlla il file .zip prima di inviarlo se questo è importante per te.
- L'icona nella tray su Linux richiede un desktop che mostri le icone nella tray (KDE, Cinnamon, Xfce lo fanno; GNOME richiede l'estensione AppIndicator).
- **Steam Deck:** usalo in Modalità Desktop. In Modalità Gioco non c'è la tray e nessuna finestra a cui passare; l'opzione di avvio Steam registra comunque ogni esecuzione e il report viene creato la prossima volta che apri l'app in Modalità Desktop.
- **Steam installato come Flatpak:** Steam non può vedere lo script dell'opzione di avvio finché non lo consenti una volta: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Uso della grafica per gioco: schede NVIDIA tramite `nvidia-smi`; schede AMD e Intel tramite i contatori per programma del kernel (nessun tool extra necessario).
- Questo è un progetto hobbistico, fornito così com'è, senza garanzie. Non è affiliato a nessun gioco, launcher o produttore di hardware.
- Hai trovato un problema? Apri un issue in questo repository (il modulo ti ricorda di non includere dettagli personali). Hai trovato un problema di sicurezza? Ti preghiamo di segnalarlo in privato, come spiegato in [SECURITY.md](.github/SECURITY.md). Nell'app: **Impostazioni → Suggerisci un'idea o segnala un bug** (apre questa pagina; l'app non invia nulla).

## Cosa è cambiato

Ogni versione e tutto ciò che è stato modificato in essa si trova nel [changelog](CHANGELOG.md). Ogni rilascio elenca anche i file modificati e fornisce link alle differenze esatte.

## Licenza

MIT: vedi [LICENSE](LICENSE).
