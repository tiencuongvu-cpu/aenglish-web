/**
 * The introduction and reference text of the Writing & Speaking book, written separately for each
 * volume. The complete volume keeps the shared text in content.ts; the Writing volume and the
 * Speaking volume each get their own words here, so neither one talks about the other skill.
 * Original text written for Aenglish; band descriptions are in our own words.
 */
import type { BookVolume } from "./build";
import * as C from "./content";

type Counts = { task1: number; task2: number; part1: number; part2: number };
type Plan = { name: string; who: string; weeks: [string, string][] };
type ToneKey = "try" | "think" | "plan" | "exam" | "grammar" | "vocab" | "colloc" | "idiom" | "learn" | "trap";

export type IntroText = {
  welcome: string[];
  audience: [string, string][];
  featureIntro: string;
  featureKey: [string, string][];
  colourKey: [ToneKey, string, string][];
  habitsTitle: string;
  activeStudy: [string, string][];
  studyPlans: Plan[];
  scoreNotes: string[];
  /** Band ladder: one column per skill in this volume. */
  ladderHead: string[];
  ladder: [string, ...string[]][];
  /** Band 8 against Band 9, criterion by criterion (single-skill volumes only). */
  band8vs9?: { title: string; lead: string; rows: [crit: string, b8: string, b9: string][] };
  /** The other books in the series and what each one adds to this skill. */
  series: { title: string; lead: string; rows: [book: string, how: string][] };
  linkingNote: string;
  backTitle: string;
  backList: string[];
  backNote: string;
};

const COLOUR_ALL: [ToneKey, string, string][] = [
  ["try", "Try it first", "Your turn: do the task before you read on."],
  ["think", "Before you write / How to answer", "How a strong candidate thinks about the question."],
  ["plan", "The plan", "Overview or position, and the job of every paragraph."],
  ["exam", "Examiner's commentary", "Why the answer is Band 9 on each criterion."],
  ["grammar", "Grammar in use", "Structures from the model, quoted, with why they work."],
  ["vocab", "Precise vocabulary", "Less common words with simple meanings."],
  ["colloc", "Collocations and phrases", "Word partnerships to reuse in your own answers."],
  ["idiom", "Idiomatic language", "Natural idioms, with their meaning."],
  ["learn", "Sentences to learn", "Whole sentences worth memorising."],
  ["trap", "The trap", "The mistake that holds most candidates back."],
];

const SERIES_LEAD = "This book is one of six Aenglish books for IELTS Academic. They use the same labels, the same colour key and the same Band 9 standard, so you can move between them without relearning anything. All six are free for members at aenglish.online/books and aenglish.online/downloads.";

function writingText(n: Counts): IntroText {
  return {
    welcome: [
      `This book is for anyone who wants to write at the top of the IELTS Academic scale, and for the teachers who help them get there. It brings together all ${n.task1 + n.task2} Writing questions in the Aenglish practice bank: ${n.task1} Task 1 reports and ${n.task2} Task 2 essays, each with a plan, two different Band 9 answers, an examiner's commentary on every criterion and the language worth stealing.`,
      "Model answers on their own do not make you a better writer. What makes the difference is understanding why an answer works: how the writer chose what to say, how each paragraph is built, which words and structures carry the meaning, and what a Band 7 answer would have done instead. That is why every model comes with a plan, a commentary and a 'Language to remember' panel, and why each chapter opens with a guide to the question type before you see a single sample.",
      "Two Band 9 answers are given for every question on purpose. They show that there is no single correct answer: one report may group the lines by trend while the other works through time; one essay may agree completely while the other agrees only in part. Compare them, decide which approach suits you, and borrow the best of both.",
    ],
    audience: [
      ["Candidates aiming for Band 7 to 9", "Use the guides to see exactly what examiners reward in Writing, then study the models actively and write your own answers against the clock."],
      ["Candidates at Band 5.5 to 6.5", "Start with How Writing is marked and the Task 1 and Task 2 essentials, then one unit of each question type. Focus on the plans and the 'Language to remember' panels before you try to match the models."],
      ["Teachers", "Every unit works as a ready-made writing lesson: analyse the task, plan together, write, then compare with the two models and the commentary. The Writing checklists in Appendix C make peer marking quick."],
    ],
    featureIntro: "Every question in the book is a self-contained unit that starts on a new page. Each unit is built the same way, so you always know where to look:",
    featureKey: [
      ["The task", "The question exactly as it would appear in the test, with the standard instructions, the time and the word count."],
      ["Try it first", "What to do before you read on: find the main features or decide your position, then write against the clock."],
      ["Before you write", "How a strong candidate reads this question: what to notice, what to avoid, how to choose ideas."],
      ["The plan", "The overview (Task 1) or position (Task 2) in one sentence, then the job of every paragraph and the details that develop it."],
      ["Model answer A and B", "Two Band 9 answers that take different approaches. Paragraph roles are shown in the margin."],
      ["Examiner's commentary", "Why the answer meets Band 9 on each of the four Writing criteria, quoting the answer as evidence."],
      ["Language to remember", "Grammar patterns, precise vocabulary, collocations, idioms and sentences worth learning, all taken from the model."],
      ["Detailed marking", "In each chapter opener, one model is marked feature by feature: what Band 9 needs, what the answer does and what a Band 7 answer does instead."],
    ],
    colourKey: COLOUR_ALL.map(([t, name, text]) => (t === "think" ? [t, "Before you write", "How a strong candidate reads the question and chooses ideas."] : [t, name, text])),
    habitsTitle: "Six habits of writers who improve fast",
    activeStudy: [
      ["Write first", "Always plan, and ideally write, your own answer before you read the models. You learn far more from the gap between your answer and the model than from reading alone."],
      ["Compare, don't copy", "Read Model A and Model B and note how they differ: which approach is closer to your thinking? Which would you choose with 20 or 40 minutes on the clock?"],
      ["Read the commentary with a pen", "Underline the evidence the commentary quotes. Ask yourself: would my answer give the examiner this evidence?"],
      ["Steal language in chunks", "Copy five items from 'Language to remember' into a notebook, then write your own sentence with each. Review them a day later and a week later."],
      ["Re-write", "A day after you write, re-write your answer using what you learned. The second version is where the progress happens."],
      ["Write against the clock", "Once a week, write Task 1 and Task 2 together in 60 minutes with no notes, then mark both with the Writing checklists in Appendix C."],
    ],
    studyPlans: [
      {
        name: "The 8-week route",
        who: "For most learners: about 5–6 hours of Writing a week.",
        weeks: [
          ["Week 1", "Read the Introduction and How Writing is marked. Write one Task 1 line graph and one Task 2 opinion essay and mark them with the checklists."],
          ["Week 2", "Task 1 essentials, then line graphs and bar charts (2 units each)."],
          ["Week 3", "Pie charts, tables and mixed charts (2 units each). Task 2 essentials and opinion essays (2 units)."],
          ["Week 4", "Processes and maps (2 units each). Discussion essays (2 units)."],
          ["Week 5", "Advantages and disadvantages, and problem and solution essays (2 units each)."],
          ["Week 6", "Two-part questions (2 units). Mixed Task 1 practice, timed (4 units)."],
          ["Week 7", "Three full timed Writing tests (Task 1 and Task 2 in 60 minutes). Mark them with the checklists."],
          ["Week 8", "Review your 'Language to remember' notebook. Re-write your two weakest answers. Two final timed tests."],
        ],
      },
      {
        name: "The 4-week intensive",
        who: "When the test is close: 10–12 hours of Writing a week.",
        weeks: [
          ["Week 1", "How Writing is marked and the Task 1 and Task 2 essentials. One unit of every Task 1 type."],
          ["Week 2", "One unit of every Task 2 type. Re-write the two weakest."],
          ["Week 3", "Three timed Writing tests. One extra unit of your weakest Task 1 type and your weakest Task 2 type."],
          ["Week 4", "A timed Writing test every other day. Review the language notebook every evening."],
        ],
      },
      {
        name: "Using the book in class",
        who: "A 90-minute writing lesson built on one unit.",
        weeks: [
          ["10 min", "Show the task only. Students analyse it in pairs: what must the answer do?"],
          ["15 min", "Plan together. Compare the class plan with 'The plan' in the book."],
          ["35 min", "Students write: 20 minutes for Task 1, or 35 minutes for Task 2."],
          ["20 min", "Read Model A and B. Students find three features they did not use and mark their own work with the checklist."],
          ["10 min", "Language to remember: students choose five items and write one new sentence with each."],
        ],
      },
    ],
    scoreNotes: [
      "Each of the four papers gets a band from 0 to 9, in whole or half bands. The overall band is the average of the four, rounded to the nearest half band.",
      "Each Writing task is marked on four criteria, each worth 25% of that task: Task Achievement (Task 1) or Task Response (Task 2), Coherence & Cohesion, Lexical Resource, and Grammatical Range & Accuracy.",
      "Task 2 carries twice the weight of Task 1, so an essay at Band 7 and a report at Band 6 give a Writing band of about 6.5. Never let Task 1 eat into your 40 minutes for Task 2.",
      "A criterion band is given only when the answer shows all the features of that band. One limiting feature, such as no overview in Task 1 or an unclear position in Task 2, holds that criterion down even if everything else is excellent.",
      "Answers under the word count (150 for Task 1, 250 for Task 2) lose marks for the task criterion, and memorised sentences that do not fit the question are not counted as your language.",
    ],
    ladderHead: ["Band", "What the Writing looks like"],
    ladder: C.BAND_LADDER.map(([b, w]) => [b, w]),
    band8vs9: {
      title: "Band 8 or Band 9: what makes the difference",
      lead: "Most candidates who reach Band 8 lose the last band in the same few places. The gap is rarely about harder words; it is about control. Every model in this book is written to the right-hand column.",
      rows: [
        ["Task Achievement / Response", "All parts answered; ideas relevant and well supported, but one point may be a little general or less developed than the others.", "Every part answered fully; every idea is extended, specific and clearly tied to the question. Task 1: the overview is sharp and every figure chosen earns its place."],
        ["Coherence & Cohesion", "Logical and well paragraphed; linking is skilful but occasionally a connector is used where it is not needed.", "Cohesion attracts no attention: ideas follow from each other through reference and repeated key nouns, and connectors appear only where the logic needs a signpost."],
        ["Lexical Resource", "Wide and fluent, with less common words used well; occasional slips in word choice, collocation or spelling.", "Precise and natural throughout: the exact word for each idea, accurate collocations, and only the rarest slip of the kind a careful native writer might make."],
        ["Grammatical Range & Accuracy", "Wide range of structures; most sentences error-free, with occasional small errors.", "Full flexibility and control: complex structures used because the meaning needs them, and errors so rare that they could be slips of the pen."],
      ],
    },
    series: {
      title: "The six books and your Writing",
      lead: SERIES_LEAD,
      rows: [
        ["Academic IELTS Vocabulary", "Chapters 5–9 give the language of data, comparison, processes, maps and argument; Chapters 10–21 give topic vocabulary for Task 2."],
        ["Academic IELTS Grammar", "Chapters 7, 13–16 and 19–23: noun phrases, clauses, punctuation, sentence errors, cohesion, and grammar for Task 1 and Task 2."],
        ["Academic IELTS Reading", "Reading academic argument (claims, concessions, the writer's view) shows you how a Band 9 essay is built from the inside."],
        ["Academic IELTS Listening", "Lectures in Part 4 model the signposting and paragraph logic that Task 2 needs."],
        ["Academic IELTS Speaking", "Part 3 discussions practise the same skills as Task 2 essays: taking a position, explaining it and adding nuance, out loud."],
      ],
    },
    linkingNote: "Linking words are tools, not decoration. Band 9 writers use them only where the logic needs signposting and rely on reference words (this, such, these, the former) for the rest.",
    backTitle: "Understand why a Band 9 answer works. Then write like one.",
    backList: [
      `${n.task1 + n.task2} original Writing questions: every Task 1 visual type and every Task 2 essay type, organised by topic`,
      "A plan and two different Band 9 models for every question",
      "An examiner's commentary on all four Writing criteria for every model",
      "'Language to remember' panels: grammar, vocabulary, collocations and idioms in context",
      "Guides to every question type, band descriptors in plain English, Band 8 against Band 9, study routes and checklists",
    ],
    backNote: "Practise every question online with strict AI marking at aenglish.online/writing.",
  };
}

function speakingText(n: Counts): IntroText {
  return {
    welcome: [
      `This book is for anyone who wants to speak at the top of the IELTS Academic scale, and for the teachers who help them get there. It brings together all ${n.part1 + n.part2} Speaking sets in the Aenglish practice bank: ${n.part1} Part 1 topics and ${n.part2} Part 2 cue cards with their Part 3 discussions, each with advice on how to answer, Band 9 answers, an examiner's commentary and the language worth stealing.`,
      "Model answers on their own do not make you a better speaker. What makes the difference is understanding why an answer works: how the speaker gets to the point, how a two-minute story is organised, which words and structures carry the meaning, and how the answer should sound. That is why every answer comes with advice on how to approach the question, a commentary and a 'Language to remember' panel, and why each chapter opens with a guide to that part of the test before you hear a single sample.",
      "Two Band 9 answers are given for every question on purpose. They show that there is no single correct answer: one Part 2 talk may tell a story in time order while the other starts with the moment that mattered most; one Part 3 answer may take a clear side while the other weighs both. Say both aloud, decide which approach suits you, and borrow the best of both.",
    ],
    audience: [
      ["Candidates aiming for Band 7 to 9", "Use the guides to see exactly what examiners reward in Speaking, then study the answers actively, record your own and compare."],
      ["Candidates at Band 5.5 to 6.5", "Start with How Speaking is marked and the Part 1 method. Focus on answering directly, the 'How to answer' tips and the 'Language to remember' panels before you try to match the models."],
      ["Teachers", "Every unit works as a ready-made speaking lesson: students answer in pairs, record, then compare with the two models and the commentary. The Speaking checklist in Appendix C makes peer feedback quick."],
    ],
    featureIntro: "Every Part 1 topic and every Part 2 cue card is a self-contained unit that starts on a new page. Each unit is built the same way, so you always know where to look:",
    featureKey: [
      ["The questions", "Part 1: four questions on one familiar topic. Parts 2 and 3: the task card exactly as it would appear in the test, then four Part 3 discussion questions."],
      ["Try it first", "What to do before you read on: record your own answers, or take one minute to make notes and speak for two minutes."],
      ["How to answer", "For each question, how a strong candidate approaches it, with ideas to talk about."],
      ["Choosing your story", "For each cue card, how to choose quickly and what to write in your one minute of notes."],
      ["Answer A and B / Long turn A and B", "Two Band 9 answers that take different approaches. Long turns show the one-minute notes the speaker made."],
      ["Examiner's commentary / Why both are Band 9", "Why the answers meet Band 9 on Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy and Pronunciation."],
      ["Language to remember", "Grammar patterns, precise vocabulary, collocations, idioms and sentences worth learning, all taken from the answers."],
      ["Detailed marking", "In each chapter opener, one answer is marked feature by feature, including how to deliver it: where to pause, what to stress and how to link words."],
    ],
    colourKey: COLOUR_ALL.filter(([t]) => t !== "plan" && t !== "trap").map(([t, name, text]) =>
      t === "think" ? [t, "How to answer / Choosing your story", "How a strong candidate approaches the question or the cue card."] : t === "exam" ? [t, "Examiner's commentary", "Why the answer is Band 9 on each Speaking criterion."] : t === "grammar" ? [t, name, "Structures from the answer, quoted, with why they work."] : [t, name, text],
    ),
    habitsTitle: "Six habits of speakers who improve fast",
    activeStudy: [
      ["Speak first", "Always answer the question yourself, out loud and recorded, before you read the models. You learn far more from the gap between your answer and the model than from reading alone."],
      ["Compare, don't copy", "Read Answer A and Answer B and note how they differ: which approach is closer to how you think? Which could you produce without preparation?"],
      ["Read the commentary with a pen", "Underline the evidence the commentary quotes. Then listen to your recording: would it give the examiner this evidence?"],
      ["Steal language in chunks", "Choose five items from 'Language to remember' and say a sentence of your own with each, out loud. Use them again a day later and a week later."],
      ["Shadow, then let go", "Read each model aloud twice, paying attention to stress and pauses, then cover it and answer the question in your own words."],
      ["Re-record", "A day later, answer the same question again and compare the two recordings. The second recording is where the progress happens."],
    ],
    studyPlans: [
      {
        name: "The 6-week route",
        who: "For most learners: about 4–5 hours of Speaking a week, recorded.",
        weeks: [
          ["Week 1", "Read the Introduction and How Speaking is marked. Record yourself on one Part 1 topic and one cue card with its Part 3 questions, and check them with the Speaking checklist."],
          ["Week 2", "The Part 1 method. Six Part 1 topics, one a day, recorded."],
          ["Week 3", "The Part 2 and Part 3 method. Three cue cards with their Part 3 questions."],
          ["Week 4", "Four cue cards from different themes. Two Part 1 topics a day as warm-ups."],
          ["Week 5", "Three full mock interviews (Part 1, 2 and 3 together, 11–14 minutes). Listen back with the checklist."],
          ["Week 6", "Review your 'Language to remember' notebook. Re-record your two weakest cue cards. Daily mock interviews with a partner."],
        ],
      },
      {
        name: "The 3-week intensive",
        who: "When the test is close: about an hour of speaking a day.",
        weeks: [
          ["Week 1", "How Speaking is marked and the Part 1 method. Ten Part 1 topics, recorded."],
          ["Week 2", "The Part 2 and Part 3 method. One cue card with Part 3 every day."],
          ["Week 3", "A full mock interview every day. Review the language notebook every evening."],
        ],
      },
      {
        name: "Using the book in class",
        who: "A 60-minute speaking lesson built on one unit.",
        weeks: [
          ["5 min", "Show the questions or the task card only. Students say what a good answer must do."],
          ["15 min", "Part 1: students interview each other in pairs. Part 2: one minute of notes, then two minutes each, recorded on phones."],
          ["15 min", "Read Answer A and B aloud. Students find three features they did not use."],
          ["15 min", "Part 3 in small groups: each student answers one question with position, explanation, example and nuance."],
          ["10 min", "Language to remember: students choose five items and say one new sentence with each."],
        ],
      },
    ],
    scoreNotes: [
      "Each of the four papers gets a band from 0 to 9, in whole or half bands. The overall band is the average of the four, rounded to the nearest half band.",
      "The whole interview is marked on four criteria, each worth 25%: Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, and Pronunciation. There is no separate score for each part.",
      "The examiner listens for your best and your most consistent performance across all three parts. Short Part 1 answers and a Part 2 talk that stops after a minute both give the examiner less evidence.",
      "A criterion band is given only when your speech shows all the features of that band. One limiting feature, such as long pauses while you search for words, holds that criterion down even if your vocabulary is excellent.",
      "Memorised answers are easy to recognise and do not show what you can really do. Speak from ideas and chunks of language you know well, not from scripts.",
    ],
    ladderHead: ["Band", "What the Speaking sounds like"],
    ladder: C.BAND_LADDER.map(([b, , s]) => [b, s]),
    band8vs9: {
      title: "Band 8 or Band 9: what makes the difference",
      lead: "Most candidates who reach Band 8 lose the last band in the same few places. The gap is rarely about rarer words; it is about ease and control. Every model in this book is written to the right-hand column.",
      rows: [
        ["Fluency & Coherence", "Fluent, with only occasional hesitation for words; ideas are well connected, though an answer may wander a little before it gets to the point.", "Speaks with complete ease: any pause is for ideas, not for language. Every answer reaches the point at once and develops it fully and naturally."],
        ["Lexical Resource", "Wide and flexible, with less common words and idioms used well; occasional slips in word choice or collocation.", "Precise and idiomatic throughout: the exact word for each idea, natural collocations, and full control even on unfamiliar topics."],
        ["Grammatical Range & Accuracy", "Wide range of structures; most sentences error-free, with occasional small slips.", "Full range used naturally and accurately; any slip is the kind a careful native speaker might make, and is often corrected at once."],
        ["Pronunciation", "Easy to understand throughout, with good control of stress and intonation; the first language has little effect.", "Effortless to understand: stress, rhythm, linking and intonation are used to carry meaning, all the way through the interview."],
      ],
    },
    series: {
      title: "The six books and your Speaking",
      lead: SERIES_LEAD,
      rows: [
        ["Academic IELTS Vocabulary", "Chapters 22–24: sounding natural, describing in Part 2 and discussing ideas in Part 3, plus topic vocabulary for every theme in Chapters 10–21."],
        ["Academic IELTS Grammar", "Chapter 24 (grammar for Speaking), Chapter 15 (conditionals) and Chapter 18 (emphasis): the structures that make spoken answers sound Band 9."],
        ["Academic IELTS Listening", "Hours of natural conversation and discussion: the best model for rhythm, linking and the way people really take turns."],
        ["Academic IELTS Reading", "Wider reading gives you the ideas and examples Part 3 questions need."],
        ["Academic IELTS Writing", "Task 2 essays practise the same skills as Part 3: taking a position, explaining it and adding nuance, on paper."],
      ],
    },
    linkingNote: "Spoken linking should sound natural, not written. Band 9 speakers connect ideas with short markers (that said, the thing is, mind you) and with the shape of the answer itself, not with 'firstly, secondly, moreover'.",
    backTitle: "Understand why a Band 9 answer works. Then speak like one.",
    backList: [
      `${n.part1} Part 1 topics and ${n.part2} Part 2 cue cards with their Part 3 discussions, organised by theme`,
      "Two different Band 9 answers for every question, with advice on how to approach it",
      "An examiner's commentary on all four Speaking criteria, including how to deliver each answer",
      "'Language to remember' panels: grammar, vocabulary, collocations and idioms in context",
      "Guides to every part of the test, band descriptors in plain English, Band 8 against Band 9, study routes and a checklist",
    ],
    backNote: "Practise every question online with AI feedback at aenglish.online/speaking.",
  };
}

function completeText(n: Counts): IntroText {
  return {
    welcome: [C.WELCOME[0].replace("200 Writing questions and 94 Speaking sets", `${n.task1 + n.task2} Writing questions and ${n.part1 + n.part2} Speaking sets`), ...C.WELCOME.slice(1)],
    audience: C.AUDIENCE as [string, string][],
    featureIntro: "Every question in the book is a self-contained unit that starts on a new page. Each unit is built the same way, so you always know where to look:",
    featureKey: C.FEATURE_KEY,
    colourKey: COLOUR_ALL,
    habitsTitle: "Six habits of learners who improve fast",
    activeStudy: C.ACTIVE_STUDY as [string, string][],
    studyPlans: C.STUDY_PLANS,
    scoreNotes: C.SCORE_NOTES,
    ladderHead: ["Band", "Writing", "Speaking"],
    ladder: C.BAND_LADDER,
    series: {
      title: "The six books in the series",
      lead: SERIES_LEAD,
      rows: [
        ["Academic IELTS Vocabulary", "Data and argument language for Writing (Chapters 5–9), topic vocabulary (10–21) and spoken language for Speaking (22–24)."],
        ["Academic IELTS Grammar", "Every structure the models use, from noun phrases to punctuation, with grammar for Task 1, Task 2 and Speaking (Chapters 22–24)."],
        ["Academic IELTS Listening", "Every question type and every part of the test, with original recordings and scripts."],
        ["Academic IELTS Reading", "Every question type, with original academic passages and located answers."],
      ],
    },
    linkingNote: "Linking words are tools, not decoration. Band 9 writers use them only where the logic needs signposting and rely on reference words (this, such, these, the former) for the rest. Band 9 speakers connect ideas with short, natural markers and with the shape of the answer itself.",
    backTitle: "Understand why a Band 9 answer works. Then write and speak like one.",
    backList: [
      `${n.task1 + n.task2} original Writing questions: every Task 1 visual type and every Task 2 essay type, organised by topic`,
      `${n.part1} Part 1 topics and ${n.part2} Part 2 cue cards with Part 3 discussions`,
      "Two different Band 9 models for every question",
      "An examiner's commentary on all four criteria for every model",
      "'Language to remember' panels: grammar, vocabulary, collocations and idioms in context",
      "Guides to every task type, band descriptors in plain English, study routes and checklists",
    ],
    backNote: "Practise every question online with AI marking at aenglish.online/writing and aenglish.online/speaking.",
  };
}

export function introText(vol: BookVolume, n: Counts): IntroText {
  return vol === "writing" ? writingText(n) : vol === "speaking" ? speakingText(n) : completeText(n);
}

/** The subtitle on the cover and title page. */
export function volumeSubtitle(vol: BookVolume): string {
  return vol === "writing"
    ? "Band 9 models, plans and examiner-style marking for every Task 1 and Task 2 question type"
    : vol === "speaking"
      ? "Band 9 answers, methods and examiner-style marking for every part of the Speaking test"
      : C.BOOK.subtitle;
}

/** The imprint notes on the title page, without the other skill's material. */
export function volumeImprint(vol: BookVolume): string[] {
  if (vol === "complete") return C.IMPRINT;
  const [rights, , trademark, figures] = C.IMPRINT;
  const original =
    vol === "writing"
      ? "Every question, chart, map, diagram and model answer in this book is original and was written for Aenglish in the style of the IELTS Academic test. Any resemblance to real test material is coincidental. The band descriptors are explained in our own words, based on the public IELTS assessment criteria."
      : "Every question, cue card and model answer in this book is original and was written for Aenglish in the style of the IELTS Academic test. Any resemblance to real test material is coincidental. The band descriptors are explained in our own words, based on the public IELTS assessment criteria.";
  return vol === "writing" ? [rights, original, trademark, figures] : [rights, original, trademark];
}
