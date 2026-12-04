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
      setMsg("We couldn't turn on your microphone. Please allow microphone access in your browser.");
    }
  }

  function stopRec() {
    recorder.current?.stop();
    setRecording(false);
  }

  async function submit() {
    if (!text.trim() && !file && !audio) return setMsg("Your answer is empty.");
    if (file && file.size > 20 * 1024 * 1024) return setMsg("That file is bigger than 20 MB.");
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
      setMsg("Handed in! Your teacher will mark it soon.");
      setFile(null);
      setAudio(null);
      router.refresh();
    } catch (e) {
      setMsg(`Something went wrong: ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="card space-y-5">
      <div>
        <h2 className="h2 text-2xl">{existing ? "Edit your answer" : "Your answer"}</h2>
        {existing && <p className="text-sm text-mute">You can hand it in again until your teacher marks it.</p>}
      </div>

      <div>
        <label className="label" htmlFor="answer">Write here</label>
        <textarea id="answer" className="input h-64 text-[16px] leading-7" value={text} onChange={(e) => setText(e.target.value)} />
        <p className="mt-1.5 text-xs font-bold text-mute">{words} words</p>
      </div>

      {skill === "speaking" && (
        <div className="space-y-3 rounded-2xl border-2 border-ink bg-tang-100 p-4">
          <p className="label mb-0">Voice recording</p>
          {recording ? (
            <button type="button" className="btn btn-accent" onClick={stopRec}>
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-500" /> Stop recording
            </button>
          ) : (
            <button type="button" className="btn-ghost" onClick={startRec}>
              🎙 {audio ? "Record again" : "Start recording"}
            </button>
          )}
          {audio && <audio controls src={URL.createObjectURL(audio)} className="w-full" />}
          <p className="text-xs text-mute">Tip: plan for 30 seconds, then speak for 1–2 minutes.</p>
        </div>
      )}

      <div>
        <label className="label" htmlFor="file">Attach a file (optional)</label>
        <input id="file" className="input" type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      </div>

      {msg && <p className="rounded-xl bg-paper px-3 py-2 text-sm font-semibold">{msg}</p>}
      <button className="btn btn-accent btn-lg" onClick={submit} disabled={busy || recording}>
        {busy ? "Handing in…" : "Hand in"}
      </button>
    </section>
  );
}
