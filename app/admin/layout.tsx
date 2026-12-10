import type { ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logout } from "./login/actions";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  const appMetadata = claims?.app_metadata as { role?: string } | undefined;
  const email = typeof claims?.email === "string" ? claims.email : "";
  const allowlist = (process.env.ADMIN_EMAILS ?? "")
    .split(",").map((item) => item.trim().toLowerCase()).filter(Boolean);
  const isAdmin = appMetadata?.role === "admin"
    && (!allowlist.length || allowlist.includes(email.toLowerCase()));

  // Il layout lascia libero il percorso di login; ogni pagina interna verifica i permessi.
  if (!isAdmin) return <>{children}</>;

  return (
    <div>
      <header>
        <p><strong>Il sentiero dell'anima — Amministrazione</strong></p>
        <nav aria-label="Navigazione amministrazione">
          <Link href="/admin">Pannello</Link>{" · "}
          <Link href="/admin/articoli">Articoli</Link>{" · "}
          <Link href="/admin/articoli/nuovo">Nuovo articolo</Link>{" · "}
          <Link href="/admin/guida">Guida</Link>
        </nav>
        <p>Accesso: {email}</p>
        <form action={logout}><button type="submit">Esci</button></form>
      </header>
      <hr />
      {children}
    </div>
  );
}
