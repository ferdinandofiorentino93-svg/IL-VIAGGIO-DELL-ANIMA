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
          <li>Inserisci il titolo e, se vuoi, una breve presentazione.</li>
          <li>Scegli una categoria.</li>
          <li>Scrivi il contenuto nell'editor visuale.</li>
          <li>Usa i pulsanti sopra al testo per grassetto, corsivo, titoli, elenchi, citazioni e collegamenti.</li>
          <li>Premi “Salva articolo”. Dopo il salvataggio potrai continuare a modificare il testo.</li>
        </ol>
      </section>

      <section id="salvataggio">
        <h2>2. Come funziona il salvataggio automatico</h2>
        <p>Quando modifichi il testo di un articolo già creato, il sistema salva automaticamente dopo una breve pausa. Sopra l'editor compare lo stato del salvataggio.</p>
        <ul>
          <li>“Modifiche da salvare…” significa che hai appena scritto.</li>
          <li>“Salvataggio…” significa che il testo viene inviato al sito.</li>
          <li>“Tutte le modifiche salvate” significa che il server ha confermato il salvataggio.</li>
        </ul>
        <p>Per un nuovo articolo, premi prima “Salva articolo”: il salvataggio automatico si attiva quando l'articolo ha un proprio spazio nel blog.</p>
      </section>

      <section id="fotografie">
        <h2>3. Inserire una fotografia o creare una galleria</h2>
        <ol>
          <li>Nell'editor premi “Aggiungi fotografia o video”.</li>
          <li>Scegli una fotografia già presente oppure premi “Carica dal dispositivo”.</li>
          <li>Seleziona un file JPG, PNG o WebP dal telefono o computer.</li>
          <li>Per una sola immagine, premi “Inserisci nell'articolo”.</li>
          <li>Per una galleria, seleziona la casella accanto a ogni fotografia che vuoi includere e poi premi “Inserisci galleria”.</li>
          <li>Scrivi una breve descrizione della fotografia: aiuta chi non può vederla.</li>
        </ol>
        <p>Il limite iniziale è 6 MB per fotografia. Puoi riutilizzare le stesse immagini in articoli diversi.</p>
      </section>

      <section id="video">
        <h2>4. Inserire un video</h2>
        <ol>
          <li>Premi “Inserisci video YouTube o Vimeo”.</li>
          <li>Incolla il link HTTPS del video.</li>
          <li>Premi “Inserisci nel testo”.</li>
        </ol>
        <p>Puoi anche scegliere un breve video MP4 o WebM dalla libreria. Il limite è 6 MB. Per video più lunghi usa un link YouTube o Vimeo.</p>
      </section>

      <section id="libreria">
        <h2>5. Gestire la libreria multimediale</h2>
        <p>Apri <Link href="/admin/media">Libreria media</Link> dal menu amministrativo. Puoi cercare i file per nome, filtrare fotografie e video e caricarne di nuovi.</p>
        <p>Un file ancora utilizzato in un articolo non può essere cancellato dalla libreria. Prima rimuovilo dall'articolo.</p>
      </section>

      <section id="modificare-articolo">
        <h2>6. Modificare un articolo</h2>
        <ol>
          <li>Apri <Link href="/admin/articoli">Articoli</Link>.</li>
          <li>Seleziona il titolo che vuoi modificare.</li>
          <li>Cambia titolo, presentazione o categoria e continua a scrivere.</li>
          <li>Il testo viene salvato automaticamente; per gli altri dati premi “Salva le modifiche”.</li>
        </ol>
      </section>

      <section id="anteprima">
        <h2>7. Controllare l'anteprima privata</h2>
        <ol>
          <li>Apri la pagina di modifica dell'articolo.</li>
          <li>Premi “Apri anteprima privata”.</li>
          <li>Controlla titolo, testo, fotografie e video.</li>
          <li>Torna alla modifica per correggere eventuali errori.</li>
        </ol>
        <p>L'anteprima è privata: solo l'amministratrice che ha effettuato l'accesso può visualizzarla.</p>
      </section>

      <section id="pubblicare">
        <h2>8. Pubblicare o riportare in bozza</h2>
        <p>Una bozza è visibile soltanto nell'area amministrativa. Quando è pronta, premi “Pubblica articolo”. Da quel momento i lettori possono leggerla.</p>
        <p>Un articolo già pubblicato può essere tolto temporaneamente dal blog con “Riporta in bozza”. Il testo non viene cancellato.</p>
      </section>

      <section id="cestino">
        <h2>9. Spostare e recuperare un articolo</h2>
        <ol>
          <li>Apri l'articolo e premi “Sposta nel cestino”.</li>
          <li>Il contenuto sparisce dal sito pubblico ma non viene cancellato definitivamente.</li>
          <li>Apri il <Link href="/admin/articoli/cestino">Cestino</Link>.</li>
          <li>Premi “Recupera come bozza” per riportarlo tra gli articoli.</li>
        </ol>
        <p>Il recupero riporta sempre l'articolo in bozza, così puoi controllarlo prima di pubblicarlo di nuovo.</p>
      </section>

      <section id="problemi">
        <h2>10. Se qualcosa non funziona</h2>
        <ul>
          <li>Se il salvataggio non riesce, verifica la connessione internet e riprova.</li>
          <li>Se un file supera 6 MB, riduci la dimensione o usa un link video.</li>
          <li>Se un'immagine non si apre sul sito pubblico, verifica che sia collegata a un articolo pubblicato e che il servizio media sia configurato.</li>
          <li>Se non trovi un articolo, controlla il Cestino.</li>
        </ul>
      </section>

      <p><Link href="/admin">Torna al pannello</Link></p>
    </main>
  );
}
