"use client";

import { useState } from "react";

/**
 * The class join code with Copy buttons (Vu, 18 Dec 2026: teachers could not find the code).
 * Students type this code in "Join a class" on their dashboard after signing in.
 */
export default function ClassCodeCard({ code, className, site, compact = false }: { code: string; className: string; site: string; compact?: boolean }) {
  const [msg, setMsg] = useState("");
  const message = `Join my Aenglish class "${className}". Sign in at ${site}/login (new students: create an account at ${site}/join first). On your dashboard, find "Join a class" and type the class code ${code}.`;
  const copy = (text: string, ok: string) =>
    navigator.clipboard.writeText(text).then(
      () => setMsg(ok),
      () => setMsg("Select the code and copy it."),
    );
  return (
    <div className="rounded-3xl border border-line bg-ink px-5 py-3 text-paper" data-class-code>
      <p className="text-xs font-bold text-paper/70">Class join code (send this to your students)</p>
      <p className="select-all font-mono text-3xl font-bold tracking-[0.25em] text-lime-300">{code}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className="rounded-xl bg-lime-300 px-3 py-1 text-sm font-bold text-ink hover:bg-lime-200" onClick={() => copy(code, "Code copied.")}>
          Copy code
        </button>
        {!compact && (
          <button type="button" className="rounded-xl bg-white/90 px-3 py-1 text-sm font-bold text-ink hover:bg-white" onClick={() => copy(message, "Message copied. Paste it into Zalo or an email.")}>
            Copy message for students
          </button>
        )}
      </div>
      {msg && <p className="mt-1 text-xs text-paper/80" role="status">{msg}</p>}
    </div>
  );
}
