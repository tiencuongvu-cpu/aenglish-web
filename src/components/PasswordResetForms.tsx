"use client";

import { useActionState } from "react";
import { requestPasswordReset, setNewPassword } from "@/app/auth/reset-actions";

export function ForgotForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, undefined);
  if (state?.ok) return <p className="rounded-2xl bg-lime-100 p-4 text-left font-semibold" role="status" data-reset-sent>{state.ok}</p>;
  return (
    <form action={action} className="space-y-4 text-left" data-forgot-form>
      <div>
        <label className="label" htmlFor="login">Email or username</label>
        <input className="input" id="login" name="login" autoComplete="username" required />
      </div>
      {state?.error && <p className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">{state.error}</p>}
      <button className="btn w-full py-3" disabled={pending}>{pending ? "Sending…" : "Send me a link"}</button>
    </form>
  );
}

export function NewPasswordForm() {
  const [state, action, pending] = useActionState(setNewPassword, undefined);
  return (
    <form action={action} className="space-y-4 text-left" data-new-password-form>
      <div>
        <label className="label" htmlFor="password">New password (at least 8 characters)</label>
        <input className="input" id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
      </div>
      <div>
        <label className="label" htmlFor="confirm">Type it again</label>
        <input className="input" id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={8} required />
      </div>
      {state?.error && <p className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">{state.error}</p>}
      {state?.ok && <p className="rounded-xl bg-lime-100 px-3 py-2 text-sm font-semibold">{state.ok}</p>}
      <button className="btn w-full py-3" disabled={pending}>{pending ? "Saving…" : "Save my new password"}</button>
    </form>
  );
}
