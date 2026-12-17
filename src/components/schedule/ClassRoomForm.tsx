"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { saveClassRoom } from "@/app/lesson/actions";

/** The class's own meeting link: every lesson of the class gets a Join button that opens it. */
export default function ClassRoomForm({
  classId,
  initial,
  canEdit,
}: {
  classId: string;
  initial: string;
  canEdit: boolean;
}) {
  const router = useRouter();
  const [url, setUrl] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  return (
    <form
      className="card space-y-3"
      data-class-room
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        const r = await saveClassRoom(classId, url);
        setBusy(false);
        setMsg(r);
        if (r.ok) router.refresh();
      }}
    >
      <h2 className="h2 text-2xl">Online classroom</h2>
      <p className="text-sm text-mute">
        Paste the class&apos;s Google Meet or Zoom link once. Students then see
        a <b>Join class</b> button on their dashboard and on each lesson page,
        from 15 minutes before the start. Joining marks them present (late after
        10 minutes), so the register is mostly done for you. A lesson can still
        have its own link in &quot;Room or meeting link&quot;.
      </p>
      <div className="flex flex-wrap gap-2">
        <input
          className="input min-w-64 flex-1"
          type="url"
          inputMode="url"
          value={url}
          disabled={!canEdit}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://meet.google.com/abc-defg-hij or https://zoom.us/j/…"
          aria-label="Class meeting link"
        />
        {canEdit && (
          <button className="btn btn-accent" disabled={busy}>
            {busy ? "Saving…" : initial ? "Update link" : "Save link"}
          </button>
        )}
      </div>
      {msg.ok && (
        <p className="text-sm font-semibold text-lime-700">{msg.ok}</p>
      )}
      {msg.error && (
        <p className="text-sm font-semibold text-rose-500">{msg.error}</p>
      )}
    </form>
  );
}
