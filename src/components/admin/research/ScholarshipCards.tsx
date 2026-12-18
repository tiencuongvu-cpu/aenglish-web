"use client";

import { useState } from "react";
import { deleteScholarship, saveScholarship, setScholarshipStatus, toggleScholarshipDoc } from "@/app/admin/research/actions";
import { daysUntil, niceDate } from "@/lib/growth/dates";
import { SCH_STATUS_LABEL, SCH_STATUS_STYLE, type Scholarship } from "@/lib/growth/scholarship-status";
import { stateLabel, useBusy, useFormAction } from "@/lib/use-action";

type Result = { ok?: string; error?: string } | undefined;
const FLOW: Scholarship["status"][] = ["watching", "preparing", "submitted", "interview", "offer", "accepted", "declined", "skipped"];

export function ScholarshipForm({ s, onDone }: { s?: Scholarship; onDone?: () => void }) {
  const [state, submit, busy, done] = useFormAction<Result>(
    async (p, fd) => {
      const r = await saveScholarship(p, fd);
      if (!r?.error) onDone?.();
      return r;
    },
    undefined,
    { reset: !s },
  );
  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-6">
      {s && <input type="hidden" name="id" value={s.id} />}
      <label className="sm:col-span-3"><span className="label">Scholarship</span><input name="name" className="input" required maxLength={120} defaultValue={s?.name} /></label>
      <label className="sm:col-span-2"><span className="label">Country</span><input name="country" className="input" maxLength={80} defaultValue={s?.country ?? ""} /></label>
      <label className="sm:col-span-1">
        <span className="label">Degree</span>
        <select name="degree" className="input" defaultValue={s?.degree ?? "master"}>
          <option value="master">Master&apos;s</option>
          <option value="phd">PhD</option>
          <option value="either">Either</option>
        </select>
      </label>
      <label className="sm:col-span-2"><span className="label">Round opens</span><input type="date" name="opens_on" className="input" defaultValue={s?.opens_on ?? ""} /></label>
      <label className="sm:col-span-2"><span className="label">Round closes</span><input type="date" name="closes_on" className="input" defaultValue={s?.closes_on ?? ""} /></label>
      <label className="sm:col-span-2"><span className="label">Study starts</span><input name="intake" className="input" maxLength={80} defaultValue={s?.intake ?? ""} /></label>
      <label className="sm:col-span-6"><span className="label">Main conditions</span><textarea name="requirements" className="input min-h-16" maxLength={2000} defaultValue={s?.requirements ?? ""} /></label>
      <label className="sm:col-span-3">
        <span className="label">Documents to prepare (one per line; [x] = ready)</span>
        <textarea name="checklist" className="input min-h-28" maxLength={6000} defaultValue={(s?.checklist ?? []).map((i) => `${i.done ? "[x] " : ""}${i.text}`).join("\n")} />
      </label>
      <div className="space-y-3 sm:col-span-3">
        <label className="block"><span className="label">Official page</span><input name="link" type="url" className="input" maxLength={500} defaultValue={s?.link ?? ""} placeholder="https://" /></label>
        <label className="block"><span className="label">Notes</span><textarea name="notes" className="input min-h-16" maxLength={2000} defaultValue={s?.notes ?? ""} /></label>
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-6">
        <button className="btn btn-accent" disabled={busy}>{stateLabel(busy, done, s ? "Save changes" : "Add scholarship", "Saving…", s ? "Saved" : "Added")}</button>
        {s && onDone && <button type="button" className="btn-ghost" onClick={onDone}>Cancel</button>}
        {state?.error && <p className="text-sm font-semibold text-rose-500">{state.error}</p>}
      </div>
    </form>
  );
}

function Card({ s, today }: { s: Scholarship; today: string }) {
  const [editing, setEditing] = useState(false);
  const [busy, run] = useBusy();
  const ready = s.checklist.filter((i) => i.done).length;
  const pct = s.checklist.length ? Math.round((ready / s.checklist.length) * 100) : 0;
  const left = s.closes_on ? daysUntil(s.closes_on, today) : null;
  const live = !["declined", "skipped", "accepted"].includes(s.status);
  if (editing) return <article className="card bg-butter-100 lg:col-span-2"><ScholarshipForm s={s} onDone={() => setEditing(false)} /></article>;
  return (
    <article id={`s-${s.id}`} className={`card card-pop scroll-mt-28 ${busy ? "opacity-60" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow">{s.country} · {s.degree === "phd" ? "PhD" : s.degree === "either" ? "Master's or PhD" : "Master's"}</p>
          <h3 className="mt-1 font-display text-2xl font-bold">{s.name}</h3>
        </div>
        <select
          aria-label="Status"
          value={s.status}
          disabled={busy}
          onChange={(e) => run(() => setScholarshipStatus(s.id, e.target.value as Scholarship["status"]))}
          className={`rounded-full border-2 border-ink px-2 py-1 text-xs font-bold ${SCH_STATUS_STYLE[s.status]}`}
        >
          {FLOW.map((f) => <option key={f} value={f}>{SCH_STATUS_LABEL[f]}</option>)}
        </select>
      </div>
      <ol className="mt-4 flex items-center gap-1" aria-label="Where this application stands">
        {FLOW.slice(0, 6).map((f, i) => {
          const at = FLOW.indexOf(s.status);
          return <li key={f} title={SCH_STATUS_LABEL[f]} className={`h-2 flex-1 rounded-full ${at >= i && at < 6 ? "bg-brand-600" : "bg-line"}`} />;
        })}
      </ol>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div><dt className="text-mute">Round</dt><dd className="font-semibold">{s.opens_on ? niceDate(s.opens_on) : "?"} → {s.closes_on ? niceDate(s.closes_on) : "?"}</dd></div>
        <div>
          <dt className="text-mute">Deadline</dt>
          <dd className={`font-bold ${left !== null && live && left < 0 ? "text-mute" : left !== null && live && left <= 30 ? "text-rose-500" : ""}`}>
            {left === null ? "Not set" : left < 0 ? "Round closed" : left === 0 ? "Today" : `${left} days left`}
          </dd>
        </div>
        {s.intake && <div className="col-span-2"><dt className="text-mute">Study starts</dt><dd className="font-semibold">{s.intake}</dd></div>}
      </dl>
      {s.requirements && <p className="mt-3 text-sm text-ink-2">{s.requirements}</p>}
      {s.checklist.length > 0 && (
        <div className="mt-4">
          <p className="flex items-center justify-between text-sm font-bold"><span>Documents ready</span><span>{ready}/{s.checklist.length}</span></p>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-line"><div className="h-full bg-lime-500" style={{ width: `${pct}%` }} /></div>
          <ul className="mt-3 space-y-1.5">
            {s.checklist.map((c, i) => (
              <li key={i}>
                <label className="flex items-start gap-2 text-sm">
                  <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--color-lime-500)]" checked={c.done} disabled={busy} onChange={() => run(() => toggleScholarshipDoc(s.id, i))} />
                  <span className={c.done ? "text-mute line-through" : ""}>{c.text}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
      {s.notes && <p className="mt-3 rounded-xl bg-paper-2 p-2 text-xs text-mute">{s.notes}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {s.link && <a href={s.link} target="_blank" rel="noopener noreferrer" className="btn-soft">Official page ↗</a>}
        <button type="button" className="btn-soft" onClick={() => setEditing(true)}>Edit</button>
        <button type="button" className="btn-soft text-rose-500" disabled={busy} onClick={() => confirm(`Delete ${s.name}?`) && run(() => deleteScholarship(s.id))}>Delete</button>
      </div>
    </article>
  );
}

export default function ScholarshipCards({ items, today }: { items: Scholarship[]; today: string }) {
  return <div className="grid gap-6 lg:grid-cols-2">{items.map((s) => <Card key={s.id} s={s} today={today} />)}</div>;
}
