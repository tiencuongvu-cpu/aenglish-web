/** Vocabulary book, Chapter 1: How Lexical Resource is marked. */
import type { LangChapterBody } from "../types";

export const LEXICAL_RESOURCE: LangChapterBody = {
  kicker: "Part A · How words work",
  intro: [
    "Lexical Resource is one of the four criteria in both Writing and Speaking, so it is worth a quarter of each score. Many learners think it means “using difficult words”. It does not. Examiners ask four questions: Is your vocabulary wide enough to talk about the topic? Is it precise? Do the words go together naturally? Are they spelt and formed correctly?",
    "This chapter explains those four questions band by band, in plain English, and shows what the answers look like in the Band 9 models. Unit V-02 then deals with the most common trap of all: using rare words to impress, which usually lowers the score instead of raising it.",
  ],
  covers: [
    "The four things examiners look for in Lexical Resource: range, precision, collocation and accuracy.",
    "What changes from Band 6 to Band 7, and from Band 7 to Bands 8 and 9.",
    "Why one wrong word form or one unnatural collocation matters more than one “simple” word.",
    "When a less common word helps your score, and when it hurts it.",
    "How to check your own vocabulary in the last five minutes of the Writing test.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-02", "T1-06", "T1-13", "T1-42"] },
    { label: "Writing Task 2", codes: ["T2-12", "T2-14", "T2-70", "T2-76", "T2-78"] },
    { label: "Speaking", codes: ["P1-01", "P1-03", "P1-05", "P2-04"] },
  ],
  units: [
    {
      code: "V-01",
      title: "What examiners look for, from Band 6 to Band 9",
      kicker: "Lexical Resource · Writing and Speaking",
      topic: "Marking",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which sentence would score higher for vocabulary, A or B? Why?" },
            {
              k: "bullets",
              items: [
                "**A** The usage of the internet in India was very very small until 2008 but after that it increased very fast.",
                "**B** India's connection levels were negligible until 2008, but then roughly doubled in each subsequent interval.",
              ],
            },
            { k: "p", text: "B is the Band 9 version (T1-02 · Model A). It is not longer or more “difficult”. It is more **precise** (negligible, roughly doubled, each subsequent interval) and it has no errors (“usage of the internet” is unnatural; “very very” is repetitive)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The four questions examiners ask",
          body: [
            {
              k: "table",
              head: ["Question", "What it means", "Example of a problem"],
              rows: [
                ["1 Range", "Do you have enough words to discuss the topic without repeating yourself?", "Using “increase” six times in one Task 1 report."],
                ["2 Precision", "Do your words say exactly what you mean?", "“Many people” when you mean “most adults over 60”."],
                ["3 Collocation and style", "Do the words go together naturally, in the right register?", "“do a crime”, “make a research”, “kids” in an essay."],
                ["4 Accuracy", "Are spelling and word forms correct?", "“environment pollution”, “a succeed person”, “goverment”."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Band by band, in plain English",
          sub: "Our own summary for learners, not the official wording",
          body: [
            {
              k: "table",
              head: ["Band", "Range", "Precision and collocation", "Errors"],
              rows: [
                ["6", "Enough to do the task, with some repetition", "Tries less common words, sometimes inaccurately", "Some errors, but the meaning is clear"],
                ["7", "Enough to be flexible and precise", "Uses less common words with some awareness of style and collocation", "Occasional errors in word choice and form"],
                ["8", "Wide, used fluently and flexibly", "Uses less common words skilfully; rare slips in collocation", "Rare errors"],
                ["9", "Full flexibility and precise use", "Natural, sophisticated control", "Errors are extremely rare and only slips"],
              ],
            },
            { k: "p", text: "Notice what moves you up: not the **number** of rare words, but **precision**, **natural collocation** and **fewer errors**. A Band 9 answer can use mostly ordinary words." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Band 8 or Band 9: what makes the difference",
          body: [
            { k: "p", text: "Candidates at Band 8 already know plenty of words. The last band is about control: choosing the precise word every time and putting it with the right partners. These are the four places where Band 8 answers usually fall short." },
            {
              k: "table",
              head: ["Feature", "Band 8", "Band 9"],
              rows: [
                ["Range", "Wide, used fluently; now and then a safer, more general word where a precise one was available.", "Full flexibility: the exact word for each idea, even on an unfamiliar topic."],
                ["Collocation and style", "Less common words used skilfully, with rare slips in collocation or tone.", "Every word sits with its natural partners and fits the register, written or spoken."],
                ["Paraphrase", "Paraphrases well, with an occasional phrase repeated from the question.", "Restates the question and its own points naturally, without visible effort."],
                ["Errors", "Rare errors in word choice, word form or spelling.", "Only the kind of slip a careful native user might make."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          sub: "Ordinary words, used precisely",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T1-02",
                  where: "B",
                  quote: "Over the following twenty years, the pace of change varied markedly.",
                  mark: ["the pace of change", "varied markedly"],
                  note: "Nine words, no rare vocabulary, but **pace of change** and **varied markedly** summarise twenty years of data precisely.",
                },
                {
                  code: "T1-06",
                  where: "A",
                  quote: "Overall, the period saw a complete reversal in the country's energy mix: coal went from being the main source of electricity to the least important, while renewables rose from a negligible share to become the largest.",
                  mark: ["a complete reversal", "energy mix", "a negligible share"],
                  note: "**a complete reversal** names the whole trend in three words; the rest of the sentence proves it.",
                },
                {
                  code: "T2-76",
                  where: "A",
                  quote: "Depopulation also creates a vicious circle.",
                  mark: ["a vicious circle"],
                  note: "A less common phrase used exactly right: the writer then explains the circle step by step.",
                },
                {
                  code: "P1-01",
                  where: "Q1B",
                  quote: "I'm quite an introvert, so I'd rather have a small group of people I really trust than lots of friends I only see now and then.",
                  mark: ["quite an introvert", "now and then"],
                  note: "In Speaking, precision includes natural, everyday phrases like **now and then**. Formal words would sound wrong here.",
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Writing and Speaking are marked the same way, but sound different",
          body: [
            {
              k: "register",
              head: ["Writing (formal, precise)", "Speaking (natural, precise)"],
              rows: [
                ["Connection levels were **negligible**.", "Hardly anyone had the internet back then."],
                ["The number of tourists **rose considerably**.", "Tourism has really **taken off**."],
                ["Children **are exposed to** advertising.", "Kids **see** ads all the time."],
                ["I **would prefer** a small group of close friends.", "I'**d rather** have a few close friends."],
              ],
            },
            { k: "p", text: "Both columns can score Band 9 in their own test. The mistake is to use the left column in Speaking, or the right column in Writing." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "What pulls Lexical Resource down",
          body: [
            {
              k: "mistakes",
              rows: [
                ["The number of cars increased. The number of buses also increased. The number of bikes increased too.", "Car numbers rose sharply, bus numbers grew slightly and cycling also became more popular.", "Repetition: vary the verb and the structure."],
                ["People do many crimes.", "People commit many crimes.", "Wrong collocation: commit a crime."],
                ["It is a very big problem in nowaday society.", "It is a serious problem today.", "Vague (very big) and wrong form (nowadays, used alone)."],
                ["Kids are addicted to their phones and it's crazy.", "Many children spend excessive time on their phones.", "Informal words in an essay."],
                ["The goverment should take responsibility.", "The government should take responsibility.", "Spelling errors count, especially in common words."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Five-minute vocabulary check for Writing",
          body: [
            {
              k: "bullets",
              items: [
                "1. Circle any word you used three times or more. Change one or two.",
                "2. Find every “very”, “big”, “good”, “bad”, “thing” and “a lot of”. Replace them with a precise word where you can.",
                "3. Check noun/adjective forms: environment / environmental, economy / economic, success / successful.",
                "4. Check plurals of uncountable nouns: information, advice, equipment, research, pollution.",
                "5. Check spelling of the words in the question: copy them exactly.",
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
              title: "Which question?",
              instr: "Each sentence has one vocabulary problem. Is it range (R), precision (P), collocation (C) or accuracy (A)? Then correct it.",
              items: [
                "Many people think that university is good.",
                "Governments should make more efforts to reduce crime.",
                "The goverment should invest in hospitals.",
                "Sales increased. Profits increased. Costs increased as well.",
                "Unemployment is a big economy problem.",
                "Young people should do exercise to keep their health.",
              ],
              answers: [
                "P · Many adults believe that a degree improves career prospects.",
                "C · Governments should make a greater effort / do more to reduce crime.",
                "A · The government should invest in hospitals.",
                "R · Sales and profits rose, and costs went up as well.",
                "A · Unemployment is a serious economic problem.",
                "C · Young people should take exercise to stay healthy.",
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
                { text: "Over the following twenty years, the pace of change varied markedly.", code: "T1-02 B" },
                { text: "Depopulation also creates a vicious circle.", code: "T2-76 A" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-02",
      title: "Less common words: when they help and when they hurt",
      kicker: "Lexical Resource · Writing and Speaking",
      topic: "Marking",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "A student wrote: **“Nowadays, the utilisation of automobiles has escalated exponentially, which engenders a plethora of detrimental ramifications.”** What does the sentence mean? Is it Band 9?" },
            { k: "p", text: "It means “More and more people use cars, which causes many problems.” It is not Band 9: the words are rare but imprecise (exponentially is a mathematical claim), the style is unnatural, and the reader has to work hard. Examiners call this **inappropriate** use of less common vocabulary." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **less common word** helps your score only when it is the **most precise word** for your meaning and you use it with its natural partners. Use it because it says something better, not because it looks impressive." },
            {
              k: "table",
              head: ["Helps your score", "Hurts your score"],
              rows: [
                ["It is more precise than the common word (negligible = so small it does not matter).", "It means the same as a common word but sounds grander (utilise = use)."],
                ["You know its collocations (a negligible share, a vicious circle).", "You guess its partners (a negligible amount of importance)."],
                ["It fits the register (formal essay, natural speech).", "It is formal in Speaking or slang in Writing."],
                ["One or two per paragraph, where they matter.", "One in every clause."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          sub: "Less common words used precisely",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T1-13",
                  where: "B",
                  quote: "Ticket sales hardly changed, moving between 165 and 176 million, while streaming grew from a negligible 2 million subscriptions to 41 million.",
                  mark: ["hardly changed", "a negligible 2 million"],
                  note: "**negligible** is used with a figure, which shows exactly how small it was.",
                },
                {
                  code: "T2-70",
                  where: "B",
                  quote: "Because consumption lies at the root of the problem, solutions must reduce our impact at every level.",
                  mark: ["lies at the root of the problem"],
                  note: "An idiomatic phrase in formal writing: precise (the deepest cause) and natural.",
                },
                {
                  code: "T2-12",
                  where: "A",
                  quote: "If all zoos were closed, these breeding programmes would end, and for some of the rarest species, there would be no safety net left.",
                  mark: ["no safety net left"],
                  note: "A metaphor that the reader understands at once. This is the kind of “less common” language examiners reward.",
                },
                {
                  code: "P2-04",
                  where: "P3Q2B",
                  quote: "I'd say they're the family's memory and its safety net.",
                  mark: ["the family's memory and its safety net"],
                  note: "The same phrase in Speaking, about grandparents: natural and memorable.",
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Simple is often better",
          sub: "Words learners use to impress, and the plain word a Band 9 writer would choose",
          body: [
            {
              k: "compare",
              head: ["Avoid (usually)", "Better", "Why"],
              rows: [
                ["utilise", "use", "Utilise adds nothing except length."],
                ["commence", "start, begin", "Commence is legal or ceremonial English."],
                ["a plethora of", "many, a wide range of", "Plethora sounds unnatural in most essays."],
                ["exponentially", "rapidly, dramatically", "Exponential is a precise mathematical pattern; use it only if the data show it."],
                ["nowadays (in every essay)", "today, in recent years, now", "Overused openings tell the examiner the sentence is memorised."],
                ["in a nutshell", "In conclusion, / Overall,", "Too informal for an essay."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "idiom",
          title: "Idioms in Speaking",
          body: [
            { k: "p", text: "Idioms can show Band 8 and 9 control in Speaking, but only when they are natural for the situation. **It's raining cats and dogs** or **a piece of cake** in every answer sounds memorised. Phrases like **now and then**, **a bit of a disaster** and **pretty early on** are more natural and still show range." },
            {
              k: "cites",
              items: [
                {
                  code: "P1-01",
                  where: "Q2B",
                  quote: "And once a month or so we cook dinner together at someone's flat, which usually turns into a bit of a disaster but a lot of fun.",
                  mark: ["once a month or so", "turns into a bit of a disaster"],
                },
                {
                  code: "P1-05",
                  where: "Q1A",
                  quote: "It's best known for its seafood and its harbour, so if you grow up there, you get used to the smell of the sea pretty early on.",
                  mark: ["best known for", "get used to", "pretty early on"],
                },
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
                ["This phenomenon has detrimental ramifications on youngsters.", "This trend harms young people. / This trend has serious effects on young people.", "Rare words with a wrong preposition (ramifications for) and the wrong style (youngsters)."],
                ["The government should eradicate traffic jams.", "The government should reduce traffic congestion.", "Eradicate means destroy completely (disease, poverty); it is too strong here."],
                ["Tourism is a double-edged sword. Technology is a double-edged sword.", "Tourism has both benefits and costs.", "A memorised idiom used again and again loses its value."],
                ["In a nutshell, I strongly believe that …", "In conclusion, I believe that …", "Informal idiom in a formal conclusion."],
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
              id: "1.2",
              title: "Make it natural",
              instr: "Rewrite each sentence in clear, precise English. Keep one less common word only if it is the most precise choice.",
              lines: true,
              items: [
                "Nowadays, a plethora of individuals utilise public transportation.",
                "The quantity of tourists commenced to escalate exponentially in 2010.",
                "In a nutshell, technology is a double-edged sword.",
                "Smoking has detrimental ramifications on people's health.",
              ],
              answers: [
                "Many people now use public transport.",
                "Tourist numbers began to rise rapidly in 2010.",
                "In conclusion, technology brings both benefits and risks.",
                "Smoking seriously damages people's health.",
              ],
            },
            {
              k: "exercise",
              id: "1.3",
              title: "Precise or not?",
              instr: "Is the word in bold used precisely (✓) or not (✗)? Correct the ✗ sentences.",
              items: [
                "Car ownership rose from a **negligible** level to almost half of households.",
                "The government should **eradicate** long queues at hospitals.",
                "Poverty **lies at the root of** many health problems.",
                "Prices rose **exponentially** from $10 to $12.",
                "Low wages and high rents create a **vicious circle** for young workers.",
              ],
              answers: [
                "✓",
                "✗ · reduce / shorten long queues",
                "✓",
                "✗ · rose slightly / gradually from $10 to $12",
                "✓ (if you then explain the circle)",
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
                { text: "Because consumption lies at the root of the problem, solutions must reduce our impact at every level.", code: "T2-70 B" },
                { text: "I'm quite an introvert, so I'd rather have a small group of people I really trust than lots of friends I only see now and then.", code: "P1-01 Q1B" },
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
      title: "Chapter review",
      body: [
        {
          k: "exercise",
          id: "1.4",
          title: "Edit a paragraph",
          instr: "This paragraph would score about Band 5.5 for vocabulary. Find and fix at least eight problems. A model answer is in the key.",
          lines: true,
          items: [
            "Nowadays, many people think that kids should learn a lot of things at school. Learning is very very important for there future and it has a lot of good effects. For example, they can make many knowledges and find a good job. In a nutshell, education is a double-edged sword but it is very important for the society.",
          ],
          answers: [
            "Many people believe that schools should give children a broad education. What they learn at school shapes their future: it builds their knowledge, develops their skills and improves their chances of finding rewarding work. Education also benefits society as a whole, because a well-educated population is more productive and better informed. In conclusion, although schooling has some costs, its value to both individuals and society is considerable.",
          ],
        },
      ],
    },
  ],
};
