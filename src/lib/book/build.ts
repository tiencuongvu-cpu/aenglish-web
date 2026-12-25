/**
 * The structure of the downloadable book: parts, chapters, topic groups and units, in order,
 * with stable codes (T1-07, T2-31, P1-12, P2-05) and anchors. Used by the print page
 * (src/app/book-print) and by the Downloads page. Server-only (imports the whole bank).
 */
import { PART1, PART2 } from "../speaking";
import { STOPIC_LABEL, SPEAK_TOPICS, type Part1Topic, type Part2Card, type SpeakTopic } from "../speaking/types";
import { TASK1, TASK2 } from "../writing";
import { TASK1_TYPES, TASK2_TYPES, WRITING_TOPICS, WTOPIC_LABEL, type QType, type Task1Prompt, type Task2Prompt, type WritingPrompt } from "../writing/types";

export type BookVolume = "complete" | "writing" | "speaking";

export type WUnit = { kind: "w"; code: string; anchor: string; p: WritingPrompt };
export type P1Unit = { kind: "p1"; code: string; anchor: string; t: Part1Topic };
export type P2Unit = { kind: "p2"; code: string; anchor: string; c: Part2Card };
export type Unit = WUnit | P1Unit | P2Unit;
export type Group = { anchor: string; label: string; units: Unit[] };

export type Chapter =
  | { no: number; anchor: string; title: string; kind: "w-marked" | "t1-guide" | "t2-guide" | "s-marked" }
  | { no: number; anchor: string; title: string; kind: "w-type"; task: 1 | 2; type: QType; groups: Group[] }
  | { no: number; anchor: string; title: string; kind: "p1" | "p23"; groups: Group[] };

export type Part = { key: "writing" | "speaking"; letter: string; anchor: string; title: string; blurb: string; chapters: Chapter[] };

const pad = (n: number) => String(n).padStart(2, "0");
const topicOrder = new Map<string, number>(WRITING_TOPICS.map((t, i) => [t.id, i]));

function byTopic<T extends Unit>(units: T[], label: (u: T) => string, key: (u: T) => string, prefix: string): Group[] {
  const groups = new Map<string, Group>();
  for (const u of units) {
    const k = key(u);
    if (!groups.has(k)) groups.set(k, { anchor: `${prefix}-${k}`, label: label(u), units: [] });
    groups.get(k)!.units.push(u);
  }
  return [...groups.values()];
}

/**
 * Writing codes (T1-07, T2-31) must never move, because the Academic IELTS books quote samples by code.
 * The first 100 prompts of each task (frozen 25 Dec 2026, counts per type below) keep their book-order
 * codes; prompts added later get the next free code (T1-101, T2-101, ...) and sit at the end of their type.
 */
const WRITING_FROZEN: Record<string, number> = {
  line: 19, bar: 19, pie: 13, table: 14, mixed: 13, process: 11, map: 11,
  opinion: 28, discussion: 20, advantages: 18, problem: 18, "two-part": 16,
};
const idNumber = (id: string) => Number(id.match(/-(\d+)$/)?.[1] ?? 0);
const isFrozen = (p: Task1Prompt | Task2Prompt) => idNumber(p.id) > 0 && idNumber(p.id) <= (WRITING_FROZEN[p.type] ?? 0);

/** Writing units: each type's questions are sorted by topic and numbered in book order; later prompts follow. */
function writingUnits(list: (Task1Prompt | Task2Prompt)[], types: readonly QType[], task: 1 | 2): Map<QType, WUnit[]> {
  const out = new Map<QType, WUnit[]>();
  const unit = (p: Task1Prompt | Task2Prompt, n: number): WUnit => {
    const code = `T${task}-${pad(n)}`;
    return { kind: "w", code, anchor: code.toLowerCase(), p };
  };
  const byTopicThenId = (a: Task1Prompt | Task2Prompt, b: Task1Prompt | Task2Prompt) =>
    topicOrder.get(a.topic)! - topicOrder.get(b.topic)! || idNumber(a.id) - idNumber(b.id);
  let n = 0;
  for (const type of types) {
    const ps = list.filter((p) => p.type === type && isFrozen(p)).sort((a, b) => topicOrder.get(a.topic)! - topicOrder.get(b.topic)!);
    out.set(type, ps.map((p) => unit(p, ++n)));
  }
  for (const type of types) {
    const later = list.filter((p) => p.type === type && !isFrozen(p)).sort(byTopicThenId);
    out.set(type, [...out.get(type)!, ...later.map((p) => unit(p, ++n))]);
  }
  return out;
}

const speakOrder = new Map<string, number>(SPEAK_TOPICS.map((t, i) => [t, i]));
function sortSpeak<T>(list: T[], topic: (x: T) => SpeakTopic) {
  return [...list].sort((a, b) => speakOrder.get(topic(a))! - speakOrder.get(topic(b))!);
}

/**
 * Speaking codes (P1-12, P2-05) must never move, because the Academic IELTS
 * books and printed PDFs cite them. The first 50 of each part were numbered in
 * topic order; anything added to the bank later keeps that numbering and takes
 * the next free number (51, 52 ...) in bank order. The book still lists every
 * unit grouped by topic.
 */
const SPEAK_FIRST_SET = 50;
function stableCodes<T extends { topic: SpeakTopic }>(list: T[], prefix: string) {
  const first = sortSpeak(list.slice(0, SPEAK_FIRST_SET), (x) => x.topic);
  const later = list.slice(SPEAK_FIRST_SET);
  return [...first, ...later].map((item, i) => ({ item, code: `${prefix}-${pad(i + 1)}` }));
}

export function bookParts(vol: BookVolume): Part[] {
  const parts: Part[] = [];
  let ch = 0;
  if (vol !== "speaking") {
    const t1 = writingUnits(TASK1, TASK1_TYPES, 1);
    const t2 = writingUnits(TASK2, TASK2_TYPES, 2);
    const chapters: Chapter[] = [{ no: ++ch, anchor: "w-marked", title: "How Writing is marked", kind: "w-marked" }];
    chapters.push({ no: ++ch, anchor: "t1-guide", title: "Task 1: the essentials", kind: "t1-guide" });
    for (const type of TASK1_TYPES) {
      const units = t1.get(type)!;
      chapters.push({ no: ++ch, anchor: `ch-${type}`, title: `Task 1: ${T1_TITLE[type as keyof typeof T1_TITLE]}`, kind: "w-type", task: 1, type, groups: byTopic(units, (u) => WTOPIC_LABEL[u.p.topic], (u) => u.p.topic, `g-${type}`) });
    }
    chapters.push({ no: ++ch, anchor: "t2-guide", title: "Task 2: the essentials", kind: "t2-guide" });
    for (const type of TASK2_TYPES) {
      const units = t2.get(type)!;
      chapters.push({ no: ++ch, anchor: `ch-${type}`, title: `Task 2: ${T2_TITLE[type as keyof typeof T2_TITLE]}`, kind: "w-type", task: 2, type, groups: byTopic(units, (u) => WTOPIC_LABEL[u.p.topic], (u) => u.p.topic, `g-${type}`) });
    }
    parts.push({ key: "writing", letter: "A", anchor: "part-writing", title: "Academic Writing", blurb: `${TASK1.length} Task 1 reports and ${TASK2.length} Task 2 essays, organised by question type and topic.`, chapters });
  }
  if (vol !== "writing") {
    const p1: P1Unit[] = sortSpeak(stableCodes(PART1, "P1").map(({ item: t, code }) => ({ kind: "p1" as const, code, anchor: code.toLowerCase(), t })), (u) => u.t.topic);
    const p2: P2Unit[] = sortSpeak(stableCodes(PART2, "P2").map(({ item: c, code }) => ({ kind: "p2" as const, code, anchor: code.toLowerCase(), c })), (u) => u.c.topic);
    const chapters: Chapter[] = [
      { no: ++ch, anchor: "s-marked", title: "How Speaking is marked", kind: "s-marked" },
      { no: ++ch, anchor: "ch-p1", title: "Speaking Part 1: Interview", kind: "p1", groups: byTopic(p1, (u) => STOPIC_LABEL[u.t.topic], (u) => u.t.topic, "g-p1") },
      { no: ++ch, anchor: "ch-p23", title: "Speaking Parts 2 and 3: Long turn and discussion", kind: "p23", groups: byTopic(p2, (u) => STOPIC_LABEL[u.c.topic], (u) => u.c.topic, "g-p2") },
    ];
    parts.push({ key: "speaking", letter: vol === "speaking" ? "A" : "B", anchor: "part-speaking", title: "Speaking", blurb: `${PART1.length} Part 1 topics and ${PART2.length} Part 2 cue cards with their Part 3 discussions, organised by theme.`, chapters });
  }
  return parts;
}

export const T1_TITLE = {
  line: "Line graphs",
  bar: "Bar charts",
  pie: "Pie charts",
  table: "Tables",
  mixed: "Mixed charts",
  process: "Process diagrams",
  map: "Maps",
} as const;

export const T2_TITLE = {
  opinion: "Opinion essays",
  discussion: "Discussion essays",
  advantages: "Advantages and disadvantages",
  problem: "Problem and solution",
  "two-part": "Two-part questions",
} as const;

export const VOLUME_TITLE: Record<BookVolume, string> = {
  complete: "Writing & Speaking",
  writing: "Writing",
  speaking: "Speaking",
};

/** Every unit in book order (for indexes). */
export function allUnits(parts: Part[]): Unit[] {
  return parts.flatMap((p) => p.chapters.flatMap((c) => ("groups" in c ? c.groups.flatMap((g) => g.units) : [])));
}

export function unitTitle(u: Unit) {
  return u.kind === "w" ? u.p.title : u.kind === "p1" ? u.t.title : u.c.title;
}

export function bookCounts() {
  return {
    task1: TASK1.length,
    task2: TASK2.length,
    part1: PART1.length,
    part2: PART2.length,
    models: (TASK1.length + TASK2.length) * 2 + PART1.reduce((a, t) => a + t.questions.length * 2, 0) + PART2.reduce((a, c) => a + 2 + c.part3.length * 2, 0),
  };
}

export type OutlineItem = { title: string; anchor: string; children?: OutlineItem[] };

/** PDF bookmarks: parts > chapters > topics > units (added after printing by the build script). */
export function bookOutline(parts: Part[]): OutlineItem[] {
  return [
    { title: "Contents", anchor: "contents" },
    { title: "Introduction", anchor: "intro", children: [{ title: "How to use this book", anchor: "intro-use" }, { title: "The test at a glance and how it is scored", anchor: "intro-test" }] },
    ...parts.map((p) => ({
      title: `Part ${p.letter} · ${p.title}`,
      anchor: p.anchor,
      children: p.chapters.map((c) => ({
        title: `${c.no}. ${c.title}`,
        anchor: c.anchor,
        children:
          "groups" in c
            ? c.groups.map((g) => ({ title: g.label, anchor: g.units[0].anchor, children: g.units.map((u) => ({ title: `${u.code} ${unitTitle(u)}`, anchor: u.anchor })) }))
            : undefined,
      })),
    })),
    {
      title: "Appendices",
      anchor: "appx",
      children: [
        { title: "A. Language bank", anchor: "appx-a" },
        { title: "B. Topic vocabulary", anchor: "appx-b" },
        { title: "C. Self-check lists and progress tracker", anchor: "appx-c" },
        { title: "D. Question index by topic", anchor: "appx-d" },
      ],
    },
  ];
}
