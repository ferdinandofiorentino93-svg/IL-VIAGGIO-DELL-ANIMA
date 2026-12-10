import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const claims = data?.claims;
  const appMetadata = claims?.app_metadata as { role?: string } | undefined;
  const email = typeof claims?.email === "string" ? claims.email : "";
  const allowlist = (process.env.ADMIN_EMAILS ?? "")
    .split(",").map((item) => item.trim().toLowerCase()).filter(Boolean);
  const emailAllowed = !allowlist.length || allowlist.includes(email.toLowerCase());

  if (error || appMetadata?.role !== "admin" || !emailAllowed) {
    redirect("/admin/login");
  }

  return { supabase, email };
}
