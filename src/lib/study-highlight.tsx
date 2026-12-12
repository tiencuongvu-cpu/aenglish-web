import type { ReactNode } from "react";
import type { Study } from "./study";

/** The words and phrases a sample's study notes point to (split "a … b" patterns into parts). */
export function studyTerms(study?: Study): string[] {
  if (!study) return [];
  const raw = [...study.vocab.map(([t]) => t), ...study.phrases, ...(study.idioms ?? []).map(([t]) => t)];
  const parts = raw.flatMap((t) => t.split("…")).map((t) => t.trim()).filter((t) => t.length >= 3);
  return [...new Set(parts)].sort((a, b) => b.length - a.length);
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "['’]");

/**
 * Wraps every study term in the text in <mark className="study-mark">. The marks are invisible
 * until the student switches on "Highlight" (noticing language in context, then recalling it).
 */
export function highlight(text: string, study?: Study): ReactNode {
  const terms = studyTerms(study);
  if (!terms.length) return text;
  const re = new RegExp(`(?<![A-Za-z])(${terms.map(esc).join("|")})(?![A-Za-z])`, "gi");
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    out.push(<mark key={i} className="study-mark">{m[0]}</mark>);
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
