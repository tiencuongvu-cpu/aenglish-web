/**
 * Everything Pig Talk says out loud, in one place (no server code, so the game page can use it too).
 * Every sentence here is recorded in the site's one natural voice (Emma, British, like the Aenglish TV
 * intro) by `npm run voice`, so the pig never falls back to the robotic browser voice.
 * The built-in coach builds its replies only from these lines; the AI coach's replies are shown on
 * screen, and the pig says a recorded line for its mood instead (see pigSpeech).
 */
import type { QuizItem } from "../lesson";
import type { PigReply, QuestionType } from "./engine";

export const OPEN_LINES = [
  "Oink oink! I've been rooting around the news trough and found a juicy one.",
  "Snort! Wake up, it's story time. Fresh from the news trough:",
  "Good news, human: I found a story tastier than truffles.",
];
export const NO_STORY = "No story today, so let's just chat about life.";
export const SKIP_LINE = "I'll sulk in the straw for a second… fine, here's an easier one.";
export const PERSONAL = [
  "Has anything like this happened where you live? Tell me about it.",
  "How would this news change your own daily life?",
  "Would you like to be part of this story? Why or why not?",
  "Who in your family would find this story interesting, and why?",
  "Describe a time you learned something new from the news.",
];
export const OPINION = [
  "Do you think this is good news for most people? Give two reasons.",
  "What problems could this idea cause in the future?",
  "Should Vietnam try something similar? Explain your view.",
  "Who benefits most from this, and who might lose out?",
  "In your opinion, what is the most surprising part of this story, and why?",
];
export const EVERYDAY = [
  "What did you eat for breakfast today, and do you usually eat the same thing?",
  "What do you like doing at the weekend? Why?",
  "Tell me about a place in your city that you really like.",
  "How do you usually get to school or work? Do you enjoy it?",
  "What is a skill you would like to learn this year, and why?",
  "Do you prefer reading the news online or watching it? Why?",
];
export const UPGRADES: Record<QuestionType, string[]> = {
  comprehension: ["According to the story, …", "The article says that …, which means …", "What the story shows is that …"],
  personal: ["To be honest, …", "Speaking from my own experience, …", "One thing that springs to mind is …"],
  opinion: ["From my point of view, …", "On the one hand …, but on the other hand …", "I'd argue that … because …"],
};
export const UPGRADE_WHY = "Try starting your next answer like this to sound more natural.";
/** Reactions by how good the answer was (built-in coach), and the spoken line for each mood (AI coach). */
export const REACTIONS = {
  top: ["OINK! That was delicious. I can feel myself growing!", "Wow, that answer was pure truffle. Top marks from this pig!", "Squeal of joy! You talk like a news reader."],
  good: ["Nice and tasty! A little more detail and I'd be stuffed.", "Good answer! My tail is wagging.", "Yum. Solid answer, keep it coming!"],
  ok: ["Hmm, a small snack. Give me more: reasons, examples, details!", "Not bad, but I'm still peckish. Try two or three sentences."],
  low: ["That's barely a crumb! I'm shrinking here. Tell me more, in full sentences.", "Oink? I need more than that to grow. Try 'I think… because…'."],
};
export const FACTS_RIGHT = "And your facts are right!";
export const FACTS_WRONG = "But that's not quite what the story says. Have another look!";
export const MIC_UNSURE = "Your microphone wasn't sure of some words, so speak a little slower and clearer.";
const MOOD_LINES: Record<string, string[]> = {
  delighted: REACTIONS.top,
  happy: REACTIONS.good,
  okay: REACTIONS.ok,
  confused: REACTIONS.low,
  grumpy: REACTIONS.low,
};
const OPEN_SPOKEN = ["Oink oink! I've been rooting around the news trough and found a juicy one.", "Good news, human: I found a story tastier than truffles."];

/** A multiple-choice quiz item, asked out loud: the student answers in a full sentence. */
export function quizQuestion(q: QuizItem) {
  const stem = q.question.replace(/_{2,}/g, "…").trim();
  // "A, Beijing and Warsaw." reads as "ay, Beijing…"; "a)" would be read as the word "a".
  const opts = q.options.map((o, i) => `${"ABCDEF"[i]}, ${o.text.trim().replace(/[.?!;:,]+$/, "")}.`);
  return `${stem} ${opts.join(" ")} Answer in a full sentence.`;
}
export const vocabQuestion = (word: string) => `Can you use the word "${word}" in a sentence about your own life?`;
export const storyRetell = (s: { title: string; excerpt: string }) => `"${s.title}". ${s.excerpt}`;

/** How the pig's words are cut into recordings: one clip per sentence (a colon ends a piece too). */
export function pigSentences(text: string) {
  return text
    .split(/(?<=[.!?:])\s+(?=["'“A-Z0-9a-z])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Every line the pig can say for one story (for recording). */
export function pigStoryLines(s: { title: string; excerpt: string; quiz: QuizItem[]; vocab: { word: string }[] }) {
  return [storyRetell(s), ...s.quiz.map(quizQuestion), s.vocab[0] ? vocabQuestion(s.vocab[0].word) : ""].filter(Boolean);
}

/** Every fixed line the pig can say (for recording). */
export function pigFixedLines() {
  return [
    ...OPEN_LINES, NO_STORY, SKIP_LINE, ...PERSONAL, ...OPINION, ...EVERYDAY, ...Object.values(UPGRADES).flat(),
    ...Object.values(REACTIONS).flat(), FACTS_RIGHT, FACTS_WRONG, MIC_UNSURE,
  ];
}

/**
 * What the pig says out loud for a reply: the recorded sentences of its reaction, or (when the reaction
 * was written live by the AI and has no recording) a recorded line for its mood, then the question.
 * `has` says whether a sentence is recorded. Sentences with no recording are left out, never read by the
 * browser's robotic voice; the full text is always on screen.
 */
export function pigSpeech(r: Pick<PigReply, "reaction" | "next_question" | "mood">, has: (s: string) => boolean, seed = 0, kind: "open" | "answer" | "skip" = "answer") {
  const said: string[] = [];
  const reaction = pigSentences(r.reaction ?? "");
  if (reaction.length && reaction.every(has)) said.push(...reaction);
  else {
    const pool = kind === "open" ? OPEN_SPOKEN : kind === "skip" ? [SKIP_LINE] : (MOOD_LINES[r.mood ?? "happy"] ?? REACTIONS.good);
    said.push(pool[Math.abs(seed) % pool.length]);
    said.push(...reaction.filter(has)); // e.g. the story summary when the AI quoted it as written
  }
  const q = pigSentences(r.next_question ?? "");
  if (q.length && q.every(has)) said.push(...q);
  return said;
}
