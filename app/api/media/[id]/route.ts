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

  // Nel pannello l'utente amministratore può firmare il file con la propria sessione.
  // Per i lettori viene usata una chiave server-only, dopo aver verificato il collegamento
  // a un articolo pubblicato tramite le policy del database.
  const storageClient = isAdmin ? supabase : createPrivilegedSupabaseClient();
  if (!storageClient) {
    return new NextResponse("Il servizio media pubblico non è ancora configurato.", { status: 503 });
  }

  let filePath: string;
  if (isAdmin) {
    const { data: asset, error: assetError } = await supabase.from("media_assets")
      .select("file_path").eq("id", id).single();
    if (assetError || !asset) return new NextResponse("File non trovato", { status: 404 });
    filePath = asset.file_path;
  } else {
    const privileged = createPrivilegedSupabaseClient();
    if (!privileged) return new NextResponse("Il servizio media pubblico non è ancora configurato.", { status: 503 });
    const { data: asset, error: assetError } = await privileged.from("media_assets")
      .select("file_path").eq("id", id).single();
    if (assetError || !asset) return new NextResponse("File non trovato", { status: 404 });
    filePath = asset.file_path;
  }

  const { data: signed, error: signedError } = await storageClient.storage
    .from(BUCKET).createSignedUrl(filePath, 300);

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
