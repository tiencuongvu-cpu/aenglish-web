/** Levels and kinds for the AI lesson generator (no zod here, so the admin page stays light). */
export const GEN_LEVELS = ["A1", "A2", "A2–B1", "B1", "B1–B2", "B2", "B2–C1", "C1", "C2"] as const;
export type GenLevel = (typeof GEN_LEVELS)[number];
export type LessonType = "news" | "topic";
