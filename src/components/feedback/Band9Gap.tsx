/**
 * "Compare with Band 9": the few changes that would raise a learner's band the most, each set out as
 * what the answer does now, what a Band 9 answer does, why examiners reward it, how to do it, and a
 * before/after from the learner's own words. Shared by Writing and Speaking feedback pages.
 */
import type { Band9Step } from "@/lib/writing/types";

type Style = { soft: string; strong: string; text: string };

export default function Band9Gap<C extends string>({
  steps,
  labels,
  styles,
  bands,
  intro,
}: {
  steps: Band9Step<C>[];
  labels: Record<C, string>;
  styles: Record<C, Style>;
  bands: Partial<Record<C, number | null>>;
  intro?: string;
}) {
  if (!steps.length) return null;
  return (
    <section className="card-pop" id="band9-gap">
      <h2 className="h2 text-2xl">Compare with Band 9: {steps.length === 1 ? "your next step" : `your next ${steps.length} steps`}</h2>
      <p className="text-sm text-mute">{intro ?? "The changes that would raise your band the most, biggest gain first. For each: what you do now, what a Band 9 answer does, why examiners reward it, and how to do it."}</p>
      <ol className="mt-5 space-y-5">
        {steps.map((g, i) => {
          const st = styles[g.criterion];
          const b = bands[g.criterion];
          return (
            <li key={i} className="rounded-2xl border-2 border-ink bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-tang-500 font-extrabold text-ink">{i + 1}</span>
                <span className={`badge ${st?.soft ?? ""} ${st?.text ?? ""}`}>{labels[g.criterion] ?? g.criterion}</span>
                {typeof b === "number" && (
                  <span className="text-sm font-semibold text-mute">
                    Band {b} now{b < 9 ? ` → aim for ${b + 1}, then 9` : ""}
                  </span>
                )}
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl bg-paper-2 p-3">
                  <p className="text-xs font-extrabold text-mute uppercase">What you do now</p>
                  <p className="mt-1 text-[15px] leading-7">{g.now}</p>
                </div>
                <div className="rounded-xl bg-lime-100 p-3">
                  <p className="text-xs font-extrabold uppercase">What Band 9 does</p>
                  <p className="mt-1 text-[15px] leading-7">{g.band9}</p>
                </div>
              </div>
              {g.why && (
                <p className="mt-3 text-[15px] leading-7">
                  <b>Why it matters:</b> {g.why}
                </p>
              )}
              {g.how && (
                <p className={`mt-2 rounded-xl p-3 text-[15px] leading-7 ${st?.soft ?? "bg-paper-2"}`}>
                  <b>How to do it:</b> {g.how}
                </p>
              )}
              {g.before && g.after && (
                <div className="mt-3 grid gap-2 text-[15px] leading-7 md:grid-cols-2">
                  <p className="rounded-xl border border-line p-3">
                    <span className="mr-2 badge bg-rose-100 text-rose-500">You</span>
                    <span className="font-serif">{g.before}</span>
                  </p>
                  <p className="rounded-xl border-2 border-ink p-3">
                    <span className="mr-2 badge bg-lime-300 text-ink">Band 9</span>
                    <span className="font-serif">{g.after}</span>
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
