"use client";

import { useState } from "react";
import { useBusy } from "@/lib/use-action";
import { setBoardVisible } from "@/app/points/actions";

/** Lets a student leave or rejoin the points board. Their points still count either way. */
export default function BoardToggle({ shown }: { shown: boolean }) {
  const [on, setOn] = useState(shown);
  const [msg, setMsg] = useState("");
  const [busy, start] = useBusy();
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <label className="flex items-center gap-2 font-semibold">
        <input
          type="checkbox"
          checked={on}
          disabled={busy}
          onChange={(e) => {
            const v = e.target.checked;
            setOn(v);
            start(async () => {
              const r = await setBoardVisible(v);
              if (r.error) setOn(!v);
              setMsg(r.error ?? r.ok ?? "");
              return r;
            });
          }}
        />
        Show my given name on the points board
      </label>
      {msg && <span className="text-mute" role="status">{msg}</span>}
    </div>
  );
}
