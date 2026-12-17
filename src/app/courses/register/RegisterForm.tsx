"use client";

import { useState } from "react";
import { registerCourse } from "./actions";
import { stateLabel, useFormAction } from "@/lib/use-action";

const chip = "chip cursor-pointer px-4 py-2 text-sm has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper";

export type CourseOption = { slug: string; label: string; group: string; price: string };

export default function RegisterForm({ courses, defaultCourse }: { courses: CourseOption[]; defaultCourse?: string }) {
  const [state, action, pending, done] = useFormAction(registerCourse, undefined, { reset: true });
  const [who, setWho] = useState("me");
  const [course, setCourse] = useState(courses.some((c) => c.slug === defaultCourse) ? defaultCourse! : "");
  const chosen = courses.find((c) => c.slug === course);

  if (state?.ok)
    return (
      <div className="rounded-3xl border border-line bg-lime-100 p-8 text-center">
        <p className="font-hand text-3xl text-ink">Registration sent!</p>
        <p className="mt-2 text-ink-2">{state.ok}</p>
      </div>
    );

  const groups = [...new Set(courses.map((c) => c.group))];
  return (
    <form onSubmit={action} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className="label" htmlFor="r-course">Course</label>
        <select className="input" id="r-course" name="course" required value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="" disabled>Choose a course</option>
          {groups.map((g) => (
            <optgroup key={g} label={g}>
              {courses.filter((c) => c.group === g).map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
            </optgroup>
          ))}
        </select>
        {chosen && <p className="mt-2 text-sm font-semibold text-ink-2">{chosen.price}</p>}
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="label">The course is for</legend>
        <div className="flex flex-wrap gap-2">
          {[["me", "Me"], ["child", "My child"]].map(([v, label]) => (
            <label key={v} className={chip}>
              <input type="radio" name="who" value={v} checked={who === v} onChange={() => setWho(v)} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label className="label" htmlFor="r-name">{who === "child" ? "Your name (parent)" : "Your name"}</label>
        <input className="input" id="r-name" name="name" autoComplete="name" required maxLength={120} />
      </div>
      <div>
        <label className="label" htmlFor="r-email">Email</label>
        <input className="input" id="r-email" name="email" type="email" autoComplete="email" required />
      </div>
      {who === "child" && (
        <>
          <div>
            <label className="label" htmlFor="r-learner">Your child&apos;s name</label>
            <input className="input" id="r-learner" name="learner" required maxLength={120} />
          </div>
          <div>
            <label className="label" htmlFor="r-age">Age</label>
            <input className="input" id="r-age" name="age" inputMode="numeric" maxLength={2} />
          </div>
        </>
      )}
      <div>
        <label className="label" htmlFor="r-phone">Phone or Zalo <span className="font-normal text-mute">(optional)</span></label>
        <input className="input" id="r-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
      </div>
      <div>
        <label className="label" htmlFor="r-level">Level now <span className="font-normal text-mute">(optional)</span></label>
        <input className="input" id="r-level" name="level" maxLength={120} placeholder="e.g. B1, or IELTS 6.0 (Writing 5.5)" />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="r-times">When can you come to class?</label>
        <input className="input" id="r-times" name="times" required maxLength={300} placeholder="e.g. Mon and Thu evenings, or weekend mornings" />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="r-note">Anything else? <span className="font-normal text-mute">(optional)</span></label>
        <textarea className="input h-24" id="r-note" name="note" maxLength={1500} placeholder="Exam date, your goal, questions for the teacher…" />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {state?.error && <p className="rounded-xl bg-rose-100 px-4 py-3 text-sm font-semibold text-rose-500 sm:col-span-2">{state.error}</p>}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="btn btn-accent btn-lg" disabled={pending}>{stateLabel(pending, done, "Register", "Sending…", "Sent")}</button>
        <p className="text-xs text-mute">No payment now. We only use your details to arrange your course.</p>
      </div>
    </form>
  );
}
