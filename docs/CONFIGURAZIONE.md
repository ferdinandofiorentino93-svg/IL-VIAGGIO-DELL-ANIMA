# Configurazione e pubblicazione

## 1. Creare il progetto Supabase
1. Apri https://supabase.com/dashboard.
2. Crea un progetto dedicato a “Il sentiero dell'anima” in una regione europea.
3. Apri SQL Editor.
4. Copia il contenuto aggiornato di `supabase/setup.sql` e avvialo.
5. Lo script aggiunge il campo JSON per l'editor e rende privato il bucket `blog-media`. Puoi rieseguirlo: le modifiche sono progettate per essere idempotenti.

## 2. Creare l'account amministratrice
1. Apri Authentication > Users.
2. Crea manualmente l'utente con l'email della persona che gestirà il blog.
3. Assegna in modo sicuro il claim `app_metadata.role = admin`.
4. Imposta una password robusta.

Non abilitare registrazioni pubbliche. Il ruolo non va inserito in `user_metadata`.

## 3. Configurare l'app in locale
1. Copia `.env.example` in `.env.local`.
2. Inserisci URL e publishable key Supabase.
3. Inserisci la secret key Supabase in `SUPABASE_SECRET_KEY`. Serve al server per generare URL firmati temporanei quando un lettore apre un'immagine o un video pubblicato.
4. Inserisci in `ADMIN_EMAILS` l'email amministratrice.
5. Esegui `npm install`.
6. Esegui `npm run dev`.

La secret key è riservata al server: non deve mai essere chiamata `NEXT_PUBLIC_SUPABASE_SECRET_KEY`, inserita nel codice browser o salvata su GitHub.

## 4. Pubblicare con Vercel
1. Importa la repository GitHub in Vercel.
2. Aggiungi le variabili d'ambiente sopra indicate anche nelle impostazioni Vercel.
3. Avvia il deploy.
4. Verifica prima l'accesso admin, poi caricamento media e lettura pubblica degli articoli.

## 5. Limiti iniziali dei media
- Immagini: JPG, PNG e WebP, massimo 6 MB ciascuna.
- Video caricati dal dispositivo: MP4 o WebM, massimo 6 MB.
- Per video più lunghi, usa l'inserimento tramite collegamento YouTube o Vimeo.

I file sono archiviati in un bucket privato. Il server crea un collegamento firmato di breve durata soltanto dopo aver verificato che il visitatore stia aprendo un media collegato a un articolo pubblicato.

## Sicurezza
Non inserire mai password, secret key, service role key o `.env.local` nella repository. La chiave pubblicabile può essere usata nel browser perché i permessi sono applicati anche da Row Level Security. La chiave segreta deve rimanere esclusivamente lato server.
