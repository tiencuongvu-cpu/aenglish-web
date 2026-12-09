import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { homeFor, type Profile } from "@/lib/auth";

/** Email confirmation links land here, then we send the user to the right area. */
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  // Behind Hostinger's proxy request.url can say "localhost", so redirect to the public site address.
  const base = process.env.NEXT_PUBLIC_SITE_URL || url.origin;
  const code = url.searchParams.get("code");
  if (code) {
    const supabase = await createClient();
    const { data } = await supabase.auth.exchangeCodeForSession(code);
    if (data.user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role, status")
        .eq("id", data.user.id)
        .single<Pick<Profile, "role" | "status">>();
      return NextResponse.redirect(new URL(profile ? homeFor(profile) : "/", base));
    }
  }
  return NextResponse.redirect(new URL("/join?error=confirm", base));
}
