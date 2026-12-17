"use client";

import { useState } from "react";
import { aiParentReport, saveParentReport } from "@/app/teacher/parent-report-actions";
import { stateLabel, useBusy, useFormAction } from "@/lib/use-action";

type Saved = { period: string; body: string; sent_at: string | null; sent_to: string | null };

/** Teacher: the month's report for a student's parents. AI draft, edit, save; sent only on Send. */
export default function ParentReportCard({ studentId, firstName, months, saved, parentEmail }: { studentId: string; firstName: string; months: { value: string; label: string }[]; saved: Saved[]; parentEmail: string | null }) {
  const byMonth = new Map(saved.map((r) => [r.period, r]));
  const [period, setPeriod] = useState(months[0]?.value ?? "");
  const [body, setBody] = useState(byMonth.get(period)?.body ?? "");
  const [msg, setMsg] = useState("");
  const [drafting, start, draftingDone] = useBusy();
  const [state, action, pending, done] = useFormAction(saveParentReport.bind(null, studentId), undefined);
  const sent = byMonth.get(period);

  return (
    <form onSubmit={action} className="space-y-3" data-parent-report>
      <div className="flex flex-wrap items-end gap-3">
        <label className="block">
          <span className="label">Month</span>
          <select
            className="input"
            name="period"
            value={period}
            onChange={(e) => {
              setPeriod(e.target.value);
              setBody(byMonth.get(e.target.value)?.body ?? "");
              setMsg("");
            }}
          >
            {months.map((m) => (
              <option key={m.value} value={m.value}>{m.label}{byMonth.get(m.value)?.sent_at ? " (sent)" : byMonth.get(m.value) ? " (draft)" : ""}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="btn-soft"
          disabled={drafting}
          onClick={() =>
            start(async () => {
              setMsg("");
              const r = await aiParentReport(studentId, period, body);
              if (r.text) setBody(r.text);
              setMsg(r.error ?? (r.ai === false ? "Ready-made letter from the month's numbers (the AI is busy or not set up). Edit it as you like." : "Drafted by AI from the month's saved work. Read and edit it before you send."))
            })
          }
        >
          {drafting ? "Writing…" : draftingDone ? "✓ Drafted" : body.trim() ? "✨ Improve with AI" : "✨ Draft with AI"}
        </button>
      </div>
      {sent?.sent_at && <p className="text-xs font-semibold text-lime-700">Sent to {sent.sent_to} on {new Date(sent.sent_at).toLocaleDateString("en-GB", { timeZone: "Asia/Ho_Chi_Minh" })}.</p>}
      {!sent?.sent_at && <p className="text-xs text-mute">Saved reports appear on the parent page two days after your last change, or straight away when you email them.</p>}
      {msg && <p className="text-xs text-mute">{msg}</p>}
      <textarea className="input h-72" name="body" value={body} onChange={(e) => setBody(e.target.value)} placeholder={`Press "Draft with AI" to write ${firstName}'s report for this month from their saved work, then edit it.`} />
      <div className="flex flex-wrap items-center gap-2">
        <button className="btn-ghost" name="send" value="0" disabled={pending}>Save draft</button>
        <button
          className="btn btn-accent"
          name="send"
          value="1"
          disabled={pending || !parentEmail}
          title={parentEmail ? `Send to ${parentEmail}` : "Add the parent's email first"}
          onClick={(e) => {
            if (!confirm(`Send this report to ${parentEmail}?`)) e.preventDefault();
          }}
        >
          {stateLabel(pending, done, parentEmail ? `Send to ${parentEmail}` : "Add the parent's email to send", "Working…", "Done")}
        </button>
      </div>
      {state?.ok && <p className="text-sm font-semibold text-lime-700" role="status">{state.ok}</p>}
      {state?.error && <p className="text-sm font-semibold text-rose-500" role="alert">{state.error}</p>}
    </form>
  );
}
