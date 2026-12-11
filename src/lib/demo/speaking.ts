import { questionsFor } from "@/lib/speaking";
import { speakBand, wordCount, type SpeakFeedback, type SpokenAnswer } from "@/lib/speaking/types";

/** Demo IELTS Speaking results, teacher notes, a progress summary and one IELTS class task (demo mode only). */
const S = (n: number) => `d1000000-0000-4000-8000-0000000000${String(n).padStart(2, "0")}`;
const T = (n: number) => `d0000000-0000-4000-8000-00000000000${n}`;
const SA = (n: number) => `d3000000-0000-4000-8000-0000000000${String(n).padStart(2, "0")}`;
const ago = (days: number) => new Date(Date.now() - days * 86400000).toISOString();
const C1 = "dc000000-0000-4000-8000-000000000001";
export const DEMO_IELTS_TASK = "da000000-0000-4000-8000-000000000009";

function answers(mode: "part1" | "part23", setId: string, said: [string, number, number, number][]): SpokenAnswer[] {
  const qs = questionsFor(mode, setId)!;
  return qs.map((q, i) => {
    const [transcript, seconds, pauses, conf] = said[i] ?? ["", 0, 0, 0];
    return { part: q.part, q: q.q, transcript, seconds, words: wordCount(transcript), long_pauses: pauses, conf, typed: false };
  });
}

const FOOD: [string, number, number, number][] = [
  ["I like Vietnamese food very much especially pho and bun cha because it is delicious and not so expensive and my mother cook it very well so I eat it nearly every weekend", 14, 0, 0.88],
  ["not really I don't cook often because I am busy with my study but sometimes I cook simple food like fried egg or instant noodle when I am hungry at night", 13, 1, 0.86],
  ["I prefer eating at home because it is more healthy and cheaper than eating out and I can talk with my family but eating out is also fun when I go with my friends at the weekend", 15, 0, 0.9],
  ["yes when I was a child I didn't like bitter melon because it is very bitter but now I like it because my grandmother told me it is good for health and now I think the taste is quite interesting", 17, 1, 0.84],
];

const FOOD_FEEDBACK: SpeakFeedback = {
  summary:
    "You answer every question directly and keep talking without long pauses, which is a good base for Band 6. To move up, develop each answer with a specific example or a contrast, use more precise food vocabulary, and check verb forms like 'my mother cooks'.",
  criteria: {
    fc: {
      band: 6,
      strengths: ["You answer straight away and keep going: 'I prefer eating at home because it is more healthy and cheaper…'.", "Your speed (about 65 words in 15 seconds) sounds natural."],
      weaknesses: ["Most answers are one long sentence joined with 'and… and… and', so the ideas are listed rather than developed."],
      next_step: "Use answer + reason + example: 'I'd say eating at home, mainly because it's healthier. For example, my mum cooks with very little oil.'",
    },
    lr: {
      band: 6,
      strengths: ["You use topic words correctly: 'bitter melon', 'instant noodles', 'eating out'."],
      weaknesses: ["General words repeat: 'delicious', 'good for health', 'like' (used 7 times)."],
      next_step: "Learn 5 precise food collocations: 'a quick bite', 'home-cooked meals', 'an acquired taste', 'rich in vitamins', 'grab something on the way'.",
    },
    gra: {
      band: 6,
      strengths: ["You use a past/present contrast correctly: 'when I was a child I didn't like… but now I like it'."],
      weaknesses: ["Small errors repeat: 'my mother cook', 'more healthy' (healthier), 'instant noodle' (noodles)."],
      next_step: "Add one complex sentence to each answer, for example: 'What I love most about pho is the broth, which my mum simmers for hours.'",
    },
    pr: {
      band: 6,
      strengths: ["The browser understood you clearly most of the time (about 87% confidence), so you are generally easy to follow."],
      weaknesses: ["A few words seem to have been misheard, which often happens when final sounds (-s, -ed) are dropped. This band is an estimate."],
      next_step: "Practise final sounds: 'cooks /ks/', 'noodles /lz/', 'liked /kt/'. Say each slowly, then in a sentence.",
    },
  },
  answers: [
    { index: 1, comment: "Clear answer with two reasons. Add one detail about the food itself to show vocabulary.", better: "I'm a big fan of simple Vietnamese food, especially pho and bun cha. What I love about bun cha is the mix of smoky grilled pork and fresh herbs. My mum makes it every Sunday, so it always reminds me of home." },
    { index: 2, comment: "Good honest answer. 'Instant noodles' needs -s, and you could add what you'd like to cook.", better: "Not as often as I'd like, to be honest. During the week I'm so busy with university that I usually grab something quick, like instant noodles or a fried egg. But I'd really like to learn to cook a few proper dishes from my mum." },
    { index: 3, comment: "You compare both sides, which is good. Develop one side with an example instead of listing.", better: "I'd say eating at home, mainly because it's healthier and cheaper. My mum cooks with very little oil and lots of vegetables, which you rarely get in restaurants. That said, eating out with friends at the weekend is a nice change." },
    { index: 4, comment: "A great then-and-now answer. Make the change more vivid with 'acquired taste'.", better: "Yes, bitter melon. As a child I couldn't stand it, it was far too bitter. But my grandmother kept telling me it was good for me, and somewhere along the way it became an acquired taste. Now I actually order it when I eat out." },
  ],
  corrections: [
    { original: "my mother cook it very well", better: "my mother cooks it very well", why: "He/she/my mother + verb-s in the present simple.", criterion: "gra" },
    { original: "it is more healthy", better: "it's healthier", why: "Two-syllable adjectives ending in -y: healthier, easier.", criterion: "gra" },
    { original: "instant noodle", better: "instant noodles", why: "We usually talk about noodles in the plural.", criterion: "gra" },
    { original: "it is delicious and not so expensive", better: "it's tasty and good value", why: "More precise and natural than 'delicious… not so expensive'.", criterion: "lr" },
  ],
  pronunciation_tips: ["Say the -s in 'cooks' and 'noodles' clearly; dropping it can sound like a grammar mistake.", "Check the stress of long words you use often: deLIcious, VEgetables, comfortable (COMF-ta-ble).", "Use contractions (it's, I'd) to sound more natural and fluent."],
  action_plan: ["Answer each Part 1 question with 3 sentences: answer, reason, example.", "Learn and use 5 food collocations from the Band 9 answers this week.", "Record yourself saying 10 verbs with -s and -ed endings, then listen back."],
};

export function demoSpeakingAttempts(): Record<string, unknown>[] {
  const rows: { n: number; user: number; mode: "part1" | "part23"; set: string; said: [string, number, number, number][]; bands: [number, number, number, number]; fb: SpeakFeedback | null; engine: "ai" | "estimate"; days: number; task?: boolean }[] = [
    { n: 1, user: 1, mode: "part1", set: "p1-food", said: FOOD, bands: [6, 6, 6, 6], fb: FOOD_FEEDBACK, engine: "ai", days: 1, task: true },
    { n: 2, user: 1, mode: "part1", set: "p1-hometown", said: [["I come from Hai Phong it is a city near the sea in the north of Vietnam", 9, 1, 0.82], ["yes I like it because the people is friendly and the food is very good", 8, 1, 0.8], ["I think it change a lot there are more buildings and the traffic is busy", 9, 2, 0.78], ["maybe I want to live in Hanoi because there are more job", 6, 1, 0.8]], bands: [5, 5, 5, 6], fb: null, engine: "estimate", days: 9 },
    { n: 3, user: 3, mode: "part1", set: "p1-food", said: FOOD.map(([t, s, p, c]) => [`well ${t}`, s + 2, Math.max(0, p - 1), c + 0.05]), bands: [7, 7, 7, 7], fb: null, engine: "estimate", days: 2 },
    { n: 4, user: 4, mode: "part1", set: "p1-music", said: [["I listen to music almost every day mostly when I'm commuting or studying because it helps me concentrate", 9, 0, 0.92], ["I'm really into indie pop at the moment especially Vietnamese bands that mix traditional instruments with modern sounds", 10, 0, 0.9], ["yes I played the guitar for a few years when I was at secondary school but I've let it slip since I started university", 11, 0, 0.91], ["I'd say it's become much more personal because of streaming everyone listens to their own playlist on their phone", 10, 0, 0.9]], bands: [7, 7, 7, 7], fb: null, engine: "estimate", days: 3 },
  ];
  return rows.map((r) => {
    const ans = answers(r.mode, r.set, r.said);
    const [fc, lr, gra, pr] = r.bands;
    return {
      id: SA(r.n),
      user_id: S(r.user),
      mode: r.mode,
      set_id: r.set,
      answers: ans,
      word_count: ans.reduce((t, a) => t + a.words, 0),
      seconds: ans.reduce((t, a) => t + a.seconds, 0),
      fc, lr, gra, pr,
      overall: speakBand({ fc, lr, gra, pr }),
      feedback: r.fb ?? {
        summary: "This is a quick automatic estimate, not a full assessment. Listen to the Band 9 answers for these questions and compare them with yours.",
        criteria: Object.fromEntries((["fc", "lr", "gra", "pr"] as const).map((c, i) => [c, { band: r.bands[i], strengths: [], weaknesses: [], next_step: "Use answer + reason + example in every answer." }])),
        answers: [],
        corrections: [],
        pronunciation_tips: [],
        action_plan: ["Answer each Part 1 question with 2–4 sentences: answer, reason, example."],
      },
      engine: r.engine,
      model: "demo",
      assignment_id: r.task ? DEMO_IELTS_TASK : null,
      created_at: ago(r.days),
    };
  });
}

export function demoIeltsTask() {
  return { id: DEMO_IELTS_TASK, class_id: C1, title: "IELTS Speaking: Food and cooking", instructions: "Listen to the Band 9 answers first, then answer all four questions without looking at the text.", skill: "speaking", max_score: 9, due_at: ago(-3), created_at: ago(2), ielts_kind: "speaking", ielts_item: "p1-food" };
}

export function demoIeltsSubmission() {
  return { id: "db000000-0000-4000-8000-000000000999", assignment_id: DEMO_IELTS_TASK, student_id: S(1), text_answer: FOOD.map(([t], i) => `${i + 1}. ${t}`).join("\n\n"), file_path: null, audio_path: null, attempt_path: `/speaking/attempts/${SA(1)}`, score: 6, feedback: null, graded_at: null, submitted_at: ago(1) };
}

export function demoNotes() {
  return [
    { id: "dd000000-0000-4000-8000-000000000001", student_id: S(1), author_id: T(1), author_name: "An Vũ", kind: "praise", body: "Great job on the Food and cooking task, Minh Anh! You answered every question without long pauses. I'm proud of you.", created_at: ago(0.5) },
    { id: "dd000000-0000-4000-8000-000000000002", student_id: S(1), author_id: T(1), author_name: "An Vũ", kind: "advice", body: "Next step for Speaking: after each answer, add ONE example. For Writing, keep one main idea per body paragraph and develop it.", created_at: ago(0.5) },
    { id: "dd000000-0000-4000-8000-000000000003", student_id: S(1), author_id: T(1), author_name: "An Vũ", kind: "reminder", body: "Don't forget the Speaking Part 3 task about AI is due on Thursday.", created_at: ago(2) },
  ];
}

export function demoSummaries() {
  return [
    {
      student_id: S(1),
      engine: "ai",
      based_on: 4,
      updated_at: ago(0.4),
      summary: {
        headline: "You are working at about Band 6 in both Writing and Speaking, with clear positions and confident answers; developing each idea more deeply is your fastest way to 6.5–7.",
        strengths: ["Your ideas are always relevant and your position is clear (Writing TR 6, Speaking FC 6).", "You keep talking without long pauses and answer questions directly.", "Your Speaking result went up from 5.0 to 6.0 in a week."],
        weaknesses: ["Ideas are listed rather than developed: each paragraph or answer needs an explanation and an example.", "Small grammar slips repeat: verb -s ('my mother cook'), comparatives ('more healthy').", "Vocabulary is accurate but general ('good', 'delicious', 'important')."],
        next_steps: ["Speaking: answer every Part 1 question in 3 sentences: answer, reason, example.", "Writing: plan ONE idea per body paragraph and develop it with explain → example → result.", "Learn 5 topic collocations a week from the Band 9 answers and use them in your next practice."],
        writing: { n: 3, latest: 6, avg: 5.8, trend: null },
        speaking: { n: 2, latest: 6, avg: 5.5, trend: null },
      },
    },
  ];
}
