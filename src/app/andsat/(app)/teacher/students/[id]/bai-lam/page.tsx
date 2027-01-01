import Link from "next/link";
import { notFound } from "next/navigation";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import AllWork from "@/components/andsat/AllWork";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Mọi bài của học sinh" };

export default async function StudentWork({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ trang?: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireAdsat("teacher");
  if (!/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(id)) notFound();
  const { data: s } = await supabase.from("profiles").select("full_name").eq("id", id).eq("role", "student").maybeSingle();
  if (!s) notFound();
  return <><AdsatHeader name={profile.full_name} role={profile.role} /><main className="container-x space-y-6 py-8 sm:py-10"><div><Link href={`/andsat/teacher/students/${id}`} className="text-sm font-bold text-brand-700 underline">{s.full_name}</Link><h1 className="h1 mt-2">Mọi bài đã làm</h1></div><AllWork supabase={supabase} studentId={id} page={(await searchParams).trang} base={`/andsat/teacher/students/${id}/bai-lam`} /></main></>;
}
