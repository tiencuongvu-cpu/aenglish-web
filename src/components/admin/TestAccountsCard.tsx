"use client";

import { createTestAccounts } from "@/app/admin/test-accounts-actions";
import { stateLabel, useFormAction } from "@/lib/use-action";

/** Admin: make or refresh the test teacher and test student (password typed here, never shown again). */
export default function TestAccountsCard({ exists }: { exists: boolean }) {
  const [state, action, pending, done] = useFormAction(createTestAccounts, undefined);
  return (
    <details className="card" data-test-accounts open={!exists}>
      <summary className="cursor-pointer font-display text-xl font-bold">🧪 Test accounts {exists ? "(ready)" : ""}</summary>
      <p className="mt-2 max-w-2xl text-sm text-mute">
        A test teacher (<b>test-teacher</b>) and a test student (<b>test-student</b>) in a &quot;Test class&quot;, to try the website the way they see it. They don&apos;t count in the numbers, the stats, the Pig Talk board or the weekly email. Type a password for both; {exists ? "typing a new one changes it." : "it is not shown again."}
      </p>
      <form onSubmit={action} className="mt-3 flex flex-wrap items-end gap-3">
        <label className="block">
          <span className="label">Password for both</span>
          <input className="input" type="password" name="password" autoComplete="new-password" minLength={8} required />
        </label>
        <label className="block">
          <span className="label">Type it again</span>
          <input className="input" type="password" name="confirm" autoComplete="new-password" minLength={8} required />
        </label>
        <button className="btn btn-accent" disabled={pending}>{stateLabel(pending, done, exists ? "Set the new password" : "Make the test accounts", "Working…", "Done")}</button>
      </form>
      {state?.ok && <p className="mt-2 text-sm font-semibold text-lime-700" role="status">{state.ok}</p>}
      {state?.error && <p className="mt-2 text-sm font-semibold text-rose-500" role="alert">{state.error}</p>}
    </details>
  );
}
