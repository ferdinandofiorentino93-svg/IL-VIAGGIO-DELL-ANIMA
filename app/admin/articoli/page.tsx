import Link from "next/link";
import { requireAdmin } from "@/lib/auth/require-admin";
import { publishArticle, unpublishArticle, moveArticleToTrash } from "./actions";
import { ConfirmTrashButton } from "./ConfirmTrashButton";

type Props = { searchParams: Promise<{ errore?: string; messaggio?: string }> };

const feedback: Record<string, string> = {
  articolo: "L'articolo richiesto non è disponibile.",
};
const notices: Record<string, string> = {
  cestino: "Articolo spostato nel cestino.",
  recuperato: "Articolo recuperato come bozza.",
};

export default async function AdminArticlesPage({ searchParams }: Props) {
  const { supabase } = await requireAdmin();
  const { errore, messaggio } = await searchParams;
  const { data: articles, error } = await supabase.from("articles")
    .select("id, title, slug, status, updated_at, published_at")
    .neq("status", "trash").order("updated_at", { ascending: false });

  return (
    <main>
      <h1>Articoli</h1>
      <p><Link href="/admin/articoli/nuovo">Scrivi un nuovo articolo</Link></p>
      <p><Link href="/admin/articoli/cestino">Apri il cestino</Link></p>
      {errore ? <p role="alert">{feedback[errore] ?? "Si è verificato un problema."}</p> : null}
      {messaggio && notices[messaggio] ? <p role="status">{notices[messaggio]}</p> : null}
      {error ? <p>Non è stato possibile caricare gli articoli. Controlla la configurazione del database.</p> :
        articles?.length ? (
          <ul>
            {articles.map((article) => (
              <li key={article.id}>
                <h2><Link href={`/admin/articoli/${article.id}`}>{article.title}</Link></h2>
                <p>Stato: <strong>{article.status === "published" ? "Pubblicato" : "Bozza"}</strong></p>
                <p>Ultima modifica: {new Date(article.updated_at).toLocaleString("it-IT")}</p>
                <p>
                  <Link href={`/admin/articoli/${article.id}`}>Modifica</Link>
                  {" · "}
                  <Link href={`/admin/articoli/${article.id}/anteprima`}>Anteprima</Link>
                </p>
                {article.status === "published" ? (
                  <form action={unpublishArticle.bind(null, article.id)}>
                    <button type="submit">Riporta in bozza</button>
                  </form>
                ) : (
                  <form action={publishArticle.bind(null, article.id)}>
                    <button type="submit">Pubblica</button>
                  </form>
                )}
                <form action={moveArticleToTrash.bind(null, article.id)}>
                  <ConfirmTrashButton />
                </form>
              </li>
            ))}
          </ul>
        ) : <p>Non hai ancora creato articoli.</p>}
    </main>
  );
}
