"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) redirect("/admin/login?errore=campi");

  const allowedEmails = (process.env.ADMIN_EMAILS ?? "")
    .split(",").map((item) => item.trim().toLowerCase()).filter(Boolean);
  if (allowedEmails.length && !allowedEmails.includes(email)) {
    redirect("/admin/login?errore=accesso");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/admin/login?errore=accesso");

  const { data } = await supabase.auth.getClaims();
  const metadata = data?.claims?.app_metadata as { role?: string } | undefined;
  if (metadata?.role !== "admin") {
    await supabase.auth.signOut();
    redirect("/admin/login?errore=ruolo");
  }

  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
