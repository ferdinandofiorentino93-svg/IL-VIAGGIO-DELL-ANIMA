import Link from "next/link";
import { requireAdmin } from "@/lib/auth/require-admin";
import { MediaLibrary } from "@/components/media/media-library";
import type { MediaAsset } from "@/lib/media/types";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const { supabase } = await requireAdmin();
  const { data: assets, error } = await supabase.from("media_assets")
    .select("id, file_name, mime_type, media_type, file_size, alt_text, caption, created_at")
    .order("created_at", { ascending: false });

  return (
    <main>
      <p><Link href="/admin">Torna al pannello</Link></p>
      <h1>Libreria multimediale</h1>
      <p>Qui trovi le fotografie e i video che hai caricato. Puoi riutilizzarli in più articoli.</p>
      {error ? (
        <p role="alert">La libreria non è disponibile. Verifica di aver eseguito lo script SQL aggiornato in Supabase.</p>
      ) : (
        <MediaLibrary initialAssets={(assets ?? []) as MediaAsset[]} mode="manage" />
      )}
    </main>
  );
}
