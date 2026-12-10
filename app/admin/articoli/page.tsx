import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth/require-admin";

export default async function AdminArticlesPage() {
  await requireAdmin();
  const supabase = await createClient();
  const { data: articles, error } = await supabase.from("articles")
    .select("id, title, slug, status, created_at").order("created_at", { ascending: false });

  return (
    <main>
      <h1>Articoli</h1>
      <p><Link href="/admin/articoli/nuovo">Crea un nuovo articolo</Link></p>
      {error ? <p>Il database non è ancora configurato. Segui la guida di installazione.</p> :
        articles?.length ? <ul>{articles.map((article) =>
          <li key={article.id}><strong>{article.title}</strong> — {article.status === "published" ? "pubblicato" : "bozza"}</li>
        )}</ul> : <p>Non hai ancora creato articoli.</p>}
    </main>
  );
}
