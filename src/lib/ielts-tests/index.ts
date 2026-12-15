/** The Reading and Listening test bank. Add a new test here once its file is written. */
import type { ListeningTest, ReadingTest, Skill, Test } from "./types";
import { L01 } from "./listening/l01";
import { L02 } from "./listening/l02";
import { L03 } from "./listening/l03";
import { L04 } from "./listening/l04";
import { L05 } from "./listening/l05";
import { R01 } from "./reading/r01";
import { R02 } from "./reading/r02";
import { R03 } from "./reading/r03";
import { R04 } from "./reading/r04";
import { R05 } from "./reading/r05";

export const READING_TESTS: ReadingTest[] = [R01, R02, R03, R04, R05];
export const LISTENING_TESTS: ListeningTest[] = [L01, L02, L03, L04, L05];

export function testsFor(skill: Skill): Test[] {
  return skill === "reading" ? READING_TESTS : LISTENING_TESTS;
}

export function getTest(skill: Skill, id: string): Test | undefined {
  return testsFor(skill).find((t) => t.id === id);
}
