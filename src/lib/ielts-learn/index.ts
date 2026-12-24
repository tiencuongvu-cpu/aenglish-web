import { LISTENING_LESSONS } from "./listening";
import { READING_LESSONS } from "./reading";
import { SPEAKING_LESSONS } from "./speaking";
import type { LearnSkill, Lesson } from "./types";
import { WRITING_LESSONS } from "./writing";

export const LEARN: Record<LearnSkill, Lesson[]> = { listening: LISTENING_LESSONS, reading: READING_LESSONS, writing: WRITING_LESSONS, speaking: SPEAKING_LESSONS };
export const LEARN_SKILLS: LearnSkill[] = ["listening", "reading", "writing", "speaking"];
export const SKILL_NAME: Record<LearnSkill, string> = { listening: "Listening", reading: "Reading", writing: "Writing", speaking: "Speaking" };

/** Other names that point to a lesson (question types that share one method). */
const ALIAS: Record<string, string> = {
  "reading/multi": "mcq",
  "reading/short": "diagram-short",
  "reading/diagram": "diagram-short",
  "reading/table": "gap",
  "reading/flow": "gap",
  "listening/multi": "mcq",
  "listening/map": "maps",
  "listening/diagram": "maps",
  "listening/table": "gap",
  "listening/flow": "gap",
};

/** The lesson that teaches a question type from the test reports and practice page (e.g. "short" in Reading → "diagram-short"). */
export const lessonSlugFor = (skill: LearnSkill, type: string) => ALIAS[`${skill}/${type}`] ?? type;

export const isSkill = (s: string): s is LearnSkill => (LEARN_SKILLS as string[]).includes(s);

export function getLesson(skill: string, slug: string): Lesson | undefined {
  if (!isSkill(skill)) return undefined;
  const real = ALIAS[`${skill}/${slug}`] ?? slug;
  return LEARN[skill].find((l) => l.slug === real);
}
