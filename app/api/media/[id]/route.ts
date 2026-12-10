import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createPrivilegedSupabaseClient } from "@/lib/supabase/admin";
import { isUuid } from "@/lib/content/article-json";

type Props = { params: Promise<{ id: string }> };
const BUCKET = "blog-media";

export async function GET(_request: Request, { params }: Props) {
  const { id } = await params;
  if (!isUuid(id)) return new NextResponse("File non trovato", { status: 404 });

  const supabase = await createClient();
  const [{ data: claimsData }, { data: publishedLinks, error: linksError }] = await Promise.all([
    supabase.auth.getClaims(),
    supabase.from("article_media").select("article_id").eq("media_id", id).limit(1),
  ]);

  if (linksError) return new NextResponse("Non è stato possibile verificare l'accesso", { status: 500 });

  const metadata = claimsData?.claims?.app_metadata as { role?: string } | undefined;
  const isAdmin = metadata?.role === "admin";
  const isPublished = Boolean(publishedLinks?.length);

  if (!isAdmin && !isPublished) return new NextResponse("File non trovato", { status: 404 });

  // I visitatori ricevono solo un URL temporaneo se il file è collegato a un articolo pubblicato.
  // La chiave privilegiata è letta esclusivamente lato server e non viene mai inviata al browser.
  const privileged = createPrivilegedSupabaseClient();
  if (!privileged) {
    return new NextResponse("Configurazione media incompleta: manca SUPABASE_SECRET_KEY.", { status: 503 });
  }

  const { data: asset, error: assetError } = await privileged.from("media_assets")
    .select("file_path, mime_type").eq("id", id).single();

  if (assetError || !asset) return new NextResponse("File non trovato", { status: 404 });

  const { data: signed, error: signedError } = await privileged.storage
    .from(BUCKET).createSignedUrl(asset.file_path, 300);

  if (signedError || !signed?.signedUrl) {
    return new NextResponse("Non è stato possibile aprire il file", { status: 502 });
  }

  return NextResponse.redirect(signed.signedUrl, {
    status: 302,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
