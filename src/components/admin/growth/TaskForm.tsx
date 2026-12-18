"use client";

import { saveTask } from "@/app/admin/growth-actions";
import { OWNERS, type Module, type Task } from "@/lib/growth/types";
import { stateLabel, useFormAction } from "@/lib/use-action";

type Result = { ok?: string; error?: string } | undefined;

/** Add a task, or edit one (pass `task`). The checklist is one step per line. */
export default function TaskForm({ module, stages, task, onDone }: { module: Module; stages: { key: string; name: string }[]; task?: Task; onDone?: () => void }) {
  const [state, submit, busy, done] = useFormAction<Result>(
    async (p, fd) => {
      const r = await saveTask(p, fd);
      if (!r?.error) onDone?.();
      return r;
    },
    undefined,
    { reset: !task },
  );
  const list = (task?.checklist ?? []).map((i) => `${i.done ? "[x] " : ""}${i.text}`).join("\n");
  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-6" data-task-form>
      <input type="hidden" name="module" value={module} />
      {task && <input type="hidden" name="id" value={task.id} />}
      <label className="sm:col-span-6">
        <span className="label">What needs doing</span>
        <input name="title" className="input" required maxLength={200} defaultValue={task?.title} placeholder="e.g. Ask the adviser to read the abstract" />
      </label>
      <label className="sm:col-span-2">
        <span className="label">Type</span>
        <select name="kind" className="input" defaultValue={task?.kind ?? "task"}>
          <option value="task">Task</option>
          <option value="milestone">Milestone</option>
          <option value="deadline">Deadline</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className="label">Due</span>
        <input type="date" name="due_on" className="input" defaultValue={task?.due_on ?? ""} />
      </label>
      <label className="sm:col-span-2">
        <span className="label">Who</span>
        <input name="owner" className="input" list={`owners-${module}`} defaultValue={task?.owner ?? "An"} maxLength={40} />
        <datalist id={`owners-${module}`}>{OWNERS.map((o) => <option key={o} value={o} />)}</datalist>
      </label>
      <label className="sm:col-span-3">
        <span className="label">Stage</span>
        <select name="stage" className="input" defaultValue={task?.stage ?? stages[0]?.key ?? ""}>
          <option value="">No stage</option>
          {stages.map((s) => (
            <option key={s.key} value={s.key}>{s.key} · {s.name}</option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-3">
        <span className="label">Priority</span>
        <select name="priority" className="input" defaultValue={String(task?.priority ?? 2)}>
          <option value="1">High</option>
          <option value="2">Normal</option>
          <option value="3">Low</option>
        </select>
      </label>
      <label className="sm:col-span-6">
        <span className="label">Steps (one per line; start a line with [x] if it is already done)</span>
        <textarea name="checklist" className="input min-h-24" defaultValue={list} maxLength={6000} placeholder={"Draft\nAdviser reads it\nSubmit"} />
      </label>
      <label className="sm:col-span-4">
        <span className="label">Notes</span>
        <textarea name="detail" className="input min-h-16" defaultValue={task?.detail ?? ""} maxLength={4000} />
      </label>
      <label className="sm:col-span-2">
        <span className="label">Link (optional)</span>
        <input name="link" type="url" className="input" defaultValue={task?.link ?? ""} placeholder="https://" maxLength={500} />
      </label>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-6">
        <button className="btn btn-accent" disabled={busy}>{stateLabel(busy, done, task ? "Save changes" : "Add task", "Saving…", task ? "Saved" : "Added")}</button>
        {onDone && task && <button type="button" className="btn-ghost" onClick={onDone}>Cancel</button>}
        {state?.error && <p className="text-sm font-semibold text-rose-500">{state.error}</p>}
      </div>
    </form>
  );
}
