import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth/require-admin";
import { createArticle } from "./actions";

type Props = { searchParams: Promise<{ errore?: string }> };
const errors: Record<string, string> = {
  campi: "Il titolo e il testo dell'articolo sono obbligatori.",
  titolo: "Scegli un titolo valido.",
  video: "Il link deve essere un indirizzo HTTPS valido di YouTube o Vimeo.",
  salvataggio: "Non è stato possibile salvare l'articolo. Controlla il database.",
};

export default async function NewArticlePage({ searchParams }: Props) {
  await requireAdmin();
  const supabase = await createClient();
  const { data: categories } = await supabase.from("categories").select("id, name").order("sort_order");
  const { errore } = await searchParams;

  return (
    <main>
      <p><Link href="/admin/articoli">Torna agli articoli</Link></p>
      <h1>Nuovo articolo</h1>
      <p>Scrivi il tuo testo. Potrai rivederlo, modificarlo e pubblicarlo anche in un secondo momento.</p>
      <p><Link href="/admin/guida#primo-articolo">Come scrivo il mio primo articolo?</Link></p>
      <form action={createArticle}>
        <p><label htmlFor="title">Titolo *</label><br /><input id="title" name="title" maxLength={180} required /></p>
        <p><label htmlFor="excerpt">Breve presentazione</label><br /><textarea id="excerpt" name="excerpt" rows={3} maxLength={400} /></p>
        <p><label htmlFor="category_id">Categoria</label><br />
          <select id="category_id" name="category_id" defaultValue="">
            <option value="">Nessuna categoria</option>
            {categories?.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select></p>
        <p><label htmlFor="body_markdown">Testo dell'articolo *</label><br /><textarea id="body_markdown" name="body_markdown" rows={16} required /></p>
        <p><Link href="/admin/guida#inserire-video">Come aggiungo un video?</Link></p>
        <p><label htmlFor="video_url">Link video YouTube o Vimeo (facoltativo)</label><br /><input id="video_url" name="video_url" type="url" placeholder="https://..." /></p>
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
