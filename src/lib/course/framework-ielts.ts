/**
 * Aenglish Academic IELTS courses: Band 5–7, Band 7–8 and Band 8+ (owner's levels, Dec 2026).
 * Same unit shape as Core English (nine parts, 12 units, a review after units 6 and 12, an end-of-course test),
 * but every part is built on the Academic IELTS test: each unit trains one Reading question type, one Listening
 * part, one Writing task type and one Speaking part, and links to the matching chapters of the Academic IELTS
 * books and to a passage or part of the practice tests (src/lib/course/band9.ts).
 * 16 weeks: week 1 is the Starter unit (the grammar map and how to use the Grammar and Vocabulary books), then one unit a week
 * (two 2-hour classes + about 4 hours online), with a review after units 6 and 12 and an end-of-course test.
 * From unit 1 on, every unit names one Grammar book chapter and one Vocabulary book chapter for self-study (see ielts-language.ts).
 */
import type { LevelPlan } from "./framework";

export const IELTS_FRAMEWORK: LevelPlan[] = [
  {
    code: "I5",
    name: "Band 5–7",
    ielts: "from about 5.0–5.5 to 6.5–7.0",
    hours: "64 class hours (32 classes of 2 hours) + about 55 hours online",
    newWords: "about 1,200 topic words and collocations for the 12 IELTS topics",
    readingWords: "About 700–800 words, the length of an IELTS Passage 1, one passage per unit",
    listening: "the real test's pace, played once: conversations about 150 and talks or lectures about 140 words a minute",
    writing: "Task 1 at 170–190 words and Task 2 at 260–290 words, Band 6.5–7 models",
    speaking: "all three parts with reasons, examples and a clear 2-minute long turn",
    aim: "Learn how every part of the Academic test works and build the accuracy and range to move from Band 5 to Band 7.",
    starter: { no: 0, title: "The language toolkit", theme: "Learning grammar and vocabulary", grammar: "the grammar map: word classes, phrases, clauses, the four sentence types and punctuation (Grammar book, Parts A to F)", vocab: "how to use the Vocabulary book: word families, collocation, register, a word notebook", skills: "how the course and the two language books work together; a starter check", pron: "word stress and word class", ielts: "Grammar and Vocabulary books · Reading TFNG · Listening Part 3 · Task 2 discuss both views · Speaking Part 2" },
    units: [
      { no: 1, title: "How IELTS works", theme: "Education and learning", grammar: "present simple and present perfect for facts and change", vocab: "schools, study and learning", skills: "the four papers, the band descriptors, a study plan", pron: "word stress in academic words", ielts: "Reading TFNG · Listening Part 1 · Task 2 opinion · Speaking Part 1" },
      { no: 2, title: "Cities and the way we live", theme: "Urban life", grammar: "comparatives, superlatives and as … as", vocab: "city life, housing and transport", skills: "compare data; describe a place", pron: "weak forms of than, as and a", ielts: "Reading headings · Listening Part 2 map · Task 1 bar chart · Speaking Part 2" },
      { no: 3, title: "What we eat", theme: "Food and health", grammar: "countable and uncountable nouns; quantifiers", vocab: "diet, nutrition and fitness", skills: "a health report; problem and solution", pron: "final consonants and plural endings", ielts: "Reading sentence completion · Listening Part 1 notes · Task 2 problem-solution · Speaking Part 1" },
      { no: 4, title: "Jobs in a changing world", theme: "Work", grammar: "future forms and predictions (will, be likely to, be set to)", vocab: "jobs, skills and the workplace", skills: "forecasts; a work discussion", pron: "sentence stress on key words", ielts: "Reading multiple choice · Listening Part 3 · Task 1 line graph with a forecast · Speaking Part 3" },
      { no: 5, title: "From waste to resource", theme: "Environment", grammar: "the passive in processes", vocab: "waste, recycling and process verbs", skills: "describe a process; a recycling talk", pron: "-ed endings /t/, /d/, /ɪd/", ielts: "Reading summary completion · Listening Part 2 flow chart · Task 1 process · Speaking Part 2" },
      { no: 6, title: "Living with technology", theme: "Technology", grammar: "defining and non-defining relative clauses", vocab: "devices, the internet and innovation", skills: "a tech article; weigh benefits and drawbacks", pron: "pausing around relative clauses", ielts: "Reading matching information · Listening Part 3 · Task 2 advantages and disadvantages · Speaking Part 1" },
      { no: 7, title: "Families across generations", theme: "Family and ageing", grammar: "used to, would and the past simple for past habits", vocab: "family, childhood and old age", skills: "compare past and present; describe a person", pron: "used to /juːstə/ and weak forms", ielts: "Reading Yes, No, Not Given · Listening Part 1 · Task 1 pie charts · Speaking Part 2" },
      { no: 8, title: "Travel and its costs", theme: "Tourism", grammar: "first and second conditionals", vocab: "travel, tourism and its effects", skills: "a guided tour; discuss two views", pron: "contractions: I'd, you'll, it'd", ielts: "Reading matching features · Listening Part 2 talk · Task 2 discuss both views · Speaking Part 2" },
      { no: 9, title: "Powering the future", theme: "Energy", grammar: "reason, result and contrast clauses", vocab: "energy sources and cause and effect", skills: "a lecture; explain causes and effects", pron: "intonation in lists", ielts: "Reading diagram labelling · Listening Part 4 · Task 2 causes and solutions · Speaking Part 3" },
      { no: 10, title: "News in our pockets", theme: "Media", grammar: "that-clauses and reporting verbs", vocab: "news, social media and trust", skills: "a media survey; a two-part essay", pron: "rising and falling intonation in questions", ielts: "Reading TFNG and headings · Listening Part 3 · Task 2 two-part question · Speaking Part 1" },
      { no: 11, title: "Keeping traditions alive", theme: "Culture and heritage", grammar: "noun phrases with pre- and post-modifiers", vocab: "culture, heritage and the arts", skills: "compare two maps; describe a tradition", pron: "linking a consonant to a vowel", ielts: "Reading multiple choice and summary · Listening Part 4 · Task 1 maps · Speaking Part 2" },
      { no: 12, title: "Ready for Band 7", theme: "Government and public money", grammar: "sentence accuracy: fragments, run-ons and commas", vocab: "public spending and priorities", skills: "a timed passage, a timed essay, a full speaking test", pron: "rhythm and pausing in a long answer", ielts: "Full practice: Reading passage, Listening Part 4, Task 1 line, Task 2 opinion, Speaking Parts 1–3" },
    ],
  },
  {
    code: "I7",
    name: "Band 7–8",
    ielts: "from about 6.5–7.0 to 7.5–8.0",
    hours: "64 class hours (32 classes of 2 hours) + about 65 hours online",
    newWords: "about 1,000 less common words, collocations and precise synonyms",
    readingWords: "800–1,000 words, Passage 2 and 3 level",
    listening: "the real test's pace, played once: conversations about 150 and talks or lectures about 140 words a minute",
    writing: "Task 1 at 170–200 words and Task 2 at 270–320 words, Band 7.5–8 models",
    speaking: "extended, precise answers with less common vocabulary and few errors",
    aim: "Move from a good Band 7 to Band 8: precision in reading and listening, range and control in writing and speaking.",
    starter: { no: 0, title: "The language toolkit", theme: "How words and sentences work", grammar: "the grammar map: word classes, phrases, clauses, the four sentence types and punctuation (Grammar book, Parts A to F)", vocab: "how to use the Vocabulary book: word families, collocation, register, paraphrase", skills: "reading sentence structure; a starter check", pron: "stress in word families and long noun phrases", ielts: "Grammar and Vocabulary books · Reading headings and YNNG · Listening Part 4 · Task 2 discuss both views · Speaking Part 2" },
    units: [
      { no: 1, title: "Precision with numbers", theme: "Population and ageing", grammar: "prepositions and approximation for data", vocab: "verbs and nouns of change; ageing societies", skills: "describe trends exactly; a demography lecture", pron: "stress on numbers and contrasts", ielts: "Reading TFNG precision · Listening Part 4 · Task 1 line graph · Speaking Part 1" },
      { no: 2, title: "Planning better cities", theme: "Urban planning", grammar: "participle phrases (-ing and -ed)", vocab: "planning, housing and infrastructure", skills: "compare plans; describe a building", pron: "chunking long sentences", ielts: "Reading headings · Listening Part 2 plan · Task 1 two maps · Speaking Part 2" },
      { no: 3, title: "Science and the public", theme: "Science and society", grammar: "stating and hedging a position", vocab: "research, evidence and public opinion", skills: "a seminar; balance two views", pron: "intonation for opinions and hedges", ielts: "Reading Yes, No, Not Given · Listening Part 3 · Task 2 discuss both views · Speaking Part 3" },
      { no: 4, title: "Paying for health", theme: "Health and public services", grammar: "mixed conditionals", vocab: "healthcare, policy and prevention", skills: "a policy debate; problem and solution", pron: "contrastive stress", ielts: "Reading summary with a word list · Listening Part 3 matching · Task 2 problem-solution · Speaking Part 3" },
      { no: 5, title: "Water and the planet", theme: "Natural resources", grammar: "nominalisation and noun phrases", vocab: "water, climate and resources", skills: "a natural process; an environment lecture", pron: "stress shift in word families", ielts: "Reading matching information · Listening Part 4 · Task 1 natural process · Speaking Part 2" },
      { no: 6, title: "Languages and identity", theme: "Language and culture", grammar: "cleft sentences for emphasis", vocab: "language, identity and culture", skills: "an essay on language; describe a skill", pron: "emphasis in cleft sentences", ielts: "Reading multiple choice and inference · Listening Part 3 · Task 2 opinion · Speaking Part 2" },
      { no: 7, title: "How we spend", theme: "Consumers and the economy", grammar: "advanced comparison and proportion", vocab: "money, shopping and consumer habits", skills: "two charts together; a market talk", pron: "saying percentages and fractions", ielts: "Reading matching features · Listening Part 2 · Task 1 mixed charts · Speaking Part 1" },
      { no: 8, title: "What schools are for", theme: "Education policy", grammar: "linking adverbials and their punctuation", vocab: "education, assessment and skills", skills: "follow an argument; does it outweigh?", pron: "pausing at linkers", ielts: "Reading argument (Passage 3) · Listening Part 4 · Task 2 advantages outweigh · Speaking Part 3" },
      { no: 9, title: "Who can you trust?", theme: "Media and information", grammar: "that-clauses, wh-clauses and whether", vocab: "media, sources and misinformation", skills: "paraphrase precisely; a two-part essay", pron: "intonation in indirect questions", ielts: "Reading paraphrase, TFNG and headings · Listening Part 3 · Task 2 two-part · Speaking Part 2" },
      { no: 10, title: "Tourism and heritage", theme: "Travel and culture", grammar: "relative clauses with prepositions; whose, which", vocab: "tourism, heritage and conservation", skills: "a table of data; a fast conversation", pron: "linking and elision", ielts: "Reading flow chart and diagram · Listening Part 1 at speed · Task 1 table · Speaking Part 2" },
      { no: 11, title: "Work and automation", theme: "The future of work", grammar: "future continuous and future perfect; modals of prediction", vocab: "automation, careers and skills", skills: "a full Passage 3; a lecture on jobs", pron: "weak forms of modals", ielts: "Reading Passage 3 · Listening Part 4 · Task 1 forecast · Speaking Part 3" },
      { no: 12, title: "Ready for Band 8", theme: "Society and public priorities", grammar: "accuracy at Band 8: commas, fragments and run-ons", vocab: "government, policy and priorities", skills: "a timed passage, a timed essay, a full speaking test", pron: "fluency and self-correction", ielts: "Full practice: Reading Passage 3, Listening Part 4, Task 1 and Task 2, Speaking Parts 1–3" },
    ],
  },
  {
    code: "I8",
    name: "Band 8+",
    ielts: "from about 7.5 to 8.5–9.0",
    hours: "64 class hours (32 classes of 2 hours) + about 65 hours online",
    newWords: "precise, natural and less common vocabulary; collocation at Band 9",
    readingWords: "950–1,150 words, the hardest Passage 3 level",
    listening: "the real test's pace, played once: conversations about 150 and talks or lectures about 140 words a minute",
    writing: "Task 1 at 180–200 words and Task 2 at 280–330 words, Band 9 models and self-editing",
    speaking: "natural, precise and nuanced answers at examiner level",
    aim: "Close the last gaps to Band 8.5–9: remove the errors that cost Band 9 and show full range, precision and control in all four skills.",
    starter: { no: 0, title: "The language toolkit", theme: "Precision, accuracy and editing", grammar: "the grammar map: word classes, phrases, clauses, the four sentence types and punctuation (Grammar book, Parts A to F), used for editing", vocab: "how to use the Vocabulary book: precise collocation, register, checking usage", skills: "an error profile and targeted editing; a starter check", pron: "focus and contrast in long sentences", ielts: "Grammar and Vocabulary books · Reading inference and YNNG · Listening Part 3 · Task 2 discuss both views · Speaking Part 2" },
    units: [
      { no: 1, title: "What Band 9 really means", theme: "Talent and expertise", grammar: "range and accuracy from Band 7 to Band 9", vocab: "what examiners reward; register", skills: "read the band descriptors; analyse a Band 9 answer", pron: "features of natural connected speech", ielts: "Reading TFNG traps · Listening Part 4 · Task 2 opinion · Speaking Part 1" },
      { no: 2, title: "The data behind the headlines", theme: "Food systems", grammar: "the grammar of a Band 9 report", vocab: "food production, supply and change", skills: "select key features; a statistics lecture", pron: "numbers and fractions in fluent speech", ielts: "Reading Passage 3 YNNG · Listening Part 4 · Task 1 mixed data · Speaking Part 2" },
      { no: 3, title: "Smart cities", theme: "Cities and technology", grammar: "participle and reduced relative clauses", vocab: "urban technology and planning", skills: "a dense text; two complex maps", pron: "rhythm in long noun phrases", ielts: "Reading headings in dense text · Listening Part 2 plan · Task 1 maps · Speaking Part 3" },
      { no: 4, title: "The ethics of innovation", theme: "Science and ethics", grammar: "hedging and stance at expert level", vocab: "ethics, risk and responsibility", skills: "a seminar; a complex opinion question", pron: "tone and attitude", ielts: "Reading argument and YNNG · Listening Part 3 · Task 2 discuss both views and give an opinion · Speaking Part 3" },
      { no: 5, title: "Climate and responsibility", theme: "Climate", grammar: "nominalisation for academic style", vocab: "climate, adaptation and policy", skills: "a research article; causes and solutions", pron: "stress in complex noun phrases", ielts: "Reading matching information · Listening Part 4 · Task 2 problem-solution · Speaking Part 2" },
      { no: 6, title: "Minds and behaviour", theme: "Psychology", grammar: "inversion and cleft sentences for emphasis", vocab: "behaviour, motivation and character", skills: "inference questions; describe a person", pron: "emphatic stress", ielts: "Reading multiple choice inference · Listening Part 3 · Task 2 two-part · Speaking Part 2" },
      { no: 7, title: "Heritage in a global age", theme: "Culture and tourism", grammar: "complex relative clauses", vocab: "heritage, identity and globalisation", skills: "a manufacturing process; a museum talk", pron: "linking and assimilation", ielts: "Reading matching features · Listening Part 2 · Task 1 process · Speaking Part 1" },
      { no: 8, title: "Work, value and wellbeing", theme: "Work and wellbeing", grammar: "inverted and implied conditionals", vocab: "wellbeing, productivity and value", skills: "a flow chart; do the advantages outweigh?", pron: "weak forms in conditional speech", ielts: "Reading summary and flow chart · Listening Part 3 · Task 2 advantages outweigh · Speaking Part 3" },
      { no: 9, title: "Language and persuasion", theme: "Communication", grammar: "cohesion beyond linking words", vocab: "persuasion, register and discourse markers", skills: "follow a complex argument; a persuasive talk", pron: "discourse markers in speech", ielts: "Reading Passage 3 argument · Listening Part 4 · Task 2 opinion · Speaking Part 3" },
      { no: 10, title: "Energy transitions", theme: "Energy", grammar: "precise comparison and degree", vocab: "energy, efficiency and transition", skills: "a table and a line graph together; a lecture", pron: "contrastive stress in comparisons", ielts: "Reading diagram and short answers · Listening Part 4 · Task 1 table and line graph · Speaking Part 2" },
      { no: 11, title: "Learning for a lifetime", theme: "Education and ageing", grammar: "punctuation in complex sentences", vocab: "lifelong learning and ageing", skills: "a full Passage 3; a full Part 3", pron: "pausing and pitch in long sentences", ielts: "Reading Passage 3 · Listening Part 3 · Task 1 pie charts · Speaking Parts 1–3" },
      { no: 12, title: "Band 9 under exam conditions", theme: "Government and public spending", grammar: "editing for Band 9: fragments, run-ons and small slips", vocab: "public policy and priorities", skills: "a timed passage, two timed tasks, a full speaking test, self-editing", pron: "final fluency check", ielts: "Full practice at Band 9: Reading, Listening, Task 1, Task 2, Speaking Parts 1–3" },
    ],
  },
];
