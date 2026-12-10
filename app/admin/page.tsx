import Link from "next/link";
import { requireAdmin } from "@/lib/auth/require-admin";

export default async function AdminDashboardPage() {
  const { supabase } = await requireAdmin();

  const [drafts, published, recent] = await Promise.all([
    supabase.from("articles").select("id", { count: "exact", head: true }).eq("status", "draft"),
    supabase.from("articles").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("articles").select("id, title, status, updated_at")
      .neq("status", "trash").order("updated_at", { ascending: false }).limit(5),
  ]);

  return (
    <main>
      <h1>Benvenuta nel pannello</h1>
      <p>Da qui puoi scrivere, rivedere e pubblicare gli articoli del blog.</p>
      <p><Link href="/admin/articoli/nuovo">Scrivi un nuovo articolo</Link></p>
      <h2>Situazione degli articoli</h2>
      <ul>
        <li>Bozze: {drafts.count ?? "—"}</li>
        <li>Pubblicati: {published.count ?? "—"}</li>
      </ul>
      <h2>Modificati di recente</h2>
      {recent.error ? <p>Non è stato possibile caricare gli ultimi articoli.</p> :
        recent.data?.length ? <ul>{recent.data.map((article) => (
          <li key={article.id}>
            <Link href={`/admin/articoli/${article.id}`}>{article.title}</Link>
            {" — "}{article.status === "published" ? "Pubblicato" : "Bozza"}
          </li>
        ))}</ul> : <p>Qui compariranno gli articoli che scriverai.</p>}
      <nav aria-label="Strumenti">
        <p><Link href="/admin/articoli">Gestisci tutti gli articoli</Link></p>
        <p><Link href="/admin/media">Apri la libreria multimediale</Link></p>
        <p><Link href="/admin/articoli/cestino">Apri il cestino e recupera un articolo</Link></p>
        <p><Link href="/admin/guida">Apri guide e tutorial</Link></p>
      </nav>
    </main>
  );
}
