"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Props = {
  assignmentId: string;
  userId: string;
  skill: string;
  existing: { text_answer: string | null; submitted_at: string } | null;
};

export default function SubmissionForm({ assignmentId, userId, skill, existing }: Props) {
  const router = useRouter();
  const [text, setText] = useState(existing?.text_answer ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [audio, setAudio] = useState<Blob | null>(null);
  const [recording, setRecording] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  async function startRec() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunks.current = [];
      rec.ondataavailable = (e) => chunks.current.push(e.data);
      rec.onstop = () => {
        setAudio(new Blob(chunks.current, { type: rec.mimeType || "audio/webm" }));
        stream.getTracks().forEach((t) => t.stop());
      };
      rec.start();
      recorder.current = rec;
      setRecording(true);
    } catch {
      setMsg("Không bật được micro. Hãy cho phép trình duyệt dùng micro.");
    }
  }

  function stopRec() {
    recorder.current?.stop();
    setRecording(false);
  }

  async function submit() {
    if (!text.trim() && !file && !audio) return setMsg("Bài nộp đang trống.");
    if (file && file.size > 20 * 1024 * 1024) return setMsg("File lớn hơn 20 MB.");
    setBusy(true);
    setMsg(null);
    const supabase = createClient();
    const row: Record<string, unknown> = {
      assignment_id: assignmentId,
      student_id: userId,
      text_answer: text.trim() || null,
      submitted_at: new Date().toISOString(),
    };
    try {
      if (file) {
        const safe = file.name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\w.-]+/g, "_");
        const path = `${userId}/${assignmentId}/${Date.now()}-${safe}`;
        const { error } = await supabase.storage.from("submissions").upload(path, file);
        if (error) throw error;
        row.file_path = path;
      }
      if (audio) {
        const ext = audio.type.includes("mp4") ? "m4a" : "webm";
        const path = `${userId}/${assignmentId}/${Date.now()}-recording.${ext}`;
        const { error } = await supabase.storage.from("submissions").upload(path, audio, { contentType: audio.type });
        if (error) throw error;
        row.audio_path = path;
      }
      const { error } = await supabase.from("submissions").upsert(row, { onConflict: "assignment_id,student_id" });
      if (error) throw error;
      setMsg("Đã nộp bài!");
      setFile(null);
      setAudio(null);
      router.refresh();
    } catch (e) {
      setMsg(`Nộp bài thất bại: ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="card space-y-4">
      <h2 className="h2">{existing ? "Sửa bài đã nộp" : "Nộp bài"}</h2>
      {existing && <p className="text-sm text-slate-500">Bạn có thể nộp lại cho đến khi giáo viên chấm.</p>}

      <div>
        <label className="label">Bài làm</label>
        <textarea className="input h-56" value={text} onChange={(e) => setText(e.target.value)} />
        <p className="mt-1 text-xs text-slate-500">{words} từ</p>
      </div>

      {skill === "speaking" && (
        <div className="space-y-2">
          <label className="label">Ghi âm</label>
          {recording ? (
            <button type="button" className="btn-danger" onClick={stopRec}>Dừng ghi âm</button>
          ) : (
            <button type="button" className="btn-ghost" onClick={startRec}>
              {audio ? "Ghi âm lại" : "Bắt đầu ghi âm"}
            </button>
          )}
          {audio && <audio controls src={URL.createObjectURL(audio)} className="w-full" />}
        </div>
      )}

      <div>
        <label className="label">Đính kèm file (không bắt buộc)</label>
        <input className="input" type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      </div>

      {msg && <p className="text-sm text-slate-700">{msg}</p>}
      <button className="btn" onClick={submit} disabled={busy || recording}>
        {busy ? "Đang nộp..." : "Nộp bài"}
      </button>
    </section>
  );
}
