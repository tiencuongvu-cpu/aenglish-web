"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { LEVEL_KEY } from "./LessonProgress";

/** A level check taken before logging in waits in the browser; save it to the account once. */
export default function LevelSync() {
  const router = useRouter();
  const done = useRef(false);
  useEffect(() => {
    if (done.current) return;
    done.current = true;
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
