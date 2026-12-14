/** A week-by-week IELTS study plan worked out from the student's current band, target band, time left and hours per week. Rule-based, no AI. */
export type Skill = "listening" | "reading" | "writing" | "speaking";
export type PlanInput = { now: number; target: number; weeks: number; hours: number; weak: Skill | "none" };
export type PlanTask = { label: string; minutes: number; href: string; skill: Skill | "language" | "test" };
export type PlanWeek = { n: number; phase: "Foundation" | "Skills" | "Exam practice" | "Final week"; focus: string; tasks: PlanTask[] };
export type Plan = { input: PlanInput; verdict: "on track" | "ambitious" | "very ambitious"; note: string; weeks: PlanWeek[]; createdAt: string };

export const PLAN_KEY = "aenglish.plan.v1";
export const SKILL_LABEL: Record<Skill, string> = { listening: "Listening", reading: "Reading", writing: "Writing", speaking: "Speaking" };

type Pool = Record<Skill | "language", PlanTask[]>;

const FOUNDATION: Pool = {
  language: [
    { label: "Do one unit of the A* English course at your level", minutes: 60, href: "/course", skill: "language" },
    { label: "Read one news lesson and do its exercises", minutes: 40, href: "/library", skill: "language" },
    { label: "Review the words that are due today", minutes: 15, href: "/student/words", skill: "language" },
    { label: "Play the word game for new vocabulary", minutes: 15, href: "/word-game", skill: "language" },
  ],
  listening: [{ label: "Listen to the Band 9 Speaking answers with the text hidden, then read along", minutes: 30, href: "/speaking", skill: "listening" }],
  reading: [{ label: "Do the IELTS Reading practice at the end of a news lesson", minutes: 30, href: "/library", skill: "reading" }],
  writing: [{ label: "Study one Writing question: read the plan and both Band 9 answers", minutes: 40, href: "/writing", skill: "writing" }],
  speaking: [{ label: "Practise one Part 1 topic out loud and get marked", minutes: 25, href: "/speaking?part=1", skill: "speaking" }],
};

const SKILLS: Pool = {
  language: [
    { label: "Review the words that are due today", minutes: 15, href: "/student/words", skill: "language" },
    { label: "Read one news lesson and do its IELTS Reading and Writing practice", minutes: 45, href: "/library", skill: "language" },
  ],
  listening: [
    { label: "Do one part of a Listening test, then read the transcript", minutes: 25, href: "/tests#listening", skill: "listening" },
    { label: "Do a full Listening test", minutes: 40, href: "/tests#listening", skill: "listening" },
  ],
  reading: [
    { label: "Do one Reading passage in 20 minutes", minutes: 25, href: "/tests#reading", skill: "reading" },
    { label: "Do a full Reading test in 60 minutes", minutes: 65, href: "/tests#reading", skill: "reading" },
  ],
  writing: [
    { label: "Write one Task 1 answer in 20 minutes and get marked", minutes: 35, href: "/writing?task=1", skill: "writing" },
    { label: "Write one Task 2 essay in 40 minutes and get marked", minutes: 55, href: "/writing?task=2", skill: "writing" },
    { label: "Rewrite last week's essay using the examiner's corrections", minutes: 30, href: "/writing/progress", skill: "writing" },
  ],
  speaking: [
    { label: "Practise one Part 2 card with the 1-minute preparation", minutes: 25, href: "/speaking?part=2", skill: "speaking" },
    { label: "Practise two Part 1 topics out loud", minutes: 25, href: "/speaking?part=1", skill: "speaking" },
  ],
};

const EXAM: Pool = {
  language: [{ label: "Review the words that are due today", minutes: 15, href: "/student/words", skill: "language" }],
  listening: [{ label: "Do a full Listening test and note the question types you missed", minutes: 45, href: "/tests#listening", skill: "listening" }],
  reading: [{ label: "Do a full Reading test in 60 minutes, no pauses", minutes: 65, href: "/tests#reading", skill: "reading" }],
  writing: [
    { label: "Write Task 1 and Task 2 back to back in 60 minutes", minutes: 70, href: "/writing", skill: "writing" },
    { label: "Read the feedback on your last two essays and list your top 3 mistakes", minutes: 20, href: "/writing/progress", skill: "writing" },
  ],
  speaking: [{ label: "Do a full Speaking mock test", minutes: 20, href: "/speaking/mock", skill: "speaking" }],
};

const ORDER: (Skill | "language")[] = ["language", "listening", "reading", "writing", "speaking"];

function pick(pool: Pool, week: number, budget: number, weak: Skill | "none"): PlanTask[] {
  const out: PlanTask[] = [];
  const times = new Map<PlanTask, number>();
  const order = weak === "none" ? ORDER : ([weak, ...ORDER.filter((s) => s !== weak)] as (Skill | "language")[]);
  let used = 0;
  // Go round the skills, starting with the weakest one (which gets a second turn each round),
  // until the week's study time is filled. A task that comes up again is done twice that week.
  for (let i = 0; used < budget && i < 60; i++) {
    const round = Math.floor(i / (order.length + 1));
    const k = i % (order.length + 1);
    const s = k === order.length ? (weak === "none" ? "language" : weak) : order[k];
    const list = pool[s];
    const t = list[(week + round + (k === order.length ? 1 : 0)) % list.length];
    if (used + t.minutes > budget * 1.1 && out.length >= 3) continue;
    if (!times.has(t)) out.push(t);
    times.set(t, (times.get(t) ?? 0) + 1);
    used += t.minutes;
  }
  return out.map((t) => (times.get(t)! > 1 ? { ...t, label: `${t.label} (${times.get(t)} times this week)`, minutes: t.minutes * times.get(t)! } : t));
}

const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

export function makePlan(input: PlanInput): Plan {
  const weeks = clamp(Math.round(input.weeks), 1, 52);
  const hours = clamp(input.hours, 2, 30);
  const gap = Math.max(0, input.target - input.now);
  // A rough guide often used by teachers: about 10 weeks of steady study (10 hours a week) for each half band.
  const needed = gap * 2 * 10 * (10 / hours);
  const verdict: Plan["verdict"] = gap === 0 || weeks >= needed ? "on track" : weeks >= needed * 0.6 ? "ambitious" : "very ambitious";
  const note =
    gap === 0
      ? "You are aiming for the band you already have, so the plan keeps you in exam shape with regular full tests."
      : verdict === "on track"
        ? `A jump of ${gap} band${gap === 1 ? "" : "s"} in ${weeks} weeks at ${hours} hours a week is realistic if you keep to the plan.`
        : verdict === "ambitious"
          ? `A jump of ${gap} band${gap === 1 ? "" : "s"} in ${weeks} weeks is possible but tight. More hours each week, or a later exam date, would make it safer.`
          : `A jump of ${gap} band${gap === 1 ? "" : "s"} in ${weeks} weeks at ${hours} hours a week is very hard. Think about a later exam date or more study time, and use this plan to get as close as you can.`;

  const budget = hours * 60;
  const foundation = gap >= 1.5 ? Math.round(weeks * 0.3) : 0;
  const exam = gap === 0 ? weeks : Math.max(1, Math.round(weeks * (gap >= 1.5 ? 0.25 : 0.45)));
  const out: PlanWeek[] = [];
  for (let n = 1; n <= weeks; n++) {
    const last = n === weeks && weeks > 1;
    const phase: PlanWeek["phase"] = last ? "Final week" : n <= foundation ? "Foundation" : n > weeks - exam ? "Exam practice" : "Skills";
    let tasks: PlanTask[];
    let focus: string;
    if (phase === "Final week") {
      focus = "Light practice, sleep well and keep calm. No new material.";
      tasks = [
        { label: "Do one full Listening test", minutes: 40, href: "/tests#listening", skill: "listening" },
        { label: "Read your writing feedback once more and your list of top mistakes", minutes: 20, href: "/writing/progress", skill: "writing" },
        { label: "Do one Speaking mock test to warm up", minutes: 20, href: "/speaking/mock", skill: "speaking" },
        { label: "Review the words that are due today", minutes: 15, href: "/student/words", skill: "language" },
      ];
    } else if (phase === "Foundation") {
      focus = "Grammar and vocabulary first: they lift every skill at once.";
      tasks = pick(FOUNDATION, n, budget, input.weak);
    } else if (phase === "Skills") {
      focus = input.weak === "none" ? "Build each skill with timed practice and feedback." : `Build each skill, with extra time on ${SKILL_LABEL[input.weak]}.`;
      tasks = pick(SKILLS, n, budget, input.weak);
    } else {
      focus = "Full tests under exam timing, then learn from your mistakes.";
      tasks = pick(EXAM, n, Math.max(budget - 165, 60), input.weak);
      // Half way through exam practice, and in the week before the final week, sit a full mock test.
      if (n === weeks - 1 || n === weeks - Math.ceil(exam / 2)) tasks = [{ label: "Sit a full mock test (all four skills)", minutes: 165, href: "/tests#mock", skill: "test" }, ...tasks];
      else tasks = pick(EXAM, n, budget, input.weak);
    }
    out.push({ n, phase, focus, tasks });
  }
  return { input: { ...input, weeks, hours }, verdict, note, weeks: out, createdAt: new Date().toISOString() };
}
