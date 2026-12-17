"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { assignFromBank } from "@/app/teacher/class-work-actions";
import { stateLabel, useFormAction } from "@/lib/use-action";

export type BankItem = { value: string; label: string; group: string; type: "course" | "lesson" | "task1" | "task2" | "speaking"; href: string };
type Cls = { id: string; name: string; level: string };

const TYPES: [BankItem["type"] | "all", string][] = [
  ["all", "Everything"],
  ["course", "Course units"],
  ["lesson", "Library lessons"],
  ["task1", "Writing Task 1"],
  ["task2", "Writing Task 2"],
  ["speaking", "Speaking"],
];
const PAGE = 40;

/** Search, filter and set any bank item for one of the teacher's classes. */
export default function BankBrowser({ items, classes }: { items: BankItem[]; classes: Cls[] }) {
  const [type, setType] = useState<BankItem["type"] | "all">("all");
  const [group, setGroup] = useState("");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<string | null>(null);

  const ofType = useMemo(() => items.filter((i) => type === "all" || i.type === type), [items, type]);
  const groups = useMemo(() => [...new Set(ofType.map((i) => i.group))], [ofType]);
  const list = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return ofType.filter((i) => (!group || i.group === group) && words.every((w) => `${i.label} ${i.group}`.toLowerCase().includes(w)));
  }, [ofType, group, q]);

  return (
    <div className="space-y-4" data-bank>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Kind of material">
        {TYPES.map(([t, label]) => (
          <button
            key={t}
            type="button"
            aria-pressed={type === t}
            onClick={() => {
              setType(t);
              setGroup("");
              setShown(PAGE);
            }}
            className={`chip ${type === t ? "bg-ink text-paper" : "bg-white hover:bg-butter-100"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
        <label className="block">
          <span className="label">Search</span>
          <input className="input mt-1" type="search" value={q} placeholder="e.g. climate, bar chart, hometown, past simple" onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} />
        </label>
        <label className="block">
          <span className="label">Level or section</span>
          <select className="input mt-1" value={group} onChange={(e) => { setGroup(e.target.value); setShown(PAGE); }}>
            <option value="">All ({ofType.length})</option>
            {groups.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="text-sm font-semibold text-mute" role="status">{list.length} found</p>

      <ul className="divide-y divide-ink/10 rounded-2xl border-2 border-ink bg-white">
        {list.slice(0, shown).map((i) => (
          <li key={i.value} className="p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-semibold">{i.label}</p>
                <p className="text-xs text-mute">{i.group}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Link href={i.href} target="_blank" className="btn-ghost text-sm">Open</Link>
                {classes.length > 0 && (
                  <button type="button" className="btn-soft text-sm" aria-expanded={open === i.value} onClick={() => setOpen(open === i.value ? null : i.value)}>
                    Set for a class
                  </button>
                )}
              </div>
            </div>
            {open === i.value && <SetForm item={i} classes={classes} />}
          </li>
        ))}
        {list.length === 0 && <li className="p-4 text-mute">Nothing matches. Try fewer words or another kind.</li>}
      </ul>
      {list.length > shown && (
        <button type="button" className="btn-ghost" onClick={() => setShown(shown + PAGE)}>Show {Math.min(PAGE, list.length - shown)} more</button>
      )}
      {classes.length === 0 && <p className="text-sm text-mute">You can browse everything here. To set work you need a class of your own, or full rights in one.</p>}
    </div>
  );
}

function SetForm({ item, classes }: { item: BankItem; classes: Cls[] }) {
  const [state, action, pending, done] = useFormAction(assignFromBank, undefined);
  const lesson = item.type === "course" || item.type === "lesson";
  return (
    <form onSubmit={action} className="mt-3 grid gap-3 rounded-xl bg-paper p-3 sm:grid-cols-[1.4fr_1fr_auto] sm:items-end" data-bank-set>
      <input type="hidden" name="item" value={item.value} />
      <label className="block">
        <span className="label">Class</span>
        <select name="class_id" className="input mt-1" required defaultValue={classes.length === 1 ? classes[0].id : ""}>
          {classes.length > 1 && <option value="">Choose a class</option>}
          {classes.map((c) => (
            <option key={c.id} value={c.id}>{c.name} ({c.level})</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="label">Deadline (optional)</span>
        <input name="due_at" type="datetime-local" className="input mt-1" />
      </label>
      {lesson && <input type="hidden" name="max_score" value="10" />}
      <button className="btn btn-accent" disabled={pending}>{stateLabel(pending, done, "Set this task", "Setting…", "Set")}</button>
      <label className="flex items-center gap-2 text-sm font-semibold sm:col-span-3">
        <input type="checkbox" name="email" className="h-4 w-4" /> Also email the students
      </label>
      {state?.ok && <p className="text-sm font-semibold text-lime-700 sm:col-span-3" role="status">{state.ok}</p>}
      {state?.error && <p className="text-sm font-semibold text-rose-500 sm:col-span-3" role="alert">{state.error}</p>}
    </form>
  );
}
