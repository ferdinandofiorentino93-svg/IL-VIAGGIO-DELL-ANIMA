"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/require-admin";
import { articleContentToText, collectMediaIds, parseArticleContent } from "@/lib/content/article-json";
import { syncArticleMedia } from "@/lib/content/sync-media";

function validVideoUrl(value: string) {
  if (!value) return true;
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    return url.protocol === "https:" && (
      host === "youtube.com" || host.endsWith(".youtube.com") ||
      host === "youtu.be" || host === "vimeo.com" ||
      host.endsWith(".vimeo.com")
    );
  } catch {
    return false;
  }
}

function refreshArticleViews(slug?: string) {
  revalidatePath("/");
  revalidatePath("/articoli");
  revalidatePath("/admin");
  revalidatePath("/admin/articoli");
  revalidatePath("/admin/articoli/cestino");
  if (slug) revalidatePath(`/articoli/${slug}`);
}

export async function saveArticleContent(id: string, rawContent: string): Promise<{ ok: boolean; error?: string }> {
  if (rawContent.length > 800000) return { ok: false, error: "Il testo è troppo lungo per essere salvato." };
  const content = parseArticleContent(rawContent);
  if (!content) return { ok: false, error: "Il contenuto non è valido. Riprova a salvare." };

  const { supabase } = await requireAdmin();
  const { data: article, error: articleError } = await supabase
    .from("articles").select("slug, status").eq("id", id).single();

  if (articleError || !article || article.status === "trash") {
    return { ok: false, error: "Questo articolo non è più disponibile." };
  }

  const mediaResult = await syncArticleMedia(supabase, id, content);
  if (!mediaResult.ok) return { ok: false, error: mediaResult.error };

  const { error } = await supabase.from("articles").update({
    body_json: content,
    body_markdown: articleContentToText(content),
    updated_at: new Date().toISOString(),
  }).eq("id", id);

  if (error) return { ok: false, error: "Non è stato possibile salvare il testo. Controlla la connessione." };

  refreshArticleViews(article.slug);
  return { ok: true };
}

export async function updateArticle(id: string, formData: FormData) {
  const { supabase } = await requireAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const rawContent = String(formData.get("content_json") ?? "");
  const categoryId = String(formData.get("category_id") ?? "").trim();
  const videoUrl = String(formData.get("video_url") ?? "").trim();

  const content = parseArticleContent(rawContent);
  if (!title || !content || (!articleContentToText(content).trim() && !collectMediaIds(content).length && !content.content?.some((node) => node.type === "videoEmbed"))) {
    redirect(`/admin/articoli/${id}?errore=campi`);
  }
  if (!validVideoUrl(videoUrl)) redirect(`/admin/articoli/${id}?errore=video`);

  const { data: current, error: currentError } = await supabase
    .from("articles").select("slug, status").eq("id", id).single();

  if (currentError || !current || current.status === "trash") redirect("/admin/articoli?errore=articolo");

  const mediaResult = await syncArticleMedia(supabase, id, content);
  if (!mediaResult.ok) redirect(`/admin/articoli/${id}?errore=media`);

  const { error } = await supabase.from("articles").update({
    title,
    excerpt: excerpt || null,
    body_json: content,
    body_markdown: articleContentToText(content),
    category_id: categoryId || null,
    video_url: videoUrl || null,
    updated_at: new Date().toISOString(),
  }).eq("id", id);

  if (error) redirect(`/admin/articoli/${id}?errore=salvataggio`);

  refreshArticleViews(current.slug);
  redirect(`/admin/articoli/${id}?messaggio=salvato`);
}

export async function publishArticle(id: string) {
  const { supabase } = await requireAdmin();
  const { data: article, error: readError } = await supabase
    .from("articles").select("slug, status, published_at, title, body_json, body_markdown").eq("id", id).single();

  if (readError || !article || article.status === "trash") redirect("/admin/articoli?errore=articolo");
  const content = parseArticleContent(article.body_json);
  if (!article.title.trim() || (!article.body_markdown?.trim() && !content?.content?.length)) {
    redirect(`/admin/articoli/${id}?errore=campi`);
  }

  const { error } = await supabase.from("articles").update({
    status: "published",
    published_at: article.published_at ?? new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }).eq("id", id);

  if (error) redirect(`/admin/articoli/${id}?errore=pubblicazione`);
  refreshArticleViews(article.slug);
  redirect(`/admin/articoli/${id}?messaggio=pubblicato`);
}

export async function unpublishArticle(id: string) {
  const { supabase } = await requireAdmin();
  const { data: article, error: readError } = await supabase
    .from("articles").select("slug, status").eq("id", id).single();

  if (readError || !article || article.status !== "published") redirect("/admin/articoli");
  const { error } = await supabase.from("articles").update({
    status: "draft",
    updated_at: new Date().toISOString(),
  }).eq("id", id);

  if (error) redirect(`/admin/articoli/${id}?errore=salvataggio`);
  refreshArticleViews(article.slug);
  redirect(`/admin/articoli/${id}?messaggio=bozza`);
}

export async function moveArticleToTrash(id: string) {
  const { supabase } = await requireAdmin();
  const { data: article, error: readError } = await supabase
    .from("articles").select("slug, status").eq("id", id).single();

  if (readError || !article || article.status === "trash") redirect("/admin/articoli");
  const { error } = await supabase.from("articles").update({
    status: "trash",
    updated_at: new Date().toISOString(),
  }).eq("id", id);

  if (error) redirect(`/admin/articoli/${id}?errore=cestino`);
  refreshArticleViews(article.slug);
  redirect("/admin/articoli?messaggio=cestino");
}

export async function restoreArticle(id: string) {
  const { supabase } = await requireAdmin();
  const { data: article, error: readError } = await supabase
    .from("articles").select("slug, status").eq("id", id).single();

  if (readError || !article || article.status !== "trash") redirect("/admin/articoli/cestino");
  const { error } = await supabase.from("articles").update({
    status: "draft",
    updated_at: new Date().toISOString(),
  }).eq("id", id);

  if (error) redirect("/admin/articoli/cestino?errore=recupero");
  refreshArticleViews(article.slug);
  redirect("/admin/articoli?messaggio=recuperato");
}
