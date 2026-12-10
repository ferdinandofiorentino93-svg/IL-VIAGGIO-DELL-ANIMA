# Architettura

## Principi
Il blog deve essere gestibile senza conoscere programmazione e senza intervenire su GitHub. La fase attuale privilegia struttura e sicurezza, non la grafica.

## Componenti
- Next.js App Router: sito pubblico e pannello amministratore.
- Supabase Auth: accesso email/password; nessuna registrazione pubblica.
- Supabase PostgreSQL: articoli, categorie e collegamenti ai media.
- Supabase Storage: archivio per immagini e video.
- Vercel: hosting e deploy collegato a GitHub.

## Modello editoriale
- Articolo: titolo, slug, estratto, testo, categoria, copertina, video, stato e date.
- Categoria: nome, slug, descrizione e ordinamento.
- Media: file, tipo, testo alternativo, didascalia e data.
- Relazione articolo-media: consente gallerie e immagini associate agli articoli.

## Sicurezza
- Account amministratore creato manualmente in Supabase Auth.
- Autorizzazione basata su `app_metadata.role = admin`; non usare `user_metadata` per autorizzare gli utenti.
- Pagine admin protette lato server.
- Le policy RLS limitano le scritture all'amministratore.
- I visitatori leggono soltanto articoli pubblicati.
- Nessuna chiave segreta va salvata nella repository o esposta con prefisso `NEXT_PUBLIC_`.

## Media
Il bucket `blog-media` è configurato per immagini e video comuni, con limite iniziale di 50 MB. È pubblico in lettura; caricamento e modifica sono riservati all'amministratore. Per video molto grandi è preferibile incorporare YouTube o Vimeo.

## Evoluzioni
1. Editor visuale con formattazione semplice e autosalvataggio.
2. Caricamento immagini da smartphone e computer con anteprima, didascalie e testo alternativo.
3. Video incorporati e caricamento di brevi clip.
4. Bozze, anteprima, modifica, cestino e pubblicazione programmata.
5. Tutorial contestuali in linguaggio semplice.
6. Design grafico e accessibilità mobile.
