import Link from "next/link";
import CalibrationButton from "@/components/admin/CalibrationButton";
import MarkingStandard from "@/components/admin/MarkingStandard";
import { ALL_SPEAKING_SAMPLES as SPEAKING_SAMPLES } from "@/lib/calibration/speaking-set";
import { WRITING_SAMPLES } from "@/lib/calibration/writing-set";
import type { Summary } from "@/lib/calibration/run";
import { requireRole } from "@/lib/auth";

export const metadata = { title: "AI marking check", robots: { index: false } };
export const dynamic = "force-dynamic";

type Run = { id: string; version: string; status: string; model: string | null; summary: (Summary & { error?: string }) | null; started_at: string; finished_at: string | null };
type Result = { sample_id: string; kind: string; intended: Record<string, number>; given: Record<string, number> | null; intended_overall: number; given_overall: number | null; error: string | null };

const WHY = Object.fromEntries([...WRITING_SAMPLES, ...SPEAKING_SAMPLES].map((s) => [s.id, s.why]));
const LABEL = (id: string) => (id.startsWith("w2") ? "Writing Task 2" : id.startsWith("w1") ? "Writing Task 1" : "Speaking Parts 2–3") + (id.endsWith("mixed") ? " (mixed profile)" : "");
const KEYS: Record<string, string[]> = { writing: ["ta", "cc", "lr", "gra"], speaking: ["fc", "lr", "gra", "pr"] };
const when = (s: string) => new Date(s).toLocaleString("en-GB", { timeZone: "Asia/Ho_Chi_Minh", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

function diffClass(d: number) {
  const a = Math.abs(d);
  return a <= 0.5 ? "bg-lime-100" : a <= 1 ? "bg-butter-100" : "bg-rose-100";
}

type Sb = Awaited<ReturnType<typeof requireRole>>["supabase"];
type AgreeRow = { kind: string; key: string; n: number; gap: number; mae: number; within: number };

/** Round 3: where a teacher gave their own bands, how far the AI estimate was from them. Null before update 024. */
async function teacherAgreement(supabase: Sb): Promise<AgreeRow[] | null> {
  const out: AgreeRow[] = [];
  for (const kind of ["writing", "speaking"] as const) {
    const keys = [...KEYS[kind], "overall"];
    const { data, error } = await supabase.from(`${kind}_attempts`).select(`teacher_scores, ${keys.join(", ")}`).not("teacher_scores", "is", null).limit(1000);
    if (error) return null;
    const rows = (data ?? []) as unknown as Record<string, unknown>[];
    for (const key of keys) {
      const d = rows
        .map((r) => {
          const t = (r.teacher_scores as Record<string, number> | null)?.[key];
          const ai = r[key];
          return t == null || ai == null ? null : Number(ai) - Number(t);
        })
        .filter((x): x is number => x != null && Number.isFinite(x));
      if (!d.length) continue;
      const mean = (f: (x: number) => number) => Math.round((d.reduce((a, x) => a + f(x), 0) / d.length) * 100) / 100;
      out.push({ kind, key, n: d.length, gap: mean((x) => x), mae: mean((x) => Math.abs(x)), within: Math.round((d.filter((x) => Math.abs(x) <= 0.5).length / d.length) * 100) });
    }
  }
  return out;
}

export default async function CalibrationPage({ searchParams }: { searchParams: Promise<{ run?: string }> }) {
  const { supabase } = await requireRole("admin");
  const { run: pick } = await searchParams;
  const runs = await supabase.from("calibration_runs").select("id, version, status, model, summary, started_at, finished_at").order("started_at", { ascending: false }).limit(10);
  const list = (runs.data ?? []) as Run[];
  const current = list.find((r) => r.id === pick) ?? list[0];
  const results = current ? await supabase.from("calibration_results").select("sample_id, kind, intended, given, intended_overall, given_overall, error").eq("run_id", current.id).order("created_at") : null;
  const rows = (results?.data ?? []) as Result[];
  const s = current?.summary;
  const agree = await teacherAgreement(supabase);

  return (
    <>
      <div>
        <p className="eyebrow">AI marking</p>
        <h1 className="h1 mt-2">How accurate is the AI examiner?</h1>
        <p className="mt-2 max-w-3xl text-sm text-mute">
          We wrote {WRITING_SAMPLES.length} Writing answers and {SPEAKING_SAMPLES.length} Speaking performances at every band from 1 to 9, using the public IELTS band descriptors. The site marks them with the same AI examiner that marks your students and compares its bands with the intended ones. A check runs by itself after every change to the examiner, and you can run one by hand. The intended bands were written by Aenglish, not by official IELTS examiners, so read the numbers as a guide: the best test is a teacher comparing their own bands with the AI (the table further down).
        </p>
      </div>

      {runs.error ? (
        <p className="rounded-2xl bg-butter-100 p-4 font-semibold">This check is ready but not switched on yet: it needs database update 016.</p>
      ) : (
        <>
          <div className="card mt-6 flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <p className="font-bold">{current ? `Check “${current.version}”, ${when(current.started_at)}` : "No check has run yet."}</p>
              {current && (
                <p className="text-sm text-mute">
                  {current.status === "running" ? `Running: ${rows.length} of ${WRITING_SAMPLES.length + SPEAKING_SAMPLES.length} answers marked so far.` : current.status === "done" ? `Finished ${current.finished_at ? when(current.finished_at) : ""}.` : "Stopped early."} {current.model ? `Examiner: ${current.model}.` : ""}
                </p>
              )}
            </div>
            <CalibrationButton />
          </div>

          {rows.some((r) => r.given_overall != null) && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {(["writing", "speaking"] as const).map((kind) => {
                const done = rows.filter((r) => r.kind === kind && r.given_overall != null);
                if (!done.length) return null;
                const gap = (r: Result) => Math.abs(Number(r.given_overall) - Number(r.intended_overall));
                return (
                  <div key={kind} className="card p-4">
                    <p className="text-xs font-bold uppercase text-mute">{kind === "writing" ? "Writing" : "Speaking"}: same band as intended</p>
                    <p className="font-display text-3xl">
                      {done.filter((r) => gap(r) === 0).length} of {done.length}
                    </p>
                    <p className="text-xs text-mute">{done.filter((r) => gap(r) <= 0.5).length} of {done.length} within half a band</p>
                  </div>
                );
              })}
            </div>
          )}

          {s && s.marked > 0 && (
            <div className="mt-6 grid gap-4 sm:grid-cols-4">
              <div className="card p-4"><p className="text-xs font-bold uppercase text-mute">Within half a band</p><p className="font-display text-3xl">{s.within05}%</p></div>
              <div className="card p-4"><p className="text-xs font-bold uppercase text-mute">Within one band</p><p className="font-display text-3xl">{s.within1}%</p></div>
              <div className="card p-4"><p className="text-xs font-bold uppercase text-mute">Average gap</p><p className="font-display text-3xl">{s.mae}</p></div>
              <div className="card p-4"><p className="text-xs font-bold uppercase text-mute">Tendency</p><p className="font-display text-3xl">{s.bias > 0 ? "+" : ""}{s.bias}</p><p className="text-xs text-mute">{s.bias < -0.25 ? "too harsh" : s.bias > 0.25 ? "too generous" : "balanced"}</p></div>
            </div>
          )}

          {rows.length > 0 && (
            <div className="card mt-6 overflow-x-auto p-0">
              <table className="w-full text-sm">
                <thead className="bg-paper-2 text-left">
                  <tr>
                    <th className="p-3">Answer</th>
                    <th className="p-3">Intended</th>
                    <th className="p-3">AI gave</th>
                    <th className="p-3">Criteria (intended → AI)</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const d = r.given_overall == null ? null : Number(r.given_overall) - Number(r.intended_overall);
                    return (
                      <tr key={r.sample_id} className="border-t border-ink/10 align-top">
                        <td className="p-3">
                          <p className="font-semibold">{LABEL(r.sample_id)}</p>
                          <p className="max-w-md text-xs text-mute">{WHY[r.sample_id]}</p>
                        </td>
                        <td className="p-3 font-display text-xl">{Number(r.intended_overall).toFixed(1)}</td>
                        <td className={`p-3 font-display text-xl ${d == null ? "" : diffClass(d)}`}>{r.given_overall == null ? <span className="text-sm text-rose-700">failed</span> : Number(r.given_overall).toFixed(1)}</td>
                        <td className="p-3 text-xs">
                          {r.given
                            ? KEYS[r.kind].map((k) => (
                                <span key={k} className="mr-3 inline-block">
                                  <b className="uppercase">{k}</b> {r.intended[k]} → {r.given![k]}
                                </span>
                              ))
                            : r.error}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {agree && (
            <div className="mt-8" data-teacher-vs-ai>
              <p className="section-title">Teacher vs AI on real student work</p>
              <p className="mt-1 max-w-3xl text-sm text-mute">
                When a teacher gives their own bands on a student&apos;s Writing or Speaking practice, the site compares them with the AI estimate. A plus gap means the AI marked higher than the teacher.
              </p>
              {agree.length === 0 ? (
                <p className="mt-3 rounded-2xl bg-paper p-4 text-sm">No teacher bands yet. Teachers add them on any student&apos;s practice page under &ldquo;Your own bands&rdquo;.</p>
              ) : (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[520px] text-sm">
                    <thead>
                      <tr className="text-left text-mute">
                        <th className="p-2">Skill</th><th className="p-2">Criterion</th><th className="p-2">Marked by both</th><th className="p-2">Average gap</th><th className="p-2">Average distance</th><th className="p-2">Within half a band</th>
                      </tr>
                    </thead>
                    <tbody>
                      {agree.map((r) => (
                        <tr key={r.kind + r.key} className="border-t border-ink/10">
                          <td className="p-2 capitalize">{r.kind}</td>
                          <td className="p-2 font-semibold">{({ ta: "Task", cc: "Coherence", lr: "Vocabulary", gra: "Grammar", fc: "Fluency", pr: "Pronunciation", overall: "Overall" } as Record<string, string>)[r.key] ?? r.key}</td>
                          <td className="p-2">{r.n}</td>
                          <td className="p-2">{r.gap > 0 ? "+" : ""}{r.gap}</td>
                          <td className={`p-2 ${diffClass(r.mae)}`}>{r.mae}</td>
                          <td className="p-2">{r.within}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
          {list.length > 1 && (
            <div className="mt-6">
              <p className="section-title">Earlier checks</p>
              <ul className="mt-2 space-y-1 text-sm">
                {list.map((r) => (
                  <li key={r.id}>
                    <Link className="underline" href={`/admin/calibration?run=${r.id}`}>{r.version}</Link> · {when(r.started_at)} · {r.summary?.marked ? `${r.summary.within05}% within half a band, average gap ${r.summary.mae}` : r.status}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
      <MarkingStandard />
    </>
  );
}
