import type { Lesson } from "./types";

const P = (t: string) => ({ href: `/ielts/practice#reading-${t}`, label: "Practise this type" });

export const READING_LESSONS: Lesson[] = [
  {
    skill: "reading",
    slug: "tfng",
    title: "True / False / Not Given",
    blurb: "Decide whether a statement agrees with the facts in the passage.",
    what: "You read statements about facts in the passage. TRUE means the passage says the same thing in other words. FALSE means the passage says the opposite. NOT GIVEN means the passage does not say whether it is true or not. The questions follow the order of the passage.",
    steps: [
      "Underline the key words in the statement, especially names, numbers and dates, which are easy to find.",
      "Also circle the 'small' words that control the meaning: all, some, only, always, usually, first, more than.",
      "Scan for the names or numbers, then read the two or three sentences around them carefully.",
      "Compare meaning, not words. Ask: does the passage say exactly this, the opposite of this, or nothing about it?",
      "If you cannot find the information after 90 seconds, choose NOT GIVEN for now, mark the question and move on.",
    ],
    example: {
      task: "Passage: \"The first public library in the town opened in 1872, funded mainly by local factory owners.\"\nStatement: The library was paid for entirely by the town council.",
      think: [
        "Key words: paid for, entirely, town council.",
        "The passage says 'funded mainly by local factory owners'.",
        "If it was paid mainly by factory owners, it was not paid entirely by the council. The two cannot both be true.",
      ],
      answer: "FALSE. The passage gives a different source of money, so the statement contradicts it.",
    },
    mistakes: [
      { mistake: "Choosing FALSE when the passage simply does not mention the idea.", fix: "FALSE needs a clear contradiction you can underline. No information means NOT GIVEN." },
      { mistake: "Using your own knowledge of the topic ('everyone knows that…').", fix: "Only the passage counts. A statement can be true in real life and still be NOT GIVEN." },
      { mistake: "Matching one word and ignoring 'some' or 'only'.", fix: "Check every qualifier. 'Some scientists agree' and 'scientists agree' are different statements." },
    ],
    band9: "Band 7 candidates find the right sentence. Band 9 candidates also notice the small words (mainly, might, the first) that turn a TRUE into a NOT GIVEN or a FALSE.",
    check: [
      { q: "Passage: \"Most visitors arrive by train.\" Statement: All visitors arrive by train.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 1, why: "'Most' means some do not, so 'all' contradicts the passage." },
      { q: "Passage: \"The bridge was designed by a team of three engineers.\" Statement: The engineers had worked together before.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 2, why: "The passage says nothing about earlier work together." },
      { q: "Passage: \"Sales doubled between 2010 and 2015.\" Statement: Sales in 2015 were twice the 2010 figure.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: 0, why: "'Doubled' and 'twice the figure' mean the same thing." },
    ],
    book: { href: "/books/reading/7", label: "Reading book, chapter 7" },
    practice: P("tfng"),
  },
  {
    skill: "reading",
    slug: "ynng",
    title: "Yes / No / Not Given",
    blurb: "Decide whether a statement agrees with the writer's opinion or claim.",
    what: "Like True / False / Not Given, but about the writer's views and claims, not facts. YES means the writer holds this view. NO means the writer holds the opposite view. NOT GIVEN means the writer does not say what they think about it. It usually comes with argument passages.",
    steps: [
      "Read the statement and ask: is this an opinion or a judgement? Find the evaluative words (useful, harmful, should, overrated).",
      "Find the part of the passage on that topic and look for the writer's own voice: I believe, it is clear that, sadly, rightly, wrongly.",
      "Separate the writer's view from views the writer reports. 'Some critics claim…' is not the writer's opinion unless the writer agrees.",
      "Decide YES, NO or NOT GIVEN from the writer's attitude, not just the topic.",
    ],
    example: {
      task: "Passage: \"Many parents worry that video games harm concentration. The evidence, however, points the other way: several studies link moderate gaming with better attention.\"\nStatement: The writer believes video games damage children's concentration.",
      think: [
        "The worry belongs to 'many parents', not the writer.",
        "'However' introduces the writer's own view: the evidence points the other way.",
        "So the writer disagrees with the statement.",
      ],
      answer: "NO. The writer reports the parents' worry and then rejects it.",
    },
    mistakes: [
      { mistake: "Treating a view the writer reports as the writer's own view.", fix: "Look for who is speaking. Words like 'however', 'but in fact' or 'this is misleading' show the writer's position." },
      { mistake: "Answering TRUE / FALSE on a Yes / No / Not Given question.", fix: "Write exactly the words the instructions ask for. TRUE on a YES question is marked wrong." },
    ],
    band9: "At Band 9 you read tone as well as content: words like 'admittedly', 'arguably' and 'it is tempting to think' show whether the writer agrees, partly agrees or rejects a view.",
    check: [
      { q: "Passage: \"Some argue that cities should ban cars. This would be a mistake.\" Statement: The writer supports banning cars in cities.", options: ["YES", "NO", "NOT GIVEN"], answer: 1, why: "The writer calls the ban 'a mistake'." },
      { q: "Passage: \"Remote work has clearly improved the lives of many employees.\" Statement: The writer thinks remote work has benefits.", options: ["YES", "NO", "NOT GIVEN"], answer: 0, why: "'Clearly improved' shows the writer's positive view." },
      { q: "Passage: \"Tourism brings money to the island.\" Statement: The writer thinks tourism should be limited.", options: ["YES", "NO", "NOT GIVEN"], answer: 2, why: "The writer gives no view on limiting tourism." },
    ],
    book: { href: "/books/reading/8", label: "Reading book, chapter 8" },
    practice: P("ynng"),
  },
  {
    skill: "reading",
    slug: "headings",
    title: "Matching headings",
    blurb: "Choose the heading that sums up the main idea of each paragraph.",
    what: "You get a list of headings (i, ii, iii…) and choose the best one for each paragraph. There are more headings than paragraphs. The heading must cover the main idea of the whole paragraph, not one detail.",
    steps: [
      "Do this type first for the passage: it gives you a map of the text for the other questions.",
      "Read the headings and note the key idea of each in two or three words. Notice similar pairs, such as 'causes of' and 'effects of'.",
      "Read the first two sentences and the last sentence of the paragraph. The main idea is usually there.",
      "Ask: what is the paragraph mostly about? Choose the heading that covers all of it.",
      "Cross out headings you have used, but stay ready to change one if a later paragraph fits it better.",
    ],
    example: {
      task: "Paragraph: \"Early attempts to grow rice in the region failed. The soil was too salty, and floods washed away young plants. Only when farmers began building raised fields in the 1800s did harvests become reliable.\"\nHeadings: i. The importance of rice in local diets  ii. How early problems in farming were solved  iii. Damage caused by floods",
      think: [
        "Floods are mentioned, but only as one problem, so iii is a detail.",
        "The paragraph moves from failure to a solution (raised fields).",
        "Heading ii covers the whole paragraph.",
      ],
      answer: "ii. How early problems in farming were solved.",
    },
    mistakes: [
      { mistake: "Choosing a heading because it shares one word with the paragraph.", fix: "Shared words are often traps. Match the main idea, then check the heading fits every sentence." },
      { mistake: "Reading only the first sentence.", fix: "The first sentence may be background. A word like 'however' later often marks the real point." },
    ],
    band9: "Band 9 readers see how the paragraph is built (problem then solution, claim then evidence) and choose the heading that names that structure.",
    check: [
      { q: "A paragraph explains three reasons why bees are dying. Which heading fits best?", options: ["The life of a bee colony", "Causes of a decline", "Ways to protect bees"], answer: 1, why: "Three reasons for dying are causes of a decline." },
      { q: "Why are there more headings than paragraphs?", options: ["Some headings are traps", "You can use two headings for one paragraph", "The extra headings are for the introduction"], answer: 0, why: "Extra headings test whether you understand the main idea." },
    ],
    book: { href: "/books/reading/9", label: "Reading book, chapter 9" },
    practice: P("headings"),
  },
  {
    skill: "reading",
    slug: "match",
    title: "Matching information, features and endings",
    blurb: "Match facts to paragraphs, people or ideas, or join two halves of a sentence.",
    what: "Three related tasks. Matching information: which paragraph contains a fact (paragraphs can be used more than once and the questions are not in order). Matching features: match statements to people, places or dates. Matching sentence endings: choose the ending that completes a sentence from the passage.",
    steps: [
      "Underline the names, numbers or unusual words in each statement so you can scan for them.",
      "For matching features, first find and circle every place the names appear in the passage.",
      "Read the sentences around each name and compare the meaning with the statements.",
      "For sentence endings, check grammar and meaning: the ending must make a correct sentence and say what the passage says.",
      "For matching information, look for the type of information asked for: 'an example of', 'a reason for', 'a comparison between'.",
    ],
    example: {
      task: "Statement: Which paragraph contains an example of a failed experiment?\nParagraph C: \"In 1998 a team tried to grow the crystals in space, but the samples were contaminated and the project was abandoned.\"",
      think: [
        "'Failed experiment' is a paraphrase. Look for an attempt that did not work.",
        "'Tried… contaminated… abandoned' describes exactly that.",
      ],
      answer: "Paragraph C.",
    },
    mistakes: [
      { mistake: "Expecting the answers to come in passage order.", fix: "Matching information questions are not in order. Read each paragraph once and note what kinds of information it holds." },
      { mistake: "Choosing an ending that makes a correct English sentence but says something the passage does not.", fix: "Grammar narrows the choice, but the meaning must match the passage." },
    ],
    band9: "Band 9 candidates recognise the kind of information asked for (a cause, a prediction, a contrast) even when no words are repeated.",
    check: [
      { q: "In matching information, can one paragraph be the answer to two questions?", options: ["Yes, if the instructions say so", "Never", "Only in Passage 3"], answer: 0, why: "Instructions often say 'You may use any letter more than once'." },
      { q: "'A prediction about the future' is most likely shown by which words?", options: ["is likely to", "was built in", "for example"], answer: 0, why: "'Is likely to' signals a prediction." },
    ],
    book: { href: "/books/reading/10", label: "Reading book, chapter 10" },
    practice: P("match"),
  },
  {
    skill: "reading",
    slug: "mcq",
    title: "Multiple choice",
    blurb: "Choose the correct answer from A, B, C or D, or two or three from a longer list.",
    what: "Questions with three or four options, or a list where you choose two or three answers. The questions follow the order of the passage. Wrong options often use words from the passage but change the meaning.",
    steps: [
      "Read the question stem first and underline what it asks. Do not read the options yet.",
      "Find the part of the passage that answers the stem and decide the answer in your own words.",
      "Now read the options and choose the one that matches your answer.",
      "Check why each wrong option is wrong: not mentioned, the opposite, or true but not the answer to this question.",
    ],
    example: {
      task: "Passage: \"Although the new material is stronger than steel, its high cost means it is used mainly in aircraft.\"\nQuestion: Why is the material not widely used?\nA it is weaker than steel  B it is expensive  C it is used in aircraft  D it is difficult to produce",
      think: [
        "The answer in my words: because it costs too much.",
        "A is the opposite of the passage. C is true, but it is a result, not the reason. D is not mentioned.",
      ],
      answer: "B.",
    },
    mistakes: [
      { mistake: "Choosing an option that is true according to the passage but does not answer the question.", fix: "Read the stem again. The option must answer this question, not just be true." },
      { mistake: "Reading all the options first and getting confused.", fix: "Answer from the passage in your own words before you look at the options." },
    ],
    band9: "Band 9 readers eliminate each wrong option for a clear reason, so they are sure, not guessing between the last two.",
    check: [
      { q: "An option uses three words from the passage. What should you think?", options: ["It is probably correct", "Check the meaning carefully: it may be a trap", "It is always wrong"], answer: 1, why: "Repeated words are a common trap. Only the meaning counts." },
      { q: "When should you read the options?", options: ["Before reading the stem", "After you have found the answer in the passage", "Only if you are unsure"], answer: 1, why: "Predict the answer first, then match it to an option." },
    ],
    book: { href: "/books/reading/12", label: "Reading book, chapter 12" },
    practice: P("mcq"),
  },
  {
    skill: "reading",
    slug: "gap",
    title: "Completion: summary, notes, tables, sentences and diagrams",
    blurb: "Fill gaps with words from the passage, within a word limit.",
    what: "You complete a summary, notes, a table, a flow chart, sentences or a labelled diagram using words from the passage. The instructions give a word limit such as NO MORE THAN TWO WORDS. Some summaries give a box of words to choose from instead.",
    steps: [
      "Read the instructions and circle the word limit. A number written in digits counts as one word.",
      "Read around each gap and predict the kind of word needed: a noun, a plural, a number, an adjective.",
      "Find the part of the passage the notes come from. The answers usually follow the order of the passage.",
      "Copy the word exactly as it is spelled in the passage, and check the grammar of the finished sentence.",
    ],
    example: {
      task: "Passage: \"The seeds are first soaked in warm water for twelve hours, which softens their hard outer shell.\"\nNotes: Seeds are soaked so that the ______ becomes softer. (NO MORE THAN TWO WORDS)",
      think: [
        "The gap needs a noun: the thing that becomes softer.",
        "The passage says the 'hard outer shell' is softened. 'Hard outer shell' is three words, so remove 'hard', which the sentence does not need.",
      ],
      answer: "outer shell",
    },
    mistakes: [
      { mistake: "Writing more words than the limit allows.", fix: "Count every word. Three words on a two-word question is wrong even if the meaning is right." },
      { mistake: "Spelling mistakes and missing plural -s.", fix: "Copy from the passage letter by letter, and check that a plural noun fits the grammar." },
    ],
    band9: "Band 9 candidates predict the word class before reading and check the finished sentence reads as correct English.",
    check: [
      { q: "The limit is ONE WORD AND/OR A NUMBER. Which answer is allowed?", options: ["25 kilometres", "about 25", "twenty five kilometres"], answer: 0, why: "One word (kilometres) and a number (25) is allowed." },
      { q: "'Many ______ were damaged in the storm.' What kind of word is needed?", options: ["A plural noun", "A verb", "An adjective"], answer: 0, why: "'Many' and 'were' need a plural noun." },
    ],
    book: { href: "/books/reading/13", label: "Reading book, chapter 13" },
    practice: P("gap"),
  },
];
