"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  computeDelta,
  feedPen,
  hunger,
  NEW_PEN,
  nextStage,
  STAGES,
  stageOf,
  TARGETS,
  type Mood,
  type Pen,
  type PigReply,
  type QuestionType,
  type Scores,
  type Target,
} from "@/lib/pig/engine";
import { recordedCheck, speakParts } from "@/components/Speak";
import { pigSentences, pigSpeech } from "@/lib/pig/lines";
import PigSvg from "./PigSvg";
import { useVoice, type VoiceResult } from "./useVoice";

type StoryInfo = { slug: string; title: string; excerpt: string; level: string | null; date: string | null };
type Info = { signedIn: boolean; role: string | null; ai: boolean; stories: StoryInfo[]; defaultName: string };
type Msg = {
  id: number;
  who: "pig" | "me";
  text: string;
  question?: string;
  word?: { word: string; meaning: string } | null;
  fix?: PigReply["correction"];
  suspects?: PigReply["suspect_words"];
  delta?: number;
  audioUrl?: string | null;
  spoken?: boolean;
  note?: string | null;
  mood?: PigReply["mood"];
  kind?: ReplyKind;
};

const GUEST_KEY = "an-pig-guest";
const PREFS_KEY = "an-pig-prefs";
let msgId = 1;

async function api<T>(body: Record<string, unknown>): Promise<T> {
  const res = await fetch("/api/pig", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error ?? "Connection hiccup. Try again.");
  return data as T;
}

/** The pig talks in the site's one natural voice (British, like the Aenglish TV intro), at normal speed.
 *  Only recorded sentences are spoken (see pigSpeech); nothing is read by the robotic browser voice. */
function sayParts(parts: string[], on: boolean) {
  if (!on || !parts.length) return;
  try {
    speakParts(parts, { accent: "en-GB" });
  } catch {}
}
type ReplyKind = "open" | "answer" | "skip";
async function sayReply(r: Pick<PigReply, "reaction" | "next_question" | "mood">, on: boolean, seed: number, kind: ReplyKind) {
  if (!on) return;
  const has = await recordedCheck("en-GB");
  sayParts(pigSpeech(r, has, seed, kind), on);
}

function MicIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="2.5" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3.5M8.5 21.5h7" />
    </svg>
  );
}

/** A small play button for recorded text only: hidden when the text has no natural recording. */
function SpeakerBtn({ text, on, label = "Listen" }: { text: string; on: boolean; label?: string }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let live = true;
    void recordedCheck("en-GB").then((has) => live && setOk(pigSentences(text).every(has)));
    return () => {
      live = false;
    };
  }, [text]);
  if (!ok) return null;
  return <PlayBtn onClick={() => sayParts(pigSentences(text), true)} label={label} on={on} />;
}

function PlayBtn({ onClick, label, on }: { onClick: () => void; label: string; on: boolean }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex items-center gap-1 rounded-full border border-ink/20 bg-white px-2 py-0.5 text-xs font-bold hover:bg-lime-300" title={on ? label : `${label} (pig voice is off, but you can still play this)`}>
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7" />
      </svg>
      {label}
    </button>
  );
}

export default function PigGame({ variant = "window" }: { variant?: "window" | "page" }) {
  const [info, setInfo] = useState<Info | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [pen, setPen] = useState<Pen>(NEW_PEN());
  const [target, setTarget] = useState<Target>("B1");
  const [voiceOn, setVoiceOn] = useState(true);
  const [autoFeed, setAutoFeed] = useState(true);
  const [slug, setSlug] = useState<string | null>(null);
  const [question, setQuestion] = useState<{ q: string; t: QuestionType } | null>(null);
  const [turn, setTurn] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [banner, setBanner] = useState<string | null>(null);
  const [mood, setMood] = useState<Mood>("sleepy");
  const [motion, setMotion] = useState<"hop" | "wobble" | null>(null);
  const [pop, setPop] = useState<{ d: number; k: number } | null>(null);
  const [scores, setScores] = useState<Scores | null>(null);
  const [lastDelta, setLastDelta] = useState<number | null>(null);
  const [answer, setAnswer] = useState("");
  const [spoken, setSpoken] = useState(false);
  const [lastVoice, setLastVoice] = useState<{ conf: number | null; audioUrl: string | null } | null>(null);
  const [renaming, setRenaming] = useState(false);
  const [nameDraft, setNameDraft] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const history = useRef<{ role: "pig" | "me"; text: string }[]>([]);
  const isStudent = info?.role === "student";

  // ---------- loading ----------
  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem(PREFS_KEY) ?? "{}");
      if (TARGETS.some((t) => t.code === p.target)) setTarget(p.target);
      if (typeof p.voiceOn === "boolean") setVoiceOn(p.voiceOn);
      if (typeof p.autoFeed === "boolean") setAutoFeed(p.autoFeed);
    } catch {
      /* first visit */
    }
    api<Info & { pen: Pen | null; note: string | null }>({ action: "state" })
      .then((d) => {
        setInfo(d);
        if (d.pen) setPen(d.pen);
        else {
          let local: Pen = NEW_PEN(d.defaultName);
          try {
            const saved = JSON.parse(localStorage.getItem(GUEST_KEY) ?? "null");
            if (saved && typeof saved.kg === "number") local = { ...local, ...saved };
          } catch {
            /* ignore */
          }
          const h = hunger(local);
          if (h.loss > 0) setBanner(`${local.pig_name} waited ${h.missed} day${h.missed > 1 ? "s" : ""} without a chat and lost ${h.loss.toFixed(1)} kg.`);
          setPen(h.pen);
        }
        if (d.note) setBanner(d.note);
        setSlug(d.stories[0]?.slug ?? null);
      })
      .catch((e: Error) => setLoadError(e.message));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ target, voiceOn, autoFeed }));
    } catch {
      /* private mode */
    }
  }, [target, voiceOn, autoFeed]);

  useEffect(() => {
    if (info && !isStudent) {
      try {
        localStorage.setItem(GUEST_KEY, JSON.stringify(pen));
      } catch {
        /* private mode */
      }
    }
  }, [pen, info, isStudent]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  useEffect(() => () => {
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
  }, []);

  // ---------- talking to the pig ----------
  const showReply = useCallback(
    (r: PigReply, extra: Partial<Msg> = {}, kind: ReplyKind = "answer") => {
      const id = msgId++;
      setMsgs((m) => [...m, { id, who: "pig", text: r.reaction, question: r.next_question, word: r.new_word, mood: r.mood, kind, ...extra }]);
      setMood(r.mood ?? "happy");
      setQuestion(r.next_question ? { q: r.next_question, t: r.question_type ?? "personal" } : null);
      setTurn((t) => t + 1);
      history.current = [...history.current, { role: "pig" as const, text: `${r.reaction} ${r.next_question}` }].slice(-8);
      void sayReply(r, voiceOn, id, kind);
    },
    [voiceOn],
  );

  const startTopic = useCallback(
    async (newSlug?: string | null) => {
      if (busy || !info) return;
      const s = newSlug === undefined ? slug : newSlug;
      setSlug(s);
      history.current = [];
      setBusy("Rummaging through the news trough…");
      try {
        const d = await api<{ reply: PigReply }>({ action: "open", slug: s, target, turn: 0, history: [], guestName: pen.pig_name });
        setTurn(0);
        setBusy(null);
        showReply(d.reply, {}, "open");
        setTurn(1);
      } catch (e) {
        setBusy(null);
        setBanner((e as Error).message);
      }
    },
    [busy, info, slug, target, pen.pig_name, showReply],
  );

  const feed = useCallback(
    async (text: string, how: { spoken: boolean; conf: number | null; audioUrl: string | null }) => {
      const a = text.trim();
      if (!a || busy) return;
      if (!question) {
        await startTopic();
        return;
      }
      setMsgs((m) => [...m, { id: msgId++, who: "me", text: a, audioUrl: how.audioUrl, spoken: how.spoken }]);
      history.current = [...history.current, { role: "me" as const, text: a }].slice(-8);
      setAnswer("");
      setSpoken(false);
      setLastVoice(null);
      setBusy("Chewing on that…");
      try {
        const d = await api<{ reply: PigReply; delta: number; pen: Pen | null; note: string | null }>({
          action: "answer",
          slug,
          question: question.q,
          questionType: question.t,
          turn,
          answer: a,
          spoken: how.spoken,
          conf: how.conf,
          history: history.current.slice(0, -1),
          target,
          guestName: pen.pig_name,
        });
        setBusy(null);
        const delta = d.pen ? d.delta : computeDelta(d.reply, how.spoken);
        if (d.pen) setPen(d.pen);
        else setPen((p) => feedPen(p, delta));
        setScores(d.reply.scores ?? null);
        setLastDelta(delta);
        setPop({ d: delta, k: Date.now() });
        setMotion(delta > 0 ? "hop" : delta < 0 ? "wobble" : null);
        setTimeout(() => setMotion(null), 1600);
        showReply(d.reply, { fix: d.reply.correction, suspects: how.spoken ? d.reply.suspect_words : [], delta, note: d.note });
      } catch (e) {
        setBusy(null);
        setMsgs((m) => m.slice(0, -1));
        history.current = history.current.slice(0, -1);
        setAnswer(a);
        setBanner((e as Error).message);
      }
    },
    [busy, question, startTopic, slug, turn, target, pen.pig_name, showReply],
  );

  const onVoice = useCallback(
    (r: VoiceResult) => {
      if (!r.text) {
        voice.setError("I didn't catch anything. Tap the mic and speak a bit louder, or type your answer.");
        return;
      }
      if (autoFeed && question) void feed(r.text, { spoken: true, conf: r.conf, audioUrl: r.audioUrl });
      else {
        setAnswer((prev) => (prev ? `${prev.trim()} ${r.text}` : r.text));
        setSpoken(true);
        setLastVoice({ conf: r.conf, audioUrl: r.audioUrl });
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [autoFeed, question, feed],
  );
  const voice = useVoice({ lang: "en-US", onDone: onVoice });

  const toggleMic = useCallback(() => {
    if (voice.listening) voice.stop();
    else {
      if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
      void voice.start();
    }
  }, [voice]);

  // hold the space bar to talk (when not typing in a box)
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.code !== "Space" || e.repeat || /INPUT|TEXTAREA|SELECT|BUTTON/.test(t.tagName) || !voice.supported || busy || !question) return;
      e.preventDefault();
      if (!voice.listening) toggleMic();
    };
    const up = (e: KeyboardEvent) => {
      if (e.code === "Space" && voice.listening) {
        const t = e.target as HTMLElement;
        if (/INPUT|TEXTAREA|SELECT|BUTTON/.test(t.tagName)) return;
        e.preventDefault();
        voice.stop();
      }
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [voice, toggleMic, busy, question]);

  async function skip() {
    if (busy || !question) return;
    setBusy("Sulking…");
    try {
      const d = await api<{ reply: PigReply }>({ action: "skip", slug, question: question.q, turn, target, history: history.current, guestName: pen.pig_name });
      setBusy(null);
      showReply(d.reply, {}, "skip");
    } catch (e) {
      setBusy(null);
      setBanner((e as Error).message);
    }
  }

  async function rename() {
    const n = nameDraft.trim().slice(0, 24);
    setRenaming(false);
    if (!n || n === pen.pig_name) return;
    if (isStudent) {
      try {
        const d = await api<{ pen: Pen }>({ action: "rename", name: n });
        setPen(d.pen);
      } catch (e) {
        setBanner((e as Error).message);
      }
    } else setPen((p) => ({ ...p, pig_name: n }));
  }

  async function toggleBoard() {
    try {
      const d = await api<{ pen: Pen }>({ action: "visibility", show: !pen.show_on_board });
      setPen(d.pen);
    } catch (e) {
      setBanner((e as Error).message);
    }
  }

  // ---------- view ----------
  const st = stageOf(pen.kg);
  const nx = nextStage(pen.kg);
  const progress = nx ? Math.max(4, Math.min(100, ((pen.kg - st.min) / (nx.min - st.min)) * 100)) : 100;
  const story = info?.stories.find((s) => s.slug === slug) ?? null;
  const started = msgs.length > 0;
  const tall = variant === "page" ? "h-[82dvh] lg:h-[640px]" : "h-[calc(100dvh-104px)] sm:h-[calc(100dvh-170px)] lg:h-[min(640px,calc(100dvh-170px))]";

  if (loadError)
    return (
      <div className="p-8 text-center">
        <p className="font-display text-2xl">Oink… the pen is locked.</p>
        <p className="mt-2 text-mute">{loadError}</p>
      </div>
    );

  return (
    <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
      {/* ---------- the pen ---------- */}
      <section aria-label="Your pig" className="order-2 flex flex-col gap-3 lg:order-none">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-white">
          <PigSvg kg={pen.kg} mood={busy ? "okay" : mood} motion={motion} className="block h-auto w-full" />
          <span className="absolute top-2 left-2 rounded-full border border-line bg-rose-100 px-2.5 py-0.5 text-xs font-extrabold">{st.name}</span>
          <span className="absolute top-2 right-2 rounded-full border border-ink/20 bg-white px-2 py-0.5 text-xs font-bold">{busy ? "thinking" : mood}</span>
          {pop && (
            <span key={pop.k} className={`pig-pop absolute top-[18%] left-1/2 font-display text-3xl font-bold ${pop.d >= 0 ? "text-lime-700" : "text-rose-500"}`} aria-live="polite">
              {pop.d > 0 ? "+" : ""}
              {pop.d.toFixed(1)} kg
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          {renaming ? (
            <form
              className="flex w-full gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void rename();
              }}
            >
              <input className="input min-h-9 py-1" value={nameDraft} maxLength={24} autoFocus onChange={(e) => setNameDraft(e.target.value)} aria-label="New pig name" />
              <button className="btn min-h-9 px-3">Save</button>
            </form>
          ) : (
            <>
              <p className="font-display text-2xl font-bold">{pen.pig_name}</p>
              <button
                type="button"
                className="text-xs font-bold text-mute underline decoration-dotted"
                onClick={() => {
                  setNameDraft(pen.pig_name);
                  setRenaming(true);
                }}
              >
                rename
              </button>
            </>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-2xl border-2 border-dashed border-ink/40 bg-butter-100 p-3 text-center">
          <div>
            <p className="text-[10px] font-extrabold tracking-wider text-mute uppercase">Weight</p>
            <p className="font-mono text-xl font-bold tabular-nums">{pen.kg.toFixed(1)}<small className="text-xs"> kg</small></p>
          </div>
          <div>
            <p className="text-[10px] font-extrabold tracking-wider text-mute uppercase">Last answer</p>
            <p className={`font-mono text-xl font-bold tabular-nums ${lastDelta == null ? "" : lastDelta > 0 ? "text-lime-700" : lastDelta < 0 ? "text-rose-500" : ""}`}>
              {lastDelta == null ? "–" : `${lastDelta > 0 ? "+" : ""}${lastDelta.toFixed(1)}`}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-extrabold tracking-wider text-mute uppercase">Streak</p>
            <p className="font-mono text-xl font-bold tabular-nums">{pen.streak}<small className="text-xs"> {pen.streak === 1 ? "day" : "days"}</small></p>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold text-mute">
            <span>{st.name}</span>
            <span>{nx ? `${(nx.min - pen.kg).toFixed(1)} kg to ${nx.name}` : "Top of the farm!"}</span>
          </div>
          <div className="mt-1 h-3 overflow-hidden rounded-full border border-line bg-white">
            <div className="h-full bg-rose-500 transition-all duration-700" style={{ width: `${progress}%` }} />
          </div>
          <p className="sr-only">Stages: {STAGES.map((s) => `${s.name} from ${s.min} kg`).join(", ")}</p>
        </div>

        {scores && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2" aria-label="Scores for your last answer">
            {(
              [
                ["answer", "Answer"],
                ["grammar", "Grammar"],
                ["vocabulary", "Vocabulary"],
                ["fluency", "Fluency"],
              ] as const
            ).map(([k, l]) => (
              <div key={k} className="text-xs font-bold text-mute">
                <div className="flex justify-between">
                  <span>{l}</span>
                  <span className="font-mono text-ink">{scores[k]}/10</span>
                </div>
                <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-paper-2">
                  <div className="h-full bg-brand-600 transition-all duration-700" style={{ width: `${scores[k] * 10}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="rounded-2xl bg-paper-2 p-3 text-xs leading-5">
          {isStudent ? (
            <label className="flex cursor-pointer items-start gap-2">
              <input type="checkbox" className="mt-0.5 h-4 w-4 accent-brand-600" checked={pen.show_on_board} onChange={toggleBoard} />
              <span>
                <b>Show my pig in the Hall of Fame.</b> Only your given name and your pig appear on the <Link href="/hall-of-fame#pig-board" className="font-bold text-brand-700 underline">board</Link>.
              </span>
            </label>
          ) : info?.signedIn ? (
            <p>Teachers can play too, but only students&apos; pigs go on the Hall of Fame board. This pig is saved on this device.</p>
          ) : (
            <p>
              You&apos;re playing as a guest, so your pig lives on this device. <Link href="/login" className="font-bold text-brand-700 underline">Sign in</Link> as a student to save it and get on the{" "}
              <Link href="/hall-of-fame#pig-board" className="font-bold text-brand-700 underline">Hall of Fame board</Link>.
            </p>
          )}
        </div>
      </section>

      {/* ---------- the chat ---------- */}
      <section aria-label="Talk to your pig" className={`order-1 flex min-h-[460px] flex-col overflow-hidden rounded-2xl border border-line bg-white lg:order-none ${tall}`}>
        {/* phones: a small pig and its weight above the chat (the full pen is below) */}
        <div className="flex items-center gap-3 border-b border-line bg-sky-100 px-3 py-1.5 lg:hidden">
          <div className="relative h-14 w-[74px] shrink-0 overflow-hidden rounded-xl border border-line bg-white">
            <PigSvg kg={pen.kg} mood={busy ? "okay" : mood} motion={motion} className="h-full w-full" />
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate font-display font-bold">{pen.pig_name} · {st.name}</p>
            <p className="font-mono text-sm font-bold">
              {pen.kg.toFixed(1)} kg
              {lastDelta != null && <span className={lastDelta > 0 ? "text-lime-700" : lastDelta < 0 ? "text-rose-500" : ""}> ({lastDelta > 0 ? "+" : ""}{lastDelta.toFixed(1)})</span>}
              <span className="font-sans text-xs font-semibold text-mute"> · streak {pen.streak}</span>
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 border-b border-line bg-paper px-3 py-2">
          <label className="flex w-full min-w-0 items-center gap-2 text-xs font-bold text-mute sm:w-auto sm:flex-1">
            Topic
            <select
              className="min-w-0 flex-1 truncate rounded-lg border border-line bg-white px-2 py-1.5 text-sm text-ink"
              value={slug ?? ""}
              onChange={(e) => void startTopic(e.target.value || null)}
              disabled={!!busy || !info}
            >
              {info?.stories.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
              <option value="">Everyday chat (no story)</option>
            </select>
          </label>
          <label className="flex items-center gap-1.5 text-xs font-bold text-mute">
            Level
            <select className="rounded-lg border border-line bg-white px-2 py-1.5 text-sm text-ink" value={target} onChange={(e) => setTarget(e.target.value as Target)}>
              {TARGETS.map((t) => (
                <option key={t.code} value={t.code}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className={`rounded-full border px-2.5 py-1 text-xs font-bold ${voiceOn ? "border-ink bg-lime-300" : "border-line bg-white text-mute"}`} aria-pressed={voiceOn} onClick={() => setVoiceOn((v) => !v)}>
            {voiceOn ? "Pig voice on" : "Pig voice off"}
          </button>
        </div>

        {banner && (
          <div className="flex items-start justify-between gap-3 border-b border-line bg-butter-100 px-4 py-2 text-sm">
            <span>{banner}</span>
            <button type="button" className="text-xs font-bold text-mute" onClick={() => setBanner(null)} aria-label="Close message">
              ✕
            </button>
          </div>
        )}

        <div ref={logRef} className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
          {!started && !busy && (
            <div className="mx-auto flex h-full max-w-sm flex-col items-center justify-center gap-4 text-center">
              <p className="text-ink-2">
                {pen.pig_name} is asleep in the straw. Wake {pen.pig_name} up for a piece of this week&apos;s news, then answer the questions out loud.{" "}
                <b>Good answers make your pig grow.</b>
              </p>
              {story && <p className="rounded-xl bg-paper px-3 py-2 text-sm"><b>Today&apos;s story:</b> {story.title}</p>}
              <button type="button" className="btn btn-accent btn-lg" onClick={() => void startTopic()} disabled={!info}>
                {info ? `Wake ${pen.pig_name} up` : "Opening the pen…"}
              </button>
              <ul className="space-y-1 text-left text-xs text-mute">
                <li>🎙 Tap the big mic, talk, then stop talking. {pen.pig_name} listens and answers by itself.</li>
                <li>⌨️ On a computer you can also hold the <kbd className="rounded border border-line bg-paper px-1">Space</kbd> bar while you talk.</li>
                <li>✍️ Prefer typing? Type in the box and press Feed.</li>
              </ul>
            </div>
          )}

          {msgs.map((m) =>
            m.who === "me" ? (
              <div key={m.id} className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-sky-100 px-4 py-2.5">
                <p className="text-xs font-extrabold text-mute">You {m.spoken ? "· spoken" : "· typed"}</p>
                <p className="whitespace-pre-wrap">{m.text}</p>
                {m.audioUrl && (
                  <div className="mt-2">
                    <p className="text-[11px] font-bold text-mute">Hear yourself:</p>
                    <audio controls src={m.audioUrl} className="h-8 w-full max-w-[260px]" />
                  </div>
                )}
              </div>
            ) : (
              <div key={m.id} className="max-w-[92%] rounded-2xl rounded-bl-md bg-rose-100 px-4 py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold text-rose-500">{pen.pig_name}</p>
                  <PlayBtn onClick={() => void sayReply({ reaction: m.text, next_question: m.question ?? "", mood: m.mood ?? "happy" }, true, m.id, m.kind ?? "answer")} on={voiceOn} label="Replay" />
                </div>
                <p className="mt-0.5 whitespace-pre-wrap">{m.text}</p>
                {m.fix?.better && (
                  <div className="mt-2 rounded-xl bg-butter-100 px-3 py-2 text-sm">
                    <p className="text-[11px] font-extrabold tracking-wider text-mute uppercase">{m.fix.needed ? "Snout-check" : "Level-up phrase"}</p>
                    {m.fix.needed && m.fix.original && <p className="text-rose-500 line-through">{m.fix.original}</p>}
                    <p className="font-semibold text-lime-700">{m.fix.better}</p>
                    {m.fix.why && <p className="mt-0.5 text-mute">{m.fix.why}</p>}
                    <div className="mt-1.5">
                      <SpeakerBtn text={m.fix.better} on={voiceOn} label="Hear the better version" />
                    </div>
                  </div>
                )}
                {!!m.suspects?.length && (
                  <div className="mt-2 rounded-xl bg-butter-100 px-3 py-2 text-sm">
                    <p className="text-[11px] font-extrabold tracking-wider text-mute uppercase">The microphone heard…</p>
                    {m.suspects.map((w, i) => (
                      <p key={i} className="mt-0.5">
                        “{w.heard}”: did you mean <b>{w.probably_meant}</b>? {w.tip} <SpeakerBtn text={w.probably_meant} on={voiceOn} label="Say it" />
                      </p>
                    ))}
                  </div>
                )}
                {m.note && <p className="mt-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold">{m.note}</p>}
                {m.word?.word && (
                  <p className="mt-2 text-sm text-ink-2">
                    New word: <b>{m.word.word}</b>: {m.word.meaning}
                  </p>
                )}
                {m.question && <p className="mt-2 rounded-xl border-l-4 border-rose-500 bg-white px-3 py-2 font-semibold">{m.question}</p>}
              </div>
            ),
          )}
          {busy && <p className="animate-pulse text-sm text-mute italic">{pen.pig_name}: {busy}</p>}
        </div>

        {/* ---------- answer box ---------- */}
        <div className="border-t border-line bg-paper p-3">
          {voice.error && <p className="mb-2 rounded-lg bg-rose-100 px-3 py-1.5 text-sm">{voice.error}</p>}
          {voice.supported === false && (
            <p className="mb-2 rounded-lg bg-butter-100 px-3 py-1.5 text-xs">
              This browser can&apos;t turn speech into text. Use Chrome, Edge or Safari to talk to {pen.pig_name}, or use your keyboard&apos;s dictation: <b>Win + H</b> on Windows, the <b>🎤</b> key on a Mac or phone keyboard.
            </p>
          )}
          <div className="flex items-start gap-3">
            {voice.supported !== false && (
              <div className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={toggleMic}
                  disabled={!!busy || !question}
                  className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-line shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-40 ${
                    voice.listening ? "bg-rose-500 text-white" : "bg-tang-500 text-white hover:bg-tang-600"
                  }`}
                  aria-label={voice.listening ? "Stop and send" : "Tap and talk"}
                  aria-pressed={voice.listening}
                >
                  {voice.listening && <span className="absolute inset-0 animate-ping rounded-full bg-rose-500/40" aria-hidden="true" />}
                  <MicIcon />
                </button>
                <span className="text-[11px] font-extrabold text-mute">{voice.listening ? "Listening…" : "Tap & talk"}</span>
              </div>
            )}
            <div className="min-w-0 flex-1">
              <textarea
                className="input min-h-[64px] resize-none py-2 text-[15px] leading-6"
                rows={2}
                value={voice.listening ? voice.interim : answer}
                readOnly={voice.listening}
                placeholder={voice.listening ? "Speak now… I'm writing down what you say." : question ? "Tap the mic and talk, or type your answer here." : `Wake ${pen.pig_name} up first.`}
                onChange={(e) => {
                  setAnswer(e.target.value);
                  if (!e.target.value) setSpoken(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void feed(answer, { spoken, conf: lastVoice?.conf ?? null, audioUrl: lastVoice?.audioUrl ?? null });
                  }
                }}
                aria-label="Your answer"
              />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="btn min-h-10 bg-rose-500 px-5 hover:bg-rose-500/90"
                  disabled={!!busy || !answer.trim() || voice.listening}
                  onClick={() => void feed(answer, { spoken, conf: lastVoice?.conf ?? null, audioUrl: lastVoice?.audioUrl ?? null })}
                >
                  Feed {pen.pig_name}
                </button>
                <button type="button" className="btn-soft" disabled={!!busy || !question} onClick={skip}>
                  Skip question
                </button>
                <button type="button" className="btn-soft hidden sm:inline-flex" disabled={!!busy || !info} onClick={() => void startTopic()}>
                  Start again
                </button>
                {voice.supported && (
                  <label className="ml-auto flex cursor-pointer items-center gap-1.5 text-xs font-bold text-mute" title="When you stop talking, your answer is sent straight away">
                    <input type="checkbox" className="h-4 w-4 accent-brand-600" checked={autoFeed} onChange={(e) => setAutoFeed(e.target.checked)} />
                    Send when I stop talking
                  </label>
                )}
              </div>
            </div>
          </div>
          {info && (
            <p className="mt-2 text-[11px] text-mute">
              {info.ai ? "Marked by a free AI coach (the built-in coach steps in when it is busy)." : "Marked by the built-in coach."} Your browser&apos;s speech service turns your voice into text. Recordings stay on your device and are never saved on our website.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
