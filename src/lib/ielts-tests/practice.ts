/**
 * Practice by question type: every passage (Reading) or part (Listening) of the test bank, with the
 * question types it holds, so a student can practise one type or one part at a time. Server only.
 */
import { READING_TESTS } from "./index";
import { numbersOf, questionTypesOf, sectionsOf } from "./marking";
import { readyListening } from "./ready";
import type { Test } from "./types";

export type PracticeSet = { skill: "reading" | "listening"; testId: string; testTitle: string; part: number; title: string; types: string[]; questions: number };

function setsOf(t: Test): PracticeSet[] {
  const blocks = t.skill === "reading" ? t.passages : t.parts;
  return blocks.map((b, i) => {
    const secs = sectionsOf(t).filter((s) => s.where === i + 1).map((s) => s.section);
    // The real IELTS type of every question (completion splits into short answer, diagram, flow chart, table).
    const types = [...new Set(secs.flatMap((s) => questionTypesOf(s.group).map((q) => q.type)))];
    const title = "title" in b && typeof b.title === "string" ? b.title : (t.topics[i] ?? `Part ${i + 1}`);
    return { skill: t.skill, testId: t.id, testTitle: t.title, part: i + 1, title, types, questions: secs.reduce((a, s) => a + numbersOf(s.group).length, 0) };
  });
}

export const readingSets = () => READING_TESTS.flatMap(setsOf);
export const listeningSets = () => readyListening().flatMap(setsOf);

/** Sets that contain this question type. */
export const setsWithType = (sets: PracticeSet[], type: string) => sets.filter((s) => s.types.includes(type));

export const practiceHref = (s: Pick<PracticeSet, "skill" | "testId" | "part">) => `/ielts/practice/${s.skill}/${s.testId}/${s.part}`;

/** While the bank has no set of a type, a Learn lesson's practice link goes to the closest type that has one. */
const FALLBACK: Record<string, string> = { diagram: "short", short: "gap", flow: "gap", table: "gap" };

/** The practice page anchor for a question type, e.g. "/ielts/practice#reading-short". */
export function practiceAnchor(skill: "reading" | "listening", type: string): string {
  const sets = skill === "reading" ? readingSets() : listeningSets();
  for (let t: string | undefined = type; t; t = FALLBACK[t]) if (setsWithType(sets, t).length) return `/ielts/practice#${skill}-${t}`;
  return `/ielts/practice#${skill}`;
}
