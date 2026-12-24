import type { CambridgeSpeaking } from "./types";

/** Cambridge English Speaking: how long each part runs (Cambridge English handbooks for A2 Key, B1 Preliminary, B2 First, C1 Advanced, C2 Proficiency). */
export const CAMBRIDGE_TIMES = {
  "A2 Key": { interview: "3–4 minutes", longTurn: "", partner: "", collab: "about 2 minutes", decide: "about 1 minute", discuss: "about 2 minutes" },
  "B1 Preliminary": { interview: "2–3 minutes", longTurn: "about 1 minute", partner: "about 1 minute", collab: "2–3 minutes", decide: "", discuss: "about 3 minutes" },
  "B2 First": { interview: "2 minutes", longTurn: "about 1 minute", partner: "about 30 seconds", collab: "2 minutes", decide: "1 minute", discuss: "4 minutes" },
  "C1 Advanced": { interview: "2 minutes", longTurn: "about 1 minute", partner: "about 30 seconds", collab: "2 minutes", decide: "1 minute", discuss: "5 minutes" },
  "C2 Proficiency": { interview: "2 minutes", longTurn: "about 2 minutes", partner: "about 1 minute", collab: "4 minutes", decide: "3 minutes", discuss: "4 minutes" },
} as const;

/** What the candidates do after the prompts, in the words of each exam's handbook. */
export function collabFoot(s: CambridgeSpeaking): string {
  const t = CAMBRIDGE_TIMES[s.exam];
  if (s.exam === "A2 Key") return `Talk together for ${t.collab}. Then the examiner asks each of you: ${s.collab.decide}`;
  if (s.exam === "B1 Preliminary") return `Talk together for ${t.collab}, and then decide: ${s.collab.decide}`;
  if (s.exam === "C2 Proficiency") return `Talk together for about ${t.decide}, then: ${s.collab.decide}`;
  return `Talk together for ${t.collab}. Then you have ${t.decide} to decide: ${s.collab.decide}`;
}
