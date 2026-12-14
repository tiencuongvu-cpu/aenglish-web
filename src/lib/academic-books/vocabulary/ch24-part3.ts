/** Vocabulary book, Chapter 24: Discussing ideas in Part 3. */
import type { LangChapterBody } from "../types";

export const PART3: LangChapterBody = {
  kicker: "Part E · Vocabulary for Speaking",
  intro: [
    "Part 3 is where Band 8 and Band 9 candidates are separated. The questions move from your life to society: why people do things, how things have changed, what will happen next. The examiner wants abstract ideas expressed in natural spoken English, which means a vocabulary that sits between Part 1 chat and a Task 2 essay.",
    "V-68 covers generalising and giving reasons. V-69 covers comparing past, present and future. V-70 covers speculating and weighing up advantages and disadvantages.",
  ],
  covers: [
    "Generalising: tend to, in general, for most people, it depends on.",
    "Comparing times: used to, these days, in a sense, will probably, may stay.",
    "Speculating: might, I expect, I'd imagine, it's hard to say.",
    "Weighing up: the downside is, on the other hand, a trade-off, a loss for both sides.",
  ],
  sources: [
    { label: "Speaking Part 3", codes: ["P2-01", "P2-02", "P2-05", "P2-08", "P2-13", "P2-20", "P2-21", "P2-31", "P2-34"] },
  ],
  units: [
    {
      code: "V-68",
      title: "Generalising and giving reasons",
      kicker: "Speaking Part 3 · Generalising",
      topic: "Generalising",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Answer: **Why do people often make friends at school or at work rather than in other places?** Avoid starting with “I think”. Make a general statement, then give the reason." },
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
                  code: "P2-05",
                  where: "P3Q1B",
                  quote: "You need shared interests and repeated contact, which is why people tend to make friends at school, at work or in clubs rather than on the street.",
                  mark: ["which is why", "people tend to"],
                },
                {
                  code: "P2-20",
                  where: "P3Q1A",
                  quote: "People also tend to look for information that supports what they already believe and ignore the rest.",
                  mark: ["tend to look for"],
                },
                {
                  code: "P2-31",
                  where: "P3Q3A",
                  quote: "It can work brilliantly, because people who love what they do tend to work harder and be more creative.",
                  mark: ["It can work brilliantly", "people who love what they do"],
                },
                {
                  code: "P2-01",
                  where: "P3Q3A",
                  quote: "In big cities people are busier and more cautious, so they might hesitate to stop for someone they don't know.",
                  mark: ["more cautious", "might hesitate"],
                },
                {
                  code: "P2-01",
                  where: "P3Q2A",
                  quote: "In the long run, though, time and advice tend to make a bigger difference, because they help people solve problems themselves.",
                  mark: ["In the long run, though"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key phrases for generalising",
          body: [
            {
              k: "table",
              head: ["Job", "Phrase", "Example"],
              rows: [
                ["Say what is usual", "people tend to … / … tends to …", "People tend to trust friends more than adverts."],
                ["Give the reason as a result", "…, which is why …", "…, which is why people make friends at work."],
                ["Limit to a group", "for most people / especially younger people", "especially in big cities"],
                ["Make it conditional", "it depends on … / it depends a lot on …", "It depends a lot on the type of problem."],
                ["Take the long view", "in the long run / over time", "In the long run, advice matters more."],
                ["Admit exceptions", "of course, there are exceptions / not everyone, but …", "Not everyone, but most people do."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In P2-05 · P3Q1B the speaker states two conditions (“shared interests and repeated contact”) and then links them to the answer with **which is why**. The reason comes first and the general claim follows from it. This is how a Band 9 speaker sounds analytical without sounding like an essay: one precise reason, one natural linking phrase, one careful verb (tend to)." },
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
                ["All people like social media.", "Most people, especially teenagers, use social media every day.", "Avoid all and always; limit the claim."],
                ["People are tend to …", "People tend to …", "tend is a verb; no be."],
                ["The reason is because …", "The reason is that … / This is because …", "reason and because say the same thing."],
                ["In my opinion, I think …", "I think … / In my view, …", "Use one, not both."],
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
              id: "24.1",
              title: "Generalise",
              instr: "Rewrite each sentence with tend to.",
              items: [
                "Young people usually adapt to new technology quickly.",
                "Older people often prefer cash.",
                "Small shops usually know their customers well.",
              ],
              answers: [
                "Young people tend to adapt to new technology quickly.",
                "Older people tend to prefer cash.",
                "Small shops tend to know their customers well.",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-69",
      title: "Comparing past, present and future",
      kicker: "Speaking Part 3 · Change",
      topic: "Change over time",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Answer: **Do young people spend as much time with older relatives as they did in the past?** Use one past form, one present form and one sentence about what this means." },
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
                { code: "P2-02", where: "P3Q2A", quote: "Probably less than in the past.", mark: ["Probably less than in the past."] },
                { code: "P2-02", where: "P3Q2A", quote: "Families used to live under one roof, so children grew up surrounded by grandparents.", mark: ["used to live under one roof", "grew up surrounded by"] },
                {
                  code: "P2-02",
                  where: "P3Q2A",
                  quote: "I think that's a loss for both sides, because older people can feel isolated and young people miss out on their experience.",
                  mark: ["a loss for both sides", "miss out on"],
                },
                {
                  code: "P2-13",
                  where: "P3Q4A",
                  quote: "People used to value owning physical things like CDs, books and DVDs, but now a lot of that has moved to streaming and subscriptions.",
                  mark: ["used to value", "has moved to"],
                },
                { code: "P2-13", where: "P3Q4A", quote: "In a sense, we own less but access more.", mark: ["In a sense, we own less but access more."] },
                {
                  code: "P2-08",
                  where: "P3Q3A",
                  quote: "But the basic feel of a city, with markets and street life, may stay surprisingly similar.",
                  mark: ["may stay surprisingly similar"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key phrases for change",
          body: [
            {
              k: "words",
              rows: [
                ["used to + verb", "past habit", "something true in the past but not now", "families [[used to live]] under one roof"],
                ["these days / nowadays", "adverb", "at the present time", "[[these days]] most families are smaller"],
                ["has / have moved to", "present perfect", "a change that started in the past and is true now", "a lot of that [[has moved to]] streaming"],
                ["in a sense", "phrase", "in one way of looking at it", "[[in a sense]], we own less but access more"],
                ["will probably", "future + adverb", "a likely future", "it [[will probably]] be automated"],
                ["may well", "modal phrase", "it is quite likely that", "prices [[may well]] fall"],
                ["miss out on", "phrasal verb", "lose the chance to have", "young people [[miss out on]] their experience"],
                ["a shift towards", "noun", "a change in a direction", "[[a shift towards]] smaller families"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "“In a sense, we own less but access more.” (P2-13 · P3Q4A) sums up twenty years of change in seven words. It uses a simple contrast (own / access, less / more) that shows the speaker has thought about the idea, not just listed examples. In Part 3, a short summary sentence like this after your examples is one of the clearest signs of Band 9 range and flexibility." },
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
                ["In the past, people use to live together.", "In the past, people used to live together.", "used to, with -d."],
                ["Nowadays people are used to shop online.", "Nowadays people shop online.", "be used to + -ing means be familiar with."],
                ["In the future, robots will replace all teachers.", "Some parts of teaching will probably be automated.", "Hedge your predictions."],
                ["Compare with the past, …", "Compared with the past, …", "compared, with -d."],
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
              id: "24.2",
              title: "Change over time",
              instr: "Complete each answer with one word.",
              items: [
                "People __ to write letters, but now they send messages.",
                "__ with ten years ago, cities are much more crowded.",
                "A lot of shopping has __ online.",
                "In a __, we have more choice but less time.",
                "Children who live far from grandparents miss __ on their stories.",
              ],
              answers: ["used", "Compared", "moved", "sense", "out"],
            },
          ],
        },
      ],
    },
    {
      code: "V-70",
      title: "Speculating and weighing up",
      kicker: "Speaking Part 3 · Speculating",
      topic: "Speculating",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Answer: **How do you think cities will change in the next fifty years?** Make one prediction you are fairly sure about and one you are less sure about. Then say one thing that will not change." },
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
                  code: "P2-08",
                  where: "P3Q3A",
                  quote: "I expect more green buildings, with plants on roofs and walls, because cities are getting hotter and need to cope with that.",
                  mark: ["I expect", "need to cope with that"],
                },
                { code: "P2-08", where: "P3Q3B", quote: "Technology will change how cities work more than how they look.", mark: ["how cities work more than how they look"] },
                { code: "P2-08", where: "P3Q3B", quote: "Sensors may control traffic lights and lighting, and deliveries might be made by drones.", mark: ["may control", "might be made"] },
                { code: "P2-21", where: "P3Q2A", quote: "The downside is that popular places are now overcrowded.", mark: ["The downside is that"] },
                {
                  code: "P2-34",
                  where: "P3Q1A",
                  quote: "The downside is distraction: the same device that holds your textbook also holds social media, so students need much more self-discipline than in the past.",
                  mark: ["The downside is distraction", "self-discipline"],
                },
                {
                  code: "P2-31",
                  where: "P3Q4A",
                  quote: "On the downside, some hobbies have become more about getting likes than enjoying the activity.",
                  mark: ["On the downside"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Degrees of certainty",
          body: [
            {
              k: "table",
              head: ["How sure?", "Phrases", "Example"],
              rows: [
                ["Very sure", "will definitely / there's no doubt that", "Cities will definitely get hotter."],
                ["Fairly sure", "I expect / will probably / is likely to", "I expect more green buildings."],
                ["Possible", "may / might / could well", "Deliveries might be made by drones."],
                ["Unsure", "it's hard to say / I'd imagine / I suppose", "It's hard to say, but I'd imagine …"],
                ["Unlikely", "I doubt … / is unlikely to", "I doubt markets will disappear."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "P2-08 · P3Q3B uses three levels of certainty in three sentences: **will** change (sure), **may** control and **might** be made (possible), and people **will still want** markets (sure). Matching the modal verb to how sure you are is exactly what examiners mean by flexible, precise language at Band 9. It also stops your predictions from sounding exaggerated." },
          ],
        },
        {
          k: "panel",
          tone: "idiom",
          title: "Weighing up: useful phrases",
          body: [
            {
              k: "register",
              head: ["In a Task 2 essay", "In Speaking Part 3"],
              rows: [
                ["A significant drawback is that …", "The downside is that …"],
                ["Conversely, …", "On the other hand, … / Then again, …"],
                ["The benefits outweigh the drawbacks.", "Overall, I'd say it's more positive than negative."],
                ["This represents a trade-off between …", "It's a bit of a trade-off: you get … but you lose …"],
                ["This is detrimental to both groups.", "It's a loss for both sides."],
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
                ["Maybe in the future maybe people will …", "In the future, people will probably …", "Use one hedge, not two."],
                ["The disadvantage is people is lazy.", "The downside is that people become less active.", "Use that and a full, correct clause."],
                ["It has two sides of a coin.", "There are two sides to it. / It's a trade-off.", "The idiom is fixed."],
                ["Robots will 100% replace drivers.", "Self-driving cars may well replace many drivers.", "Avoid absolute claims."],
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
              id: "24.3",
              title: "Your answers",
              instr: "Answer in three or four sentences. Use one certainty phrase and one weighing-up phrase. Sample answers are in the key.",
              lines: true,
              items: ["Will people still read paper books in the future?", "Is it a good thing that so many people now work from home?"],
              answers: [
                "I expect fewer people will buy them, because e-books are cheaper and easier to carry. That said, I doubt they'll disappear. Some people are actually going back to paper precisely because they want something real to hold, so it may well become a bit of a luxury item.",
                "Overall, I'd say it's more positive than negative. People save hours of commuting and can fit work around their family. The downside is that it can be quite isolating, and younger staff might miss out on learning from more experienced colleagues.",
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
                { text: "Technology will change how cities work more than how they look.", code: "P2-08 P3Q3B" },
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
          id: "24.4",
          title: "A full Part 3 answer",
          instr: "Question: How has the way people shop changed, and will it change further? Answer in five or six sentences: one general statement with a reason, one past and present comparison, one prediction with the right level of certainty, and one downside. A sample answer is in the key.",
          lines: true,
          items: ["How shopping has changed"],
          answers: [
            "People tend to shop far more online these days, mainly because it saves time and you can compare prices in seconds. My parents used to go to the local market every morning, whereas now a lot of our groceries are delivered. In a sense, we have more choice but less contact with the people who sell to us. I expect that trend will continue, and deliveries might well be made by drones in some cities. The downside is that small family shops may struggle to survive, which would be a loss for the whole neighbourhood.",
          ],
        },
      ],
    },
  ],
};
