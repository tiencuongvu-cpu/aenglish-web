import ActionForm from "@/components/ActionForm";
import { addTask } from "@/app/admin/marketing/actions";
import type { ProgrammeModule } from "@/lib/growth/repeat-tasks";

/** Add your own task: a title, how often, a date for one-offs, and an optional page of this site to open. */
export default function AddTaskForm({
  module,
  today,
}: {
  module: ProgrammeModule;
  today: string;
}) {
  return (
    <ActionForm action={addTask} reset className="card space-y-4 p-5 sm:p-6">
      <input type="hidden" name="module" value={module} />
      <div>
        <p className="eyebrow">Your own task</p>
        <h2 className="h2 mt-1">Add a task</h2>
      </div>
      <div>
        <label className="label" htmlFor={`${module}-title`}>
          What needs doing
        </label>
        <input
          id={`${module}-title`}
          name="title"
          required
          minLength={2}
          maxLength={200}
          className="input"
          placeholder="e.g. Call the English club at Chu Van An school"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={`${module}-kind`}>
            How often
          </label>
          <select
            id={`${module}-kind`}
            name="kind"
            className="input"
            defaultValue="once"
          >
            <option value="once">Once, on a date</option>
            <option value="daily">Every day (Monday–Saturday)</option>
            <option value="weekly">Every week (Monday)</option>
            <option value="monthly">Every month (the 1st)</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor={`${module}-due`}>
            Date (for once)
          </label>
          <input
            id={`${module}-due`}
            type="date"
            name="due_on"
            className="input"
            defaultValue={today}
          />
        </div>
      </div>
      <div>
        <label className="label" htmlFor={`${module}-detail`}>
          Notes (optional)
        </label>
        <textarea
          id={`${module}-detail`}
          name="detail"
          maxLength={1000}
          rows={2}
          className="input"
        />
      </div>
      <div>
        <label className="label" htmlFor={`${module}-href`}>
          Page to open (optional)
        </label>
        <input
          id={`${module}-href`}
          name="href"
          maxLength={300}
          pattern="/[^\s]*"
          className="input"
          placeholder="/admin/messages"
        />
      </div>
      <button type="submit" className="btn btn-accent">
        Add task
      </button>
    </ActionForm>
  );
}
