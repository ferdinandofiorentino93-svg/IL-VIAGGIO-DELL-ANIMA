import Link from "next/link";
import { requireAdmin } from "@/lib/auth/require-admin";

export default async function AdminGuidePage() {
  await requireAdmin();
  return (
    <main>
      <h1>Guida all'uso</h1>
      <p>Questa guida accompagna le prime operazioni. I tutorial contestuali verranno ampliati insieme all'editor definitivo.</p>
      <ol>
        <li>Apri la sezione Articoli.</li>
        <li>Scegli Nuovo articolo.</li>
        <li>Inserisci un titolo e il testo.</li>
        <li>Seleziona una categoria, se pertinente.</li>
        <li>Scegli Bozza per conservare il testo senza renderlo pubblico, oppure Pubblica subito.</li>
      </ol>
      <p>La libreria media guidata sarà aggiunta in una fase successiva.</p>
      <p><Link href="/admin">Torna al pannello</Link></p>
    </main>
  );
}
