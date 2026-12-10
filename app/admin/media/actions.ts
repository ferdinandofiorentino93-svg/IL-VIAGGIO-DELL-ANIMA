"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/require-admin";
import { isUuid } from "@/lib/content/article-json";
import type { MediaAsset } from "@/lib/media/types";

const BUCKET = "blog-media";
const MAX_FILE_SIZE = 6 * 1024 * 1024;

const acceptedTypes: Record<string, "image" | "video"> = {
  "image/jpeg": "image",
  "image/png": "image",
  "image/webp": "image",
  "video/mp4": "video",
  "video/webm": "video",
};

type RegisterInput = {
  file_path: string;
  file_name: string;
  mime_type: string;
  media_type: "image" | "video";
  file_size: number;
  alt_text?: string;
  caption?: string;
};

type RegisterResult = { ok: true; asset: MediaAsset } | { ok: false; error: string };

export async function registerMedia(input: RegisterInput): Promise<RegisterResult> {
  const { supabase } = await requireAdmin();

  const expectedType = acceptedTypes[input.mime_type];
  const safePath = /^uploads\/[0-9a-f-]{36}\.(jpg|jpeg|png|webp|mp4|webm)$/i.test(input.file_path);

  if (!safePath || !expectedType || expectedType !== input.media_type) {
    return { ok: false, error: "Il formato del file non è supportato." };
  }
  if (!Number.isInteger(input.file_size) || input.file_size <= 0 || input.file_size > MAX_FILE_SIZE) {
    return { ok: false, error: "Il file supera il limite di 6 MB." };
  }

  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = typeof claimsData?.claims?.sub === "string" ? claimsData.claims.sub : null;

  const { data, error } = await supabase.from("media_assets").insert({
    file_path: input.file_path,
    file_name: input.file_name.slice(0, 255),
    mime_type: input.mime_type,
    media_type: input.media_type,
    file_size: input.file_size,
    alt_text: (input.alt_text ?? "").slice(0, 500) || null,
    caption: (input.caption ?? "").slice(0, 300) || null,
    created_by: userId,
  }).select("id, file_name, mime_type, media_type, file_size, alt_text, caption, created_at").single();

  if (error || !data) return { ok: false, error: "Non è stato possibile registrare il file nella libreria." };

  revalidatePath("/admin/media");
  return { ok: true, asset: data as MediaAsset };
}

export async function deleteMedia(id: string): Promise<{ ok: boolean; error?: string }> {
  if (!isUuid(id)) return { ok: false, error: "File non riconosciuto." };
  const { supabase } = await requireAdmin();

  const { data: links, error: linksError } = await supabase.from("article_media")
    .select("article_id").eq("media_id", id).limit(1);

  if (linksError) return { ok: false, error: "Non è stato possibile controllare dove viene usato il file." };
  if (links?.length) return { ok: false, error: "Questa immagine o questo video è ancora usato in un articolo. Rimuovilo prima dall'articolo." };

  const { data: asset, error: assetError } = await supabase.from("media_assets")
    .select("file_path").eq("id", id).single();

  if (assetError || !asset) return { ok: false, error: "Il file non è più presente nella libreria." };

  const { error: storageError } = await supabase.storage.from(BUCKET).remove([asset.file_path]);
  if (storageError) return { ok: false, error: "Non è stato possibile rimuovere il file dall'archivio." };

  const { error: deleteError } = await supabase.from("media_assets").delete().eq("id", id);
  if (deleteError) return { ok: false, error: "Il file è stato rimosso dall'archivio, ma non dalla libreria. Contatta l'assistenza." };

  revalidatePath("/admin/media");
  return { ok: true };
}
