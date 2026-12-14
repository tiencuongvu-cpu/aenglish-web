"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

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
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // one stable address for the recording (so typing does not restart the player), freed when replaced
  useEffect(() => {
    if (!audio) return setAudioUrl(null);
    const u = URL.createObjectURL(audio);
    setAudioUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [audio]);

  // leaving the page switches the microphone off
  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
      if (recorder.current && recorder.current.state !== "inactive") recorder.current.stop();
    },
    [],
  );

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  async function startRec() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunks.current = [];
      rec.ondataavailable = (e) => e.data.size && chunks.current.push(e.data);
      rec.onstop = () => {
        if (chunks.current.length) setAudio(new Blob(chunks.current, { type: rec.mimeType || "audio/webm" }));
        stream.getTracks().forEach((t) => t.stop());
      };
      rec.start();
      recorder.current = rec;
      setMsg(null);
      setRecording(true);
      setSeconds(0);
      const t0 = Date.now();
      timer.current = setInterval(() => {
        const sec = Math.floor((Date.now() - t0) / 1000);
        setSeconds(sec);
        if (sec >= 300) stopRec(); // 5 minutes is plenty for a speaking task
      }, 500);
    } catch {
      setMsg("We couldn't turn on your microphone. Please allow microphone access in your browser.");
    }
  }

  function stopRec() {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    if (recorder.current && recorder.current.state !== "inactive") recorder.current.stop();
    setRecording(false);
  }

  async function submit() {
    if (!text.trim() && !file && !audio) return setMsg("Your answer is empty.");
    if (file && file.size > 20 * 1024 * 1024) return setMsg("That file is bigger than 20 MB.");
    setBusy(true);
    setMsg(null);
    // Loaded only when needed, so the page itself opens faster (the upload library is about 70 KB).
    const { createClient } = await import("@/lib/supabase/client");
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
        <div className="space-y-3 rounded-2xl border border-line bg-tang-100 p-4">
          <p className="label mb-0">Voice recording</p>
          {recording ? (
            <button type="button" className="btn btn-accent" onClick={stopRec}>
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-500" /> Stop recording · {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
            </button>
          ) : (
            <button type="button" className="btn-ghost" onClick={startRec}>
              🎙 {audio ? "Record again" : "Start recording"}
            </button>
          )}
          {audioUrl && !recording && <audio controls src={audioUrl} className="w-full" />}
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
