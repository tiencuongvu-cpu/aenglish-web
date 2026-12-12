/**
 * "Language to remember" notes for every Band 9 sample (Writing and Speaking).
 * Tuples keep the bank files short. Every quoted example and term must appear in the sample text
 * (scripts/check-writing-bank.ts and scripts/check-speaking-bank.ts verify this).
 */
export type Study = {
  /** [grammar point, exact quote from the sample, why it works / how to reuse it] */
  grammar: [form: string, example: string, use: string][];
  /** [word or short phrase from the sample, simple English meaning] */
  vocab: [term: string, meaning: string][];
  /** Collocations and fixed phrases from the sample worth copying into your own answers. */
  phrases: string[];
  /** [idiom or idiomatic expression from the sample, meaning] (often empty in formal writing) */
  idioms?: [term: string, meaning: string][];
  /** Whole sentences from the sample worth learning by heart (exact quotes). */
  sentences?: string[];
};

const norm = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ");

/** Problems with a study note: missing parts, or quotes that are not in the text. */
export function studyIssues(study: Study | undefined, text: string, label: string, opts: { minGrammar?: number; minVocab?: number; minPhrases?: number } = {}): string[] {
  if (!study) return [`${label}: no "Language to remember" notes`];
  const t = norm(text);
  const out: string[] = [];
  const { minGrammar = 2, minVocab = 4, minPhrases = 3 } = opts;
  if (study.grammar.length < minGrammar) out.push(`${label}: only ${study.grammar.length} grammar points`);
  if (study.vocab.length < minVocab) out.push(`${label}: only ${study.vocab.length} vocabulary items`);
  if (study.phrases.length < minPhrases) out.push(`${label}: only ${study.phrases.length} phrases`);
  const has = (q: string) => t.includes(norm(q).replace(/…/g, "").trim()) || norm(q).split("…").every((part) => !part.trim() || t.includes(part.trim()));
  for (const [, ex] of study.grammar) if (!has(ex)) out.push(`${label}: grammar example not in text: "${ex}"`);
  for (const [term] of study.vocab) if (!has(term)) out.push(`${label}: vocab not in text: "${term}"`);
  for (const p of study.phrases) if (!has(p)) out.push(`${label}: phrase not in text: "${p}"`);
  for (const [term] of study.idioms ?? []) if (!has(term)) out.push(`${label}: idiom not in text: "${term}"`);
  for (const q of study.sentences ?? []) if (!has(q)) out.push(`${label}: sentence not in text: "${q.slice(0, 60)}"`);
  return out;
}
