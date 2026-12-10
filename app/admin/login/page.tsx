import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { login } from "./actions";

type Props = { searchParams: Promise<{ errore?: string }> };

const errors: Record<string, string> = {
  campi: "Inserisci email e password.",
  accesso: "Email o password non corretti.",
  ruolo: "Questo account non è abilitato come amministratrice.",
};

export default async function AdminLoginPage({ searchParams }: Props) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const metadata = data?.claims?.app_metadata as { role?: string } | undefined;
  if (metadata?.role === "admin") redirect("/admin");

  const { errore } = await searchParams;
  return (
    <main>
      <h1>Accesso amministratrice</h1>
      <p>Il sentiero dell'anima</p>
      <form action={login}>
        <p><label htmlFor="email">Indirizzo email</label><br />
          <input id="email" name="email" type="email" autoComplete="username" required /></p>
        <p><label htmlFor="password">Password</label><br />
          <input id="password" name="password" type="password" autoComplete="current-password" required /></p>
        {errore ? <p role="alert">{errors[errore] ?? "Non è stato possibile accedere."}</p> : null}
        <button type="submit">Entra nel pannello</button>
      </form>
      <p>Non esiste una registrazione pubblica: l'account viene creato dall'amministratore del progetto.</p>
    </main>
  );
}
