"use client";

import { useMemo, useState } from "react";
import { stateLabel, useFormAction } from "@/lib/use-action";

type State = { ok?: string; error?: string } | undefined;
type Action = (prev: State, formData: FormData) => Promise<State>;

export function AddStudentForm({ action }: { action: Action }) {
  const [state, formAction, pending, done] = useFormAction(action, undefined, { reset: true });
  return (
    <form onSubmit={formAction} className="grid gap-3 sm:grid-cols-2 sm:items-end lg:grid-cols-5">
      <div>
        <label className="label">Full name</label>
        <input className="input" name="full_name" required />
      </div>
      <div>
        <label className="label">Username</label>
        <input className="input" name="username" placeholder="e.g. lan.nguyen" required />
      </div>
      <div>
        <label className="label">Password (6+ characters)</label>
        <input className="input" name="password" required minLength={6} />
      </div>
      <div>
        <label className="label">Email (for tasks)</label>
        <input className="input" name="contact_email" type="email" inputMode="email" autoComplete="off" maxLength={254} placeholder="Optional" />
      </div>
      <button className="btn" disabled={pending}>{stateLabel(pending, done, "Add student", "Adding…", "Added")}</button>
      {state?.ok && <p className="text-sm font-semibold text-lime-700 sm:col-span-2 lg:col-span-5">{state.ok}</p>}
      {state?.error && <p className="text-sm font-semibold text-rose-500 sm:col-span-2 lg:col-span-5">{state.error}</p>}
    </form>
  );
}

export function ImportStudentsForm({ action }: { action: Action }) {
  const [state, formAction, pending, done] = useFormAction(action, undefined, { reset: true });
  return (
    <form onSubmit={formAction} className="space-y-2">
      <label className="label">
        Add many students at once: one per line, <code className="rounded bg-paper-2 px-1">Full name,username,password,email</code> (the email is optional; you can paste from a CSV file)
      </label>
      <textarea className="input h-28 font-mono text-sm" name="csv" placeholder={"Nguyễn Thị Lan,lan.nguyen,lan12345,lan.nguyen@gmail.com\nTrần Minh Đức,duc.tran,duc12345"} />
      <button className="btn-ghost" disabled={pending}>{stateLabel(pending, done, "Import list", "Importing…", "Imported")}</button>
      {state?.ok && <p className="text-sm font-semibold text-lime-700">{state.ok}</p>}
      {state?.error && <p className="text-sm font-semibold text-rose-500">{state.error}</p>}
    </form>
  );
}

export type Candidate = { id: string; full_name: string; username: string | null; classes: string[]; hint?: string };

/** Strip Vietnamese accents so "thang" finds "Thắng". */
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();

/** Class page: tick existing student accounts (not in this class yet) and add them in one go. */
export function PickStudentsForm({ action, candidates, more }: { action: Action; candidates: Candidate[]; more: boolean }) {
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [q, setQ] = useState("");
  const [onlyFree, setOnlyFree] = useState(false);
  const [state, formAction, pending, done] = useFormAction(action, undefined, { reset: true });
  // Clear the ticks once students were added (adjusting state when the result changes).
  const [seen, setSeen] = useState(state);
  if (state !== seen) {
    setSeen(state);
    if (state?.ok) setPicked(new Set());
  }

  const shown = useMemo(() => {
    const words = fold(q).split(/\s+/).filter(Boolean);
    return candidates.filter((c) => (!onlyFree || !c.classes.length) && words.every((w) => fold(`${c.full_name} ${c.username ?? ""} ${c.classes.join(" ")}`).includes(w)));
  }, [candidates, q, onlyFree]);
  const toggle = (id: string, on: boolean) =>
    setPicked((cur) => {
      const next = new Set(cur);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  const allShown = shown.length > 0 && shown.every((c) => picked.has(c.id));

  return (
    <form onSubmit={formAction} className="space-y-3">
      <div>
        <p className="font-display text-lg font-bold">Pick from your students</p>
        <p className="text-sm text-mute">Students who already have an account on the website and are not in this class yet. Search, tick, then add them.</p>
      </div>
      {candidates.length ? (
        <>
          <div className="flex flex-wrap items-end gap-3">
            <div className="min-w-0 flex-1">
              <label className="label" htmlFor="pick-q">Search by name, username or class</label>
              <input id="pick-q" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Linh, minhanh, Speaking Club" />
            </div>
            <label className="flex items-center gap-2 pb-2 text-sm font-semibold">
              <input type="checkbox" className="h-4 w-4" checked={onlyFree} onChange={(e) => setOnlyFree(e.target.checked)} /> Only students with no class
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <label className="flex items-center gap-2 font-semibold">
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={allShown}
                disabled={!shown.length}
                onChange={(e) =>
                  setPicked((cur) => {
                    const next = new Set(cur);
                    for (const c of shown) {
                      if (e.target.checked) next.add(c.id);
                      else next.delete(c.id);
                    }
                    return next;
                  })
                }
              />
              Tick all shown ({shown.length})
            </label>
            <span className="text-mute">{picked.size} ticked</span>
          </div>
          <ul className="max-h-80 divide-y divide-line overflow-y-auto rounded-2xl border border-line bg-white" aria-label="Students you can add">
            {shown.map((c) => (
              <li key={c.id}>
                <label className="flex cursor-pointer items-center gap-3 px-3 py-2 hover:bg-paper-2">
                  <input type="checkbox" className="h-4 w-4 shrink-0" checked={picked.has(c.id)} onChange={(e) => toggle(c.id, e.target.checked)} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold">{c.full_name}</span>
                    <span className="block truncate text-xs text-mute">
                      {c.username ? `@${c.username}` : `email sign-in${c.hint ? ` (${c.hint})` : ""}`} · {c.classes.length ? c.classes.join(", ") : "no class yet"}
                    </span>
                  </span>
                </label>
              </li>
            ))}
            {!shown.length && <li className="px-3 py-3 text-sm text-mute">No student matches this search.</li>}
          </ul>
          {more && <p className="text-xs text-mute">Showing the newest 500 student accounts. For anyone else, add them by username under “New student”.</p>}
          {[...picked].map((id) => (
            <input key={id} type="hidden" name="student_id" value={id} />
          ))}
          <button className="btn" disabled={pending || !picked.size}>
            {stateLabel(pending, done, `Add selected to this class${picked.size ? ` (${picked.size})` : ""}`, "Adding…", "Added")}
          </button>
        </>
      ) : (
        <p className="rounded-2xl bg-white p-3 text-sm text-mute">Every active student account is already in this class, or there are none yet. Add a new student below.</p>
      )}
      {state?.ok && <p className="text-sm font-semibold text-lime-700">{state.ok}</p>}
      {state?.error && <p className="text-sm font-semibold text-rose-500">{state.error}</p>}
    </form>
  );
}
