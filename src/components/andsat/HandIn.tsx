"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const MAX_FILES = 6, MAX_MB = 15;

/** The student's answer to a teacher's own task: typed text, photos of paper work, or a file. */
export default function HandIn({ taskId, userId, text, files }: { taskId: string; userId: string; text: string; files: number }) {
  const router = useRouter();
  const [body, setBody] = useState(text);
  const [pick, setPick] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  async function send() {
    if (!body.trim() && !pick.length && !files) return setMsg({ ok: false, t: "Hãy viết bài làm hoặc chọn ảnh." });
    if (pick.length > MAX_FILES) return setMsg({ ok: false, t: `Mỗi lần nộp tối đa ${MAX_FILES} tệp.` });
    if (pick.some((f) => f.size > MAX_MB * 1024 * 1024)) return setMsg({ ok: false, t: `Mỗi tệp không quá ${MAX_MB} MB.` });
    setBusy(true); setMsg(null);
    try {
      const { createClient } = await import("@/lib/supabase/client");
      const db = createClient(), paths: string[] = [], at = Date.now();
      for (const [i, f] of pick.entries()) {
        const name = f.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w.-]+/g, "_").slice(-60);
        const path = `${userId}/${taskId}/${at}-${i + 1}-${name}`;
        const { error } = await db.storage.from("submissions").upload(path, f);
        if (error) throw error;
        paths.push(path);
      }
      const row: Record<string, unknown> = { assignment_id: taskId, student_id: userId, text_answer: body.trim().slice(0, 20000) || null, submitted_at: new Date().toISOString() };
      if (paths.length) row.file_path = paths.join("\n");
      const { error } = await db.from("submissions").upsert(row, { onConflict: "assignment_id,student_id" });
      if (error) throw error;
      setPick([]); setMsg({ ok: true, t: "Đã nộp. Thầy cô chấm xong, điểm và nhận xét hiện ở trang này." });
      router.refresh();
    } catch {
      setMsg({ ok: false, t: "Chưa nộp được. Kiểm tra mạng rồi bấm lại, bài viết vẫn còn đây." });
    } finally { setBusy(false); }
  }
  return (
    <div className="card space-y-5">
      <div><label className="label" htmlFor="bai">Bài làm</label><textarea id="bai" className="input min-h-56 text-base leading-7" maxLength={20000} value={body} onChange={(e) => setBody(e.target.value)} /></div>
      <div><label className="label" htmlFor="tep">Ảnh chụp bài trên giấy, hoặc tệp</label><input id="tep" className="input" type="file" multiple accept="image/*,.pdf,.doc,.docx" onChange={(e) => setPick([...(e.target.files ?? [])])} /><p className="mt-1 text-sm text-mute">Tối đa {MAX_FILES} tệp.{files ? ` Đang có ${files} tệp đã nộp; chọn tệp mới sẽ thay các tệp đó.` : ""}</p></div>
      <div><button type="button" className="btn btn-accent btn-lg" disabled={busy} onClick={send}>{busy ? "Đang nộp…" : text || files ? "Nộp lại" : "Nộp bài"}</button>{msg && <p role="status" className={`mt-3 font-semibold ${msg.ok ? "text-lime-700" : "text-rose-500"}`}>{msg.t}</p>}</div>
    </div>
  );
}
