/** Vocabulary book, Chapter 8: Taking a position. */
import type { LangChapterBody } from "../types";

export const POSITION: LangChapterBody = {
  kicker: "Part C · Vocabulary for Writing Task 2",
  intro: [
    "Task Response asks for “a clear position throughout”. That needs more than I think. Band 9 writers state a view with the right strength, admit the strongest point on the other side and then answer it, and weigh benefits against costs in words that show exactly how the balance falls.",
    "V-24 covers giving and supporting an opinion, in writing and in Speaking Part 3. V-25 teaches the language of concession and rebuttal. V-26 is the vocabulary of evaluation: advantages, drawbacks, outweigh and trade-off.",
  ],
  covers: [
    "Opinion phrases at three strengths, and where to put them.",
    "Reporting other views: Critics claim, Opponents point to, Supporters argue.",
    "Conceding (It is true that, Admittedly) and rebutting (However, this overlooks …).",
    "Evaluating: outweigh, a drawback, at the cost of, on balance, a price worth paying.",
    "Natural opinion language for Speaking Part 3.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-01", "T2-06", "T2-11", "T2-13", "T2-16", "T2-17", "T2-23", "T2-29", "T2-34", "T2-48", "T2-49", "T2-55"] },
    { label: "Speaking Part 3", codes: ["P2-01", "P2-02"] },
  ],
  units: [
    {
      code: "V-24",
      title: "Giving and supporting an opinion",
      kicker: "Task 2 and Speaking Part 3",
      topic: "Opinion",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Put these in order from weakest to strongest: **I am convinced that · I tend to think that · I believe that**." },
            { k: "p", text: "Answer: I tend to think that → I believe that → I am convinced that." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "table",
              head: ["Strength", "Writing", "Speaking"],
              rows: [
                ["strong", "I am convinced that …, I strongly support …, I firmly believe …", "I really think …, I'm quite sure …"],
                ["clear", "I believe that …, In my view, …, I agree / disagree that …", "I think …, I'd say …, Personally, …"],
                ["partial", "I agree only to some extent …, … but only if …", "It depends on …, To some extent, …"],
              ],
            },
            { k: "p", text: "Put your opinion in the introduction, at the start of each body paragraph (as a topic sentence) and in the conclusion. You do not need I think in every sentence: a clear topic sentence already shows your view." },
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
                  code: "T2-11",
                  where: "B",
                  quote: "In conclusion, because single-use plastic harms everyone while benefiting only the user for a moment, I am convinced that a complete ban is both fair and effective.",
                  mark: ["I am convinced that"],
                },
                {
                  code: "T2-17",
                  where: "A",
                  quote: "Asking healthy older people to work a few more years is, in my view, the fairer way to share the cost.",
                  mark: ["in my view"],
                  note: "The opinion phrase sits in the middle of the sentence, between commas: a natural, less mechanical position.",
                },
                {
                  code: "T2-48",
                  where: "B",
                  quote: "I strongly support free public transport, as its benefits to society as a whole far outweigh its costs.",
                  mark: ["I strongly support"],
                },
                { code: "P2-02", where: "P3Q4A", quote: "So I'd say it's positive as an option but worrying as a necessity.", mark: ["I'd say"] },
                { code: "P2-01", where: "P3Q2A", quote: "I think it depends on the situation.", mark: ["it depends on the situation"] },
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
                ["In my opinion, I think that …", "In my opinion, … / I think that …", "Two opinion phrases say the same thing twice."],
                ["I am agree with this view.", "I agree with this view.", "agree is a verb."],
                ["According to me, …", "In my view, …", "According to is for other people's views."],
                ["Part 3: “It depends.” (stops)", "It depends on the age of the students. For young children …", "Always say what it depends on."],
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
              id: "8.1",
              title: "Correct the opinion",
              instr: "Each sentence has one mistake. Correct it.",
              items: [
                "I am totally agree that zoos are cruel.",
                "According to me, homework should be banned.",
                "In my opinion, I believe cities are too crowded.",
                "I'm convincing that a ban would work.",
                "Personally speaking for me, I prefer the countryside.",
              ],
              answers: [
                "I totally agree that zoos are cruel.",
                "In my view, homework should be banned.",
                "In my opinion, cities are too crowded. / I believe cities are too crowded.",
                "I'm convinced that a ban would work.",
                "Personally, I prefer the countryside.",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-25",
      title: "Conceding and rebutting",
      kicker: "Task 2 · Argument",
      topic: "Concession",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Read the two sentences from T2-01 · Model A. Which one concedes (admits a point on the other side) and which one rebuts (answers it)?" },
            {
              k: "bullets",
              items: [
                "**A** Admittedly, it would be unrealistic to ignore typing.",
                "**B** However, this is an argument for adding typing to the curriculum, not for removing handwriting.",
              ],
            },
            { k: "p", text: "A concedes; B rebuts. Together they make the writer's position stronger, because the examiner sees that the writer has thought about the other side." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "table",
              head: ["Step", "Language"],
              rows: [
                ["report the other view", "Critics claim / object that …; Opponents point to …; Supporters of X argue that …; Some argue that …"],
                ["concede", "It is true that …; Admittedly, …; There is some truth in …; Although X has clear advantages, …"],
                ["rebut", "However, this overlooks / ignores …; this assumes that …; this does not mean that …; this is an argument for X, not for Y"],
                ["return to your view", "Nevertheless, …; Even so, …; On balance, …"],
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
                  code: "T2-06",
                  where: "B",
                  quote: "Critics claim that homeschooled children miss out on social development, but this assumes that school is the only place where children meet others.",
                  mark: ["Critics claim that", "this assumes that"],
                  note: "Report and rebut in one sentence.",
                },
                { code: "T2-13", where: "B", quote: "Opponents point to the dangers of accidents and radioactive waste.", mark: ["Opponents point to"] },
                { code: "T2-13", where: "A", quote: "It is true that nuclear power has one important advantage over most renewable sources.", mark: ["It is true that"] },
                { code: "T2-29", where: "A", quote: "However, this argument overlooks how much society as a whole depends on graduates.", mark: ["this argument overlooks"] },
                { code: "T2-16", where: "B", quote: "The most persuasive argument is that working longer does not mean achieving more.", mark: ["The most persuasive argument", "does not mean"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "colloc",
          title: "Words for an argument",
          body: [
            {
              k: "colloc",
              items: [
                { before: ["a strong", "a persuasive", "a convincing"], word: "argument", after: ["for something", "against something"] },
                { before: ["put forward", "support", "weaken"], word: "an argument", after: [] },
                { before: ["a valid", "a fair", "a serious"], word: "point", after: [] },
                { before: ["raise", "address", "dismiss"], word: "a concern", after: ["about something"] },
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
                ["Although it is true, but it is expensive.", "Although it is true, it is expensive.", "Although and but never go together."],
                ["Critics claim that … They are wrong.", "Critics claim that …, but this overlooks …", "Explain why the other view is weak."],
                ["Admittedly, this is right. However, this is not right.", "Admittedly, typing is quicker. However, this is an argument for …", "Name the point exactly."],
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
              id: "8.2",
              title: "Concede and rebut",
              instr: "Complete each sentence with a word or phrase from this unit.",
              items: [
                "__ that online learning is cheaper, but this __ the value of meeting teachers in person.",
                "__ of zoos argue that they protect endangered species.",
                "__, cars are convenient. __, they are the main cause of traffic jams.",
                "Free entry does not __ that museums earn nothing.",
              ],
              answers: ["It is true … overlooks / ignores", "Supporters", "Admittedly … However / Nevertheless", "mean"],
            },
          ],
        },
      ],
    },
    {
      code: "V-26",
      title: "Evaluating: advantages, drawbacks and trade-offs",
      kicker: "Task 2 · Advantages and disadvantages",
      topic: "Evaluation",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "The question asks: “Do the advantages outweigh the disadvantages?” Write one sentence that answers it for electric cars." },
            { k: "p", text: "Model (T2-55 · Model A): **Although this change has some drawbacks, I believe its advantages are considerably greater.**" },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "words",
              rows: [
                ["outweigh", "verb", "be more important than", "its benefits far [[outweigh]] its costs"],
                ["be outweighed by", "passive", "be less important than", "these risks [[are outweighed by]] …"],
                ["drawback", "noun", "a disadvantage", "This change has some [[drawbacks]]."],
                ["trade-off", "noun", "losing one thing to gain another", "a [[trade-off]] between cost and safety"],
                ["at the cost of", "phrase", "while losing something", "faster growth [[at the cost of]] cleaner air"],
                ["a price worth paying", "phrase", "a cost that is acceptable", "Higher fares are [[a price worth paying]] for safer roads."],
                ["on balance", "phrase", "after considering both sides", "[[On balance]], I believe …"],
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
                  code: "T2-49",
                  where: "A",
                  quote: "Although this policy can cause problems if it is poorly implemented, I believe its advantages clearly outweigh its disadvantages.",
                  mark: ["clearly outweigh its disadvantages"],
                },
                {
                  code: "T2-23",
                  where: "A",
                  quote: "Nevertheless, these risks are outweighed by the fact that tourism often gives traditions a reason to survive.",
                  mark: ["are outweighed by the fact that"],
                },
                {
                  code: "T2-34",
                  where: "B",
                  quote: "However, I believe these benefits are outweighed by the ways in which technology reduces genuine human contact.",
                  mark: ["are outweighed by the ways in which"],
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
                ["The advantages are outweigh the disadvantages.", "The advantages outweigh the disadvantages.", "outweigh is a verb."],
                ["The disadvantages are outweighed than the advantages.", "The disadvantages are outweighed by the advantages.", "outweighed by."],
                ["Only describing advantages and disadvantages, with no answer.", "State which side is greater in the introduction and conclusion.", "The question asks for a judgement."],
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
              id: "8.3",
              title: "Evaluate",
              instr: "Rewrite each sentence using the word in brackets.",
              lines: true,
              items: [
                "The benefits of tourism are greater than the problems. (outweigh)",
                "Working from home saves time, but people feel lonelier. (trade-off)",
                "Cities grew quickly, but the air became more polluted. (at the cost of)",
                "The costs of the metro are high, but I think they are acceptable. (a price worth paying)",
              ],
              answers: [
                "The benefits of tourism outweigh the problems.",
                "Working from home involves a trade-off between saving time and feeling lonelier.",
                "Cities grew quickly at the cost of cleaner air.",
                "The high cost of the metro is a price worth paying.",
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
          id: "8.4",
          title: "A balanced paragraph",
          instr: "Question: Some people think all museums should be free. Write a short paragraph that (1) states your view, (2) reports and concedes one opposing point and (3) rebuts it. A model answer is in the key.",
          lines: true,
          items: ["Free museums"],
          answers: [
            "I strongly support free entry to public museums. Critics claim that museums would lose the income they need to survive, and it is true that ticket sales pay for some of their work. However, this argument overlooks the fact that free museums attract far more visitors, who spend money in cafés and shops, and that the state can fund museums in the same way as libraries. On balance, the loss of ticket income is a price worth paying for culture that everyone can enjoy.",
          ],
        },
      ],
    },
  ],
};
