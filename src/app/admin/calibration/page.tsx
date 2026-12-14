import Link from "next/link";
import CalibrationButton from "@/components/admin/CalibrationButton";
import { SPEAKING_SAMPLES } from "@/lib/calibration/speaking-set";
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

export default async function CalibrationPage({ searchParams }: { searchParams: Promise<{ run?: string }> }) {
  const { supabase } = await requireRole("admin");
  const { run: pick } = await searchParams;
  const runs = await supabase.from("calibration_runs").select("id, version, status, model, summary, started_at, finished_at").order("started_at", { ascending: false }).limit(10);
  const list = (runs.data ?? []) as Run[];
  const current = list.find((r) => r.id === pick) ?? list[0];
  const results = current ? await supabase.from("calibration_results").select("sample_id, kind, intended, given, intended_overall, given_overall, error").eq("run_id", current.id).order("created_at") : null;
  const rows = (results?.data ?? []) as Result[];
  const s = current?.summary;

  return (
    <>
      <div>
        <p className="eyebrow">AI marking</p>
        <h1 className="h1 mt-2">How accurate is the AI examiner?</h1>
        <p className="mt-2 max-w-3xl text-sm text-mute">
          We wrote {WRITING_SAMPLES.length} Writing answers and {SPEAKING_SAMPLES.length} Speaking performances at every band from 1 to 9, using the public IELTS band descriptors. The site marks them with the same AI examiner that marks your students and compares its bands with the intended ones. A check runs by itself after every change to the examiner, and you can run one by hand.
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
    </>
  );
}
