/**
 * The standards every course aim and assessment form is measured against, in our own short words:
 * - CEFR can-do statements by level and skill (after the Council of Europe's self-assessment grid);
 * - the public Academic IELTS band descriptors (Writing Task 1/Task 2, Speaking), bands 5 to 9;
 * - the Cambridge English assessment scales for B2 First, C1 Advanced and C2 Proficiency at the pass level.
 * Paraphrased, never copied, so teachers can read one line and know what "met" looks like.
 */
import type { Level } from "./types";

export type Cefr = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export type CefrSkill = "Listening" | "Reading" | "Speaking" | "Writing" | "Language";

export const CEFR: Record<Cefr, Record<CefrSkill, string>> = {
  A1: {
    Listening: "Understands familiar words and very simple phrases about themselves, family and surroundings when people speak slowly and clearly.",
    Reading: "Understands familiar names, words and very simple sentences on notices, posters and short messages.",
    Speaking: "Asks and answers simple questions on very familiar topics, if the other person speaks slowly and helps.",
    Writing: "Writes short, simple sentences and fills in forms with personal details.",
    Language: "Uses a small set of words and simple sentence patterns learnt by heart.",
  },
  A2: {
    Listening: "Understands common words and phrases about everyday needs and the main point of short, clear messages.",
    Reading: "Reads very short, simple texts and finds predictable information in everyday material such as menus, ads and timetables.",
    Speaking: "Takes part in short routine exchanges and describes family, daily routine and past experiences in simple terms.",
    Writing: "Writes short notes and messages, and simple sentences joined with and, but and because.",
    Language: "Uses basic sentence patterns and everyday words correctly, with some systematic basic mistakes.",
  },
  B1: {
    Listening: "Understands the main points of clear standard speech on familiar matters at school, work and in free time.",
    Reading: "Understands texts in everyday language and descriptions of events, feelings and wishes.",
    Speaking: "Deals with most everyday situations, describes experiences and gives short reasons and explanations for opinions and plans.",
    Writing: "Writes simple connected text on familiar topics and messages that describe experiences and impressions.",
    Language: "Uses a reasonable range of frequent words and structures accurately enough in familiar situations.",
  },
  B2: {
    Listening: "Follows extended speech and lines of argument on familiar topics, and most news and films in standard English.",
    Reading: "Reads articles and reports on current issues in which writers take a position, with a large reading vocabulary.",
    Speaking: "Speaks with fluency and spontaneity, gives clear detailed descriptions and explains a viewpoint with advantages and disadvantages.",
    Writing: "Writes clear, detailed text on a wide range of subjects, including essays and reports that give reasons for and against a view.",
    Language: "Good grammatical control: errors are rare and do not cause misunderstanding; varies words to avoid repetition.",
  },
  C1: {
    Listening: "Understands extended speech even when it is not clearly structured and links between ideas are only implied.",
    Reading: "Understands long, complex factual and literary texts and specialised articles, noticing differences of style.",
    Speaking: "Expresses ideas fluently and spontaneously without obvious searching for words, for social, academic and professional purposes.",
    Writing: "Writes clear, well-structured text on complex subjects, develops points at length and chooses a style for the reader.",
    Language: "Consistently high accuracy and a broad vocabulary including idiomatic language; errors are rare and hard to spot.",
  },
  C2: {
    Listening: "Understands any spoken English, live or recorded, even at fast natural speed, given a little time to get used to the accent.",
    Reading: "Reads with ease almost all forms of written English, including abstract and structurally complex texts.",
    Speaking: "Takes part in any conversation with ease, expresses fine shades of meaning precisely and rephrases around a difficulty smoothly.",
    Writing: "Writes clear, smoothly flowing text in the right style, with an effective logical structure that helps the reader.",
    Language: "Keeps control of complex language at all times; wide, precise vocabulary including idiom and connotation.",
  },
};

export type IeltsCriterion = "TA" | "TR" | "CC" | "LR" | "GRA" | "FC" | "SLR" | "SGRA" | "P";
export const IELTS_CRITERION_NAME: Record<IeltsCriterion, string> = {
  TA: "Task Achievement (Task 1)",
  TR: "Task Response (Task 2)",
  CC: "Coherence and Cohesion",
  LR: "Lexical Resource",
  GRA: "Grammatical Range and Accuracy",
  FC: "Fluency and Coherence",
  SLR: "Lexical Resource",
  SGRA: "Grammatical Range and Accuracy",
  P: "Pronunciation",
};
export type Band = 5 | 6 | 7 | 8 | 9;

/** Academic IELTS public band descriptors, short paraphrase (Writing: TA, TR, CC, LR, GRA; Speaking: FC, SLR, SGRA, P). */
export const IELTS_BANDS: Record<IeltsCriterion, Record<Band, string>> = {
  TA: {
    5: "Reports detail mechanically with no clear overview; key features are not fully covered.",
    6: "Selects and reports key features; an overview is attempted; some details may be irrelevant or inaccurate.",
    7: "A clear overview of the main trends, differences or stages; key features clearly presented and highlighted.",
    8: "Covers all requirements; key features clearly presented, highlighted and illustrated with data.",
    9: "Fully satisfies all requirements of the task; a fully developed response.",
  },
  TR: {
    5: "Answers the task only in part; the position is not always clear; main ideas are limited and not well developed.",
    6: "Answers all parts, some more fully than others; a relevant position; some ideas under-developed or unclear.",
    7: "Answers all parts; a clear position throughout; main ideas extended and supported, though some may over-generalise.",
    8: "Answers all parts well; a well-developed response with relevant, extended and supported ideas.",
    9: "Fully answers all parts; a fully developed position with fully extended, well-supported ideas.",
  },
  CC: {
    5: "Some organisation but not wholly logical; linkers too few, wrong or over-used; paragraphing may be weak.",
    6: "Coherent with clear overall progression; linkers used well but some are faulty or mechanical; referencing not always clear.",
    7: "Logical organisation and clear progression; a range of linkers with some under- or over-use; one clear central idea per paragraph.",
    8: "Ideas sequenced logically; all aspects of cohesion managed well; paragraphs used well.",
    9: "Cohesion is so natural it attracts no attention; skilful paragraphing.",
  },
  LR: {
    5: "A limited range, just enough for the task; noticeable spelling or word-form errors that may cause difficulty.",
    6: "An adequate range; tries less common words with some inaccuracy; errors do not stop communication.",
    7: "Enough range for flexibility and precision; less common words used with awareness of style and collocation; occasional errors.",
    8: "A wide range used fluently and flexibly for precise meaning; skilful use of uncommon words; rare errors.",
    9: "A wide range with very natural and sophisticated control; only rare minor slips.",
  },
  GRA: {
    5: "A limited range of structures; complex sentences attempted but less accurate than simple ones; frequent errors.",
    6: "A mix of simple and complex forms; some errors, which rarely reduce communication.",
    7: "A variety of complex structures; many error-free sentences; good control with a few errors.",
    8: "A wide range of structures; most sentences error-free; only very occasional errors.",
    9: "A wide range with full flexibility and accuracy; only rare minor slips.",
  },
  FC: {
    5: "Keeps going, but with repetition, self-correction or slow speech; over-uses some linkers.",
    6: "Willing to speak at length, though coherence slips at times; a range of linkers, not always appropriate.",
    7: "Speaks at length without effort or loss of coherence; some hesitation to find words; flexible linkers and discourse markers.",
    8: "Fluent with only occasional repetition or self-correction; hesitation is about ideas, not language; topics developed coherently.",
    9: "Fluent with rare repetition or self-correction; fully coherent; topics fully and appropriately developed.",
  },
  SLR: {
    5: "Talks about familiar and unfamiliar topics with limited flexibility; paraphrase works only sometimes.",
    6: "Enough vocabulary to discuss topics at length and make the meaning clear despite some wrong choices; paraphrases well.",
    7: "Uses vocabulary flexibly on many topics; some less common and idiomatic items with awareness of style and collocation.",
    8: "A wide resource used readily for precise meaning; less common and idiomatic items used skilfully, with occasional slips.",
    9: "Full flexibility and precision on every topic; idiomatic language used naturally and accurately.",
  },
  SGRA: {
    5: "Basic sentence forms reasonably accurate; few complex structures, which usually contain errors.",
    6: "A mix of simple and complex structures with limited flexibility; frequent mistakes in complex ones rarely cause problems.",
    7: "A range of complex structures used with some flexibility; many error-free sentences, though some mistakes remain.",
    8: "A wide range used flexibly; most sentences error-free; only occasional, non-systematic errors.",
    9: "A full range used naturally and appropriately; consistently accurate apart from native-speaker-like slips.",
  },
  P: {
    5: "Some features of Band 6 but not all; mispronunciation sometimes makes the listener work harder.",
    6: "A range of features with mixed control; generally understood, though some sounds or words are mispronounced.",
    7: "All the positive features of Band 6 and some of Band 8: stress and intonation mostly help the meaning.",
    8: "A wide range of features used flexibly with only occasional lapses; easy to understand throughout; accent has little effect.",
    9: "A full range of features used with precision and subtlety; effortless to understand.",
  },
};

export type CamExam = "A2 Key" | "B1 Preliminary" | "B2 First" | "C1 Advanced" | "C2 Proficiency";
/** Cambridge English assessment scales at the pass level of each exam, short paraphrase. */
export const CAMBRIDGE: Record<CamExam, { writing: [string, string][]; speaking: [string, string][] }> = {
  "A2 Key": {
    writing: [
      ["Content", "All content is relevant; the reader is on the whole informed (all three points in the Part 6 message; a story that follows the pictures in Part 7)."],
      ["Organisation", "The text is connected, using basic, high-frequency linking words (and, but, because, then)."],
      ["Language", "Everyday vocabulary used appropriately; simple grammatical forms with a good degree of control; errors do not stop the reader understanding."],
    ],
    speaking: [
      ["Grammar and Vocabulary", "Good control of simple grammatical forms; suitable vocabulary to talk about everyday situations."],
      ["Pronunciation", "Mostly intelligible, with some control of word stress and sounds."],
      ["Interactive Communication", "Keeps simple exchanges going, asks and answers questions, and needs only a little prompting and support."],
    ],
  },
  "B1 Preliminary": {
    writing: [
      ["Content", "All content is relevant; the reader is fully informed (all four notes in the Part 1 email)."],
      ["Communicative Achievement", "Uses the conventions of the task (email, article, story) to hold the reader's attention and communicate straightforward ideas."],
      ["Organisation", "Connected and coherent, using basic linking words and a limited number of cohesive devices."],
      ["Language", "Everyday vocabulary used generally appropriately, with some less common words; simple forms with good control and some complex forms; errors do not get in the way."],
    ],
    speaking: [
      ["Grammar and Vocabulary", "Good control of simple forms and attempts some complex forms; a range of suitable vocabulary on everyday topics."],
      ["Discourse Management", "Produces extended stretches of language despite some hesitation; relevant ideas with little repetition; a range of linking words."],
      ["Pronunciation", "Intelligible; intonation generally suitable; sentence and word stress generally accurate; sounds generally clear."],
      ["Interactive Communication", "Starts and responds suitably, keeps the talk going and needs very little prompting and support."],
    ],
  },
  "B2 First": {
    writing: [
      ["Content", "All content is relevant; the target reader is fully informed."],
      ["Communicative Achievement", "Uses the conventions of the task (email, essay, article, review, report) to hold the reader's attention and communicate straightforward and some complex ideas."],
      ["Organisation", "Well organised and coherent, with a variety of linking words and cohesive devices."],
      ["Language", "A range of everyday and some less common words; simple and complex forms with good control; errors do not get in the way."],
    ],
    speaking: [
      ["Grammar and Vocabulary", "Good control of simple and some complex forms; a range of suitable words on familiar and unfamiliar topics."],
      ["Discourse Management", "Extended stretches with little hesitation; relevant ideas, clearly organised, with a range of linking devices."],
      ["Pronunciation", "Easy to understand; intonation suits the meaning; word and sentence stress accurate; sounds clear."],
      ["Interactive Communication", "Starts and responds well, links to what the partner says, keeps the talk going and works towards an outcome."],
    ],
  },
  "C1 Advanced": {
    writing: [
      ["Content", "All content is relevant; the target reader is fully informed."],
      ["Communicative Achievement", "Uses the conventions of the task effectively to hold the reader's attention and communicate straightforward and complex ideas."],
      ["Organisation", "Well organised and coherent, using a variety of cohesive devices and organisational patterns to good effect."],
      ["Language", "A range of vocabulary, including less common words, used precisely; a wide range of forms with control and flexibility; only occasional errors."],
    ],
    speaking: [
      ["Grammatical Resource", "Good control of a range of simple and complex forms."],
      ["Lexical Resource", "A range of suitable vocabulary to give and exchange views on familiar and unfamiliar topics."],
      ["Discourse Management", "Extended stretches with ease and little hesitation; relevant, coherent and varied ideas; a wide range of cohesive devices."],
      ["Pronunciation", "Clearly understood; intonation used to convey meaning; stress placed accurately."],
      ["Interactive Communication", "Starts and responds with ease, links to others, develops the discussion and negotiates an outcome."],
    ],
  },
  "C2 Proficiency": {
    writing: [
      ["Content", "All content is relevant; the target reader is fully informed."],
      ["Communicative Achievement", "Uses the conventions of the task with flexibility to communicate complex ideas effectively and hold the reader's attention with ease."],
      ["Organisation", "Well organised and coherent, using a wide variety of cohesive devices and organisational patterns with flexibility."],
      ["Language", "A wide range of vocabulary used with fluency, precision, sophistication and style; full control of a wide range of forms; errors are only slips."],
    ],
    speaking: [
      ["Grammatical Resource", "Keeps control of a wide range of complex forms, used with flexibility."],
      ["Lexical Resource", "A wide range of precise vocabulary, including idiomatic language, to give and exchange views on abstract topics."],
      ["Discourse Management", "Extended stretches with fluency and ease; clear, well-organised ideas with a wide range of cohesive devices and markers."],
      ["Pronunciation", "Easy to understand at all times; intonation and stress convey finer shades of meaning."],
      ["Interactive Communication", "Interacts with ease and skill: starts, responds, widens the discussion and negotiates an outcome effectively."],
    ],
  },
};

/** What each course aims at: the CEFR level, the IELTS band (IELTS courses) and the Cambridge exam (Core A2–C2; A1 practises A2 Key formats). */
export type LevelTarget = { cefr: Cefr; entry: string; exit: string; bandLabel?: string; exam?: CamExam; pct: number; bandOptions?: string[] };
export const TARGET: Record<Level, LevelTarget> = {
  A1: { cefr: "A1", entry: "Beginner (no level needed)", exit: "CEFR A1", pct: 70 },
  A2: { cefr: "A2", entry: "CEFR A1", exit: "CEFR A2", exam: "A2 Key", pct: 70 },
  B1: { cefr: "B1", entry: "CEFR A2", exit: "CEFR B1", exam: "B1 Preliminary", pct: 70 },
  B2: { cefr: "B2", entry: "CEFR B1", exit: "CEFR B2", exam: "B2 First", pct: 70 },
  C1: { cefr: "C1", entry: "CEFR B2", exit: "CEFR C1", exam: "C1 Advanced", pct: 70 },
  C2: { cefr: "C2", entry: "CEFR C1", exit: "CEFR C2", exam: "C2 Proficiency", pct: 70 },
  I5: { cefr: "B2", entry: "IELTS 5.0 (CEFR B1)", exit: "IELTS 6.5–7.0 (CEFR B2–C1)", bandLabel: "Band 6.5–7", pct: 65, bandOptions: ["5.0", "5.5", "6.0", "6.5", "7.0", "7.5"] },
  I7: { cefr: "C1", entry: "IELTS 6.5–7.0 (CEFR B2–C1)", exit: "IELTS 7.5–8.0 (CEFR C1)", bandLabel: "Band 7.5–8", pct: 75, bandOptions: ["6.5", "7.0", "7.5", "8.0", "8.5"] },
  I8: { cefr: "C2", entry: "IELTS 7.5–8.0 (CEFR C1)", exit: "IELTS 8.0–9.0 (CEFR C1–C2)", bandLabel: "Band 8–9", pct: 85, bandOptions: ["7.0", "7.5", "8.0", "8.5", "9.0"] },
  // Grade 10 Entrance English: "met" = 8 points out of 10 in the paper (32/40); the course aims at 9+.
  G9: { cefr: "B1", entry: "Grade 9 student at about CEFR A2 (5–7 points in the starter check)", exit: "CEFR B1 and 8 or more points out of 10 in the Hà Nội Grade 10 entrance paper, aiming at 9+", pct: 80 },
};

/**
 * The band that counts as "met" in an IELTS course, rising through the course so the forms track progress:
 * Band 5–7 course: Band 6 in units 1–6 and Review 1, Band 7 from unit 7 to the final test;
 * Band 7–8 course: Band 7, then Band 8; Band 8+ course: Band 8 throughout, with Band 9 as "above".
 * stageNo: the unit number (1–12), 6.5 for Review 1, 12.5 for Review 2 and 13 for the final test.
 */
export function metBand(lv: Level, stageNo = 13): Band {
  const second = stageNo > 6.5;
  if (lv === "I5") return second ? 7 : 6;
  if (lv === "I7") return second ? 8 : 7;
  return 8;
}
export const aboveBand = (lv: Level, stageNo = 13): Band => Math.min(9, metBand(lv, stageNo) + 1) as Band;
export const belowBand = (lv: Level, stageNo = 13): Band => Math.max(5, metBand(lv, stageNo) - 1) as Band;
