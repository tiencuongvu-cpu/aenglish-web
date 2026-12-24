import { BAND_BOUNDARIES, COMBINING_RULES, GENERAL_PRINCIPLES, SPEAKING_STANDARD, STANDARD_CHANGES, STANDARD_VERSION, WRITING_STANDARD } from "@/lib/marking/standard";

const PARTS: [string, string[]][] = [
  ["General principles", GENERAL_PRINCIPLES],
  ["Band boundaries (both skills)", BAND_BOUNDARIES],
  ["Writing (Academic Task 1 and Task 2)", WRITING_STANDARD],
  ["Speaking", SPEAKING_STANDARD],
  ["How the final band is built", COMBINING_RULES],
  ["Changes", STANDARD_CHANGES],
];

/** The Aenglish marking standard that every AI examiner follows (src/lib/marking/standard.ts). */
export default function MarkingStandard() {
  return (
    <section className="card mt-6 p-5">
      <p className="section-title">The marking standard the AI follows · {STANDARD_VERSION}</p>
      <p className="mt-1 max-w-3xl text-sm text-mute">
        Every Writing and Speaking answer is marked with these rules, written in our own words from the public Academic IELTS band descriptors and our accuracy checks. When the rules change, a new accuracy check starts by itself.
      </p>
      <div className="mt-3 space-y-2">
        {PARTS.map(([title, rules]) => (
          <details key={title} className="rounded-xl border-2 border-ink/15 p-3">
            <summary className="cursor-pointer font-bold">{title} <span className="font-normal text-mute">({rules.length})</span></summary>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6">
              {rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
