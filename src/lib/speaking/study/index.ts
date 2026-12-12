/**
 * "Language to remember" for the original Speaking sets.
 * Keys: "<part 1 topic id>" for the four Part 1 answers, "<card id>#1" / "#2" for the long turns, "<card id>#p3" for Part 3.
 */
import type { Study } from "../../study";
import { STUDY_P1_A } from "./p1-a";
import { STUDY_P1_B } from "./p1-b";
import { STUDY_P1_C } from "./p1-c";
import { STUDY_P2_A } from "./p2-a";
import { STUDY_P2_A2 } from "./p2-a2";
import { STUDY_P2_B } from "./p2-b";
import { STUDY_P2_B2 } from "./p2-b2";
import { STUDY_P2_C } from "./p2-c";
import { STUDY_P2_C2 } from "./p2-c2";
import { STUDY_P2_D } from "./p2-d";
import { STUDY_P2_D2 } from "./p2-d2";

export const SPEAKING_STUDY: Record<string, Study> = { ...STUDY_P1_A, ...STUDY_P1_B, ...STUDY_P1_C, ...STUDY_P2_A, ...STUDY_P2_A2, ...STUDY_P2_B, ...STUDY_P2_B2, ...STUDY_P2_C, ...STUDY_P2_C2, ...STUDY_P2_D, ...STUDY_P2_D2 };
