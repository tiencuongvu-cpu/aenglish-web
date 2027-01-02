"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { speak, stopSpeaking, useRecordedVoices } from "@/components/Speak";
import { useVoice, type VoiceResult } from "@/components/pig/useVoice";
import { compareWords, splitSentences, type Comparison } from "@/lib/story-practice";

type Tab = "shadow" | "dictation";
const ACCENT = "en-GB" as const;

/** Shadowing ("Listen & repeat") and dictation with the sentences of a lesson's story. Browser only, nothing saved. */
export default function StoryPractice({ text }: { text: string }) {
  const sentences = useMemo(() => splitSentences(text), [text]);
  const [tab, setTab] = useState<Tab>("shadow");
  const [canSpeak, setCanSpeak] = useState(true);

  useEffect(() => {
    setCanSpeak(typeof Audio !== "undefined" || typeof speechSynthesis !== "undefined");
    return () => stopSpeaking();
  }, []);

  function pick(t: Tab) {
    stopSpeaking();
    setTab(t);
  }

  return (
    <div>
      <div role="tablist" aria-label="Practice type" className="flex gap-2 border-b border-line pb-3">
        {(
          [
            ["shadow", "Listen & repeat"],
            ["dictation", "Dictation"],
          ] as const
        ).map(([t, label]) => (
          <button
            key={t}
            type="button"
            role="tab"
            id={`sp-tab-${t}`}
            aria-selected={tab === t}
            aria-controls={`sp-panel-${t}`}
            onClick={() => pick(t)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${tab === t ? "bg-ink text-white" : "bg-paper-2 text-ink-2 hover:bg-line"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {!canSpeak && <p className="mt-4 rounded-xl bg-butter-100 p-3 text-sm font-semibold">This browser can&apos;t read sentences aloud. Try Chrome, Edge or Safari.</p>}
      <div role="tabpanel" id={`sp-panel-${tab}`} aria-labelledby={`sp-tab-${tab}`} className="pt-5">
        {tab === "shadow" ? <Shadowing sentences={sentences} /> : <Dictation sentences={sentences} />}
      </div>
    </div>
  );
}

function Stepper({ i, n, go }: { i: number; n: number; go: (i: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm font-bold text-mute">
      <button type="button" className="rounded-lg px-2 py-1 hover:bg-paper-2 disabled:opacity-40" onClick={() => go(i - 1)} disabled={i === 0}>
        ← Back
      </button>
      <span>
        Sentence {i + 1} of {n}
      </span>
      <button type="button" className="rounded-lg px-2 py-1 hover:bg-paper-2 disabled:opacity-40" onClick={() => go(i + 1)} disabled={i >= n - 1}>
        Skip →
      </button>
    </div>
  );
}

/** The sentence with every word marked: green = heard/typed, red underline = missing. */
function Marked({ result }: { result: Comparison }) {
  return (
    <p className="text-lg leading-9">
      {result.words.map((w, k) => (
        <span key={k}>
          <span className={w.ok ? "font-semibold text-lime-700" : "rounded bg-rose-100 px-1 font-semibold text-rose-500 underline decoration-2"} title={w.ok ? undefined : "missing"}>
            {w.text}
          </span>
          {w.text.match(/[\-–—]$/) ? "" : " "}
        </span>
      ))}
    </p>
  );
}

function Score({ pct }: { pct: number }) {
  const tone = pct >= 90 ? "bg-lime-300" : pct >= 60 ? "bg-tang-400" : "bg-rose-100";
  const word = pct >= 90 ? "Excellent!" : pct >= 60 ? "Nearly there." : "Keep practising.";
  return (
    <p className="flex items-center gap-3">
      <span className={`rounded-xl px-3 py-1 font-display text-2xl font-bold ${tone}`}>{pct}%</span>
      <span className="font-bold">{word}</span>
    </p>
  );
}

function PlayButtons({ sentence, slowLabel = "Slower" }: { sentence: string; slowLabel?: string }) {
  const [playing, setPlaying] = useState<number | null>(null);
  useRecordedVoices();
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const play = (rate: number) => setPlaying(speak(sentence, { rate, accent: ACCENT, onEnd: () => alive.current && setPlaying(null) }) ? rate : null);
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" className="btn btn-lime min-h-10 px-4" onClick={() => play(1)} aria-pressed={playing === 1}>
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5-13-7.5Z" /></svg>
        {playing === 1 ? "Playing…" : "Play"}
      </button>
      <button type="button" className="btn-ghost min-h-10 px-4" onClick={() => play(0.65)} aria-pressed={playing === 0.65}>
        {playing === 0.65 ? "Playing…" : slowLabel}
      </button>
    </div>
  );
}

/** Free the recording of the last try (browser memory). */
function revoke(ref: { current: string | null }) {
  if (ref.current) URL.revokeObjectURL(ref.current);
  ref.current = null;
}

function Shadowing({ sentences }: { sentences: string[] }) {
  const [i, setI] = useState(0);
  const [result, setResult] = useState<(Comparison & { heard: string; audioUrl: string | null }) | null>(null);
  const [nothing, setNothing] = useState(false);
  const sentence = sentences[i] ?? "";
  const audio = useRef<string | null>(null);
  const forget = () => revoke(audio);
  useEffect(() => () => revoke(audio), []);

  const onDone = useCallback(
    (r: VoiceResult) => {
      revoke(audio);
      audio.current = r.audioUrl;
      setNothing(!r.text);
      if (!r.text) {
        setResult(null);
        return;
      }
      setResult({ ...compareWords(sentence, r.text, "speak"), heard: r.text, audioUrl: r.audioUrl });
    },
    [sentence],
  );
  const voice = useVoice({ lang: ACCENT, onDone });

  function go(n: number) {
    voice.cancel();
    stopSpeaking();
    forget();
    setResult(null);
    setNothing(false);
    setI(Math.max(0, Math.min(sentences.length - 1, n)));
  }
  function record() {
    stopSpeaking();
    setResult(null);
    setNothing(false);
    void voice.start();
  }

  return (
    <div className="space-y-5">
      <Stepper i={i} n={sentences.length} go={go} />
      <p className="text-sm text-mute">Listen to the sentence, then press the microphone and say it the same way: same words, same rhythm.</p>
      {result ? <Marked result={result} /> : <p className="font-display text-xl leading-snug font-bold sm:text-2xl">{sentence}</p>}
      <div className="flex flex-wrap items-center gap-2">
        <PlayButtons key={sentence} sentence={sentence} />
        {voice.supported !== false &&
          (voice.listening ? (
            <button type="button" className="btn btn-accent min-h-10 px-4" onClick={voice.stop}>
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-500" aria-hidden="true" />
              I&apos;ve finished
            </button>
          ) : (
            <button type="button" className="btn btn-accent min-h-10 px-4" onClick={record} disabled={voice.supported === null}>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
              {result ? "Say it again" : "Speak"}
            </button>
          ))}
      </div>
      {voice.listening && <p className="text-sm font-semibold text-mute" aria-live="polite">Listening… {voice.interim && <span className="text-ink">&ldquo;{voice.interim}&rdquo;</span>}</p>}
      {voice.supported === false && (
        <p className="rounded-xl bg-butter-100 p-3 text-sm font-semibold">
          This browser can&apos;t listen to your voice. Try Chrome on a computer or Android, or Safari on an iPhone. You can still listen and repeat out loud, or try the Dictation tab.
        </p>
      )}
      {nothing && !voice.listening && !voice.error && <p className="rounded-xl bg-butter-100 p-3 text-sm font-semibold">We didn&apos;t hear anything. Press Speak and start talking straight away, close to the microphone.</p>}
      {voice.error && <p className="rounded-xl bg-rose-100 p-3 text-sm font-semibold text-rose-500">{voice.error}</p>}
      {result && (
        <div className="space-y-3 rounded-2xl border border-line bg-paper-2 p-4" aria-live="polite">
          <Score pct={result.pct} />
          <p className="text-sm text-ink-2">
            We heard: <span className="font-semibold">&ldquo;{result.heard}&rdquo;</span>
          </p>
          {result.pct < 100 && <p className="text-sm text-mute">Words in red were not heard. Listen again and focus on them.</p>}
          {result.audioUrl && (
            <div className="text-sm font-semibold">
              Hear yourself: <audio controls src={result.audioUrl} className="mt-1 h-10 w-full max-w-sm" />
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {i < sentences.length - 1 ? (
              <button type="button" className="btn min-h-10 px-4" onClick={() => go(i + 1)}>Next sentence →</button>
            ) : (
              <p className="font-bold text-lime-700">That was the last sentence. Well done!</p>
            )}
          </div>
        </div>
      )}
      {!result && !voice.listening && voice.supported !== false && <p className="text-xs text-mute">Your voice is checked in your browser and is not saved.</p>}
    </div>
  );
}

function Dictation({ sentences }: { sentences: string[] }) {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<Comparison | null>(null);
  const sentence = sentences[i] ?? "";

  function go(n: number) {
    stopSpeaking();
    setTyped("");
    setResult(null);
    setI(Math.max(0, Math.min(sentences.length - 1, n)));
  }
  function check() {
    if (!typed.trim()) return;
    setResult(compareWords(sentence, typed, "type"));
  }

  return (
    <div className="space-y-5">
      <Stepper i={i} n={sentences.length} go={go} />
      <p className="text-sm text-mute">Press Play, then type exactly what you hear. Replay as often as you like, or try it slower.</p>
      <PlayButtons key={sentence} sentence={sentence} />
      <div>
        <label htmlFor="sp-dictation" className="label">What did you hear?</label>
        <textarea
          id="sp-dictation"
          className="input mt-1 min-h-24 text-lg"
          value={typed}
          onChange={(e) => {
            setTyped(e.target.value);
            if (result) setResult(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              check();
            }
          }}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Type the sentence here…"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn min-h-10 px-4" onClick={check} disabled={!typed.trim()}>Check</button>
        {result && i < sentences.length - 1 && (
          <button type="button" className="btn-ghost min-h-10 px-4" onClick={() => go(i + 1)}>Next sentence →</button>
        )}
      </div>
      {result && (
        <div className="space-y-3 rounded-2xl border border-line bg-paper-2 p-4" aria-live="polite">
          <Score pct={result.pct} />
          <p className="text-sm font-bold text-mute">
            {result.correct} of {result.total} words right{result.extra.length ? `, ${result.extra.length} extra` : ""}
          </p>
          <Marked result={result} />
          {result.words.some((w) => !w.ok) && <p className="text-sm text-mute">Words in red are missing or spelt differently.</p>}
          {result.extra.length > 0 && (
            <p className="text-sm">
              Extra or misspelt words you typed:{" "}
              {result.extra.map((w, k) => (
                <span key={k} className="mr-1.5 inline-block rounded bg-white px-1.5 font-semibold text-mute line-through">{w}</span>
              ))}
            </p>
          )}
          {i >= sentences.length - 1 && <p className="font-bold text-lime-700">That was the last sentence. Well done!</p>}
        </div>
      )}
    </div>
  );
}
