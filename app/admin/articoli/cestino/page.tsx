import Link from "next/link";
import { requireAdmin } from "@/lib/auth/require-admin";
import { restoreArticle } from "../actions";

type Props = { searchParams: Promise<{ errore?: string }> };

export default async function TrashArticlesPage({ searchParams }: Props) {
  const { supabase } = await requireAdmin();
  const { errore } = await searchParams;
  const { data: articles, error } = await supabase.from("articles")
    .select("id, title, updated_at").eq("status", "trash").order("updated_at", { ascending: false });

  return (
    <main>
      <p><Link href="/admin/articoli">Torna agli articoli</Link></p>
      <h1>Cestino</h1>
      <p>Gli articoli nel cestino non sono visibili ai lettori. Puoi recuperarli come bozze.</p>
      {errore ? <p role="alert">Non è stato possibile recuperare l'articolo. Riprova.</p> : null}
      {error ? <p>Non è stato possibile caricare il cestino. Controlla la configurazione del database.</p> :
        articles?.length ? <ul>{articles.map((article) => (
          <li key={article.id}>
            <strong>{article.title}</strong>
            <form action={restoreArticle.bind(null, article.id)}>
              <button type="submit">Recupera come bozza</button>
            </form>
          </li>
        ))}</ul> : <p>Il cestino è vuoto.</p>}
    </main>
  );
}
