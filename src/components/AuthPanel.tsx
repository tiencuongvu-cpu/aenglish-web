"use client";

import { useActionState, useState } from "react";
import { signIn, signUpStudent, signUpTeacher } from "@/app/auth/actions";

export function LoginFields({ usernameHint = true }: { usernameHint?: boolean }) {
  const [state, action, pending] = useActionState(signIn, undefined);
  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="label" htmlFor="login">{usernameHint ? "Email or username" : "Email"}</label>
        <input className="input" id="login" name="login" autoComplete="username" required />
      </div>
      <div>
        <label className="label" htmlFor="password">Password</label>
        <input className="input" id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      {state?.error && <p className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">{state.error}</p>}
      <button className="btn w-full py-3" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}

export default function AuthPanel({ role, notice }: { role: "student" | "teacher"; notice?: string }) {
  const [tab, setTab] = useState<"register" | "login">("register");
  const [regState, regAction, regPending] = useActionState(role === "student" ? signUpStudent : signUpTeacher, undefined);

  return (
    <div className="w-full max-w-md">
      <div className="mb-6 grid grid-cols-2 rounded-full border border-line bg-white p-1 text-sm font-bold">
        {(["register", "login"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`cursor-pointer rounded-full py-2.5 transition ${tab === t ? "bg-ink text-paper" : "text-mute hover:text-ink"}`}
          >
            {t === "login" ? "I have an account" : role === "student" ? "Create account" : "Apply"}
          </button>
        ))}
      </div>
      {notice && <p className="mb-4 rounded-xl bg-tang-100 px-4 py-3 text-sm font-semibold text-tang-600">{notice}</p>}

      {tab === "login" ? (
        <LoginFields usernameHint={role === "student"} />
      ) : regState?.ok ? (
        <div className="rounded-2xl border border-line bg-lime-100 p-5 leading-7">{regState.ok}</div>
      ) : (
        <form action={regAction} className="space-y-4">
          <div>
            <label className="label" htmlFor="full_name">Full name</label>
            <input className="input" id="full_name" name="full_name" autoComplete="name" required />
          </div>
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input className="input" id="email" name="email" type="email" autoComplete="email" required />
          </div>
          <div>
            <label className="label" htmlFor="new-password">Password (at least 8 characters)</label>
            <input className="input" id="new-password" name="password" type="password" autoComplete="new-password" minLength={8} required />
          </div>
          {role === "teacher" && (
            <div>
              <label className="label" htmlFor="bio">About you</label>
              <textarea
                className="input h-28"
                id="bio"
                name="bio"
                placeholder="Qualifications (IELTS, TESOL, CELTA…), years of teaching, and the levels you would like to teach"
                required
              />
            </div>
          )}
          {role === "teacher" && (
            <div>
              <label className="label" htmlFor="cv">Your CV (optional)</label>
              <input
                className="input py-2 file:mr-3 file:rounded-full file:border-0 file:bg-lilac-300 file:px-3 file:py-1 file:font-bold"
                id="cv"
                name="cv"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              />
              <p className="mt-1 text-xs text-mute">PDF or Word, up to 5 MB. Only cô An sees it. You can also send it later.</p>
            </div>
          )}
          {regState?.error && <p className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">{regState.error}</p>}
          <button className="btn btn-accent w-full py-3" disabled={regPending}>
            {regPending ? "Sending…" : role === "student" ? "Create my student account" : "Send my application"}
          </button>
          <p className="text-xs leading-5 text-mute">
            {role === "student"
              ? "Your teacher reviews every new student. Once you're approved, you'll be placed in a class or given free-learner access. Students under 18 need permission from a parent."
              : "Teacher accounts are reviewed by the Aenglish admin before you can create classes."}
          </p>
        </form>
      )}
    </div>
  );
}
