import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

/** The admin's shortcut between the two platforms: each opens on its own dashboard. Link to it with a plain <a>. */
export async function GET(_req: Request, { params }: { params: Promise<{ to: string }> }) {
  redirect((await params).to === "adsat" ? "/andsat/app" : "/start");
}
