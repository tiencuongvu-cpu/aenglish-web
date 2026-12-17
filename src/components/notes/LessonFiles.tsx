"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { addLessonFile, removeLessonFile } from "@/app/lesson/actions";

export type LessonFile = {
  id: string;
  name: string;
  mime: string;
  size: number;
};

const ACCEPT = ".pdf,.doc,.docx,.ppt,.pptx,.png,.jpg,.jpeg,.webp";
const EXT = /\.(pdf|docx?|pptx?|png|jpe?g|webp)$/i;
const MAX = 20 * 1024 * 1024;
const icon = (m: string) =>
  m.startsWith("image/")
    ? "🖼️"
    : m.includes("presentation") || m.includes("powerpoint")
      ? "📊"
      : m.includes("pdf")
        ? "📕"
        : "📄";
const kb = (n: number) =>
  n > 1024 * 1024
    ? `${(n / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(n / 1024))} KB`;

/** Files attached to one lesson. Teachers upload (straight to private storage) and remove; everyone in the class opens them. */
export default function LessonFiles({
  sessionId,
  classId,
  files,
  teacher,
}: {
  sessionId: string;
  classId: string;
  files: LessonFile[];
  teacher: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});

  async function upload(list: FileList | null) {
    const chosen = Array.from(list ?? []);
    if (!chosen.length) return;
    setBusy(true);
    setMsg({});
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    let added = 0;
    for (const file of chosen.slice(0, 10)) {
      if (!EXT.test(file.name)) {
        setMsg({
          error: `${file.name}: please use PDF, Word, PowerPoint or a picture (PNG, JPG, WEBP).`,
        });
        continue;
      }
      if (file.size > MAX) {
        setMsg({
          error: `${file.name} is bigger than 20 MB. Please make it smaller.`,
        });
        continue;
      }
      const safe = file.name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\w.-]+/g, "_")
        .slice(-80);
      const path = `${classId}/${sessionId}/${Date.now()}-${safe}`;
      const { error } = await supabase.storage
        .from("lesson-files")
        .upload(path, file, { contentType: file.type || undefined });
      if (error) {
        setMsg({ error: `${file.name}: upload failed (${error.message}).` });
        continue;
      }
      const r = await addLessonFile(sessionId, path, file.name);
      if (r.error) setMsg({ error: `${file.name}: ${r.error}` });
      else added++;
    }
    setBusy(false);
    if (added) {
      setMsg((m) =>
        m.error
          ? m
          : { ok: added === 1 ? "File added." : `${added} files added.` },
      );
      router.refresh();
    }
  }

  return (
    <div className="space-y-3" data-lesson-files>
      {files.length ? (
        <ul className="grid gap-2 sm:grid-cols-2">
          {files.map((f) => (
            <li
              key={f.id}
              className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3"
            >
              {f.mime.startsWith("image/") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`/lesson/${sessionId}/file/${f.id}`}
                  alt=""
                  className="h-12 w-12 rounded-lg border border-line object-cover"
                  loading="lazy"
                />
              ) : (
                <span className="text-2xl" aria-hidden="true">
                  {icon(f.mime)}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <a
                  href={`/lesson/${sessionId}/file/${f.id}`}
                  target="_blank"
                  rel="noopener"
                  className="block truncate font-bold text-brand-700 underline"
                >
                  {f.name}
                </a>
                <span className="text-xs text-mute">
                  {kb(f.size)} ·{" "}
                  <a
                    href={`/lesson/${sessionId}/file/${f.id}?download=1`}
                    className="underline"
                  >
                    download
                  </a>
                </span>
              </span>
              {teacher && (
                <button
                  type="button"
                  className="text-sm font-semibold text-rose-500 hover:underline"
                  onClick={async () => {
                    if (!confirm(`Remove ${f.name} from this lesson?`)) return;
                    const r = await removeLessonFile(sessionId, f.id);
                    setMsg(r);
                    router.refresh();
                  }}
                >
                  Remove
                </button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-mute">
          {teacher
            ? "No files yet. Add slides, worksheets or your own notes."
            : "Your teacher hasn't added files to this lesson."}
        </p>
      )}
      {teacher && (
        <label
          className={`btn inline-flex cursor-pointer ${busy ? "opacity-60" : ""}`}
        >
          <input
            type="file"
            multiple
            accept={ACCEPT}
            className="sr-only"
            disabled={busy}
            onChange={(e) => {
              void upload(e.target.files);
              e.target.value = "";
            }}
          />
          {busy
            ? "Uploading…"
            : "📎 Upload files (PDF, Word, PowerPoint, pictures)"}
        </label>
      )}
      {msg.ok && (
        <p className="text-sm font-semibold text-lime-700">{msg.ok}</p>
      )}
      {msg.error && (
        <p className="text-sm font-semibold text-rose-500">{msg.error}</p>
      )}
    </div>
  );
}
