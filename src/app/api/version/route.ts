import { BUILD } from "@/lib/mobile-app";

export const dynamic = "force-dynamic";

/** Which build of the website is live now. The installed app compares it with its own (see AppShell). */
export function GET() {
  return Response.json({ build: BUILD }, { headers: { "Cache-Control": "no-store" } });
}
