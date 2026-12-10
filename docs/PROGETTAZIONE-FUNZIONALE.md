# Progettazione funzionale
## Il sentiero dell'anima — Un viaggio verso la consapevolezza

Documento di riferimento per progettare e sviluppare il blog. In questa fase si definiscono struttura, contenuti e flussi d'uso; **la direzione grafica, i colori, i caratteri, le immagini decorative e le animazioni sono deliberatamente rimandati**.

## 1. Obiettivo del progetto

Realizzare un blog editoriale in italiano dedicato a:
- spiritualità e consapevolezza;
- astrologia;
- cosmologia e universo;
- natura e connessione con la Terra;
- riflessioni e percorsi interiori.

Il sito deve essere piacevole da esplorare per i lettori e soprattutto molto semplice da amministrare. La persona che pubblica i contenuti non deve conoscere GitHub, codice, Markdown o configurazioni tecniche.

**Principio guida:** scrivere e pubblicare un contenuto deve essere facile quanto scrivere un messaggio, con strumenti aggiuntivi spiegati passo passo quando servono.

## 2. Struttura del sito pubblico

### Home
La home deve introdurre il progetto e accompagnare il visitatore verso i contenuti. Sezioni funzionali previste:
1. Presentazione del blog con nome e sottotitolo.
2. Una breve introduzione o un pensiero scelto dall'autrice.
3. Ultimi articoli pubblicati.
4. Accesso diretto alle categorie principali.
5. Un contenuto in evidenza scelto dall'amministratrice.
6. Collegamento alla pagina di presentazione del progetto.

Nella prima versione non servono feed social, commenti, newsletter o account lettori: possono essere valutati in seguito.

### Articoli
Archivio cronologico di tutti i contenuti pubblicati. Deve offrire:
- ricerca per parole nel titolo e nel testo;
- filtro per categoria;
- ordinamento dal più recente;
- accesso alla pagina completa dell'articolo.

### Pagina articolo
Ogni articolo deve poter contenere:
- titolo;
- sottotitolo o breve introduzione;
- autore (inizialmente una sola autrice);
- data di pubblicazione;
- categoria e tag;
- immagine di copertina;
- testo organizzato in paragrafi e titoli;
- immagini inserite nel testo, singole o in galleria;
- video incorporati;
- citazioni e collegamenti;
- eventuali contenuti correlati.

### Categorie
Categorie iniziali:
1. Spiritualità e consapevolezza
2. Astrologia
3. Cosmologia e universo
4. Natura e connessione con la Terra
5. Riflessioni e percorsi interiori

Le categorie devono essere modificabili dall'amministratrice in futuro. Non vanno create pagine rigide indipendenti: la stessa struttura di archivio deve essere riutilizzata per ogni categoria.

### Pagine informative
Prevedere una pagina “Chi sono / Il progetto” e una pagina “Contatti”. I testi saranno forniti dall'autrice quando pronti. Informativa privacy e cookie saranno aggiunti prima dell'eventuale attivazione di strumenti di analisi o servizi che li richiedano.

## 3. Area amministrativa

L'area amministrativa è privata e accessibile solo all'account autorizzato. Non è prevista registrazione pubblica.

### Dashboard
La schermata iniziale deve mostrare solo le operazioni essenziali:
- pulsante principale “Scrivi un articolo”;
- elenco degli ultimi articoli modificati;
- stato dei contenuti: bozze e pubblicati;
- collegamento alla libreria media;
- collegamento evidente a “Come si fa?” e ai tutorial.

Evitare grafici, numeri e pannelli di controllo che non aiutano a pubblicare.

### Gestione articoli
L'elenco deve essere comprensibile:
- titolo;
- categoria;
- stato (Bozza / Pubblicato / Programmato);
- ultima modifica;
- azioni chiare: Apri, Anteprima, Pubblica o Sposta in bozza.

Le azioni distruttive, come eliminare, devono chiedere conferma. Preferire inizialmente un cestino recuperabile rispetto alla cancellazione definitiva.

### Editor: flusso principale
L'editor deve seguire un unico percorso semplice:
1. Scrivi il titolo.
2. Scrivi il testo.
3. Aggiungi eventuali elementi multimediali.
4. Scegli categoria e immagine di copertina.
5. Controlla l'anteprima.
6. Salva la bozza o pubblica.

Requisiti:
- editor visuale WYSIWYG: non mostrare codice Markdown o HTML;
- controlli essenziali per titolo, sottotitolo, paragrafi, grassetto, corsivo, elenchi, citazioni e collegamenti;
- salvataggio automatico delle modifiche, con indicazione “Salvato” / “Salvataggio…”;
- pulsante “Salva bozza” sempre disponibile;
- anteprima fedele alla pagina pubblica;
- avviso prima di abbandonare una pagina con modifiche non salvate;
- interfaccia utilizzabile da smartphone e computer.

### Inserire elementi speciali
Il pulsante “+ Inserisci” apre un elenco di blocchi descritti con parole semplici:
- Fotografia
- Galleria di fotografie
- Video da YouTube o Vimeo
- Video dal dispositivo (con indicazione dei limiti di formato e dimensione)
- Citazione
- Collegamento a un sito
- Separatore
- Eventuale documento scaricabile (da valutare)

Ogni blocco deve poter essere spostato, modificato o rimosso senza perdere il resto dell'articolo. Dopo la selezione, mostrare istruzioni brevi e un esempio.

### Immagini e libreria media
Due modi di inserimento:
- caricare una nuova immagine dal telefono o computer;
- scegliere un'immagine già caricata nella libreria.

Per ogni immagine prevedere:
- anteprima;
- testo alternativo, spiegato come descrizione per chi non vede l'immagine;
- didascalia facoltativa;
- scelta “Usa come copertina”;
- possibilità di sostituzione o rimozione dall'articolo.

Formati iniziali: JPG/JPEG, PNG e WebP. GIF solo se il supporto risulta affidabile. Limitare la dimensione del singolo file e mostrare chiaramente il limite prima del caricamento.

### Video
Prevedere due modalità:
- incollare il link di un video YouTube o Vimeo, mostrandone un'anteprima;
- caricare un video breve dal dispositivo, se il formato e la dimensione sono supportati.

Per video lunghi, consigliare l'incorporamento da una piattaforma video invece del caricamento diretto, per contenere costi e tempi di caricamento del sito.

### Pubblicazione
Stati:
- **Bozza:** visibile solo nell'area amministrativa.
- **Pubblicato:** visibile a tutti.
- **Programmato:** pubblicazione automatica alla data e ora scelte (funzione da sviluppare in una fase successiva).

Prima della pubblicazione mostrare un riepilogo: titolo, categoria, copertina e anteprima. Dopo la pubblicazione mostrare un messaggio chiaro e il collegamento per aprire l'articolo pubblico.

## 4. Tutorial e aiuto integrato

L'aiuto deve essere disponibile in due livelli.

### Aiuto contestuale
Accanto alle funzioni meno ovvie inserire un link “Come si fa?” che apre una spiegazione legata esattamente a quella funzione. Esempi:
- Come aggiungo una fotografia?
- Come scelgo la copertina?
- Come inserisco un video?
- Che differenza c'è tra bozza e pubblicazione?

### Centro tutorial
Una sezione “Guide e tutorial” con istruzioni numerate e brevi, organizzate per attività:
1. Il primo articolo.
2. Modificare un articolo già pubblicato.
3. Inserire una fotografia.
4. Creare una galleria.
5. Inserire un video.
6. Aggiungere una citazione o un collegamento.
7. Scegliere la copertina.
8. Anteprima e pubblicazione.
9. Recuperare una bozza.
10. Risolvere gli errori più comuni.

Ogni guida deve usare frasi semplici, indicare il nome esatto del pulsante da premere e mostrare cosa succede dopo. Le guide potranno includere brevi schermate esplicative quando la grafica dell'app sarà definita.

### Aiuto per casi particolari
Aggiungere un punto di accesso “Non trovi quello che cerchi?” che permetta di cercare una guida o inviare una domanda. In una prima fase può proporre articoli della guida già disponibili; un eventuale assistente conversazionale sarà una funzione separata, da valutare e progettare senza obbligare l'autrice a usarlo.

## 5. Regole di semplicità e accessibilità

- Lingua italiana in tutte le schermate.
- Etichette esplicite: “Scrivi un articolo”, non “Crea post”.
- Una sola azione primaria per schermata.
- Nessun termine tecnico non spiegato.
- Pulsanti grandi e comodi da usare su smartphone.
- Campi con etichette sempre visibili.
- Messaggi d'errore che spiegano come risolvere, non solo che qualcosa è andato storto.
- Nessuna funzione avanzata obbligatoria per pubblicare un articolo.
- Conservare una bozza in caso di chiusura accidentale o perdita temporanea di connessione, nei limiti consentiti dall'app.

## 6. Ruoli e sicurezza

Per la prima versione è sufficiente un solo ruolo:
- **Amministratrice:** può creare, modificare, pubblicare e rimuovere articoli e gestire i media.

I visitatori possono leggere esclusivamente i contenuti pubblicati. Nessun lettore deve poter modificare il blog o caricare file. Le autorizzazioni vanno applicate anche nel database tramite Row Level Security, non soltanto nascondendo pulsanti nell'interfaccia.

## 7. Fuori ambito nella prima versione

Per mantenere il progetto gestibile, inizialmente non includere:
- commenti pubblici;
- registrazione e profili dei lettori;
- messaggistica privata;
- social network interno;
- pagamenti o abbonamenti;
- newsletter automatica;
- statistiche complesse;
- assistente AI obbligatorio per scrivere.

Queste funzioni potranno essere valutate dopo aver pubblicato e utilizzato il blog nella sua versione essenziale.

## 8. Fasi di realizzazione

### Fase A — Fondamenta
- [x] Definire nome, sottotitolo e temi.
- [x] Impostare repository e struttura iniziale.
- [x] Predisporre schema dati e regole di accesso.
- [ ] Collegare il progetto Supabase dedicato.
- [ ] Verificare autenticazione e pubblicazione base.

### Fase B — Gestione dei contenuti
- [ ] Completare editor visuale.
- [ ] Creare, modificare e archiviare articoli.
- [ ] Salvare bozze e mostrare anteprima.
- [ ] Gestire categorie e tag.

### Fase C — Multimedia e tutorial
- [ ] Caricare immagini da smartphone e computer.
- [ ] Creare gallerie.
- [ ] Incorporare video e valutare caricamento video.
- [ ] Realizzare libreria media.
- [ ] Integrare aiuto contestuale e centro tutorial.

### Fase D — Sito pubblico
- [ ] Completare home e archivi.
- [ ] Completare pagine informative e contatti.
- [ ] Ricerca e filtri.
- [ ] Verificare accessibilità e uso da smartphone.

### Fase E — Pubblicazione e grafica
- [ ] Definire identità visiva con l'autrice.
- [ ] Applicare il design a sito e pannello.
- [ ] Configurare hosting, dominio e HTTPS.
- [ ] Verificare privacy, cookie e backup.
- [ ] Collaudo finale con l'amministratrice.

## 9. Criteri di accettazione

La prima versione sarà pronta per l'uso quotidiano quando l'amministratrice, senza assistenza tecnica, riuscirà a:
1. accedere dal proprio telefono;
2. creare una bozza;
3. inserire testo e almeno un'immagine;
4. aggiungere un video incorporato;
5. visualizzare l'anteprima;
6. pubblicare;
7. ritrovare e modificare l'articolo;
8. consultare una guida quando non sa come procedere.

Il pubblico, senza login, dovrà poter leggere l'articolo pubblicato e non dovrà poter vedere bozze o pagine di amministrazione.
