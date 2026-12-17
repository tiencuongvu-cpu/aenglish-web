"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import INTRO from "@/lib/tv/intro.json";
import TIMING from "@/lib/tv/intro-timing.json";
import type { TvVideo } from "@/lib/tv/videos";

/**
 * Aenglish TV: a small floating screen on the home page only. It plays a 60-second animated intro (the site's natural
 * voice; sound off until the visitor turns it on) and then the admin's YouTube videos. It can be paused, sought,
 * skipped, stopped, dragged, resized, made small or closed. Position and size are remembered on this device.
 */

type Scene = { id: string; title: string; icon: string; chips: string[]; color: string; say: string };
type Box = { x: number; y: number; w: number };

const BG: Record<string, string> = {
  brand: "bg-brand-600 text-white",
  tang: "bg-tang-400 text-ink",
  lime: "bg-lime-300 text-ink",
  sky: "bg-sky-300 text-ink",
  lilac: "bg-lilac-300 text-ink",
  butter: "bg-butter-300 text-ink",
  rose: "bg-rose-100 text-ink",
};
const SIZES = [260, 360, 480];
const MIN_W = 220;
const KEY = "aenglish-tv";
const CLOSED = "aenglish-tv-closed";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function HomeTV({ videos, offerEnds, autoplay }: { videos: TvVideo[]; offerEnds: string; autoplay: boolean }) {
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<"open" | "small" | "closed">("open");
  const [box, setBox] = useState<Box>({ x: 0, y: 0, w: SIZES[1] });
  const [item, setItem] = useState(0); // 0 = the intro, 1.. = YouTube videos
  const [offer, setOffer] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [cc, setCc] = useState(true);
  const [picker, setPicker] = useState(false); // the video titles floating on the screen
  const audio = useRef<HTMLAudioElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const drag = useRef<{ kind: "move" | "size"; px: number; py: number; box: Box } | null>(null);

  const timing = offer ? TIMING.offer : TIMING.plain;
  const scenes: Scene[] = [...(INTRO.scenes as Scene[]), (offer ? INTRO.endings.offer : INTRO.endings.plain) as Scene];
  const sceneAt = (t: number) => Math.max(0, timing.starts.findLastIndex((s) => s <= t + 0.05));
  const scene = sceneAt(time);

  // First visit on this device: top right under the header; small screens start as the small button.
  useEffect(() => {
    const vw = window.innerWidth;
    let saved: Partial<Box> = {};
    try {
      saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    } catch {}
    const w = Math.min(Math.max(saved.w ?? (vw < 1024 ? SIZES[0] : SIZES[1]), MIN_W), vw - 16);
    setBox({ w, x: saved.x ?? vw - w - 20, y: saved.y ?? 92 });
    setOffer(Date.now() <= new Date(offerEnds).getTime());
    const closed = sessionStorage.getItem(CLOSED) === "1";
    setMode(closed ? "closed" : vw < 640 ? "small" : "open");
    setReady(true);
  }, [offerEnds]);

  // Keep the screen inside the window when the window changes size.
  useEffect(() => {
    const fit = () => setBox((b) => clamp(b));
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(box));
  }, [box, ready]);

  // Start the intro by itself, without sound (browsers allow that), unless the visitor prefers less motion.
  useEffect(() => {
    if (!ready || mode !== "open" || item !== 0 || !autoplay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = audio.current;
    if (!a || !a.paused || a.currentTime > 0) return;
    a.muted = true;
    a.play().catch(() => setPlaying(false));
  }, [ready, mode, item, autoplay]);

  const yt = (func: string, args: unknown[] = []) =>
    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "https://www.youtube-nocookie.com");

  const play = () => {
    if (item === 0) audio.current?.play().catch(() => {});
    else yt("playVideo");
    setPlaying(true);
  };
  const pause = () => {
    if (item === 0) audio.current?.pause();
    else yt("pauseVideo");
    setPlaying(false);
  };
  const stop = () => {
    if (item === 0 && audio.current) {
      audio.current.pause();
      audio.current.currentTime = 0;
      setTime(0);
    } else yt("stopVideo");
    setPlaying(false);
  };
  const seek = (t: number) => {
    if (!audio.current) return;
    audio.current.currentTime = Math.max(0, Math.min(t, timing.duration - 0.1));
    setTime(audio.current.currentTime);
  };
  const goItem = useCallback(
    (i: number) => {
      audio.current?.pause();
      setPicker(false);
      setItem(i);
      setTime(0);
      if (audio.current) audio.current.currentTime = 0;
      setPlaying(i > 0); // a YouTube video starts at once (the visitor clicked)
      if (i === 0) setTimeout(() => audio.current?.play().then(() => setPlaying(true)).catch(() => {}), 0);
    },
    [],
  );
  const next = () => {
    if (item === 0 && scene < scenes.length - 1) seek(timing.starts[scene + 1]);
    else if (item < videos.length) goItem(item + 1);
    else goItem(0);
  };
  const prev = () => {
    if (item === 0) seek(time - timing.starts[scene] > 2 || scene === 0 ? timing.starts[scene] : timing.starts[scene - 1]);
    else goItem(item - 1);
  };
  const toggleSound = () => {
    const a = audio.current;
    if (!a) return;
    a.muted = !a.muted;
    setMuted(a.muted);
    if (a.paused) play();
  };

  const close = () => {
    pause();
    sessionStorage.setItem(CLOSED, "1");
    setMode("closed");
  };
  const shrink = () => {
    pause();
    setMode("small");
  };
  const reopen = () => {
    sessionStorage.removeItem(CLOSED);
    setMode("open");
    setBox((b) => clamp(b));
  };
  const nextSize = () => setBox((b) => clamp({ ...b, w: SIZES.find((s) => s > b.w + 5) ?? SIZES[0] }));

  const onDown = (kind: "move" | "size") => (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button") && kind === "move") return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { kind, px: e.clientX, py: e.clientY, box };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.px;
    const dy = e.clientY - d.py;
    setBox(clamp(d.kind === "move" ? { ...d.box, x: d.box.x + dx, y: d.box.y + dy } : { ...d.box, w: d.box.w + dx }));
  };
  const onUp = () => (drag.current = null);
  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 40 : 10;
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const m = moves[e.key];
    if (!m) return;
    e.preventDefault();
    setBox((b) => clamp({ ...b, x: b.x + m[0], y: b.y + m[1] }));
  };

  if (!ready || mode === "closed") return null;

  if (mode === "small")
    return (
      <button
        type="button"
        onClick={reopen}
        className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full border-2 border-ink bg-white py-1.5 pr-4 pl-1.5 text-sm font-bold shadow-[3px_3px_0_0_var(--color-ink)] transition hover:-translate-y-0.5 sm:bottom-6 sm:left-6"
        data-tv-small
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-tang-400" aria-hidden="true">▶</span>
        Aenglish in 60 seconds
      </button>
    );

  const S = scenes[scene];
  const playingItem = item === 0 ? null : videos[item - 1];
  const big = box.w >= 340;
  const huge = box.w >= 460;

  return (
    <section
      aria-label="Aenglish TV"
      className="fixed z-40 select-none"
      style={{ left: box.x, top: box.y, width: box.w }}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      data-tv
    >
      <div className="rounded-[1.4rem] border-[3px] border-ink bg-ink p-2 shadow-[5px_5px_0_0_var(--color-tang-500)]">
        {/* Top of the screen frame: drag handle, logo and window buttons. */}
        <div
          className="flex cursor-grab touch-none items-center gap-2 px-1 pb-1.5 text-paper active:cursor-grabbing"
          onPointerDown={onDown("move")}
          onKeyDown={onKey}
          tabIndex={0}
          role="group"
          aria-label="Move the screen: drag, or use the arrow keys"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-tang-400 font-display text-sm font-black text-ink" aria-hidden="true">A</span>
          <span className="font-display text-sm font-bold tracking-wide">Aenglish <span className="text-tang-400">TV</span></span>
          <span className="ml-auto flex gap-1">
            <TvBtn label="Change size" onClick={nextSize}>⤢</TvBtn>
            <TvBtn label="Make small" onClick={shrink}>–</TvBtn>
            <TvBtn label="Close" onClick={close}>×</TvBtn>
          </span>
        </div>

        {/* The screen. */}
        <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
          {item === 0 ? (
            <div key={`${offer}-${scene}`} className={`tv-scene absolute inset-0 flex flex-col items-center justify-center px-4 text-center ${BG[S.color] ?? BG.brand}`}>
              <span className="tv-pop absolute top-2 left-2 rounded-md bg-ink/85 px-1.5 py-0.5 font-display text-[10px] font-bold text-paper">Aenglish</span>
              <span className={`tv-bounce ${big ? "text-5xl" : "text-3xl"}`} aria-hidden="true">{S.icon}</span>
              <p className={`tv-rise mt-1 font-display font-black leading-tight ${huge ? "text-2xl" : big ? "text-xl" : "text-base"}`}>{S.title}</p>
              <ul className="mt-2 flex flex-wrap justify-center gap-1">
                {S.chips.map((c, i) => (
                  <li key={c} className={`tv-chip rounded-full border-2 border-ink bg-white px-2 py-0.5 font-bold text-ink ${big ? "text-xs" : "text-[10px]"}`} style={{ animationDelay: `${0.5 + i * 0.35}s` }}>
                    {c}
                  </li>
                ))}
              </ul>
              {!playing && time === 0 && (
                <button type="button" onClick={play} className="absolute inset-0 flex items-center justify-center bg-ink/30" aria-label="Play the Aenglish intro">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-tang-400 text-2xl text-ink shadow-[3px_3px_0_0_var(--color-ink)]">▶</span>
                </button>
              )}
            </div>
          ) : (
            playingItem && (
              <iframe
                ref={frame}
                key={playingItem.id}
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${playingItem.id}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1&playsinline=1`}
                title={playingItem.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )
          )}
          {videos.length > 0 && (picker || (!playing && item === 0 && time > 0)) && (
            <TitleTicker
              items={[{ title: "Aenglish in 60 seconds", id: "intro" }, ...videos]}
              current={item}
              big={big}
              onPick={goItem}
              onClose={() => setPicker(false)}
            />
          )}
        </div>

        {/* Words of the intro, under the picture like subtitles, so they never cover it. */}
        {item === 0 && cc && (
          <p aria-live="off" className={`mt-1.5 min-h-[2.6rem] rounded-md bg-paper/10 px-2 py-1 text-center leading-snug text-paper ${big ? "text-xs" : "text-[10px]"}`}>
            {S.say}
          </p>
        )}

        {/* Controls. */}
        <div className="mt-1.5 flex items-center gap-1 px-0.5 text-paper">
          <TvBtn label={item === 0 ? "Back a part" : "Back a video"} onClick={prev}>⏮</TvBtn>
          {playing ? <TvBtn label="Pause" onClick={pause}>⏸</TvBtn> : <TvBtn label="Play" onClick={play}>▶</TvBtn>}
          <TvBtn label="Stop" onClick={stop}>⏹</TvBtn>
          <TvBtn label={item === 0 ? "Next part" : "Next video"} onClick={next}>⏭</TvBtn>
          {item === 0 ? (
            <>
              <input
                type="range"
                min={0}
                max={timing.duration}
                step={0.1}
                value={Math.min(time, timing.duration)}
                onChange={(e) => seek(Number(e.target.value))}
                aria-label="Go to a point in the intro"
                className="mx-1 h-1.5 min-w-0 flex-1 cursor-pointer accent-[var(--color-tang-400)]"
              />
              {big && <span className="text-[11px] tabular-nums text-paper/70">{fmt(time)} / {fmt(timing.duration)}</span>}
              <TvBtn label={muted ? "Turn the sound on" : "Turn the sound off"} onClick={toggleSound}>{muted ? "🔇" : "🔊"}</TvBtn>
              {big && <TvBtn label={cc ? "Hide the words" : "Show the words"} onClick={() => setCc(!cc)}><span className={cc ? "" : "opacity-50"}>CC</span></TvBtn>}
            </>
          ) : (
            <span className="ml-1 min-w-0 flex-1 truncate text-xs font-bold">{playingItem?.title}</span>
          )}
          {videos.length > 0 && (
            <TvBtn label={picker ? "Hide the video list" : "Choose a video"} onClick={() => setPicker(!picker)}>
              <span className={picker ? "text-tang-400" : ""}>☰</span>
            </TvBtn>
          )}
          <span className="h-4 w-4 shrink-0 cursor-nwse-resize touch-none" onPointerDown={onDown("size")} aria-hidden="true" title="Drag to resize">
            <svg viewBox="0 0 16 16" className="h-4 w-4 text-paper/60"><path d="M15 6 6 15M15 11l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </span>
        </div>

        {item === 0 && muted && playing && (
          <button type="button" onClick={toggleSound} className="mt-1 w-full rounded-lg bg-tang-400 py-1 text-xs font-extrabold text-ink">
            🔊 Tap for sound
          </button>
        )}

      </div>

      <audio
        ref={audio}
        src={timing.src}
        preload="metadata"
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onEnded={() => {
          setPlaying(false);
          if (videos.length) setPicker(true);
        }}
      />
    </section>
  );
}

/**
 * The video titles, floating along the bottom of the screen. When they do not all fit, they move slowly from right to
 * left so every title passes by; they stop while the pointer or a finger is on them, so a title is easy to tap.
 */
function TitleTicker({ items, current, big, onPick, onClose }: { items: { title: string; id: string }[]; current: number; big: boolean; onPick: (i: number) => void; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [moving, setMoving] = useState(false);
  const [held, setHeld] = useState(false);
  const [secs, setSecs] = useState(20);
  const release = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const measure = () => {
      const b = box.current;
      const t = track.current;
      if (!b || !t) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // The track holds the titles twice when moving; one copy's width decides.
      const one = moving ? t.scrollWidth / 2 : t.scrollWidth;
      const fits = one <= b.clientWidth - (moving ? 8 : 0); // a little slack so it never flips back and forth
      setMoving(!fits && !reduce);
      setSecs(Math.max(12, one / 22)); // about 22 pixels a second: slow enough to read and tap
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, [items.length, moving]);

  const hold = () => {
    if (release.current) clearTimeout(release.current);
    setHeld(true);
  };
  const letGo = (ms: number) => {
    if (release.current) clearTimeout(release.current);
    release.current = setTimeout(() => setHeld(false), ms);
  };
  const list = moving ? [...items, ...items] : items;

  return (
    <div className="tv-scene absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent px-2 pt-5 pb-2" data-tv-titles>
      <div className="mb-1 flex items-center justify-between px-0.5">
        <p className={`font-extrabold tracking-wide text-paper uppercase ${big ? "text-[10px]" : "text-[9px]"}`}>Choose a video</p>
        <button type="button" onClick={onClose} className="rounded px-1 text-xs font-bold text-paper/80 hover:text-paper" aria-label="Hide the video list">×</button>
      </div>
      <div
        ref={box}
        className={`overflow-hidden ${moving ? "" : "overflow-x-auto"}`}
        onPointerEnter={hold}
        onPointerLeave={() => letGo(300)}
        onTouchStart={hold}
        onTouchEnd={() => letGo(4000)}
        onFocus={hold}
        onBlur={() => letGo(300)}
      >
        <ul
          ref={track}
          className={`flex w-max gap-1.5 ${moving ? "tv-ticker" : ""}`}
          style={moving ? { animationDuration: `${secs}s`, animationPlayState: held ? "paused" : "running" } : undefined}
        >
          {list.map((v, k) => {
            const i = k % items.length;
            const copy = k >= items.length;
            return (
              <li key={`${v.id}-${k}`}>
                <button
                  type="button"
                  onClick={() => onPick(i)}
                  tabIndex={copy ? -1 : 0}
                  aria-hidden={copy || undefined}
                  title={v.title}
                  className={`max-w-[15rem] truncate rounded-full border-2 px-2.5 py-1 font-bold whitespace-nowrap shadow-[2px_2px_0_0_var(--color-ink)] transition hover:-translate-y-0.5 ${big ? "text-xs" : "text-[11px]"} ${
                    i === current ? "border-ink bg-tang-400 text-ink" : "border-paper/70 bg-white text-ink"
                  }`}
                >
                  {i === 0 ? "▶ " : ""}
                  {v.title}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function TvBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-md px-1 text-sm font-bold text-paper hover:bg-paper/15 focus-visible:outline-2 focus-visible:outline-tang-400">
      {children}
    </button>
  );
}

function clamp(b: Box): Box {
  if (typeof window === "undefined") return b;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.round(Math.min(Math.max(b.w, MIN_W), Math.min(720, vw - 16)));
  const h = w * 0.5625 + 150;
  return { w, x: Math.round(Math.min(Math.max(b.x, 8), vw - w - 8)), y: Math.round(Math.min(Math.max(b.y, 8), Math.max(8, vh - h - 8))) };
}
