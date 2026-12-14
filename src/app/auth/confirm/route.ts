import { NextResponse, type NextRequest } from "next/server";
import { DEMO } from "@/lib/demo/mode";
import { createClient } from "@/lib/supabase/server";

/** Password-reset links land here: the one-time token signs the person in, then they choose a new password. */
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  // Behind Hostinger's proxy request.url can say "localhost", so redirect to the public site address.
  const base = process.env.NEXT_PUBLIC_SITE_URL || url.origin;
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");
  if (token_hash && type === "recovery" && !DEMO) {
    try {
      const supabase = await createClient();
      const { error } = await supabase.auth.verifyOtp({ type: "recovery", token_hash });
      if (!error) return NextResponse.redirect(new URL("/reset-password", base));
    } catch (e) {
      console.error("password link:", e instanceof Error ? e.message : e);
    }
  }
  return NextResponse.redirect(new URL("/forgot?error=link", base));
}
