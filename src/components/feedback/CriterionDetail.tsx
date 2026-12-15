import type { CriterionDetail as Detail } from "@/lib/ai/criterion-detail";

/** Why this band, the evidence, and what is missing for the next band (shown under the criterion's band). */
export function WhyBand({ x }: { x: Detail }) {
  if (!x.why_band && !x.evidence?.length) return null;
  return (
    <div className="mt-3 space-y-2 text-sm leading-6">
      {x.why_band && (
        <p>
          <b>Why Band {x.band}:</b> {x.why_band}
        </p>
      )}
      {x.evidence && x.evidence.length > 0 && (
        <p className="text-ink/70">
          <span className="font-bold text-ink">From your answer: </span>
          {x.evidence.map((q, i) => (
            <span key={i}>
              {i > 0 && " · "}
              <q className="italic">{q}</q>
            </span>
          ))}
        </p>
      )}
      {x.why_not_higher && x.band < 9 && (
        <p>
          <b>Missing for Band {x.band + 1}:</b> {x.why_not_higher}
        </p>
      )}
    </div>
  );
}

/** One reachable step: the learner's words and the same idea at the next band. */
export function NextBandExample({ x, soft }: { x: Detail; soft: string }) {
  if (!x.next_band?.after || x.band >= 9) return null;
  return (
    <div className={`mt-2 rounded-xl p-3 text-sm leading-6 ${soft}`}>
      <p className="text-xs font-extrabold uppercase tracking-wide">Your words → Band {x.band + 1}</p>
      {x.next_band.before && <p className="mt-1 text-ink/60 line-through decoration-rose-400/70">{x.next_band.before}</p>}
      <p className="mt-1 font-semibold">{x.next_band.after}</p>
    </div>
  );
}
