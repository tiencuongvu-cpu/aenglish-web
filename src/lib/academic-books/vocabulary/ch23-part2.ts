/** Vocabulary book, Chapter 23: Describing in Part 2. */
import type { LangChapterBody } from "../types";

export const PART2: LangChapterBody = {
  kicker: "Part E · Vocabulary for Speaking",
  intro: [
    "Part 2 asks you to describe one person, place, object or experience for up to two minutes. Most candidates run out of words after forty seconds because they only have general adjectives: nice, beautiful, kind, happy. Band 9 descriptions are built from small, exact details (an age, a colour, a sound, a habit) and a clear reason why the thing matters.",
    "V-64 covers people. V-65 covers places and atmosphere. V-66 covers objects, events and experiences. V-67 covers feelings and reactions, which every Part 2 card asks for in its last line.",
  ],
  covers: [
    "People: what stands out, character in action, influence and admiration.",
    "Places: getting there, what you see first, light, sound and atmosphere.",
    "Objects: size, material, age and wear, and what makes it special.",
    "Feelings: mixed feelings, relief, pride, nerves, and how feelings change over time.",
  ],
  sources: [
    { label: "Speaking Part 2: people and places", codes: ["P2-02", "P2-03", "P2-05", "P2-06", "P2-08", "P2-10"] },
    { label: "Speaking Part 2: objects and experiences", codes: ["P2-13", "P2-15", "P2-19", "P2-21", "P2-22", "P2-25"] },
  ],
  units: [
    {
      code: "V-64",
      title: "People: appearance, character and influence",
      kicker: "Speaking Part 2 · People",
      topic: "People",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Describe an older person you admire. Before you read on, write three adjectives about their character. Now, for each adjective, write one thing the person **does** that shows it." },
            { k: "p", text: "That second step is the Band 9 habit. “He's patient” is a claim. “I've never once heard him raise his voice” is evidence, and it fills ten seconds of the two minutes." },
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
                { code: "P2-02", where: "A", quote: "The first thing you'd notice about him is how active he is for his age.", mark: ["The first thing you'd notice about him", "for his age"] },
                { code: "P2-02", where: "A", quote: "He's up at five every morning to look after his vegetable garden, and he still cycles to the market rather than letting anyone drive him.", mark: ["He's up at five every morning"] },
                { code: "P2-02", where: "A", quote: "But what really stands out is his curiosity.", mark: ["what really stands out is"] },
                { code: "P2-02", where: "A", quote: "I've never once heard him raise his voice, even when we were noisy children running through his house.", mark: ["never once heard him raise his voice"] },
                { code: "P2-02", where: "B", quote: "She has a wonderful sense of humour, and she's always the first to help when someone in the building is ill.", mark: ["a wonderful sense of humour", "always the first to help"] },
                { code: "P2-03", where: "B", quote: "As a person, he was strict but fair.", mark: ["strict but fair"] },
                { code: "P2-02", where: "A", quote: "A lot of people stop learning once they retire, but he treats every new thing as a challenge rather than a threat.", mark: ["a challenge rather than a threat"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words: character",
          body: [
            {
              k: "words",
              rows: [
                ["patient", "adjective", "calm when things are slow or difficult", "he's incredibly [[patient]]"],
                ["curious", "adjective", "wanting to learn and know", "more [[curious]] than many of my classmates"],
                ["resilient", "adjective", "able to recover from hard times", "I admire her [[resilience]]"],
                ["strict but fair", "phrase", "has firm rules but treats everyone equally", "he was [[strict but fair]]"],
                ["down-to-earth", "adjective", "practical and modest", "she's very [[down-to-earth]]"],
                ["closed-minded / open-minded", "adjective", "not willing / willing to accept new ideas", "old age doesn't mean becoming [[closed-minded]]"],
                ["look up to", "phrasal verb", "admire and respect", "I've always [[looked up to]] her"],
                ["have an influence on", "phrase", "change how someone thinks or acts", "her [[influence on]] me has been huge"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "P2-02 · Model A has a clear structure built from vocabulary: “The first thing you'd notice …” (appearance and habits), “But what really stands out is …” (the key quality), “I admire him mainly because …” (the reason). These three frames give the two minutes a shape, so the speaker never stops to think what comes next. Learn the frames, then fill them with your own person's details." },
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
                ["She is very kind and friendly and nice.", "She's always the first to help when someone is ill.", "Show the quality with an action."],
                ["He is a humour person.", "He has a great sense of humour.", "humour is a noun; use have a sense of humour."],
                ["My grandfather is 82 years.", "My grandfather is eighty-two (years old).", "years old, or just the number."],
                ["I admire him because he is good.", "I admire him mainly because he's shown me that …", "Give a specific reason."],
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
              id: "23.1",
              title: "Show, don't tell",
              instr: "Turn each claim into one sentence of evidence. Sample answers are in the key.",
              lines: true,
              items: ["My mother is hard-working.", "My teacher was strict but fair.", "My friend is generous."],
              answers: [
                "She's up before six every day to open her shop, and she still finds time to cook dinner for the whole family.",
                "She never accepted late homework from anyone, but she gave every student exactly the same chance to resit a test.",
                "Whenever we eat out, he quietly pays before anyone else has even looked at the bill.",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-65",
      title: "Places and atmosphere",
      kicker: "Speaking Part 2 · Places",
      topic: "Places",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Describe a café or restaurant you like. Use your senses: what you **see** when you walk in, what you **hear**, and one thing you **smell or taste**." },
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
                { code: "P2-10", where: "A", quote: "I'd like to talk about a tiny café hidden in an alley in Hanoi's Old Quarter.", mark: ["hidden in an alley"] },
                { code: "P2-10", where: "A", quote: "To get there, you climb a steep, dark staircase to the third floor of an old apartment building.", mark: ["a steep, dark staircase"] },
                {
                  code: "P2-10",
                  where: "A",
                  quote: "Then suddenly you step into a small, bright room full of plants, with old wooden furniture and black-and-white photos of Hanoi on the walls.",
                  mark: ["suddenly you step into", "old wooden furniture"],
                },
                { code: "P2-10", where: "B", quote: "It's basically an open shop front with low tables and blue plastic stools that spill out onto the pavement.", mark: ["spill out onto the pavement"] },
                {
                  code: "P2-08",
                  where: "A",
                  quote: "The ceiling is very high, there are old film posters on the walls, and they've kept part of the curved balcony where people used to sit to watch films.",
                  mark: ["The ceiling is very high", "the curved balcony"],
                },
                { code: "P2-06", where: "B", quote: "It's become a kind of ritual.", mark: ["a kind of ritual"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words: place and atmosphere",
          body: [
            {
              k: "words",
              rows: [
                ["tucked away / hidden", "adjective", "in a place that is hard to find", "a café [[hidden in an alley]]"],
                ["cosy", "adjective", "small, warm and comfortable", "a [[cosy]] little room"],
                ["bustling", "adjective", "busy and full of activity", "a [[bustling]] market"],
                ["peaceful / tranquil", "adjective", "calm and quiet", "a [[peaceful]] spot by the lake"],
                ["spill out onto", "phrasal verb", "spread out from inside to outside", "stools [[spill out onto]] the pavement"],
                ["atmosphere", "noun", "the feeling a place gives you", "a relaxed [[atmosphere]]"],
                ["a regular", "noun", "a customer who comes often", "a couple of [[regulars]]"],
                ["a nod to", "phrase", "a small sign of respect for", "a lovely [[nod to]] its history"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "P2-10 · Model A describes the café as a short journey: an alley, “a steep, dark staircase”, and then “suddenly you step into a small, bright room”. The contrast **dark / bright** makes the listener feel the surprise. Band 9 candidates choose adjectives in pairs that contrast or build, instead of stacking “beautiful, nice, lovely”." },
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
                ["The place is very beautiful and nice.", "It's a small, bright room full of plants.", "Name what makes it beautiful."],
                ["It has a peaceful.", "It has a peaceful atmosphere. / It's peaceful.", "peaceful is an adjective."],
                ["There have many people.", "There are a lot of people. / It's always busy.", "Vietnamese có is there are, not there have."],
                ["The café locates in an alley.", "The café is located in an alley.", "be located, in the passive."],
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
              id: "23.2",
              title: "Place words",
              instr: "Complete each sentence with one word.",
              items: [
                "The café is __ away down a small alley.",
                "On Sunday mornings it's almost empty, apart from a few __.",
                "Plastic stools spill __ onto the pavement.",
                "The market is always noisy and __.",
                "It has a really relaxed __.",
              ],
              answers: ["tucked", "regulars", "out", "bustling", "atmosphere"],
            },
          ],
        },
      ],
    },
    {
      code: "V-66",
      title: "Objects, events and experiences",
      kicker: "Speaking Part 2 · Objects and events",
      topic: "Objects and events",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Describe something important you own. Say what it **looks like** (size, colour, material, age), **where it came from**, and **why** it matters more than its price." },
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
                  code: "P2-13",
                  where: "A",
                  quote: "It's a thick, heavy book with a dark blue cover that's starting to come apart at the spine, and the pages have turned slightly yellow with age.",
                  mark: ["come apart at the spine", "turned slightly yellow with age"],
                },
                {
                  code: "P2-13",
                  where: "B",
                  quote: "It's nothing special to look at, just a dark green second-hand city bike with a basket on the front and a slightly squeaky back wheel, but it means a lot to me.",
                  mark: ["nothing special to look at", "a slightly squeaky back wheel", "it means a lot to me"],
                },
                { code: "P2-13", where: "A", quote: "Whenever I feel like complaining about my workload, that dictionary puts things in perspective.", mark: ["puts things in perspective"] },
                {
                  code: "P2-15",
                  where: "A",
                  quote: "Compared with the plastic toys my friends had, it looked quite simple, but to me it was the most impressive thing in the world.",
                  mark: ["Compared with the plastic toys my friends had"],
                },
                {
                  code: "P2-19",
                  where: "A",
                  quote: "In everyday life we're scattered across different cities and busy with our own lives, but that day it felt as if we were all part of the same story.",
                  mark: ["scattered across different cities", "part of the same story"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words: objects and events",
          body: [
            {
              k: "words",
              rows: [
                ["second-hand", "adjective", "owned by someone else before", "a [[second-hand]] city bike"],
                ["worn / battered", "adjective", "damaged by long use", "a [[battered]] old suitcase"],
                ["come apart", "phrasal verb", "break into pieces", "starting to [[come apart]] at the spine"],
                ["sentimental value", "noun", "importance because of memories, not money", "it has huge [[sentimental value]]"],
                ["mean a lot to", "phrase", "be very important to", "it [[means a lot to]] me"],
                ["put things in perspective", "phrase", "help you see what really matters", "it [[puts things in perspective]]"],
                ["a get-together", "noun", "an informal meeting of friends or family", "a big family [[get-together]]"],
                ["the highlight", "noun", "the best part", "[[the highlight]] was the evening"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "P2-13 · Model B opens by admitting the bike is “nothing special to look at”, then lists three tiny details: dark green, a basket, a squeaky back wheel. The honest, slightly funny detail makes the description believable. A Band 9 description does not need rare words. It needs exact ones: a colour, a material, a sign of age." },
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
                ["It is very meaningful with me.", "It means a lot to me.", "Use the natural phrase."],
                ["It is a book which is thick and old and blue.", "It's a thick, old blue book.", "Put adjectives before the noun: opinion, size, age, colour."],
                ["My grandmother gave it for me.", "My grandmother gave it to me.", "give something to someone."],
                ["The party was very funny.", "The party was great fun.", "funny means it makes you laugh."],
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
              id: "23.3",
              title: "Adjective order",
              instr: "Put the words in the correct order.",
              items: [
                "a / wooden / small / box",
                "an / leather / old / brown / bag",
                "a / silver / lovely / necklace",
                "a / plastic / cheap / red / stool",
                "a / thick / blue / dictionary",
              ],
              answers: ["a small wooden box", "an old brown leather bag", "a lovely silver necklace", "a cheap red plastic stool", "a thick blue dictionary"],
            },
          ],
        },
      ],
    },
    {
      code: "V-67",
      title: "Feelings and reactions",
      kicker: "Speaking Part 2 · Feelings",
      topic: "Feelings",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "The last line of most Part 2 cards is “and explain how you felt”. Think of a time you received good news. Was your feeling **one** feeling, or did it change over the next few days?" },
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
                { code: "P2-22", where: "A", quote: "First, there was just enormous relief that all the hard work had paid off.", mark: ["enormous relief", "had paid off"] },
                { code: "P2-22", where: "A", quote: "Then I felt proud, especially when I saw how happy my grandparents were.", mark: ["Then I felt proud"] },
                { code: "P2-22", where: "B", quote: "And, if I'm honest, I felt a little sad, because we're very close and I knew I'd miss her.", mark: ["if I'm honest, I felt a little sad"] },
                { code: "P2-21", where: "B", quote: "But overall I felt an incredible sense of freedom, and also of being very small next to nature.", mark: ["an incredible sense of freedom"] },
                { code: "P2-25", where: "A", quote: "At the time, it felt like I was giving up my future, and I cried quite a lot.", mark: ["At the time, it felt like"] },
                { code: "P2-25", where: "B", quote: "Losing a year feels like a very small price to pay for doing something I genuinely care about.", mark: ["a very small price to pay"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words: feelings",
          body: [
            {
              k: "words",
              rows: [
                ["relief", "noun", "the feeling when worry ends", "[[enormous relief]]"],
                ["mixed feelings", "noun", "good and bad feelings at once", "I had [[mixed feelings]] about it"],
                ["a sense of achievement", "noun", "pride after succeeding", "it gave me [[a sense of achievement]]"],
                ["pay off", "phrasal verb", "bring a good result after effort", "the hard work had [[paid off]]"],
                ["thrilled", "adjective", "extremely pleased and excited", "I was absolutely [[thrilled]]"],
                ["devastated", "adjective", "extremely upset", "she was [[devastated]] when she failed"],
                ["impulsive", "adjective", "acting without thinking carefully", "I was scared I was being [[impulsive]]"],
                ["a small price to pay", "phrase", "a cost that is worth it", "[[a very small price to pay]]"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In P2-22 · Model A the feeling moves: “First … enormous relief”, “Then I felt proud”, “after a week or so, I started feeling a bit nervous”. Three different feelings, each with a time marker, turn the last line of the card into thirty seconds of rich speech. Band 9 speakers describe how a feeling changed, and they use exact feeling words, not just happy and sad." },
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
                ["I felt very happy and excited.", "I felt enormous relief, then real pride.", "Name the exact feeling."],
                ["I was boring at the party.", "I was bored at the party.", "-ed = how you feel; -ing = what causes it."],
                ["I felt like a sense of freedom.", "I felt a sense of freedom.", "feel like + clause or noun phrase meaning seem; feel + noun for a feeling."],
                ["It made me to feel proud.", "It made me feel proud.", "make + person + bare infinitive."],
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
              id: "23.4",
              title: "Feeling words",
              instr: "Complete each sentence with one word.",
              items: [
                "All my hard work finally paid __.",
                "There was enormous __ when I saw my results.",
                "I had __ feelings about moving to a new city.",
                "The match was so __ that I nearly fell asleep.",
                "Losing a year was a small __ to pay.",
              ],
              answers: ["off", "relief", "mixed", "boring", "price"],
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
                { text: "First, there was just enormous relief that all the hard work had paid off.", code: "P2-22 A" },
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
          id: "23.5",
          title: "A full Part 2 answer",
          instr: "Describe something you own that is important to you. Speak for two minutes and record yourself. Use one detail of appearance, one of age or wear, one reason, and two feeling words from this chapter. A sample answer is in the key.",
          lines: true,
          items: ["Something important you own"],
          answers: [
            "I'd like to talk about a watch that used to belong to my father. It's nothing special to look at, just a small silver watch with a worn brown leather strap, and the glass has a tiny scratch across the twelve. He wore it every day for about twenty years and gave it to me on the morning I left for university. What really makes it special is the timing: I was nervous about leaving home, and when he put it on my wrist, he said it had been with him through every exam he'd ever taken. So now I wear it to every important test. It has huge sentimental value, and whenever I feel like giving up on something, it puts things in perspective. If I lost it, I'd honestly be devastated.",
          ],
        },
      ],
    },
  ],
};
