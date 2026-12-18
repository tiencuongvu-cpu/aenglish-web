"use client";

import { saveConsent, withdrawConsent } from "@/app/admin/research/actions";
import { niceDate } from "@/lib/growth/dates";
import type { Consent } from "@/lib/growth/research-types";
import { stateLabel, useBusy, useFormAction } from "@/lib/use-action";

type Result = { ok?: string; error?: string } | undefined;
const STUDY: Record<string, string> = { all: "All studies", study1: "Study 1", study2: "Study 2", study3: "Study 3" };

function Withdraw({ id, name }: { id: string; name: string }) {
  const [busy, run, done] = useBusy();
  return (
    <button type="button" className="btn-soft text-rose-500" disabled={busy} onClick={() => confirm(`Withdraw ${name}'s consent? Their work leaves the research data and the export straight away.`) && run(() => withdrawConsent(id))}>
      {stateLabel(busy, done, "Withdraw", "Withdrawing…", "Withdrawn")}
    </button>
  );
}

/** Record signed consent forms, and withdraw them in one click. */
export default function ConsentPanel({ students, consents, today }: { students: { id: string; name: string; under18: boolean }[]; consents: Consent[]; today: string }) {
  const [state, submit, busy, done] = useFormAction<Result>(saveConsent, undefined, { reset: true });
  const active = consents.filter((c) => !c.withdrawn_on);
  const gone = consents.filter((c) => c.withdrawn_on);
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <form onSubmit={submit} className="card space-y-3">
        <h3 className="h2">Record a signed form</h3>
        <p className="text-sm text-mute">Only after the student (and a parent, under 18) has signed the consent form. Taking part is voluntary and never affects learning.</p>
        <label className="block">
          <span className="label">Student</span>
          <select name="student_id" className="input" required defaultValue="">
            <option value="" disabled>Choose…</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.name}{s.under18 ? " (under 18)" : ""}</option>)}
          </select>
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="label">Which study</span>
            <select name="study" className="input" defaultValue="all">
              {Object.entries(STUDY).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="label">Signed on</span>
            <input type="date" name="given_on" className="input" defaultValue={today} max={today} required />
          </label>
        </div>
        <fieldset>
          <legend className="label">Who signed</legend>
          <label className="mr-4 inline-flex items-center gap-2 text-sm"><input type="radio" name="given_by" value="student" defaultChecked /> Student (18 or over)</label>
          <label className="inline-flex items-center gap-2 text-sm"><input type="radio" name="given_by" value="student_and_parent" /> Student and parent</label>
        </fieldset>
        <label className="block"><span className="label">Notes (optional)</span><input name="notes" className="input" maxLength={1000} placeholder="e.g. paper form kept in the office file" /></label>
        <div className="flex flex-wrap items-center gap-3">
          <button className="btn btn-accent" disabled={busy}>{stateLabel(busy, done, "Record consent", "Saving…", "Recorded")}</button>
          {state?.error && <p className="text-sm font-semibold text-rose-500">{state.error}</p>}
        </div>
      </form>
      <div className="card">
        <h3 className="h2">Who has agreed</h3>
        <p className="mt-1 text-sm text-mute">{active.length} active · {gone.length} withdrawn</p>
        {active.length === 0 ? (
          <p className="mt-4 rounded-2xl border-2 border-dashed border-line p-4 text-center text-sm text-mute">Nobody yet. Once the consent form is approved, record each signed form here.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {active.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center gap-3 py-2 text-sm">
                <b className="min-w-0 flex-1">{c.name}</b>
                <span className="badge bg-sky-100">{STUDY[c.study] ?? c.study}</span>
                <span className="text-mute">{c.given_by === "student_and_parent" ? "with parent" : "self"} · {niceDate(c.given_on)}</span>
                <Withdraw id={c.id} name={c.name} />
              </li>
            ))}
          </ul>
        )}
        {gone.length > 0 && (
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer font-semibold text-mute">Withdrawn ({gone.length})</summary>
            <ul className="mt-2 space-y-1 text-mute">{gone.map((c) => <li key={c.id}>{c.name} · {STUDY[c.study] ?? c.study} · withdrawn {niceDate(c.withdrawn_on)}</li>)}</ul>
          </details>
        )}
      </div>
    </div>
  );
}
