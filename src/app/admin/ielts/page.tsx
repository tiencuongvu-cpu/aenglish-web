import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { fmtDate } from "@/lib/format";
import { KIND_LABEL, kindOfId } from "@/lib/ielts-gen/schemas";
import { PART1, PART2 } from "@/lib/speaking";
import { TASK1, TASK2 } from "@/lib/writing";

export const metadata = { title: "IELTS questions" };

type Row = { id: string; kind: string; title: string; published: boolean; created_at: string; published_at: string | null };

export default async function AdminIelts({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  const { supabase } = await requireRole("admin");
  const { deleted } = await searchParams;
  const { data, error } = await supabase.from("ielts_items").select("id, kind, title, published, created_at, published_at").order("created_at", { ascending: false }).limit(300);
  const rows = (data ?? []) as Row[];
  const missingTable = !!error && /relation|does not exist|schema cache/i.test(error.message);
  const base = { t1: TASK1.filter((p) => !p.id.includes("-x-")).length, t2: TASK2.filter((p) => !p.id.includes("-x-")).length, p1: PART1.filter((s) => !s.id.includes("-x-")).length, p2: PART2.filter((s) => !s.id.includes("-x-")).length };
  const href = (r: Row) => (r.kind === "writing" ? `/writing/${r.id}` : `/speaking/${r.id}`);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">IELTS Writing & Speaking</p>
          <h1 className="h1 mt-2">IELTS questions</h1>
          <p className="mt-2 max-w-2xl text-mute">
            Questions you add appear on the <Link className="font-semibold underline" href="/writing">Writing</Link> and <Link className="font-semibold underline" href="/speaking">Speaking</Link> pages after the built-in ones, with the same plan, Band 9 answers, notes, marking and class tasks.
          </p>
        </div>
        <Link href="/admin/ielts/new" className="btn btn-accent">✨ Add a question with AI</Link>
      </div>
      {deleted && <p className="rounded-2xl bg-lime-100 p-3 text-sm font-semibold">The question was deleted.</p>}
      {missingTable && (
        <p className="rounded-2xl border-2 border-ink bg-butter-300 p-4 text-sm">
          <b>One step first:</b> run <code>supabase/migrations/009-ielts-items-and-class-work.sql</code> in Supabase (SQL Editor). Until then, new questions cannot be saved.
        </p>
      )}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(Object.keys(KIND_LABEL) as (keyof typeof KIND_LABEL)[]).map((k) => (
          <div key={k} className="rounded-3xl border border-line bg-white p-4">
            <p className="text-sm font-bold text-mute">{KIND_LABEL[k]}</p>
            <p className="font-display text-3xl font-bold">{base[k] + rows.filter((r) => r.published && kindOfId(r.id) === k).length}</p>
            <p className="text-xs text-mute">{base[k]} built-in + {rows.filter((r) => r.published && kindOfId(r.id) === k).length} yours</p>
          </div>
        ))}
      </div>
      <section className="card">
        <h2 className="h2">Your questions</h2>
        <ul className="mt-4 divide-y divide-line">
          {rows.map((r) => {
            const k = kindOfId(r.id);
            return (
              <li key={r.id} className="flex flex-wrap items-center gap-3 py-3">
                <span className={`badge ${r.kind === "writing" ? "bg-sky-100" : "bg-lilac-100"}`}>{k ? KIND_LABEL[k] : r.kind}</span>
                <Link href={`/admin/ielts/${r.id}`} className="min-w-0 flex-1 font-bold hover:text-brand-700">{r.title}</Link>
                <span className={`badge ${r.published ? "bg-lime-300" : "bg-butter-300"}`}>{r.published ? "On the website" : "Draft"}</span>
                <span className="text-sm text-mute">{fmtDate(r.published_at ?? r.created_at)}</span>
                <Link href={href(r)} className="btn-soft">View</Link>
              </li>
            );
          })}
          {!rows.length && <li className="py-3 text-mute">No questions added yet. Press “Add a question with AI” to start.</li>}
        </ul>
      </section>
    </>
  );
}
