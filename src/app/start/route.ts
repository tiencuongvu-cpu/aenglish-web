import { redirect } from "next/navigation";
import { getSessionProfile, homeFor } from "@/lib/auth";

export const dynamic = "force-dynamic";

/**
 * Where the phone and computer apps open: your own dashboard if you are signed in, otherwise the home page.
 * The Android app adds ?android=<versionCode>, so a later version can tell old installs to download a new file.
 */
export async function GET() {
  const { profile } = await getSessionProfile();
  redirect(profile ? homeFor(profile) : "/");
}
