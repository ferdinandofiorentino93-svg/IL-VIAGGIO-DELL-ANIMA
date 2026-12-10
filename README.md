# Il sentiero dell'anima
## Un viaggio verso la consapevolezza

Blog dedicato a spiritualità, astrologia, cosmologia, natura e percorsi di consapevolezza.

La progettazione grafica è intenzionalmente rimandata. In questa fase si lavora su funzioni, struttura e facilità di gestione.

## Stack
- Next.js App Router, React e TypeScript
- Tiptap per l'editor visuale
- Supabase Auth per l'accesso amministrativo
- Supabase PostgreSQL per articoli e categorie
- Supabase Storage con bucket privato per immagini e video
- Vercel previsto per hosting e pubblicazione

## Percorsi principali
- Pagina iniziale pubblica: /
- Archivio pubblico: /articoli
- Lettura di un articolo: /articoli/[slug]
- Archivio di categoria: /categorie/[slug]
- Accesso amministratrice: /admin/login
- Dashboard: /admin
- Elenco e gestione articoli: /admin/articoli
- Creazione articolo: /admin/articoli/nuovo
- Modifica e pubblicazione: /admin/articoli/[id]
- Anteprima privata: /admin/articoli/[id]/anteprima
- Cestino e recupero: /admin/articoli/cestino
- Libreria multimediale: /admin/media
- Consegna media con URL firmati: /api/media/[id]
- Guide e tutorial: /admin/guida

## Funzioni presenti nel pannello
- Creazione e modifica articoli.
- Editor visuale con titoli, grassetto, corsivo, elenchi, citazioni, link e separatori.
- Salvataggio automatico del testo per articoli già creati.
- Inserimento e riutilizzo di fotografie dalla libreria.
- Gallerie fotografiche base con selezione di più immagini.
- Inserimento di video YouTube e Vimeo.
- Caricamento di immagini e brevi video dal dispositivo.
- Pubblicazione, ritorno in bozza, anteprima privata e cestino recuperabile.

I caricamenti sono limitati a 6 MB per file nella prima versione. Per video più lunghi è preferibile usare YouTube o Vimeo.

## Documentazione
- [Architettura](docs/ARCHITETTURA.md)
- [Guida amministratrice](docs/GUIDA-AMMINISTRATRICE.md)
- [Tutorial](docs/TUTORIAL.md)
- [Configurazione](docs/CONFIGURAZIONE.md)
- [Progettazione funzionale](docs/PROGETTAZIONE-FUNZIONALE.md)
- [Specifiche editor e libreria media](docs/EDITOR-E-LIBRERIA-MEDIA.md)

## Stato del progetto
- [x] Repository e struttura Next.js/TypeScript
- [x] Area amministrativa protetta
- [x] Creazione, modifica, pubblicazione e ritorno in bozza
- [x] Anteprima privata e cestino recuperabile
- [x] Editor visuale TipTap e salvataggio automatico del testo
- [x] Libreria media con caricamento e riutilizzo file
- [x] Gallerie fotografiche base con selezione multipla
- [x] Inserimento di video incorporati e brevi file video
- [x] Bucket privato e URL firmati per i media pubblicati
- [ ] Ordinamento manuale e didascalie avanzate per le gallerie
- [ ] Copertina articolo e anteprima completa dei metadati
- [ ] Tutorial multimediali contestuali
- [ ] Design grafico
- [ ] Configurazione del progetto Supabase e deploy

## Avvio locale
1. Installa Node.js 22.
2. Esegui `npm install`.
3. Copia `.env.example` in `.env.local` e inserisci i dati Supabase.
4. Esegui `supabase/setup.sql` nell'SQL Editor del progetto Supabase.
5. Crea l'utente amministratrice in Supabase Auth e assegna `app_metadata.role = admin`.
6. Avvia `npm run dev` e apri `http://localhost:3000`.

**Sicurezza:** la chiave Supabase secret/service-role è necessaria solo sul server per emettere URL firmati, non deve mai essere prefissata con NEXT_PUBLIC_ o salvata nel repository.
