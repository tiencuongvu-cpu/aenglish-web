/**
 * Demo study progress (migration 008): streaks, lesson results and level checks for the sample
 * students, so the student dashboard, the class "Study this week" table and Admin > Student progress
 * have something to show. Days are relative to today (Vietnam time).
 */
import { NEWS_2026 } from "@/lib/content/news-2026";
import { LEVEL_TEST } from "@/lib/content/site";
import { parseLesson, sameAnswer } from "@/lib/lesson";
import { countWords, writingPartsOf } from "@/lib/lesson-writing";
import {
  exercisePoints,
  exercisesOfBody,
  type Exercise,
} from "@/lib/progress/study";
import { FX_PROFILES } from "./fixtures";
import { courseBySlug } from "@/lib/course/catalogue";
import { buildHomeworkPlan } from "@/lib/course/homework-plan";

type Row = Record<string, unknown>;
const DAY = 86400000;
const vnDay = (offset: number) =>
  new Date(Date.now() + 7 * 3600_000 + offset * DAY).toISOString().slice(0, 10);
const at = (offset: number, hour = 12) =>
  new Date(
    Date.parse(vnDay(offset) + "T00:00:00Z") - 7 * 3600_000 + hour * 3600_000,
  ).toISOString();
const students = () =>
  FX_PROFILES.filter((p) => p.role === "student" && p.status === "active");

// For each sample student: days ago they studied (0 = today), and how many lessons they worked on.
const PLAN: [number[], number][] = [
  [[0, 1, 2, 3, 4, 5, 6, 7, 9, 10, 12], 7], // Mỹ… : long streak
  [[0, 1, 2, 5, 6, 9], 4],
  [[1, 2, 3, 4, 8, 11, 13], 5],
  [[0, 3, 7, 14], 2],
  [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15], 9],
  [[9, 10, 16], 1], // quiet for over a week
  [[0, 2, 4, 6], 3],
  [[1, 3], 1],
  [[], 0], // never studied
  [[0, 1, 4, 5, 8], 4],
  [[2, 3, 4], 2],
  [[12, 20], 1], // quiet
];
const LEVELS = [
  "B1",
  "B2",
  "B1",
  "A2",
  "C1",
  null,
  "B1",
  "B2",
  null,
  "B2",
  "A2",
  "B1",
];

function lessonsFor(n: number, count: number) {
  const pool = NEWS_2026.slice(0, 30);
  return Array.from(
    { length: count },
    (_, k) => pool[(n * 7 + k * 3) % pool.length],
  ).filter((l, i, a) => a.indexOf(l) === i);
}

export function demoStudyLog(): Row[] {
  const out: Row[] = [];
  students().forEach((s, i) => {
    const [days, nLessons] = PLAN[i % PLAN.length];
    const lessons = lessonsFor(i, nLessons);
    days.forEach((d, k) => {
      const kind =
        k % 4 === 1
          ? "writing"
          : k % 4 === 3
            ? "speaking"
            : k % 5 === 2
              ? "pig"
              : "lesson";
      const ref =
        kind === "lesson"
          ? (lessons[k % Math.max(1, lessons.length)]?.slug ?? "")
          : kind === "pig"
            ? ""
            : `demo-${kind}-${i}-${k}`;
      out.push({ student_id: s.id, day: vnDay(-d), kind, ref, at: at(-d) });
      // Some days have a lesson as well as something else.
      if (kind !== "lesson" && k % 2 === 0 && lessons.length)
        out.push({
          student_id: s.id,
          day: vnDay(-d),
          kind: "lesson",
          ref: lessons[(k + 1) % lessons.length].slug,
          at: at(-d, 18),
        });
    });
  });
  return out;
}

export function demoLessonResults(): Row[] {
  const out: Row[] = [];
  students().forEach((s, i) => {
    const [days, nLessons] = PLAN[i % PLAN.length];
    lessonsFor(i, nLessons).forEach((l, k) => {
      const exercises = exercisesOfBody(l.body);
      if (!exercises.length) return;
      const ability = 0.55 + ((i * 13 + k * 7) % 40) / 100;
      const doneParts =
        k % 3 === 2
          ? Math.max(1, Math.floor(exercises.length / 2))
          : exercises.length;
      const parts: Record<string, unknown> = {};
      exercises.slice(0, doneParts).forEach((ex, j) => {
        const t = exercisePoints(ex);
        const b = Math.min(t, Math.round(t * (ability + ((j * 5) % 9) / 100)));
        const n = 1 + (j % 2);
        // Tried twice: the last try was one point lower than the best (so "Best try" shows in My work).
        const s = n > 1 ? Math.max(0, b - 1) : b;
        const part: Record<string, unknown> = {
          s,
          b,
          t,
          n,
          at: at(-(days[k] ?? 3)),
        };
        // Answers are kept from 14 Dec 2026; every fourth lesson stays "score only", like older rows.
        if (k % 4 !== 3) {
          part.a = demoAnswers(ex, s);
          part.ba = demoAnswers(ex, b);
        }
        parts[j] = part;
      });
      const score = Object.values(parts).reduce(
        (t: number, p) => t + (p as { b: number }).b,
        0,
      );
      out.push({
        student_id: s.id,
        slug: l.slug,
        title: l.title,
        level: l.level,
        parts,
        score,
        total: exercises.reduce((t, e) => t + exercisePoints(e), 0),
        done_parts: doneParts,
        all_parts: exercises.length,
        first_at: at(-(days[k] ?? 3) - 1),
        updated_at: at(-(days[k] ?? 3)),
      });
    });
  });
  // The first student finished the Academic IELTS Band 5–7 course (certificate earned) and is half way through Core B1.
  const first = students()[0];
  if (first) {
    const course = (
      code: string,
      title: string,
      level: string,
      score: number,
      total: number,
      day: number,
      who = first.id as string,
    ) =>
      out.push({
        student_id: who,
        slug: `course-${code.toLowerCase()}`,
        title,
        level,
        parts: {},
        score,
        total,
        done_parts: 1,
        all_parts: 1,
        first_at: at(day - 1),
        updated_at: at(day),
      });
    for (let u = 1; u <= 12; u++)
      course(
        `I5-${String(u).padStart(2, "0")}`,
        `Academic IELTS Band 5–7, Unit ${u}`,
        "B2",
        8,
        10,
        -40 + u * 2,
      );
    course(
      "I5-T",
      "Academic IELTS Band 5–7: end-of-course test",
      "B2",
      29,
      40,
      -14,
    );
    for (let u = 1; u <= 5; u++)
      course(
        `B1-${String(u).padStart(2, "0")}`,
        `Core English B1, Unit ${u}`,
        "B1",
        7,
        10,
        -12 + u * 2,
      );
    // The class's own course, Core English B2: everyone is at a different unit.
    [3, 2, 3, 4, 2, 1].forEach((units, i) => {
      const s = students()[i];
      for (let u = 1; s && u <= units; u++) course(`B2-${String(u).padStart(2, "0")}`, `Core English B2, Unit ${u}`, "B2", 6 + ((i + u * 2) % 4), 10, -22 + u * 5, s.id as string);
    });
  }
  return out;
}

/** Answers that score exactly `right` points: the right option / word first, then wrong ones. */
function demoAnswers(ex: Exercise, right: number): (number | string | null)[] {
  if (ex.kind === "quiz")
    return ex.items.map((q, i) => {
      const good = q.options.findIndex((o) => o.correct);
      return i < right
        ? good
        : q.options.length > 1
          ? (good + 1) % q.options.length
          : null;
    });
  const gaps = ex.items
    .flat()
    .filter((p): p is { answers: string[] } => "answers" in p);
  const WRONG = ["most", "the people", "two", "plastic", ""];
  return gaps.map((g, i) => {
    if (i < right) return g.answers[0];
    const w = WRONG[i % WRONG.length];
    return g.answers.some((x) => sameAnswer(w, x)) ? "" : w;
  });
}

export function demoLevelChecks(): Row[] {
  const out: Row[] = students()
    .map((s, i) =>
      LEVELS[i]
        ? {
            id: `dl000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`,
            student_id: s.id,
            level: LEVELS[i],
            score: 6 + i,
            total: 18,
            answers: levelAnswers(6 + i),
            taken_at: at(-18 - i),
          }
        : null,
    )
    .filter((x) => x !== null) as Row[];
  // One of the students waiting for approval took the level check while waiting.
  const waiting = FX_PROFILES.find(
    (p) => p.role === "student" && p.status === "pending",
  );
  if (waiting)
    out.push({
      id: "dl000000-0000-4000-8000-000000000099",
      student_id: waiting.id,
      level: "B1",
      score: 10,
      total: 18,
      answers: levelAnswers(10),
      taken_at: at(0, 9),
    });
  return out;
}

/**
 * Lesson views for the last 40 days (migration 010 post_views), so Admin > Lesson views has a chart.
 * Newer lessons get more views; a few lessons are left with none on purpose.
 */
export function demoPostViews(): Row[] {
  const out: Row[] = [];
  const lessons = [...NEWS_2026]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 24);
  lessons.forEach((l, i) => {
    if (i % 7 === 5) return; // never opened
    for (let d = 0; d < 40; d++) {
      if (vnDay(-d) < l.date) continue;
      const base =
        Math.max(0, 14 - i) +
        ((d * 7 + i * 3) % 6) -
        (d > 20 ? 4 : 0) +
        (new Date(Date.parse(vnDay(-d))).getUTCDay() === 1 ? 5 : 0);
      if (base <= 0) continue;
      out.push({
        slug: l.slug,
        day: vnDay(-d),
        views: base,
        members: Math.floor(base * (0.25 + ((i + d) % 4) / 10)),
      });
    }
  });
  return out;
}

/** Level check answers as /api/progress keeps them: the first `right` questions answered correctly. */
function levelAnswers(right: number) {
  return LEVEL_TEST.map((q, i) => ({
    q: q.q,
    o: [...q.o],
    a: q.a,
    pick: i < right ? q.a : (q.a + 1) % q.o.length,
  }));
}

const SAMPLE_WRITING = [
  "I think one animal in my country that needs more protection is the Asian elephant. There are not many elephants left in Vietnam because people cut down the forests where they live. Also, some people still hunt them. The government should make bigger national parks and give money to farmers who live near the forest, so they do not need to hurt the elephants. Schools can also teach children why elephants are important.",
  "The table shows four different numbers. Overall, the biggest figure is in the first row and the smallest is in the last one. The first two rows are quite similar, while the third row is much higher than the others. In conclusion, there are clear differences between the groups, and the highest figure is almost twice the lowest.",
  "Some people think this is a good idea, while others disagree. In my opinion, it has more advantages than disadvantages. Firstly, it helps young people to learn new skills, for example using computers. Secondly, it saves time and money for families. However, there are also some problems. People may spend too much time online and feel tired. To sum up, I believe the benefits are bigger, but we should use it carefully.",
];

/** Writing done inside lessons (migration 010 lesson_writings) by the first few sample students. */
export function demoLessonWritings(): Row[] {
  const out: Row[] = [];
  students()
    .slice(0, 5)
    .forEach((s, i) => {
      const [days, nLessons] = PLAN[i % PLAN.length];
      lessonsFor(i, nLessons)
        .slice(0, 2)
        .forEach((l, k) => {
          writingPartsOf(parseLesson(l.body))
            .slice(0, i % 2 ? 1 : 3)
            .forEach((w, j) => {
              const body =
                SAMPLE_WRITING[w.ielts === 1 ? 1 : w.ielts === 2 ? 2 : 0];
              out.push({
                id: `dw000000-0000-4000-8000-${String(i * 100 + k * 10 + j + 1).padStart(12, "0")}`,
                student_id: s.id,
                slug: l.slug,
                title: l.title,
                part: w.part,
                prompt: w.prompt,
                body,
                word_count: countWords(body),
                created_at: at(-(days[k] ?? 3), 19),
                updated_at: at(-(days[k] ?? 3), 20),
              });
            });
        });
    });
  return out;
}

/** Pig Talk answers (migration 010 pig_answers) for the first sample students. */
export function demoPigAnswers(): Row[] {
  const talk: [
    string,
    string,
    boolean,
    number,
    string,
    { original: string; better: string; why: string } | null,
  ][] = [
    [
      "What do you think about the story?",
      "I think it is very interesting because the bees help the forest.",
      true,
      1.2,
      "Great idea! Bees really do help plants grow.",
      null,
    ],
    [
      "Would you like to visit this place? Why?",
      "Yes, I want to go there because I like nature and I want see the animals.",
      true,
      0.8,
      "Nature lovers unite!",
      {
        original: "I want see the animals",
        better: "I want to see the animals",
        why: "after 'want' we use 'to' + verb",
      },
    ],
    [
      "What is one thing your city could do better?",
      "More bus and less motorbike.",
      false,
      0.3,
      "Short and clear! Can you say a bit more?",
      {
        original: "More bus and less motorbike.",
        better: "We need more buses and fewer motorbikes.",
        why: "use plurals and 'fewer' for things you can count",
      },
    ],
    [
      "What did you learn from the story?",
      "I learned that small changes can make a big difference.",
      true,
      0,
      "Same answer as last time? Nice try!",
      null,
    ],
  ];
  const out: Row[] = [];
  students()
    .slice(0, 3)
    .forEach((s, i) => {
      const lesson = lessonsFor(i, 2)[0] ?? NEWS_2026[0];
      talk.forEach(
        ([question, answer, spoken, delta, reaction, correction], k) => {
          out.push({
            id: `dp100000-0000-4000-8000-${String(i * 10 + k + 1).padStart(12, "0")}`,
            student_id: s.id,
            slug: lesson.slug,
            question,
            answer,
            spoken,
            delta,
            reply: {
              reaction,
              next_question: "",
              question_type: "personal",
              new_word: null,
              mood: "happy",
              correction: correction ? { needed: true, ...correction } : null,
            },
            created_at: at(-k, 17 + k),
          });
        },
      );
    });
  return out;
}

/**
 * Word bank (migration 010 word_bank) for the first sample students: words saved from the vocabulary
 * cards of lessons they studied, at different review steps, some due today, so My words and the
 * dashboard's "Today" card have something to show.
 */
export function demoWordBank(): Row[] {
  const out: Row[] = [];
  students()
    .slice(0, 4)
    .forEach((s, i) => {
      const [days, nLessons] = PLAN[i % PLAN.length];
      const seen = new Set<string>();
      lessonsFor(i, nLessons)
        .slice(0, 3)
        .forEach((l, k) => {
          parseLesson(l.body)
            .flatMap((b) => (b.type === "vocab" ? b.items : []))
            .slice(0, i === 3 ? 2 : 6)
            .forEach((v, j) => {
              const key = v.word.trim().toLowerCase();
              if (seen.has(key)) return;
              seen.add(key);
              const n = k * 6 + j;
              // Steps 0..6: a few words mastered (step 5+), some due today or overdue, the rest later.
              const box = (n * 3 + i) % 7;
              const dueIn = n % 3 === 0 ? -(n % 2) : 1 + ((n * 5) % 9);
              const added = (days[k] ?? 5) + 1;
              out.push({
                student_id: s.id,
                word: v.word,
                meaning: v.meaning,
                example: v.example ?? "",
                slug: l.slug,
                box,
                due: vnDay(dueIn),
                reps: box + (n % 2),
                lapses: n % 4 === 1 ? 1 : 0,
                added_at: at(-added, 20),
                reviewed_at: box ? at(-Math.max(0, added - 2), 21) : null,
              });
            });
        });
    });
  return out;
}

/** Course homework for the IELTS class (Academic IELTS Band 5–7, started 8 days ago), as the class page's "Course homework" sets it. */
export function demoPlanTasks(classId: string, studentId: string) {
  const c = courseBySlug("ielts-band-5-7")!;
  const start = new Date(Date.now() - 8 * 86_400_000 + 7 * 3600_000).toISOString().slice(0, 10);
  const plan = buildHomeworkPlan(c, start).slice(0, 4);
  const tasks = plan.map((p, i) => ({
    id: `dh000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`,
    class_id: classId,
    title: p.title,
    instructions: p.instructions,
    skill: "reading",
    max_score: 10,
    due_at: p.dueIso,
    ielts_kind: "lesson",
    ielts_item: p.item,
    created_at: new Date(Date.now() - 8 * 86_400_000).toISOString(),
  }));
  const subs = [
    { id: "dh100000-0000-4000-8000-000000000001", assignment_id: tasks[0].id, student_id: studentId, text_answer: "Lesson: Unit 1\nBest score so far: 34/40 (85%)\nExercises checked: 9 of 9 (all done)", attempt_path: "/course/i5/i5-01", score: 8.5, feedback: null, file_path: null, audio_path: null, submitted_at: new Date(Date.now() - 2 * 86_400_000).toISOString(), graded_at: null },
    { id: "dh100000-0000-4000-8000-000000000002", assignment_id: tasks[1].id, student_id: studentId, text_answer: "Lesson: Unit 2\nBest score so far: 12/40 (30%)\nExercises checked: 3 of 9", attempt_path: "/course/i5/i5-02", score: 3, feedback: null, file_path: null, audio_path: null, submitted_at: new Date(Date.now() - 3600_000).toISOString(), graded_at: null },
  ];
  return { tasks, subs };
}

/** Reading and Listening tests, so the live charts have bands and question types to show. */
export function demoTestAttempts(): Row[] {
  const rows: [student: number, skill: "reading" | "listening", test: number, daysAgo: number, score: number, band: number][] = [
    [0, "listening", 1, 24, 21, 5.5], [0, "listening", 2, 16, 24, 6], [0, "listening", 3, 6, 28, 6.5],
    [0, "reading", 1, 20, 20, 5.5], [0, "reading", 2, 11, 25, 6], [0, "reading", 3, 3, 24, 6],
    [1, "reading", 1, 9, 28, 6.5], [2, "listening", 1, 8, 31, 7],
  ];
  return rows.map(([who, skill, test, ago, score, band], i) => {
    const kinds = skill === "reading" ? ["tfng", "headings", "gap"] : ["gap", "mcq", "map"];
    const totals = [14, 12, 14];
    let left = score;
    const by_type = Object.fromEntries(kinds.map((k, j) => {
      const right = j === 2 ? Math.min(totals[j], left) : Math.min(totals[j], Math.round((score * totals[j]) / 40) + (j === 0 ? 2 : -1));
      left -= right;
      return [k, { right, total: totals[j] }];
    }));
    return { id: `d7000000-0000-4000-8000-0000000000${String(i + 1).padStart(2, "0")}`, user_id: students()[who].id, skill, test_id: `${skill}-${String(test).padStart(2, "0")}`, answers: {}, score, total: 40, band, by_type, seconds: 3300, created_at: at(-ago, 20) };
  });
}
