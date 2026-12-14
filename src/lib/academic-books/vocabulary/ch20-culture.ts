/** Vocabulary book, Chapter 20: Culture, arts and sport. */
import type { LangChapterBody } from "../types";

export const CULTURE: LangChapterBody = {
  kicker: "Part D · Topic vocabulary",
  intro: [
    "Culture questions ask who should pay for museums, how to save traditional crafts and languages, whether athletes earn too much and whether hosting big sporting events is worth the cost. Band 9 answers treat culture as something with a cost and a value: who pays, who benefits and what is lost if nobody does.",
    "V-56 covers culture, heritage and the arts. V-57 covers sport and leisure, in writing and in speaking.",
  ],
  covers: [
    "Museums and arts: admission charges, accessible, exhibitions, institutions, inspire.",
    "Heritage: traditional crafts, artisans, mass-produced, pass down, master a skill.",
    "Sport: elite athletes, revenue, sponsors, market forces, host an event, white elephants.",
    "Speaking: the sports you play or watch and what you do in your free time.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-24", "T2-25", "T2-61", "T2-80"] },
    { label: "Speaking", codes: ["P1-22", "P2-25"] },
  ],
  units: [
    {
      code: "V-56",
      title: "Culture, heritage and the arts",
      kicker: "Writing Task 2 · Culture",
      topic: "Culture",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Improve: **“Museums should be free because poor people cannot pay money to go.”**" },
            { k: "p", text: "Compare with T2-24 · Model A: **“The main argument for free entry is that it makes culture accessible to everyone, regardless of income.”** Notice: accessible and regardless of income say the same idea precisely and without judging anyone." },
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
                ["admission charge / entry fee", "noun", "money paid to go into a place", "[[admission charges]] prevent many people from enjoying them"],
                ["accessible", "adjective", "easy for people to reach, use or afford", "makes culture [[accessible]] to everyone"],
                ["institution", "noun", "an important public organisation", "these [[institutions]] exist to educate"],
                ["exhibition", "noun", "a public show of art or objects", "charges for special [[exhibitions]]"],
                ["craftsperson / artisan", "noun", "a person skilled at making things by hand", "help [[artisans]] to set up online shops"],
                ["mass-produced", "adjective", "made in large numbers in factories", "competition from [[mass-produced]] goods"],
                ["pass down", "phrasal verb", "give knowledge to younger people", "skills were [[passed down]] through families"],
                ["master", "verb", "learn to do something very well", "crafts take years of practice to [[master]]"],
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
                  code: "T2-24",
                  where: "A",
                  quote: "For a family with three children, even a fee of a few dollars per person can turn a museum visit into an occasional luxury, so many such families simply never go.",
                  mark: ["an occasional luxury"],
                },
                {
                  code: "T2-24",
                  where: "A",
                  quote: "However, we already accept that public libraries, parks and schools should be paid for collectively because they benefit society as a whole, and museums belong in the same category.",
                  mark: ["paid for collectively", "benefit society as a whole"],
                },
                {
                  code: "T2-24",
                  where: "B",
                  quote: "These visitors do not pay local taxes, and most of them have already spent a large sum on flights and hotels, so a modest entry fee is unlikely to discourage them.",
                  mark: ["a modest entry fee", "unlikely to discourage them"],
                },
                {
                  code: "T2-80",
                  where: "A",
                  quote: "The decline of traditional crafts is largely the result of competition from mass-produced goods.",
                  mark: ["The decline of traditional crafts", "mass-produced goods"],
                },
                {
                  code: "T2-80",
                  where: "A",
                  quote: "Because many crafts take years of practice to master, once one generation stops learning them, the knowledge can disappear permanently with the death of the older masters.",
                  mark: ["take years of practice to master", "disappear permanently"],
                },
                {
                  code: "T2-80",
                  where: "B",
                  quote: "Once young people see master craftspeople being admired rather than pitied, they are far more likely to want to follow them.",
                  mark: ["admired rather than pitied"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T2-80 has two Band 9 models with different causes. Model A says the problem is economic (crafts “no longer provide a decent income”); Model B says it is about status (crafts “are often seen as old-fashioned”). Each essay then chooses solutions that fit its cause. Band 9 vocabulary follows the argument: once you name the cause precisely, the right words for the solution follow." },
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
                { before: ["charge", "abolish", "pay"], word: "an entry fee", after: [] },
                { before: ["preserve", "revive", "keep alive"], word: "a tradition", after: [] },
                { before: ["make", "keep"], word: "culture", after: ["accessible to everyone"] },
                { before: ["hold", "visit", "put on"], word: "an exhibition", after: [] },
                { before: ["at risk of", "in danger of"], word: "disappearing", after: [] },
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
                ["Museums should be free for everyone can visit.", "Museums should be free so that everyone can visit.", "Use so that before a clause."],
                ["traditional culture is disappeared", "traditional culture is disappearing", "disappear has no passive."],
                ["The government should keep the culture.", "The government should preserve the culture.", "preserve is the precise verb."],
                ["a handmade", "a handmade product / handmade goods", "handmade is an adjective."],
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
              id: "20.1",
              title: "Culture words",
              instr: "Complete each sentence with one word.",
              items: [
                "Free entry makes culture __ to everyone.",
                "Many museums charge for special __.",
                "Skills were passed __ through families.",
                "Crafts face competition from mass-__ goods.",
                "Some crafts take years to __.",
              ],
              answers: ["accessible", "exhibitions", "down", "produced", "master"],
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
                { text: "The main argument for free entry is that it makes culture accessible to everyone, regardless of income.", code: "T2-24 A" },
                { text: "The decline of traditional crafts is largely the result of competition from mass-produced goods.", code: "T2-80 A" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-57",
      title: "Sport, leisure and free time",
      kicker: "Writing Task 2 and Speaking · Sport",
      topic: "Sport",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Improve: **“Footballers get too much money, it is not fair with nurses.”**" },
            { k: "p", text: "Compare with T2-25 · Model B: **“The central problem is that the difference in pay has nothing to do with how much each job contributes to people's lives.”** Notice the precise idea: pay is not linked to contribution." },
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
                ["elite athlete", "noun", "a sportsperson at the very top level", "why [[elite athletes]] earn such enormous sums"],
                ["revenue", "noun", "money that an organisation receives", "the vast [[revenue]] they generate"],
                ["sponsor", "noun / verb", "a company that pays to be connected with a person or event", "[[sponsors]] pay star players"],
                ["market forces", "noun", "supply and demand deciding prices and pay", "the result of [[market forces]]"],
                ["host", "verb", "hold an event in your country", "the right to [[host]] global sporting events"],
                ["white elephant", "noun", "an expensive thing that is no longer useful", "so-called '[[white elephants]]'"],
                ["take up", "phrasal verb", "start doing a sport or hobby", "inspire young people to [[take up]] sport"],
                ["stay active", "phrase", "keep doing physical exercise", "a conscious effort to [[stay active]]"],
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
                  code: "T2-25",
                  where: "A",
                  quote: "Television companies pay billions for the right to broadcast major leagues, and sponsors pay star players to wear their products because millions of fans watch them every week.",
                  mark: ["the right to broadcast major leagues", "sponsors pay star players"],
                },
                {
                  code: "T2-25",
                  where: "A",
                  quote: "Seen in this light, their pay is the result of market forces rather than a reward that has been taken from anyone else.",
                  mark: ["Seen in this light", "the result of market forces"],
                },
                {
                  code: "T2-25",
                  where: "B",
                  quote: "An athlete, however talented, provides entertainment, which is enjoyable but not essential.",
                  mark: ["however talented", "enjoyable but not essential"],
                },
                {
                  code: "T2-61",
                  where: "A",
                  quote: "For a few weeks, the host country is the focus of global media coverage, which can improve its international image and encourage future tourism and investment.",
                  mark: ["global media coverage", "improve its international image"],
                },
                {
                  code: "T2-61",
                  where: "A",
                  quote: "Several past hosts have been left with huge stadiums that are rarely used after the closing ceremony but remain expensive to maintain, so-called 'white elephants'.",
                  mark: ["expensive to maintain", "white elephants"],
                },
                {
                  code: "P1-22",
                  where: "Q1B",
                  quote: "It's the only exercise I genuinely enjoy, probably because it doesn't feel like a workout.",
                  mark: ["doesn't feel like a workout"],
                },
                {
                  code: "P1-22",
                  where: "Q4B",
                  quote: "Watching a match with friends, with everyone shouting at the screen, is a great social event.",
                  mark: ["a great social event"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T2-25 · Model A agrees that the pay gap is unfair but moves the problem: “the real problem is not that athletes are paid too much; it is that the people who teach and care for us are paid too little.” The phrase **paid too much / paid too little** turns the question around in a few words. A Band 9 position is often a precise reframing of the question, not just a yes or no." },
          ],
        },
        {
          k: "panel",
          tone: "idiom",
          title: "Written to spoken: say it naturally",
          body: [
            {
              k: "register",
              head: ["In a Task 2 essay", "In the Speaking test"],
              rows: [
                ["engage in physical activity", "do some exercise / keep fit"],
                ["participate in sport", "play badminton / go swimming"],
                ["spectators", "watching with friends, everyone shouting at the screen"],
                ["I have limited leisure time", "I don't get much free time these days"],
                ["I have little aptitude for sport", "I'm not very sporty"],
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
                ["I play swimming.", "I go swimming.", "go + -ing for swimming, running, cycling; play + ball games."],
                ["I do exercise in the gym every day.", "I work out at the gym most days.", "at the gym is more natural."],
                ["Athletes' salary is too high.", "Athletes' salaries are too high. / Athletes are paid too much.", "Plural owners need a plural noun."],
                ["I am a fan of football very much.", "I'm a big football fan.", "a big fan of."],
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
              id: "20.2",
              title: "Your answers",
              instr: "Answer in two or three sentences. Sample answers are in the key.",
              lines: true,
              items: ["What sport or exercise do you do?", "Do you prefer playing sport or watching it?", "Should countries spend money on hosting big sporting events?"],
              answers: [
                "I go swimming a couple of times a week. It's the only exercise I really enjoy, because it doesn't feel like a workout, and I come out feeling relaxed.",
                "Playing, definitely. I get restless if I sit for too long, although watching a big match with friends is a great social event.",
                "Only if they can use the stadiums afterwards. Otherwise they end up with white elephants that are expensive to maintain, and that money could have gone on parks and sports clubs for ordinary people.",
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
      title: "Chapter review",
      body: [
        {
          k: "exercise",
          id: "20.3",
          title: "Topic paragraph",
          instr: "Question: Should governments pay to keep museums free for everyone? Write a body paragraph using at least five words from this chapter. A model answer is in the key.",
          lines: true,
          items: ["Free museums"],
          answers: [
            "The strongest argument for free entry is that museums exist to educate the whole public. Even a modest admission charge can turn a visit into an occasional luxury for a large family, whereas free entry allows students and elderly people to return again and again. We already pay for libraries and parks collectively because they benefit society as a whole, and museums are institutions of the same kind. In addition, cafés, shops and charges for special exhibitions can cover part of the cost, so the burden on taxpayers is smaller than it seems.",
          ],
        },
      ],
    },
  ],
};
