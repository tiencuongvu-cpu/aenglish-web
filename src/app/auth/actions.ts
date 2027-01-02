"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { adsatLogin, isInternal, loginsFor, MAX_EMAIL } from "@/lib/school-accounts";
import { homeFor, loginToEmail, type Profile } from "@/lib/auth";
import { FX_ADSAT, FX_PROFILES } from "@/lib/demo/fixtures";
import { adsatHome, isAdsat } from "@/lib/andsat/site";
import { belongs, type School } from "@/lib/school";
import { DEMO, DEMO_COOKIE } from "@/lib/demo/mode";
import { adsatConfirm, adsatNewStudent, adsatNewTeacher, sendAdsat } from "@/lib/andsat/mail";
import { mailReady, notifyNewStudent, notifyNewTeacher, SITE } from "@/lib/mail";
import { allow, allowForm, HOUR, MINUTE, visitorIp } from "@/lib/ops/rate-limit";
import { checkCv, hasCv, saveCv } from "@/lib/teacher-cv";

/** `go`: the browser opens this page itself (ADSAT's forms). A redirect from the action sometimes left the button on
 *  "Đang đăng nhập…" for good: the answer came back, but the router never showed the dashboard. */
export type AuthState = { error?: string; ok?: string; go?: string } | undefined;
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

/** ADSAT's forms send site=andsat, Aenglish's send nothing. */
const schoolOf = (f: FormData): School => (f.get("site") === "andsat" ? "adsat" : "aenglish");
const landing = (school: School, p: Pick<Profile, "role" | "status">) => (school === "adsat" ? adsatHome(p) : homeFor(p));
/** The right password, but for the other platform: say where to go instead of "wrong password". */
const otherSchool = (school: School) =>
  school === "adsat" ? "This is an Aenglish account; there is no ADSAT account with this email yet." : "This is an ADSAT account. Please sign in on the ADSAT page: aenglish.online/andsat/login";

export async function signIn(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const login = str(formData, "login");
  const password = String(formData.get("password") ?? "");
  const school = schoolOf(formData);
  if (!login || !password) return { error: "Please enter your email (or username) and password." };

  if (DEMO) {
    const v = login.toLowerCase();
    const p = [...FX_PROFILES, ...FX_ADSAT].find((x) => x.email === v || x.username === v);
    if (!p) return { error: "Demo mode: use one of the demo accounts shown below." };
    if (!belongs({ role: p.role, school: p.school ?? "aenglish" }, school)) return { error: otherSchool(school) };
    (await cookies()).set(DEMO_COOKIE, p.id, { path: "/", httpOnly: true, sameSite: "lax" });
    // Lets static pages know (in the browser) that someone is signed in, like the real Supabase cookie does.
    (await cookies()).set("an_demo_hint", "1", { path: "/", sameSite: "lax" });
    if (school === "adsat") return { go: landing(school, p) };
    redirect(landing(school, p));
  }

  // Slow down password guessing: 10 tries a minute per visitor, 20 an hour per account.
  if (!allow(`signin:${await visitorIp()}`, 10, MINUTE) || !allow(`signin-user:${login.toLowerCase()}`, 20, HOUR)) {
    return { error: "Too many sign-in tries. Please wait a few minutes and try again." };
  }
  const supabase = await createClient(school);
  let user: { id: string } | null = null;
  // On ADSAT: its own account for this email first, then a plain login (the admin, who works on both platforms).
  for (const email of login.includes("@") ? loginsFor(school, login) : [loginToEmail(login)]) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error?.message?.toLowerCase().includes("confirm")) return { error: "Please confirm your email first. Check your inbox." };
    user = data.user;
    if (user) break;
  }
  if (!user) return { error: "That email/username or password is not correct." };
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();
  if (profile && !belongs(profile, school)) {
    await supabase.auth.signOut({ scope: "local" });
    return { error: otherSchool(school) };
  }
  if (school === "adsat") return { go: profile ? landing(school, profile) : "/andsat" };
  redirect(profile ? landing(school, profile) : "/");
}

/**
 * ADSAT's own sign-up. The login is ADSAT's (school-accounts.ts), so the same email may already have an Aenglish
 * account, which is not touched. Supabase can't write to that login address, so the site sends the confirmation itself.
 */
async function signUpAdsat(a: { full_name: string; email: string; password: string; bio: string; role: "student" | "teacher" }): Promise<AuthState> {
  const noMail = { error: "We couldn't send the confirmation email just now. Please try again in a few minutes." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email) || a.email.length > MAX_EMAIL) return { error: "Type a real email address." };
  if (!mailReady()) return noMail;
  if (!allow(`adsat-confirm:${a.email}`, 4, HOUR)) return { error: "Too many new accounts from this connection. Please try again in an hour." };
  const admin = createAdminClient(), login = adsatLogin(a.email);
  const { data: old } = await admin.rpc("auth_user_id_by_email", { e: login });
  const before = old ? (await admin.auth.admin.getUserById(old as string)).data?.user : null;
  if (old && (!before || before.email_confirmed_at)) return { error: "This email already has an ADSAT account. Please sign in." };
  // Signed up before but never opened the email: the new link also lets them choose the password again, so whoever
  // can read this mailbox decides it, not whoever typed the address first.
  const { data: link, error } = before
    ? await admin.auth.admin.generateLink({ type: "recovery", email: login })
    : await admin.auth.admin.generateLink({ type: "signup", email: login, password: a.password, options: { data: { full_name: a.full_name, role: a.role, bio: a.bio, school: "adsat" } } });
  // What they typed this time counts, and the account is ADSAT's; one the admin already approved keeps its role.
  if (before) await admin.from("profiles").update({ school: "adsat", role: a.role, full_name: a.full_name, bio: a.bio }).eq("id", before.id).eq("status", "pending");
  const token = link?.properties?.hashed_token;
  if (error || !token) return { error: /password/i.test(error?.message ?? "") ? "Please choose a stronger password." : "We couldn't create your account. Please try again." };
  const url = `${SITE}/auth/confirm?token_hash=${encodeURIComponent(token)}&type=${before ? "recovery" : "signup"}&site=andsat`;
  const sent = (await sendAdsat(a.email, adsatConfirm(a.full_name, url, !!before))).sent;
  if (!before) await (a.role === "student" ? adsatNewStudent(a) : adsatNewTeacher(a));
  if (!sent) return noMail;
  return { ok: a.role === "student" ? "Thank you! Please open the email we just sent." : "Application sent! Please confirm your email." };
}

async function signUp(formData: FormData, role: "student" | "teacher"): Promise<AuthState> {
  const full_name = str(formData, "full_name");
  const email = str(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const bio = str(formData, "bio");
  const school = schoolOf(formData);
  if (!full_name || !email) return { error: "Please enter your full name and email." };
  if (isInternal(email)) return { error: "Type a real email address." };
  if (password.length < 8) return { error: "Your password needs at least 8 characters." };
  if (role === "teacher" && bio.length < 20) {
    return { error: "Please tell us about your qualifications and teaching experience (at least 20 characters) so the admin can review your application." };
  }
  // Optional CV (teachers only): checked before the account is made, so a bad file never leaves half an application.
  const cvFile = role === "teacher" ? formData.get("cv") : null;
  const cv = hasCv(cvFile) ? await checkCv(cvFile) : null;
  if (cv && "error" in cv) return { error: cv.error };
  if (DEMO) return { ok: "Demo mode: accounts are not created. Sign in with a demo account instead." };
  if (!(await allowForm("signup", 5, HOUR))) return { error: "Too many new accounts from this connection. Please try again in an hour." };

  if (school === "adsat") return signUpAdsat({ full_name, email, password, bio, role });

  const h = await headers();
  // Behind Hostinger's proxy the host can be "localhost", so prefer the public site address.
  const origin = process.env.NEXT_PUBLIC_SITE_URL || h.get("origin") || `https://${h.get("host")}`;
  const supabase = await createClient("aenglish");
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
      data: { full_name, role, bio, school },
    },
  });
  if (error) {
    if (error.message.toLowerCase().includes("registered")) return { error: "This email already has an account. Please sign in." };
    return { error: `We couldn't create your account: ${error.message}` };
  }
  // Supabase answers a sign-up with an email that already has an account with a user that has no identities
  // and no error (so nobody can test which emails exist). Say so plainly instead of "check your email".
  if (data.user && (data.user.identities?.length ?? 0) === 0) {
    return {
      error:
        role === "teacher"
          ? "This email already has an Aenglish account, so no new application was made. To apply as a teacher, use a different email, or sign in and ask the admin to make your account a teacher."
          : "This email already has an Aenglish account. Please sign in, or use Forgot password if you can't remember it.",
    };
  }
  // New students wait for the teacher: email her a request.
  if (role === "student" && data.user) {
    await notifyNewStudent({ id: data.user.id, full_name, email });
  }
  // New teachers: save the CV (private, admin only) and tell the admin.
  if (role === "teacher" && data.user) {
    const saved = cv ? await saveCv(data.user.id, cv) : false;
    await notifyNewTeacher({ id: data.user.id, full_name, email, cv: saved });
  }
  // Students go straight to the free part of their dashboard while they wait; teachers wait on /pending.
  if (data.session) redirect(role === "student" ? landing(school, { role, status: "pending" }) : "/pending");
  return {
    ok:
      role === "student"
        ? "Thank you! Please open the email we just sent to confirm your address. Then sign in: free News Lessons, the level check and Aenglish points open at once, and your class opens when your teacher approves your request."
        : "Application sent! Please confirm your email. The admin will review your teacher profile, and you can use the teacher area as soon as it is approved.",
  };
}

export async function signUpStudent(_prev: AuthState, formData: FormData) {
  return signUp(formData, "student");
}

export async function signUpTeacher(_prev: AuthState, formData: FormData) {
  return signUp(formData, "teacher");
}

export async function signOut() {
  const out = (await isAdsat()) ? "/andsat" : "/";
  if (DEMO) {
    (await cookies()).delete(DEMO_COOKIE);
    (await cookies()).delete("an_demo_hint");
    redirect(out);
  }
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  await supabase.auth.signOut();
  // The admin may be signed in on both platforms with the same account: leave both. A different account stays.
  for (const s of ["aenglish", "adsat"] as const) {
    const other = await createClient(s), { data } = await other.auth.getSession();
    if (session && data.session?.user.id === session.user.id) await other.auth.signOut({ scope: "local" });
  }
  redirect(out);
}

/** A teacher who already applied sends or replaces their CV from the waiting page. */
export async function uploadMyCv(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Please sign in again." };
  const { data: p } = await supabase.from("profiles").select("role, full_name").eq("id", user.id).maybeSingle();
  if (p?.role !== "teacher") return { error: "Only teacher applicants can send a CV here." };
  const file = formData.get("cv");
  if (!hasCv(file)) return { error: "Please choose your CV file first." };
  if (!(await allowForm("cv", 5, HOUR))) return { error: "Too many uploads from this connection. Please try again in an hour." };
  const cv = await checkCv(file);
  if ("error" in cv) return { error: cv.error };
  if (DEMO) return { ok: "Demo mode: your CV was checked but not saved." };
  if (!(await saveCv(user.id, cv))) return { error: "We couldn't save your CV just now. Please try again later." };
  await notifyNewTeacher({ id: user.id, full_name: p.full_name ?? "A teacher", email: user.email ?? "", cv: true, later: true });
  return { ok: "Thank you! Your CV is with cô An now." };
}
