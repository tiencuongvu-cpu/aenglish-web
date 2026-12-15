/**
 * The marking rubric, written in our own words from the public IELTS Writing band descriptors
 * (revised May 2023) and the published key assessment criteria. One source of truth:
 * the Writing guide page shows it to learners and the AI marker receives it in its prompt.
 */
import type { Criterion, TaskNo } from "./types";

export type BandRow = { band: number; text: string };

/** What each criterion measures (shown on the guide and in the marker prompt). */
export const CRITERION_FOCUS: Record<TaskNo, Record<Criterion, string>> = {
  1: {
    ta: "Does the report do what the task asks? It must summarise the visual by selecting the key features, give a clear overview of the main trends, differences or stages, and support it with accurate, relevant data. No opinions, causes or information that is not in the visual.",
    cc: "Is the report easy to follow? Information is grouped logically (by trend, category or stage), each paragraph has a clear focus, and sentences are linked with referencing (this, the former, which), substitution and a natural range of linkers.",
    lr: "Is the vocabulary for describing data wide, precise and natural? Verbs and nouns of change (rose, a sharp fall), approximation (just under, roughly a third), comparison and collocation, with accurate spelling and word formation.",
    gra: "Is there a wide range of structures used accurately? Comparatives and superlatives, passive (for processes), relative clauses, participle clauses, correct tenses for the time shown, and accurate punctuation.",
  },
  2: {
    ta: "Does the essay answer every part of the question with a clear position that stays the same from introduction to conclusion? Main ideas must be relevant, extended and supported with explanation and examples, not just listed.",
    cc: "Does the argument progress logically? One central idea per body paragraph, a topic sentence that the rest of the paragraph develops, ideas linked by reference and logic rather than by a pile of linking words.",
    lr: "Is the vocabulary wide, precise and natural for the topic? Less common words and collocations used accurately, with the right tone and very few errors in word choice, spelling or word formation.",
    gra: "Is there a wide range of sentence structures, used flexibly and accurately? Complex sentences (conditionals, relative and noun clauses, concession), correct tense, articles, agreement and punctuation.",
  },
};

/** Band descriptors in our own words. Top bands are described most carefully because that is where learners aim. */
export const DESCRIPTORS: Record<TaskNo, Record<Criterion, BandRow[]>> = {
  1: {
    ta: [
      { band: 9, text: "Does everything the task asks. The most important features are picked out with precision, the overview captures the big picture clearly, and every figure used is accurate and relevant. Nothing important is left out and nothing extra is invented." },
      { band: 8, text: "Covers the task fully and relevantly. The overview is clear and the key features are well chosen and supported; at most a small detail is missed or slightly imprecise." },
      { band: 7, text: "Covers the task. There is a clear overview of the main trends, differences or stages, and the key features are highlighted, but some could be supported more fully or precisely; a few lapses in accuracy or relevance." },
      { band: 6, text: "Deals with the task. An overview is tried but it is weak, partial or only implied; key features are there, but some details are irrelevant or wrong, or the report reads like a list of numbers." },
      { band: 5, text: "Partly deals with the task. Numbers are recounted mechanically and there is no clear overview; some key features are missing, misread or lost among small details." },
      { band: 4, text: "Tries the task but misses several key features, confuses key features with minor detail, or is repetitive, unclear or inaccurate." },
      { band: 3, text: "Does not answer the task well: the report may misread the visual, describe things that are not there, or give only a few loosely related points with no overview." },
      { band: 2, text: "The answer barely relates to the task; at most one or two relevant facts can be found." },
      { band: 1, text: "The answer is unrelated to the task, or is 20 words or fewer." },
      { band: 0, text: "Nothing written, the task is copied, or the answer is wholly memorised and unrelated." },
    ],
    cc: [
      { band: 9, text: "The reader never has to work to follow the report. Linking is so natural it goes unnoticed, and paragraphing is handled with real skill." },
      { band: 8, text: "Logically sequenced and easy to follow. Linking and referencing are handled well, with only the odd lapse; paragraphs are clear and suitable." },
      { band: 7, text: "Logically organised with clear progression. Uses a range of linking, including reference words and substitution, with some inaccuracy or over-use." },
      { band: 6, text: "Coherent overall, but linking is mechanical or sometimes faulty, referencing is repetitive or unclear, and paragraphs are not always logical." },
      { band: 5, text: "Some organisation, but the order is not always logical; linking is limited, over-used or inaccurate and paragraphs may be missing." },
      { band: 4, text: "Not arranged coherently and there is no clear progression; basic linkers are used inaccurately or repetitively." },
      { band: 3, text: "Ideas are not organised; linking is almost absent or confusing, so the reader cannot follow the information." },
      { band: 2, text: "Very little control of organisation; only isolated sentences or phrases." },
      { band: 1, text: "No organisation is shown; the message cannot be followed." },
      { band: 0, text: "Nothing to assess." },
    ],
    lr: [
      { band: 9, text: "Vocabulary is wide, precise and completely natural for describing data; collocation and register are handled with sophistication. Spelling or word-form slips are extremely rare." },
      { band: 8, text: "A wide, flexible range that expresses precise meanings, including less common items used skilfully; only occasional slips in word choice, collocation, spelling or word form." },
      { band: 7, text: "Enough range for some flexibility and precision; some less common items and good awareness of collocation, with a few errors that do not reduce clarity." },
      { band: 6, text: "Adequate vocabulary with clear meaning, but the range is restricted (the same verbs of change again and again) and precision is limited; some spelling or word-form errors." },
      { band: 5, text: "Limited, repetitive range that is only just adequate; noticeable errors in word choice, spelling or word form may make some sentences hard to read." },
      { band: 4, text: "Basic vocabulary used repetitively or wrongly; errors may strain the reader." },
      { band: 3, text: "Very limited words and expressions with very little control of word formation or spelling; errors often distort the meaning." },
      { band: 2, text: "An extremely limited range; almost no control of word formation or spelling." },
      { band: 1, text: "Only a few isolated words can be used." },
      { band: 0, text: "Nothing to assess." },
    ],
    gra: [
      { band: 9, text: "A wide range of structures used with complete control and flexibility; grammar and punctuation are right throughout, with only extremely rare minor slips." },
      { band: 8, text: "A wide range used flexibly and accurately; most sentences are error-free and punctuation is well handled; only occasional, unsystematic slips." },
      { band: 7, text: "A variety of complex structures with good control; many sentences are error-free, though a few errors remain." },
      { band: 6, text: "A mix of simple and complex sentences; complex ones contain more errors, but meaning is rarely blocked." },
      { band: 5, text: "A limited, repetitive range; complex sentences are tried but are often faulty; frequent errors may confuse the reader." },
      { band: 4, text: "Mostly simple sentences; errors are frequent and may block meaning." },
      { band: 3, text: "Sentence forms are tried but errors in grammar and punctuation are everywhere and often block the meaning." },
      { band: 2, text: "Almost no sentence forms are used correctly except in memorised phrases." },
      { band: 1, text: "No rateable sentences, only isolated words." },
      { band: 0, text: "Nothing to assess." },
    ],
  },
  2: {
    ta: [
      { band: 9, text: "Answers every part of the question in depth. The position is clear, fully developed and directly answers the question from start to finish. Every main idea is relevant, taken to its full depth and convincingly supported; lapses are almost non-existent." },
      { band: 8, text: "Answers every part of the question well. A clear, well-developed position; ideas are relevant, well extended and supported, with only an occasional gap or lapse." },
      { band: 7, text: "Deals with the main parts of the question. A clear position that is developed; main ideas are extended and supported, but support may be too general or lose focus at times." },
      { band: 6, text: "Deals with the main parts, some more fully than others. A relevant position is given, but the conclusion may be unclear, unjustified or repetitive; some main ideas are not developed enough or not clear." },
      { band: 5, text: "Only partly answers the question. A position is given but not always clearly developed; ideas are few, thin, repetitive or partly irrelevant." },
      { band: 4, text: "Answers the question minimally or goes off it. The reader has to search for the position; main ideas are hard to find, unclear or unsupported." },
      { band: 3, text: "Does not answer the question adequately: the position is unclear or missing, ideas are few, largely undeveloped or irrelevant, or the essay misunderstands the question." },
      { band: 2, text: "Barely responds to the question; no clear position and very little relevant content, or mostly memorised material." },
      { band: 1, text: "The answer is unrelated to the question, or is 20 words or fewer." },
      { band: 0, text: "Nothing written, the question is copied, or the answer is wholly memorised and unrelated." },
    ],
    cc: [
      { band: 9, text: "The argument is effortless to follow. Linking is so natural it is almost invisible, any lapses are tiny, and paragraphing is used with skill." },
      { band: 8, text: "Easy to follow; ideas are sequenced logically and linking is well managed, with occasional lapses. Paragraphs are used well." },
      { band: 7, text: "Logically organised with clear progression; each paragraph has one central topic. A range of linking, including reference and substitution, is used flexibly but with some errors or over/under-use." },
      { band: 6, text: "Clear overall progression, but linking within or between sentences is mechanical or faulty, referencing lacks flexibility, and the central topic of a paragraph is not always clear." },
      { band: 5, text: "Some organisation but not fully logical; sentences are not smoothly linked; linkers are limited or over-used; referencing is weak; paragraphing may be poor or missing." },
      { band: 4, text: "Ideas are present but not arranged coherently; no clear progression; basic linkers used inaccurately or repetitively; paragraphing absent or confusing." },
      { band: 3, text: "Ideas are not organised logically; linkers, if any, are very basic or used wrongly, so the argument is very hard to follow." },
      { band: 2, text: "Very little control of organisation; linking is minimal and often meaningless." },
      { band: 1, text: "No organisation is shown; the message cannot be followed." },
      { band: 0, text: "Nothing to assess." },
    ],
    lr: [
      { band: 9, text: "Vocabulary is wide, precise and completely natural throughout; sophisticated control of collocation, register and idiom. Spelling or word-form slips are extremely rare." },
      { band: 8, text: "A wide, flexible range that conveys precise meanings, with skilful use of less common and idiomatic items; only occasional slips in word choice, collocation, spelling or word form." },
      { band: 7, text: "Enough range for some flexibility and precision; some less common items, awareness of style and collocation, with some inappropriate choices and a few spelling or word-form errors." },
      { band: 6, text: "Adequate and appropriate vocabulary; meaning is clear despite a fairly restricted range or imprecise word choice. A writer who takes risks shows more range but more errors." },
      { band: 5, text: "Limited but just adequate vocabulary; simple words may be accurate, but there is little variety, frequent poor word choices and noticeable spelling or word-form errors." },
      { band: 4, text: "Basic, repetitive vocabulary, or memorised phrases used where they do not fit; errors may block meaning." },
      { band: 3, text: "Very limited vocabulary with very little control of word formation or spelling; errors often distort the meaning." },
      { band: 2, text: "An extremely limited range; almost no control of word formation or spelling." },
      { band: 1, text: "Only a few isolated words can be used." },
      { band: 0, text: "Nothing to assess." },
    ],
    gra: [
      { band: 9, text: "A wide range of structures used with complete flexibility and control; grammar and punctuation are appropriate throughout, with extremely rare minor slips." },
      { band: 8, text: "A wide range used flexibly and accurately; most sentences are error-free and punctuation is well managed; occasional unsystematic slips only." },
      { band: 7, text: "A variety of complex structures used with some flexibility and accuracy; error-free sentences are frequent and errors do not block meaning." },
      { band: 6, text: "A mix of simple and complex sentences with limited flexibility; complex structures are less accurate than simple ones; errors rarely block meaning." },
      { band: 5, text: "A limited, repetitive range; complex sentences are attempted but often faulty; errors may be frequent and cause difficulty; punctuation may be faulty." },
      { band: 4, text: "A very limited range, mostly simple sentences with few subordinate clauses; errors are frequent and may block meaning." },
      { band: 3, text: "Sentence forms are tried but errors in grammar and punctuation are everywhere and often block the meaning." },
      { band: 2, text: "Almost no sentence forms are used correctly except in memorised phrases." },
      { band: 1, text: "No rateable sentences, only isolated words." },
      { band: 0, text: "Nothing to assess." },
    ],
  },
};

/** Hard rules examiners apply. Used in the guide and the marker prompt. */
export const EXAMINER_RULES: Record<TaskNo, string[]> = {
  1: [
    "Minimum 150 words in about 20 minutes. There is no fixed word-count penalty, but a short answer usually cannot cover the key features, so Task Achievement falls; 20 words or fewer is Band 1.",
    "An overview (the 2–3 most important features: main trends, biggest differences, stages) is required for Band 7+ in Task Achievement. Without a clear overview Task Achievement is normally 5, at most 6.",
    "Select, don't list: a report that mentions every number mechanically without grouping or comparing is Band 5–6 for Task Achievement.",
    "Data must be accurate. Wrong figures, wrong units, wrong time periods or misreading the trend lower Task Achievement.",
    "No opinions, reasons or speculation beyond the visual. No conclusion that adds personal views. Bullet points or notes instead of paragraphs lower Task Achievement.",
    "Copying the task wording in the introduction does not count towards the word count and shows weak paraphrase (Lexical Resource).",
    "Processes: describe every stage in order, with a clear start and end, usually with the passive. Maps: describe the main changes and what stayed the same, with accurate location language.",
  ],
  2: [
    "Minimum 250 words in about 40 minutes; Task 2 counts twice as much as Task 1 in the Writing score. A short answer usually cannot develop its ideas, so Task Response falls; 20 words or fewer is Band 1.",
    "Answer every part of the question. A two-part question has two questions; a 'discuss both views' question needs both views AND your own opinion; 'do the advantages outweigh the disadvantages' needs a judgement.",
    "Position: state it clearly in the introduction, keep it the same in every paragraph, and confirm it in the conclusion. A changing or unclear position limits Task Response to 5–6.",
    "One central idea per body paragraph, extended deeply: topic sentence → explanation (why/how) → specific example or consequence → link back to the question. Many shallow ideas score lower than two deep ones.",
    "Off-topic or partly off-topic answers (e.g. writing about 'technology' when the question is about 'online learning for adults') lower Task Response sharply.",
    "Memorised template sentences that do not fit the question are ignored and can lower Lexical Resource. Over-using linking words ('Moreover… Furthermore… In addition…') at the start of every sentence is mechanical cohesion (Band 6).",
    "Write in full paragraphs, no bullet points or headings, in a formal academic tone.",
  ],
};

/** Why a band is not higher: the features that most often hold learners back. Fed to the marker as calibration. */
export const CALIBRATION = [
  "Band 9 is rare but possible: award it when the feature is fully and consistently present, with errors extremely rare. If the only weaknesses you can find are one or two debatable or very minor slips, that criterion is Band 9, not 8. Give 8 (not 9) when there are several small slips or a clear, if minor, weakness.",
  "Do not count correct usage as an error: singular 'they' after 'a child' or 'a person', British or American spelling, a conclusion that restates the position in new words, and the use of 'I' in an opinion essay are all correct.",
  "Short responses: judge each criterion on what is there. Only 20 words or fewer, or a response wholly unrelated to the task, is Band 1. A response of about 50–100 words in Task 1 (100–150 in Task 2) that is on the topic usually gets Band 3–4 for Task Achievement/Response, while Lexical Resource and Grammar are judged on the language actually shown (often Band 3–5); do not give Band 1 just because the response is under length.",
  "Our accuracy checks found that scripts in the Band 3–6 range are easily marked one band too high. For each criterion, read the description of the band BELOW your first choice: if its key features (for example 'frequent errors', 'limited range', 'ideas not developed') describe the script, give the lower band. Do not raise a band because the script has no serious problems; raise it only when the positive features of the higher band are clearly there.",
  "Error frequency for Grammatical Range and Accuracy: errors in most sentences, some making meaning hard to follow = 4; errors in most sentences but meaning usually clear, few correct complex sentences = 5; frequent errors but a good number of correct sentences, some complex ones correct = 6; most sentences error-free, a few errors = 7; in a 300-word essay two or three small slips still fit 8. Apply the same idea to word choice and spelling for Lexical Resource.",
  "Length: a Task 2 essay under 250 words (Task 1 under 150) is under length. It is penalised under Task Response/Achievement, which then normally cannot be above 5 unless the essay is only a few words short.",
  "Use best fit across the description of each band. A clear limiting feature (e.g. no overview in Task 1, an unclear position in Task 2, mechanical linkers) holds that criterion at the band where the feature is described.",
  "Typical Band 4 essay: a position that is unclear or only appears at the end; ideas listed with little or no support, some irrelevant; basic linkers repeated (Firstly, Also, In addition); basic, repetitive vocabulary; errors in most sentences (verb forms, agreement, word order), and some sentences are hard to understand.",
  "Typical Band 5 essay: a position is given but development is thin, general or repetitive; organisation is visible but linking is limited or over-used; vocabulary is limited, with noticeable word-choice and word-form errors; errors appear in most complex sentences and many simple ones, though the meaning is usually clear.",
  "Typical Band 6 essay: clear position, ideas relevant but some under-developed or general; linkers mechanical ('Firstly', 'Moreover'); vocabulary adequate with some wrong collocations; mix of simple and complex sentences with frequent errors in articles, plurals and agreement.",
  "Typical Band 7 essay: clear position throughout; each body paragraph has a central idea that is extended, though support may over-generalise; good range of linkers with some over-use; some less common vocabulary with a few collocation slips; frequent error-free complex sentences.",
  "Typical Band 8 essay: fully relevant, well-extended ideas with specific support; paragraphing and cohesion well managed; wide, precise vocabulary with occasional slips; majority of sentences error-free.",
  "Common errors of Vietnamese learners to watch for: missing articles (a/the) and plural -s, subject–verb agreement, tense consistency, 'there is/are' + extra verb, wrong word form (economic/economical, benefit/beneficial), 'make sb to do', comma splices, run-on sentences, 'In my opinion, I think', overused phrases ('nowadays', 'play an important role', 'a double-edged sword').",
];

/** Teaching notes: how to think, plan and build a paragraph. Shown on the guide. */
export const PARAGRAPH_METHOD = [
  { step: "Point", text: "One topic sentence that states the paragraph's single main idea and answers the question directly." },
  { step: "Explain", text: "Say why or how it is true. Go one level deeper: ask 'why?' about your own sentence and answer it." },
  { step: "Example", text: "Make it concrete: a specific, believable situation, a group of people, a typical result. Specific beats general." },
  { step: "Result", text: "Show the consequence or the bigger picture. What happens because of this?" },
  { step: "Link", text: "Tie the idea back to the question and your position (not a copy of the topic sentence)." },
];

export const THINKING_STEPS = [
  "Underline the topic, the specific focus and the instruction words. Write the exact question you must answer in your own words.",
  "Decide your answer first (your position) in one sentence. Every paragraph must serve it.",
  "Choose your two strongest reasons, not your five weakest. Each reason becomes one body paragraph.",
  "Test each idea with 'So what?' and 'Why?' twice. If you can't go two levels deeper, choose another idea.",
  "Plan a specific example for each paragraph before you write a word.",
];
