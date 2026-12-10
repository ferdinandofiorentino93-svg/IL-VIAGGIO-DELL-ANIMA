import type { SupabaseClient } from "@supabase/supabase-js";
import type { JSONContent } from "@tiptap/core";
import { collectMediaIds } from "./article-json";

export async function syncArticleMedia(
  supabase: SupabaseClient,
  articleId: string,
  content: JSONContent,
): Promise<{ ok: boolean; error?: string }> {
  const ids = collectMediaIds(content);

  if (ids.length) {
    const { data: assets, error: assetsError } = await supabase
      .from("media_assets").select("id").in("id", ids);
    if (assetsError || (assets?.length ?? 0) !== ids.length) {
      return { ok: false, error: "Uno dei file inseriti non è più disponibile nella libreria." };
    }
  }

  const { error: clearError } = await supabase.from("article_media").delete().eq("article_id", articleId);
  if (clearError) return { ok: false, error: "Non è stato possibile aggiornare i collegamenti multimediali." };

  if (ids.length) {
    const rows = ids.map((mediaId, index) => ({
      article_id: articleId,
      media_id: mediaId,
      position: index,
    }));
    const { error: insertError } = await supabase.from("article_media").insert(rows);
    if (insertError) return { ok: false, error: "Non è stato possibile collegare i file all'articolo." };
  }

  return { ok: true };
}
