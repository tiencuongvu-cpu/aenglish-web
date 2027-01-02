"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const PigGame = dynamic(() => import("./PigGame"), {
  ssr: false,
  loading: () => (
    <p className="p-10 text-center text-mute">Opening the pig pen…</p>
  ),
});

export const OPEN_EVENT = "open-pig-talk";

/** Pages where the floating "Play" button would get in the way. */
const HIDE_ON = [
  "/parent",
  "/admin",
  "/teacher",
  "/play",
  "/login",
  "/join",
  "/teach",
  "/pending",
  "/student",
  "/get-app",
  "/andsat",
];

/** Little pig face used on buttons. */
export function PigFace({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M14 18 l-3 -12 l13 7z M50 18 l3 -12 l-13 7z"
        fill="#d8627e"
        stroke="#17152b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle
        cx="32"
        cy="35"
        r="24"
        fill="#f4a3b5"
        stroke="#17152b"
        strokeWidth="2.5"
      />
      <ellipse cx="22" cy="30" rx="3" ry="3.6" fill="#17152b" />
      <ellipse cx="42" cy="30" rx="3" ry="3.6" fill="#17152b" />
      <ellipse
        cx="32"
        cy="42"
        rx="10"
        ry="7.5"
        fill="#d8627e"
        stroke="#17152b"
        strokeWidth="2.5"
      />
      <ellipse cx="28.5" cy="42" rx="1.8" ry="2.8" fill="#9c3b55" />
      <ellipse cx="35.5" cy="42" rx="1.8" ry="2.8" fill="#9c3b55" />
    </svg>
  );
}

/** Any button on the site can open the game window with this. */
export function PlayPigButton({
  className = "btn",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      data-pig-open
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      {children}
    </button>
  );
}

/** Floating "Play Pig Talk" button and the game window it opens. */
export default function PigLauncher({ showButton }: { showButton: boolean }) {
  const path = usePathname();
  const ref = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const hidden = HIDE_ON.some((p) => path.startsWith(p));

  useEffect(() => {
    const show = () => {
      setMounted(true);
      setOpen(true);
      if (ref.current && !ref.current.open) ref.current.showModal();
    };
    window.addEventListener(OPEN_EVENT, show);
    if (typeof location !== "undefined" && location.hash === "#play") show();
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  function close() {
    ref.current?.close();
  }

  return (
    <>
      {showButton && !hidden && !open && (
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
          className="fixed right-4 print:hidden bottom-4 z-40 flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pr-4 pl-1.5 font-bold shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)] transition hover:-translate-y-0.5 hover:bg-rose-100 sm:right-6 sm:bottom-6"
          aria-label="Play Pig Talk, a speaking game"
        >
          <PigFace className="pig-bob h-10 w-10" />
          <span className="text-left leading-tight">
            <span className="block text-sm">Pig Talk</span>
            <span className="block text-[11px] font-semibold text-mute">
              Take a break &amp; speak
            </span>
          </span>
        </button>
      )}
      <dialog
        ref={ref}
        className="pig-window m-auto h-dvh max-h-dvh w-full max-w-none overflow-hidden bg-transparent p-0 sm:h-auto sm:max-h-[calc(100dvh-32px)] sm:w-[min(1080px,calc(100vw-32px))]"
        onClose={() => {
          setOpen(false);
          if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
        }}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
        aria-label="Pig Talk"
      >
        <div className="flex h-full max-h-dvh flex-col overflow-hidden bg-paper sm:max-h-[calc(100dvh-32px)] sm:rounded-3xl sm:border-2 sm:border-ink sm:shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)]">
          <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-4 py-2.5 sm:px-5">
            <div className="flex items-center gap-2.5">
              <PigFace className="h-9 w-9" />
              <div>
                <p className="font-display text-xl leading-none font-bold">
                  Pig Talk
                </p>
                <p className="hidden text-xs text-mute sm:block">
                  Talk about the news. Good English makes your pig grow.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/play"
                className="btn-soft hidden sm:inline-flex"
                onClick={close}
              >
                Full screen
              </Link>
              <button
                type="button"
                onClick={close}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-lg font-bold hover:bg-rose-100"
                aria-label="Close Pig Talk"
              >
                ✕
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-3 sm:p-5">
            {mounted && <PigGame variant="window" />}
          </div>
        </div>
      </dialog>
    </>
  );
}
