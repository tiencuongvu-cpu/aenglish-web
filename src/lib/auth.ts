import { redirect } from "next/navigation";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

export type Role = "admin" | "teacher" | "student";
export type Profile = {
  id: string;
  full_name: string;
  username: string | null;
  role: Role;
  status: "active" | "pending" | "rejected";
};

/** Students created by a teacher sign in with a username; Supabase needs an email, so we map it. */
export const STUDENT_EMAIL_DOMAIN = process.env.STUDENT_EMAIL_DOMAIN || "students.aenglish.online";

export function loginToEmail(login: string) {
  const v = login.trim().toLowerCase();
  return v.includes("@") ? v : `${v}@${STUDENT_EMAIL_DOMAIN}`;
}

export function homeFor(p: Pick<Profile, "role" | "status">) {
  if (p.status !== "active") return "/pending";
  if (p.role === "student") return "/student";
  return p.role === "admin" ? "/admin" : "/teacher";
}

/**
 * The signed-in user and their profile, read once per request (React cache) however many
 * components ask. getClaims() checks the login token's signature locally when the project uses
 * signing keys, so most page views skip a round trip to Supabase Auth (it falls back to getUser()).
 */
export const getSessionProfile = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const sub = data?.claims?.sub;
  const user = sub ? { id: sub, email: (data?.claims?.email as string | undefined) ?? undefined } : null;
  if (!user) return { supabase, user: null, profile: null };
  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, username, role, status")
    .eq("id", user.id)
    .single<Profile>();
  return { supabase, user, profile };
});

/**
 * Page guard. "teacher" pages also admit the admin (Vu teaches too).
 * Pending or rejected teachers and students are sent to the waiting page.
 */
export async function requireRole(role: Role) {
  const ctx = await getSessionProfile();
  if (!ctx.user || !ctx.profile) redirect("/login");
  const p = ctx.profile;
  const allowed =
    role === "student"
      ? p.role === "student" && p.status === "active"
      : role === "teacher"
        ? (p.role === "teacher" || p.role === "admin") && p.status === "active"
        : p.role === "admin";
  if (!allowed) redirect(homeFor(p));
  return { supabase: ctx.supabase, user: ctx.user, profile: p };
}

/** Approved student, teacher or admin: may use members-only features (writing marking, saved progress). */
export function isMember(p: Pick<Profile, "status"> | null | undefined) {
  return p?.status === "active";
}
