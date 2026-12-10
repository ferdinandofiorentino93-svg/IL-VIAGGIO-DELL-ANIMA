import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/require-admin";

type Props = { params: Promise<{ id: string }> };

export default async function ArticlePreviewPage({ params }: Props) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const { data: article, error } = await supabase.from("articles")
    .select("id, title, excerpt, body_markdown, video_url, status, published_at, created_at")
    .eq("id", id).single();

  if (error || !article || article.status === "trash") notFound();

  const paragraphs = String(article.body_markdown ?? "").split("\n");

  return (
    <main>
      <p><Link href={`/admin/articoli/${id}`}>Torna alla modifica</Link></p>
      <p><strong>ANTEPRIMA PRIVATA — visibile solo all'amministratrice</strong></p>
      <article>
        <h1>{article.title}</h1>
        {article.excerpt ? <p>{article.excerpt}</p> : null}
        <p><small>{article.status === "published" ? "Pubblicato" : "Bozza"}</small></p>
        <div>
          {paragraphs.map((paragraph: string, index: number) =>
            paragraph.trim() ? <p key={index}>{paragraph}</p> : null
          )}
        </div>
        {article.video_url ? <p><a href={article.video_url} target="_blank" rel="noreferrer">Apri il video collegato</a></p> : null}
      </article>
    </main>
  );
}
