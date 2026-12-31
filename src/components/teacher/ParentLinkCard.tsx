"use client";

import { useState } from "react";
import { makeParentLink, removeParentLink } from "@/app/teacher/parent-link-actions";
import { stateLabel, useBusy } from "@/lib/use-action";

/** Teacher: make, copy or turn off the private progress link for a student's parents. */
export default function ParentLinkCard({ studentId, firstName, initialToken, site }: { studentId: string; firstName: string; initialToken: string | null; site: string }) {
  const [token, setToken] = useState(initialToken);
  const [msg, setMsg] = useState("");
  const [busy, start, busyDone] = useBusy();
  const url = token ? `${site}/parent/${token}` : "";

  return (
    <div className="rounded-2xl border border-line bg-paper-2 p-4">
      <p className="font-bold">🔗 Progress link for parents</p>
      <p className="mt-1 text-sm text-mute">A private page that shows {firstName}&apos;s study this month, task marks, your notes and the monthly report. It is in English and Vietnamese, and parents open it without signing in. Anyone with the link can see it, so send it only to the parents.</p>
      {token ? (
        <div className="mt-3 space-y-2">
          <input className="input text-sm" readOnly value={url} onFocus={(e) => e.currentTarget.select()} aria-label="Parent link" />
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-soft" onClick={() => navigator.clipboard.writeText(url).then(() => setMsg("Copied. Paste it into Zalo or an email to the parents."), () => setMsg("Select the link and copy it."))}>
              Copy link
            </button>
            <a href={url} target="_blank" rel="noreferrer" className="btn-soft">Open</a>
            <button
              type="button"
              className="btn-soft"
              disabled={busy}
              onClick={() => start(async () => { const r = await makeParentLink(studentId); if (r.token) { setToken(r.token); setMsg("New link made. The old link no longer works."); } else setMsg(r.error ?? "Could not make a link."); })}
            >
              New link
            </button>
            <button
              type="button"
              className="btn-danger"
              disabled={busy}
              onClick={() => { if (confirm("Turn off this link? Parents who have it will no longer see the page.")) start(async () => { const r = await removeParentLink(studentId); if (r.ok) { setToken(null); setMsg("Link turned off."); } else setMsg(r.error ?? "Could not turn it off."); }); }}
            >
              Turn off
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="btn mt-3"
          disabled={busy}
          onClick={() => start(async () => { const r = await makeParentLink(studentId); if (r.token) { setToken(r.token); setMsg("Link ready. Copy it and send it to the parents."); } else setMsg(r.error ?? "Could not make a link."); })}
        >
          {stateLabel(busy, busyDone, "Make a parent link", "Making…", "Made")}
        </button>
      )}
      {msg && <p className="mt-2 text-sm font-semibold text-ink-2">{msg}</p>}
    </div>
  );
}
