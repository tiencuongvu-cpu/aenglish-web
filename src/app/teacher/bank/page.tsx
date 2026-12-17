/**
 * Teacher bank (Round 3, Vu 17 Dec 2026): every lesson, course unit and IELTS Writing/Speaking question on the
 * site in one searchable list, with a preview link and "Set for a class" in one step (same task as the class page).
 */
import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import BankBrowser, { type BankItem } from "@/components/teacher/BankBrowser";
import { requireRole } from "@/lib/auth";
import { libraryOptions } from "@/lib/class-work";
import { ieltsHref } from "@/lib/ielts-links";
import { lessonHref } from "@/lib/course/online";
import { loadCustomIelts } from "@/lib/ielts-custom";

export const dynamic = "force-dynamic";
export const metadata = { title: "Teaching bank", robots: { index: false } };

function typeOf(value: string, group: string): BankItem["type"] {
  if (value.startsWith("course:")) return "course";
  if (value.startsWith("lesson:")) return "lesson";
  if (value.startsWith("writing:")) return group.startsWith("Task 1") ? "task1" : "task2";
  return "speaking";
}

function hrefOf(value: string) {
  const [kind, ...rest] = value.split(":");
  const id = rest.join(":");
  if (kind === "course" || kind === "lesson") return lessonHref(id);
  return ieltsHref(kind as "writing" | "speaking", id);
}

export default async function BankPage() {
  const { supabase, profile } = await requireRole("teacher");
  await loadCustomIelts();
  const [{ data: classes }, { data: co }] = await Promise.all([
    supabase.from("classes").select("id, name, level, teacher_id").order("created_at", { ascending: false }),
    supabase.from("class_teachers").select("class_id, role").eq("teacher_id", profile.id),
  ]);
  const full = new Set((co ?? []).filter((r) => r.role === "full").map((r) => r.class_id as string));
  const mine = (classes ?? []).filter((c) => profile.role === "admin" || c.teacher_id === profile.id || full.has(c.id));
  const options = await libraryOptions(mine[0]?.level ?? "");
  const items: BankItem[] = options.map((o) => ({
    value: o.value,
    label: o.label,
    group: o.group.replace(" (this class)", ""),
    type: typeOf(o.value, o.group),
    href: hrefOf(o.value),
  }));

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-6 py-8 sm:py-10">
        <Link href="/teacher" className="text-sm font-bold text-brand-600 hover:underline">← My classes</Link>
        <header>
          <p className="eyebrow">Teaching bank</p>
          <h1 className="h1 mt-1">Find material and set it for a class</h1>
          <p className="mt-2 max-w-3xl text-ink-2">
            Every course unit, Library lesson and IELTS Writing and Speaking question on the site, {items.length} in all. Search or filter, open one to
            check it, then set it for a class in one step. Students see it on their dashboard straight away.
          </p>
        </header>
        <BankBrowser items={items} classes={mine.map((c) => ({ id: c.id, name: c.name, level: c.level }))} />
      </main>
    </>
  );
}
