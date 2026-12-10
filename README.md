# Il sentiero dell'anima
## Un viaggio verso la consapevolezza

Blog dedicato a spiritualità, astrologia, cosmologia, natura e percorsi di consapevolezza.

Questa repository contiene l'infrastruttura iniziale dell'applicazione. La progettazione grafica è intenzionalmente rimandata: per ora le pagine sono essenziali e senza elementi decorativi.

## Stack
- Next.js App Router, React e TypeScript
- Supabase Auth per l'accesso amministrativo
- Supabase PostgreSQL per articoli e categorie
- Supabase Storage per immagini e video
- Vercel per hosting e pubblicazione

## Avvio locale
1. Installa Node.js 22.
2. Esegui `npm install`.
3. Copia `.env.example` in `.env.local` e inserisci i dati Supabase.
4. Esegui `supabase/setup.sql` nell'SQL Editor del progetto Supabase.
5. Crea l'utente amministratrice in Supabase Auth e assegna `app_metadata.role = admin`.
6. Avvia `npm run dev` e apri `http://localhost:3000`.

## Percorsi predisposti
- `/`: pagina iniziale pubblica, al momento solo testuale.
- `/articoli`: archivio pubblico.
- `/articoli/[slug]`: lettura di un articolo.
- `/admin/login`: accesso amministratrice.
- `/admin`: area amministrativa protetta.
- `/admin/articoli`: elenco degli articoli.
- `/admin/articoli/nuovo`: inserimento articolo di base.
- `/admin/guida`: istruzioni iniziali.

## Documentazione
- [Architettura](docs/ARCHITETTURA.md)
- [Guida amministratrice](docs/GUIDA-AMMINISTRATRICE.md)
- [Tutorial](docs/TUTORIAL.md)
- [Configurazione](docs/CONFIGURAZIONE.md)
- [Progettazione funzionale](docs/PROGETTAZIONE-FUNZIONALE.md)
- [Specifiche editor e libreria media](docs/EDITOR-E-LIBRERIA-MEDIA.md)

## Stato del progetto
- [x] Repository inizializzata
- [x] Struttura Next.js e TypeScript
- [x] Client Supabase browser/server e aggiornamento sessione
- [x] Accesso amministratrice senza registrazione pubblica
- [x] Schema SQL con RLS e bucket media
- [x] Documentazione iniziale in italiano
- [ ] Editor visuale completo
- [ ] Caricamento immagini e video dal telefono
- [ ] Tutorial contestuali direttamente nel pannello
- [ ] Modifica, anteprima e programmazione articoli
- [ ] Design grafico
- [ ] Configurazione Supabase e deploy

**Nota:** questo è uno scheletro iniziale. Per rendere operativo il blog vanno configurati Supabase e le variabili d'ambiente. Non inserire password o chiavi segrete nella repository.
