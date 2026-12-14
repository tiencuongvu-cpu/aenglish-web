/** Academic IELTS Vocabulary for Writing & Speaking: the full plan of the book. */
import type { BookOutline } from "../types";
import { PART3 } from "./ch24-part3";
import { PART2 } from "./ch23-part2";
import { NATURAL } from "./ch22-natural";
import { CITIES } from "./ch21-cities";
import { CULTURE } from "./ch20-culture";
import { TRAVEL } from "./ch19-travel";
import { MEDIA } from "./ch18-media";
import { TECHNOLOGY } from "./ch17-technology";
import { GOVERNMENT } from "./ch16-government";
import { SOCIETY } from "./ch15-society";
import { WORK } from "./ch14-work";
import { HEALTH } from "./ch13-health";
import { ENERGY } from "./ch12-energy";
import { EDUCATION } from "./ch10-education";
import { EXPLAINING } from "./ch09-explaining";
import { POSITION } from "./ch08-position";
import { PROCESSES_MAPS } from "./ch07-processes-maps";
import { COMPARING } from "./ch06-comparing";
import { DESCRIBING_CHANGE } from "./ch05-describing-change";
import { PARAPHRASING } from "./ch04-paraphrasing";
import { STYLE_PRECISION } from "./ch03-style-precision";
import { WORD_KNOWLEDGE } from "./ch02-word-knowledge";
import { LEXICAL_RESOURCE } from "./ch01-lexical-resource";
import { ENVIRONMENT } from "./ch11-environment";

export const VOCABULARY: BookOutline = {
  book: "vocabulary",
  title: "Academic IELTS Vocabulary",
  short: "Vocabulary",
  back: "Learn the words Band 9 answers really use, and use them precisely.",
  coverFact: ["300", "questions with Band 9 models", "quoted as examples"],
  subtitle: "The words, collocations and phrases Band 9 answers really use, for Writing and Speaking",
  kicker: "IELTS Academic · Writing & Speaking · Bands 6 to 9",
  intro: [
    "Lexical Resource is a quarter of your Writing and Speaking score, and it is not about rare words. Examiners reward vocabulary that is precise, natural and used with the right partners. This book teaches the words and word partnerships that real Band 9 answers use, by taking them straight from the Band 9 models for the 300 questions in Academic IELTS Writing & Speaking.",
    "Part A shows how words work: families, collocation, register, precision and paraphrase. Parts B and C give the language of Task 1 and Task 2. Part D teaches topic vocabulary for the twelve topics that IELTS returns to again and again, always in both a written and a spoken form. Part E is the vocabulary of natural speech.",
    "Every unit starts with a short test, teaches a small set of words in depth, shows them in Band 9 models, warns you about the mistakes Vietnamese learners make most and ends with practice. Answers are in the key at the end of each chapter.",
  ],
  howTo: [
    ["Try it first", "A two-minute task to find out what you already know."],
    ["Key words", "Each word with its word class, a simple English meaning and an example sentence."],
    ["From the Band 9 models", "The words at work in Academic IELTS Writing & Speaking. The code (for example **T2-70 · Model B**) tells you where to read the whole answer."],
    ["Collocations and word families", "The words that go with each key word, and its noun, verb, adjective and adverb forms."],
    ["Choosing the right word", "Near-synonyms side by side, so you use the precise one."],
    ["Speaking: say it naturally", "How the same ideas sound in Speaking, where formal written words can sound stiff."],
    ["Common mistakes", "Errors that hold Vietnamese learners at Band 6, with the correction."],
    ["Practice", "Gap-fills, word forms, collocation choices and paraphrasing. Answers are in the chapter's key."],
  ],
  parts: [
    {
      letter: "A",
      anchor: "part-a",
      title: "How words work",
      blurb: "What examiners reward, and the skills behind a wide, precise vocabulary: word families, collocation, register and paraphrase.",
      chapters: [
        { no: 1, anchor: "ch-1", title: "How Lexical Resource is marked", blurb: "Range, precision, collocation, style and word formation, band by band.", units: [{ code: "V-01", title: "What examiners look for, from Band 6 to Band 9" }, { code: "V-02", title: "Less common words: when they help and when they hurt" }], body: LEXICAL_RESOURCE },
        { no: 2, anchor: "ch-2", title: "Building word knowledge", blurb: "Learning a word properly: its family, its partners and its grammar.", units: [{ code: "V-03", title: "Word families and word formation" }, { code: "V-04", title: "Prefixes and suffixes that build academic words" }, { code: "V-05", title: "Collocation: words that belong together" }, { code: "V-06", title: "Dependent prepositions: responsible for, impact on" }], body: WORD_KNOWLEDGE },
        { no: 3, anchor: "ch-3", title: "Style and precision", blurb: "Choosing the word that says exactly what you mean, in the right register.", units: [{ code: "V-07", title: "Formal and informal: choosing the right register" }, { code: "V-08", title: "Precise verbs instead of get, make, do and have" }, { code: "V-09", title: "Precise adjectives and adverbs instead of good, bad, big and very" }, { code: "V-10", title: "Hedging and boosting: tend to, arguably, undoubtedly" }, { code: "V-11", title: "Abstract nouns for academic writing" }], body: STYLE_PRECISION },
        { no: 4, anchor: "ch-4", title: "Paraphrasing", blurb: "Saying the same thing in new words without changing the meaning.", units: [{ code: "V-12", title: "Synonyms that really match" }, { code: "V-13", title: "Changing the word class" }, { code: "V-14", title: "Paraphrasing the question in your introduction" }], body: PARAPHRASING },
      ],
    },
    {
      letter: "B",
      anchor: "part-b",
      title: "Vocabulary for Writing Task 1",
      blurb: "The language of trends, comparisons, proportions, processes and maps, from 100 Band 9 reports.",
      chapters: [
        { no: 5, anchor: "ch-5", title: "Describing change", blurb: "Rises, falls, peaks and plateaus, with the right degree and speed.", units: [{ code: "V-15", title: "Verbs and nouns of change" }, { code: "V-16", title: "Degree and speed: sharp, steady, slight" }, { code: "V-17", title: "Peaks, plateaus, fluctuations and time phrases" }], body: DESCRIBING_CHANGE },
        { no: 6, anchor: "ch-6", title: "Comparing figures", blurb: "Comparisons, proportions and approximations that stay accurate.", units: [{ code: "V-18", title: "Comparison and contrast" }, { code: "V-19", title: "Proportions, fractions and percentages" }, { code: "V-20", title: "Approximation and ranking" }], body: COMPARING },
        { no: 7, anchor: "ch-7", title: "Processes and maps", blurb: "Sequence, location and development.", units: [{ code: "V-21", title: "Process verbs and sequencing" }, { code: "V-22", title: "Natural cycles and life cycles" }, { code: "V-23", title: "Location, direction and change on maps" }], body: PROCESSES_MAPS },
      ],
    },
    {
      letter: "C",
      anchor: "part-c",
      title: "Vocabulary for Writing Task 2",
      blurb: "The words that do the work of an argument: position, concession, cause, effect, problem, solution and evidence.",
      chapters: [
        { no: 8, anchor: "ch-8", title: "Taking a position", blurb: "Stating, qualifying and defending a view.", units: [{ code: "V-24", title: "Giving and supporting an opinion" }, { code: "V-25", title: "Conceding and rebutting" }, { code: "V-26", title: "Evaluating: advantages, drawbacks and trade-offs" }], body: POSITION },
        { no: 9, anchor: "ch-9", title: "Explaining and proposing", blurb: "Cause, effect, problem, solution and examples.", units: [{ code: "V-27", title: "Cause and effect" }, { code: "V-28", title: "Problems and solutions" }, { code: "V-29", title: "Examples, evidence and generalisation" }], body: EXPLAINING },
      ],
    },
    {
      letter: "D",
      tint: true,
      anchor: "part-d",
      title: "Topic vocabulary",
      blurb: "The twelve IELTS topic areas, each taught for Writing and for Speaking, with every word shown in a Band 9 model.",
      chapters: [
        { no: 10, anchor: "ch-10", title: "Education", blurb: "Schools, universities, skills and lifelong learning.", units: [{ code: "V-30", title: "Schools, teachers and learning" }, { code: "V-31", title: "Universities, skills and careers" }, { code: "V-32", title: "Speaking about your studies" }], body: EDUCATION },
        { no: 11, anchor: "ch-11", title: "The environment", blurb: "Pollution, waste, climate, wildlife and the solutions to them.", units: [{ code: "V-33", title: "Environmental problems: pollution, waste and climate" }, { code: "V-34", title: "Protecting nature: solutions and responsibility" }, { code: "V-35", title: "Speaking about weather, nature and green habits" }], body: ENVIRONMENT },
        { no: 12, anchor: "ch-12", title: "Energy and resources", blurb: "Fossil fuels, renewables, water and food supply.", units: [{ code: "V-36", title: "Energy: sources, supply and efficiency" }, { code: "V-37", title: "Resources: water, food and materials" }], body: ENERGY },
        { no: 13, anchor: "ch-13", title: "Health and food", blurb: "Lifestyle, healthcare, diet and public health.", units: [{ code: "V-38", title: "Lifestyle, diet and fitness" }, { code: "V-39", title: "Healthcare and public health policy" }, { code: "V-40", title: "Speaking about health, food and sport" }], body: HEALTH },
        { no: 14, anchor: "ch-14", title: "Work and the economy", blurb: "Jobs, careers, business and money.", units: [{ code: "V-41", title: "Work, careers and the workplace" }, { code: "V-42", title: "Business, trade and the economy" }, { code: "V-43", title: "Speaking about your work or future job" }], body: WORK },
        { no: 15, anchor: "ch-15", title: "Family and society", blurb: "Families, generations, communities and social change.", units: [{ code: "V-44", title: "Family, children and ageing" }, { code: "V-45", title: "Communities, equality and social change" }, { code: "V-46", title: "Speaking about people in your life" }], body: SOCIETY },
        { no: 16, anchor: "ch-16", title: "Government, law and crime", blurb: "Policy, public spending, crime and punishment.", units: [{ code: "V-47", title: "Government, policy and public spending" }, { code: "V-48", title: "Crime, punishment and the law" }], body: GOVERNMENT },
        { no: 17, anchor: "ch-17", title: "Technology and science", blurb: "Digital life, research and innovation.", units: [{ code: "V-49", title: "Technology, science and innovation" }, { code: "V-50", title: "Speaking about phones, apps and the internet" }], body: TECHNOLOGY },
        { no: 18, anchor: "ch-18", title: "Media and advertising", blurb: "News, social media, advertising and consumers.", units: [{ code: "V-51", title: "News and social media" }, { code: "V-52", title: "Advertising and consumers" }], body: MEDIA },
        { no: 19, anchor: "ch-19", title: "Travel and globalisation", blurb: "Tourism, migration, languages and global culture.", units: [{ code: "V-53", title: "Tourism and its effects" }, { code: "V-54", title: "Globalisation, migration and language" }, { code: "V-55", title: "Speaking about trips and places" }], body: TRAVEL },
        { no: 20, anchor: "ch-20", title: "Culture, arts and sport", blurb: "Heritage, the arts, leisure and sport.", units: [{ code: "V-56", title: "Culture, heritage and the arts" }, { code: "V-57", title: "Sport, leisure and free time" }], body: CULTURE },
        { no: 21, anchor: "ch-21", title: "Cities, housing and transport", blurb: "Urban life, housing, traffic and planning.", units: [{ code: "V-58", title: "Urban growth, housing and planning" }, { code: "V-59", title: "Transport and traffic" }, { code: "V-60", title: "Speaking about your hometown" }], body: CITIES },
      ],
    },
    {
      letter: "E",
      tint: true,
      anchor: "part-e",
      title: "Vocabulary for Speaking",
      blurb: "Natural spoken English for all three parts: discourse markers, phrasal verbs, idioms, description and speculation.",
      chapters: [
        { no: 22, anchor: "ch-22", title: "Sounding natural", blurb: "The small words that make speech fluent and personal.", units: [{ code: "V-61", title: "Discourse markers and thinking time" }, { code: "V-62", title: "Phrasal verbs for everyday topics" }, { code: "V-63", title: "Idioms: when they help and when they hurt" }], body: NATURAL },
        { no: 23, anchor: "ch-23", title: "Describing in Part 2", blurb: "People, places, objects, events and feelings.", units: [{ code: "V-64", title: "People: appearance, character and influence" }, { code: "V-65", title: "Places and atmosphere" }, { code: "V-66", title: "Objects, events and experiences" }, { code: "V-67", title: "Feelings and reactions" }], body: PART2 },
        { no: 24, anchor: "ch-24", title: "Discussing ideas in Part 3", blurb: "Abstract talk: generalising, comparing and speculating.", units: [{ code: "V-68", title: "Generalising and giving reasons" }, { code: "V-69", title: "Comparing past, present and future" }, { code: "V-70", title: "Speculating and weighing up" }], body: PART3 },
      ],
    },
  ],
  appendices: [
    ["A", "Word index from A to Z", "Every key word in the book with its unit."],
    ["B", "Topic word lists", "The useful language from the plans and models for all 300 questions, by topic."],
    ["C", "Academic word families", "The most useful families with all their forms."],
    ["D", "Vocabulary notebook and progress tracker", "Pages for recording and reviewing your own words."],
  ],
};
