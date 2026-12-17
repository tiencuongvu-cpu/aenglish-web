import { countWords, taskBand, type Feedback } from "@/lib/writing/types";

/** Demo IELTS Writing attempts so the feedback and progress pages have something to show (demo mode only). */
const S = (n: number) => `d1000000-0000-4000-8000-0000000000${String(n).padStart(2, "0")}`;
const A = (n: number) => `d2000000-0000-4000-8000-0000000000${String(n).padStart(2, "0")}`;
const ago = (days: number) => new Date(Date.now() - days * 86400000).toISOString();

const ESSAY_T2 = `Nowadays, many companies are thinking about let their employees work only four days a week but still receive the same salary. In my opinion, I agree with this idea because it has many benefits for workers and also for companies.

Firstly, working four days help employees have more time to rest. When people are rested, they can work more effective. For example, my uncle works in an office in Hanoi and he always feel tired on Friday, so he make many mistakes. If he had one more day off, he would be more focus. Moreover, workers can spend time with their family and do exercise, which is good for their health.

Secondly, companies can also get benefit. Because employees are happier, they will not leave the company and the company do not need to find new staff. In addition, the company can save money for electricity and water when the office close one day. Furthermore, a shorter week can attract young people who want a good work-life balance.

However, some people think that it is not suitable for all jobs. For instance, doctors and nurses must work every day because patients need them. But I think these jobs can use a schedule so that each person still work four days. For example, a hospital can divide the nurses into two groups which work on different days.

In conclusion, I strongly believe that four-day working week is a good idea and all companies should apply it in the future because it is good for both employees and employers.`;

const FEEDBACK_T2: Feedback = {
  summary:
    "A clear, relevant answer with a consistent position, but the ideas are listed rather than developed, and frequent grammar slips (verb forms and subject-verb agreement) hold the score at Band 6. Develop ONE idea per paragraph more deeply and check every verb.",
  criteria: {
    ta: {
      band: 6,
      strengths: [
        "Your position (agree) is clear in the introduction and the conclusion.",
        "You noticed the problem of jobs like nursing, which shows you thought about 'all employees'.",
      ],
      weaknesses: [
        "Body 1 and Body 2 each contain three or four ideas, so none is fully explained. 'save money for electricity' is a weak point that needs no space.",
        "The nursing paragraph raises an important problem but answers it in one short sentence, and it does not fit your 'strongly agree' conclusion.",
      ],
      next_step:
        "Choose your best idea for each body paragraph and develop it with explain → example → result. For Body 1: why does rest improve work? What exactly changes on Friday? What is the result for the company?",
    },
    cc: {
      band: 6,
      strengths: ["Paragraphs are logical, and each one has a clear topic.", "Your example (your uncle) is linked to the idea."],
      weaknesses: [
        "Linking words are mechanical: 'Firstly', 'Moreover', 'Secondly', 'In addition', 'Furthermore' start almost every sentence.",
        "'In my opinion, I agree' repeats the same meaning twice.",
      ],
      next_step:
        "Link ideas with reference instead of linkers: 'This extra day…', 'Such a schedule…'. Use at most one linker at the start of each paragraph.",
    },
    lr: {
      band: 6,
      strengths: ["Good topic phrases: 'work-life balance', 'attract young people', 'same salary'."],
      weaknesses: [
        "Word form errors: 'work more effective' (effectively), 'more focus' (focused), 'get benefit' (benefit).",
        "Repetition of 'company' and 'good'.",
      ],
      next_step: "Learn the word families you use most: effect / effective / effectively; focus (v) / focused (adj); benefit (v/n).",
    },
    gra: {
      band: 6,
      strengths: ["You use a second conditional correctly: 'If he had one more day off, he would…'.", "Some complex sentences with 'which' and 'because'."],
      weaknesses: [
        "Subject-verb agreement: 'he always feel', 'he make', 'the company do not', 'each person still work'.",
        "Verb pattern: 'thinking about let' should be 'thinking about letting'.",
        "Missing article: 'four-day working week' → 'a four-day working week'.",
      ],
      next_step: "After writing, check every verb with he/she/it/the company: it needs -s or does/doesn't. This alone removes most of your errors.",
    },
  },
  paragraphs: [
    { paragraph: 1, main_idea: "Introduction: the proposal and your position (agree).", comment: "Clear. Remove 'In my opinion' (it repeats 'I agree') and paraphrase the question more: 'a four-day week with no reduction in pay'." },
    { paragraph: 2, main_idea: "Rest improves work, plus family time and health.", comment: "Good start with your uncle's example, but then a new idea (family and exercise) arrives. Keep only rest → productivity and explain it fully." },
    { paragraph: 3, main_idea: "Benefits for companies: staff stay, savings, attract young people.", comment: "Three separate ideas in five sentences. Choose staff retention and explain why it saves money (the cost of hiring and training)." },
    { paragraph: 4, main_idea: "Counter-argument: hospitals and nurses.", comment: "A smart point, but answered too quickly. Explain how a schedule would work, or change your position to 'mostly agree'." },
    { paragraph: 5, main_idea: "Conclusion.", comment: "Consistent with the introduction, but 'all companies should apply it' conflicts with the problem you admitted in paragraph 4." },
  ],
  corrections: [
    { original: "thinking about let their employees work", better: "considering letting their employees work", why: "After a preposition (about), use the -ing form.", criterion: "gra" },
    { original: "working four days help employees", better: "working four days helps employees", why: "A gerund subject is singular, so the verb needs -s.", criterion: "gra" },
    { original: "they can work more effective", better: "they can work more effectively", why: "'work' is a verb, so it needs an adverb.", criterion: "lr" },
    { original: "he always feel tired on Friday, so he make many mistakes", better: "he always feels exhausted by Friday, so he makes careless mistakes", why: "Subject-verb agreement (he feels, he makes); 'careless mistakes' is a natural collocation.", criterion: "gra" },
    { original: "he would be more focus", better: "he would be more focused", why: "After 'be', use the adjective 'focused'.", criterion: "lr" },
    { original: "the company do not need to find new staff", better: "the company does not need to recruit new staff", why: "'company' is singular; 'recruit' is the precise verb.", criterion: "gra" },
    { original: "Firstly, … Moreover, … Secondly, … In addition, … Furthermore, …", better: "The main benefit… This extra day… Employers would also gain…", why: "Too many linkers at the start of sentences sounds mechanical; reference words connect ideas more naturally.", criterion: "cc" },
  ],
  band9_rewrite: {
    original:
      "Firstly, working four days help employees have more time to rest. When people are rested, they can work more effective. For example, my uncle works in an office in Hanoi and he always feel tired on Friday, so he make many mistakes. If he had one more day off, he would be more focus.",
    rewrite:
      "The main benefit of a shorter week is that rested employees work more efficiently. Office work depends on concentration rather than hours spent at a desk, and tired people work slowly and make careless mistakes. My uncle, an accountant in Hanoi, admits that by Friday afternoon he often has to correct his own errors from the morning. With a three-day weekend, he would return on Monday fully focused, so the company would lose very little output despite the missing day.",
    what_changed:
      "One idea only (rest → efficiency), a topic sentence that states it, an explanation of WHY, the example used as evidence, and a result that links back to the question (the company loses little output). All verbs now agree with their subjects.",
  },
  action_plan: [
    "Before writing, choose ONE main idea per body paragraph and write it as a topic sentence.",
    "Develop each idea with explain → example → result (4–6 sentences).",
    "Replace sentence-initial linkers with reference words (This, Such, These) in at least half your sentences.",
    "Spend the last 3 minutes checking every verb after he/she/it/singular nouns.",
  ],
};

const ESSAY_T1 = `The line graph shows the percentage of households which had internet access in four countries from 2000 to 2020.

Overall, the percentage increased in all four countries, and Sweden had the highest level in the whole period, while India was always the lowest.

In 2000, almost half of homes in Sweden (48%) had internet. This number rose quickly to 84% in 2008 and reached 97% in 2020. Italy started at 18% and it increased steadily to 88% at the end of the period. Between 2012 and 2016 it rose from 63% to 79%, which was the fastest growth for this country in the whole period.

Mexico and India had very low figures at the beginning, only 5% and 1%. Mexico grew slowly until 2008 but then it rose faster and reached 62% in 2020. India had the most slow growth until 2012, with only 9%, but after that it increased sharply to 38%.

In conclusion, internet access became more popular in every country.`;

function light(
  summary: string,
  bands: [number, number, number, number],
  next: [string, string, string, string],
): Feedback {
  const keys = ["ta", "cc", "lr", "gra"] as const;
  const criteria = Object.fromEntries(
    keys.map((k, i) => [k, { band: bands[i], strengths: [], weaknesses: [], next_step: next[i] }]),
  ) as unknown as Feedback["criteria"];
  return {
    summary,
    criteria,
    paragraphs: [],
    corrections: [],
    band9_rewrite: { original: "", rewrite: "", what_changed: "" },
    action_plan: next,
  };
}

type Row = { n: number; user: number; task: 1 | 2; prompt: string; essay: string; bands: [number, number, number, number]; days: number; minutes: number | null; feedback: Feedback };

const ROWS: Row[] = [
  {
    n: 1, user: 1, task: 2, prompt: "t2-opinion-05", essay: ESSAY_T2, bands: [6, 6, 6, 6], days: 1, minutes: 38, feedback: FEEDBACK_T2,
  },
  {
    n: 2, user: 1, task: 1, prompt: "t1-line-01", essay: ESSAY_T1, bands: [6, 6, 6, 6.5], days: 4, minutes: 21,
    feedback: light(
      "Accurate figures and a clear overview, but there are no comparisons between countries, and 'In conclusion' is not needed in Task 1.",
      [6, 6, 6, 6.5],
      [
        "Add comparisons between countries, e.g. by 2020 Italy had almost caught up with Sweden (88% vs 97%), while India remained far behind.",
        "Replace the final 'In conclusion' with nothing: the overview already summarises.",
        "Fix 'the most slow growth' (the slowest growth) and vary verbs: 'climbed', 'more than quadrupled'.",
        "Add a 'while' or 'whereas' comparison sentence.",
      ],
    ),
  },
  {
    n: 3, user: 1, task: 2, prompt: "t2-opinion-01", essay: ESSAY_T2.replace("four days a week", "with computers"), bands: [5, 6, 5, 5], days: 9, minutes: 40,
    feedback: light(
      "The answer drifts away from handwriting and typing in places, so Task Response is limited.",
      [5, 6, 5, 5],
      ["Answer the exact question: handwriting vs typing.", "Use one idea per paragraph.", "Learn topic words: 'fine motor skills', 'touch-typing'.", "Check verb forms."],
    ),
  },
  {
    n: 4, user: 2, task: 2, prompt: "t2-discussion-04", essay: ESSAY_T2, bands: [7, 7, 6, 6], days: 2, minutes: 40,
    feedback: light("Both views discussed with a clear opinion; a few grammar slips.", [7, 7, 6, 6], ["Extend the example in Body 2.", "Vary linking.", "Use more precise collocations.", "Check articles."]),
  },
  {
    n: 5, user: 3, task: 1, prompt: "t1-bar-01", essay: ESSAY_T1, bands: [5, 6, 6, 6], days: 3, minutes: 20,
    feedback: light("No clear overview, so Task Achievement is limited to Band 5.", [5, 6, 6, 6], ["Write an overview with the two main trends.", "Group the data.", "Vary language of change.", "Use comparatives."]),
  },
];

export function demoWritingAttempts(): Record<string, unknown>[] {
  return ROWS.map((r, i) => {
    const [ta, cc, lr, gra] = r.bands;
    return {
      id: A(r.n),
      user_id: S(r.user),
      task: r.task,
      prompt_id: r.prompt,
      essay: r.essay,
      word_count: countWords(r.essay),
      minutes: r.minutes,
      ta, cc, lr, gra,
      overall: taskBand({ ta, cc, lr, gra }),
      // The first demo essay shows how a split decision looks: the examiners were a band apart, so a teacher should check.
      feedback: i === 0 ? { ...r.feedback, check: { marks: [{ model: "examiner 1", bands: {}, overall: (taskBand({ ta, cc, lr, gra }) ?? 6) + 0.5 }, { model: "examiner 2", bands: {}, overall: (taskBand({ ta, cc, lr, gra }) ?? 6) - 0.5 }], agreed: false, review: true } } : r.feedback,
      engine: "ai",
      model: "demo",
      created_at: ago(r.days),
    };
  });
}
