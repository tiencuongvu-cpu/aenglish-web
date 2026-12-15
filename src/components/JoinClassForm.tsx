"use client";

import { joinClass } from "@/app/student/actions";
import { stateLabel, useFormAction } from "@/lib/use-action";

export default function JoinClassForm() {
  const [state, action, pending, done] = useFormAction(joinClass, undefined, { reset: true });
  return (
    <form onSubmit={action} className="space-y-2">
      <label className="label" htmlFor="code">Join a class</label>
      <p className="-mt-1 mb-2 text-sm text-mute">Enter the 6-character code from your teacher.</p>
      <div className="flex gap-2">
        <input className="input font-mono text-lg font-bold tracking-[0.25em] uppercase" id="code" name="code" maxLength={6} placeholder="ABC123" required />
        <button className="btn whitespace-nowrap" disabled={pending}>{stateLabel(pending, done, "Join", "…", "Done")}</button>
      </div>
      {state?.error && <p className="text-sm font-semibold text-rose-500">{state.error}</p>}
      {state?.ok && <p className="text-sm font-semibold text-lime-700">{state.ok}</p>}
    </form>
  );
}
