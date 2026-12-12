import type { QuestionExtra } from "../types";
import { EXTRA_P1_A } from "./p1-a";
import { EXTRA_P1_B } from "./p1-b";
import { EXTRA_P1_C } from "./p1-c";
import { EXTRA_P1_D } from "./p1-d";

/**
 * Plans, second Band 9 answers and examiner notes for questions in the older bank files.
 * Key = Part 1 topic id, or "<card id>#p3" for a card's Part 3 questions; one entry per question, in order.
 */
export const SPEAKING_EXTRA: Record<string, QuestionExtra[]> = { ...EXTRA_P1_A, ...EXTRA_P1_B, ...EXTRA_P1_C, ...EXTRA_P1_D };
