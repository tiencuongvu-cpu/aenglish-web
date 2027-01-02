/** The IELTS Speaking question bank: lookup, filters and mock tests. */
import { PART1 as PART1_RAW } from "./bank/part1";
import { PART2_A } from "./bank/part2-a";
import { PART2_B } from "./bank/part2-b";
import { PART2_C } from "./bank/part2-c";
import { PART2_D } from "./bank/part2-d";
/* new bank files */
import { PART2_M } from "./bank/part2-m";
import { PART2_L } from "./bank/part2-l";
import { PART2_K } from "./bank/part2-k";
import { PART2_J } from "./bank/part2-j";
import { PART2_I } from "./bank/part2-i";
import { PART2_H } from "./bank/part2-h";
import { PART2_G } from "./bank/part2-g";
import { PART2_F } from "./bank/part2-f";
import { PART2_E } from "./bank/part2-e";
import { PART1_G } from "./bank/part1-g";
import { PART1_H } from "./bank/part1-h";
import { PART1_I } from "./bank/part1-i";
import { PART1_J } from "./bank/part1-j";
import { PART1_K } from "./bank/part1-k";
import { PART2_N } from "./bank/part2-n";
import { PART2_O } from "./bank/part2-o";
import { PART2_P } from "./bank/part2-p";
import { PART2_Q } from "./bank/part2-q";
import { PART2_R } from "./bank/part2-r";
import { PART2_S } from "./bank/part2-s";
import { PART2_T } from "./bank/part2-t";
import { PART2_U } from "./bank/part2-u";
import { PART2_V } from "./bank/part2-v";
import { PART2_W } from "./bank/part2-w";
import { PART2_X } from "./bank/part2-x";
import { PART2_Y } from "./bank/part2-y";
import { PART2_Z } from "./bank/part2-z";
import { PART2_AA } from "./bank/part2-aa";
import { PART1_L } from "./bank/part1-l";
import { PART1_M } from "./bank/part1-m";
import { PART1_N } from "./bank/part1-n";
import { PART1_O } from "./bank/part1-o";
import { PART1_P } from "./bank/part1-p";
import { PART1_Q } from "./bank/part1-q";
import { PART1_F } from "./bank/part1-f";
import { PART1_E } from "./bank/part1-e";
import { PART1_D } from "./bank/part1-d";
import { PART1_C } from "./bank/part1-c";
import { PART1_B } from "./bank/part1-b";
import { SPEAKING_EXTRA } from "./extra";
import { SPEAKING_STUDY } from "./study";
import { OPENING, topicLead } from "./examiner";
import type { Part1Topic, Part2Card, SpeakQuestion, SpeakSet, SpeakTopic } from "./types";

/** Add the plan, second answer and examiner note kept in ./extra to questions that lack them. */
const withExtra = (qs: SpeakQuestion[], key: string): SpeakQuestion[] => qs.map((q, i) => (q.sample2 ? q : { ...q, ...SPEAKING_EXTRA[key]?.[i] }));

/** Attach the "Language to remember" notes kept in ./study to sets that do not carry their own. */
export const PART1: Part1Topic[] = [...PART1_RAW, ...PART1_B, ...PART1_C, ...PART1_D, ...PART1_E, ...PART1_F, ...PART1_G, ...PART1_H, ...PART1_I, ...PART1_J, ...PART1_K, ...PART1_L, ...PART1_M, ...PART1_N, ...PART1_O, ...PART1_P, ...PART1_Q].map((t) => ({ ...t, questions: withExtra(t.questions, t.id), study: t.study ?? SPEAKING_STUDY[t.id] }));
export const PART2: Part2Card[] = [...PART2_A, ...PART2_B, ...PART2_C, ...PART2_D, ...PART2_E, ...PART2_F, ...PART2_G, ...PART2_H, ...PART2_I, ...PART2_J, ...PART2_K, ...PART2_L, ...PART2_M, ...PART2_N, ...PART2_O, ...PART2_P, ...PART2_Q, ...PART2_R, ...PART2_S, ...PART2_T, ...PART2_U, ...PART2_V, ...PART2_W, ...PART2_X, ...PART2_Y, ...PART2_Z, ...PART2_AA].map((c) => ({
  ...c,
  samples: c.samples.map((s, i) => (s.study ? s : { ...s, study: SPEAKING_STUDY[`${c.id}#${i + 1}`] })) as Part2Card["samples"],
  part3: withExtra(c.part3, `${c.id}#p3`),
  part3Study: c.part3Study ?? SPEAKING_STUDY[`${c.id}#p3`],
}));
export const ALL_SETS: SpeakSet[] = [...PART1, ...PART2];

const BY_ID = new Map<string, SpeakSet>(ALL_SETS.map((s) => [s.id, s]));

const BASE_P1 = [...PART1];
const BASE_P2 = [...PART2];
/** Add the admin's published Speaking sets (from the database) after the built-in ones. Called by src/lib/ielts-custom.ts. */
export function registerCustomSets(list: SpeakSet[]) {
  PART1.splice(0, PART1.length, ...BASE_P1, ...(list.filter((s) => s.part === 1) as Part1Topic[]));
  PART2.splice(0, PART2.length, ...BASE_P2, ...(list.filter((s) => s.part === 2) as Part2Card[]));
  ALL_SETS.splice(0, ALL_SETS.length, ...PART1, ...PART2);
  BY_ID.clear();
  for (const s of ALL_SETS) BY_ID.set(s.id, s);
}
export const getSet = (id: string) => BY_ID.get(id) ?? null;
export const getPart1 = (id: string) => (BY_ID.get(id)?.part === 1 ? (BY_ID.get(id) as Part1Topic) : null);
export const getPart2 = (id: string) => (BY_ID.get(id)?.part === 2 ? (BY_ID.get(id) as Part2Card) : null);

export function filterSets(f: { part?: 1 | 2 | null; topic?: SpeakTopic | null; q?: string }) {
  const q = (f.q ?? "").trim().toLowerCase();
  return ALL_SETS.filter(
    (s) =>
      (!f.part || s.part === f.part) &&
      (!f.topic || s.topic === f.topic) &&
      (!q || `${s.title} ${s.part === 1 ? s.questions.map((x) => x.q).join(" ") : `${s.cue} ${s.part3.map((x) => x.q).join(" ")}`}`.toLowerCase().includes(q)),
  );
}

export function neighbours(s: SpeakSet) {
  const list: SpeakSet[] = s.part === 1 ? PART1 : PART2;
  const i = list.findIndex((x) => x.id === s.id);
  return { prev: list[i - 1] ?? null, next: list[i + 1] ?? null };
}

/**
 * A full mock test, built like the real one (11–14 minutes): the examiner's opening, Part 1 on three
 * topics (an opening topic about work or study, home or hometown, then the named topic, then one more),
 * the Part 2 card and its Part 3 discussion.
 * Mock ids stay "mock-p1-food--p2-gift": the opening and third topics are worked out from the ids,
 * so a saved attempt or a class task always gets the same questions. Without ids, a set is picked
 * from the date so everyone gets the same "test of the day".
 */
const OPENERS = ["p1-work-study", "p1-home", "p1-hometown"];
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export function mockSet(id?: string | null) {
  const m = /^mock-(p1-[a-z0-9-]+)--(p2-[a-z0-9-]+)$/.exec(id ?? "");
  let p1: Part1Topic | null = null;
  let p2: Part2Card | null = null;
  if (m) {
    p1 = getPart1(m[1]);
    p2 = getPart2(m[2]);
  }
  if (!p1 || !p2) {
    const day = Math.floor((Date.now() + 7 * 3600_000) / 86_400_000);
    p1 = BASE_P1[day % BASE_P1.length];
    p2 = BASE_P2[(day * 7) % BASE_P2.length];
  }
  const h = hash(p2.id);
  const openers = OPENERS.filter((o) => o !== p1!.id);
  const opener = getPart1(openers[h % openers.length]) ?? p1;
  const pool = BASE_P1.filter((t) => t.id !== p1!.id && t.id !== opener.id && !OPENERS.includes(t.id));
  const third = pool[(hash(p1.id) + h) % pool.length];
  return { id: `mock-${p1.id}--${p2.id}`, p1, p2, opener, third };
}

export type MockSet = ReturnType<typeof mockSet>;

/** Part 1 of a mock, in order: 4 opening questions, 4 on the named topic, 3 on the third topic. */
export function mockPart1(m: MockSet): { q: string; lead?: string[]; topic: string }[] {
  const take = (t: Part1Topic, n: number, first: boolean) =>
    t.questions.slice(0, n).map((x, i) => ({ q: x.q, topic: t.title, lead: i === 0 ? (first ? [OPENING, topicLead(t.title, true)] : [topicLead(t.title)]) : undefined }));
  return [...take(m.opener, 4, true), ...take(m.p1, 4, false), ...take(m.third, 3, false)];
}

/** Any id students can practise: a Part 1 topic, a Part 2 card or a mock. */
export function setTitle(id: string) {
  if (id.startsWith("mock-")) {
    const m = mockSet(id);
    return `Mock test: ${m.p1.title} + ${m.p2.title}`;
  }
  const s = getSet(id);
  return s ? s.title : id;
}

export const PART_RUBRIC = {
  1: { time: "4–5 minutes", what: "The examiner asks about familiar topics: you, your home, studies, hobbies and daily life." },
  2: { time: "3–4 minutes", what: "You get a task card and 1 minute to make notes, then speak for 1–2 minutes without interruption. The examiner may ask one or two short follow-up questions." },
  3: { time: "4–5 minutes", what: "A two-way discussion of more abstract questions linked to the Part 2 topic: society, causes, comparisons and the future." },
} as const;

/** The questions of a practice, in order, as the examiner asks them (the server trusts only these). */
export function questionsFor(mode: "part1" | "part23" | "mock", setId: string): { part: 1 | 2 | 3; q: string }[] | null {
  const p2qs = (c: Part2Card) => [{ part: 2 as const, q: `${c.cue} You should say: ${c.points.join("; ")}; ${c.explain}` }, ...c.part3.map((x) => ({ part: 3 as const, q: x.q }))];
  if (mode === "part1") {
    const t = getPart1(setId);
    return t ? t.questions.map((x) => ({ part: 1 as const, q: x.q })) : null;
  }
  if (mode === "part23") {
    const c = getPart2(setId);
    return c ? p2qs(c) : null;
  }
  if (!/^mock-p1-[a-z0-9-]+--p2-[a-z0-9-]+$/.test(setId)) return null;
  const m = mockSet(setId);
  if (m.id !== setId) return null;
  return [...mockPart1(m).map((x) => ({ part: 1 as const, q: x.q })), ...p2qs(m.p2)];
}
