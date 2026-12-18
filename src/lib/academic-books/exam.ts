/**
 * The instructions of the real Academic IELTS test, written once so every exam block in the
 * Reading and Listening books uses the same wording. Question numbers are filled in by the caller.
 */
const R = (n: number) => `Reading Passage ${n}`;
const LIMIT: Record<string, string> = {
  "1": "ONE WORD ONLY",
  "1n": "ONE WORD AND/OR A NUMBER",
  "2": "NO MORE THAN TWO WORDS",
  "2n": "NO MORE THAN TWO WORDS AND/OR A NUMBER",
  "3": "NO MORE THAN THREE WORDS",
  "3n": "NO MORE THAN THREE WORDS AND/OR A NUMBER",
};
export type Limit = keyof typeof LIMIT;

export const X = {
  tfng: (p: number) => [
    `Do the following statements agree with the information given in ${R(p)}?`,
    "Write **TRUE** if the statement agrees with the information, **FALSE** if the statement contradicts the information, **NOT GIVEN** if there is no information on this.",
  ],
  ynng: (p: number) => [
    `Do the following statements agree with the claims of the writer in ${R(p)}?`,
    "Write **YES** if the statement agrees with the claims of the writer, **NO** if the statement contradicts the claims of the writer, **NOT GIVEN** if it is impossible to say what the writer thinks about this.",
  ],
  headings: (p: number, first: string, last: string, roman = "i–viii") => [
    `${R(p)} has paragraphs ${first}–${last}.`,
    "Choose the correct heading for each paragraph from the list of headings below.",
    `Write the correct number, **${roman}**, next to each paragraph.`,
  ],
  info: (p: number, first: string, last: string, any = true) => [
    `${R(p)} has paragraphs ${first}–${last}.`,
    `Which paragraph contains the following information? Write the correct letter, **${first}–${last}**.`,
    ...(any ? ["**NB** You may use any letter more than once."] : []),
  ],
  features: (what: string, letters: string, any = true) => [
    `Look at the following statements and the list of ${what} below.`,
    `Match each statement with the correct ${what.replace(/s$/, "")}, **${letters}**.`,
    ...(any ? ["**NB** You may use any letter more than once."] : []),
  ],
  endings: (letters: string) => ["Complete each sentence with the correct ending, **" + letters + "**, from the box below."],
  mcq: (letters = "A, B, C or D") => [`Choose the correct letter, **${letters}**.`],
  multi: (n: "TWO" | "THREE", letters: string) => [`Choose **${n}** letters, **${letters}**.`],
  complete: (what: string, limit: Limit, from: "passage" | "recording" = "passage") => [
    `Complete the ${what} below.`,
    `Choose **${LIMIT[limit]}** from the ${from} for each answer.`,
  ],
  bank: (what: string, letters: string) => [
    `Complete the ${what} using the list of words, **${letters}**, below.`,
  ],
  short: (limit: Limit, from: "passage" | "recording" = "passage") => [
    "Answer the questions below.",
    `Choose **${LIMIT[limit]}** from the ${from} for each answer.`,
  ],
  label: (what: string, limit: Limit, from: "passage" | "recording" = "passage") => [
    `Label the ${what} below.`,
    `Choose **${LIMIT[limit]}** from the ${from} for each answer.`,
  ],
  map: (what: string, letters: string) => [`Label the ${what} below.`, `Write the correct letter, **${letters}**, next to Questions.`],
  matchL: (what: string, letters: string) => [`What does the speaker say about each ${what}?`, `Choose your answers from the box and write the correct letter, **${letters}**, next to the questions.`],
};
