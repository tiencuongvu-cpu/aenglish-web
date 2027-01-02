/**
 * One email, two independent accounts (Vu, 2 Jan 2027): the same person may study on Aenglish and on ADSAT.
 *
 * Supabase keeps one login per email, so ADSAT's login for an email is stored under an address of its own:
 *   mai@gmail.com  ->  mai=gmail.com@adsat.aenglish.online
 * It is never a mailbox and never shown: everything that displays or writes to a person uses realAuthEmail().
 * So each platform has its own password, approval, role, classes and progress. Accounts made before this, username
 * students (<username>@students...) and the admin, who works in both, keep their plain address.
 *
 * Each platform also has its own session cookie, so a browser can be signed in to both at once.
 * No imports from the server here: the middleware and the browser use this file too.
 */
import type { School } from "@/lib/school-path";

const DOMAIN = "adsat.aenglish.online";
/** The longest email ADSAT accepts at sign-up (the login address must stay under Supabase's 255). */
export const MAX_EMAIL = 200;

export const adsatLogin = (email: string) => `${email.trim().toLowerCase().replace(/@(?=[^@]*$)/, "=")}@${DOMAIN}`;

/** Nobody may sign up with an address of this kind: it would take the place of someone's ADSAT login. */
export const isInternal = (email: string) => email.trim().toLowerCase().endsWith(`@${DOMAIN}`);

/** The address a person typed when signing up, whichever platform the login belongs to. */
export function realAuthEmail(auth: string | null | undefined): string {
  const v = (auth ?? "").toLowerCase();
  if (!v.endsWith(`@${DOMAIN}`)) return auth ?? "";
  return v.slice(0, -DOMAIN.length - 1).replace(/=(?=[^=]*$)/, "@");
}

/** The logins to try, in order, for what someone typed on a platform's sign-in or Forgot password page. */
export const loginsFor = (school: School, email: string) => (school === "adsat" ? [adsatLogin(email), email.trim().toLowerCase()] : [email.trim().toLowerCase()]);

// ---------------------------------------------------------------- session cookies
const ADSAT_COOKIE = "sb-adsat-auth-token";
/** Supabase's own default name, so everyone signed in today stays signed in. */
const mainCookie = () => `sb-${new URL(process.env.NEXT_PUBLIC_SUPABASE_URL!).hostname.split(".")[0]}-auth-token`;

/**
 * The cookie that holds this platform's session. Someone signed in only on the other platform is read from there:
 * that is how the admin moves between the two; anyone else is then treated as signed out (getSessionProfile).
 * `own`: always this platform's cookie, for signing in.
 */
export function sessionCookie(names: string[], school: School, own = false): string {
  const has = (n: string) => names.some((x) => x === n || (x.startsWith(`${n}.`) && /^\d+$/.test(x.slice(n.length + 1))));
  const [mine, other] = school === "adsat" ? [ADSAT_COOKIE, mainCookie()] : [mainCookie(), ADSAT_COOKIE];
  return own || has(mine) || !has(other) ? mine : other;
}
