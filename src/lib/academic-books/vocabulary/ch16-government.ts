/** Vocabulary book, Chapter 16: Government, law and crime. */
import type { LangChapterBody } from "../types";

export const GOVERNMENT: LangChapterBody = {
  kicker: "Part D · Topic vocabulary",
  intro: [
    "Many Task 2 questions are really about government: how public money should be spent, whether something should be banned or taxed, and how society should respond to crime. These essays need precise words for policy (fund, subsidise, regulate, priority) and for the justice system (offender, reoffend, rehabilitation, deter).",
    "V-47 covers government, policy and public spending. V-48 covers crime, punishment and the law. This topic rarely appears in Speaking Part 1, but it is common in Part 3, where you can use the same words in shorter, plainer sentences.",
  ],
  covers: [
    "Public spending: public money, taxpayers, a budget, fund, subsidise, invest in, priority.",
    "Policy: regulate, ban, enforce, a law, a scheme, a policy.",
    "Crime: an offender, reoffend, deter, rehabilitation, a sentence, community service.",
  ],
  sources: [{ label: "Writing Task 2", codes: ["T2-10", "T2-20", "T2-21", "T2-25", "T2-43", "T2-48"] }],
  units: [
    {
      code: "V-47",
      title: "Government, policy and public spending",
      kicker: "Writing Task 2 · Government",
      topic: "Public spending",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Replace **the government's money** with a more precise phrase, and **give money to make it cheaper** with one verb." },
            { k: "p", text: "public money / public funds · subsidise. T2-48 · Model A: “public transport should be heavily subsidised …”" },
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
                ["public money", "noun", "money that comes from taxes", "a sensible use of [[public money]]"],
                ["taxpayers", "noun", "people who pay taxes", "[[taxpayers]] would have to fund the entire cost"],
                ["fund", "verb", "provide money for", "[[fund]] it properly"],
                ["subsidise", "verb", "pay part of the cost to make something cheaper", "heavily [[subsidised]] public transport"],
                ["budget", "noun", "the money available for a purpose", "space [[budgets]]; a large hole in its [[budget]]"],
                ["priority", "noun", "the thing that matters most", "give clear [[priority]] to problems on Earth"],
                ["regulate", "verb", "control with rules", "[[regulate]] these adverts strictly"],
                ["enforce", "verb", "make people obey a rule", "a rule that cannot be [[enforced]] fairly"],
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
                  code: "T2-43",
                  where: "B",
                  quote: "Governments around the world spend large sums on space exploration, and there is debate about whether this is a sensible use of public money.",
                  mark: ["spend large sums on", "a sensible use of public money"],
                },
                {
                  code: "T2-48",
                  where: "A",
                  quote: "If fares were abolished, taxpayers would have to fund the entire cost, including people who never use public transport.",
                  mark: ["were abolished", "taxpayers would have to fund the entire cost"],
                },
                {
                  code: "T2-43",
                  where: "B",
                  quote: "In conclusion, although space exploration has scientific value, I believe that governments should focus their limited resources on the pressing problems of people on Earth before investing heavily in exploring space.",
                  mark: ["focus their limited resources on", "pressing problems", "investing heavily in"],
                },
                {
                  code: "T2-25",
                  where: "A",
                  quote: "What would make a difference is a political decision to value essential work more highly and to fund it properly.",
                  mark: ["essential work", "fund it properly"],
                },
                {
                  code: "T2-21",
                  where: "B",
                  quote: "A better approach would be to regulate these adverts strictly, for instance by forbidding false claims and limiting promotions for unhealthy food, while teaching young people to recognise persuasive techniques.",
                  mark: ["regulate these adverts strictly", "forbidding false claims"],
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
                { before: ["introduce", "pass", "enforce"], word: "a law", after: ["on something"] },
                { before: ["raise", "cut", "impose"], word: "taxes", after: ["on something"] },
                { before: ["give", "deserve"], word: "priority", after: ["to something"] },
                { before: ["a waste of", "a sensible use of"], word: "public money", after: [] },
                { before: ["allocate", "spend", "receive"], word: "funding", after: ["for something"] },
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
                ["Government should spend more money to education.", "The government should spend more on education.", "spend money on."],
                ["The government should give more budget to hospitals.", "The government should allocate more funding to hospitals.", "budget is the total, funding is the money given."],
                ["invest on public transport", "invest in public transport", "invest in."],
                ["make a law", "pass / introduce a law", "Use the natural verb."],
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
              id: "16.1",
              title: "Policy words",
              instr: "Complete each sentence with one word.",
              items: [
                "Many cities __ public transport so that fares stay low.",
                "Free museums are paid for by __, including those who never visit.",
                "Governments should give __ to healthcare over space travel.",
                "A rule that cannot be __ is of little use.",
                "The government plans to __ a new tax on sugary drinks.",
              ],
              answers: ["subsidise", "taxpayers", "priority", "enforced", "introduce / impose"],
            },
          ],
        },
      ],
    },
    {
      code: "V-48",
      title: "Crime, punishment and the law",
      kicker: "Writing Task 2 · Crime",
      topic: "Crime",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Match the word to its meaning: **deter · reoffend · rehabilitation**. (a) commit another crime after punishment (b) help an offender return to normal life (c) stop someone from doing something through fear." },
            { k: "p", text: "deter (c) · reoffend (a) · rehabilitation (b)." },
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
                ["offender", "noun", "a person who commits a crime", "young [[offenders]]"],
                ["commit a crime", "phrase", "do something illegal", "[[committing]] further [[crimes]]"],
                ["break the law", "phrase", "do something illegal", "When teenagers [[break the law]] …"],
                ["deter", "verb", "stop by making people afraid of the result", "the strongest way to [[deter]] crime"],
                ["reoffending", "noun", "committing another crime", "rates of [[reoffending]]"],
                ["rehabilitation", "noun", "helping offenders change and return to society", "[[Rehabilitation]] programmes"],
                ["community-based punishment", "noun", "punishment served outside prison", "[[community-based punishments]] and education"],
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
                  code: "T2-20",
                  where: "A",
                  quote: "Faced with few legal ways to earn a living, many return to crime, which explains why rates of reoffending among young people released from prison are often very high.",
                  mark: ["return to crime", "rates of reoffending"],
                },
                { code: "T2-20", where: "A", quote: "In other words, prison can turn a minor offender into a career criminal.", mark: ["a minor offender", "a career criminal"] },
                { code: "T2-20", where: "B", quote: "Rehabilitation programmes, on the other hand, aim directly at these causes.", mark: ["Rehabilitation programmes"] },
                {
                  code: "T2-20",
                  where: "B",
                  quote: "A young offender might be required to finish their education, attend counselling and work with a trained mentor who helps them find an apprenticeship.",
                  mark: ["attend counselling", "a trained mentor", "an apprenticeship"],
                },
                {
                  code: "T2-20",
                  where: "A",
                  quote: "That said, a small number of young offenders are a genuine danger to others, and in such cases prison may be the only way to protect the public.",
                  mark: ["a genuine danger to others", "protect the public"],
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
              head: ["Word", "Meaning", "Example"],
              rows: [
                ["crime", "an illegal act, or illegal acts in general", "Crime has fallen. / a serious crime"],
                ["criminal", "a person who commits crimes (strong word)", "a career criminal"],
                ["offender", "a person who has committed a crime (neutral, formal)", "young offenders"],
                ["prisoner", "a person in prison", "prisoners are released"],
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
                ["make a crime", "commit a crime", "commit is the only verb."],
                ["The criminals should be punished heavily.", "Offenders should be punished more severely.", "punish severely / harshly."],
                ["Prison can prevent people to commit crime.", "Prison can prevent people from committing crime.", "prevent from + -ing."],
                ["They are put into the jail.", "They are sent to prison.", "sent to prison / jail, no the."],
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
              id: "16.2",
              title: "Crime words",
              instr: "Choose the correct word.",
              items: [
                "Teenagers who (commit / make) minor crimes need support.",
                "Long sentences are meant to (deter / defend) crime.",
                "Rates of (reoffending / reoffend) are high among young people.",
                "Community service is a form of (rehabilitation / rehabilitate).",
                "He was (sent / put) to prison for two years.",
              ],
              answers: ["commit", "deter", "reoffending", "rehabilitation", "sent"],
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
                { text: "In other words, prison can turn a minor offender into a career criminal.", code: "T2-20 A" },
                { text: "Unsurprisingly, punishment that ignores the causes of crime rarely prevents it.", code: "T2-20 B" },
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
          id: "16.3",
          title: "Topic paragraph",
          instr: "Question: Prison is not the best way to deal with young offenders. Do you agree? Write a body paragraph using at least five words from this chapter. A model answer is in the key.",
          lines: true,
          items: ["Young offenders"],
          answers: [
            "The main weakness of prison is that it rarely deals with the reasons why young people break the law. Many young offenders have left school early or lack family support, and prison changes none of these conditions; instead, it puts them alongside experienced criminals, which is why rates of reoffending are so high. Rehabilitation programmes, by contrast, require offenders to finish their education and work with a mentor, so they are far more likely to deter future crime.",
          ],
        },
      ],
    },
  ],
};
