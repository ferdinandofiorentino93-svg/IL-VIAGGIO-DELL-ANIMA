import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ slug: string }> };
export const dynamic = "force-dynamic";

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: category } = await supabase.from("categories")
    .select("id, name, description").eq("slug", slug).maybeSingle();

  if (!category) notFound();

  const { data: articles } = await supabase.from("articles")
    .select("id, title, slug, excerpt, published_at")
    .eq("category_id", category.id).eq("status", "published")
    .order("published_at", { ascending: false });

  return (
    <main>
      <p><Link href="/">Torna alla home</Link></p>
      <h1>{category.name}</h1>
      {category.description ? <p>{category.description}</p> : null}
      {articles?.length ? <ul>{articles.map((article) =>
        <li key={article.id}>
          <h2><Link href={`/articoli/${article.slug}`}>{article.title}</Link></h2>
          {article.excerpt ? <p>{article.excerpt}</p> : null}
        </li>
      )}</ul> : <p>Non ci sono ancora articoli in questa categoria.</p>}
    </main>
  );
}
