/** Vocabulary book, Chapter 15: Family and society. */
import type { LangChapterBody } from "../types";

export const SOCIETY: LangChapterBody = {
  kicker: "Part D · Topic vocabulary",
  intro: [
    "Questions about family and society ask how families are changing, how to care for older people, what children should do with their free time and how communities can stay connected. In Speaking, Part 2 often asks you to describe a person: a friend, a family member, an older person you admire. You need formal words for social trends and warm, precise words for people.",
    "V-44 covers family, children and ageing. V-45 covers communities, equality and social change. V-46 is the language for describing people in Speaking.",
  ],
  covers: [
    "Families: parents, grandparents, childcare, raise children, an ageing population, life expectancy.",
    "Society: generations, community, inequality, volunteering, loneliness, resentment.",
    "Describing character: patient, honest, generous, a sense of humour, close to someone.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-19", "T2-40", "T2-41", "T2-58", "T2-59"] },
    { label: "Speaking", codes: ["P1-01", "P1-02", "P2-01", "P2-02", "P2-04"] },
  ],
  units: [
    {
      code: "V-44",
      title: "Family, children and ageing",
      kicker: "Writing Task 2 · Family",
      topic: "Family",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Improve this sentence: **“Old people live longer now, so the country must pay more money for them.”**" },
            { k: "p", text: "Compare with T2-58 · Model A: **“As people live longer, they spend more years receiving pensions, and they are also more likely to need expensive medical care for chronic conditions such as heart disease and dementia.”**" },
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
                ["an ageing population", "noun", "a population with a rising share of older people", "[[an ageing population]] creates economic challenges"],
                ["life expectancy", "noun", "how long people are expected to live", "Improvements in healthcare have increased [[life expectancy]]."],
                ["childcare", "noun", "looking after children while parents work", "this unpaid [[childcare]] saves families money"],
                ["raise", "verb", "bring up a child", "[[raised]] in the same home by the same people"],
                ["birth rate", "noun", "the number of births per 1,000 people", "[[birth rates]] fall"],
                ["chronic condition", "noun", "an illness that lasts a long time", "[[chronic conditions]] such as heart disease"],
                ["supervised", "adjective", "watched by an adult", "a [[supervised]] setting"],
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
                  code: "T2-58",
                  where: "A",
                  quote: "Grandparents frequently look after their grandchildren, allowing parents to work, and this unpaid childcare saves families and governments a great deal of money.",
                  mark: ["look after their grandchildren", "unpaid childcare"],
                },
                {
                  code: "T2-58",
                  where: "B",
                  quote: "As the number of older people rises and birth rates fall, a shrinking workforce must pay higher taxes to support them.",
                  mark: ["birth rates fall", "a shrinking workforce"],
                },
                {
                  code: "T2-59",
                  where: "A",
                  quote: "In many societies, the average age at which people become parents has risen steadily, as young adults spend longer in education and establishing their careers.",
                  mark: ["the average age at which people become parents", "establishing their careers"],
                },
                {
                  code: "T2-41",
                  where: "B",
                  quote: "Children copy the language, manners and attitudes of their parents, and they are strongly influenced by teachers, friends and the culture in which they grow up.",
                  mark: ["are strongly influenced by", "grow up"],
                },
                {
                  code: "T2-40",
                  where: "A",
                  quote: "These activities also introduce children to coaches and friends outside school, and they take place in a supervised setting, which reassures parents who worry about safety.",
                  mark: ["a supervised setting", "reassures parents"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Choosing the right word",
          body: [
            {
              k: "compare",
              head: ["Word", "Use", "Example"],
              rows: [
                ["old people", "informal; can sound rude in essays", "(avoid in writing)"],
                ["older people", "neutral and polite", "Older people are staying healthy for longer."],
                ["the elderly", "formal, for very old people as a group", "care for the elderly"],
                ["senior citizens", "formal; people over retirement age", "free bus travel for senior citizens"],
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
                ["Parents should educate their children's manners.", "Parents should teach their children good manners.", "teach someone something."],
                ["grow up children", "bring up / raise children", "Children grow up; parents bring them up."],
                ["the population is aging old", "the population is ageing", "ageing already means getting older."],
                ["take care for the elderly", "take care of / care for the elderly", "take care of; care for."],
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
              id: "15.1",
              title: "Family words",
              instr: "Complete each sentence with one word.",
              items: [
                "Better healthcare has increased life __.",
                "Many grandparents provide free __ for their grandchildren.",
                "Falling birth __ mean fewer young workers.",
                "Children are strongly __ by their friends.",
                "Parents in cities often worry about their children's __.",
              ],
              answers: ["expectancy", "childcare", "rates", "influenced", "safety"],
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
                { text: "Grandparents frequently look after their grandchildren, allowing parents to work, and this unpaid childcare saves families and governments a great deal of money.", code: "T2-58 A" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-45",
      title: "Communities, equality and social change",
      kicker: "Writing Task 2 · Society",
      topic: "Community",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "What does **empathy** mean? Choose: **A** feeling sorry for someone · **B** understanding how another person feels · **C** being kind to animals." },
            { k: "p", text: "B. T2-19 · Model A: “community work develops empathy and responsibility.”" },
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
                ["community", "noun", "the people living in one area", "unpaid work for their local [[community]]"],
                ["empathy", "noun", "understanding others' feelings", "develops [[empathy]] and responsibility"],
                ["loneliness", "noun", "being unhappy because you are alone", "understand [[loneliness]] and old age"],
                ["disconnected", "adjective", "not feeling part of a group", "young people who feel [[disconnected]] from their community"],
                ["generation", "noun", "people born at about the same time", "resentment between [[generations]]"],
                ["inequality", "noun", "an unfair difference", "social [[inequality]]"],
                ["put down roots", "idiom", "settle in a place", "[[put down roots]] in a community"],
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
                  code: "T2-19",
                  where: "A",
                  quote: "A sixteen-year-old who spends a few hours each month reading to residents of a care home, however, comes to understand loneliness and old age in a way no textbook could explain.",
                  mark: ["residents of a care home", "loneliness and old age"],
                },
                {
                  code: "T2-19",
                  where: "A",
                  quote: "Those who could gain the most, such as young people who feel disconnected from their community, are the least likely to sign up.",
                  mark: ["feel disconnected from their community", "sign up"],
                },
                {
                  code: "T2-58",
                  where: "B",
                  quote: "In several countries, young adults already find it difficult to afford homes while paying high taxes, and this can create resentment between generations.",
                  mark: ["resentment between generations"],
                },
                {
                  code: "T2-58",
                  where: "B",
                  quote: "Many remain active, travel and take part in community life, and some continue to work well beyond the traditional retirement age.",
                  mark: ["take part in community life"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "colloc",
          title: "Collocations",
          body: [
            {
              k: "colloc",
              items: [
                { before: ["the local", "a close-knit", "a sense of"], word: "community", after: [] },
                { before: ["reduce", "widen", "social"], word: "inequality", after: [] },
                { before: ["the younger", "the older", "future"], word: "generations", after: [] },
                { before: ["do", "take part in"], word: "voluntary work", after: [] },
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
                ["The society is changing fast.", "Society is changing fast.", "No the for society in general."],
                ["the young generation people", "the younger generation / young people", "Choose one."],
                ["They feel loneliness.", "They feel lonely. / They suffer from loneliness.", "feel + adjective."],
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
              id: "15.2",
              title: "Society words",
              instr: "Choose the correct word.",
              items: [
                "Volunteering helps teenagers develop (empathy / sympathetic).",
                "Many older people living alone suffer from (loneliness / lonely).",
                "High house prices can create (resentment / resent) between generations.",
                "Families who stay in one area for years put down (roots / stems).",
              ],
              answers: ["empathy", "loneliness", "resentment", "roots"],
            },
          ],
        },
      ],
    },
    {
      code: "V-46",
      title: "Speaking about people in your life",
      kicker: "Speaking Parts 1 and 2 · People",
      topic: "Describing people",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Describe someone you are close to in three adjectives, then give an example for one of them. Compare with the models: Band 9 speakers never stop at the adjective." },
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
                  code: "P1-01",
                  where: "Q1A",
                  quote: "I have quite a wide circle of friends, but only three or four I'd call really close.",
                  mark: ["a wide circle of friends", "really close"],
                },
                {
                  code: "P1-01",
                  where: "Q1B",
                  quote: "I'm quite an introvert, so I'd rather have a small group of people I really trust than lots of friends I only see now and then.",
                  mark: ["quite an introvert", "now and then"],
                },
                {
                  code: "P2-04",
                  where: "A",
                  quote: "If I had to describe her in a few words, I'd say she's calm, honest and surprisingly funny.",
                  mark: ["calm, honest and surprisingly funny"],
                },
                {
                  code: "P2-02",
                  where: "B",
                  quote: "She has a wonderful sense of humour, and she's always the first to help when someone in the building is ill.",
                  mark: ["a wonderful sense of humour", "always the first to help"],
                },
                {
                  code: "P2-02",
                  where: "A",
                  quote: "I admire him mainly because he's shown me that getting old doesn't have to mean becoming closed-minded.",
                  mark: ["closed-minded"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Character words",
          body: [
            {
              k: "table",
              head: ["Instead of", "Try"],
              rows: [
                ["kind", "generous, caring, thoughtful, always the first to help"],
                ["funny", "has a great sense of humour, witty, surprisingly funny"],
                ["calm", "patient, easy-going, laid-back"],
                ["clever", "curious, sharp, open-minded, knowledgeable"],
                ["shy", "quiet, reserved, an introvert"],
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
                ["She is very kindness.", "She is very kind.", "kindness is a noun."],
                ["He is a humour person.", "He has a great sense of humour.", "have a sense of humour."],
                ["I and my mother are very close.", "My mother and I are very close.", "Put yourself last."],
                ["We know each other since 2015.", "We've known each other since 2015.", "Present perfect with since."],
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
              id: "15.3",
              title: "Your answers",
              instr: "Answer in two or three sentences. Sample answers are in the key.",
              lines: true,
              items: ["Do you have many friends?", "Who are you closest to in your family?", "Describe an older person you admire (one or two sentences)."],
              answers: [
                "Not that many, but I prefer it that way. I've got three really close friends, and I've known two of them since primary school.",
                "Probably my older sister. We used to argue all the time, but since I moved to Hanoi we've become really close, and she's the first person I call when something goes wrong.",
                "My grandfather. He's eighty but still incredibly curious, and he's shown me that getting old doesn't have to mean becoming closed-minded.",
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
          id: "15.4",
          title: "Topic paragraph",
          instr: "Question: Do the advantages of an ageing population outweigh the disadvantages? Write a paragraph on the advantages, using at least five words from this chapter. A model answer is in the key.",
          lines: true,
          items: ["An ageing population"],
          answers: [
            "Longer lives bring clear benefits to families and communities. Many older people stay healthy and active well beyond retirement, and grandparents often provide unpaid childcare, which allows parents to work. Older residents also take part in community life as volunteers, passing on their experience to the younger generation. Above all, rising life expectancy means that families have more years together, which strengthens the bonds between generations.",
          ],
        },
      ],
    },
  ],
};
