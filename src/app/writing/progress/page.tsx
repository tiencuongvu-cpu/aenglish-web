import { writingBand } from "@/lib/ielts-rounding";
import { membersGate } from "@/components/MembersOnly";
import Link from "next/link";
import { BandPill, CRIT_STYLE, WritingShell, WritingTabs } from "@/components/writing/parts";
import { getSessionProfile, isMember } from "@/lib/auth";
import { fmtDate } from "@/lib/format";
import { getPrompt } from "@/lib/writing";
import { CRITERIA, CRITERION_LABEL, TYPE_LABEL, type Attempt, type Criterion } from "@/lib/writing/types";
import { loadCustomIelts } from "@/lib/ielts-custom";

export const metadata = { title: "My IELTS Writing progress", robots: { index: false } };

type Row = Pick<Attempt, "id" | "task" | "prompt_id" | "overall" | "ta" | "cc" | "lr" | "gra" | "word_count" | "engine" | "created_at">;

/** Bands over time, as a small SVG line chart (oldest → newest). */
function BandTrend({ rows }: { rows: Row[] }) {
  const v = rows.map((r) => Number(r.overall ?? 0));
  if (v.length < 2) return <p className="text-sm text-mute">Your chart appears after two marked answers.</p>;
  const W = 320, H = 120, P = 14;
  const x = (i: number) => P + (i * (W - P * 2)) / (v.length - 1);
  const y = (b: number) => H - P - ((b - 3) / 6) * (H - P * 2);
  const d = v.map((b, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(Math.max(3, b)).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-32 w-full" role="img" aria-label={`Bands over time: ${v.join(", ")}`}>
      {[5, 6, 7, 8, 9].map((b) => (
        <g key={b}>
          <line x1={P} x2={W - P} y1={y(b)} y2={y(b)} stroke="#e4e4ea" strokeDasharray="3 4" />
          <text x={W - 2} y={y(b) + 3} fontSize="9" textAnchor="end" fill="#646370">{b}</text>
        </g>
      ))}
      <path d={d} fill="none" stroke="#2643f5" strokeWidth="2.5" strokeLinejoin="round" />
      {v.map((b, i) => <circle key={i} cx={x(i)} cy={y(Math.max(3, b))} r={i === v.length - 1 ? 5 : 3.5} fill={i === v.length - 1 ? "#ffc629" : "#fff"} stroke="#121117" strokeWidth="1.8" />)}
    </svg>
  );
}

const avg = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);

export default async function WritingProgress() {
  const gate = await membersGate("Writing");
  if (gate) return gate;
  await loadCustomIelts();
  const session = await getSessionProfile();
  const supabase = session.supabase;
  // Students waiting for approval see the bank like visitors.
  const user = isMember(session.profile) ? session.user : null;
  if (!user) {
    return (
      <WritingShell>
        <main className="container-x space-y-6 py-10">
          <WritingTabs active="progress" signedIn={false} />
          <section className="card-pop text-center">
            <h1 className="h1">Track your writing bands</h1>
            <p className="mx-auto mt-3 max-w-xl text-ink-2">Members get an examiner-style band for every answer and a record of their progress on each criterion. It&apos;s free.</p>
            <div className="mt-5 flex justify-center gap-3">
              <Link href="/join" className="btn btn-accent">Create a free account</Link>
              <Link href="/login" className="btn-ghost">Sign in</Link>
            </div>
          </section>
        </main>
      </WritingShell>
    );
  }
  const { data } = await supabase
    .from("writing_attempts")
    .select("id, task, prompt_id, overall, ta, cc, lr, gra, word_count, engine, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true });
  const rows = (data ?? []) as Row[];
  const t1 = rows.filter((r) => r.task === 1);
  const t2 = rows.filter((r) => r.task === 2);
  const lastN = (xs: Row[]) => xs.slice(-5);
  const critAvg = (xs: Row[], c: Criterion) => avg(lastN(xs).map((r) => Number(r[c] ?? 0)));
  const est1 = avg(lastN(t1).map((r) => Number(r.overall)));
  const est2 = avg(lastN(t2).map((r) => Number(r.overall)));
  // IELTS: Task 2 counts twice as much as Task 1. Worked out from the exact averages, rounded once.
  const exact = (xs: Row[]) => lastN(xs).reduce((s, r) => s + Number(r.overall), 0) / Math.max(1, lastN(xs).length);
  const writing = est1 != null && est2 != null ? writingBand(exact(t1), exact(t2)) : null;
  const all = [...rows].reverse();
  const weakest = (xs: Row[]) => {
    const scored = CRITERIA.map((c) => [c, critAvg(xs, c)] as const).filter(([, v]) => v != null);
    return scored.length ? scored.reduce((a, b) => (b[1]! < a[1]! ? b : a))[0] : null;
  };

  return (
    <WritingShell>
      <main className="bg-paper-2/60">
        <div className="container-x space-y-6 py-8 sm:py-10">
          <WritingTabs active="progress" signedIn />
          <h1 className="h1">My IELTS Writing progress</h1>

          <section className="grid gap-4 md:grid-cols-3">
            <div className="card-pop flex items-center gap-4">
              <BandPill band={writing} size="lg" />
              <div>
                <p className="text-xs font-extrabold text-mute uppercase">Estimated Writing band</p>
                <p className="text-sm leading-6 text-ink-2">{writing == null ? "Do at least one Task 1 and one Task 2 answer to see it." : "From your last 5 answers of each task. Task 2 counts double."}</p>
              </div>
            </div>
            {([1, 2] as const).map((t) => {
              const xs = t === 1 ? t1 : t2;
              const w = weakest(xs);
              return (
                <div key={t} className="card">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-lg font-extrabold">Task {t}</p>
                    <BandPill band={t === 1 ? est1 : est2} size="sm" />
                  </div>
                  <p className="text-xs text-mute">{xs.length} answer{xs.length === 1 ? "" : "s"} · average of your last 5</p>
                  <ul className="mt-3 space-y-2">
                    {CRITERIA.map((c) => {
                      const v = critAvg(xs, c);
                      return (
                        <li key={c}>
                          <div className="flex justify-between text-xs font-bold">
                            <span>{CRITERION_LABEL(t)[c]}{w === c && xs.length > 0 && <span className="ml-1.5 badge bg-tang-100 text-tang-600">Focus next</span>}</span>
                            <span>{v ?? "–"}</span>
                          </div>
                          <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-paper-2">
                            <div className={`h-full ${CRIT_STYLE[c].strong}`} style={{ width: `${((v ?? 0) / 9) * 100}%` }} />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            {([1, 2] as const).map((t) => (
              <div key={t} className="card">
                <h2 className="h2">Task {t} bands over time</h2>
                <BandTrend rows={t === 1 ? t1 : t2} />
              </div>
            ))}
          </section>

          <section className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="h2 text-2xl">All my answers</h2>
              <Link href="/writing" className="btn-soft">Find a new question</Link>
            </div>
            <ul className="mt-3 divide-y divide-line">
              {all.map((r) => {
                const p = getPrompt(r.prompt_id);
                return (
                  <li key={r.id}>
                    <Link href={`/writing/attempts/${r.id}`} className="flex flex-wrap items-center gap-3 py-3 hover:text-brand-600">
                      <BandPill band={r.overall == null ? null : Number(r.overall)} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{p?.title ?? r.prompt_id}</span>
                        <span className="block text-xs text-mute">
                          Task {r.task}{p ? ` · ${TYPE_LABEL[p.type]}` : ""} · {fmtDate(r.created_at)} · {r.word_count} words{r.engine === "estimate" ? " · quick estimate" : ""}
                        </span>
                      </span>
                      <span className="text-xs font-bold text-mute">{r.task === 1 ? "TA" : "TR"} {r.ta} · CC {r.cc} · LR {r.lr} · GRA {r.gra}</span>
                    </Link>
                  </li>
                );
              })}
              {!all.length && <li className="py-4 text-mute">No answers yet. <Link href="/writing" className="font-bold text-brand-600 underline">Choose your first question</Link>.</li>}
            </ul>
          </section>
        </div>
      </main>
    </WritingShell>
  );
}
