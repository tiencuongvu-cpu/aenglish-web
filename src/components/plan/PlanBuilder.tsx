"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { makePlan, PLAN_KEY, SKILL_LABEL, type Plan, type PlanInput, type Skill } from "@/lib/study-plan";

const BANDS = [3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
const DONE_KEY = "aenglish.plan.done.v1";
const DAY = 86_400_000;

function weeksUntil(date: string) {
  const t = new Date(`${date}T00:00:00+07:00`).getTime();
  return Math.max(1, Math.ceil((t - Date.now()) / (7 * DAY)));
}

/** Make, show and tick off a week-by-week study plan. Kept on this device. */
export default function PlanBuilder({ levelBand }: { levelBand: number | null }) {
  const [plan, setPlan] = useState<Plan | null | undefined>(undefined);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [editing, setEditing] = useState(false);
  const defaultDate = new Date(Date.now() + 12 * 7 * DAY).toISOString().slice(0, 10);
  const [form, setForm] = useState({ now: levelBand ?? 5, target: 6.5, date: defaultDate, hours: 8, weak: "none" as Skill | "none" });

  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem(PLAN_KEY) ?? "null") as (Plan & { date?: string }) | null;
      setPlan(p);
      setDone(JSON.parse(localStorage.getItem(DONE_KEY) ?? "{}"));
      if (p) setForm((f) => ({ ...f, now: p.input.now, target: p.input.target, hours: p.input.hours, weak: p.input.weak, date: p.date ?? f.date }));
    } catch {
      setPlan(null);
    }
  }, []);

  function build(e: React.FormEvent) {
    e.preventDefault();
    const input: PlanInput = { now: form.now, target: form.target, weeks: weeksUntil(form.date), hours: form.hours, weak: form.weak };
    const p = { ...makePlan(input), date: form.date };
    localStorage.setItem(PLAN_KEY, JSON.stringify(p));
    localStorage.setItem(DONE_KEY, "{}");
    setPlan(p);
    setDone({});
    setEditing(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggle(key: string) {
    const next = { ...done, [key]: !done[key] };
    if (!next[key]) delete next[key];
    setDone(next);
    localStorage.setItem(DONE_KEY, JSON.stringify(next));
  }

  if (plan === undefined) return <p className="py-10 text-center font-semibold text-mute">Opening your plan…</p>;

  if (!plan || editing)
    return (
      <form onSubmit={build} className="card-pop grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
        <label className="block">
          <span className="label">My band now (a guess is fine)</span>
          <select className="input" value={form.now} onChange={(e) => setForm({ ...form, now: Number(e.target.value) })}>
            {BANDS.slice(0, -1).map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          {levelBand != null && <span className="mt-1 block text-xs text-mute">Your level check suggests about {levelBand}.</span>}
          {levelBand == null && <span className="mt-1 block text-xs text-mute">Not sure? <Link href="/level-test" className="underline">Do the free level check</Link> or a <Link href="/tests" className="underline">full test</Link>.</span>}
        </label>
        <label className="block">
          <span className="label">My target band</span>
          <select className="input" value={form.target} onChange={(e) => setForm({ ...form, target: Number(e.target.value) })}>
            {BANDS.filter((b) => b >= 4.5).map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="label">My exam date (or the date I want to be ready)</span>
          <input type="date" className="input" value={form.date} min={new Date(Date.now() + DAY).toISOString().slice(0, 10)} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
        </label>
        <label className="block">
          <span className="label">Hours I can study each week</span>
          <input type="number" className="input" min={2} max={30} value={form.hours} onChange={(e) => setForm({ ...form, hours: Number(e.target.value) || 2 })} />
        </label>
        <label className="block sm:col-span-2">
          <span className="label">My weakest skill</span>
          <select className="input" value={form.weak} onChange={(e) => setForm({ ...form, weak: e.target.value as Skill | "none" })}>
            <option value="none">Not sure / all about the same</option>
            {(Object.keys(SKILL_LABEL) as Skill[]).map((s) => <option key={s} value={s}>{SKILL_LABEL[s]}</option>)}
          </select>
        </label>
        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <button className="btn btn-accent btn-lg">{plan ? "Make a new plan" : "Make my plan"}</button>
          {plan && <button type="button" className="btn-ghost" onClick={() => setEditing(false)}>Cancel</button>}
        </div>
        {plan && <p className="text-sm text-mute sm:col-span-2">A new plan replaces the old one and clears its ticks.</p>}
      </form>
    );

  const thisWeek = Math.min(plan.weeks.length, Math.floor((Date.now() - new Date(plan.createdAt).getTime()) / (7 * DAY)) + 1);
  const total = plan.weeks.reduce((s, w) => s + w.tasks.length, 0);
  const ticked = Object.keys(done).length;
  const tone = plan.verdict === "on track" ? "bg-lime-300" : plan.verdict === "ambitious" ? "bg-butter-300" : "bg-rose-100";

  return (
    <div className="space-y-5">
      <section className="card-pop space-y-3 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-display text-2xl font-extrabold">Band {plan.input.now} → {plan.input.target} in {plan.input.weeks} week{plan.input.weeks === 1 ? "" : "s"}</p>
          <span className={`badge ${tone}`}>{plan.verdict}</span>
        </div>
        <p className="text-ink-2">{plan.note}</p>
        <div>
          <div className="h-3 overflow-hidden rounded-full bg-paper-2"><div className="h-full rounded-full bg-tang-400" style={{ width: `${total ? (ticked / total) * 100 : 0}%` }} /></div>
          <p className="mt-1 text-sm text-mute">{ticked} of {total} tasks done · {plan.input.hours} hours a week{plan.input.weak !== "none" ? ` · extra ${SKILL_LABEL[plan.input.weak]}` : ""}</p>
        </div>
        <button type="button" className="text-sm font-semibold text-mute underline hover:text-ink" onClick={() => setEditing(true)}>Change my plan</button>
      </section>

      <ol className="space-y-3">
        {plan.weeks.map((w) => {
          const current = w.n === thisWeek;
          return (
            <li key={w.n} className={`rounded-2xl border-2 bg-white p-4 ${current ? "border-ink" : "border-line"}`}>
              <details open={current}>
                <summary className="flex cursor-pointer flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-extrabold">Week {w.n}{current ? " · this week" : ""}</span>
                  <span className="text-sm font-semibold text-mute">{w.phase}</span>
                  <span className="text-sm text-mute">{w.tasks.filter((_, i) => done[`${w.n}-${i}`]).length}/{w.tasks.length} done</span>
                </summary>
                <p className="mt-2 text-sm text-ink-2">{w.focus}</p>
                <ul className="mt-2 space-y-1.5">
                  {w.tasks.map((t, i) => {
                    const key = `${w.n}-${i}`;
                    return (
                      <li key={key} className="flex items-start gap-3">
                        <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-tang-500" checked={!!done[key]} onChange={() => toggle(key)} aria-label={`Done: ${t.label}`} />
                        <span className={`flex-1 text-[15px] ${done[key] ? "text-mute line-through" : ""}`}>
                          <Link href={t.href} className="font-semibold hover:underline">{t.label}</Link>
                          <span className="text-sm text-mute"> · {t.minutes} min</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </details>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
