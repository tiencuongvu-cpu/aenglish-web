"use client";

import { useBusy } from "@/lib/use-action";
import { useState } from "react";

/** Two steps, because the students' handed-in marks for the task go with it. */
export default function DeleteTask({ action }: { action: () => Promise<{ error?: string } | undefined> }) {
  const [ask, setAsk] = useState(false);
  const [busy, run] = useBusy();
  if (!ask) return <button type="button" onClick={() => setAsk(true)} className="text-xs font-semibold text-mute underline">Xóa bài</button>;
  return <span className="text-xs">Xóa cả điểm đã nộp? <button type="button" disabled={busy} onClick={() => run(action)} className="font-bold text-rose-500 underline">Xóa</button> <button type="button" onClick={() => setAsk(false)} className="font-bold underline">Giữ lại</button></span>;
}
