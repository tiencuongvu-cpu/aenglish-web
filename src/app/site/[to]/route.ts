import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { SITE_COOKIE, adsatHome } from "@/lib/andsat/site";
import { getSessionProfile, homeFor } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Switch school: /site/adsat or /site/aenglish, then open that school's dashboard. Link to it with a plain <a>, never next/link. */
export async function GET(_req: Request, { params }: { params: Promise<{ to: string }> }) {
  const { to } = await params;
  const { profile } = await getSessionProfile();
  const jar = await cookies();
  if (to === "adsat") {
    jar.set(SITE_COOKIE, "andsat", { path: "/", sameSite: "lax", httpOnly: true });
    redirect(profile ? adsatHome(profile) : "/andsat/login");
  }
  jar.delete(SITE_COOKIE);
  redirect(profile ? homeFor(profile) : "/");
}
