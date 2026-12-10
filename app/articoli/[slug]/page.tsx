import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ slug: string }> };
export const dynamic = "force-dynamic";

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: article, error } = await supabase.from("articles")
    .select("title, excerpt, body_markdown, published_at, video_url")
    .eq("slug", slug).eq("status", "published").maybeSingle();

  if (error || !article) notFound();

  const paragraphs = String(article.body_markdown ?? "").split("\n");

  return (
    <main>
      <p><Link href="/articoli">Tutti gli articoli</Link></p>
      <article>
        <h1>{article.title}</h1>
        {article.published_at ? <time dateTime={article.published_at}>{new Date(article.published_at).toLocaleDateString("it-IT")}</time> : null}
        {article.excerpt ? <p>{article.excerpt}</p> : null}
        <div>{paragraphs.map((line: string, index: number) =>
          line.trim() ? <p key={index}>{line}</p> : null
        )}</div>
        {article.video_url ? <p><a href={article.video_url} target="_blank" rel="noreferrer">Apri il video collegato</a></p> : null}
      </article>
    </main>
  );
}
