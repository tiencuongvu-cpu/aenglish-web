/** Vocabulary book, Chapter 18: Media and advertising. */
import type { LangChapterBody } from "../types";

export const MEDIA: LangChapterBody = {
  kicker: "Part D · Topic vocabulary",
  intro: [
    "Media questions ask about where people get their news, whether it can be trusted, the effects of social media, celebrity culture and advertising, especially advertising aimed at children. Weaker answers repeat “social media” and “fake news” in every sentence. Band 9 answers name the mechanism: who publishes, who checks, what the algorithm rewards and what the reader does next.",
    "V-51 covers news, social media and misinformation. V-52 covers advertising and consumers, in writing and in speaking.",
  ],
  covers: [
    "News: current events, verification, editors, broadcasters, misinformation, fact-checking.",
    "Platforms: algorithms, content, go viral, a one-sided view, divided societies.",
    "Advertising: persuasion, manipulation, target, a ban, regulate, media literacy.",
    "Speaking: the apps you use, adverts you notice, and things you bought because of an advert.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-21", "T2-44", "T2-62", "T2-79"] },
    { label: "Speaking", codes: ["P1-36", "P1-38"] },
  ],
  units: [
    {
      code: "V-51",
      title: "News and social media",
      kicker: "Writing Task 2 · Media",
      topic: "News",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Improve: **“Social media has many fake news, so people believe wrong things and it is very bad for society.”**" },
            { k: "p", text: "Compare with T2-62 · Model A: **“Unlike newspapers and broadcasters, which employ editors to check facts before publishing, most social media posts are shared without any verification.”** Notice how it names the mechanism (editors check facts) instead of saying “bad”." },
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
                ["current events", "noun", "news about what is happening now", "people learn about [[current events]] through social media"],
                ["broadcaster", "noun", "a company that sends out TV or radio programmes", "newspapers and [[broadcasters]] employ editors"],
                ["verification", "noun", "checking that something is true", "shared without any [[verification]]"],
                ["misinformation", "noun", "false information, often spread without bad intent", "the spread of [[misinformation]]"],
                ["algorithm", "noun", "a set of rules a computer uses to choose what to show", "platforms use [[algorithms]] that promote content"],
                ["exaggerated", "adjective", "made to seem bigger or worse than it is", "false or [[exaggerated]] stories"],
                ["fact-checking", "noun", "checking claims against reliable evidence", "independent [[fact-checking]]"],
                ["hold someone to account", "phrase", "make powerful people explain their actions", "[[holding powerful people to account]]"],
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
                  code: "T2-62",
                  where: "A",
                  quote: "Moreover, platforms use algorithms that promote content likely to attract clicks and reactions, and false or exaggerated stories are often more shocking, and therefore more widely shared, than accurate ones.",
                  mark: ["promote content likely to attract clicks and reactions", "more widely shared"],
                },
                {
                  code: "T2-62",
                  where: "A",
                  quote: "These algorithms also tend to show users more of what they already agree with, so people gradually see only one side of each issue.",
                  mark: ["only one side of each issue"],
                },
                {
                  code: "T2-62",
                  where: "B",
                  quote: "Firstly, it has broken the control that a small number of large media organisations once had over what the public could know.",
                  mark: ["broken the control"],
                },
                {
                  code: "T2-79",
                  where: "B",
                  quote: "Even when such stories are later exposed, the damage is often done, because people tend to remember the original claim more clearly than the correction.",
                  mark: ["the damage is often done", "the correction"],
                },
                {
                  code: "T2-44",
                  where: "A",
                  quote: "In such cases, journalists who reveal the truth are performing an important public service, holding powerful people to account.",
                  mark: ["performing an important public service", "holding powerful people to account"],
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
            { k: "p", text: "Look at T2-79 · Model B: “the damage is often done, because people tend to remember the original claim more clearly than the correction.” A Band 7 essay says fake news is “harmful”. This sentence explains **why** a correction does not fix the harm, using exact nouns (claim, correction) and a careful verb (tend to). Examiners describe Band 9 vocabulary as precise and natural, with rare errors. Precision here means choosing the word that names the exact thing, not the longest word." },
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
                { before: ["spread", "share", "forward"], word: "false information", after: [] },
                { before: ["check", "verify"], word: "the facts", after: ["before publishing"] },
                { before: ["a reliable", "a trustworthy", "an independent"], word: "source", after: ["of news"] },
                { before: ["undermine", "weaken", "restore"], word: "trust", after: ["in the media"] },
                { before: ["go"], word: "viral", after: [] },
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
                ["Social media has many fake news.", "Social media spreads a lot of false news.", "news is uncountable: much news, a piece of news."],
                ["The news are not true.", "The news is not true.", "news takes a singular verb."],
                ["People read news on social network.", "People get their news from social media.", "social media is the usual term; get news from."],
                ["It makes people believe wrong things.", "It misleads people. / It spreads misinformation.", "Use one precise verb."],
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
              id: "18.1",
              title: "Media words",
              instr: "Complete each sentence with one word.",
              items: [
                "Most posts are shared without any __ of the facts.",
                "Platforms use __ that promote shocking content.",
                "A false story can go __ within hours.",
                "Decisions about what is false should be based on independent fact-__.",
                "Journalists hold powerful people to __.",
              ],
              answers: ["verification", "algorithms", "viral", "checking", "account"],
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
                { text: "Unlike newspapers and broadcasters, which employ editors to check facts before publishing, most social media posts are shared without any verification.", code: "T2-62 A" },
                { text: "Even when such stories are later exposed, the damage is often done, because people tend to remember the original claim more clearly than the correction.", code: "T2-79 B" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-52",
      title: "Advertising and consumers",
      kicker: "Writing Task 2 and Speaking · Advertising",
      topic: "Advertising",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Improve: **“Advertising for children is bad because children cannot know it is advertising.”**" },
            { k: "p", text: "Compare with T2-21 · Model A: **“The most important reason for a ban is that young children cannot recognise persuasion.”** Notice the exact verb (recognise) and the exact noun (persuasion)." },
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
                ["persuasion", "noun", "trying to make someone believe or do something", "children cannot recognise [[persuasion]]"],
                ["manipulation", "noun", "unfair control of someone for your own benefit", "a form of [[manipulation]]"],
                ["be exposed to", "verb phrase", "be in a position to see or experience", "children [[are exposed to]] a constant stream of adverts"],
                ["prohibit", "verb", "forbid by a rule or law", "adverts should be [[prohibited]]"],
                ["regulate", "verb", "control by rules", "[[regulate]] these adverts strictly"],
                ["media literacy", "noun", "the ability to understand and question media", "taught [[media literacy]] at school"],
                ["consumer", "noun", "a person who buys goods or services", "protect [[consumers]] from false claims"],
                ["target", "verb", "aim at a particular group", "adverts [[targeted]] at teenagers"],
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
                  code: "T2-21",
                  where: "A",
                  quote: "Children today are exposed to a constant stream of adverts on television, video platforms and mobile games.",
                  mark: ["are exposed to a constant stream of adverts"],
                },
                {
                  code: "T2-21",
                  where: "A",
                  quote: "Advertising of this kind is therefore not a fair exchange of information between a company and a customer; it is a form of manipulation directed at people who are too young to protect themselves.",
                  mark: ["a fair exchange of information", "a form of manipulation"],
                },
                {
                  code: "T2-21",
                  where: "B",
                  quote: "A better approach would be to regulate these adverts strictly, for instance by forbidding false claims and limiting promotions for unhealthy food, while teaching young people to recognise persuasive techniques.",
                  mark: ["regulate these adverts strictly", "forbidding false claims", "persuasive techniques"],
                },
                {
                  code: "P1-38",
                  where: "Q1B",
                  quote: "Everywhere, really, but the ones I notice most are online, because they seem to know exactly what I've been searching for.",
                  mark: ["know exactly what I've been searching for"],
                },
                {
                  code: "P1-38",
                  where: "Q2B",
                  quote: "What I can't stand is ads that make exaggerated claims, like skin creams that promise to make you look ten years younger in a week.",
                  mark: ["What I can't stand is", "make exaggerated claims"],
                },
                {
                  code: "P1-38",
                  where: "Q3A",
                  quote: "The advert made them look amazing, and they were on sale, so I gave in.",
                  mark: ["on sale", "I gave in"],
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
            { k: "p", text: "T2-21 · Model B does not simply agree or disagree. It separates two groups (young children and teenagers) and gives each a different answer: a ban for one, strict rules and education for the other. Band 9 essays often win marks this way, with a precise, qualified position. The vocabulary carries the distinction: **prohibit** for a ban, **regulate** for control by rules." },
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
                ["advertisements", "ads / adverts"],
                ["make exaggerated claims", "promise things that are too good to be true"],
                ["make an impulse purchase", "buy something on a whim / give in"],
                ["targeted advertising", "ads that follow you around online"],
                ["I find it highly irritating", "what I can't stand is …"],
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
                ["an advertising", "an advert / an advertisement", "advertising is uncountable (the industry); an advert is one."],
                ["Advertising affects to children.", "Advertising affects children.", "affect takes no preposition."],
                ["Children are easy to believe adverts.", "Children believe adverts easily.", "Keep the person as the subject."],
                ["I am attracted by the ads and buy it.", "The ad persuaded me to buy it.", "persuade someone to do something."],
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
              id: "18.2",
              title: "Your answers",
              instr: "Answer in two or three sentences. Sample answers are in the key.",
              lines: true,
              items: ["Where do you usually see adverts?", "Have you ever bought something because of an advert?", "Should advertising aimed at children be banned?"],
              answers: [
                "Mostly online, to be honest. Every time I watch a video there's an ad first, and they seem to know exactly what I've been searching for.",
                "Yes, a pair of trainers last year. They were on sale and the advert made them look perfect, so I gave in, although I didn't really need them.",
                "For very young children, I think so, because they can't tell an advert from a programme. For teenagers I'd prefer strict rules and lessons in media literacy.",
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
                { text: "The most important reason for a ban is that young children cannot recognise persuasion.", code: "T2-21 A" },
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
          id: "18.3",
          title: "Topic paragraph",
          instr: "Question: Social media is now the main source of news for many people. Is this a positive or negative development? Write a body paragraph using at least five words from this chapter. A model answer is in the key.",
          lines: true,
          items: ["News from social media"],
          answers: [
            "The main drawback of getting news from social media is the lack of verification. Newspapers and broadcasters employ editors to check facts, whereas a post can go viral within hours without anyone confirming it. Platform algorithms make this worse, because they promote content that attracts clicks, and exaggerated stories attract more clicks than accurate ones. Even when the misinformation is later corrected, the damage is often done, since many readers never see the correction.",
          ],
        },
      ],
    },
  ],
};
