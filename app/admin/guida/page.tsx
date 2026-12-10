import Link from "next/link";
import { requireAdmin } from "@/lib/auth/require-admin";

export default async function AdminGuidePage() {
  await requireAdmin();
  return (
    <main>
      <h1>Guide e tutorial</h1>
      <p>Qui trovi istruzioni semplici per le operazioni più comuni. Puoi tornare a questa pagina ogni volta che hai un dubbio.</p>

      <section id="primo-articolo">
        <h2>1. Scrivere il primo articolo</h2>
        <ol>
          <li>Apri <Link href="/admin/articoli/nuovo">Scrivi un nuovo articolo</Link>.</li>
          <li>Inserisci il titolo: deve spiegare in poche parole di cosa parla il testo.</li>
          <li>Scrivi una breve presentazione, se lo desideri.</li>
          <li>Scegli la categoria più adatta.</li>
          <li>Scrivi il contenuto nel campo principale. Puoi iniziare anche con un testo semplice.</li>
          <li>Premi “Salva articolo”. Si aprirà la pagina in cui potrai rivederlo e modificarlo.</li>
        </ol>
      </section>

      <section id="modificare-articolo">
        <h2>2. Modificare un articolo</h2>
        <ol>
          <li>Apri <Link href="/admin/articoli">Articoli</Link>.</li>
          <li>Seleziona il titolo che vuoi modificare.</li>
          <li>Cambia il testo o gli altri campi.</li>
          <li>Premi “Salva le modifiche”.</li>
        </ol>
        <p>Le modifiche non cambiano automaticamente lo stato dell'articolo: una bozza rimane bozza e un articolo pubblicato resta pubblicato.</p>
      </section>

      <section id="anteprima">
        <h2>3. Controllare l'anteprima</h2>
        <ol>
          <li>Apri la pagina di modifica dell'articolo.</li>
          <li>Premi “Apri anteprima privata”.</li>
          <li>Controlla titolo e testo come appariranno nel blog.</li>
          <li>Torna alla modifica per correggere eventuali errori.</li>
        </ol>
        <p>L'anteprima è privata: solo l'amministratrice che ha effettuato l'accesso può visualizzarla.</p>
      </section>

      <section id="pubblicare">
        <h2>4. Pubblicare o riportare in bozza</h2>
        <p>Una bozza è visibile soltanto nell'area amministrativa. Quando è pronta, premi “Pubblica articolo”. Da quel momento i lettori possono leggerla.</p>
        <p>Un articolo già pubblicato può essere tolto temporaneamente dal blog con “Riporta in bozza”. Il testo non viene cancellato.</p>
      </section>

      <section id="cestino">
        <h2>5. Spostare e recuperare un articolo</h2>
        <ol>
          <li>Apri l'articolo e premi “Sposta nel cestino”.</li>
          <li>Il contenuto sparisce dal sito pubblico ma non viene cancellato definitivamente.</li>
          <li>Apri il <Link href="/admin/articoli/cestino">Cestino</Link>.</li>
          <li>Premi “Recupera come bozza” per riportarlo tra gli articoli.</li>
        </ol>
        <p>Il recupero riporta sempre l'articolo in bozza, così puoi controllarlo prima di pubblicarlo di nuovo.</p>
      </section>

      <section id="inserire-video">
        <h2>6. Aggiungere un video</h2>
        <ol>
          <li>Apri la modifica dell'articolo.</li>
          <li>Copia il link di un video su YouTube o Vimeo.</li>
          <li>Incollalo nel campo “Link video”.</li>
          <li>Salva le modifiche.</li>
        </ol>
        <p>In questa versione viene salvato il collegamento al video. L'incorporamento direttamente dentro il testo sarà completato nella fase dedicata ai contenuti multimediali.</p>
      </section>

      <section id="categorie">
        <h2>7. Scegliere una categoria</h2>
        <p>La categoria aiuta i lettori a trovare gli articoli dello stesso argomento. Puoi selezionarla mentre scrivi o modificarla in seguito dalla pagina dell'articolo.</p>
      </section>

      <section id="problemi">
        <h2>8. Se qualcosa non funziona</h2>
        <ul>
          <li>Se non riesci a pubblicare, controlla che il titolo e il testo non siano vuoti.</li>
          <li>Se il video non viene accettato, verifica che il link inizi con HTTPS e appartenga a YouTube o Vimeo.</li>
          <li>Se la pagina segnala un problema di salvataggio, riprova e verifica la connessione internet.</li>
          <li>Se non trovi un articolo, controlla il Cestino.</li>
        </ul>
      </section>

      <p><Link href="/admin">Torna al pannello</Link></p>
    </main>
  );
}
