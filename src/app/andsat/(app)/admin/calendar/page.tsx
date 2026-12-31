import WeekCalendar from "@/components/andsat/WeekCalendar";
import { dsatClasses } from "@/lib/andsat/data";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Lịch dạy" };
export default async function Page({ searchParams }: { searchParams: Promise<{ tuan?: string }> }) {
  const { supabase } = await requireAdsat("admin");
  const [classes, { data: t }] = await Promise.all([dsatClasses(supabase), supabase.from("profiles").select("id, full_name").in("role", ["teacher", "admin"])]);
  return <><h1 className="h1">Lịch dạy</h1><WeekCalendar supabase={supabase} classes={classes} week={(await searchParams).tuan} teachers={new Map((t ?? []).map((x) => [x.id as string, x.full_name as string]))} /></>;
}
