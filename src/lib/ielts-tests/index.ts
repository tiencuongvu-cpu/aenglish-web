/** The Reading and Listening test bank. Add a new test here once its file is written. */
import type { ListeningTest, ReadingTest, Skill, Test } from "./types";
import { L01 } from "./listening/l01";
import { R01 } from "./reading/r01";

export const READING_TESTS: ReadingTest[] = [R01];
export const LISTENING_TESTS: ListeningTest[] = [L01];

export function testsFor(skill: Skill): Test[] {
  return skill === "reading" ? READING_TESTS : LISTENING_TESTS;
}

export function getTest(skill: Skill, id: string): Test | undefined {
  return testsFor(skill).find((t) => t.id === id);
}
