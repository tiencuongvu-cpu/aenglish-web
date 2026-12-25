/**
 * Shared, detailed per-criterion feedback for the Writing and Speaking AI examiners (Vu, 2026-12-15:
 * "the most accurate bands and the clearest, most detailed explanations").
 *
 * For every criterion the examiner writes its evidence and reasons BEFORE it gives the band, so the band
 * follows from the evidence (reason first, score second). The server then applies one strict check
 * against over-marking at the top of the scale.
 */
import { z } from "zod";
import { BAND_BOUNDARIES } from "@/lib/marking/standard";

const Txt = z.preprocess((v) => (v == null ? "" : String(v)), z.string()).catch("");
const Strs = z.array(z.coerce.string()).catch([]);

/** The criterion object the examiner returns. Older saved feedback has only the last three fields. */
export const CritDetail = z.object({
  evidence: Strs,
  why_band: Txt,
  why_not_higher: Txt,
  strengths: Strs,
  weaknesses: Strs,
  next_step: Txt,
  next_band: z.object({ before: Txt, after: Txt }).catch({ before: "", after: "" }),
  to_band9: Strs.default([]),
});

export type CriterionDetail = {
  band: number;
  strengths: string[];
  weaknesses: string[];
  next_step: string;
  /** Short exact quotations from the learner that show this level. */
  evidence?: string[];
  /** Which band-descriptor features the learner shows, so why this band. */
  why_band?: string;
  /** The feature of the next band up that is missing (empty or "Nothing missing" at Band 9). */
  why_not_higher?: string;
  /** The learner's words, and the same idea at the next band up. */
  next_band?: { before: string; after: string };
  /** The concrete changes to THIS answer that would take this criterion to Band 9 (Vu, 25 Dec 2026). */
  to_band9?: string[];
};

/** JSON shape of one criterion, for the answer format in a prompt. */
export const CRIT_SHAPE = `{"evidence":[string],"why_band":string,"why_not_higher":string,"strengths":[string],"weaknesses":[string],"next_step":string,"next_band":{"before":string,"after":string},"to_band9":[string]}`;

/** Prompt rules for the detailed criterion feedback. `who` = "response" or "speaker". */
export const detailRules = (who: "response" | "transcript") => `- criteria: write each criterion's feedback BEFORE you decide its band, and let the band follow from it:
  - evidence: 2–3 short exact quotations from the ${who} (at most 12 words each) that show its level for this criterion.
  - why_band: 1–2 sentences naming the band-descriptor features the learner shows, e.g. "Band 6 because the position is clear but the second idea is general and not supported."
  - why_not_higher: 1 sentence naming the exact feature of the NEXT band up that is missing, with the place it is missing. For a criterion at Band 9 write "Nothing missing."
  - strengths = what is RIGHT, weaknesses = what is WRONG: 2–4 items each, each a full sentence that quotes the learner's exact words in quotation marks and says why it works or why it loses marks. A weakness must be real: do not invent one for a Band 9 criterion, and do not write "None".
  - next_step: the single most useful change to reach the next band for that criterion, as a technique the learner can use next time.
  - next_band: "before" = the learner's exact words that show the main weakness (at most 25 words); "after" = the same idea rewritten at the next band up (not Band 9), so the learner sees a reachable step.
  - to_band9: for a criterion below Band 9, 2–3 concrete changes that together would take THIS criterion to Band 9. Each names what to change in this ${who}, where, and how to do it (with a short example), never generic advice like "use more vocabulary". At Band 9 return an empty list.
- The band in "bands" must agree with why_band and why_not_higher for that criterion.`;

/** Over-marking guard rules for the prompt (both skills). */
/** The band-boundary tests from the Aenglish marking standard (src/lib/marking/standard.ts). */
export const TOP_BAND_RULES = BAND_BOUNDARIES;

const NOT_REAL = /^\s*(none|n\/a|no (real|major|significant|notable|clear)?\s*weakness|nothing (significant|missing)|-)\b/i;

/** The weaknesses the examiner listed that are real (not "None"). */
export const realWeaknesses = (w: string[]) => w.map((s) => s.trim()).filter((s) => s && !NOT_REAL.test(s));

/**
 * Strict check against over-marking at the top: a criterion given Band 9 while the examiner itself
 * lists two or more real weaknesses is lowered to 8. Returns the checked bands.
 */
export function checkTopBands<K extends string>(bands: Record<K, number>, criteria: Record<K, { weaknesses: string[] }>): Record<K, number> {
  const out = { ...bands };
  for (const k of Object.keys(out) as K[]) if (out[k] === 9 && realWeaknesses(criteria[k]?.weaknesses ?? []).length >= 2) out[k] = 8;
  return out;
}

/** Clean one criterion for saving: drop "None" weaknesses and trim lists. */
export function cleanDetail(band: number, c: z.infer<typeof CritDetail>): CriterionDetail {
  return {
    band,
    strengths: c.strengths.filter(Boolean).slice(0, 4),
    weaknesses: realWeaknesses(c.weaknesses).slice(0, 4),
    next_step: c.next_step,
    evidence: c.evidence.filter(Boolean).slice(0, 3),
    why_band: c.why_band,
    why_not_higher: band >= 9 ? "" : c.why_not_higher,
    next_band: band >= 9 || !c.next_band.after ? undefined : c.next_band,
    ...(band < 9 && c.to_band9.filter(Boolean).length ? { to_band9: c.to_band9.filter(Boolean).slice(0, 3) } : {}),
  };
}
