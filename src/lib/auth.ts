import { redirect } from "next/navigation";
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
export const STUDENT_EMAIL_DOMAIN = process.env.STUDENT_EMAIL_DOMAIN || "hocvien.anenglish.vn";

export function loginToEmail(login: string) {
  const v = login.trim().toLowerCase();
  return v.includes("@") ? v : `${v}@${STUDENT_EMAIL_DOMAIN}`;
}

export function homeFor(p: Pick<Profile, "role" | "status">) {
  if (p.role === "student") return "/student";
  if (p.status !== "active") return "/teacher/cho-duyet";
  return p.role === "admin" ? "/quan-tri" : "/teacher";
}

export async function getSessionProfile() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, profile: null };
  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, username, role, status")
    .eq("id", user.id)
    .single<Profile>();
  return { supabase, user, profile };
}

/**
 * Page guard. "teacher" pages also admit the admin (Vu teaches too).
 * Pending or rejected teachers are sent to the waiting page.
 */
export async function requireRole(role: Role) {
  const ctx = await getSessionProfile();
  if (!ctx.user || !ctx.profile) redirect(role === "student" ? "/hoc-vien" : "/giao-vien");
  const p = ctx.profile;
  const allowed =
    role === "student"
      ? p.role === "student"
      : role === "teacher"
        ? (p.role === "teacher" || p.role === "admin") && p.status === "active"
        : p.role === "admin";
  if (!allowed) redirect(homeFor(p));
  return { supabase: ctx.supabase, user: ctx.user, profile: p };
}
