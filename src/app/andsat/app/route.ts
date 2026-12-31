import { redirect } from "next/navigation";
import { adsatHome, getSessionProfile } from "@/lib/auth";

/** The account button on ADSAT's static pages, and where the ADSAT app opens: the right dashboard, or sign-in. */
export const dynamic = "force-dynamic";
export async function GET() {
  const { profile } = await getSessionProfile();
  redirect(profile ? adsatHome(profile) : "/andsat/login");
}
