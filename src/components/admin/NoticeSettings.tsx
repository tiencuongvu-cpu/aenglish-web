"use client";

import { noticeAction, saveNotices } from "@/app/admin/notice-actions";
import type { NoticeConfig } from "@/lib/notices";
import { stateLabel, useFormAction } from "@/lib/use-action";

type Result = { ok?: string; error?: string } | undefined;

const KINDS: [keyof NoticeConfig, string, string][] = [
  ["homework", "Late homework", "A class task is past its due date and not handed in (sent once, up to 7 days late)."],
  ["fees", "Fees", "A fee is due soon, and once more if it becomes overdue (not if a teacher reminded them in the last 3 days)."],
  ["reports", "New monthly report", "The teacher wrote a monthly report and has not emailed it: two days after their last change the parent gets a short note with the private page link."],
  ["classes", "Lesson starts soon", "A class lesson on the timetable starts within 3 hours (the 7 PM run also covers lessons up to 10 AM the next morning): the student gets the time and the lesson page link."],
];

/** Admin > Email notices: the switches, and the test and send buttons. */
export default function NoticeSettings({ initial, ready }: { initial: NoticeConfig; ready: boolean }) {
  const [state, submit, busy, done] = useFormAction<Result>(saveNotices, undefined);
  const [test, runTest, testing, tested] = useFormAction<Result>(noticeAction, undefined);
  const [sendR, runSend, sending, sentDone] = useFormAction<Result>(noticeAction, undefined);
  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <form onSubmit={submit} className="card space-y-4" data-notice-settings>
        <label className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-lime-100 p-4">
          <input type="checkbox" name="enabled" defaultChecked={initial.enabled} disabled={!ready} className="mt-1 h-5 w-5" />
          <span>
            <b>Send automatic email notices</b>
            <span className="block text-sm text-mute">Once an hour from 8 AM to 8 PM (Vietnam time). Each notice goes out only once.</span>
          </span>
        </label>
        <fieldset className="space-y-3">
          <legend className="label">Which notices</legend>
          {KINDS.map(([k, label, help]) => (
            <label key={k} className="flex items-start gap-3">
              <input type="checkbox" name={k} defaultChecked={initial[k] as boolean} className="mt-1 h-4 w-4" />
              <span>
                <b>{label}</b>
                <span className="block text-sm text-mute">{help}</span>
              </span>
            </label>
          ))}
          <label className="flex items-start gap-3">
            <input type="checkbox" name="parents" defaultChecked={initial.parents} className="mt-1 h-4 w-4" />
            <span>
              <b>Also email parents</b>
              <span className="block text-sm text-mute">Only parents with an email and a private parent link (set on the student&apos;s page), so every email has a stop link. Emails to parents are in English and Vietnamese.</span>
            </span>
          </label>
        </fieldset>
        <label className="block">
          <span className="label">Fee reminder: days before the due date</span>
          <select name="feeDaysBefore" defaultValue={String(initial.feeDaysBefore)} className="input mt-1 w-32">
            {[1, 2, 3, 5, 7].map((d) => (
              <option key={d} value={d}>{d} {d === 1 ? "day" : "days"}</option>
            ))}
          </select>
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <button className="btn" disabled={busy || !ready}>{stateLabel(busy, done, "Save", "Saving", "Saved")}</button>
          {state?.ok && <span className="text-sm font-semibold text-lime-700">{state.ok}</span>}
          {state?.error && <span className="text-sm font-semibold text-rose-600">{state.error}</span>}
        </div>
      </form>
      <div className="card space-y-3" data-notice-actions>
        <h2 className="h2">Try it first</h2>
        <form onSubmit={runTest} className="space-y-2">
          <p className="text-sm text-mute">Send yourself one example of every notice (with a made-up student) to see how they look. Nothing goes to students or parents.</p>
          <button name="do" value="test" className="btn-soft" disabled={testing}>{stateLabel(testing, tested, "Send a test to me", "Sending", "Sent")}</button>
          {test?.ok && <p className="text-sm font-semibold text-lime-700">{test.ok}</p>}
          {test?.error && <p className="text-sm font-semibold text-rose-600">{test.error}</p>}
        </form>
        <form onSubmit={runSend} className="space-y-2 border-t border-line pt-3">
          <p className="text-sm text-mute">Don&apos;t want to wait for the next hour? Send the notices listed below now.</p>
          <button name="do" value="send" className="btn-ghost" disabled={sending || !ready || !initial.enabled}>{stateLabel(sending, sentDone, "Send due notices now", "Sending", "Sent")}</button>
          {!initial.enabled && <p className="text-xs text-mute">Switch notices on and save first.</p>}
          {sendR?.ok && <p className="text-sm font-semibold text-lime-700">{sendR.ok}</p>}
          {sendR?.error && <p className="text-sm font-semibold text-rose-600">{sendR.error}</p>}
        </form>
      </div>
    </div>
  );
}
