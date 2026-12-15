"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";

/**
 * A form for a server action that shows its state on the button that was pressed:
 * "…" while it runs, then "✓" for a moment when it is done. Unlike a plain
 * `<form action={serverAction}>`, the button never waits for the whole page to reload,
 * and an error is shown next to the form instead of an error page.
 */
export default function ActionForm({
  action,
  children,
  className,
  id,
  reset = false,
}: {
  action: (formData: FormData) => unknown;
  children: ReactNode;
  className?: string;
  id?: string;
  /** Empty the form after a successful save (for "add" forms). */
  reset?: boolean;
}) {
  const router = useRouter();
  const running = useRef(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (running.current) return;
    const form = e.currentTarget;
    const submitter = ((e.nativeEvent as SubmitEvent).submitter as HTMLElement | null) ?? form.querySelector<HTMLElement>("button:not([type=button])");
    const fd = new FormData(form, submitter ?? undefined);
    running.current = true;
    setError("");
    form.dataset.busy = "1";
    if (submitter) submitter.dataset.state = "busy";
    let ok = true;
    try {
      const r = (await action(fd)) as { error?: string } | undefined;
      if (r && typeof r === "object" && r.error) {
        ok = false;
        setError(r.error);
      }
    } catch (err) {
      const digest = (err as { digest?: unknown } | null)?.digest;
      if (typeof digest === "string" && digest.startsWith("NEXT_REDIRECT")) {
        router.push(digest.split(";")[2] || "/");
      } else {
        ok = false;
        const m = err instanceof Error ? err.message : "";
        setError(m && m.length < 200 ? m : "Something went wrong. Please try again.");
      }
    } finally {
      running.current = false;
      delete form.dataset.busy;
      if (submitter) {
        if (ok) {
          submitter.dataset.state = "done";
          setTimeout(() => {
            if (submitter.dataset.state === "done") delete submitter.dataset.state;
          }, 2500);
        } else delete submitter.dataset.state;
      }
      if (ok && reset) form.reset();
    }
  }

  return (
    <form id={id} onSubmit={onSubmit} className={className}>
      {children}
      {error && (
        <span className="basis-full text-sm font-semibold text-rose-500" role="alert">
          {error}
        </span>
      )}
    </form>
  );
}
