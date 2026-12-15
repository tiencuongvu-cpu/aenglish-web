/** Grammar book, Chapter 1: How Grammatical Range and Accuracy is marked. */
import type { LangChapterBody } from "../types";

export const MARKING: LangChapterBody = {
  kicker: "Part A · Grammar and your score",
  intro: [
    "Grammatical Range and Accuracy is one of the four criteria in Writing and one of the four in Speaking, so it is worth a quarter of each score. Two things are judged together. Range is how many kinds of structure you use: simple, compound and complex sentences, relative clauses, conditionals, the passive, participle phrases and so on. Accuracy is how many of your sentences are completely free of errors.",
    "This chapter explains, in our own words, what separates each band from the next, and shows what Band 9 grammar looks like in the site's own model answers. Read it first, then use the self-check at the end to find the chapters you need most.",
  ],
  covers: [
    "What range and accuracy mean, and why you need both.",
    "Band 5 to Band 9: the difference at each step, in plain English.",
    "What a Band 9 sentence looks like, taken apart structure by structure.",
    "Errors that matter more and errors that matter less.",
    "A self-check to find your weak points and the chapters that fix them.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-23", "T2-25", "T2-26", "T2-79"] },
    { label: "Speaking", codes: ["P1-36", "P2-02"] },
  ],
  units: [
    {
      code: "G-00",
      title: "Range and accuracy, from Band 5 to Band 9",
      kicker: "Grammar and your score",
      topic: "Band descriptors",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which paragraph would score higher for grammar? Why?" },
            {
              k: "bullets",
              items: [
                "**A:** Tourism has many advantages. It brings money. It creates jobs. However, it has disadvantages. It makes prices higher. Local people cannot live there.",
                "**B:** Although tourism brings money and jobs, it can also push up rents, so the families who gave a town its character may no longer be able to afford to live there.",
              ],
            },
            { k: "p", text: "B. Paragraph A has no errors, but every sentence is simple, so its range is narrow (around Band 5 or 6). Paragraph B uses a contrast clause, a result clause and a relative clause in one controlled sentence, with no errors. That combination of **range and accuracy** is what higher bands need." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule: range and accuracy together",
          body: [
            { k: "p", text: "**Range** means variety: a mix of the four sentence types (Chapter 11), and inside them the structures in Parts B to D of this book. **Accuracy** means control: correct verb forms, articles, agreement, word order and punctuation." },
            { k: "p", text: "The two pull against each other. A learner who writes only short simple sentences makes few errors but shows little range. A learner who tries long, complicated sentences without control makes many errors. The higher bands reward people who use a wide range **and** keep it accurate. That is why this book teaches each structure with its most common mistakes." },
            { k: "p", text: "Band 9 does **not** mean rare or showy grammar. It means using every ordinary structure naturally, choosing the one that fits the meaning, and making mistakes only very rarely, the kind that even careful native writers make." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "From Band 5 to Band 9 (our summary of the public descriptors)",
          body: [
            {
              k: "table",
              head: ["Band", "Range", "Accuracy"],
              rows: [
                ["5", "A limited range. Complex sentences are attempted but often go wrong.", "Errors are frequent, and some make the meaning hard to follow."],
                ["6", "A mix of simple and complex sentences.", "Errors are common but rarely stop the reader understanding."],
                ["7", "A variety of complex structures, used with some flexibility.", "Many sentences are completely error-free; a few errors remain."],
                ["8", "A wide range of structures, used flexibly.", "Most sentences are error-free; errors are occasional and small."],
                ["9", "A full range, used naturally and appropriately.", "Accurate throughout, apart from rare slips."],
              ],
            },
            { k: "p", text: "Speaking is judged in a similar way, with one difference: natural spoken grammar uses shorter clauses, contractions and incomplete answers (“Not really, at least not in big cities.”), and these are correct in speech. Chapter 24 covers spoken grammar." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "What Band 9 grammar looks like",
          sub: "Each sentence uses several structures from this book, without a single error.",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T2-79",
                  where: "B",
                  quote: "Even when such stories are later exposed, the damage is often done, because people tend to remember the original claim more clearly than the correction.",
                  mark: ["Even when such stories are later exposed", "because people tend to remember"],
                  note: "Time clause with even when (Ch 14), passive (Ch 4), main clause, reason clause, comparison of adverbs (Ch 17).",
                },
                {
                  code: "T2-25",
                  where: "A",
                  quote: "Seen in this light, their pay is the result of market forces rather than a reward that has been taken from anyone else.",
                  mark: ["Seen in this light", "rather than", "that has been taken"],
                  note: "Participle phrase (Ch 10), noun phrases joined by rather than, defining relative clause with a present perfect passive (Ch 13).",
                },
                {
                  code: "T2-26",
                  where: "A",
                  quote: "In a dense urban centre, therefore, the car is not just one form of transport among many but the main threat to residents' health.",
                  mark: ["therefore", "not just", "but"],
                  note: "Linking adverb placed mid-sentence (Ch 21), not just … but parallel structure (Ch 18).",
                },
                {
                  code: "T2-23",
                  where: "B",
                  quote: "A culture cannot survive in an empty stage set, however beautiful it is.",
                  mark: ["however beautiful it is"],
                  note: "A short sentence with a concession clause (however + adjective). Range does not need length.",
                },
                {
                  code: "P1-36",
                  where: "Q4B",
                  quote: "If my friends and university used other ways to communicate, I'd probably delete everything tomorrow.",
                  mark: ["If my friends and university used", "I'd probably delete"],
                  note: "Speaking: a second conditional (Ch 15), natural and contracted.",
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Which errors cost the most?",
          body: [
            {
              k: "bullets",
              items: [
                "**Errors that block meaning** cost the most: a missing verb, a sentence that has no main clause, a word order that changes who did what. Fix these first (Chapter 20).",
                "**Systematic errors**, the same mistake again and again (articles, plural -s, subject-verb agreement), tell the examiner your control is limited, even if each one is small. Chapters 2 and 4 deal with them.",
                "**Punctuation errors** that join two sentences with a comma (comma splices) are very common in Vietnamese learners' writing and count against accuracy. Chapter 19 and Unit G-50 fix them.",
                "**Occasional slips** in a long, complex sentence are expected even at Band 8. Do not avoid complex sentences out of fear; learn to control them.",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Band 8 or Band 9: what makes the difference",
          body: [
            { k: "p", text: "Band 8 grammar is already strong. What separates it from Band 9 is consistency: the same control in the last paragraph as in the first, and structures that serve the meaning." },
            {
              k: "table",
              head: ["Feature", "Band 8", "Band 9"],
              rows: [
                ["Range", "A wide range of structures, used flexibly.", "Full range used naturally: each structure is chosen because the meaning needs it, not to impress."],
                ["Accuracy", "Most sentences are error-free; occasional small errors remain.", "Errors are so rare that they read as slips, and they never affect meaning."],
                ["Control in long sentences", "A long sentence occasionally becomes heavy or unclear.", "Long sentences stay clear: the main idea comes first and the extra information is placed where the reader expects it."],
                ["Punctuation", "Generally good, with an occasional missing or extra comma.", "Punctuation guides the reader through every sentence."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Climbing from 6.5 to 9",
          body: [
            {
              k: "table",
              head: ["If you are at …", "Your main problem is usually …", "Work on …"],
              rows: [
                ["6 to 6.5", "Frequent small errors (articles, plurals, verb forms) and comma splices", "Ch 2, Ch 4, Ch 19, Ch 20"],
                ["7", "Complex sentences of only two or three kinds", "Ch 10, Ch 13, Ch 14, Ch 15, Ch 16"],
                ["7.5 to 8", "Range is wide but some sentences are long and unclear", "Ch 7, Ch 18, Ch 21, Ch 23"],
                ["8 to 9", "Occasional slips; structures sometimes chosen to impress rather than to fit the meaning", "Ch 18, Ch 22 to 24, and proofreading with Appendix C"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes about grammar and the score",
          body: [
            {
              k: "mistakes",
              rows: [
                ["Using a rare structure in every sentence to impress", "Choosing the structure that fits the meaning", "Forced inversion or clefts read as unnatural."],
                ["Writing only short sentences to avoid errors", "Mixing short and long, simple and complex", "No errors but no range stays around Band 6."],
                ["Ignoring punctuation because it is 'small'", "Checking every comma between two clauses", "Comma splices are counted as sentence errors."],
                ["Memorising whole template sentences", "Learning patterns and filling them with your own ideas", "Templates often do not fit the question and sound rehearsed."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "1.1",
              title: "Range or accuracy?",
              instr: "Each answer has one main weakness. Write R if the problem is range (too simple) or A if the problem is accuracy (errors).",
              items: [
                "Cars are bad. They make pollution. People should use buses.",
                "Although many people thinks that public transport is cheap, but it is not convenient.",
                "Online learning is popular. It is cheap. It is flexible.",
                "If the government will build more parks, people would be more healthier.",
              ],
              answers: ["R", "A (thinks → think; delete but)", "R", "A (will build → builds or built; more healthier → healthier)"],
            },
            {
              k: "exercise",
              id: "1.2",
              title: "Combine with control",
              instr: "Combine each group into one accurate sentence with at least two clauses. Model answers are in the key.",
              lines: true,
              items: [
                "Prices rose. Many families could not afford to live in the centre. They moved to the suburbs.",
                "Children watch adverts. They cannot recognise persuasion. They believe the promises.",
              ],
              answers: [
                "When prices rose, many families who could no longer afford to live in the centre moved to the suburbs.",
                "Because young children cannot recognise persuasion, they believe the promises in the adverts they watch.",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Sentences to learn by heart",
          body: [
            {
              k: "learn",
              items: [
                { text: "Seen in this light, their pay is the result of market forces rather than a reward that has been taken from anyone else.", code: "T2-25 A" },
              ],
            },
          ],
        },
      ],
    },
  ],
  review: [
    {
      k: "panel",
      tone: "try",
      title: "Self-check",
      body: [
        {
          k: "exercise",
          id: "1.3",
          title: "Find your weak points",
          instr: "Take your last Task 2 essay. Count: (a) how many sentences have no error at all, (b) how many are complex or compound-complex, (c) how many of your errors are articles, plurals or verb forms, (d) how many comma splices you wrote. Use the key to choose your chapters.",
          lines: true,
          items: ["My results"],
          answers: [
            "If (a) is under half your sentences, start with Chapters 2, 4 and 20. If (b) is under a third, work on Chapters 13 to 16. If (c) is your biggest number, Chapters 2 and 4. If (d) is more than one, Chapter 19 and Unit G-50. Repeat the check every two weeks.",
          ],
        },
      ],
    },
  ],
};
