"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { shareText, type Mark } from "@/lib/word-game";

type Info = { week: string; number: number; length: number; level: string | null; tries: number };
type Answer = { word: string; meaning: string; example: string; slug: string; title: string; level: string | null };
type Game = { guesses: string[]; marks: Mark[][]; solved: boolean; done: boolean; answer: Answer | null; saved: boolean };

const EMPTY: Game = { guesses: [], marks: [], solved: false, done: false, answer: null, saved: false };
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aenglish.online";
const KEY = (week: string) => `aenglish-word-game:${week}`;
const ROWS = ["qwertyuiop", "asdfghjkl", "+zxcvbnm-"];

const TILE: Record<Mark | "typed" | "empty", string> = {
  c: "border-lime-500 bg-lime-500 text-white",
  p: "border-tang-500 bg-tang-500 text-ink",
  a: "border-mute bg-mute text-white",
  typed: "border-ink bg-white text-ink",
  empty: "border-line bg-white text-ink",
};
const KEYCOL: Record<Mark, string> = { c: "bg-lime-500 text-white", p: "bg-tang-500 text-ink", a: "bg-mute text-white" };
const WORDS: Record<Mark, string> = { c: "right place", p: "in the word, wrong place", a: "not in the word" };

function load(week: string): Game {
  try {
    const raw = localStorage.getItem(KEY(week));
    return raw ? { ...EMPTY, ...(JSON.parse(raw) as Game) } : EMPTY;
  } catch {
    return EMPTY;
  }
}
function store(week: string, g: Game) {
  try {
    localStorage.setItem(KEY(week), JSON.stringify(g));
  } catch {
    /* private mode: the game still works, it just isn't kept */
  }
}

/** Word of the Week: guess the word in 6 tries. The server checks every guess. */
export default function WordGame() {
  const [info, setInfo] = useState<Info | null>(null);
  const [game, setGame] = useState<Game>(EMPTY);
  const [current, setCurrent] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const [shared, setShared] = useState<string | null>(null);
  const [kept, setKept] = useState<"idle" | "saving" | "saved" | string>("idle"); // "Save to My words"
  const [loadKey, setLoadKey] = useState(0); // bump to load the game again (a new week started)
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = useCallback((msg: string) => {
    setFlash(msg);
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(null), 2200);
  }, []);

  const send = useCallback(async (week: string, guesses: string[]) => {
    setBusy(true);
    try {
      const res = await fetch("/api/game", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ week, guesses }) });
      const data = await res.json().catch(() => ({}));
      if (res.status === 409 && data.newWeek) {
        say(data.error ?? "A new word is ready!");
        setGame(EMPTY);
        setCurrent("");
        setLoadKey((k) => k + 1);
        return;
      }
      if (!res.ok) {
        say(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      const next: Game = {
        guesses: guesses.slice(0, data.marks.length),
        marks: data.marks,
        solved: !!data.solved,
        done: !!data.done,
        answer: data.answer ?? null,
        saved: !!data.saved,
      };
      setGame(next);
      setCurrent("");
      store(week, next);
    } catch {
      say("No connection. Check your internet and press Enter again.");
    } finally {
      setBusy(false);
    }
  }, [say]);

  const start = useCallback(async () => {
    setError(null);
    try {
      const res = await fetch("/api/game", { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "The game could not load. Please try again later.");
        return;
      }
      const i = data as Info;
      setInfo(i);
      const saved = load(i.week);
      setGame(saved);
      // A finished game whose answer wasn't kept (closed mid-request): ask again.
      if (saved.done && !saved.answer && saved.guesses.length) void send(i.week, saved.guesses);
    } catch {
      setError("The game could not load. Check your internet and refresh the page.");
    }
  }, [send]);

  useEffect(() => {
    void start();
  }, [start, loadKey]);
  useEffect(() => () => {
    if (flashTimer.current) clearTimeout(flashTimer.current);
  }, []);

  const press = useCallback(
    (key: string) => {
      if (!info || game.done || busy) return;
      if (key === "enter") {
        if (current.length < info.length) return say(`The word has ${info.length} letters.`);
        void send(info.week, [...game.guesses, current]);
      } else if (key === "back") setCurrent((c) => c.slice(0, -1));
      else if (/^[a-z]$/.test(key)) setCurrent((c) => (c.length < info.length ? c + key : c));
    },
    [busy, current, game, info, say, send],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      const k = e.key.toLowerCase();
      if (k === "enter") {
        // Enter on a focused button (e.g. Share) should press that button, not send a guess.
        if (t?.tagName === "BUTTON" || t?.tagName === "A") return;
        e.preventDefault();
        press("enter");
      } else if (k === "backspace") {
        e.preventDefault();
        press("back");
      } else if (/^[a-z]$/.test(k)) press(k);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press]);

  async function keepWord() {
    if (!game.answer) return;
    setKept("saving");
    try {
      const res = await fetch("/api/words", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "add", slug: game.answer.slug, word: game.answer.word }) });
      const data = await res.json().catch(() => ({}));
      setKept(res.ok ? "saved" : (data.error ?? "The word could not be saved."));
    } catch {
      setKept("No connection: the word was not saved.");
    }
  }

  async function share() {
    if (!info) return;
    const text = shareText(info.number, game.marks, game.solved, `${SITE}/word-game`);
    try {
      if (navigator.share) {
        await navigator.share({ text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setShared("Copied! Paste it to your friends.");
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setShared(text); // no share or clipboard: show the text so it can be copied by hand
    }
  }

  if (error) return <p className="card text-center text-lg">{error}</p>;
  if (!info) return <p className="p-10 text-center text-mute">Loading this week&apos;s word…</p>;

  // best colour for each letter so far, for the keyboard
  const keyMark: Record<string, Mark> = {};
  game.marks.forEach((row, r) =>
    row.forEach((m, i) => {
      const ch = game.guesses[r]?.[i];
      if (!ch) return;
      const old = keyMark[ch];
      if (m === "c" || (m === "p" && old !== "c") || !old) keyMark[ch] = m;
    }),
  );

  const rows = Array.from({ length: info.tries }, (_, r) => {
    if (r < game.guesses.length) return { letters: game.guesses[r].split(""), marks: game.marks[r] };
    if (r === game.guesses.length && !game.done) return { letters: current.split(""), marks: null };
    return { letters: [] as string[], marks: null };
  });

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-5">
      <p className="text-center text-sm font-bold text-mute">
        Game #{info.number} · {info.length} letters{info.level ? ` · from a ${info.level} lesson` : ""} · {info.tries} tries
      </p>

      <div className="grid w-full gap-1.5" role="grid" aria-label="Your guesses">
        {rows.map((row, r) => (
          <div
            key={r}
            role="row"
            className="grid justify-center gap-1.5"
            style={{ gridTemplateColumns: `repeat(${info.length}, minmax(0, 3.6rem))` }}
            aria-label={row.marks ? `Guess ${r + 1}: ${row.letters.join("").toUpperCase()}` : `Row ${r + 1}`}
          >
            {Array.from({ length: info.length }, (_, i) => {
              const ch = row.letters[i] ?? "";
              const state = row.marks ? row.marks[i] : ch ? "typed" : "empty";
              return (
                <div
                  key={i}
                  role="gridcell"
                  aria-label={row.marks ? `${ch.toUpperCase()}, ${WORDS[row.marks[i]]}` : ch ? ch.toUpperCase() : "empty"}
                  className={`flex aspect-square items-center justify-center rounded-lg border-2 font-display text-2xl font-bold uppercase sm:text-3xl ${TILE[state]}`}
                >
                  {ch}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <p className="min-h-6 text-center text-sm font-bold" aria-live="polite">
        {flash ?? (busy ? "Checking…" : "")}
      </p>

      {game.done && game.answer ? (
        <div className="card-pop w-full p-6 text-center">
          <p className="eyebrow">{game.solved ? `Solved in ${game.marks.length}/${info.tries}!` : "Good try!"}</p>
          <p className="mt-2 font-display text-4xl font-bold tracking-tight">{game.answer.word}</p>
          <p className="mt-3 text-lg text-ink-2">{game.answer.meaning}</p>
          {game.answer.example && <p className="mt-2 text-mute italic">&ldquo;{game.answer.example}&rdquo;</p>}
          <p className="mt-4 text-sm font-semibold">
            From the lesson{" "}
            <Link href={`/library/${game.answer.slug}`} className="text-brand-600 underline decoration-2 underline-offset-4 hover:text-brand-700">
              {game.answer.title}
            </Link>
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button type="button" className="btn btn-accent" onClick={share}>Share</button>
            <Link href={`/library/${game.answer.slug}`} className="btn-ghost">Read the lesson</Link>
            {game.saved && kept !== "saved" && (
              <button type="button" className="btn-ghost" onClick={keepWord} disabled={kept === "saving"}>
                {kept === "saving" ? "Saving…" : "☆ Save to My words"}
              </button>
            )}
          </div>
          {kept === "saved" && (
            <p className="mt-3 text-sm font-bold text-lime-700" aria-live="polite">
              ★ Saved. Review it in <Link href="/student/words" className="underline">My words</Link>.
            </p>
          )}
          {kept !== "idle" && kept !== "saving" && kept !== "saved" && <p className="mt-3 text-sm font-bold text-rose-600" aria-live="polite">{kept}</p>}
          {shared && (shared.startsWith("Copied") ? <p className="mt-3 text-sm font-bold text-lime-700" aria-live="polite">{shared}</p> : <textarea readOnly className="input mt-3 h-40 text-sm" value={shared} aria-label="Your result to copy" />)}
          <p className="mt-5 text-sm text-mute">
            {game.saved ? "Saved to your study days." : "A new word every Monday. Students who log in get this game counted in their study streak."}
          </p>
        </div>
      ) : (
        <div className="w-full space-y-1.5 select-none" aria-label="Keyboard">
          {ROWS.map((row) => (
            <div key={row} className="flex justify-center gap-1.5">
              {row.split("").map((k) => {
                const key = k === "+" ? "enter" : k === "-" ? "back" : k;
                const wide = key === "enter" || key === "back";
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => press(key)}
                    onMouseDown={(e) => e.preventDefault()} // keep focus off the key, so the real Enter key still sends the guess
                    disabled={busy || game.done}
                    className={`flex h-14 items-center justify-center rounded-lg font-bold uppercase transition active:scale-95 ${wide ? "flex-[1.6] text-xs" : "flex-1 text-base"} ${keyMark[key] ? KEYCOL[keyMark[key]] : "bg-paper-2 text-ink hover:bg-line"}`}
                    aria-label={key === "enter" ? "Enter" : key === "back" ? "Delete letter" : `${key.toUpperCase()}${keyMark[key] ? `, ${WORDS[keyMark[key]]}` : ""}`}
                  >
                    {key === "enter" ? "Enter" : key === "back" ? "⌫" : key}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
