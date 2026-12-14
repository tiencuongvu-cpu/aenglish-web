/** Vocabulary book, Chapter 17: Technology and science. */
import type { LangChapterBody } from "../types";

export const TECHNOLOGY: LangChapterBody = {
  kicker: "Part D · Topic vocabulary",
  intro: [
    "Technology questions now dominate IELTS: artificial intelligence, children and smartphones, screen time, online learning and scientific research. The challenge is to sound precise without becoming vague (“technology is very developed”) or using brand names. Band 9 answers name the exact tool, the exact task and the exact effect.",
    "V-49 covers technology, science and innovation in writing. V-50 is the spoken language of phones, apps and the internet.",
  ],
  covers: [
    "Artificial intelligence: routine work, machine translation, fluent, take over, reshape.",
    "Devices: screen time, notifications, a smartphone, digital literacy, internet access.",
    "Science: research, innovation, alternatives, humane, a breakthrough.",
    "Speaking: how you use your phone and laptop, and what you would change.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-07", "T2-08", "T2-09", "T2-10"] },
    { label: "Speaking", codes: ["P1-32", "P1-33"] },
  ],
  units: [
    {
      code: "V-49",
      title: "Technology, science and innovation",
      kicker: "Writing Task 2 · Technology",
      topic: "Technology",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Improve: **“Nowadays technology is very developed, so AI can do many things and people will lose their job.”**" },
            { k: "p", text: "Compare with T2-07 · Model A: **“Although I agree that machines will take over a great deal of routine work, I disagree with both of these predictions.”** Notice: the exact effect (routine work), the exact verb (take over)." },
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
                ["artificial intelligence (AI)", "noun", "computer systems that do tasks needing human intelligence", "[[artificial intelligence]] tools can produce a fluent essay"],
                ["routine work", "noun", "simple, repeated tasks", "take over a great deal of [[routine work]]"],
                ["take over", "phrasal verb", "start doing something instead of someone", "machines will [[take over]]"],
                ["reshape", "verb", "change the form of", "it will [[reshape]] the work of translators"],
                ["screen time", "noun", "time spent looking at a device", "manage their own [[screen time]]"],
                ["digital literacy", "noun", "the skills to use technology safely and well", "teaching [[digital literacy]]"],
                ["innovation", "noun", "a new idea or method", "deadlines drive [[innovation]]"],
                ["humane", "adjective", "kind; causing no unnecessary suffering", "more [[humane]] methods"],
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
                  code: "T2-07",
                  where: "A",
                  quote: "In conclusion, AI translation is a powerful tool, but it will reshape the work of translators rather than replace them, and it will never make the personal value of learning a language disappear.",
                  mark: ["a powerful tool", "reshape the work of translators rather than replace them"],
                },
                {
                  code: "T2-07",
                  where: "B",
                  quote: "Meaning often depends on tone, humour and cultural background, and these are exactly the areas in which software is weakest.",
                  mark: ["software is weakest"],
                },
                {
                  code: "T2-08",
                  where: "A",
                  quote: "When children reach fourteen, they are more mature and better able to manage their own screen time, and parents can then introduce a smartphone gradually, with clear rules.",
                  mark: ["manage their own screen time"],
                },
                {
                  code: "T2-08",
                  where: "B",
                  quote: "Schools can support this by teaching digital literacy, including the risks of social media.",
                  mark: ["digital literacy"],
                },
                {
                  code: "T2-09",
                  where: "B",
                  quote: "History suggests that firm deadlines drive innovation; when cosmetic testing on animals was banned in Europe, companies developed alternative safety tests in order to keep selling their products.",
                  mark: ["drive innovation", "alternative safety tests"],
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
                { before: ["carry out", "conduct", "fund"], word: "research", after: ["into something"] },
                { before: ["drive", "encourage", "stifle"], word: "innovation", after: [] },
                { before: ["limit", "reduce", "monitor"], word: "screen time", after: [] },
                { before: ["replace", "automate"], word: "jobs", after: [] },
                { before: ["a scientific", "a major", "a medical"], word: "breakthrough", after: ["in something"] },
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
                ["Technology is very developed.", "Technology has advanced rapidly.", "Use a precise verb."],
                ["People use technologies everyday.", "People use technology every day.", "technology is usually uncountable; every day (two words) = daily."],
                ["do a research", "do research / carry out a study", "research is uncountable."],
                ["AI will replace all the human.", "AI will replace many routine jobs.", "Be precise and careful."],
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
              id: "17.1",
              title: "Technology words",
              instr: "Complete each sentence with one word.",
              items: [
                "AI is likely to take __ much routine office work.",
                "Children should learn digital __ at school.",
                "Parents worry about their children's screen __.",
                "Firm deadlines can drive __ in science.",
                "Governments should fund research __ alternatives to animal testing.",
              ],
              answers: ["over", "literacy", "time", "innovation", "into"],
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
                { text: "In conclusion, AI translation is a powerful tool, but it will reshape the work of translators rather than replace them, and it will never make the personal value of learning a language disappear.", code: "T2-07 A" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-50",
      title: "Speaking about phones, apps and the internet",
      kicker: "Speaking Parts 1 to 3 · Technology",
      topic: "Phones and apps",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Answer: **How much time do you spend on your phone each day?** Add one reason and one thing you do to control it." },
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
                  code: "P1-33",
                  where: "Q1A",
                  quote: "According to my screen-time report, it's about five hours a day, although a lot of that is studying or messaging classmates about assignments.",
                  mark: ["my screen-time report", "messaging classmates"],
                },
                { code: "P1-33", where: "Q1B", quote: "I've turned off most notifications recently, which has helped me focus a bit better.", mark: ["turned off most notifications"] },
                {
                  code: "P1-33",
                  where: "Q3B",
                  quote: "My university timetable, class groups and even my bus tickets are all on my phone.",
                  mark: ["are all on my phone"],
                },
                {
                  code: "P1-32",
                  where: "Q4A",
                  quote: "People probably read fewer books, but they actually read a lot every day, just in short pieces on their phones.",
                  mark: ["in short pieces"],
                },
                {
                  code: "P1-33",
                  where: "Q4A",
                  quote: "Young children need time to play and concentrate without constant notifications.",
                  mark: ["constant notifications"],
                },
              ],
            },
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
                ["excessive screen time", "I spend way too long on my phone"],
                ["remain in contact with", "keep in touch with"],
                ["browse social media", "scroll through social media"],
                ["the device is indispensable", "I couldn't live without it"],
                ["disable notifications", "turn off notifications"],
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
                ["I play my phone.", "I use my phone. / I play games on my phone.", "play with / play games on."],
                ["I surf Facebook.", "I scroll through Facebook.", "surf the internet / scroll through an app."],
                ["I use phone 5 hours.", "I spend about five hours a day on my phone.", "spend time on."],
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
              id: "17.2",
              title: "Your answers",
              instr: "Answer in two or three sentences. Sample answers are in the key.",
              lines: true,
              items: ["What do you mainly use your phone for?", "Could you live without the internet for a week?", "At what age should children have a phone?"],
              answers: [
                "Mainly for keeping in touch with people and for work apps. To be honest, I also spend far too long scrolling through videos in the evening.",
                "Not really. My bank, my bus tickets and all my class groups are on my phone, so I'd fall behind within a day.",
                "I'd say not before about twelve, and even then a basic phone for calls is enough. Young children need time to play without constant notifications.",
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
          id: "17.3",
          title: "Topic paragraph",
          instr: "Question: Will AI translation make learning foreign languages unnecessary? Write a body paragraph using at least five words from this chapter. A model answer is in the key.",
          lines: true,
          items: ["AI translation"],
          answers: [
            "Artificial intelligence will certainly take over much routine translation, such as menus and simple emails. However, it is unlikely to make language learning unnecessary, because meaning often depends on tone, humour and culture, which are exactly the areas in which software is weakest. A manager who can chat with colleagues in their own language builds trust that no app can create. AI is therefore best seen as a powerful tool that will reshape language learning rather than replace it.",
          ],
        },
      ],
    },
  ],
};
