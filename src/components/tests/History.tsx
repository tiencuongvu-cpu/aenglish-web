"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BandBadge, TypeBars } from "./bits";
import { LOCAL_KEY, type AttemptRow } from "@/lib/ielts-tests/result";

/** The member's finished tests: from the database, plus any kept only on this device. */
export function useAttempts() {
  const [rows, setRows] = useState<AttemptRow[] | null>(null);
  useEffect(() => {
    (async () => {
      let local: AttemptRow[] = [];
      try {
        local = JSON.parse(localStorage.getItem(LOCAL_KEY) ?? "[]");
      } catch {}
      let db: AttemptRow[] = [];
      try {
        const res = await fetch("/api/tests");
        if (res.ok) db = (await res.json()).attempts ?? [];
      } catch {}
      const seen = new Set(db.map((r) => r.id));
      const all = [...db.map((r) => ({ ...r, band: Number(r.band) })), ...local.filter((r) => !seen.has(r.id))];
      all.sort((a, b) => b.created_at.localeCompare(a.created_at));
      setRows(all);
    })();
  }, []);
  return rows;
}

const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const mins = (s: number | null) => (s == null ? "" : `${Math.round(s / 60)} min`);

export function RecentTests({ names }: { names: Record<string, string> }) {
  const rows = useAttempts();
  if (!rows) return <p className="text-sm text-mute">Loading your tests…</p>;
  if (!rows.length) return <p className="text-ink-2">No tests yet. Pick one below: your band, answers and explanations appear here when you finish.</p>;
  return (
    <ul className="grid gap-2">
      {rows.slice(0, 5).map((r) => (
        <li key={r.id}>
          <Link href={`/tests/${r.skill}/${r.test_id}?review=${r.id}`} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-2.5 hover:border-ink">
            <BandBadge band={r.band} small />
            <span className="flex-1">
              <span className="block font-bold">{names[r.test_id] ?? r.test_id}</span>
              <span className="text-sm text-mute">{r.score}/{r.total} · {day(r.created_at)} {mins(r.seconds) && `· ${mins(r.seconds)}`}</span>
            </span>
            <span className="text-sm font-bold text-brand-600">Review →</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Trend({ rows }: { rows: AttemptRow[] }) {
  const pts = [...rows].reverse().slice(-12);
  if (pts.length < 2) return <p className="text-sm text-mute">Finish two tests to see your line.</p>;
  const W = 320, H = 120, pad = 18;
  const x = (i: number) => pad + (i * (W - pad * 2)) / (pts.length - 1);
  const y = (b: number) => H - pad - ((b - 3) / 6) * (H - pad * 2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Band over time">
      {[4, 5, 6, 7, 8, 9].map((b) => (
        <g key={b}>
          <line x1={pad} x2={W - pad} y1={y(b)} y2={y(b)} stroke="#e4e4ea" />
          <text x={2} y={y(b) + 4} fontSize="9" fill="#646370">{b}</text>
        </g>
      ))}
      <polyline fill="none" stroke="#2643f5" strokeWidth="2.5" points={pts.map((r, i) => `${x(i)},${y(Math.max(3, r.band))}`).join(" ")} />
      {pts.map((r, i) => <circle key={r.id} cx={x(i)} cy={y(Math.max(3, r.band))} r="3.5" fill="#ffc629" stroke="#121117" />)}
    </svg>
  );
}

export function Dashboard({ names }: { names: Record<string, string> }) {
  const rows = useAttempts();
  if (!rows) return <p className="text-mute">Loading your tests…</p>;
  if (!rows.length)
    return (
      <div className="card-pop p-6 text-center">
        <p className="font-display text-2xl font-extrabold">No tests yet</p>
        <p className="mt-1 text-ink-2">Take a Reading or Listening test and your bands, strengths and weak question types appear here.</p>
        <Link href="/tests" className="btn btn-accent mt-4">Choose a test</Link>
      </div>
    );
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {(["reading", "listening"] as const).map((skill) => {
        const mine = rows.filter((r) => r.skill === skill);
        const best = mine.length ? Math.max(...mine.map((r) => r.band)) : null;
        const last3 = mine.slice(0, 3);
        const avg = last3.length ? Math.round((last3.reduce((s, r) => s + r.band, 0) / last3.length) * 2) / 2 : null;
        const byType: Record<string, { right: number; total: number }> = {};
        for (const r of mine) for (const [k, v] of Object.entries(r.by_type ?? {})) {
          const b = (byType[k] ??= { right: 0, total: 0 });
          b.right += v.right;
          b.total += v.total;
        }
        return (
          <section key={skill} className="card p-5">
            <p className="eyebrow">{skill === "reading" ? "Academic Reading" : "Listening"}</p>
            {mine.length ? (
              <>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-2xl bg-paper-2 p-2"><p className="font-display text-2xl font-extrabold">{mine.length}</p><p className="text-xs font-semibold text-mute">tests done</p></div>
                  <div className="rounded-2xl bg-paper-2 p-2"><p className="font-display text-2xl font-extrabold">{avg?.toFixed(1)}</p><p className="text-xs font-semibold text-mute">average, last 3</p></div>
                  <div className="rounded-2xl bg-paper-2 p-2"><p className="font-display text-2xl font-extrabold">{best?.toFixed(1)}</p><p className="text-xs font-semibold text-mute">best band</p></div>
                </div>
                <div className="mt-4"><Trend rows={mine} /></div>
                <p className="mt-4 mb-2 font-extrabold">Question types, weakest first</p>
                <TypeBars byType={byType} />
                <p className="mt-4 mb-2 font-extrabold">History</p>
                <ul className="divide-y divide-line">
                  {mine.map((r) => (
                    <li key={r.id} className="flex items-center gap-3 py-2">
                      <BandBadge band={r.band} small />
                      <span className="flex-1 text-sm"><b>{names[r.test_id] ?? r.test_id}</b><br /><span className="text-mute">{r.score}/{r.total} · {day(r.created_at)} {mins(r.seconds) && `· ${mins(r.seconds)}`}</span></span>
                      <Link className="text-sm font-bold text-brand-600" href={`/tests/${r.skill}/${r.test_id}?review=${r.id}`}>Review</Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-2 text-ink-2">No {skill} tests yet. <Link href="/tests" className="font-bold text-brand-600 underline">Take one</Link></p>
            )}
          </section>
        );
      })}
    </div>
  );
}
