"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth/require-admin";

function makeSlug(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export async function createArticle(formData: FormData) {
  await requireAdmin();
  const supabase = await createClient();
  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const body = String(formData.get("body_markdown") ?? "").trim();
  const categoryId = String(formData.get("category_id") ?? "").trim();
  const videoUrl = String(formData.get("video_url") ?? "").trim();
  const status = String(formData.get("status") ?? "") === "published" ? "published" : "draft";

  if (!title || !body) redirect("/admin/articoli/nuovo?errore=campi");
  const slug = makeSlug(title);
  if (!slug) redirect("/admin/articoli/nuovo?errore=titolo");

  const { error } = await supabase.from("articles").insert({
    title, slug, excerpt: excerpt || null, body_markdown: body,
    category_id: categoryId || null, video_url: videoUrl || null,
    status, published_at: status === "published" ? new Date().toISOString() : null,
  });
  if (error) redirect("/admin/articoli/nuovo?errore=salvataggio");
  redirect("/admin/articoli");
}
