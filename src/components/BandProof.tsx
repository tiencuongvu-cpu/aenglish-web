import type { ProofCriterion } from "@/lib/band-proof";

type Style = { soft: string; strong: string; text: string };

/**
 * "Detailed marking": every criterion broken into the small features examiners check, each with
 * what Band 9 needs, what this answer does (with quotes) and what a Band 7 answer does instead.
 * Server component; <details> keeps the page short until the learner opens it.
 */
export function BandProof({
  proof,
  labels,
  styles,
  summary,
  title = "Detailed marking: why every criterion is Band 9",
}: {
  proof: ProofCriterion[];
  labels: Record<string, { short: string; long: string }>;
  styles: Record<string, Style>;
  /** The examiner's overall note per criterion (optional). */
  summary?: Record<string, string>;
  title?: string;
}) {
  return (
    <details className="group rounded-2xl border-2 border-ink bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-bold [&::-webkit-details-marker]:hidden">
        <span className="flex flex-wrap items-center gap-2">
          <span aria-hidden="true">🔍</span>
          {title}
        </span>
        <span className="flex items-center gap-1.5">
          {proof.map((c) => (
            <span key={c.key} className={`hidden rounded-lg px-1.5 py-0.5 text-xs font-extrabold sm:inline ${styles[c.key].strong}`}>
              {labels[c.key].short} 9
            </span>
          ))}
          <span className="ml-1 text-sm text-mute transition group-open:rotate-180" aria-hidden="true">▾</span>
        </span>
      </summary>
      <div className="space-y-4 border-t border-line p-4">
        <p className="text-sm leading-6 text-ink-2">
          Each criterion is marked on its own. A Band 9 must show <b>every</b> feature below, consistently. For each feature you can see what Band 9 needs, what this answer does (with exact quotes), and what a Band 7 answer usually does instead.
        </p>
        {proof.map((c) => (
          <section key={c.key} className={`rounded-xl p-3 sm:p-4 ${styles[c.key].soft}`}>
            <h5 className="flex items-center justify-between gap-2">
              <span className={`text-sm font-extrabold ${styles[c.key].text}`}>
                {labels[c.key].short} · {labels[c.key].long}
              </span>
              <span className={`rounded-lg px-2 py-0.5 font-display text-sm font-extrabold ${styles[c.key].strong}`}>Band 9</span>
            </h5>
            {summary?.[c.key] && <p className="mt-2 text-sm leading-6"><b>Examiner&apos;s summary:</b> {summary[c.key]}</p>}
            <ol className="mt-3 space-y-2.5">
              {c.rows.map((r, i) => (
                <li key={r.name} className="rounded-lg border border-line bg-white p-3 text-sm leading-6">
                  <p className="flex items-start gap-2 font-bold">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] text-white">{i + 1}</span>
                    <span>
                      {r.name} <span className="text-lime-700" aria-label="achieved">✓</span>
                    </span>
                  </p>
                  <p className="mt-1 text-ink-2"><span className="font-semibold text-ink">Band 9 needs:</span> {r.need}</p>
                  <p className="mt-1"><span className="font-semibold">In this answer:</span> {r.verdict}</p>
                  {r.evidence.length > 0 && (
                    <ul className="mt-1.5 space-y-1 border-l-4 border-ink/15 pl-3 font-serif text-[15px] leading-6">
                      {r.evidence.map((e, k) => <li key={k}>{e}</li>)}
                    </ul>
                  )}
                  <p className="mt-1.5 text-[13px] leading-5 text-mute"><span className="font-semibold">A Band 7 answer:</span> {r.lower}</p>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </details>
  );
}
