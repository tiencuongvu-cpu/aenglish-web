/** What the marking API sends back, shared by the server route and the test pages. */
import type { MarkedQuestion } from "./types";

export type TranscriptLine = { who: string; text: string; accent?: "UK" | "US" };

export type TestResult = {
  skill: "reading" | "listening";
  testId: string;
  score: number;
  total: number;
  band: number;
  questions: MarkedQuestion[];
  byType: Record<string, { right: number; total: number }>;
  /** Listening only: the script of each part, shown after marking. */
  transcript?: TranscriptLine[][];
  attemptId?: string | null;
  saved: boolean;
  /** True when this attempt was handed in to a class task (?task=). */
  handedIn?: boolean;
};

/** A finished test as listed in history (from the database or this device). */
export type AttemptRow = {
  id: string;
  skill: "reading" | "listening";
  test_id: string;
  score: number;
  total: number;
  band: number;
  by_type: Record<string, { right: number; total: number }> | null;
  seconds: number | null;
  created_at: string;
  answers?: Record<number, string>;
  local?: boolean;
};

export const LOCAL_KEY = "aenglish.tests.v1";
