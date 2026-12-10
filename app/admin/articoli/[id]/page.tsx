import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/require-admin";
import { updateArticle, publishArticle, unpublishArticle, moveArticleToTrash } from "../actions";
import { ConfirmTrashButton } from "../ConfirmTrashButton";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ errore?: string; messaggio?: string }>;
};

const errors: Record<string, string> = {
  campi: "Inserisci un titolo e il testo dell'articolo.",
  video: "Il link deve essere un indirizzo HTTPS valido di YouTube o Vimeo.",
  salvataggio: "Non è stato possibile salvare le modifiche. Riprova.",
  pubblicazione: "Non è stato possibile pubblicare l'articolo.",
  cestino: "Non è stato possibile spostare l'articolo nel cestino.",
  articolo: "L'articolo non è disponibile o è già nel cestino.",
};
const messages: Record<string, string> = {
  salvato: "Modifiche salvate.",
  pubblicato: "Articolo pubblicato. Ora è visibile ai lettori.",
  bozza: "Articolo riportato in bozza. Non è più visibile ai lettori.",
};

export default async function EditArticlePage({ params, searchParams }: Props) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const { errore, messaggio } = await searchParams;

  const [{ data: article, error }, { data: categories }] = await Promise.all([
    supabase.from("articles").select("id, title, slug, excerpt, body_markdown, category_id, video_url, status, published_at, updated_at")
      .eq("id", id).single(),
    supabase.from("categories").select("id, name").order("sort_order"),
  ]);

  if (error || !article || article.status === "trash") notFound();

  return (
    <main>
      <p><Link href="/admin/articoli">Torna agli articoli</Link></p>
      <h1>Modifica articolo</h1>
      <p>Stato: <strong>{article.status === "published" ? "Pubblicato" : "Bozza"}</strong></p>
      {messaggio && messages[messaggio] ? <p role="status">{messages[messaggio]}</p> : null}
      {errore && errors[errore] ? <p role="alert">{errors[errore]}</p> : null}

      <p><Link href={`/admin/articoli/${id}/anteprima`}>Apri anteprima privata</Link></p>
      <p><Link href="/admin/guida#modificare-articolo">Come si modifica un articolo?</Link></p>

      <form action={updateArticle.bind(null, article.id)}>
        <p><label htmlFor="title">Titolo *</label><br />
          <input id="title" name="title" defaultValue={article.title} maxLength={180} required /></p>
        <p><label htmlFor="excerpt">Breve presentazione</label><br />
          <textarea id="excerpt" name="excerpt" defaultValue={article.excerpt ?? ""} rows={3} maxLength={400} /></p>
        <p><label htmlFor="category_id">Categoria</label><br />
          <select id="category_id" name="category_id" defaultValue={article.category_id ?? ""}>
            <option value="">Nessuna categoria</option>
            {categories?.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select></p>
        <p><label htmlFor="body_markdown">Testo dell'articolo *</label><br />
          <textarea id="body_markdown" name="body_markdown" defaultValue={article.body_markdown} rows={20} required /></p>
        <p><Link href="/admin/guida#inserire-video">Come inserisco un video?</Link></p>
        <p><label htmlFor="video_url">Link video YouTube o Vimeo</label><br />
          <input id="video_url" name="video_url" type="url" defaultValue={article.video_url ?? ""} placeholder="https://..." /></p>
        <button type="submit">Salva le modifiche</button>
      </form>

      <hr />
      <h2>Pubblicazione</h2>
      <p>{article.status === "published"
        ? "Questo articolo è visibile a tutti."
        : "Questo articolo è una bozza privata."}</p>
      {article.status === "draft" ? (
        <form action={publishArticle.bind(null, article.id)}>
          <button type="submit">Pubblica articolo</button>
        </form>
      ) : (
        <form action={unpublishArticle.bind(null, article.id)}>
          <button type="submit">Riporta in bozza</button>
        </form>
      )}

      <hr />
      <h2>Gestione articolo</h2>
      <form action={moveArticleToTrash.bind(null, article.id)}>
        <ConfirmTrashButton />
      </form>
    </main>
  );
}
