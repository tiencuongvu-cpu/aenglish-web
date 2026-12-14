/** Vocabulary book, Chapter 19: Travel and globalisation. */
import type { LangChapterBody } from "../types";

export const TRAVEL: LangChapterBody = {
  kicker: "Part D · Topic vocabulary",
  intro: [
    "This chapter covers tourism, globalisation, migration and the spread of English. These questions reward balance: tourism brings money and also pushes residents out; globalisation spreads local food worldwide and also makes shopping streets look the same. Band 9 answers name both effects precisely and then judge which is greater.",
    "V-53 covers tourism. V-54 covers globalisation, migration and language. V-55 is the spoken language of trips and places.",
  ],
  covers: [
    "Tourism: mass tourism, cultural heritage, souvenirs, commercial, residents, preserve.",
    "Globalisation: cultural diversity, sameness, distinctive, endangered languages, a common language.",
    "Migration: a brain drain, emigrants, send money home, opportunities for promotion.",
    "Speaking: places you have visited, places you would go back to and why.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-23", "T2-45", "T2-98", "T2-99"] },
    { label: "Speaking", codes: ["P2-06", "P2-07"] },
  ],
  units: [
    {
      code: "V-53",
      title: "Tourism and its effects",
      kicker: "Writing Task 2 · Tourism",
      topic: "Tourism",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Improve: **“Tourism makes local people lose their culture because many tourists come.”**" },
            { k: "p", text: "Compare with T2-23 · Model A: **“It must be acknowledged that tourism can turn culture into a commercial performance.”** Notice: one exact image (a commercial performance) instead of the vague “lose their culture”." },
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
                ["mass tourism", "noun", "travel by very large numbers of people to the same places", "[[mass tourism]] has brought millions of visitors"],
                ["cultural heritage", "noun", "traditions, buildings and skills passed down from the past", "preserve [[cultural heritage]]"],
                ["commercial", "adjective", "done mainly to make money", "a [[commercial]] performance"],
                ["distort", "verb", "change something so that it is no longer true or accurate", "tourism can [[distort]] local traditions"],
                ["souvenir", "noun", "a thing bought to remember a place", "cheap [[souvenirs]]"],
                ["resident", "noun", "a person who lives in a place", "renting homes to [[residents]]"],
                ["unevenly shared", "phrase", "divided unfairly", "this money is often [[unevenly shared]]"],
                ["restore", "verb", "repair an old building to its original state", "[[restore]] historic buildings"],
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
                  code: "T2-23",
                  where: "A",
                  quote: "Similarly, traditional markets can fill with cheap souvenirs designed to please foreign visitors rather than to serve local needs.",
                  mark: ["cheap souvenirs", "rather than to serve local needs"],
                },
                {
                  code: "T2-23",
                  where: "A",
                  quote: "In this sense, tourism provides both the money and the motivation to preserve cultural heritage.",
                  mark: ["both the money and the motivation", "preserve cultural heritage"],
                },
                {
                  code: "T2-23",
                  where: "B",
                  quote: "As a result, rents rise, family homes are converted into holiday apartments, and the bakers, tailors and teachers who gave the town its character can no longer afford to live there.",
                  mark: ["converted into holiday apartments", "gave the town its character"],
                },
                {
                  code: "T2-23",
                  where: "B",
                  quote: "Large hotel chains and international tour operators collect much of the profit, while local people receive low-paid service jobs.",
                  mark: ["international tour operators", "low-paid service jobs"],
                },
                {
                  code: "T2-23",
                  where: "B",
                  quote: "In other words, tourism may preserve the appearance of a culture while changing its substance.",
                  mark: ["the appearance of a culture", "its substance"],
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
            { k: "p", text: "T2-23 · Model B ends a paragraph with: “tourism may preserve the appearance of a culture while changing its substance.” The pair **appearance / substance** sums up the whole argument in two nouns. Band 8 writers use topic words correctly; Band 9 writers also use them to make a sharp contrast that the reader remembers. Try to finish one body paragraph in each essay with a contrast like this." },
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
                { before: ["attract", "receive", "welcome"], word: "visitors", after: ["from abroad"] },
                { before: ["preserve", "protect", "promote"], word: "cultural heritage", after: [] },
                { before: ["push", "drive"], word: "local people", after: ["out of their neighbourhoods"] },
                { before: ["rents", "prices"], word: "rise", after: [] },
                { before: ["a popular", "a major"], word: "tourist destination", after: [] },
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
                ["Tourism brings many benefits for local.", "Tourism brings many benefits to local people.", "local is an adjective; add a noun."],
                ["The tourists destroy the culture.", "Mass tourism can distort local traditions.", "Avoid extreme verbs unless you can prove them."],
                ["There are many tourist come here.", "Many tourists come here.", "Do not use there are with a second verb."],
                ["travel to abroad", "travel abroad", "abroad is an adverb; no to."],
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
              title: "Tourism words",
              instr: "Complete each sentence with one word.",
              items: [
                "Tourism can turn culture into a __ performance.",
                "Visitors' interest encourages governments to __ historic buildings.",
                "Family homes are converted into holiday __.",
                "The profit is often __ shared.",
                "Many young people travel __ after university.",
              ],
              answers: ["commercial", "restore", "apartments", "unevenly", "abroad"],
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
                { text: "In this sense, tourism provides both the money and the motivation to preserve cultural heritage.", code: "T2-23 A" },
                { text: "In other words, tourism may preserve the appearance of a culture while changing its substance.", code: "T2-23 B" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-54",
      title: "Globalisation, migration and language",
      kicker: "Writing Task 2 · Globalisation",
      topic: "Globalisation",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Improve: **“Because of globalisation, every country is the same now.”**" },
            { k: "p", text: "Compare with T2-45 · Model A: **“A visitor walking through a modern shopping centre might find it difficult to tell which country they are in.”** Notice how a concrete picture replaces a sweeping claim, and how “might” keeps it careful." },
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
                ["cultural diversity", "noun", "the existence of many different cultures", "what this means for [[cultural diversity]]"],
                ["distinctive", "adjective", "clearly different from others", "they lose what made them [[distinctive]]"],
                ["thrive", "verb", "grow and do very well", "deeper traditions have new opportunities to [[thrive]]"],
                ["endangered", "adjective", "at risk of disappearing", "many languages are [[endangered]]"],
                ["dominance", "noun", "the state of being the most powerful", "the [[dominance]] of English"],
                ["brain drain", "noun", "the loss of skilled people who move abroad", "the most serious effect is a [[brain drain]]"],
                ["emigrant", "noun", "a person who leaves their country to live elsewhere", "[[emigrants]] send money back"],
                ["linguistic", "adjective", "connected with language", "threatens [[linguistic]] diversity"],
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
                  code: "T2-45",
                  where: "A",
                  quote: "However, this sameness is largely on the surface, and beneath it, globalisation is often helping local cultures.",
                  mark: ["largely on the surface", "beneath it"],
                },
                {
                  code: "T2-45",
                  where: "B",
                  quote: "However, the traditions that become globally popular are usually adapted to suit international tastes, and in the process they often lose what made them distinctive.",
                  mark: ["adapted to suit international tastes", "lose what made them distinctive"],
                },
                {
                  code: "T2-98",
                  where: "B",
                  quote: "While this has practical advantages, I believe its dominance is, overall, a negative development because it creates inequality and threatens linguistic diversity.",
                  mark: ["its dominance", "threatens linguistic diversity"],
                },
                {
                  code: "T2-98",
                  where: "A",
                  quote: "For individuals, English opens doors to international education and employment, which can transform their prospects.",
                  mark: ["opens doors to", "transform their prospects"],
                },
                {
                  code: "T2-99",
                  where: "A",
                  quote: "Abroad, they may have access to advanced technology, further training and clear opportunities for promotion.",
                  mark: ["clear opportunities for promotion"],
                },
                {
                  code: "T2-99",
                  where: "A",
                  quote: "The country also loses the money it invested in educating these professionals, often in publicly funded universities, while another country benefits from their skills.",
                  mark: ["publicly funded universities", "benefits from their skills"],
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
            { k: "p", text: "In T2-98 · Model B, the writer explains how English spread: “people learned English because it was useful, and it became even more useful because so many people had learned it.” The sentence repeats **useful** and **learned** on purpose, in reverse order, to show a cycle. Band 9 vocabulary is not about never repeating a word. It is about choosing when repetition makes the logic clearer." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Word families",
          body: [
            {
              k: "family",
              head: ["Noun", "Verb", "Adjective", "Adverb"],
              rows: [
                ["migration / migrant", "migrate", "migratory", "–"],
                ["emigration / emigrant", "emigrate", "–", "–"],
                ["globalisation", "globalise", "global", "globally"],
                ["dominance", "dominate", "dominant", "dominantly"],
                ["diversity", "diversify", "diverse", "diversely"],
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
                ["immigrate to abroad", "emigrate / move abroad", "emigrate = leave your country; immigrate = arrive in a new one."],
                ["Globalisation makes cultures become the same.", "Globalisation makes cultures more alike.", "make + object + adjective; no become."],
                ["English is a global language in the world.", "English is a global language.", "global already means in the world."],
                ["a brain drain problem happens", "a country suffers a brain drain", "Use a natural verb."],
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
              title: "Word families",
              instr: "Write the correct form of the word in brackets.",
              items: [
                "English is the __ language of business. (dominance)",
                "Many doctors __ to wealthier countries each year. (emigrant)",
                "Large cities are becoming more culturally __. (diversity)",
                "Pho is now served __. (global)",
                "Some traditions lose what made them __. (distinction)",
              ],
              answers: ["dominant", "emigrate", "diverse", "globally", "distinctive"],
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
                { text: "For individuals, English opens doors to international education and employment, which can transform their prospects.", code: "T2-98 A" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-55",
      title: "Speaking about trips and places",
      kicker: "Speaking Parts 1 to 3 · Places",
      topic: "Trips and places",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Part 2: **Describe a place you would like to visit again.** Before you read on, note where, when you went, what you did and why you want to go back." },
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
                  code: "P2-07",
                  where: "A",
                  quote: "We only had two days there, and to be honest the whole trip was a bit of a rush.",
                  mark: ["the whole trip was a bit of a rush"],
                },
                {
                  code: "P2-07",
                  where: "A",
                  quote: "The reason I want to go back is that I feel I only saw the surface of the place.",
                  mark: ["only saw the surface of the place"],
                },
                {
                  code: "P2-07",
                  where: "A",
                  quote: "Because we were in a big group with a tight schedule, we never had time to just wander, and we stayed in the busiest part of town the whole time.",
                  mark: ["a tight schedule", "just wander"],
                },
                {
                  code: "P2-06",
                  where: "A",
                  quote: "Sometimes I bring a book, but to be honest I rarely read much; I mostly just watch the world go by.",
                  mark: ["watch the world go by"],
                },
                {
                  code: "P2-06",
                  where: "A",
                  quote: "It's not a famous tourist spot, and that's exactly why I like it.",
                  mark: ["a famous tourist spot", "that's exactly why I like it"],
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
            { k: "p", text: "P2-07 · Model A admits the first trip was not perfect: rain, a rushed schedule, a big group. That honesty gives the speaker a real reason to return, and it brings in natural, precise phrases (a tight schedule, just wander, the surface of the place). Band 9 speakers sound like they are remembering, not reciting. Personal detail is what makes topic vocabulary sound natural." },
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
                ["a popular tourist destination", "a real tourist hotspot"],
                ["explore the area at leisure", "just wander around"],
                ["the itinerary was very demanding", "the trip was a bit of a rush"],
                ["observe daily life", "watch the world go by"],
                ["less frequented areas", "places off the beaten track"],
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
                ["I went to Hoi An for travel.", "I went to Hoi An on holiday / on a trip.", "travel is the general activity; use a trip or a holiday."],
                ["The trip was very funny.", "The trip was really fun.", "funny = makes you laugh; fun = enjoyable."],
                ["I visited there two years ago.", "I went there two years ago. / I visited it two years ago.", "visit needs an object; there is an adverb."],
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
              title: "Your answers",
              instr: "Answer in two or three sentences. Sample answers are in the key.",
              lines: true,
              items: ["Do you prefer travelling in a group or alone?", "Is there a place you would like to visit again?", "Do you think tourism is good for small towns?"],
              answers: [
                "I'd say with one or two friends. A big group means a tight schedule, and you never get the chance to just wander and find places off the beaten track.",
                "Yes, Da Lat. I went with my family when I was about twelve, but it was such a rush that I only saw the surface of the place, so I'd love to go back and take my time.",
                "Mostly, yes, because it brings jobs and money. The risk is that prices go up so much that local families can't afford to live there any more.",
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
          id: "19.4",
          title: "Topic paragraph",
          instr: "Question: Some people think tourism damages local culture more than it helps it. Write a body paragraph that gives the opposite view, using at least five words from this chapter. A model answer is in the key.",
          lines: true,
          items: ["Tourism helps culture"],
          answers: [
            "Tourism often gives cultural heritage a reason to survive. In many villages, young people are abandoning traditional crafts because they no longer provide a living, but visitors who buy handmade goods make these skills worth keeping. Their interest also encourages local authorities to restore historic buildings and support festivals that might otherwise disappear. Although some traditions risk becoming a commercial performance, the money and attention that tourism brings usually help a community preserve what makes it distinctive.",
          ],
        },
      ],
    },
  ],
};
