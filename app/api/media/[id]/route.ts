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
  const { data: claimsData } = await supabase.auth.getClaims();
  const metadata = claimsData?.claims?.app_metadata as { role?: string } | undefined;
  const email = typeof claimsData?.claims?.email === "string" ? claimsData.claims.email.toLowerCase() : "";
  const allowlist = (process.env.ADMIN_EMAILS ?? "")
    .split(",").map((item) => item.trim().toLowerCase()).filter(Boolean);
  const isAdmin = metadata?.role === "admin" && (!allowlist.length || allowlist.includes(email));

  if (isAdmin) {
    const { data: asset, error: assetError } = await supabase.from("media_assets")
      .select("file_path").eq("id", id).single();
    if (assetError || !asset) return new NextResponse("File non trovato", { status: 404 });

    const { data: signed, error: signedError } = await supabase.storage
      .from(BUCKET).createSignedUrl(asset.file_path, 300);

    if (signedError || !signed?.signedUrl) {
      return new NextResponse("Non è stato possibile aprire il file", { status: 502 });
    }

    return NextResponse.redirect(signed.signedUrl, {
      status: 302,
      headers: { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
    });
  }

  // Per i visitatori controlla lo stato pubblicato usando il client server privilegiato.
  // Non basta vedere una relazione: un account con un vecchio claim admin potrebbe leggere
  // anche righe di bozze tramite RLS, ma non deve poterle rendere pubbliche.
  const privileged = createPrivilegedSupabaseClient();
  if (!privileged) {
    return new NextResponse("Il servizio media pubblico non è ancora configurato.", { status: 503 });
  }

  const { data: links, error: linksError } = await privileged.from("article_media")
    .select("article_id").eq("media_id", id);

  if (linksError || !links?.length) return new NextResponse("File non trovato", { status: 404 });

  const articleIds = links.map((link) => link.article_id);
  const { data: publicArticles, error: articlesError } = await privileged.from("articles")
    .select("id").in("id", articleIds).eq("status", "published").limit(1);

  if (articlesError || !publicArticles?.length) return new NextResponse("File non trovato", { status: 404 });

  const { data: asset, error: assetError } = await privileged.from("media_assets")
    .select("file_path").eq("id", id).single();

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
