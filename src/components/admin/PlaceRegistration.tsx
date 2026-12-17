"use client";

import { placeRegistration } from "@/app/admin/registration-actions";
import { stateLabel, useFormAction } from "@/lib/use-action";

type Cls = { id: string; name: string; join_code: string; fits: boolean };
type Match = { id: string; full_name: string; username: string | null; status: string; email: string };

/** One step: pick the class and the learner's account, set the due date; the bill is made at the right price. */
export default function PlaceRegistration({ id, classes, matches, due, priceLine }: { id: string; classes: Cls[]; matches: Match[]; due: string; priceLine: string }) {
  const [state, action, pending, done] = useFormAction(placeRegistration.bind(null, id), undefined);
  const fits = classes.filter((c) => c.fits);
  const others = classes.filter((c) => !c.fits);
  return (
    <form onSubmit={action} className="grid gap-3 rounded-2xl bg-paper p-3 sm:grid-cols-3" data-place-form>
      <div>
        <label className="label" htmlFor={`pc-${id}`}>Class</label>
        <select className="input" id={`pc-${id}`} name="class_id" defaultValue={fits.length === 1 ? fits[0].id : ""} required>
          <option value="">Pick a class</option>
          {fits.length > 0 && (
            <optgroup label="Studies this course">
              {fits.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </optgroup>
          )}
          {others.length > 0 && (
            <optgroup label="No course set yet">
              {others.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </optgroup>
          )}
        </select>
        {!fits.length && <p className="mt-1 text-xs text-mute">No class studies this course yet. Set a class&apos;s course on the Classes page.</p>}
      </div>
      <div>
        <label className="label" htmlFor={`ps-${id}`}>Their student account</label>
        {matches.length ? (
          <select className="input" id={`ps-${id}`} name="student_id" defaultValue={matches.length === 1 ? matches[0].id : ""}>
            <option value="">Pick the account</option>
            {matches.map((m) => (
              <option key={m.id} value={m.id}>{m.full_name}{m.username ? ` (${m.username})` : ""}{m.status === "pending" ? ", waiting for approval" : ""}</option>
            ))}
          </select>
        ) : (
          <>
            <input className="input" id={`ps-${id}`} name="username" placeholder="Their username, if they have one" autoComplete="off" />
            <p className="mt-1 text-xs leading-5 text-mute">
              No student account uses this email. Type their username, or send them the join code ({fits.map((c) => c.join_code).join(", ") || "on the class page"}) so they sign up on /join first.
            </p>
          </>
        )}
      </div>
      <div>
        <label className="label" htmlFor={`pd-${id}`}>Fee due</label>
        <input className="input" type="date" id={`pd-${id}`} name="due" defaultValue={due} required />
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-3">
        <button className="btn btn-accent min-h-10" disabled={pending}>{stateLabel(pending, done, "Place and make the bill", "Placing…", "Placed")}</button>
        <span className="text-xs text-mute">{priceLine}</span>
        {state?.ok && <span className="text-sm font-semibold text-lime-700">{state.ok}</span>}
        {state?.error && <span className="text-sm font-semibold text-rose-500">{state.error}</span>}
      </div>
    </form>
  );
}
