/**
 * The words of the downloadable book "Academic IELTS Writing & Speaking" that are not in the
 * question banks: introduction, study plans, general guides per task and part, language banks
 * and checklists. Original text written for Aenglish (structure modelled on good exam-prep books;
 * no copyrighted material). Everything else in the book comes from src/lib/writing and src/lib/speaking.
 */
import type { QType } from "../writing/types";

export const BOOK = {
  title: "Academic IELTS",
  title2: "Writing & Speaking",
  subtitle: "Band 9 models, plans and examiner-style marking for every task type",
  edition: "First edition · December 2026",
  publisher: "Aenglish · aenglish.online",
  author: "Written and edited by An Vũ and the Aenglish team",
};

export const IMPRINT = [
  "© 2026 Aenglish (aenglish.online). All rights reserved. This book is provided free of charge to registered Aenglish members for personal study and for use in their own classes. It may be printed for these purposes but may not be sold, uploaded to other websites or distributed in any modified form.",
  "Every question, chart, map, diagram, cue card and model answer in this book is original and was written for Aenglish in the style of the IELTS Academic test. Any resemblance to real test material is coincidental. The band descriptors are explained in our own words, based on the public IELTS assessment criteria.",
  "IELTS is a registered trademark of the University of Cambridge, the British Council and IDP Education Australia. This book is independent: it is not produced, approved or endorsed by them, and Aenglish is not an official IELTS test centre.",
  "Figures in Task 1 charts are invented for practice. They are realistic but should not be quoted as facts.",
];

export const WELCOME = [
  "This book is for anyone who wants to write and speak at the top of the IELTS Academic scale, and for the teachers who help them get there. It brings together everything in the Aenglish IELTS practice bank: 200 Writing questions and 94 Speaking sets, each with a plan, two different Band 9 answers, an examiner's commentary on every criterion and the language worth stealing.",
  "Model answers on their own do not make you a better writer or speaker. What makes the difference is understanding why an answer works: how the writer chose what to say, how each paragraph is built, which words and structures carry the meaning, and what a Band 7 answer would have done instead. That is why every model in this book comes with a plan, a commentary and a 'Language to remember' panel, and why each chapter opens with a guide to the task type before you see a single sample.",
  "Two Band 9 answers are given for every question on purpose. They show that there is no single correct answer: one report may group lines by trend while the other works through time; one essay may agree completely while the other agrees only in part. Compare them, decide which approach suits you, and borrow the best of both.",
];

export const AUDIENCE = [
  ["Candidates aiming for Band 7 to 9", "Use the guides to understand exactly what examiners reward, then study the models actively and write your own answers against the clock."],
  ["Candidates at Band 5.5 to 6.5", "Start with the general guides and one unit per question type. Focus on the plans and the 'Language to remember' panels before you try to match the models."],
  ["Teachers", "Every unit works as a ready-made lesson: analyse the task, plan together, write, then compare with the two models and the commentary. The checklists in the appendix make peer marking easy."],
];

/** How each unit is organised: the key to the features in the book. */
export const FEATURE_KEY: [label: string, text: string][] = [
  ["The task", "The question exactly as it would appear in the test, with the standard instructions, time and word count."],
  ["Before you write", "How a strong candidate reads this question: what to notice, what to avoid, how to choose ideas."],
  ["The plan", "The overview or position in one sentence, then the job of every paragraph and the details to develop it."],
  ["Model answer A and B", "Two Band 9 answers that take different approaches. Paragraph roles are shown in the margin."],
  ["Examiner's commentary", "Why the answer meets Band 9 on each of the four criteria, quoting the answer as evidence."],
  ["Language to remember", "Grammar patterns, precise vocabulary, collocations, idioms and sentences worth learning by heart, all taken from the model."],
  ["Detailed marking", "In each chapter opener, one model is marked sub-criterion by sub-criterion: what Band 9 needs, what the answer does and what a Band 7 answer does instead."],
];

/** Study routes through the book. */
export const STUDY_PLANS: { name: string; who: string; weeks: [string, string][] }[] = [
  {
    name: "The 8-week route",
    who: "For most learners: about 6–8 hours a week.",
    weeks: [
      ["Week 1", "Read the Introduction and the two chapters on marking (How Writing is marked, How Speaking is marked). Do one unit each of Task 1 line graph, Task 2 opinion and Speaking Part 1."],
      ["Week 2", "Task 1 essentials + line graphs and bar charts (2 units each). Speaking Part 1: 4 topics, recorded."],
      ["Week 3", "Pie charts, tables and mixed charts (2 units each). Task 2 essentials + opinion essays (2 units)."],
      ["Week 4", "Processes and maps (2 units each). Discussion essays (2 units). Part 2 essentials + 3 cue cards."],
      ["Week 5", "Advantages/disadvantages and problem/solution essays (2 units each). 3 cue cards with Part 3."],
      ["Week 6", "Two-part questions (2 units). Mixed Task 1 practice, timed (4 units). Part 1 + Part 2 + Part 3 mock tests."],
      ["Week 7", "Full timed Writing tests (Task 1 + Task 2 in 60 minutes) × 3. Speaking mock tests × 3. Mark with the checklists."],
      ["Week 8", "Review your 'Language to remember' notebook. Re-write your two weakest answers. Final mock tests."],
    ],
  },
  {
    name: "The 4-week intensive",
    who: "When the test is close: 12–15 hours a week.",
    weeks: [
      ["Week 1", "The marking chapters and the Task 1 and Task 2 essentials. One unit of every Task 1 type."],
      ["Week 2", "One unit of every Task 2 type. Speaking Part 1: 8 topics."],
      ["Week 3", "Part 2 and Part 3: 8 cue cards. Two timed Writing tests."],
      ["Week 4", "Daily: one timed Writing test and one Speaking mock. Review the language notebook every evening."],
    ],
  },
  {
    name: "Using the book in class",
    who: "A 90-minute lesson built on one unit.",
    weeks: [
      ["10 min", "Show the task only. Students analyse it in pairs: what must the answer do?"],
      ["15 min", "Plan together. Compare the class plan with 'The plan' in the book."],
      ["35 min", "Students write (or speak, recording on their phones)."],
      ["20 min", "Read Model A and B. Students find three features they did not use and mark their own work with the checklist."],
      ["10 min", "Language to remember: students choose five items and write one new sentence with each."],
    ],
  },
];

/** How to study a model answer actively (shown in How to use this book). */
export const ACTIVE_STUDY = [
  ["Try first", "Always plan (and ideally write or speak) your own answer before you read the models. You learn far more from the gap between your answer and the model than from reading alone."],
  ["Compare, don't copy", "Read Model A and Model B and note how they differ: which approach is closer to your thinking? Which would you choose under time pressure?"],
  ["Read the commentary with a pen", "Underline the evidence the commentary quotes. Ask yourself: would my answer give the examiner this evidence?"],
  ["Steal language in chunks", "Copy five items from 'Language to remember' into a notebook, then write your own sentence with each. Review them a day later and a week later."],
  ["Re-write", "A day after you write, re-write your answer using what you learned. The second version is where the progress happens."],
  ["Speak it aloud", "For Speaking, read each model aloud twice, then cover it and answer the question in your own words. Record yourself and listen back."],
];

export const TEST_AT_A_GLANCE: [paper: string, time: string, what: string][] = [
  ["Listening", "about 30 minutes", "Four recorded sections, 40 questions."],
  ["Reading", "60 minutes", "Three long academic texts, 40 questions."],
  ["Writing", "60 minutes", "Task 1: report on a visual (150+ words, ~20 min). Task 2: essay (250+ words, ~40 min)."],
  ["Speaking", "11–14 minutes", "A face-to-face interview in three parts with an examiner, recorded."],
];

export const SCORE_NOTES = [
  "Each of the four papers gets a band from 0 to 9, in whole or half bands. The overall band is the average of the four, rounded to the nearest half band.",
  "Writing: each task is marked on four criteria, each worth 25% of that task. Task 2 carries twice the weight of Task 1, so an essay at Band 7 and a report at Band 6 give a Writing band of about 6.5.",
  "Speaking: the whole interview is marked on four criteria (Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, Pronunciation), each worth 25%.",
  "A criterion band is given only when the answer shows all the features of that band. One limiting feature, such as no overview in Task 1, holds that criterion down even if everything else is excellent.",
];

export const BAND_LADDER: [band: string, writing: string, speaking: string][] = [
  ["9", "Answers every part fully; ideas are developed in depth; linking is invisible; vocabulary and grammar are precise and natural, with only the rarest slip.", "Effortless, fully coherent talk; precise, idiomatic vocabulary; consistently accurate grammar; effortless to understand."],
  ["8", "Well-developed, relevant ideas; skilful paragraphing; wide vocabulary with occasional slips; most sentences error-free.", "Fluent with rare hesitation for language; wide, flexible vocabulary; most sentences error-free; easy to understand."],
  ["7", "Clear position and overview; ideas extended but sometimes general; good range of linking with some over-use; frequent error-free complex sentences.", "Speaks at length with some hesitation for language; some less common vocabulary; frequent error-free sentences."],
  ["6", "Relevant ideas but some under-developed; mechanical linking; adequate vocabulary with errors; mix of simple and complex sentences.", "Willing to speak at length but loses coherence at times; enough vocabulary to discuss topics; complex sentences contain errors."],
];

// ---------------------------------------------------------------------------
// Writing: general guides
// ---------------------------------------------------------------------------
export const T1_ROUTINE: [min: string, step: string, text: string][] = [
  ["0–2", "Read", "What is measured, in what unit, where and when? Which tense does the time period need? Circle anything unusual (a total, a projection, a change of scale)."],
  ["2–5", "Find the story", "Write your overview in note form first: the two or three features that a reader must know. Then group the data (similar lines, biggest and smallest categories, stages)."],
  ["5–18", "Write", "Introduction (1 sentence) → Overview (2 sentences) → Body 1 → Body 2. Use the data to prove the overview, with comparisons in every sentence."],
  ["18–20", "Check", "Every figure and unit against the visual; past or future tense; articles and plural -s; word count (aim for 170–190)."],
];

export const T1_PARAGRAPHS: [role: string, text: string][] = [
  ["Introduction", "One sentence that paraphrases what the visual shows: the measure, the groups, the place and the time. Change the words and the structure: 'shows the percentage of households with internet access' → 'compares the proportion of homes that were connected to the internet'."],
  ["Overview", "Two sentences that give the big picture with no numbers: the main trends, the biggest and smallest, the overall change, the number of stages. This is the most important paragraph in the report; without it Task Achievement cannot go above Band 5 or 6."],
  ["Body 1 and Body 2", "Group the information logically and prove the overview with selected figures. Compare in every sentence: 'twice as high as', 'by contrast', 'the only category to fall'. Six to ten well-chosen figures are enough."],
  ["No conclusion", "A Task 1 report does not need a conclusion, and it must never give opinions or reasons that are not in the visual. If you want a final sentence, it is the overview, so put it near the start."],
];

export const T1_LANGUAGE: { group: string; items: string[] }[] = [
  { group: "Verbs of change", items: ["rise / increase / grow / climb", "fall / decrease / decline / drop", "soar / surge / rocket (very fast up)", "plunge / plummet / slump (very fast down)", "level off / stabilise / plateau", "fluctuate / peak at / bottom out at", "recover / rebound", "double / triple / halve"] },
  { group: "Nouns of change", items: ["a sharp rise in", "a steady decline in", "a slight dip", "a fivefold increase", "a peak of", "a low point of", "a period of stability", "an upward / downward trend"] },
  { group: "Degree and speed", items: ["dramatically / significantly / substantially", "considerably / markedly", "moderately / gradually / steadily", "slightly / marginally", "rapidly / sharply / steeply"] },
  { group: "Approximation", items: ["just under / just over", "roughly / approximately / about", "nearly / almost", "well over / well below", "a little more than a third", "the vast majority of", "a small minority of"] },
  { group: "Comparison", items: ["twice as high as / three times as many as", "far / considerably higher than", "the highest / the lowest", "by contrast / whereas / while", "similarly / likewise", "the gap widened / narrowed", "overtook / was overtaken by", "the same proportion as"] },
  { group: "Proportions (pie charts)", items: ["accounted for / made up / represented", "a quarter / a third / half", "the largest share of", "the proportion of … rose from … to …", "percentage points (for a change in a percentage)"] },
  { group: "Processes", items: ["the passive: the leaves are dried, the mixture is heated", "first / to begin with / at the first stage", "next / then / after that / subsequently", "once … / as soon as … / before / after being …", "finally / at the last stage / the cycle then begins again"] },
  { group: "Maps", items: ["to the north / south-east of", "in the centre / on the outskirts", "next to / opposite / alongside", "was demolished / was replaced by / was converted into", "was extended / was relocated / was built", "remained unchanged / was retained"] },
];

export const T1_MISTAKES: [mistake: string, fix: string][] = [
  ["No overview, or an overview hidden at the end.", "Write the overview as paragraph 2, before any numbers."],
  ["Describing every bar or year one by one.", "Group items that behave alike and compare across groups."],
  ["'The percentage increased 10%' for a change in a percentage.", "'rose by 10 percentage points' (from 20% to 30%)."],
  ["Giving reasons: 'because people became richer'.", "Report only what the visual shows. No causes, no opinions."],
  ["Wrong tense for the time period.", "Past for past dates, future forms for projections ('is expected to', 'is projected to'), present for processes and maps without dates."],
  ["Copying the task sentence.", "Paraphrase: change the words AND the structure."],
];

export const T2_ROUTINE: [min: string, step: string, text: string][] = [
  ["0–3", "Analyse", "Underline the topic, the specific focus and the instruction. What exactly must you answer? How many parts does the question have?"],
  ["3–8", "Decide and plan", "Write your position in one sentence. Choose your two strongest reasons. For each, note the explanation and a specific example."],
  ["8–36", "Write", "Introduction (2 sentences) → Body 1 → Body 2 → Conclusion (2 sentences). Develop each body paragraph with Point → Explain → Example → Result → Link."],
  ["36–40", "Check", "Is your position the same in every paragraph? Articles, plurals, subject–verb agreement, word forms; aim for 270–310 words."],
];

export const T2_INTRO_CONCLUSION: [what: string, how: string, example: string][] = [
  ["Introduction, sentence 1", "Paraphrase the issue in your own words. No 'Nowadays' or 'In this modern world' clichés.", "It is often argued that university education should be free of charge for every student."],
  ["Introduction, sentence 2", "Give your answer to the question: your position and, briefly, why.", "I largely agree, because removing fees widens access to talent, although some contribution from wealthier graduates is fair."],
  ["Conclusion, sentence 1", "Restate your position in new words.", "In conclusion, I believe that university tuition should be funded mainly by the state."],
  ["Conclusion, sentence 2", "Summarise the two reasons or give the final judgement. No new ideas.", "Doing so rewards ability rather than family wealth, while a modest graduate tax would keep the system affordable."],
];

export const T2_POSITION_LANGUAGE: { group: string; items: string[] }[] = [
  { group: "Stating a position", items: ["I firmly believe that…", "I largely agree that…, although…", "In my view, the benefits clearly outweigh…", "I would argue that…", "I am not convinced that…"] },
  { group: "Conceding and countering", items: ["Admittedly, …", "It is true that…; however, …", "While this argument has some merit, …", "Even so, …", "This is not to say that…"] },
  { group: "Explaining and developing", items: ["This is because…", "The reason is that…", "As a result, … / Consequently, …", "This means that…", "which in turn…"] },
  { group: "Giving examples", items: ["For instance, …", "A clear example is…", "This can be seen in…", "Take, for example, …", "such as…"] },
  { group: "Hedging (being careful)", items: ["tend to / are likely to", "in many cases", "it could be argued that", "may well", "to a large extent"] },
];

export const T2_MISTAKES: [mistake: string, fix: string][] = [
  ["Answering a different, more general question.", "Copy the exact focus of the question into your plan and check each paragraph against it."],
  ["Three or four shallow ideas per paragraph.", "One central idea per body paragraph, explained two levels deep and illustrated."],
  ["A position that changes or appears only in the conclusion.", "State it in the introduction; every paragraph must serve it; confirm it at the end."],
  ["Mechanical linking: 'Firstly… Secondly… Moreover… Furthermore…'.", "Link with meaning: reference words (this, such, these), repeated key nouns, logical connectors only where needed."],
  ["Memorised templates and clichés ('a double-edged sword', 'play an important role').", "Precise, topic-specific language; examiners ignore memorised sentences that don't fit."],
  ["Vague examples ('many people say').", "Specific, believable examples: a type of person, a place, a typical result."],
];

export const WRITING_CHECKLIST: Record<1 | 2, { crit: string; items: string[] }[]> = {
  1: [
    { crit: "Task Achievement", items: ["My introduction paraphrases the task (measure, groups, place, time).", "I have a clear overview with the 2–3 main features and no numbers.", "I selected key figures and compared them; I did not list everything.", "Every figure, unit and date is accurate.", "No opinions or reasons that are not in the visual."] },
    { crit: "Coherence & Cohesion", items: ["Information is grouped logically (by trend, category or stage).", "Each body paragraph has a clear focus.", "I used reference words (this figure, the former, which) instead of repeating."] },
    { crit: "Lexical Resource", items: ["I varied verbs and nouns of change and comparison.", "I used approximation and 'percentage points' correctly.", "My spelling and word forms are correct."] },
    { crit: "Grammatical Range & Accuracy", items: ["I used comparatives, relative clauses and participle phrases.", "My tenses match the time period; processes use the passive.", "Articles, plural -s and agreement are checked."] },
  ],
  2: [
    { crit: "Task Response", items: ["I answered every part of the question.", "My position is clear in the introduction and the same in every paragraph.", "Each main idea is explained and supported with a specific example.", "My conclusion confirms my position without new ideas."] },
    { crit: "Coherence & Cohesion", items: ["Each body paragraph has one central idea and a clear topic sentence.", "Ideas progress logically; each sentence builds on the one before.", "I linked ideas with reference and logic, not a pile of linking words."] },
    { crit: "Lexical Resource", items: ["I used precise, topic-specific vocabulary and natural collocations.", "I avoided clichés and memorised phrases.", "Spelling and word forms are correct."] },
    { crit: "Grammatical Range & Accuracy", items: ["I used complex sentences: conditionals, relative and noun clauses, concession.", "Most of my sentences are error-free.", "Punctuation (commas, no comma splices) is checked."] },
  ],
};

/** Extra "key language" for each question type, shown in the chapter opener next to TYPE_GUIDE. */
export const TYPE_LANGUAGE: Record<QType, string[]> = {
  line: ["rose steadily from … to …", "peaked at … in …", "levelled off at around …", "overtook … in …", "the gap between … and … widened", "ended the period at …"],
  bar: ["was by far the largest category", "was twice as high as", "ranked second, at …", "the figures for … and … were almost identical", "the only category to fall", "in descending order"],
  pie: ["accounted for just over a third", "the largest share went to", "the proportion of … doubled", "fell from a quarter to a fifth", "made up the remaining …", "percentage points"],
  table: ["the highest figure in the table was", "at the other end of the scale", "in every column", "with the exception of", "stood at", "was mirrored by"],
  mixed: ["the line graph shows … while the table gives", "turning to the bar chart", "this pattern is reflected in", "taken together, the two charts suggest", "by comparison, the second chart"],
  process: ["the process consists of … stages", "at the first stage", "once … has been …, it is …", "is then transferred to", "after being …", "the end product is"],
  map: ["was demolished to make way for", "was replaced by", "was converted into", "was extended to the east", "remained unchanged", "the most noticeable change was"],
  opinion: ["I completely agree that", "I largely agree, although", "the main reason I take this view is", "while it is true that …, this does not mean", "for these reasons, I firmly believe"],
  discussion: ["some people argue that", "those who hold the opposite view claim", "supporters of this view point out", "on balance, I side with", "both views have merit, but"],
  advantages: ["the main drawback is that", "the principal benefit is that", "far outweighs", "this disadvantage can be reduced by", "on balance, the advantages are more significant"],
  problem: ["the root cause of this problem is", "this leads to", "the most effective solution would be", "to tackle this, governments could", "this would address the problem by"],
  "two-part": ["there are two main reasons for this", "turning to the second question", "I regard this as a positive development because", "the main cause is", "on the whole, this trend is"],
};

// ---------------------------------------------------------------------------
// Speaking: general guides
// ---------------------------------------------------------------------------
export const SPEAKING_FORMAT: [part: string, time: string, what: string, tip: string][] = [
  ["Part 1 · Introduction and interview", "4–5 minutes", "Questions about you and familiar topics: home, work or studies, hobbies, daily life. Usually three topics, three or four questions each.", "Answer directly, then add a reason and a detail: 2–4 sentences, 15–30 seconds."],
  ["Part 2 · Long turn", "3–4 minutes", "A task card with a topic and four prompts. One minute to prepare (paper and pencil are given), then speak for up to two minutes without interruption.", "Use the minute to write key words, not sentences. Tell one story in detail and keep going until the examiner stops you."],
  ["Part 3 · Discussion", "4–5 minutes", "Abstract questions linked to the Part 2 topic: society, causes, comparisons, the future.", "Give a clear view, explain it, support it with an example, then add a contrast or condition."],
];

export const P1_GUIDE = [
  "Part 1 tests whether you can talk easily about everyday life. The questions are simple on purpose; what the examiner listens for is how naturally and precisely you answer them.",
  "Answer in the first few words. 'Do you like cooking?' → 'Yes, I do, though mostly at weekends.' Then add a reason ('mainly because…') and one real detail. Two to four sentences is the right length; a one-word answer is too short, a one-minute speech too long.",
  "Use the question to show range: a contrast between past and present ('I used to…, but these days…'), a preference ('I'd much rather…'), or a hypothetical ('If I had more time, I'd…').",
  "Be honest and specific. Real details (the name of a dish, a place in your city, how often you do something) sound natural and give you vocabulary to use. Memorised answers sound memorised, and examiners notice.",
];

export const P2_GUIDE = [
  "Part 2 tests whether you can speak at length on your own, organise a talk and use a wider range of language. You have one minute to prepare and should speak for the full two minutes.",
  "In the minute of preparation, choose quickly. A topic you can describe in detail is better than an impressive one you know little about. Write six to ten key words: one line per prompt on the card and two words for the 'explain' line, which is where your best language should go.",
  "Organise the talk: open by naming your choice, set the scene (when, where, who), tell the key moment in detail, then spend 30–40 seconds on the 'explain' line. End with a short reflection, and if you still have time, add another detail rather than stopping.",
  "Past tenses carry most stories: past simple for events, past continuous for the background, past perfect for what had happened before. Show feelings and senses; that is where precise vocabulary comes naturally.",
];

export const P3_GUIDE = [
  "Part 3 is a discussion. The examiner asks more abstract questions linked to the Part 2 topic and may challenge your view. This is where the top bands are decided: the questions need opinions, comparisons, causes and predictions.",
  "Use a four-step answer: give your position, explain it, support it with an example (from your country, the news or experience), and add nuance, a condition or the other side. Three to six sentences, about 40–60 seconds.",
  "Speak about people in general, not only about yourself: 'Young people today tend to…', 'In Vietnam, many families…'. Use language for generalising and hedging (tend to, in many cases, I'd imagine), comparing (far more likely, whereas) and speculating (might, could well, I suspect).",
  "It is fine to take a second to think: 'That's an interesting question; I haven't really thought about it before, but…'. Silence is the problem, not thinking time.",
];

export const SPEAKING_CHECKLIST: { crit: string; items: string[] }[] = [
  { crit: "Fluency & Coherence", items: ["I answered directly and kept going without long pauses.", "My answers had a clear shape: point, reason, example.", "I used natural discourse markers (well, actually, that said), not lists of 'firstly, secondly'.", "In Part 2 I spoke for close to two minutes."] },
  { crit: "Lexical Resource", items: ["I used precise words, not only 'good', 'bad', 'nice', 'interesting'.", "I used some less common collocations and one or two natural idioms.", "When I didn't know a word, I paraphrased smoothly."] },
  { crit: "Grammatical Range & Accuracy", items: ["I mixed tenses correctly (present perfect, past, conditionals).", "I used complex sentences: relative clauses, 'although', 'what I like most is…'.", "I kept basics accurate: -s endings, past forms, articles, plurals."] },
  { crit: "Pronunciation", items: ["I pronounced final consonants (-s, -ed, -st, -ks).", "I stressed key words and spoke in natural chunks.", "My intonation rose and fell to show meaning."] },
];

// ---------------------------------------------------------------------------
// Appendix: language bank
// ---------------------------------------------------------------------------
export const LINKING_BANK: [job: string, written: string, spoken: string][] = [
  ["Adding", "moreover, in addition, furthermore, not only … but also", "on top of that, what's more, and another thing is"],
  ["Contrasting", "however, whereas, while, by contrast, nevertheless", "but then again, mind you, that said, having said that"],
  ["Conceding", "admittedly, although, it is true that, granted", "to be fair, I'll admit that, I suppose"],
  ["Cause and result", "because, since, therefore, as a result, consequently, hence", "so, that's why, the thing is, which means"],
  ["Examples", "for instance, for example, such as, a case in point is", "like, take … for example, I mean"],
  ["Condition", "if, unless, provided that, as long as, otherwise", "if so, if not, it depends on"],
  ["Sequence and time", "initially, subsequently, at the same time, eventually", "at first, then, after a while, in the end"],
  ["Emphasis", "indeed, in fact, above all, particularly", "actually, honestly, to be honest, the main thing is"],
  ["Summarising", "overall, in conclusion, on balance, in short", "so all in all, basically, so yes"],
];

export const SPOKEN_TOOLKIT: { group: string; items: string[] }[] = [
  { group: "Buying time naturally", items: ["That's an interesting question…", "Let me think…", "I've never really thought about that, but…", "It's hard to say, but I suppose…"] },
  { group: "Giving opinions", items: ["I'd say…", "Personally, I think…", "If you ask me, …", "I'm fairly convinced that…", "I'm in two minds about it."] },
  { group: "Generalising and hedging", items: ["Generally speaking, …", "People tend to…", "In most cases, …", "I'd imagine that…", "As far as I know, …"] },
  { group: "Comparing past and present", items: ["Back when I was a child, …", "These days, …", "I used to…, but now…", "Things have changed a lot since…"] },
  { group: "Speculating about the future", items: ["I suspect that…", "It's quite likely that…", "In the long run, …", "I can see … becoming more common."] },
  { group: "Clarifying and paraphrasing", items: ["What I mean is…", "In other words, …", "It's a kind of…", "I can't think of the word, but it's the thing you use to…"] },
];
