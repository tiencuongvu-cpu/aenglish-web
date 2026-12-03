import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Role = "teacher" | "student";

/** Students sign in with a username; Supabase needs an email, so we map it. */
export const STUDENT_EMAIL_DOMAIN =
  process.env.STUDENT_EMAIL_DOMAIN || "hocvien.anenglish.vn";

export function loginToEmail(login: string) {
  const v = login.trim().toLowerCase();
  return v.includes("@") ? v : `${v}@${STUDENT_EMAIL_DOMAIN}`;
}

export async function getSessionProfile() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, profile: null };
  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, username, role")
    .eq("id", user.id)
    .single();
  return { supabase, user, profile };
}

/** Use at the top of a page: redirects if not signed in or wrong role. */
export async function requireRole(role: Role) {
  const ctx = await getSessionProfile();
  if (!ctx.user || !ctx.profile) redirect("/login");
  if (ctx.profile.role !== role) {
    redirect(ctx.profile.role === "teacher" ? "/teacher" : "/student");
  }
  return { supabase: ctx.supabase, user: ctx.user, profile: ctx.profile };
}
