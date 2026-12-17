"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { LEVEL_KEY } from "./LessonProgress";
import { PLACEMENT_KEY } from "@/lib/placement/types";

/** A level check taken before logging in waits in the browser; save it to the account once.
 *  Both kinds: the old quick check (LEVEL_KEY) and the English or IELTS level check (PLACEMENT_KEY). */
export default function LevelSync() {
  const router = useRouter();
  const done = useRef(false);
  useEffect(() => {
    if (done.current) return;
    done.current = true;
    let placed: { kind?: string; answers?: unknown; at?: number } | null = null;
    try {
      placed = JSON.parse(localStorage.getItem(PLACEMENT_KEY) ?? "null");
    } catch {}
    if (placed?.answers && (placed.kind === "general" || placed.kind === "ielts") && Date.now() - (placed.at ?? 0) <= 30 * 86400000) {
      fetch("/api/placement", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: placed.kind, step: "finish", answers: placed.answers }) }).then(async (r) => {
        const j = (await r.json().catch(() => ({}))) as { saved?: string };
        // Saved, or this account cannot keep one (staff): either way the browser copy is done with.
        if (j.saved === "saved" || j.saved === "staff" || j.saved === "limit" || r.status === 400) localStorage.removeItem(PLACEMENT_KEY);
        if (j.saved === "saved") router.refresh();
      });
    } else if (placed) localStorage.removeItem(PLACEMENT_KEY);
    let saved: { answers?: number[]; at?: number } | null = null;
    try {
      saved = JSON.parse(localStorage.getItem(LEVEL_KEY) ?? "null");
    } catch {}
    if (!saved?.answers || Date.now() - (saved.at ?? 0) > 30 * 86400000) return;
    fetch("/api/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "level", answers: saved.answers }) }).then((r) => {
      if (r.ok || r.status === 400) localStorage.removeItem(LEVEL_KEY);
      if (r.ok) router.refresh();
    });
  }, [router]);
  return null;
}
