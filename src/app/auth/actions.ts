"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { homeFor, loginToEmail, type Profile } from "@/lib/auth";
import { FX_PROFILES } from "@/lib/demo/fixtures";
import { adsatHome, isAdsat, SITE_COOKIE } from "@/lib/andsat/site";
import { DEMO, DEMO_COOKIE } from "@/lib/demo/mode";
import { adsatNewStudent } from "@/lib/andsat/mail";
import { notifyNewStudent, notifyNewTeacher } from "@/lib/mail";
import { allow, allowForm, HOUR, MINUTE, visitorIp } from "@/lib/ops/rate-limit";
import { checkCv, hasCv, saveCv } from "@/lib/teacher-cv";

export type AuthState = { error?: string; ok?: string } | undefined;
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

/** The dashboard of the school the form belongs to: ADSAT's sign-in form sends site=andsat, Aenglish's sends nothing. */
async function landing(formData: FormData, p: Pick<Profile, "role" | "status">) {
  const jar = await cookies();
  if (formData.get("site") !== "andsat") {
    jar.delete(SITE_COOKIE);
    return homeFor(p);
  }
  jar.set(SITE_COOKIE, "andsat", { path: "/", sameSite: "lax", httpOnly: true });
  return adsatHome(p);
}

export async function signIn(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const login = str(formData, "login");
  const password = String(formData.get("password") ?? "");
  if (!login || !password) return { error: "Please enter your email (or username) and password." };

  if (DEMO) {
    const v = login.toLowerCase();
    const p = FX_PROFILES.find((x) => x.email === v || x.username === v);
    if (!p) return { error: "Demo mode: use one of the demo accounts shown below." };
    (await cookies()).set(DEMO_COOKIE, p.id, { path: "/", httpOnly: true, sameSite: "lax" });
    // Lets static pages know (in the browser) that someone is signed in, like the real Supabase cookie does.
    (await cookies()).set("an_demo_hint", "1", { path: "/", sameSite: "lax" });
    redirect(await landing(formData, p));
  }

  // Slow down password guessing: 10 tries a minute per visitor, 20 an hour per account.
  if (!allow(`signin:${await visitorIp()}`, 10, MINUTE) || !allow(`signin-user:${login.toLowerCase()}`, 20, HOUR)) {
    return { error: "Too many sign-in tries. Please wait a few minutes and try again." };
  }
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email: loginToEmail(login), password });
  if (error || !data.user) {
    if (error?.message?.toLowerCase().includes("confirm")) return { error: "Please confirm your email first. Check your inbox." };
    return { error: "That email/username or password is not correct." };
  }
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, status")
    .eq("id", data.user.id)
    .single<Pick<Profile, "role" | "status">>();
  redirect(profile ? await landing(formData, profile) : "/");
}

async function signUp(formData: FormData, role: "student" | "teacher"): Promise<AuthState> {
  const full_name = str(formData, "full_name");
  const email = str(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const bio = str(formData, "bio");
  if (!full_name || !email) return { error: "Please enter your full name and email." };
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

  const h = await headers();
  // Behind Hostinger's proxy the host can be "localhost", so prefer the public site address.
  const origin = process.env.NEXT_PUBLIC_SITE_URL || h.get("origin") || `https://${h.get("host")}`;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
      data: { full_name, role, bio },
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
    await (formData.get("site") === "andsat" ? adsatNewStudent({ full_name, email }) : notifyNewStudent({ id: data.user.id, full_name, email }));
  }
  // New teachers: save the CV (private, admin only) and tell the admin.
  if (role === "teacher" && data.user) {
    const saved = cv ? await saveCv(data.user.id, cv) : false;
    await notifyNewTeacher({ id: data.user.id, full_name, email, cv: saved });
  }
  // Students go straight to the free part of their dashboard while they wait; teachers wait on /pending.
  if (data.session) redirect(role === "student" ? await landing(formData, { role, status: "pending" }) : "/pending");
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
  (await cookies()).delete(SITE_COOKIE);
  if (DEMO) {
    (await cookies()).delete(DEMO_COOKIE);
    (await cookies()).delete("an_demo_hint");
    redirect(out);
  }
  const supabase = await createClient();
  await supabase.auth.signOut();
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
