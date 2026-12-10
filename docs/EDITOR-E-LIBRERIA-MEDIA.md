# Specifica dettagliata — Editor e libreria multimediale
## Il sentiero dell'anima

Questa specifica descrive il comportamento dell'editor e della libreria media. Non definisce colori, font, illustrazioni, spaziature o stile grafico: questi aspetti saranno decisi in una fase successiva.

## 1. Principi di progettazione

L'editor è pensato per una persona che vuole raccontare, spiegare e condividere idee, non per un'esperta di tecnologia.

- Il testo è il centro dell'esperienza.
- Le funzioni essenziali sono sempre visibili; quelle avanzate sono facoltative.
- Le operazioni sono espresse in italiano quotidiano.
- La stessa esperienza deve funzionare su computer, tablet e telefono.
- Nessun contenuto deve essere perso silenziosamente.
- L'autrice deve poter tornare a una bozza e continuare da dove aveva interrotto.
- Immagini e video sono aggiunte al contenuto senza dover conoscere URL, codice o formati tecnici.

## 2. Percorso per creare un articolo

L'operazione “Nuovo articolo” apre un unico editor. Non deve essere un questionario lungo né una sequenza obbligatoria di schermate.

### Area iniziale: informazioni essenziali
Campi:
- **Titolo** (obbligatorio, massimo 180 caratteri).
- **Introduzione** (facoltativa, massimo 400 caratteri): breve testo che presenta l'articolo negli archivi.
- **Testo dell'articolo**: area di scrittura principale.

La categoria, l'immagine di copertina e le opzioni di pubblicazione sono disponibili in una sezione “Dettagli articolo”, senza interrompere la scrittura.

### Scrittura
L'area di scrittura è un editor visuale. L'autrice scrive come in un normale documento: non vede tag HTML, Markdown, JSON o codice.

Formattazioni disponibili:
- testo normale;
- titolo di sezione e sottotitolo;
- grassetto e corsivo;
- elenco puntato e numerato;
- citazione;
- collegamento web;
- separatore;
- annulla e ripeti.

Non inserire inizialmente una grande quantità di strumenti tipografici: caratteri, colori, dimensioni arbitrarie e allineamenti complessi renderebbero più difficile mantenere leggibili gli articoli.

### Inserire un contenuto
Il comando **Aggiungi contenuto** deve essere disponibile vicino al punto in cui si sta scrivendo e alla fine del testo. Le voci devono avere un nome esplicito:
- Fotografia
- Galleria di fotografie
- Video
- Citazione
- Collegamento

Dopo la scelta, l'elemento viene inserito nel punto del cursore. Se il cursore non è dentro il testo, viene aggiunto alla fine dell'articolo.

Ogni elemento multimediale può essere selezionato per:
- modificarne didascalia o descrizione;
- sostituire il file;
- spostarlo più in alto o più in basso;
- rimuoverlo dall'articolo senza cancellare il file dalla libreria.

### Dettagli articolo
Sezione richiudibile con:
- categoria principale;
- tag facoltativi;
- immagine di copertina;
- descrizione per i motori di ricerca (facoltativa, in fase successiva);
- stato dell'articolo;
- data di pubblicazione, se programmata.

Una sola categoria principale per articolo nella prima versione. I tag sono liberi ma riutilizzabili, per evitare duplicati involontari.

## 3. Salvataggio e sicurezza del contenuto

### Salvataggio automatico
- Salvare una nuova bozza dopo il primo inserimento di titolo o testo.
- Salvare le modifiche dopo una breve pausa dalla digitazione, evitando una richiesta al server per ogni carattere.
- Mostrare sempre uno stato testuale: “Salvataggio…”, “Tutte le modifiche salvate” oppure “Non è stato possibile salvare”.
- Se manca la connessione, conservare temporaneamente le modifiche sul dispositivo e riprovare quando torna la connessione.
- Non dichiarare salvato un contenuto finché il server non conferma il salvataggio.
- Prima di uscire, avvisare se esistono modifiche non ancora salvate.

La copia locale è un supporto temporaneo, non sostituisce il database e non deve contenere password o dati sensibili.

### Versioni e recupero
Nella prima versione basta conservare:
- bozza corrente;
- data dell'ultima modifica;
- ultima versione salvata dal server.

In un passaggio successivo si può introdurre il recupero di versioni precedenti. In caso di conflitto (ad esempio due schede aperte), non sovrascrivere una versione più recente senza avviso.

### Slug e titolo
Lo slug viene generato automaticamente dal titolo. L'autrice non deve occuparsene. Se il titolo cambia dopo la pubblicazione, lo slug pubblico non deve cambiare automaticamente: si mantiene il collegamento esistente oppure si crea un reindirizzamento.

## 4. Anteprima e pubblicazione

Pulsanti sempre riconoscibili:
- **Salva bozza**
- **Anteprima**
- **Pubblica** (oppure **Programma**, se è stata scelta una data futura)

### Anteprima
L'anteprima deve rappresentare l'articolo come lo vedrà il lettore, inclusi:
- titolo e introduzione;
- immagini e didascalie;
- gallerie;
- video incorporati;
- data e categoria;
- formattazione dei paragrafi.

L'anteprima di una bozza è privata. Deve essere accessibile soltanto all'amministratrice tramite sessione autenticata o token temporaneo non prevedibile, mai indicizzabile dai motori di ricerca.

### Pubblicazione
Prima di pubblicare, mostrare un riepilogo semplice:
- titolo;
- categoria;
- copertina (oppure indicazione “Nessuna copertina”);
- eventuale avviso se non è stata scritta un'introduzione.

La mancanza di un'immagine o di un video non deve impedire la pubblicazione.

Dopo la conferma:
- lo stato passa a “Pubblicato”;
- vengono resi pubblici gli eventuali file associati;
- viene mostrato un messaggio “Articolo pubblicato” con collegamento alla pagina pubblica.

### Programmazione
La pubblicazione programmata è una funzione successiva. Dovrà richiedere data e ora locali, mostrare chiaramente il fuso orario e permettere di annullare o modificare la programmazione. Non mostrare la funzione nell'editor finché il processo automatico non è stato implementato e verificato.

## 5. Libreria multimediale

La libreria è un archivio centrale. Un file caricato una volta può essere riutilizzato in più articoli senza caricarlo nuovamente.

### Apertura della libreria
L'autrice può aprirla:
- dalla voce “Libreria media” nella dashboard;
- scegliendo “Scegli dalla libreria” quando inserisce un'immagine o un video.

### Elenco dei file
Ogni elemento deve mostrare:
- anteprima o icona del tipo di file;
- nome del file;
- data di caricamento;
- tipo (immagine o video);
- eventuale didascalia;
- indicazione se è usato in uno o più articoli.

Funzioni:
- ricerca per nome;
- filtro immagini/video;
- ordinamento per data, dal più recente;
- selezione di un elemento;
- apertura dei dettagli.

Non consentire di cancellare un file ancora utilizzato in articoli pubblicati senza prima avvisare e chiedere una sostituzione.

### Caricare una fotografia
Il percorso deve essere:
1. Premere “Carica una fotografia”.
2. Selezionare un'immagine dal telefono o computer.
3. Vedere l'anteprima.
4. Facoltativamente, aggiungere una didascalia.
5. Inserire una descrizione accessibile (testo alternativo) con una spiegazione di esempio.
6. Premere “Aggiungi alla libreria”.

Il caricamento mostra un indicatore di avanzamento e un messaggio chiaro in caso di errore. Non duplicare il file se l'utente preme due volte.

Formati iniziali: JPEG, PNG e WebP. Nella prima implementazione il limite è 6 MB per file (immagine o video), verificato sia nell'interfaccia sia sul server e nel bucket Supabase. Le immagini molto grandi possono essere ottimizzate automaticamente in una fase successiva, conservando l'originale se necessario.

### Inserire una fotografia nell'articolo
Dopo il caricamento l'autrice può scegliere:
- “Inserisci nell'articolo”;
- “Usa come copertina”;
- “Salva soltanto nella libreria”.

La stessa foto può comparire più volte nell'articolo e in più articoli. Rimuoverla da un articolo non deve eliminarla dalla libreria.

### Gallerie
Una galleria permette di selezionare più immagini già presenti nella libreria o caricarne di nuove.
L'autrice può:
- ordinare le fotografie;
- assegnare una didascalia a ciascuna;
- rimuovere una fotografia dalla galleria;
- scegliere l'immagine di copertina separatamente.

La galleria non deve obbligare a usare tutte le immagini con lo stesso rapporto o dimensione.

## 6. Video

### Video incorporato
Modalità preferita per video lunghi:
1. Copiare il link del video YouTube o Vimeo.
2. Incollarlo nel campo “Indirizzo del video”.
3. L'app verifica il dominio e mostra un'anteprima.
4. L'autrice conferma “Inserisci video”.

Accettare soltanto domini e formati di URL supportati. Non caricare automaticamente script o codice HTML incollato dall'utente. Il video viene mostrato tramite incorporamento sicuro e caricamento rispettoso della privacy.

### Video dal dispositivo
La possibilità di caricare un video deve essere esplicita e facoltativa.
- Formati iniziali da valutare: MP4 (H.264/AAC) e WebM.
- Limite attuale: 6 MB. Per file più grandi è preferibile usare un collegamento YouTube o Vimeo; il caricamento video resumable sarà valutato in una fase successiva.
- Mostrare dimensione, formati accettati e avanzamento.
- Rifiutare i file non supportati prima del caricamento, per quanto possibile.
- Non avviare caricamenti in background senza informare l'utente.

Per video oltre il limite, spiegare in modo semplice come usare YouTube o Vimeo.

## 7. Regole di accesso ai media

**Regola fondamentale: una fotografia o un video inserito in una bozza non deve diventare automaticamente pubblico.**

Il progetto deve distinguere:
- media in lavorazione, visibili solo all'amministratrice;
- media pubblicati, collegati ad articoli pubblici.

Prima di implementare la libreria occorre scegliere un flusso sicuro per la pubblicazione:
1. caricare i file nuovi in uno spazio privato;
2. quando l'articolo viene pubblicato, trasferire o promuovere soltanto i file effettivamente utilizzati;
3. rendere accessibili al pubblico solo gli asset pubblicati;
4. mantenere protetti gli asset delle bozze.

Implementazione scelta: un bucket Supabase privato. La route server /api/media/[id] verifica che il file sia collegato a un articolo pubblicato oppure che la richiesta provenga dall'amministratrice; solo dopo crea un URL firmato con scadenza breve. La chiave secret resta lato server. Non affidare questa protezione soltanto alla visibilità dell'interfaccia.

## 8. Modello dati consigliato

### Articolo
Campi funzionali:
- identificativo;
- titolo;
- slug;
- introduzione;
- contenuto strutturato dell'editor;
- categoria;
- stato;
- immagine di copertina;
- data di creazione e modifica;
- data di pubblicazione;
- data programmata (futura);
- autore;
- eventuali tag.

### Asset media
Campi funzionali:
- identificativo;
- percorso di archiviazione;
- nome file originale;
- tipo MIME;
- dimensione;
- tipo (immagine/video);
- testo alternativo;
- didascalia;
- stato (in lavorazione/pubblicato);
- data di caricamento;
- utente che ha caricato il file.

### Collegamento articolo-media
Campi funzionali:
- articolo;
- file;
- posizione nell'articolo;
- didascalia specifica per quell'uso;
- tipo di inserimento (immagine, galleria, video).

Separare l'asset dal suo utilizzo permette di riutilizzare una fotografia senza duplicare il file.

## 9. Scelta tecnica dell'editor

Implementato: editor visuale basato su TipTap/ProseMirror, con contenuto memorizzato in JSON strutturato e non in HTML libero.

Motivi:
- supporta blocchi e formattazione;
- rende più semplice modificare in futuro l'editor;
- permette di validare i contenuti;
- riduce il rischio di eseguire HTML o script non sicuri;
- facilita l'anteprima e la resa coerente nel sito pubblico.

La scelta definitiva dovrà essere verificata rispetto alla versione delle librerie Next.js e React installate prima di aggiungere dipendenze.

## 10. Criteri di collaudo

L'editor e la libreria saranno accettati quando si riesce a completare questi test:
1. Creare un articolo dal telefono e salvarlo come bozza.
2. Chiudere e riaprire il pannello ritrovando il testo.
3. Formattare titoli, paragrafi, elenchi e citazioni.
4. Caricare una fotografia e inserirla nel testo.
5. Riutilizzare la stessa fotografia in un secondo articolo.
6. Creare una galleria e riordinare le immagini.
7. Inserire un video YouTube/Vimeo tramite link.
8. Vedere un messaggio chiaro se un file è troppo grande o non supportato.
9. Aprire un'anteprima privata della bozza.
10. Pubblicare l'articolo e verificare che sia visibile senza login.
11. Verificare che un visitatore non possa aprire media ancora privati o bozze.
12. Modificare un articolo già pubblicato senza perdere il collegamento pubblico.
13. Rimuovere una foto da un articolo senza cancellarla dalla libreria.
14. Verificare la navigazione da smartphone, tablet e computer.
