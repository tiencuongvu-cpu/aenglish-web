"use client";

import Link from "next/link";
import { useFormAction } from "@/lib/use-action";
import { addTeacher } from "@/app/admin/teacher-actions";

/** cô An adds a teacher directly: the account starts approved and the teacher gets an email to choose a password. */
export default function AddTeacherForm() {
  const [state, submit, busy] = useFormAction(addTeacher, undefined, { reset: true });
  return (
    <form onSubmit={submit} id="add-teacher" className="card space-y-3" data-add-teacher>
      <div>
        <h2 className="h2 text-2xl">Add a teacher</h2>
        <p className="mt-1 text-sm text-mute">For a teacher you already know. The account starts approved, and the teacher gets an email to choose a password. Teachers can also apply themselves at aenglish.online/teach; they then wait for your approval below.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="t-name">Full name</label>
          <input className="input" id="t-name" name="full_name" required maxLength={120} placeholder="e.g. Nguyen Thi Lan" />
        </div>
        <div>
          <label className="label" htmlFor="t-email">Email</label>
          <input className="input" id="t-email" name="email" type="email" required maxLength={254} placeholder="teacher@example.com" />
        </div>
      </div>
      {state?.error && (
        <p className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">
          {state.error}{" "}
          {state.id && <Link href={`/admin/people/${state.id}`} className="underline">Open this account</Link>}
        </p>
      )}
      {state?.ok && (
        <p className="rounded-xl bg-lime-100 px-3 py-2 text-sm font-semibold text-ink">
          {state.ok}{" "}
          <Link href="/admin/classes#new-class" className="underline">Open a class</Link>
        </p>
      )}
      <button className="btn btn-accent" disabled={busy}>{busy ? "Adding…" : "Add teacher"}</button>
    </form>
  );
}
