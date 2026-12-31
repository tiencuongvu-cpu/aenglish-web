import { redirect } from "next/navigation";
import { adsatHome, getSessionProfile } from "@/lib/auth";

/**
 * The account button on ADSAT's static pages, and where the ADSAT app opens (?mo=app): the right dashboard.
 * Not signed in: the button goes to sign-in; the app opens ADSAT's front page, where anyone can study.
 */
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const { profile } = await getSessionProfile();
  const app = new URL(req.url).searchParams.get("mo") === "app";
  redirect(profile ? adsatHome(profile) : app ? "/andsat/index.html" : "/andsat/login");
}
