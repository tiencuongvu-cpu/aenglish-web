/**
 * ADSAT and Aenglish are two schools that share one set of accounts for now (Vu, 31 Dec 2026; ADSAT gets its own site later).
 * The cookie "site" remembers which one a signed-in person is working in, so the shared pages (timetable, fees, accounts…)
 * show that school's name, menu and classes. It is set by /andsat/admin|teacher|student and /site/adsat, and cleared by /site/aenglish.
 */
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSessionProfile, type Profile } from "@/lib/auth";
import { isDsat } from "@/lib/class-course";

export const SITE_COOKIE = "site";
export const isAdsat = async () => (await cookies()).get(SITE_COOKIE)?.value === "andsat";

export { A } from "./links";

export function adsatHome(p: Pick<Profile, "role" | "status">) {
  if (p.role === "student") return p.status === "rejected" ? "/andsat/cho-duyet" : "/andsat/student";
  if (p.status !== "active") return "/andsat/cho-duyet";
  return p.role === "admin" ? "/andsat/admin" : "/andsat/teacher";
}

export async function requireAdsat(role: "admin" | "teacher" | "student") {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile) redirect("/andsat/login");
  const ok = role === "student" ? profile.role === "student" && profile.status !== "rejected" : profile.status === "active" && (profile.role === "admin" || (role === "teacher" && profile.role === "teacher"));
  if (!ok) redirect(adsatHome(profile));
  return { supabase, user, profile };
}

/** The course of a class: set by the admin, or picked by the teacher and waiting for the admin. */
export const classDsat = (c: { course?: string | null; course_request?: string | null }) => (isDsat(c.course) ? c.course : !c.course && isDsat(c.course_request) ? c.course_request : null);
