/**
 * Zod schemas for IELTS questions the admin adds (Writing Task 1/2, Speaking Part 1, Part 2 & 3).
 * They match the built-in bank types in src/lib/writing/types.ts and src/lib/speaking/types.ts,
 * so a saved item renders exactly like a built-in one. Used to check the AI's answers and the
 * admin's edits before anything is saved.
 */
import { z } from "zod";
import { SPEAK_TOPICS } from "@/lib/speaking/types";
import { TASK1_TYPES, TASK2_TYPES, WRITING_TOPICS } from "@/lib/writing/types";

const s = (min = 1, max = 4000) => z.string().trim().min(min).max(max);
const tuple3 = z.tuple([s(1, 200), s(1, 600), s(1, 400)]);
const tuple2 = z.tuple([s(1, 120), s(1, 300)]);

export const StudySchema = z.object({
  grammar: z.array(tuple3).min(2).max(6),
  vocab: z.array(tuple2).min(4).max(10),
  phrases: z.array(s(1, 160)).min(3).max(10),
  idioms: z.array(tuple2).max(4).optional(),
  sentences: z.array(s(1, 400)).max(3).optional(),
});

// ---------------------------------------------------------------- Task 1 visuals
const num = z.coerce.number().finite();
const Series = z.object({ name: s(1, 80), values: z.array(num).min(1).max(24) });

const Line = z
  .object({ kind: z.literal("line"), title: s(1, 200), unit: s(0, 60), x: z.array(s(1, 30)).min(2).max(16), series: z.array(Series).min(1).max(6), yMax: num.optional(), yLabel: s(0, 60).optional() })
  .refine((v) => v.series.every((x) => x.values.length === v.x.length), "Every line needs one value for each point on the x axis.");
const Bar = z
  .object({ kind: z.literal("bar"), title: s(1, 200), unit: s(0, 60), categories: z.array(s(1, 40)).min(2).max(12), series: z.array(Series).min(1).max(5), horizontal: z.boolean().optional(), yMax: num.optional(), yLabel: s(0, 60).optional() })
  .refine((v) => v.series.every((x) => x.values.length === v.categories.length), "Every bar series needs one value for each category.");
const Pie = z.object({
  kind: z.literal("pie"),
  title: s(1, 200),
  pies: z.array(z.object({ label: s(1, 60), slices: z.array(z.object({ name: s(1, 60), value: num })).min(2).max(9) })).min(1).max(4),
});
const Table = z.object({ kind: z.literal("table"), title: s(1, 200), columns: z.array(s(1, 40)).min(2).max(8), rows: z.array(z.array(z.union([z.string(), z.number()])).min(2).max(8)).min(2).max(12), note: s(0, 200).optional() });
const Process = z.object({ kind: z.literal("process"), title: s(1, 200), steps: z.array(z.object({ label: s(1, 60), note: s(0, 120).optional() })).min(3).max(12), cycle: z.boolean().optional(), natural: z.boolean().optional() });
const MapF = z.object({
  type: z.enum(["building", "area", "trees", "water", "road", "path", "field", "car", "sport"]),
  x: num.pipe(z.number().min(0).max(100)),
  y: num.pipe(z.number().min(0).max(70)),
  w: num.pipe(z.number().min(1).max(100)),
  h: num.pipe(z.number().min(1).max(70)),
  label: s(0, 40).optional(),
});
const MapV = z.object({ kind: z.literal("map"), title: s(1, 200), maps: z.array(z.object({ label: s(1, 40), features: z.array(MapF).min(3).max(20) })).min(1).max(2) });

export const VisualSchema = z.union([Line, Bar, Pie, Table, Process, MapV]);

// ---------------------------------------------------------------- Writing
export const PlanSchema = z.object({
  thinking: z.array(s(1, 600)).min(2).max(5),
  thesis: s(10, 600),
  paragraphs: z.array(z.object({ role: s(1, 40), idea: s(1, 400), develop: z.array(s(1, 400)).max(5) })).min(3).max(6),
  language: z.array(s(1, 80)).min(4).max(12),
});

export const WSampleSchema = z.object({
  approach: s(1, 120),
  text: s(400, 6000),
  notes: z.object({ ta: s(20, 900), cc: s(20, 900), lr: s(20, 900), gra: s(20, 900) }),
  study: StudySchema,
});

const WBase = {
  id: z.string().regex(/^t[12]-x-[a-z0-9-]{3,60}$/),
  topic: z.enum(WRITING_TOPICS.map((t) => t.id) as [string, ...string[]]),
  title: s(3, 120),
  prompt: s(20, 1500),
  plan: PlanSchema,
  samples: z.tuple([WSampleSchema, WSampleSchema]),
};
export const Task1Schema = z.object({ ...WBase, task: z.literal(1), type: z.enum(TASK1_TYPES), visuals: z.array(VisualSchema).min(1).max(3) });
export const Task2Schema = z.object({ ...WBase, task: z.literal(2), type: z.enum(TASK2_TYPES) });
export const WritingItemSchema = z.union([Task1Schema, Task2Schema]);

// ---------------------------------------------------------------- Speaking
export const SpeakQuestionSchema = z.object({
  q: s(5, 300),
  tip: s(3, 300),
  ideas: z.array(s(1, 80)).min(2).max(5),
  sample: s(60, 1500),
  sample2: s(60, 1500),
  why: s(30, 900),
});
const topic = z.enum(SPEAK_TOPICS);

export const Part1Schema = z.object({
  id: z.string().regex(/^p1-x-[a-z0-9-]{3,60}$/),
  part: z.literal(1),
  topic,
  title: s(2, 80),
  questions: z.array(SpeakQuestionSchema).min(3).max(6),
  language: z.array(s(1, 80)).min(4).max(12),
  study: StudySchema,
});

export const LongTurnSchema = z.object({
  approach: s(1, 120),
  notes: z.array(s(1, 80)).min(3).max(7),
  text: s(600, 4000),
  why: z.object({ fc: s(20, 700), lr: s(20, 700), gra: s(20, 700), pr: s(10, 700) }),
  study: StudySchema,
});

export const Part2Schema = z.object({
  id: z.string().regex(/^p2-x-[a-z0-9-]{3,60}$/),
  part: z.literal(2),
  topic,
  title: s(2, 80),
  cue: s(10, 200),
  points: z.array(s(2, 120)).min(3).max(4),
  explain: s(10, 200),
  thinking: z.array(s(1, 400)).min(2).max(5),
  samples: z.tuple([LongTurnSchema, LongTurnSchema]),
  language: z.array(s(1, 80)).min(4).max(12),
  part3: z.array(SpeakQuestionSchema).min(3).max(6),
  part3Study: StudySchema,
});
export const SpeakingItemSchema = z.union([Part1Schema, Part2Schema]);

export type ItemKind = "t1" | "t2" | "p1" | "p2";
export const KIND_LABEL: Record<ItemKind, string> = {
  t1: "Writing Task 1",
  t2: "Writing Task 2",
  p1: "Speaking Part 1",
  p2: "Speaking Parts 2 & 3",
};
export const schemaFor = (k: ItemKind) => ({ t1: Task1Schema, t2: Task2Schema, p1: Part1Schema, p2: Part2Schema })[k];
export const kindOfId = (id: string) => (/^(t1|t2|p1|p2)-x-/.exec(id)?.[1] ?? null) as ItemKind | null;
