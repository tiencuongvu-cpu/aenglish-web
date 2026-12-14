/** Grammar book, Chapter 19: Punctuation. */
import type { LangChapterBody } from "../types";

export const PUNCTUATION: LangChapterBody = {
  kicker: "Part E · Style and accuracy",
  intro: [
    "Punctuation is part of grammar. The Band 9 descriptor for Grammatical Range and Accuracy asks for punctuation that is used appropriately, and at Band 7 and 8 the most frequent errors examiners see are punctuation errors: comma splices, missing commas after an opening phrase, commas before that, and misused semicolons.",
    "This chapter gives the rules that cover almost every sentence you will write in the test: the comma (G-46), the semicolon and colon (G-47), dashes, brackets and quotation marks (G-48), and apostrophes, hyphens, capitals and numbers (G-49). Every rule is shown in the site's Band 9 models.",
  ],
  covers: [
    "Eight comma rules, and three places where a comma is wrong.",
    "The semicolon between two related sentences, and before a linking adverb.",
    "The colon before an explanation, a list or a summary.",
    "Why the models use brackets for figures and almost never use dashes.",
    "Single quotation marks for a word used in a special sense.",
    "Possessive apostrophes, compound adjectives with hyphens, numbers and capitals.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-01", "T1-07", "T1-09", "T1-11", "T1-14", "T1-21", "T1-27"] },
    { label: "Writing Task 2", codes: ["T2-01", "T2-03", "T2-06", "T2-07", "T2-09", "T2-10", "T2-18", "T2-20", "T2-22", "T2-26", "T2-28", "T2-44", "T2-48"] },
  ],
  units: [
    {
      code: "G-46",
      title: "The comma: eight rules that cover almost everything",
      kicker: "Commas · Writing Task 1 and Task 2",
      topic: "Commas",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Add the missing commas: **“For the majority of children however school offers something that is very hard to reproduce at home.”** · **“In 2005 there were 820,000 full-time students twice the number studying part-time.”**" },
            { k: "p", text: "Model versions: For the majority of children**,** however**,** school offers something that is very hard to reproduce at home (T2-06 · Model A). In 2005**,** there were 820,000 full-time students**,** twice the number studying part-time (410,000) (T1-01 · Model A)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Use a comma:** (1) after an opening phrase or clause (In 2005, … / While I accept that …, …); (2) before and, but, or, so when they join two full clauses; (3) between items in a list (the models do not put a comma before the final and); (4) around an interrupting word or phrase (…, however, …; …, in other words, …); (5) around a non-defining relative clause (G-32); (6) before an appositive or an -ing / with phrase added at the end (…, a fall of 40%; …, reaching 73%; …, with rents rising …); (7) before whereas and a concessive while; (8) between two adjectives that each describe the noun (a casual, repeated use)." },
            { k: "p", text: "**Do not use a comma:** between two full sentences without a conjunction (the **comma splice**: use a full stop or a semicolon); between a subject and its verb, however long the subject is; before a that-clause (argue that, not argue, that) or a defining relative clause." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Rule", "Example from the models"],
              rows: [
                ["1 Opening phrase / clause", "In an age when most writing is done on screens, some argue that …"],
                ["2 Clause, and / but / so + clause", "In 1970, most people worked in agriculture, but by 2020 …"],
                ["3 List", "eat less meat, fly less often and use public transport"],
                ["4 Interrupter", "Reading, however, is a different matter."],
                ["5 Non-defining clause", "the poorest workers, who often live far from city centres"],
                ["6 Phrase added at the end", "sales plummeted to 98 million, a fall of more than 40%"],
                ["7 whereas / concessive while", "…, whereas fish farming expanded dramatically"],
                ["8 Two equal adjectives", "this kind of casual, repeated use"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "T2-01", where: "A", quote: "While I accept that typing is now an essential skill, I disagree that it should replace handwriting, because writing by hand plays a valuable role in how young children learn.", mark: ["While I accept that typing is now an essential skill,"], note: "Rule 1 and rule 7, and no comma before either that." },
                { code: "T2-26", where: "A", quote: "In a dense urban centre, therefore, the car is not just one form of transport among many but the main threat to residents' health.", mark: ["In a dense urban centre, therefore,"], note: "Rules 1 and 4 together." },
                { code: "T2-07", where: "A", quote: "The profession is likely to change, in other words, rather than disappear.", mark: [", in other words,"] },
                { code: "T1-11", where: "A", quote: "Italy's share also rose considerably, to 23.3%, but the increase was more moderate in the USA (16.6%) and very slight in Vietnam (7.9%).", mark: [", to 23.3%,", ", but"], note: "A figure as an interrupter, then rule 2." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Look at T2-26 · Model A: “In a dense urban centre, therefore, the car is …”. Two commas tell the reader exactly how the sentence is built: a frame, a logical link, then the main clause. Without them, the reader has to work out the structure, which is what examiners mean when they say errors “reduce communication”." },
            { k: "p", text: "Band 9 does not mean more commas. The models use no comma before the last and in a list and none before that, and they avoid long chains of clauses joined only by commas. Each comma has a reason from the eight rules above." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["Prices rose sharply, this caused protests.", "Prices rose sharply. This caused protests. / …, which caused protests.", "Comma splice."],
                ["The number of students who study abroad, has doubled.", "The number of students who study abroad has doubled.", "No comma between subject and verb."],
                ["Some people believe, that exams are unfair.", "Some people believe that exams are unfair.", "No comma before that."],
                ["However the plan failed.", "However, the plan failed.", "Comma after an opening linker."],
                ["Students who cheat, should be punished.", "Students who cheat should be punished.", "No commas round a defining clause."],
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
              id: "19.1",
              title: "Commas",
              instr: "Add or remove commas so that each sentence is correct.",
              items: [
                "In 2010 car sales fell however they recovered quickly.",
                "Many people argue, that public transport should be free.",
                "My sister who lives in Da Nang is a nurse. (I have one sister.)",
                "The number of people living alone, rose from 10% to 25%.",
                "Exports grew rapidly reaching $40 billion in 2020.",
              ],
              answers: [
                "In 2010, car sales fell; however, they recovered quickly.",
                "Many people argue that public transport should be free.",
                "My sister, who lives in Da Nang, is a nurse.",
                "The number of people living alone rose from 10% to 25%.",
                "Exports grew rapidly, reaching $40 billion in 2020.",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "G-47",
      title: "Semicolons and colons",
      kicker: "Semicolons and colons · Writing Task 1 and Task 2",
      topic: "Semicolons and colons",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Semicolon or colon? **“These problems are not reasons to give less __ they are reasons to give more intelligently.”** · **“The four countries followed a similar three-stage pattern __ steady growth until 2018, a dramatic collapse in 2020 and a recovery afterwards.”**" },
            { k: "p", text: "Answers: a **semicolon** joins two balanced sentences (T2-22 · Model A); a **colon** introduces what the first part promised (T1-14 · Model A: a three-stage pattern → the three stages)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **semicolon** joins two complete sentences that are closely related and of equal weight, often a contrast: This struggle is not an obstacle to education; it is education. It is also used before a linking adverb that joins two sentences (…; however, …; …; otherwise, …). Both sides of a semicolon must be complete sentences." },
            { k: "p", text: "A **colon** comes after a complete sentence and introduces what that sentence announces: an explanation, an example, a list or a summary. The first part makes a promise (a different path, a similar pattern, the exception) and the second part keeps it. In Task 1, the colon after an overview statement is one of the most useful patterns in the models." },
            { k: "p", text: "After a colon or semicolon, use a small letter unless the next word is a name." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "formula",
              rows: [
                ["X is not A; it is B.", "This struggle is not an obstacle to education[[;]] it is education.", "Correction or contrast."],
                ["Sentence; however, sentence.", "…[[; however,]] …", "Linking adverb between sentences."],
                ["Statement: explanation.", "Tokyo followed a very different path[[:]] its average rent … edged down", "Task 1: claim then evidence."],
                ["Statement: list.", "a similar three-stage pattern[[:]] steady growth …, a … collapse … and a recovery", "The list completes the noun."],
                ["Statement: two contrasted facts.", "were different[[:]] boys did best in physics, whereas girls did best in art", "Colon + whereas."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "T2-10", where: "B", quote: "This struggle is not an obstacle to education; it is education.", mark: ["; it is education"] },
                { code: "T2-44", where: "A", quote: "However, most celebrity stories have nothing to do with the public interest; they simply satisfy curiosity.", mark: ["; they simply satisfy curiosity"] },
                { code: "T2-18", where: "A", quote: "This is not only unfair to the individuals who are excluded; it also means that influential industries reflect the views and experiences of a narrow section of society.", mark: ["; it also means"] },
                { code: "T1-09", where: "A", quote: "Overall, Spain stands out as the exception: its unemployment rate rose dramatically and remained by far the highest of the four countries.", mark: ["the exception:"], note: "Task 1 overview: the colon explains why Spain is the exception." },
                { code: "T1-27", where: "B", quote: "In the second quarter, the gap narrowed considerably: hot drink sales fell to 380,000, while cold drinks more than doubled to 310,000 and smoothies doubled to 120,000.", mark: ["the gap narrowed considerably:"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Many Task 1 sentences in the models follow one shape: a general statement, a colon, then the figures (Tokyo followed a very different path: …; the gap narrowed considerably: …). This puts the key feature first and the evidence second, so the examiner sees both selection and support. It is the punctuation version of a topic sentence." },
            { k: "p", text: "In Task 2 the semicolon is used sparingly in the models, usually for a short, sharp correction (not A; it is B). Used like that, it adds force. Used to join any two sentences, it looks like a mistake." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["Although prices rose; demand stayed high.", "Although prices rose, demand stayed high.", "A semicolon needs a full sentence on both sides."],
                ["The reasons are: cost, time and distance.", "There are three reasons: cost, time and distance.", "A colon follows a complete sentence."],
                ["Sales fell; Nevertheless, profits rose.", "Sales fell; nevertheless, profits rose.", "Small letter after a semicolon."],
                ["The plan has one aim, to reduce traffic.", "The plan has one aim: to reduce traffic.", "Colon for what the sentence announces."],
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
              id: "19.2",
              title: "Semicolon or colon",
              instr: "Join each pair with a semicolon or a colon.",
              items: [
                "Two countries stood out. Japan and Korea had the highest rates.",
                "Exams are not perfect. They are, however, fair.",
                "The chart shows a clear trend. Car use fell in every city.",
                "Homework is not the problem. Too much homework is.",
              ],
              answers: [
                "Two countries stood out: Japan and Korea had the highest rates.",
                "Exams are not perfect; they are, however, fair.",
                "The chart shows a clear trend: car use fell in every city.",
                "Homework is not the problem; too much homework is.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-48",
      title: "Dashes, brackets and quotation marks",
      kicker: "Dashes, brackets, quotation marks · Writing",
      topic: "Punctuation",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Brackets** hold extra information the sentence could do without. In Task 1 they are ideal for figures, because they let the sentence describe the trend in words and give the number on the side: more than four in ten American adults (42%) were obese. Use them for figures and short clarifications only, not for whole arguments in Task 2." },
            { k: "p", text: "**Dashes**: the Band 9 models on this site use no dashes in their sentences. Everything a dash can do is done with a comma, a colon or brackets, which are clearer in handwriting and less likely to look informal. The one exception is a range of numbers or a pair of names, written with an en dash and no spaces: aged 65–74, 15–19-year-olds, an English–Vietnamese dictionary. You can write 65 to 74 instead." },
            { k: "p", text: "**Quotation marks**: in IELTS you rarely quote anyone. Use single quotation marks for a word used in a special sense or a word someone else would say: the polite refusal hidden behind a ‘maybe’; organs on chips; using AI to ‘improve’ a draft (here the marks show doubt). Do not put quotation marks around ordinary words for emphasis." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "T1-07", where: "B", quote: "By 2020, more than four in ten American adults (42%) were obese, compared with 36% in Mexico and 28% in the UK.", mark: ["(42%)"], note: "Words for the reader, the exact figure in brackets." },
                { code: "T1-11", where: "A", quote: "Italy's share also rose considerably, to 23.3%, but the increase was more moderate in the USA (16.6%) and very slight in Vietnam (7.9%).", mark: ["(16.6%)", "(7.9%)"] },
                { code: "T1-21", where: "A", quote: "In proportional terms, the fall was even sharper among 15–19-year-olds, whose time dropped from 24 to 11 minutes, the lowest figure on the chart.", mark: ["15–19-year-olds"], note: "En dash for a range, hyphens to join the compound." },
                { code: "T2-10", where: "B", quote: "Even using AI to 'improve' a draft can remove the student's own voice and prevent them from learning to correct their own work.", mark: ["'improve'"], note: "The quotation marks show that the writer doubts it is a real improvement." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["The figure rose to (42%).", "The figure rose to 42%.", "Brackets for an extra figure, not the main one."],
                ["Cars are bad - they pollute - and noisy.", "Cars pollute the air and cause noise.", "Rewrite without dashes."],
                ["This is a “very” important issue.", "This is a very important issue.", "No quotation marks for emphasis."],
                ["people aged 65 - 74", "people aged 65–74 / people aged 65 to 74", "No spaces round a range dash."],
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
              id: "19.3",
              title: "Brackets and dashes",
              instr: "Rewrite each sentence in the style of the models.",
              items: [
                "Just over half of households - 52% - had a computer.",
                "The number of visitors rose from 2 to 5 million, (an increase of 150%).",
                "Children - especially those aged 5 - 10 - were most affected.",
              ],
              answers: [
                "Just over half of households (52%) had a computer.",
                "The number of visitors rose from 2 to 5 million, an increase of 150%.",
                "Children, especially those aged 5–10, were most affected.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-49",
      title: "Apostrophes, hyphens, capitals and numbers",
      kicker: "Mechanics · Writing",
      topic: "Mechanics",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Apostrophes**: singular noun + **'s** (Italy's share, a student's own voice); plural noun ending in -s + **'** (parents' contacts, residents' health); irregular plural + **'s** (people's lives, children's health). **its** (possessive) has no apostrophe; **it's** means it is. In Writing, avoid contractions (don't, it's, can't); in Speaking they are natural." },
            { k: "p", text: "**Hyphens** join words that act as one adjective before a noun: long-term effects, low-paid jobs, a twelve-year-old child, single-use plastic, well-funded schools. After the noun, most of these lose the hyphen: the effects are long term, the jobs are low paid. Number + noun as an adjective stays singular: a ten-year plan." },
            { k: "p", text: "**Capitals**: names of countries, nationalities and languages (Vietnam, Vietnamese, English), days and months, and the first word of a sentence. Not seasons (in summer), school subjects other than languages (maths, history), or general words (the government, university)." },
            { k: "p", text: "**Numbers**: in Task 1, use figures for data (820,000; 42%; $1,450; 23.3%), with a comma in thousands and a point in decimals (Vietnamese uses the opposite). Write numbers one to ten in words in Task 2 and in non-data text (four countries, three reasons). Do not start a sentence with a figure: write In 2005, … or Twenty per cent of …." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "T2-26", where: "A", quote: "In a dense urban centre, therefore, the car is not just one form of transport among many but the main threat to residents' health.", mark: ["residents' health"], note: "Plural -s + apostrophe." },
                { code: "T2-28", where: "A", quote: "Someone who starts driving at 21 will therefore go through the same dangerous learning period as someone who starts at 18; it will simply happen three years later.", mark: ["three years later"], note: "Ages as figures, a small number in words." },
                { code: "T1-01", where: "A", quote: "In 2005, there were 820,000 full-time students, twice the number studying part-time (410,000).", mark: ["820,000 full-time students", "(410,000)"], note: "Comma in thousands; full-time as a compound adjective." },
                { code: "T2-03", where: "A", quote: "Reading, however, is a different matter.", mark: ["Reading"], note: "Subjects and activities take no capital inside a sentence." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["The company increased it's profits.", "The company increased its profits.", "its = possessive."],
                ["the childrens' health, peoples' lives", "the children's health, people's lives", "Irregular plural + 's."],
                ["a long term plan, a five-years course", "a long-term plan, a five-year course", "Hyphen; singular noun."],
                ["1.250.000 people, 23,3%", "1,250,000 people, 23.3%", "English: comma for thousands, point for decimals."],
                ["vietnamese students study Maths in Summer.", "Vietnamese students study maths in summer.", "Capital for nationality only."],
                ["20% of people own a car. (start of a sentence)", "Twenty per cent of people own a car. / In 2020, 20% of people …", "Do not start with a figure."],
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
              id: "19.4",
              title: "Correct the mechanics",
              instr: "Correct the apostrophes, hyphens, capitals and numbers.",
              items: [
                "The governments policy affects womens' pay.",
                "In Spring, many english teachers take a two weeks holiday.",
                "45% of students said it's main benefit was cost.",
                "The population reached 2.500.000 in 2020.",
              ],
              answers: [
                "The government's policy affects women's pay.",
                "In spring, many English teachers take a two-week holiday.",
                "Forty-five per cent of students said its main benefit was cost.",
                "The population reached 2,500,000 in 2020.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
