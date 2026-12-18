/** The Reading and Listening test bank. Add a new test here once its file is written. */
import type { ListeningTest, ReadingTest, Skill, Test } from "./types";
import { L01 } from "./listening/l01";
import { L02 } from "./listening/l02";
import { L03 } from "./listening/l03";
import { L04 } from "./listening/l04";
import { L05 } from "./listening/l05";
import { L06 } from "./listening/l06";
import { L07 } from "./listening/l07";
import { L08 } from "./listening/l08";
import { L09 } from "./listening/l09";
import { L10 } from "./listening/l10";
import { L11 } from "./listening/l11";
import { L12 } from "./listening/l12";
import { L13 } from "./listening/l13";
import { L14 } from "./listening/l14";
import { L15 } from "./listening/l15";
import { L16 } from "./listening/l16";
import { L17 } from "./listening/l17";
import { L18 } from "./listening/l18";
import { L19 } from "./listening/l19";
import { L20 } from "./listening/l20";
import { L21 } from "./listening/l21";
import { L22 } from "./listening/l22";
import { L23 } from "./listening/l23";
import { L24 } from "./listening/l24";
import { L25 } from "./listening/l25";
import { L26 } from "./listening/l26";
import { L27 } from "./listening/l27";
import { L28 } from "./listening/l28";
import { L29 } from "./listening/l29";
import { L30 } from "./listening/l30";
import { L31 } from "./listening/l31";
import { L32 } from "./listening/l32";
import { L33 } from "./listening/l33";
import { L34 } from "./listening/l34";
import { L35 } from "./listening/l35";
import { L36 } from "./listening/l36";
import { R01 } from "./reading/r01";
import { R02 } from "./reading/r02";
import { R03 } from "./reading/r03";
import { R04 } from "./reading/r04";
import { R05 } from "./reading/r05";
import { R06 } from "./reading/r06";
import { R07 } from "./reading/r07";
import { R08 } from "./reading/r08";
import { R09 } from "./reading/r09";
import { R10 } from "./reading/r10";
import { R11 } from "./reading/r11";
import { R12 } from "./reading/r12";
import { R13 } from "./reading/r13";
import { R14 } from "./reading/r14";
import { R15 } from "./reading/r15";
import { R16 } from "./reading/r16";
import { R17 } from "./reading/r17";
import { R18 } from "./reading/r18";
import { R19 } from "./reading/r19";
import { R20 } from "./reading/r20";
import { R21 } from "./reading/r21";
import { R22 } from "./reading/r22";
import { R23 } from "./reading/r23";
import { R24 } from "./reading/r24";
import { R25 } from "./reading/r25";
import { R26 } from "./reading/r26";
import { R27 } from "./reading/r27";
import { R28 } from "./reading/r28";
import { R29 } from "./reading/r29";
import { R30 } from "./reading/r30";
import { R31 } from "./reading/r31";
import { R32 } from "./reading/r32";
import { R33 } from "./reading/r33";
import { R34 } from "./reading/r34";
import { R35 } from "./reading/r35";
import { R36 } from "./reading/r36";
import { R37 } from "./reading/r37";

export const READING_TESTS: ReadingTest[] = [R01, R02, R03, R04, R05, R06, R07, R08, R09, R10, R11, R12, R13, R14, R15, R16, R17, R18, R19, R20, R21, R22, R23, R24, R25, R26, R27, R28, R29, R30, R31, R32, R33, R34, R35, R36, R37];
export const LISTENING_TESTS: ListeningTest[] = [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13, L14, L15, L16, L17, L18, L19, L20, L21, L22, L23, L24, L25, L26, L27, L28, L29, L30, L31, L32, L33, L34, L35, L36];

export function testsFor(skill: Skill): Test[] {
  return skill === "reading" ? READING_TESTS : LISTENING_TESTS;
}

export function getTest(skill: Skill, id: string): Test | undefined {
  return testsFor(skill).find((t) => t.id === id);
}
