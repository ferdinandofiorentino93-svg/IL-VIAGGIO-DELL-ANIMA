import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function ArticlesPage() {
  const supabase = await createClient();
  const { data: articles, error } = await supabase.from("articles")
    .select("id, title, slug, excerpt, published_at")
    .eq("status", "published").order("published_at", { ascending: false });

  return (
    <main>
      <p><Link href="/">Torna alla home</Link></p>
      <h1>Articoli</h1>
      {error ? <p>Gli articoli non sono ancora disponibili. La configurazione iniziale è in corso.</p> :
        articles?.length ? <ul>{articles.map((article) =>
          <li key={article.id}>
            <h2><Link href={`/articoli/${article.slug}`}>{article.title}</Link></h2>
            {article.excerpt ? <p>{article.excerpt}</p> : null}
            {article.published_at ? <time dateTime={article.published_at}>{new Date(article.published_at).toLocaleDateString("it-IT")}</time> : null}
          </li>
        )}</ul> : <p>Non ci sono ancora articoli pubblicati.</p>}
    </main>
  );
}
