"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/require-admin";
import { articleContentToText, collectMediaIds, parseArticleContent } from "@/lib/content/article-json";
import { syncArticleMedia } from "@/lib/content/sync-media";

function makeSlug(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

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

export async function createArticle(formData: FormData) {
  const { supabase } = await requireAdmin();
  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const rawContent = String(formData.get("content_json") ?? "");
  const categoryId = String(formData.get("category_id") ?? "").trim();
  const videoUrl = String(formData.get("video_url") ?? "").trim();
  const status = String(formData.get("status") ?? "") === "published" ? "published" : "draft";

  const content = parseArticleContent(rawContent);
  const hasContent = Boolean(content && (
    articleContentToText(content).trim() ||
    collectMediaIds(content).length ||
    content.content?.some((node) => node.type === "videoEmbed")
  ));

  if (!title || !hasContent || !content) redirect("/admin/articoli/nuovo?errore=campi");
  if (!validVideoUrl(videoUrl)) redirect("/admin/articoli/nuovo?errore=video");
  const slug = makeSlug(title);
  if (!slug) redirect("/admin/articoli/nuovo?errore=titolo");

  const { data: article, error } = await supabase.from("articles").insert({
    title, slug, excerpt: excerpt || null,
    body_json: content,
    body_markdown: articleContentToText(content),
    category_id: categoryId || null,
    video_url: videoUrl || null,
    status,
    published_at: status === "published" ? new Date().toISOString() : null,
    updated_at: new Date().toISOString(),
  }).select("id").single();

  if (error || !article) redirect("/admin/articoli/nuovo?errore=salvataggio");

  const mediaResult = await syncArticleMedia(supabase, article.id, content);
  if (!mediaResult.ok) redirect("/admin/articoli/nuovo?errore=media");

  revalidatePath("/articoli");
  revalidatePath("/");
  redirect(`/admin/articoli/${article.id}?messaggio=${status === "published" ? "pubblicato" : "salvato"}`);
}
