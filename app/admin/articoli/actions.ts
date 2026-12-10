"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/require-admin";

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

export async function updateArticle(id: string, formData: FormData) {
  const { supabase } = await requireAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const body = String(formData.get("body_markdown") ?? "").trim();
  const categoryId = String(formData.get("category_id") ?? "").trim();
  const videoUrl = String(formData.get("video_url") ?? "").trim();

  if (!title || !body) redirect(`/admin/articoli/${id}?errore=campi`);
  if (!validVideoUrl(videoUrl)) redirect(`/admin/articoli/${id}?errore=video`);

  const { data: current, error: currentError } = await supabase
    .from("articles").select("slug, status").eq("id", id).single();

  if (currentError || current.status === "trash") {
    redirect("/admin/articoli?errore=articolo");
  }

  const { error } = await supabase.from("articles").update({
    title,
    excerpt: excerpt || null,
    body_markdown: body,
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
    .from("articles").select("slug, status, published_at").eq("id", id).single();

  if (readError || article.status === "trash") redirect("/admin/articoli?errore=articolo");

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

  if (readError || article.status !== "published") redirect("/admin/articoli");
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

  if (readError || article.status === "trash") redirect("/admin/articoli");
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

  if (readError || article.status !== "trash") redirect("/admin/articoli/cestino");
  const { error } = await supabase.from("articles").update({
    status: "draft",
    updated_at: new Date().toISOString(),
  }).eq("id", id);

  if (error) redirect("/admin/articoli/cestino?errore=recupero");
  refreshArticleViews(article.slug);
  redirect("/admin/articoli?messaggio=recuperato");
}
