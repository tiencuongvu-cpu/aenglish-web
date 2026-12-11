"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Long-answer recorder for IELTS Speaking practice. The browser writes down what the student says
 * (speech-to-text) and, on computers, also records the voice for playback. Unlike Pig Talk's
 * one-tap mic, it keeps listening through short pauses (it restarts the recogniser when the
 * browser stops it), measures speaking time and counts long pauses (3 seconds or more).
 * It stops when the student taps Done, after a long silence, or at the time limit.
 */

type SRResult = ArrayLike<{ transcript: string; confidence: number }> & { isFinal: boolean };
type SR = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: { results: ArrayLike<SRResult> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

export type Recording = { text: string; seconds: number; long_pauses: number; conf: number | null; audioUrl: string | null };

function getSR(): (new () => SR) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}
const canRecordAlongside = () => typeof navigator !== "undefined" && !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) && typeof MediaRecorder !== "undefined";

const PAUSE_MS = 3000;

export function useLongRecorder({ lang = "en-GB", maxSec, silenceStopSec, onDone }: { lang?: string; maxSec: number; silenceStopSec: number; onDone: (r: Recording) => void }) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [listening, setListening] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState<string | null>(null);

  const active = useRef(false);
  const rec = useRef<SR | null>(null);
  const media = useRef<{ rec: MediaRecorder; stream: MediaStream; chunks: Blob[] } | null>(null);
  const committed = useRef<{ text: string; conf: number }[]>([]);
  const session = useRef<{ text: string; conf: number }[]>([]);
  const live = useRef("");
  const startedAt = useRef(0);
  const lastSpeech = useRef(0);
  const heardAny = useRef(false);
  const inPause = useRef(false);
  const pauses = useRef(0);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => setSupported(!!getSR()), []);

  const textNow = () => [...committed.current, ...session.current].map((f) => f.text).concat(live.current).join(" ").replace(/\s+/g, " ").trim();

  const finish = useCallback(async () => {
    if (tick.current) clearInterval(tick.current);
    tick.current = null;
    setListening(false);
    committed.current.push(...session.current);
    session.current = [];
    const text = textNow();
    live.current = "";
    const confs = committed.current.map((f) => f.conf).filter((c) => c > 0);
    const seconds = Math.round((Date.now() - startedAt.current) / 1000);
    let audioUrl: string | null = null;
    const m = media.current;
    media.current = null;
    if (m) {
      audioUrl = await new Promise<string | null>((resolve) => {
        const make = () => (m.chunks.length ? URL.createObjectURL(new Blob(m.chunks, { type: m.rec.mimeType })) : null);
        if (m.rec.state === "inactive") return resolve(make());
        m.rec.onstop = () => resolve(make());
        m.rec.stop();
      });
      m.stream.getTracks().forEach((t) => t.stop());
    }
    setInterim("");
    done.current({ text, seconds, long_pauses: pauses.current, conf: confs.length ? Math.round((confs.reduce((a, b) => a + b, 0) / confs.length) * 100) / 100 : null, audioUrl });
  }, []);

  const stop = useCallback(() => {
    if (!active.current) return;
    active.current = false;
    const r = rec.current;
    rec.current = null;
    if (r) {
      r.onend = null;
      try {
        r.stop();
      } catch {
        /* already stopped */
      }
    }
    // give the recogniser a moment to deliver its last words
    setTimeout(() => void finish(), 600);
  }, [finish]);

  const listen = useCallback(() => {
    const Ctor = getSR();
    if (!Ctor) return;
    const r = new Ctor();
    r.lang = lang;
    r.continuous = true;
    r.interimResults = true;
    r.maxAlternatives = 1;
    r.onresult = (e) => {
      const fin: { text: string; conf: number }[] = [];
      let now = "";
      for (let i = 0; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) fin.push({ text: res[0].transcript.trim(), conf: res[0].confidence });
        else now += res[0].transcript;
      }
      session.current = fin;
      live.current = now.trim();
      lastSpeech.current = Date.now();
      heardAny.current = true;
      inPause.current = false;
      setInterim(textNow());
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        setError("Your browser blocked the microphone. Click the lock icon next to the web address, allow the microphone, then try again.");
        active.current = false;
      } else if (e.error === "audio-capture") {
        setError("No microphone found. Plug one in, or type your answer instead.");
        active.current = false;
      } else if (e.error === "network") setError("Speech-to-text needs an internet connection. Check your Wi-Fi, or type your answer.");
    };
    r.onend = () => {
      // keep what this session heard, then carry on listening if the student has not finished
      committed.current.push(...session.current);
      if (live.current) committed.current.push({ text: live.current, conf: 0 });
      session.current = [];
      live.current = "";
      if (active.current) {
        try {
          listen();
        } catch {
          stop();
        }
      } else if (rec.current === r) {
        rec.current = null;
        void finish();
      }
    };
    rec.current = r;
    r.start();
  }, [finish, lang, stop]);

  const start = useCallback(async () => {
    if (active.current || !getSR()) return;
    setError(null);
    committed.current = [];
    session.current = [];
    live.current = "";
    pauses.current = 0;
    heardAny.current = false;
    inPause.current = false;
    setInterim("");
    setElapsed(0);
    if (canRecordAlongside()) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mr = new MediaRecorder(stream);
        const chunks: Blob[] = [];
        mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
        mr.start();
        media.current = { rec: mr, stream, chunks };
      } catch {
        media.current = null;
      }
    }
    active.current = true;
    startedAt.current = Date.now();
    lastSpeech.current = Date.now();
    try {
      listen();
      setListening(true);
    } catch {
      active.current = false;
      setError("The microphone could not start. Tap the button to try again.");
      return;
    }
    tick.current = setInterval(() => {
      const now = Date.now();
      const secs = Math.floor((now - startedAt.current) / 1000);
      setElapsed(secs);
      const quiet = now - lastSpeech.current;
      if (heardAny.current && quiet >= PAUSE_MS && !inPause.current) {
        inPause.current = true;
        pauses.current++;
      }
      if (secs >= maxSec) stop();
      else if (quiet >= (heardAny.current ? silenceStopSec : Math.max(silenceStopSec, 10)) * 1000) {
        // the final silence was the end of the answer, not a pause inside it
        if (inPause.current) pauses.current = Math.max(0, pauses.current - 1);
        stop();
      }
    }, 250);
  }, [listen, maxSec, silenceStopSec, stop]);

  const cancel = useCallback(() => {
    active.current = false;
    if (tick.current) clearInterval(tick.current);
    tick.current = null;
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

  return { supported, listening, elapsed, interim, error, start, stop, cancel, setError };
}
