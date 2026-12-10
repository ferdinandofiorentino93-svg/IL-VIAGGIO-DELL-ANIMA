import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <main>
      <h1>Benvenuta nel pannello</h1>
      <p>Da qui potrai gestire i contenuti del blog.</p>
      <ul>
        <li><Link href="/admin/articoli/nuovo">Scrivi un nuovo articolo</Link></li>
        <li><Link href="/admin/articoli">Visualizza gli articoli</Link></li>
        <li><Link href="/admin/guida">Apri la guida e i tutorial</Link></li>
      </ul>
      <p>Editor visuale e caricamento guidato dei media saranno aggiunti nelle prossime fasi.</p>
    </main>
  );
}
