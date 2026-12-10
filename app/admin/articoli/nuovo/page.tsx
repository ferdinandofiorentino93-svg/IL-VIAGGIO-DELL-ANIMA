import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth/require-admin";
import { legacyTextToContent } from "@/lib/content/article-json";
import type { MediaAsset } from "@/lib/media/types";
import { ArticleEditor } from "@/components/editor/article-editor";
import { createArticle } from "./actions";

type Props = { searchParams: Promise<{ errore?: string }> };
const errors: Record<string, string> = {
  campi: "Inserisci un titolo e scrivi almeno un paragrafo, una fotografia o un video.",
  titolo: "Scegli un titolo valido.",
  video: "Il link deve essere un indirizzo HTTPS valido di YouTube o Vimeo.",
  salvataggio: "Non è stato possibile salvare l'articolo. Controlla il database.",
  media: "Non è stato possibile collegare uno dei file scelti. Riprova.",
};

export default async function NewArticlePage({ searchParams }: Props) {
  await requireAdmin();
  const supabase = await createClient();
  const [{ data: categories }, { data: assets }, { errore }] = await Promise.all([
    supabase.from("categories").select("id, name").order("sort_order"),
    supabase.from("media_assets").select("id, file_name, mime_type, media_type, file_size, alt_text, caption, created_at")
      .order("created_at", { ascending: false }).limit(100),
    searchParams,
  ]);

  const initialAssets = (assets ?? []) as MediaAsset[];

  return (
    <main>
      <p><Link href="/admin/articoli">Torna agli articoli</Link></p>
      <h1>Nuovo articolo</h1>
      <p>Scrivi il tuo testo, aggiungi fotografie o video e salva come bozza. Potrai continuare a lavorarci in seguito.</p>
      <p><Link href="/admin/guida#primo-articolo">Come scrivo il mio primo articolo?</Link></p>
      <form action={createArticle}>
        <p><label htmlFor="title">Titolo *</label><br /><input id="title" name="title" maxLength={180} required /></p>
        <p><label htmlFor="excerpt">Breve presentazione (facoltativa)</label><br /><textarea id="excerpt" name="excerpt" rows={3} maxLength={400} /></p>
        <p><label htmlFor="category_id">Categoria</label><br />
          <select id="category_id" name="category_id" defaultValue="">
            <option value="">Nessuna categoria</option>
            {categories?.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select></p>
        <h2>Testo dell'articolo</h2>
        <ArticleEditor initialContent={legacyTextToContent("")} assets={initialAssets} />
        <p><label htmlFor="video_url">Link video aggiuntivo (facoltativo)</label><br />
          <input id="video_url" name="video_url" type="url" placeholder="https://..." /></p>
        <p><label htmlFor="status">Come vuoi salvarlo?</label><br />
          <select id="status" name="status" defaultValue="draft">
            <option value="draft">Salva come bozza</option>
            <option value="published">Pubblica subito</option>
          </select></p>
        {errore ? <p role="alert">{errors[errore] ?? "Si è verificato un errore."}</p> : null}
        <button type="submit">Salva articolo</button>
      </form>
    </main>
  );
}
