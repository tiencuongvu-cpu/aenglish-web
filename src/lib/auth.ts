import { redirect } from "next/navigation";
import { cache } from "react";
import { DEMO } from "@/lib/demo/mode";
import { belongs, currentSchool, schoolClient, type School } from "@/lib/school";
import { createClient } from "@/lib/supabase/server";

export type Role = "admin" | "teacher" | "student";
export type Profile = {
  id: string;
  full_name: string;
  username: string | null;
  role: Role;
  status: "active" | "pending" | "rejected";
  /** The school this account belongs to (update 040; missing before it). The admin works in both. */
  school?: School;
};

/** Students created by a teacher sign in with a username; Supabase needs an email, so we map it. */
export const STUDENT_EMAIL_DOMAIN = process.env.STUDENT_EMAIL_DOMAIN || "students.aenglish.online";

export function loginToEmail(login: string) {
  const v = login.trim().toLowerCase();
  return v.includes("@") ? v : `${v}@${STUDENT_EMAIL_DOMAIN}`;
}

/** ADSAT's own dashboards and waiting page. */
export function adsatHome(p: Pick<Profile, "role" | "status">) {
  if (p.role === "student") return p.status === "rejected" ? "/andsat/cho-duyet" : "/andsat/student";
  if (p.status !== "active") return "/andsat/cho-duyet";
  return p.role === "admin" ? "/andsat/admin" : "/andsat/teacher";
}

export function homeFor(p: Pick<Profile, "role" | "status" | "school">) {
  if (p.role !== "admin" && p.school === "adsat") return adsatHome(p);
  // Students waiting for approval (Vu, 17 Dec 2026) use the free part of the student dashboard while they wait.
  if (p.role === "student" && p.status === "pending") return "/student";
  if (p.status !== "active") return "/pending";
  if (p.role === "student") return "/student";
  return p.role === "admin" ? "/admin" : "/teacher";
}

/** The user id and email inside a Supabase access token (not yet verified: see getSessionProfile). */
function tokenClaims(token: string): { sub?: string; email?: string } | null {
  try {
    const part = token.split(".")[1];
    return JSON.parse(Buffer.from(part.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8"));
  } catch {
    return null;
  }
}

/**
 * The signed-in user and their profile, read once per request (React cache) however many
 * components ask, with ONE round trip to Supabase.
 *
 * Why: this project signs login tokens with the legacy shared secret, so getClaims()/getUser() always
 * asked Supabase Auth over the network, then the profile was a second, sequential call. Now the user
 * id comes from the login token in the cookie, and the profile query is sent WITH that token: the
 * database (PostgREST) checks the token's signature and expiry and refuses a forged or expired one,
 * so a profile only comes back for a genuine, current login. (Like getClaims() with signing keys, a
 * token stays valid until it expires, at most an hour, even after signing out on another device.)
 * Server actions and API routes that change data still call getUser().
 */
export const getSessionProfile = cache(async () => {
  const supabase = await createClient();
  if (DEMO) {
    const { data } = await supabase.auth.getClaims();
    const sub = data?.claims?.sub;
    const user = sub ? { id: sub, email: (data?.claims?.email as string | undefined) ?? undefined } : null;
    if (!user) return { supabase, user: null, profile: null };
    const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single<Profile>();
    if (profile && !belongs(profile, await currentSchool())) return { supabase, user: null, profile: null };
    return { supabase, user, profile };
  }
  // Reads the cookie only (the middleware has already refreshed an expiring token).
  const { data: sessionData } = await supabase.auth.getSession();
  const token = sessionData.session?.access_token;
  // The id must come from the token itself (which the database verifies), never from the cookie's user copy.
  const claims = token ? tokenClaims(token) : null;
  if (!claims?.sub) return { supabase, user: null, profile: null };
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*") // "school" comes with update 040; naming it before then would fail
    .eq("id", claims.sub)
    .maybeSingle<Profile>();
  if (error || !profile) return { supabase, user: null, profile: null };
  // An ADSAT account is not signed in on Aenglish, and the other way round.
  if (!belongs(profile, await currentSchool())) return { supabase, user: null, profile: null };
  return { supabase, user: { id: claims.sub, email: claims.email }, profile };
});

/** The admin's client, kept to the school of the page; teachers and students only ever see their own classes. Read once per request. */
const adminScope = cache(async (hasSchool: boolean) => schoolClient(await createClient(), await currentSchool(), hasSchool));
export const scoped = async (supabase: Awaited<ReturnType<typeof createClient>>, p: Profile) => (p.role === "admin" ? adminScope(!!p.school) : supabase);

/** For data files that make their own client: the signed-in person's client, kept to this school for the admin. */
export async function scopedSession() {
  const { supabase, profile } = await getSessionProfile();
  return profile ? scoped(supabase, profile) : supabase;
}

/**
 * Page guard. "teacher" pages also admit the admin (Vu teaches too).
 * Pending or rejected teachers and students are sent to the waiting page; a page may let waiting students in (allowPending).
 */
export async function requireRole(role: Role, opts: { allowPending?: boolean } = {}) {
  const ctx = await getSessionProfile();
  if (!ctx.user || !ctx.profile) redirect("/login");
  const p = ctx.profile;
  const allowed =
    role === "student"
      ? p.role === "student" && (p.status === "active" || (!!opts.allowPending && p.status === "pending"))
      : role === "teacher"
        ? (p.role === "teacher" || p.role === "admin") && p.status === "active"
        : p.role === "admin";
  if (!allowed) redirect(homeFor(p));
  return { supabase: await scoped(ctx.supabase, p), user: ctx.user, profile: p };
}

/** Approved student, teacher or admin: may use members-only features (writing marking, saved progress). */
export function isMember(p: Pick<Profile, "status"> | null | undefined) {
  return p?.status === "active";
}
