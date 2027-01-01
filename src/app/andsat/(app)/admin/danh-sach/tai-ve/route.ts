import { today } from "@/lib/andsat/data";
import { peopleCsv, pickPeople, tabOf } from "@/lib/andsat/directory";
import { classDsat, requireAdsat } from "@/lib/andsat/site";
import { loadDirectory } from "@/lib/directory";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { supabase } = await requireAdsat("admin");
  const f = Object.fromEntries(new URL(req.url).searchParams), tab = tabOf(f.muc);
  return new Response(peopleCsv(tab, pickPeople(await loadDirectory(supabase, classDsat), f)), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="adsat-${tab}-${today()}.csv"`, "Cache-Control": "private, no-store" } });
}
