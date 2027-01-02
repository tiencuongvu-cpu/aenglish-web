import { NextResponse, type NextRequest } from "next/server";
import { DEMO } from "@/lib/demo/mode";
import { createClient } from "@/lib/supabase/server";

/** Links from our own emails land here. Password reset: the one-time token signs the person in, then they choose a new
 *  password. ADSAT sign-up (type=signup): it confirms the address and opens the new account. */
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  // Behind Hostinger's proxy request.url can say "localhost", so redirect to the public site address.
  const base = process.env.NEXT_PUBLIC_SITE_URL || url.origin;
  const token_hash = url.searchParams.get("token_hash");
  // Links from ADSAT's emails stay in ADSAT.
  const dsat = url.searchParams.get("site") === "andsat";
  const type = url.searchParams.get("type");
  const signup = type === "signup" && dsat;
  if (token_hash && (type === "recovery" || signup) && !DEMO) {
    try {
      const supabase = await createClient(dsat ? "adsat" : "aenglish");
      const { error } = await supabase.auth.verifyOtp({ type: signup ? "signup" : "recovery", token_hash });
      if (!error && signup) return NextResponse.redirect(new URL("/andsat/app", base));
      if (!error) return NextResponse.redirect(new URL(dsat ? "/andsat/dat-mat-khau" : "/reset-password", base));
    } catch (e) {
      console.error("password link:", e instanceof Error ? e.message : e);
    }
  }
  if (signup) return NextResponse.redirect(new URL("/andsat/login?error=link", base));
  return NextResponse.redirect(new URL(dsat ? "/andsat/quen-mat-khau?error=link" : "/forgot?error=link", base));
}
