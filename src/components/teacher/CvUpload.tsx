"use client";

import { useFormAction } from "@/lib/use-action";
import { uploadMyCv } from "@/app/auth/actions";

/** Teacher applicants send or replace their CV while they wait (private: only cô An sees it). */
export default function CvUpload({ has }: { has: boolean }) {
  const [state, submit, pending] = useFormAction(uploadMyCv, undefined);
  return (
    <form onSubmit={submit} className="space-y-2 rounded-2xl border-2 border-line bg-paper p-4 text-left">
      <label className="label" htmlFor="cv-later">{has || state?.ok ? "Send a newer CV" : "Send your CV (optional)"}</label>
      <input
        className="input py-2 file:mr-3 file:rounded-full file:border-0 file:bg-lilac-300 file:px-3 file:py-1 file:font-bold"
        id="cv-later"
        name="cv"
        type="file"
        required
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      />
      <p className="text-xs text-mute">PDF or Word, up to 5 MB. Only cô An sees it.{has ? " Cô An already has your CV; a new one replaces it." : ""}</p>
      {state?.error && <p className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">{state.error}</p>}
      {state?.ok && <p className="rounded-xl bg-lime-100 px-3 py-2 text-sm font-semibold text-ink">{state.ok}</p>}
      <button className="btn btn-accent w-full" disabled={pending}>{pending ? "Sending…" : "Send my CV"}</button>
    </form>
  );
}
