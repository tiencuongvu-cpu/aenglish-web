"use client";
import { stateLabel, useFormAction } from "@/lib/use-action";


/** `value` = what was sent, so the field keeps it after the form resets (also after an error). */
type State = { ok?: string; error?: string; value?: string } | undefined;

/**
 * "Email for tasks and messages": one field + Save. Used on /account, in the reminder card on the
 * dashboards, and by teachers for a student in their class. The server checks the address.
 */
export default function ContactEmailForm({
  action,
  initial = "",
  label = "Email for tasks and messages",
  placeholder = "name@example.com",
  button = "Save",
  id = "contact-email",
  compact = false,
}: {
  action: (prev: State, formData: FormData) => Promise<State>;
  initial?: string;
  label?: string;
  placeholder?: string;
  button?: string;
  id?: string;
  compact?: boolean;
}) {
  const [state, formAction, pending, done] = useFormAction(action, undefined);
  return (
    <form onSubmit={formAction} noValidate className="space-y-1.5" data-contact-email-form>
      <label className="label" htmlFor={id}>{label}</label>
      <div className={`flex gap-2 ${compact ? "" : "flex-wrap sm:flex-nowrap"}`}>
        <input
          className="input min-w-0 flex-1"
          id={id}
          name="contact_email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={254}
          defaultValue={state?.value ?? initial}
          placeholder={placeholder}
          aria-invalid={state?.error ? true : undefined}
          aria-describedby={state ? `${id}-msg` : undefined}
        />
        <button className={compact ? "btn-soft shrink-0" : "btn shrink-0"} disabled={pending}>{stateLabel(pending, done, button, "Saving…", "Saved")}</button>
      </div>
      {state?.ok && <p id={`${id}-msg`} role="status" className="text-sm font-semibold text-lime-700">✓ {state.ok}</p>}
      {state?.error && <p id={`${id}-msg`} role="alert" className="text-sm font-semibold text-rose-500">{state.error}</p>}
    </form>
  );
}
