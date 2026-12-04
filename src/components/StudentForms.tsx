"use client";

import { useActionState } from "react";

type State = { ok?: string; error?: string } | undefined;
type Action = (prev: State, formData: FormData) => Promise<State>;

export function AddStudentForm({ action }: { action: Action }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  return (
    <form action={formAction} className="grid gap-3 sm:grid-cols-4 sm:items-end">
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
      <button className="btn" disabled={pending}>{pending ? "Adding…" : "Add student"}</button>
      {state?.ok && <p className="text-sm font-semibold text-lime-700 sm:col-span-4">{state.ok}</p>}
      {state?.error && <p className="text-sm font-semibold text-rose-500 sm:col-span-4">{state.error}</p>}
    </form>
  );
}

export function ImportStudentsForm({ action }: { action: Action }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  return (
    <form action={formAction} className="space-y-2">
      <label className="label">
        Add many students at once: one per line, <code className="rounded bg-paper-2 px-1">Full name,username,password</code> (you can paste from a CSV file)
      </label>
      <textarea className="input h-28 font-mono text-sm" name="csv" placeholder={"Nguyễn Thị Lan,lan.nguyen,lan12345\nTrần Minh Đức,duc.tran,duc12345"} />
      <button className="btn-ghost" disabled={pending}>{pending ? "Importing…" : "Import list"}</button>
      {state?.ok && <p className="text-sm font-semibold text-lime-700">{state.ok}</p>}
      {state?.error && <p className="text-sm font-semibold text-rose-500">{state.error}</p>}
    </form>
  );
}
