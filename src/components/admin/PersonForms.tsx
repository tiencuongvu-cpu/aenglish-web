"use client";

import { resetPassword, updatePerson } from "@/app/admin/actions";
import { stateLabel, useFormAction } from "@/lib/use-action";

type P = { id: string; full_name: string; role: string; status: string; bio: string };

export function PersonForm({ p }: { p: P }) {
  const [state, action, pending, done] = useFormAction(updatePerson.bind(null, p.id), undefined);
  return (
    <form onSubmit={action} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className="label" htmlFor="full_name">Full name</label>
        <input className="input" id="full_name" name="full_name" defaultValue={p.full_name} required />
      </div>
      <div>
        <label className="label" htmlFor="role">Role</label>
        <select className="input" id="role" name="role" defaultValue={p.role}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      <div>
        <label className="label" htmlFor="status">Status</label>
        <select className="input" id="status" name="status" defaultValue={p.status}>
          <option value="active">Active</option>
          <option value="pending">Waiting for approval / paused</option>
          <option value="rejected">Declined</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="bio">Introduction (teachers)</label>
        <textarea className="input h-24" id="bio" name="bio" defaultValue={p.bio} />
      </div>
      <div className="flex items-center gap-3 sm:col-span-2">
        <button className="btn" disabled={pending}>{stateLabel(pending, done, "Save changes", "Saving…", "Saved")}</button>
        {state?.ok && <span className="text-sm font-semibold text-lime-700">{state.ok}</span>}
        {state?.error && <span className="text-sm font-semibold text-rose-500">{state.error}</span>}
      </div>
    </form>
  );
}

export function PasswordForm({ id }: { id: string }) {
  const [state, action, pending, done] = useFormAction(resetPassword.bind(null, id), undefined);
  return (
    <form onSubmit={action} className="flex flex-wrap items-end gap-3">
      <div className="min-w-56 flex-1">
        <label className="label" htmlFor="password">New password</label>
        <input className="input" id="password" name="password" type="text" minLength={8} autoComplete="off" placeholder="at least 8 characters" required />
      </div>
      <button className="btn-ghost" disabled={pending}>{stateLabel(pending, done, "Set new password", "Changing…", "Changed")}</button>
      {state?.ok && <p className="w-full text-sm font-semibold text-lime-700">{state.ok}</p>}
      {state?.error && <p className="w-full text-sm font-semibold text-rose-500">{state.error}</p>}
    </form>
  );
}
