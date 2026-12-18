"use client";

import { useState } from "react";
import { deleteTask, setTaskStatus, toggleCheck } from "@/app/admin/growth-actions";
import { dueTone, dueWords, isOpen, niceDate } from "@/lib/growth/dates";
import { KIND_ICON, KIND_LABEL, STATUS_LABEL, STATUS_STYLE, type Task, type TaskStatus } from "@/lib/growth/types";
import { useBusy } from "@/lib/use-action";
import TaskForm from "./TaskForm";

/** One task: tick it done, change its status, tick its steps, open the notes, edit or delete it. */
export default function TaskItem({ task, stages, today, compact = false }: { task: Task; stages: { key: string; name: string }[]; today: string; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [busy, run] = useBusy();
  const [err, setErr] = useState<string | null>(null);
  const t = task;
  const doneCount = t.checklist.filter((i) => i.done).length;
  const act = (f: () => Promise<{ error?: string } | undefined>) =>
    run(async () => {
      setErr(null);
      const r = await f();
      if (r?.error) setErr(r.error);
      return r;
    });

  if (editing) {
    return (
      <li id={`t-${t.id}`} className="scroll-mt-28 rounded-2xl border-2 border-ink bg-butter-100 p-4">
        <TaskForm module={t.module} stages={stages} task={t} onDone={() => setEditing(false)} />
      </li>
    );
  }
  return (
    <li id={`t-${t.id}`} className={`scroll-mt-28 rounded-2xl border-2 p-3 target:border-brand-600 target:shadow-[4px_4px_0_var(--color-brand-600)] ${t.status === "done" ? "border-line bg-lime-100/50" : "border-ink bg-white"} ${busy ? "opacity-60" : ""}`}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          aria-label={`Mark "${t.title}" done`}
          className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-lime-500)]"
          checked={t.status === "done"}
          disabled={busy}
          onChange={(e) => act(() => setTaskStatus(t.id, t.module, e.target.checked ? "done" : "todo"))}
        />
        <div className="min-w-0 flex-1">
          <button type="button" onClick={() => setOpen((o) => !o)} className="text-left">
            <span className={`font-bold ${t.status === "done" ? "text-mute line-through" : ""}`}>
              <span aria-hidden className="mr-1">{KIND_ICON[t.kind]}</span>
              {t.title}
            </span>
          </button>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            {t.due_on && (
              <span className={dueTone(t.due_on, isOpen(t), today)}>
                {niceDate(t.due_on)}
                {isOpen(t) ? ` · ${dueWords(t.due_on, today)}` : ""}
              </span>
            )}
            {t.owner && <span className="text-mute">👤 {t.owner}</span>}
            {!compact && t.stage && <span className="text-mute">{t.stage}</span>}
            {t.kind !== "task" && <span className="badge bg-lilac-100">{KIND_LABEL[t.kind]}</span>}
            {t.priority === 1 && isOpen(t) && <span className="badge bg-rose-100">High</span>}
            {t.checklist.length > 0 && (
              <button type="button" onClick={() => setOpen((o) => !o)} className="font-semibold text-brand-700 hover:underline">
                {doneCount}/{t.checklist.length} steps
              </button>
            )}
          </div>
        </div>
        {!compact && (
          <select
            aria-label="Status"
            value={t.status}
            disabled={busy}
            onChange={(e) => act(() => setTaskStatus(t.id, t.module, e.target.value as TaskStatus))}
            className={`shrink-0 rounded-full border-2 border-ink px-2 py-1 text-xs font-bold ${STATUS_STYLE[t.status]}`}
          >
            {(Object.keys(STATUS_LABEL) as TaskStatus[]).map((s) => (
              <option key={s} value={s}>{STATUS_LABEL[s]}</option>
            ))}
          </select>
        )}
      </div>
      {err && <p className="mt-2 text-sm font-semibold text-rose-500">{err}</p>}
      {open && (
        <div className="mt-3 space-y-3 border-t border-line pt-3 pl-8">
          {t.checklist.length > 0 && (
            <ul className="space-y-1.5">
              {t.checklist.map((c, i) => (
                <li key={i}>
                  <label className="flex items-start gap-2 text-sm">
                    <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--color-lime-500)]" checked={c.done} disabled={busy} onChange={() => act(() => toggleCheck(t.id, t.module, i))} />
                    <span className={c.done ? "text-mute line-through" : ""}>{c.text}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
          {t.detail && <p className="text-sm whitespace-pre-line text-ink-2">{t.detail}</p>}
          <div className="flex flex-wrap items-center gap-2">
            {t.link && (
              <a href={t.link} target="_blank" rel="noopener noreferrer" className="btn-soft">Open link ↗</a>
            )}
            <button type="button" className="btn-soft" onClick={() => setEditing(true)}>Edit</button>
            <button
              type="button"
              className="btn-soft text-rose-500"
              disabled={busy}
              onClick={() => {
                if (confirm(`Delete "${t.title}"?`)) act(() => deleteTask(t.id, t.module));
              }}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </li>
  );
}
