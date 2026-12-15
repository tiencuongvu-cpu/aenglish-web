import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmButton from "@/components/ConfirmButton";
import { IeltsJsonForm, IeltsTextForm, type TextField } from "@/components/admin/IeltsEditForms";
import { requireRole } from "@/lib/auth";
import { fmtDate } from "@/lib/format";
import { itemWarnings } from "@/lib/ielts-gen/generate";
import { KIND_LABEL, kindOfId, schemaFor } from "@/lib/ielts-gen/schemas";
import { deleteIeltsItem, saveIeltsJson, saveIeltsText, setIeltsPublished } from "../../ielts-actions";
import ActionForm from "@/components/ActionForm";

export const metadata = { title: "IELTS question" };

type Item = Record<string, unknown> & { title: string };

export default async function IeltsItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireRole("admin");
  const { data: row } = await supabase.from("ielts_items").select("*").eq("id", id).maybeSingle();
  const kind = kindOfId(id);
  if (!row || !kind) notFound();
  const item = row.data as Item;
  const valid = schemaFor(kind).safeParse(item).success;
  const warnings = itemWarnings(item);
  const href = kind.startsWith("t") ? `/writing/${id}` : `/speaking/${id}`;

  const fields: TextField[] = [{ key: "title", label: "Title in lists", value: item.title }];
  if (kind === "t1" || kind === "t2") {
    fields.push({ key: "prompt", label: "The question", value: String(item.prompt ?? ""), rows: 4 });
    const samples = (item.samples ?? []) as { approach: string; text: string }[];
    samples.forEach((s, i) => fields.push({ key: `samples.${i}.text`, label: `Band 9 answer ${i + 1}: ${s.approach}`, value: s.text, rows: 12 }));
  } else if (kind === "p1") {
    ((item.questions ?? []) as { q: string; sample: string; sample2: string }[]).forEach((q, i) => {
      fields.push({ key: `questions.${i}.q`, label: `Question ${i + 1}`, value: q.q });
      fields.push({ key: `questions.${i}.sample`, label: `Question ${i + 1}: Band 9 answer 1`, value: q.sample, rows: 3 });
      fields.push({ key: `questions.${i}.sample2`, label: `Question ${i + 1}: Band 9 answer 2`, value: q.sample2, rows: 3 });
    });
  } else {
    fields.push({ key: "cue", label: "Cue card", value: String(item.cue ?? "") });
    ((item.points ?? []) as string[]).forEach((p, i) => fields.push({ key: `points.${i}`, label: `You should say (${i + 1})`, value: p }));
    fields.push({ key: "explain", label: "And explain…", value: String(item.explain ?? "") });
    ((item.samples ?? []) as { approach: string; text: string }[]).forEach((s, i) => fields.push({ key: `samples.${i}.text`, label: `Band 9 long turn ${i + 1}: ${s.approach}`, value: s.text, rows: 10 }));
    ((item.part3 ?? []) as { q: string }[]).forEach((q, i) => fields.push({ key: `part3.${i}.q`, label: `Part 3 question ${i + 1}`, value: q.q }));
  }

  return (
    <>
      <div>
        <p><Link href="/admin/ielts" className="text-sm font-bold text-mute hover:text-ink">← IELTS questions</Link></p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="badge bg-sky-100">{KIND_LABEL[kind]}</span>
          <span className={`badge ${row.published ? "bg-lime-300" : "bg-butter-300"}`}>{row.published ? `On the website since ${fmtDate(row.published_at)}` : "Draft: students cannot see it"}</span>
        </div>
        <h1 className="h1 mt-2">{item.title}</h1>
      </div>

      <section className="card-pop flex flex-wrap items-center gap-3">
        <Link href={href} className="btn btn-white">👀 See it as students will</Link>
        <ActionForm action={setIeltsPublished.bind(null, id, !row.published)}>
          <button className={row.published ? "btn-ghost" : "btn btn-accent"} disabled={!valid && !row.published}>{row.published ? "Take it off the website" : "✅ Publish"}</button>
        </ActionForm>
        <p className="text-sm text-mute">{row.published ? "Students see it on the practice pages and teachers can set it as a class task." : "Check it first: open the preview, read the answers and the notes."}</p>
      </section>

      {warnings.length > 0 && (
        <section className="rounded-3xl border-2 border-ink bg-butter-100 p-5">
          <h2 className="font-display text-xl font-bold">Please check ({warnings.length})</h2>
          <p className="text-sm text-mute">These do not stop you publishing, but they are worth a look.</p>
          <ul className="mt-2 ml-5 list-disc text-sm">
            {warnings.slice(0, 15).map((w) => <li key={w}>{w}</li>)}
          </ul>
        </section>
      )}

      <section className="card space-y-4">
        <h2 className="h2">Edit the texts</h2>
        <IeltsTextForm action={saveIeltsText.bind(null, id)} fields={fields} />
      </section>

      <details className="card">
        <summary className="cursor-pointer font-display text-xl font-bold">Edit everything (advanced)</summary>
        <p className="mt-2 text-sm text-mute">Every part of the question, including chart data, plan, examiner notes and Language to remember. Keep the same shape; the website checks it before saving.</p>
        <div className="mt-4">
          <IeltsJsonForm action={saveIeltsJson.bind(null, id)} json={JSON.stringify({ ...item, id: undefined }, null, 2)} />
        </div>
      </details>

      {row.source_note && (
        <details className="card">
          <summary className="cursor-pointer font-bold">What you gave the AI</summary>
          <p className="mt-3 text-sm whitespace-pre-wrap text-mute">{row.source_note}</p>
        </details>
      )}

      <div className="flex justify-end">
        <ActionForm action={deleteIeltsItem.bind(null, id)}>
          <ConfirmButton message="Delete this question for good? Students' feedback pages for it will stop opening. If students have used it, choose 'Take it off the website' instead.">Delete question</ConfirmButton>
        </ActionForm>
      </div>
    </>
  );
}
