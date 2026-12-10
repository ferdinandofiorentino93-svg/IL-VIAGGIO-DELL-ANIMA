import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/require-admin";
import { parseArticleContent } from "@/lib/content/article-json";
import { ArticleContent } from "@/components/content/article-content";

type Props = { params: Promise<{ id: string }> };

export default async function ArticlePreviewPage({ params }: Props) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const { data: article, error } = await supabase.from("articles")
    .select("id, title, excerpt, body_json, body_markdown, video_url, status, published_at, created_at")
    .eq("id", id).single();

  if (error || !article || article.status === "trash") notFound();

  return (
    <main>
      <p><Link href={`/admin/articoli/${id}`}>Torna alla modifica</Link></p>
      <p><strong>ANTEPRIMA PRIVATA — visibile solo all'amministratrice</strong></p>
      <article>
        <h1>{article.title}</h1>
        {article.excerpt ? <p>{article.excerpt}</p> : null}
        <p><small>{article.status === "published" ? "Pubblicato" : "Bozza"}</small></p>
        <ArticleContent content={parseArticleContent(article.body_json)} legacyText={article.body_markdown} />
        {article.video_url ? <p><a href={article.video_url} target="_blank" rel="noreferrer">Apri il video aggiuntivo</a></p> : null}
      </article>
    </main>
  );
}
