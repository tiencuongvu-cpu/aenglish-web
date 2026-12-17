/**
 * A level check result (General English A1–C2 or Academic IELTS), as shown on the result page and saved in
 * level_checks (migration 022). Plain data, safe for the browser.
 */

export type PlacementKind = "general" | "ielts";

/** A CEFR level as a result. "Pre-A1" = not yet secure at A1. */
export type Cefr = "Pre-A1" | "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type SkillResult = {
  /** "Grammar", "Vocabulary", "Reading", "Listening", "Grammar and vocabulary" */
  label: string;
  score: number;
  total: number;
  /** General English: the level this skill is secure at. */
  level?: Cefr;
  /** IELTS: the estimated band for this skill. */
  band?: number;
  /** One plain sentence on what the score means. */
  note: string;
};

export type ClassPick = { id: string; name: string };

export type Placement = {
  kind: PlacementKind;
  takenAt: string;
  /** General: the level the learner is secure at. IELTS: the CEFR level of their grammar and vocabulary. */
  level: Cefr;
  /** IELTS only: the estimated overall band (Listening, Reading, grammar and vocabulary). */
  band?: number;
  skills: Record<string, SkillResult>;
  /** The course to start, by catalogue slug ("b1", "ielts-band-5-7"); null when no course fits yet. */
  course: string | null;
  /** The course code ("B1", "I5"); null with course. */
  courseCode: string | null;
  /** Open classes that teach that course. */
  classes: ClassPick[];
  /** One sentence: the result and the course. */
  summary: string;
  /** What the learner does well and what to work on, one line each. */
  assessment: string[];
  /** Next steps, one line each. */
  next: string[];
  /** Words and skills the check does not measure, said plainly. */
  limits: string;
};

export const CEFR_ORDER: Cefr[] = ["Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"];
export const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type Lv = (typeof LEVELS)[number];

export const CEFR_NAME: Record<Cefr, string> = {
  "Pre-A1": "Starter",
  A1: "Beginner",
  A2: "Elementary",
  B1: "Intermediate",
  B2: "Upper-intermediate",
  C1: "Advanced",
  C2: "Proficiency",
};

/** The browser keeps a result taken before logging in, and saves it to the account after login. */
export const PLACEMENT_KEY = "aenglish-placement";

export const resultHref = (id: string) => `/level-test/result/${id}`;
