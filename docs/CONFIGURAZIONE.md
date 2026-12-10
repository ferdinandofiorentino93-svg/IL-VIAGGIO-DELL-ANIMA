# Configurazione e pubblicazione

## 1. Creare il progetto Supabase
1. Apri https://supabase.com/dashboard.
2. Crea un progetto dedicato a “Il sentiero dell'anima” in una regione europea.
3. Apri SQL Editor.
4. Copia il contenuto di `supabase/setup.sql` e avvialo.

## 2. Creare l'account amministratrice
1. Apri Authentication > Users.
2. Crea manualmente l'utente con l'email della persona che gestirà il blog.
3. Assegna in modo sicuro il claim `app_metadata.role = admin`.
4. Imposta una password robusta.

Non abilitare registrazioni pubbliche. Il ruolo non va inserito in `user_metadata`.

## 3. Configurare l'app in locale
1. Copia `.env.example` in `.env.local`.
2. Inserisci URL e publishable key Supabase.
3. Inserisci in `ADMIN_EMAILS` l'email amministratrice.
4. Esegui `npm install`.
5. Esegui `npm run dev`.

## 4. Pubblicare con Vercel
1. Importa la repository GitHub in Vercel.
2. Aggiungi le variabili d'ambiente.
3. Avvia il deploy.
4. Verifica prima l'accesso admin e poi la lettura degli articoli pubblicati.

## Sicurezza
Non inserire mai `service_role`, secret key, password o `.env.local` nella repository. L'app usa la publishable key e si affida a Auth e RLS per i permessi.
