import type { QType } from "./types";

/** The best structure for each question type, shown on the guide and on each question page. */
export const TYPE_GUIDE: Record<QType, { what: string; structure: string[]; trap: string }> = {
  line: {
    what: "Change over time for one or more groups.",
    structure: ["Introduction: paraphrase what, where, when, unit.", "Overview: the 2 biggest trends (up/down/stable) and the highest/lowest line. No numbers.", "Body 1: one group of lines with a similar pattern (start, turning points, end).", "Body 2: the other group, compared with the first."],
    trap: "Describing each line year by year. Group lines that behave alike and describe turning points and crossings.",
  },
  bar: {
    what: "Comparisons between categories, sometimes over time.",
    structure: ["Introduction: paraphrase.", "Overview: the biggest and smallest categories and any clear pattern.", "Body 1: the largest or most important categories, compared.", "Body 2: the remaining categories, compared."],
    trap: "Writing one sentence per bar. Compare: 'twice as many as', 'the gap narrowed', 'the only category that…'.",
  },
  pie: {
    what: "Proportions of a whole, often two pies to compare.",
    structure: ["Introduction: paraphrase.", "Overview: the largest share(s) and the biggest change between the pies.", "Body 1: the main segments and how they changed.", "Body 2: the smaller segments, grouped."],
    trap: "Forgetting that pies show shares, not amounts. Say 'accounted for a third of', 'the proportion of'.",
  },
  table: {
    what: "Many numbers: your job is to choose.",
    structure: ["Introduction: paraphrase.", "Overview: highest/lowest rows or columns and the general pattern.", "Body 1: the extremes and the main comparison.", "Body 2: other notable figures and exceptions."],
    trap: "Copying the table into sentences. Read rows AND columns, then pick 6–8 figures that prove your overview.",
  },
  mixed: {
    what: "Two different visuals about one topic.",
    structure: ["Introduction: paraphrase BOTH visuals in one sentence.", "Overview: one key feature from each visual (and the link between them if there is one).", "Body 1: the first visual.", "Body 2: the second visual."],
    trap: "Spending 80% of the words on one chart. Balance both, and connect them only if the data truly connect.",
  },
  process: {
    what: "Stages in order: a man-made production process or a natural cycle.",
    structure: ["Introduction: paraphrase what the process produces or shows.", "Overview: number of stages, start and end point, and the main phases (or that it is a cycle).", "Body 1: the first half of the stages in order.", "Body 2: the second half, to the end."],
    trap: "Skipping stages or using the active voice everywhere. Use the passive ('the leaves are dried') and sequencing ('once…, after which…').",
  },
  map: {
    what: "Changes to a place between two (or more) times.",
    structure: ["Introduction: paraphrase place and years.", "Overview: the most significant changes (e.g. more housing, fewer trees) and what stayed the same.", "Body 1: changes in one area (e.g. the north/west, or buildings).", "Body 2: changes in the other area (e.g. the south/east, or roads and green spaces)."],
    trap: "Vague location language. Use the compass ('to the north-east of the lake') and change verbs ('was demolished', 'was replaced by', 'was extended').",
  },
  opinion: {
    what: "'To what extent do you agree or disagree?'",
    structure: ["Introduction: paraphrase the statement + your clear position (completely, mostly, or partly agree).", "Body 1: your first reason, developed in depth.", "Body 2: your second reason (or, for a partly-agree view, the limit of your agreement).", "Conclusion: restate your position and the two reasons in new words."],
    trap: "Sitting on the fence or changing your mind in the conclusion. Decide first; every paragraph must support the same view.",
  },
  discussion: {
    what: "'Discuss both views and give your own opinion.'",
    structure: ["Introduction: paraphrase both views + your opinion.", "Body 1: the first view, explained fairly and in depth.", "Body 2: the second view (usually the one you agree with), explained in depth, with your reasoning.", "Conclusion: summarise both and confirm your opinion."],
    trap: "Forgetting your own opinion, or giving it only in the last line. State it in the introduction too.",
  },
  advantages: {
    what: "'Do the advantages outweigh the disadvantages?' or 'Discuss the advantages and disadvantages.'",
    structure: ["Introduction: paraphrase + your judgement (if asked).", "Body 1: the main disadvantage (the weaker side), developed.", "Body 2: the main advantage (the stronger side), developed and shown to be more important.", "Conclusion: your judgement and why."],
    trap: "Listing three advantages and three disadvantages. Choose the most important one of each and weigh them.",
  },
  problem: {
    what: "'What are the problems/causes and what solutions can you suggest?'",
    structure: ["Introduction: paraphrase + preview: the main cause/problem and the main solution.", "Body 1: the key problem or cause, developed: why it happens and its effect.", "Body 2: a solution that directly fixes that problem, explained: who does it, how, and why it works.", "Conclusion: summary."],
    trap: "Solutions that don't match the problems. Make each solution answer the cause you explained.",
  },
  "two-part": {
    what: "Two direct questions (e.g. 'Why is this happening? Is it positive or negative?').",
    structure: ["Introduction: paraphrase + a short answer to BOTH questions.", "Body 1: answer to question 1, developed.", "Body 2: answer to question 2, developed.", "Conclusion: both answers again in new words."],
    trap: "Answering one question in depth and the other in one sentence. Give each question its own full paragraph.",
  },
};
