"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const HASH = /^#report=(.+)$/;
const read = (own: string) => {
  const m = HASH.exec(location.hash);
  try {
    const v = m ? decodeURIComponent(m[1]) : null;
    return v && (own ? v.startsWith(own) : !v.startsWith("rec.")) ? v : null;
  } catch {
    return null;
  }
};
type Here = { rpDepth?: number; rpRoot?: boolean } | null;

/**
 * Which report is open. It lives in the address (#report=task.123), so the phone's Back button goes back one
 * report and then closes, and coming back from a full page opens the same report again. `own` is the start of
 * the addresses that belong to this part, when a page has two parts with reports ("rec." = RecordCharts).
 */
export function useReport(own = "") {
  const [view, setView] = useState<string | null>(null);
  const [depth, setDepth] = useState(0);
  useEffect(() => {
    const sync = () => {
      setView(read(own));
      setDepth((history.state as Here)?.rpDepth ?? 0);
    };
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, [own]);
  const open = useCallback((next: string) => {
    const now = read(own);
    if (now === next) return;
    const here = history.state as Here;
    const d = now ? (here?.rpDepth ?? 0) + 1 : 1;
    history.pushState({ rpDepth: d, rpRoot: now ? !!here?.rpRoot : true }, "", `#report=${encodeURIComponent(next)}`);
    // A report that belongs to another section: that section opens with it.
    if (read(own) !== next) return void window.dispatchEvent(new HashChangeEvent("hashchange"));
    setView(next);
    setDepth(d);
  }, [own]);
  const back = useCallback(() => history.back(), []);
  const close = useCallback(() => {
    const here = history.state as Here;
    if (here?.rpRoot && here.rpDepth) return history.go(-here.rpDepth);
    history.replaceState(null, "", location.pathname + location.search); // opened straight from a link
    setView(null);
    setDepth(0);
  }, []);
  return { view, open, back: depth > 1 ? back : null, close };
}

/** The panel a report opens in: at the side on a computer, from the bottom on a phone. */
export function Sheet({ view, onBack, onClose, eyebrow, title, children }: { view: string | null; onBack: (() => void) | null; onClose: () => void; eyebrow?: string; title?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const top = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (view && !d.open) d.showModal();
    if (!view && d.open) d.close();
    d.scrollTop = 0;
    if (view) top.current?.focus({ preventScroll: true });
  }, [view]);
  return (
    <dialog
      ref={ref}
      className="rp-sheet bg-white p-0 text-ink shadow-2xl"
      aria-labelledby="report-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      data-report={view ?? undefined}
    >
      {view && (
        <div className="flex min-h-full flex-col">
          <div className="sticky top-0 z-40 flex items-start gap-3 border-b border-line bg-white px-4 py-3 sm:px-6">
            {onBack && <button type="button" onClick={onBack} className="btn-soft mt-0.5 shrink-0" aria-label="Back to the report before">←</button>}
            <div className="min-w-0 flex-1">
              {eyebrow && <p className="text-xs font-bold text-mute">{eyebrow}</p>}
              <h2 ref={top} tabIndex={-1} id="report-title" className="font-display text-xl leading-tight font-extrabold break-words outline-none">{title}</h2>
            </div>
            <button type="button" onClick={onClose} className="btn-soft mt-0.5 shrink-0" aria-label="Close the report">✕</button>
          </div>
          <div key={view} className="space-y-6 px-4 py-5 pb-12 sm:px-6">{children}</div>
        </div>
      )}
    </dialog>
  );
}
