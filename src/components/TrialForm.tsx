"use client";

import { useState } from "react";
import { requestTrial } from "@/app/trial/actions";
import { TRIAL_GOALS, TRIAL_LEVELS, TRIAL_WHO } from "@/lib/trial";
import { stateLabel, useFormAction } from "@/lib/use-action";

const chip = "chip cursor-pointer px-4 py-2 text-sm has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper";

export default function TrialForm({ defaultLevel }: { defaultLevel?: string }) {
  const [state, action, pending, done] = useFormAction(requestTrial, undefined, { reset: true });
  const [who, setWho] = useState("me");
  const [goal, setGoal] = useState("ielts");

  if (state?.ok)
    return (
      <div className="rounded-3xl border border-line bg-lime-100 p-8 text-center">
        <p className="font-hand text-3xl text-ink">Request sent!</p>
        <p className="mt-2 text-ink-2">{state.ok}</p>
      </div>
    );

  return (
    <form onSubmit={action} className="grid gap-4 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className="label">The lesson is for</legend>
        <div className="flex flex-wrap gap-2">
          {TRIAL_WHO.map(([v, label]) => (
            <label key={v} className={chip}>
              <input type="radio" name="who" value={v} checked={who === v} onChange={() => setWho(v)} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label className="label" htmlFor="t-name">{who === "child" ? "Your name (parent)" : "Your name"}</label>
        <input className="input" id="t-name" name="name" autoComplete="name" required maxLength={120} />
      </div>
      <div>
        <label className="label" htmlFor="t-email">Email</label>
        <input className="input" id="t-email" name="email" type="email" autoComplete="email" required />
      </div>
      {who === "child" && (
        <>
          <div>
            <label className="label" htmlFor="t-learner">Your child&apos;s name</label>
            <input className="input" id="t-learner" name="learner" required maxLength={120} />
          </div>
          <div>
            <label className="label" htmlFor="t-age">Age</label>
            <input className="input" id="t-age" name="age" inputMode="numeric" maxLength={2} />
          </div>
        </>
      )}
      <div>
        <label className="label" htmlFor="t-phone">Phone or Zalo <span className="font-normal text-mute">(optional)</span></label>
        <input className="input" id="t-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
      </div>
      <div>
        <label className="label" htmlFor="t-level">Level now</label>
        <select className="input" id="t-level" name="level" defaultValue={defaultLevel && (TRIAL_LEVELS as readonly string[]).includes(defaultLevel) ? defaultLevel : "Not sure"}>
          {TRIAL_LEVELS.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="label">Main goal</legend>
        <div className="flex flex-wrap gap-2">
          {TRIAL_GOALS.map(([v, label]) => (
            <label key={v} className={chip}>
              <input type="radio" name="goal" value={v} checked={goal === v} onChange={() => setGoal(v)} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      {goal === "ielts" && (
        <div>
          <label className="label" htmlFor="t-band">Target band <span className="font-normal text-mute">(optional)</span></label>
          <input className="input" id="t-band" name="band" inputMode="decimal" placeholder="e.g. 6.5" maxLength={4} />
        </div>
      )}
      <div className={goal === "ielts" ? "" : "sm:col-span-2"}>
        <label className="label" htmlFor="t-times">When are you free?</label>
        <input className="input" id="t-times" name="times" required maxLength={300} placeholder="e.g. Tue or Thu after 7 PM" />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="t-note">Anything else? <span className="font-normal text-mute">(optional)</span></label>
        <textarea className="input h-24" id="t-note" name="note" maxLength={1500} placeholder="Exam date, what you find hard, questions for the teacher…" />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {state?.error && <p className="rounded-xl bg-rose-100 px-4 py-3 text-sm font-semibold text-rose-500 sm:col-span-2">{state.error}</p>}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="btn btn-accent btn-lg" disabled={pending}>{stateLabel(pending, done, "Book my free trial", "Sending…", "Sent")}</button>
        <p className="text-xs text-mute">We only use your details to arrange the lesson.</p>
      </div>
    </form>
  );
}
