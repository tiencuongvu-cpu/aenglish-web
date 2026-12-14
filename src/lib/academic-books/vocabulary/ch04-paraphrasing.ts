/** Vocabulary book, Chapter 4: Paraphrasing. */
import type { LangChapterBody } from "../types";

export const PARAPHRASING: LangChapterBody = {
  kicker: "Part A · How words work",
  intro: [
    "Paraphrasing means saying the same idea in different words without changing its meaning. It is the first thing an examiner sees in both tasks, because your introduction has to restate the question, and it shows at once whether your vocabulary is flexible or whether you can only copy.",
    "V-12 shows which synonyms really match and which only look similar. V-13 teaches the most powerful paraphrasing tool, changing the word class (grow → growth, rely on → reliance). V-14 puts both together and shows step by step how the Band 9 models restate the question in their first sentence.",
  ],
  covers: [
    "Synonyms that keep the exact meaning, and false synonyms that change it.",
    "Paraphrasing by changing the word class: verb ↔ noun, adjective ↔ noun.",
    "Paraphrasing by changing the structure: active ↔ passive, clause ↔ phrase.",
    "A three-step method for the first sentence of Task 1 and Task 2.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-05", "T1-17"] },
    { label: "Writing Task 2", codes: ["T2-02", "T2-13", "T2-16", "T2-19", "T2-26", "T2-36", "T2-49", "T2-55"] },
  ],
  units: [
    {
      code: "V-12",
      title: "Synonyms that really match",
      kicker: "Paraphrasing · Writing",
      topic: "Synonyms",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "The question says **“young people should take a year off”**. Which paraphrase keeps the meaning? **A** teenagers should have a holiday · **B** school leavers should spend a year working or travelling · **C** children should stop studying." },
            { k: "p", text: "**B**, from T2-02 · Model A. A changes a year into a holiday; C changes young people into children and adds a new idea." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "Very few English words are exact synonyms. Before you swap a word, check three things: **meaning** (does it mean the same here?), **strength** (is it stronger or weaker?) and **grammar** (does it take the same preposition and structure?). If a synonym fails any test, keep the original word: repeating one key word is much better than changing the meaning." },
            { k: "p", text: "Some words have no good synonym: **university, energy, salary, pollution**. Keep them and paraphrase the words around them." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Safe synonyms for common question words",
          body: [
            {
              k: "table",
              head: ["In the question", "Safe paraphrase", "Careful"],
              rows: [
                ["young people", "school leavers, teenagers, the younger generation", "children (too young), kids (informal)"],
                ["the elderly / old people", "older people, senior citizens, people over 65", "the old (sounds rude)"],
                ["the government", "the state, the authorities, policymakers", "the country (not the same thing)"],
                ["employees / workers", "staff, the workforce, people in work", "labourers (only manual work)"],
                ["important", "essential, crucial, a priority", "famous (wrong meaning)"],
                ["increase (verb)", "rise, grow, go up", "develop (not always bigger)"],
                ["benefits", "advantages, positive effects", "profits (only money)"],
                ["problem", "issue, difficulty, challenge", "trouble (informal), crisis (much stronger)"],
                ["ban", "prohibit, forbid, outlaw", "restrict, limit (weaker)"],
                ["rapidly", "quickly, fast, at a rapid pace", "suddenly (a different idea)"],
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
                {
                  code: "T2-55",
                  where: "A",
                  quote: "Electric vehicles are quickly becoming a common sight on the roads of many countries, gradually replacing cars that run on petrol and diesel.",
                  mark: ["Electric vehicles", "quickly becoming a common sight", "cars that run on petrol and diesel"],
                  note: "The question said “electric cars are rapidly replacing petrol and diesel cars”. Every key phrase is paraphrased, but the meaning is the same.",
                },
                {
                  code: "T2-36",
                  where: "A",
                  quote: "People disagree about whether good health is mainly a personal responsibility or a duty of the state.",
                  mark: ["a personal responsibility", "a duty of the state"],
                  note: "Question: “individuals are responsible for their own health … governments should take responsibility”.",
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
                ["Question: “Should cars be banned?” → whether vehicles should be limited", "whether private cars should be prohibited", "limited is weaker than banned: the meaning changes."],
                ["Question: “the elderly” → the aged ones", "older people", "A dictionary synonym that sounds unnatural."],
                ["Question: “crime” → criminality", "crime", "Keep a word if the synonym is rare or strange."],
                ["Question: “university students” → academic learners", "students at university", "Paraphrase must stay clear."],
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
              id: "4.1",
              title: "Same meaning or not?",
              instr: "Write S if the paraphrase keeps the meaning and D if it changes it.",
              items: [
                "the government should ban fast food advertising → the authorities should prohibit adverts for fast food",
                "many people move to cities → a few people migrate to urban areas",
                "the number of tourists increased → tourist numbers rose",
                "workers should retire at 65 → employees should stop working at 65",
                "online shopping is replacing high-street shops → online shopping is helping high-street shops",
                "parents are responsible for their children's diet → it is parents' duty to decide what their children eat",
              ],
              answers: ["S", "D (many ≠ a few)", "S", "S", "D (replacing ≠ helping)", "S"],
            },
          ],
        },
      ],
    },
    {
      code: "V-13",
      title: "Changing the word class",
      kicker: "Paraphrasing · Writing",
      topic: "Word class",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Rewrite with a noun instead of the verb in bold: **“The number of students grew rapidly.”**" },
            { k: "p", text: "Answer: **There was rapid growth in the number of students.** The verb **grew** becomes the noun **growth**, and the adverb **rapidly** becomes the adjective **rapid**." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "When you change the word class of a key word, the words around it must change too. A **verb + adverb** becomes an **adjective + noun**. An **adjective** after be becomes a **noun** after have or show. This lets you keep the exact word and still produce a completely new sentence." },
            {
              k: "formula",
              rows: [
                ["verb + adverb → adjective + noun", "rose sharply → a sharp rise", "Task 1 trends"],
                ["rely on → reliance on / dependence on", "we rely on cars → our reliance on cars", "Task 2 causes"],
                ["be + adjective → noun", "people are aware → public awareness", "Task 2 introductions"],
                ["noun → verb", "the introduction of a tax → introducing a tax", "making a sentence simpler"],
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
                {
                  code: "T2-13",
                  where: "A",
                  quote: "As the world tries to reduce its dependence on coal and gas, some people claim that nuclear power is the only realistic way to produce enough clean energy.",
                  mark: ["its dependence on coal and gas"],
                  note: "The noun **dependence on** lets the writer add background that the question did not give.",
                },
                {
                  code: "T2-19",
                  where: "A",
                  quote: "It has been proposed that every teenager should spend some time doing unpaid work for their local community, for example in hospitals, libraries or parks.",
                  mark: ["It has been proposed that"],
                  note: "Question: “Some people believe … should be required”. A passive with a reporting verb replaces “some people believe”.",
                },
                {
                  code: "T1-05",
                  where: "A",
                  quote: "The line graph shows the proportion of paper, glass, metal cans and plastic from households that was recycled in one country at five-year intervals between 2000 and 2025.",
                  mark: ["the proportion of", "that was recycled"],
                  note: "Question: “the percentage of four types of household waste that was recycled”. **household waste** becomes the four materials **from households**.",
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
                ["There was a sharply rise in sales.", "There was a sharp rise in sales.", "An adjective, not an adverb, goes before a noun."],
                ["Sales increase dramatic.", "Sales increased dramatically.", "An adverb, not an adjective, describes a verb."],
                ["The depend on cars is growing.", "Dependence on cars is growing.", "Use the noun after the or as a subject."],
                ["People's aware of pollution is low.", "People's awareness of pollution is low.", "aware (adjective) → awareness (noun)."],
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
              id: "4.2",
              title: "Change the word class",
              instr: "Rewrite each sentence, starting with the words given.",
              lines: true,
              items: [
                "Unemployment fell slightly in 2020. → There was …",
                "Young people rely heavily on social media. → Young people's …",
                "Many people are not aware of the risks. → There is little …",
                "The city's population grew rapidly. → The city experienced …",
                "Governments should invest more in public transport. → More … ",
              ],
              answers: [
                "There was a slight fall in unemployment in 2020.",
                "Young people's heavy reliance on social media …",
                "There is little awareness of the risks.",
                "The city experienced rapid population growth.",
                "More government investment in public transport is needed.",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-14",
      title: "Paraphrasing the question in your introduction",
      kicker: "Paraphrasing · Task 1 and Task 2",
      topic: "Introductions",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Question (T2-16): **“Some people think that all employees should work four days a week instead of five, for the same pay.”** Write your own first sentence before you read the model below." },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Three steps",
          body: [
            {
              k: "bullets",
              items: [
                "**1 Keep** the words that have no good synonym (employees, university, nuclear power).",
                "**2 Change** the other key words: synonyms (V-12) and word class (V-13).",
                "**3 Change** the structure: a new subject, active ↔ passive, or a short background clause at the start (In recent years, …; As the world …).",
              ],
            },
            { k: "p", text: "Never copy more than three or four words in a row from the question. Examiners do not count copied words when they assess your vocabulary." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          sub: "Question → first sentence",
          body: [
            {
              k: "compare",
              head: ["Question", "Band 9 first sentence", "What changed"],
              rows: [
                [
                  "Some people think that all employees should work four days a week instead of five, for the same pay.",
                  "… some people now believe that every employee should work four days instead of five without any reduction in salary.",
                  "think → believe; all employees → every employee; for the same pay → without any reduction in salary.",
                ],
                [
                  "Private cars should be banned from the centres of large cities.",
                  "… some people believe that private cars should be banned from these areas.",
                  "A background sentence about traffic and noise comes first, so the centres of large cities becomes these areas.",
                ],
                [
                  "In some countries, children start learning a foreign language at primary school rather than at secondary school.",
                  "In a growing number of countries, children begin learning a foreign language in their first years of primary school instead of waiting until they are teenagers.",
                  "some → a growing number of; start → begin; rather than at secondary school → instead of waiting until they are teenagers.",
                ],
                [
                  "The graph below shows the average monthly rent for a one-bedroom flat in four cities between 2012 and 2024.",
                  "The graph shows the average monthly cost of renting a one-bedroom flat in London, Tokyo, Berlin and Hanoi between 2012 and 2024, given in US dollars.",
                  "rent (noun) → the cost of renting; four cities → their names; the unit is added.",
                ],
              ],
            },
            {
              k: "cites",
              items: [
                {
                  code: "T2-16",
                  where: "A",
                  quote: "In recent years, several companies have experimented with a four-day working week, and some people now believe that every employee should work four days instead of five without any reduction in salary.",
                  mark: ["every employee", "without any reduction in salary"],
                },
                {
                  code: "T2-49",
                  where: "A",
                  quote: "In a growing number of countries, children begin learning a foreign language in their first years of primary school instead of waiting until they are teenagers.",
                  mark: ["In a growing number of countries", "instead of waiting until they are teenagers"],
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
                ["Copying the question and adding “It is argued that”.", "Change the words and the structure.", "Copied words get no credit."],
                ["Changing every word: “Several individuals suppose that each worker ought to labour …”", "Some people believe that every employee should work …", "Forced synonyms sound strange and lose meaning."],
                ["Task 1: “The graph shows information about rent.”", "The graph shows the average monthly cost of renting a one-bedroom flat in …", "Too vague: say exactly what is measured, where and when."],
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
              id: "4.3",
              title: "Paraphrase the question",
              instr: "Write a first sentence for each question. Use the three steps. Sample answers are in the key.",
              lines: true,
              items: [
                "Some people believe that all teenagers should be required to do unpaid work in their local community.",
                "Some people believe that nuclear power is the only realistic way to provide enough clean energy for the world's growing needs.",
                "The graph below shows the percentage of four types of household waste that was recycled in one country between 2000 and 2025.",
              ],
              answers: [
                "It has been proposed that every teenager should spend some time doing unpaid work for their local community. (T2-19 · Model A)",
                "As the world tries to reduce its dependence on coal and gas, some people claim that nuclear power is the only realistic way to produce enough clean energy. (T2-13 · Model A)",
                "The line graph shows the proportion of paper, glass, metal cans and plastic from households that was recycled in one country at five-year intervals between 2000 and 2025. (T1-05 · Model A)",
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
          id: "4.4",
          title: "Paraphrase in two ways",
          instr: "Write two different paraphrases of each sentence: one with synonyms, one with a change of word class.",
          lines: true,
          items: [
            "The cost of housing has increased sharply in many cities.",
            "Governments should spend more money on public health.",
            "Many young people depend on their parents for longer than before.",
          ],
          answers: [
            "Synonyms: Housing prices have risen steeply in many urban areas. Word class: Many cities have seen a sharp increase in the cost of housing.",
            "Synonyms: The state should invest more in public health. Word class: Greater government spending on public health is needed.",
            "Synonyms: A large number of young adults rely on their parents for longer than in the past. Word class: Young people's dependence on their parents now lasts longer than before.",
          ],
        },
      ],
    },
  ],
};
