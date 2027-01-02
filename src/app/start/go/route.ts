import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSessionProfile, homeFor } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Finds where the installed app should open and remembers it, so the next start goes there without asking first. */
export async function GET() {
  const { profile } = await getSessionProfile();
  const home = profile ? homeFor(profile) : "/";
  const jar = await cookies();
  // Only a dashboard is remembered: each dashboard checks the person again and sends anyone else to the right place.
  if (/^\/(student|teacher|admin)$/.test(home)) jar.set("app_home", home.slice(1), { path: "/start", maxAge: 180 * 86_400, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
  redirect(home);
}
