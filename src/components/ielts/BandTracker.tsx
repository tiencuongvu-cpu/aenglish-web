"use client";

import { roundBand } from "@/lib/ielts-rounding";
import Link from "next/link";
import { useEffect, useState } from "react";

export type SkillSeries = { skill: "listening" | "reading" | "writing" | "speaking"; bands: number[]; href: string };

const NAME = { listening: "Listening", reading: "Reading", writing: "Writing", speaking: "Speaking" } as const;
const KEY = "aenglish.targetBand";
const TARGETS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
const f = (b: number) => b.toFixed(1);

/** A small band line (0–9) with the target as a dashed line. */
function BandLine({ bands, target }: { bands: number[]; target: number }) {
  const w = 160;
  const h = 48;
  const y = (b: number) => h - 4 - ((b - 3) / 6) * (h - 8);
  const pts = bands.map((b, i) => [bands.length === 1 ? w / 2 : 4 + (i * (w - 8)) / (bands.length - 1), y(Math.max(3, b))]);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-12 w-full" role="img" aria-label={`Bands: ${bands.map(f).join(", ")}`}>
      <line x1="0" x2={w} y1={y(target)} y2={y(target)} stroke="#ff6b2c" strokeDasharray="4 4" />
      {pts.length > 1 && <path d={pts.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`).join(" ")} fill="none" stroke="#17152b" strokeWidth="2" />}
      {pts.map(([px, py], i) => <circle key={i} cx={px} cy={py} r={i === pts.length - 1 ? 4 : 2.5} fill={i === pts.length - 1 ? "#a3dc2f" : "#fff"} stroke="#17152b" strokeWidth="1.5" />)}
    </svg>
  );
}

/** Latest band per skill, a line of recent bands, the gap to the student's target, and an estimated overall band. */
export default function BandTracker({ series }: { series: SkillSeries[] }) {
  const [target, setTarget] = useState(7);
  useEffect(() => {
    const t = Number(localStorage.getItem(KEY));
    if (TARGETS.includes(t)) setTarget(t);
  }, []);
  const latest = series.map((s) => (s.bands.length ? s.bands[s.bands.length - 1] : null));
  const all = latest.every((b) => b != null);
  const overall = all ? roundBand((latest as number[]).reduce((a, b) => a + b, 0) / 4) : null;

  return (
    <section className="card-pop p-5 sm:p-6" id="bands">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">IELTS band tracker</p>
          <h2 className="h2 mt-1 text-2xl">{overall != null ? `Estimated overall: Band ${f(overall)}` : "Your IELTS bands"}</h2>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          My target
          <select
            className="input w-auto py-1"
            value={target}
            onChange={(e) => {
              const t = Number(e.target.value);
              setTarget(t);
              try {
                localStorage.setItem(KEY, String(t));
              } catch {}
            }}
          >
            {TARGETS.map((t) => <option key={t} value={t}>Band {f(t)}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {series.map((s, i) => {
          const b = latest[i];
          const gap = b != null ? target - b : null;
          return (
            <Link key={s.skill} href={s.href} className="rounded-2xl border-2 border-line bg-white p-3 hover:border-ink">
              <div className="flex items-baseline justify-between">
                <p className="font-extrabold">{NAME[s.skill]}</p>
                <p className="font-display text-2xl font-extrabold tabular-nums">{b != null ? f(b) : "–"}</p>
              </div>
              {s.bands.length ? <BandLine bands={s.bands} target={target} /> : <p className="py-3 text-sm text-mute">No marked work yet.</p>}
              <p className={`text-xs font-bold ${gap == null ? "text-mute" : gap <= 0 ? "text-lime-700" : "text-ink-2"}`}>
                {gap == null ? "Start here" : gap <= 0 ? "At or above your target" : `${f(gap)} below your target`}
              </p>
            </Link>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-mute">
        The latest band in each skill{overall != null ? ", and their average rounded to the nearest half band" : ""}. Bands from practice tests and AI marking are estimates, not official IELTS results. <Link href="/tests#mock" className="font-semibold text-brand-600 underline">Take a full mock test</Link> for a Predicted Score Report.
      </p>
    </section>
  );
}
