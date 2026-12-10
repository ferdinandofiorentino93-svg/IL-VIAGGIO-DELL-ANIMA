# Il sentiero dell'anima
## Un viaggio verso la consapevolezza

Blog dedicato a spiritualità, astrologia, cosmologia, natura e percorsi di consapevolezza.

La progettazione grafica è intenzionalmente rimandata. In questa fase si lavora su funzioni, struttura e facilità di gestione.

## Stack
- Next.js App Router, React e TypeScript
- Supabase Auth per l'accesso amministrativo
- Supabase PostgreSQL per articoli e categorie
- Supabase Storage predisposto per i media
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
- Guide e tutorial: /admin/guida

## Documentazione
- [Architettura](docs/ARCHITETTURA.md)
- [Guida amministratrice](docs/GUIDA-AMMINISTRATRICE.md)
- [Tutorial](docs/TUTORIAL.md)
- [Configurazione](docs/CONFIGURAZIONE.md)
- [Progettazione funzionale](docs/PROGETTAZIONE-FUNZIONALE.md)
- [Specifiche editor e libreria media](docs/EDITOR-E-LIBRERIA-MEDIA.md)

## Stato del progetto
- [x] Repository e struttura Next.js/TypeScript
- [x] Collegamento predisposto a Supabase Auth e database
- [x] Area amministrativa protetta
- [x] Creazione, modifica e salvataggio di articoli
- [x] Pubblicazione e ritorno in bozza
- [x] Anteprima privata riservata all'amministratrice
- [x] Cestino e recupero degli articoli come bozze
- [x] Prima versione dei tutorial in italiano
- [ ] Editor visuale completo e salvataggio automatico
- [ ] Caricamento immagini, gallerie e video
- [ ] Tutorial multimediali contestuali
- [ ] Design grafico
- [ ] Configurazione del progetto Supabase e deploy

## Avvio locale
1. Installa Node.js 22.
2. Esegui npm install.
3. Copia .env.example in .env.local e inserisci i dati Supabase.
4. Esegui supabase/setup.sql nell'SQL Editor del progetto Supabase.
5. Crea l'utente amministratrice in Supabase Auth e assegna app_metadata.role = admin.
6. Avvia npm run dev e apri http://localhost:3000.

**Sicurezza:** non inserire password o chiavi segrete nella repository. L'accesso pubblico è limitato agli articoli pubblicati.
