"use client";

import { sendMessage } from "@/app/contact/actions";
import { MESSAGE_TOPICS } from "@/lib/content/site";
import { stateLabel, useFormAction } from "@/lib/use-action";

export default function ContactForm({ defaultTopic = "course" }: { defaultTopic?: string }) {
  const [state, action, pending, done] = useFormAction(sendMessage, undefined, { reset: true });

  if (state?.ok)
    return (
      <div className="rounded-3xl border border-line bg-lime-100 p-8 text-center">
        <p className="font-hand text-3xl text-ink">Message sent!</p>
        <p className="mt-2 text-ink-2">{state.ok}</p>
      </div>
    );

  return (
    <form onSubmit={action} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="c-name">Your name</label>
        <input className="input" id="c-name" name="name" autoComplete="name" required maxLength={120} />
      </div>
      <div>
        <label className="label" htmlFor="c-email">Email</label>
        <input className="input" id="c-email" name="email" type="email" autoComplete="email" required />
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="label">What is it about?</legend>
        <div className="flex flex-wrap gap-2">
          {MESSAGE_TOPICS.map(([v, label]) => (
            <label key={v} className="chip cursor-pointer px-4 py-2 text-sm has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper">
              <input type="radio" name="topic" value={v} defaultChecked={v === defaultTopic} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="c-body">Message</label>
        <textarea className="input h-36" id="c-body" name="body" required maxLength={4000} placeholder="Tell us your goal, your level (if you know it) and when you are free to study." />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {state?.error && <p className="rounded-xl bg-rose-100 px-4 py-3 text-sm font-semibold text-rose-500 sm:col-span-2">{state.error}</p>}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="btn btn-accent btn-lg" disabled={pending}>{stateLabel(pending, done, "Send message", "Sending…", "Sent")}</button>
        <p className="text-xs text-mute">We only use your email to reply to you.</p>
      </div>
    </form>
  );
}
