import Link from "next/link";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import AllWork from "@/components/andsat/AllWork";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Bài đã làm" };

export default async function MyWork({ searchParams }: { searchParams: Promise<{ trang?: string }> }) {
  const { supabase, user, profile } = await requireAdsat("student");
  return <><AdsatHeader name={profile.full_name} role="student" /><main className="container-x space-y-6 py-8 sm:py-10"><div><Link href="/andsat/student" className="text-sm font-bold text-brand-700 underline">Trang của tôi</Link><h1 className="h1 mt-2">Bài đã làm</h1></div><AllWork supabase={supabase} studentId={user.id} page={(await searchParams).trang} base="/andsat/bai-da-lam" /></main></>;
}
