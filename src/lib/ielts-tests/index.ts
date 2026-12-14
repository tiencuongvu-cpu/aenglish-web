/** The Reading and Listening test bank. Add a new test here once its file is written. */
import type { ListeningTest, ReadingTest, Skill, Test } from "./types";
import { L01 } from "./listening/l01";
import { L02 } from "./listening/l02";
import { R01 } from "./reading/r01";
import { R02 } from "./reading/r02";
import { R03 } from "./reading/r03";

export const READING_TESTS: ReadingTest[] = [R01, R02, R03];
export const LISTENING_TESTS: ListeningTest[] = [L01, L02];

export function testsFor(skill: Skill): Test[] {
  return skill === "reading" ? READING_TESTS : LISTENING_TESTS;
}

export function getTest(skill: Skill, id: string): Test | undefined {
  return testsFor(skill).find((t) => t.id === id);
}
