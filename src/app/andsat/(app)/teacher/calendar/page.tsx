import AdsatHeader from "@/components/andsat/AdsatHeader";
import WeekCalendar from "@/components/andsat/WeekCalendar";
import { myClasses } from "@/lib/andsat/data";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Lịch dạy" };
export default async function Page({ searchParams }: { searchParams: Promise<{ tuan?: string }> }) {
  const { supabase, user, profile } = await requireAdsat("teacher");
  const { list } = await myClasses(supabase, user.id);
  return <><AdsatHeader name={profile.full_name} role={profile.role} /><main className="container-x space-y-6 py-8 sm:py-10"><h1 className="h1">Lịch dạy của tôi</h1><WeekCalendar supabase={supabase} classes={list} week={(await searchParams).tuan} /></main></>;
}
