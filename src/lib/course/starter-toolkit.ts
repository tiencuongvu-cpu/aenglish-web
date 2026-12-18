/**
 * The Starter unit of the Academic IELTS courses (week 1, owner's plan of 18 Dec 2026): the whole Academic
 * IELTS Grammar book as one map, and how to use the Academic IELTS Vocabulary book. Each course has its own
 * Starter unit (i5-00, i7-00, i8-00) with its own passage, recording, speaking and writing; the grammar map,
 * the common errors and the starter check below are the same in all three, because the book is the same.
 * Original material.
 */
import type { CourseUnit, Exercise } from "./types";

/** The grammar map: every part of the Academic IELTS Grammar book, from the word to the whole text. */
export const GRAMMAR_MAP_RULES: CourseUnit["grammar"]["rules"] = [
  [
    "Word classes (book Part B, chapters 2–6): noun, verb, adjective, adverb, pronoun, determiner, preposition, conjunction",
    "The rapid growth of cities has changed daily life dramatically.",
    "Every word has a class, and the class decides where the word can go. growth is a noun, rapid an adjective, dramatically an adverb. Most errors at Band 5 are a wrong class (economy, economic, economically).",
  ],
  [
    "Phrases (Part C, chapters 7–10): noun, verb, adjective, adverb, prepositional and non-finite phrases",
    "[a sharp rise in the number of students] [has been recorded] [over the past decade]",
    "A phrase is a group of words built around one head word, with no subject and verb of its own. Long noun phrases carry most of the information in academic writing.",
  ],
  [
    "Clauses (chapters 11 and 13–16): a main clause, and dependent clauses that are relative, adverbial or noun clauses",
    "Although the course is expensive, most students who finish it say that it was worth the money.",
    "A clause has a subject and a verb. A main clause can stand alone; a dependent clause cannot. Here: although … = adverbial clause, who finish it = relative clause, that it was worth … = noun clause.",
  ],
  [
    "Four sentence types (chapter 11): simple, compound, complex, compound-complex; five clause patterns (chapter 12): SV, SVO, SVC, SVOO, SVOC",
    "Prices rose. / Prices rose, but wages fell. / Prices rose because demand grew. / Prices rose because demand grew, but wages fell.",
    "Grammatical Range is mostly the range of sentence types you control. Band 7 needs a mix of simple and complex sentences, written accurately.",
  ],
  [
    "Comparison and emphasis (chapters 17–18): comparatives, as … as, cleft sentences, inversion, parallel structure",
    "It is the cost of housing, not the cost of food, that worries young families most.",
    "Task 1 needs exact comparison; Task 2 and Part 3 need emphasis to make the key idea stand out.",
  ],
  [
    "Punctuation (chapter 19): commas, semicolons, colons, apostrophes, capitals and numbers",
    "Public transport is cheap; however, it is often crowded.",
    "Punctuation shows where a clause ends. A comma cannot join two main clauses (a comma splice); use a full stop, a semicolon or a conjunction.",
  ],
  [
    "Accuracy and cohesion (chapters 20–21): fragments, run-ons, word order; linking adverbials, reference, substitution",
    "Many families moved to the city. This change put pressure on housing.",
    "Every sentence needs a main clause. Cohesion is grammar too: this change points back to the whole idea before it, which links the two sentences without a linking word.",
  ],
  [
    "Grammar for each part of the test (chapters 22–24): Task 1, Task 2 and Speaking",
    "The figure rose from 20% to 35%. / This is likely to lead to … / I used to …, but these days I …",
    "Each task rewards different grammar: tenses and comparison for data, hedging and complex sentences for an argument, natural spoken forms for Speaking.",
  ],
];

/** Where each part of the Grammar book scores (printed under the rules). */
export const GRAMMAR_MAP_SIGNALS: NonNullable<CourseUnit["grammar"]["signals"]> = {
  head: ["Grammar book", "What it covers", "Where it helps most"],
  rows: [
    ["Part A, chapter 1", "how Grammatical Range and Accuracy is marked", "knowing what Band 5, 7 and 9 look like"],
    ["Part B, chapters 2–6", "nouns, articles, pronouns, verbs and tenses, adjectives, prepositions", "accuracy in every task"],
    ["Part C, chapters 7–10", "noun, verb, prepositional and non-finite phrases", "dense, precise sentences in Writing"],
    ["Part D, chapters 11–18", "sentence types, clause patterns, relative, adverbial and noun clauses, conditionals, comparison, emphasis", "Grammatical Range in Writing and Speaking"],
    ["Part E, chapters 19–21", "punctuation, sentence errors, cohesion", "accuracy and Coherence and Cohesion"],
    ["Part F, chapters 22–24", "the grammar of Task 1, Task 2 and Speaking", "using the right grammar in each part of the test"],
  ],
};

/** Errors that Vietnamese candidates make most often, one from each level of the map. */
export const GRAMMAR_MAP_TRAPS: CourseUnit["grammar"]["trap"] = [
  { wrong: "Nowadays, many young people very busy with work.", right: "Nowadays, many young people are very busy with work.", why: "Vietnamese needs no verb before an adjective, but every English clause needs a verb: be + adjective. A clause without a verb is a fragment (Grammar book, chapter 20)." },
  { wrong: "The economy situation has improved a lot.", right: "The economic situation has improved a lot.", why: "Before a noun you need an adjective, so use the adjective from the word family: economy (noun), economic (adjective), economically (adverb). Check the class (chapter 2 and the Vocabulary book, chapter 2)." },
  { wrong: "Public transport is cheap, it is often crowded.", right: "Public transport is cheap, but it is often crowded.", why: "A comma cannot join two main clauses. Use a conjunction (but), a semicolon with however, or a full stop (chapter 19)." },
];

const wordClass: Exercise = {
  kind: "choice",
  title: "A. Word classes",
  instruction: "What is the class of the word in capitals? Choose the correct answer.",
  items: [
    { q: "Unemployment fell SHARPLY after 2010.", options: ["adjective", "adverb", "noun"], answer: 1 },
    { q: "There was a SIGNIFICANT fall in unemployment.", options: ["adjective", "adverb", "verb"], answer: 0 },
    { q: "The government should INVEST more in rural schools.", options: ["noun", "adjective", "verb"], answer: 2 },
    { q: "Most students study ALTHOUGH they also work part-time.", options: ["preposition", "conjunction", "adverb"], answer: 1 },
    { q: "DESPITE the cost, the project was a success.", options: ["preposition", "conjunction", "adverb"], answer: 0 },
    { q: "THESE figures show a clear trend.", options: ["pronoun", "determiner", "adjective"], answer: 1 },
  ],
};

const phraseClause: Exercise = {
  kind: "choice",
  title: "B. Phrases, clauses and sentence types",
  instruction: "Choose the best description of the words in capitals, or of the whole sentence.",
  items: [
    { q: "THE NUMBER OF STUDENTS WHO STUDY ABROAD has doubled.", options: ["a noun phrase with a relative clause inside it", "a main clause", "a prepositional phrase"], answer: 0 },
    { q: "Rents are high IN MOST LARGE CITIES.", options: ["an adverbial clause", "a prepositional phrase", "a noun clause"], answer: 1 },
    { q: "Many experts believe THAT THE TREND WILL CONTINUE.", options: ["a relative clause", "an adverbial clause", "a noun clause"], answer: 2 },
    { q: "Car use fell because fuel became more expensive.", options: ["a simple sentence", "a compound sentence", "a complex sentence"], answer: 2 },
    { q: "Car use fell, but bus use rose.", options: ["a compound sentence", "a complex sentence", "a simple sentence"], answer: 0 },
    { q: "Online courses make learning more flexible.", options: ["subject + verb + complement (SVC)", "subject + verb + object + complement (SVOC)", "subject + verb + object + object (SVOO)"], answer: 1 },
  ],
};

const fixIt: Exercise = {
  kind: "open",
  title: "C. Find and fix the error",
  instruction: "Each sentence comes from a candidate's essay and has one grammar or punctuation error. Write the correct sentence, then say which part of the map it belongs to.",
  items: [
    { q: "Because the cost of living has risen. Many young people live with their parents.", answer: "Because the cost of living has risen, many young people live with their parents. (fragment: a because-clause cannot stand alone; clauses, chapter 20)" },
    { q: "The number of tourists have increased every year.", answer: "The number of tourists has increased every year. (subject–verb agreement: the subject is the number; verbs, chapter 4)" },
    { q: "Technology is useful, it saves a lot of time.", answer: "Technology is useful because it saves a lot of time. / Technology is useful; it saves a lot of time. (comma splice; punctuation, chapter 19)" },
    { q: "Children who spend too much time online they often sleep badly.", answer: "Children who spend too much time online often sleep badly. (double subject; sentence errors, chapter 20)" },
    { q: "Government should spend more money for the education.", answer: "The government should spend more money on education. (articles and the preposition after spend; chapters 2 and 6)" },
    { q: "Although the course was expensive, but it was worth it.", answer: "Although the course was expensive, it was worth it. (although and but cannot be used together; chapter 6)" },
  ],
};

const combine: Exercise = {
  kind: "open",
  title: "D. Build better sentences",
  instruction: "Join the short sentences into one accurate sentence of the type in brackets. Use the hint if you need it.",
  items: [
    { q: "Many students work part-time. They have less time to study. (complex: because / as)", answer: "Many students have less time to study because they work part-time." },
    { q: "The city built a new metro line. The line opened in 2024. It carries 50,000 passengers a day. (one sentence with a relative clause)", answer: "The new metro line, which opened in 2024, carries 50,000 passengers a day." },
    { q: "Fuel prices rose. Car use fell. Bus use rose. (compound-complex: as … , and …)", answer: "As fuel prices rose, car use fell, and bus use rose." },
    { q: "Cities are growing fast. This growth puts pressure on housing. (a noun phrase as subject: The rapid growth …)", answer: "The rapid growth of cities puts pressure on housing." },
  ],
};

/** The grammar practice of every Starter unit. */
export const GRAMMAR_MAP_PRACTICE: Exercise[] = [wordClass, phraseClause, fixIt, combine];

/** The starter check: a short diagnostic of the whole map and of how words work, marked at once online. */
export const STARTER_CHECK: Exercise[] = [
  {
    kind: "choice",
    title: "Starter check A: grammar (Grammar book, Parts B to E)",
    instruction: "Choose the correct answer. Your score shows which chapters of the Grammar book to study first.",
    items: [
      { q: "___ information on the website is out of date.", options: ["Many", "Much of the", "A few"], answer: 1 },
      { q: "The proportion of older people ___ since 2000.", options: ["has risen", "have risen", "is rising since"], answer: 0 },
      { q: "If governments ___ more in public transport, traffic would fall.", options: ["invest", "invested", "will invest"], answer: 1 },
      { q: "The report, ___ was published last year, caused a debate.", options: ["that", "which", "what"], answer: 1 },
      { q: "___ the high cost, demand for the course is growing.", options: ["Although", "Despite", "However"], answer: 1 },
      { q: "Which sentence is punctuated correctly?", options: ["Prices rose, however, sales fell.", "Prices rose; however, sales fell.", "Prices rose however sales fell."], answer: 1 },
      { q: "Choose the sentence with no error.", options: ["People who live in cities they have more choice.", "People who live in cities have more choice.", "People who live in cities, have more choice."], answer: 1 },
      { q: "Not only ___ cheaper, but it is also faster.", options: ["the train is", "is the train", "the train"], answer: 1 },
      { q: "Sales were twice ___ in 2020 as in 2010.", options: ["as high", "higher", "more high"], answer: 0 },
      { q: "Which is a complete sentence?", options: ["Because many people prefer to work from home.", "The main reason being the cost of transport.", "Many people prefer to work from home."], answer: 2 },
    ],
  },
  {
    kind: "choice",
    title: "Starter check B: how words work (Vocabulary book, Part A)",
    instruction: "Choose the correct answer. Your score shows which chapters of the Vocabulary book to study first.",
    items: [
      { q: "The ___ benefits of tourism are clear.", options: ["economy", "economic", "economically"], answer: 1 },
      { q: "Students who want to ___ progress need regular feedback.", options: ["make", "do", "get"], answer: 0 },
      { q: "Which word is best in a Task 2 essay?", options: ["kids", "children", "little ones"], answer: 1 },
      { q: "Parents are responsible ___ their children's safety.", options: ["of", "to", "for"], answer: 2 },
      { q: "Which is the best paraphrase of 'the population has grown'?", options: ["the growth of the population", "the population has developed", "the people has increased"], answer: 0 },
      { q: "Air pollution has a serious impact ___ health.", options: ["to", "on", "for"], answer: 1 },
      { q: "Which phrase is a natural collocation?", options: ["a heavy rain of traffic", "heavy traffic", "strong traffic"], answer: 1 },
      { q: "Which word is too informal for Writing?", options: ["reduce", "cut down on", "decrease"], answer: 1 },
      { q: "The ___ of the new law was not clear at first.", options: ["effective", "effect", "affect"], answer: 1 },
      { q: "Which is the most precise verb? 'The government ___ a new tax on plastic bags.'", options: ["made", "did", "introduced"], answer: 2 },
    ],
  },
];
