"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * One-tap speaking: the browser turns speech into text while it also records the voice,
 * so the student can play it back. It stops by itself after a short silence.
 * Works in Chrome, Edge and Safari (desktop, Android, iPhone). Other browsers fall back to typing.
 */

type SR = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

export type VoiceResult = { text: string; conf: number | null; audioUrl: string | null };

const SILENCE_MS = 2200;
const MAX_MS = 90_000;

function getSR(): (new () => SR) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** Phones can't always give the microphone to speech recognition and a recorder at once. */
const canRecordAlongside = () => typeof navigator !== "undefined" && !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) && typeof MediaRecorder !== "undefined";

export function useVoice({ lang = "en-US", onDone }: { lang?: string; onDone: (r: VoiceResult) => void }) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<SR | null>(null);
  const media = useRef<{ rec: MediaRecorder; stream: MediaStream; chunks: Blob[] } | null>(null);
  const finals = useRef<{ text: string; conf: number }[]>([]);
  const live = useRef(""); // words heard but not yet confirmed (some browsers stop before confirming)
  const starting = useRef(false);
  const silence = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hardStop = useRef<ReturnType<typeof setTimeout> | null>(null);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => setSupported(!!getSR()), []);

  const clearTimers = () => {
    if (silence.current) clearTimeout(silence.current);
    if (hardStop.current) clearTimeout(hardStop.current);
  };

  const stop = useCallback(() => {
    clearTimers();
    try {
      rec.current?.stop();
    } catch {
      /* already stopped */
    }
  }, []);

  const finish = useCallback(async () => {
    clearTimers();
    setListening(false);
    const text = [...finals.current.map((f) => f.text), live.current].join(" ").replace(/\s+/g, " ").trim();
    live.current = "";
    const confs = finals.current.map((f) => f.conf).filter((c) => c > 0);
    let audioUrl: string | null = null;
    const m = media.current;
    media.current = null;
    if (m) {
      audioUrl = await new Promise<string | null>((resolve) => {
        if (m.rec.state === "inactive") return resolve(m.chunks.length ? URL.createObjectURL(new Blob(m.chunks, { type: m.rec.mimeType })) : null);
        m.rec.onstop = () => resolve(m.chunks.length ? URL.createObjectURL(new Blob(m.chunks, { type: m.rec.mimeType })) : null);
        m.rec.stop();
      });
      m.stream.getTracks().forEach((t) => t.stop());
    }
    setInterim("");
    done.current({ text, conf: confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : null, audioUrl });
  }, []);

  const start = useCallback(async () => {
    const Ctor = getSR();
    if (!Ctor || rec.current || starting.current) return;
    starting.current = true;
    setError(null);
    finals.current = [];
    live.current = "";
    setInterim("");

    if (canRecordAlongside()) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const r = new MediaRecorder(stream);
        const chunks: Blob[] = [];
        r.ondataavailable = (e) => e.data.size && chunks.push(e.data);
        r.start();
        media.current = { rec: r, stream, chunks };
      } catch {
        media.current = null; // no playback, but speech-to-text can still work
      }
    }

    const r = new Ctor();
    r.lang = lang;
    r.continuous = true;
    r.interimResults = true;
    r.maxAlternatives = 1;
    const armSilence = () => {
      if (silence.current) clearTimeout(silence.current);
      silence.current = setTimeout(stop, SILENCE_MS);
    };
    r.onresult = (e) => {
      const fin: { text: string; conf: number }[] = [];
      let now = "";
      for (let i = 0; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) fin.push({ text: res[0].transcript.trim(), conf: res[0].confidence });
        else now += res[0].transcript;
      }
      finals.current = fin;
      live.current = now.trim();
      setInterim([...fin.map((f) => f.text), now.trim()].filter(Boolean).join(" "));
      armSilence();
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") setError("Your browser blocked the microphone. Click the lock icon next to the web address, allow the microphone, then try again.");
      else if (e.error === "audio-capture") setError("No microphone found. Plug one in, or type your answer instead.");
      else if (e.error === "network") setError("Speech-to-text needs an internet connection. Check your Wi-Fi, or type your answer.");
      else if (e.error !== "no-speech" && e.error !== "aborted") setError("The microphone stopped unexpectedly. Tap the mic to try again.");
    };
    r.onend = () => {
      if (rec.current !== r) return; // ended already (some browsers fire "end" twice)
      rec.current = null;
      void finish();
    };
    rec.current = r;
    starting.current = false;
    try {
      r.start();
      setListening(true);
      armSilence();
      if (silence.current) clearTimeout(silence.current);
      silence.current = setTimeout(stop, 7000); // give the student time to start talking
      hardStop.current = setTimeout(stop, MAX_MS);
    } catch {
      rec.current = null;
      setListening(false);
      setError("The microphone could not start. Tap the mic to try again.");
    }
  }, [finish, lang, stop]);

  const cancel = useCallback(() => {
    clearTimers();
    finals.current = [];
    live.current = "";
    starting.current = false;
    const r = rec.current;
    rec.current = null;
    if (r) {
      r.onend = null;
      try {
        r.abort();
      } catch {
        /* ignore */
      }
    }
    const m = media.current;
    media.current = null;
    if (m) {
      try {
        m.rec.stop();
      } catch {
        /* ignore */
      }
      m.stream.getTracks().forEach((t) => t.stop());
    }
    setListening(false);
    setInterim("");
  }, []);

  useEffect(() => cancel, [cancel]);

  return { supported, listening, interim, error, start, stop, cancel, setError };
}
