"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

/**
 * Button states that never get stuck.
 *
 * React's useActionState / useTransition keep `pending` true until the whole page has been
 * re-rendered after a server action (every action here revalidates its page). On a slow page
 * the button kept saying "Saving…" long after the save was done. These hooks track only the
 * action itself: busy while it runs, then `done` for a few seconds (so the label can say
 * "Saved"), then back to normal. Errors clear busy too.
 */

const DONE_MS = 2500;

type WithError = { error?: string } | undefined | null | void;

function friendly(e: unknown) {
  const m = e instanceof Error ? e.message : "";
  if (/fetch|network|load failed/i.test(m)) return "No connection to the site. Check your internet and try again.";
  return m && m.length < 200 ? m : "Something went wrong. Please try again.";
}

/** A server action that ends in redirect() rejects with this; we follow it ourselves. */
function redirectTarget(e: unknown): string | null {
  const d = (e as { digest?: unknown } | null)?.digest;
  if (typeof d !== "string" || !d.startsWith("NEXT_REDIRECT")) return null;
  return d.split(";")[2] || "/";
}

function useDone() {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flash = useCallback(() => {
    setDone(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setDone(false), DONE_MS);
  }, []);
  const clear = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setDone(false);
  }, []);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  return [done, flash, clear] as const;
}

/**
 * Drop-in for `useActionState(action, initial)` on a form. Use the second value as the form's
 * `onSubmit` (not `action`): `<form onSubmit={submit}>`. Returns [state, submit, busy, done].
 * Pass `{ reset: true }` for "add" forms that should empty after a successful save; edit forms
 * keep what was typed.
 */
export function useFormAction<S extends WithError>(
  action: (prev: S, formData: FormData) => Promise<S>,
  initial: S,
  opts: { reset?: boolean } = {},
) {
  const reset = !!opts.reset;
  const [state, setState] = useState<S>(initial);
  const [busy, setBusy] = useState(false);
  const [done, flash, clear] = useDone();
  const latest = useRef(state);
  latest.current = state;
  const running = useRef(false);
  const router = useRouter();

  const submit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (running.current) return;
      const form = e.currentTarget;
      const fd = new FormData(form, (e.nativeEvent as SubmitEvent).submitter ?? undefined);
      running.current = true;
      setBusy(true);
      clear();
      try {
        const r = await action(latest.current, fd);
        setState(r);
        if (!r?.error) {
          flash();
          if (reset) form.reset();
        }
      } catch (err) {
        const to = redirectTarget(err);
        if (to) {
          flash();
          router.push(to);
        } else setState({ error: friendly(err) } as S);
      } finally {
        running.current = false;
        setBusy(false);
      }
    },
    [action, flash, clear, router, reset],
  );

  return [state, submit, busy, done] as const;
}

/**
 * Drop-in for `useTransition()` on buttons: `const [busy, run, done] = useBusy()`, then
 * `run(async () => { ... })`. Busy ends as soon as the work finishes.
 */
export function useBusy() {
  const [busy, setBusy] = useState(false);
  const [done, flash, clear] = useDone();
  const running = useRef(false);
  const router = useRouter();
  const run = useCallback(
    (work: () => unknown) => {
      if (running.current) return;
      running.current = true;
      setBusy(true);
      clear();
      Promise.resolve()
        .then(work)
        .then(
          (r) => {
            if (!(r && typeof r === "object" && "error" in r && (r as { error?: string }).error)) flash();
          },
          (err) => {
            const to = redirectTarget(err);
            if (to) router.push(to);
            else console.error(err);
          },
        )
        .finally(() => {
          running.current = false;
          setBusy(false);
        });
    },
    [flash, clear, router],
  );
  return [busy, run, done] as const;
}

/** The label for a button: "Save" → "Saving…" → "✓ Saved". */
export function stateLabel(busy: boolean, done: boolean, idle: ReactNode, busyText: string, doneText: string): ReactNode {
  return busy ? busyText : done ? `✓ ${doneText}` : idle;
}
