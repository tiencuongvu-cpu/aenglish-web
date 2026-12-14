/** Vocabulary book, Chapter 9: Explaining and proposing. */
import type { LangChapterBody } from "../types";

export const EXPLAINING: LangChapterBody = {
  kicker: "Part C · Vocabulary for Writing Task 2",
  intro: [
    "An opinion is only as strong as the explanation behind it. Band 9 essays explain why something happens, what it leads to, what should be done about it and how we know, and they do this with a small set of precise words used very accurately.",
    "V-27 teaches cause and effect, V-28 problems and solutions, and V-29 examples, evidence and careful generalisation. Together they cover the language of Task 2's problem-solution and cause-solution questions, and of every body paragraph you write.",
  ],
  covers: [
    "Cause and effect: lead to, result in, stem from, contribute to, be caused by, as a result.",
    "Describing a problem: a burden, a barrier, pressure, a shortage.",
    "Proposing a solution: tackle, address, introduce, impose, fund, an incentive.",
    "Giving examples and evidence: for instance, such as, research suggests.",
    "Generalising carefully: in most cases, generally, largely.",
  ],
  sources: [{ label: "Writing Task 2", codes: ["T2-02", "T2-04", "T2-05", "T2-07", "T2-08", "T2-09", "T2-12", "T2-13", "T2-14", "T2-17", "T2-21", "T2-27", "T2-37", "T2-44", "T2-46", "T2-68"] }],
  units: [
    {
      code: "V-27",
      title: "Cause and effect",
      kicker: "Task 2 · Explaining",
      topic: "Cause and effect",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which sentence is wrong? **A** Long commutes lead to stress. **B** Long commutes are led to stress. **C** Stress results from long commutes." },
            { k: "p", text: "B is wrong. **lead to** is never passive. A puts the cause first; C puts the effect first." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "table",
              head: ["Cause first → effect", "Effect first ← cause"],
              rows: [
                ["X leads to / results in / causes Y", "Y results from / stems from / is caused by X"],
                ["X contributes to Y (one of several causes)", "Y is partly due to X"],
                ["X fuels / triggers Y (makes it start or grow)", "Y is the result of X"],
                ["Because of X, …  /  X, so …  /  X. As a result, …", "The main reason for Y is that …"],
                ["X, which leads to Y (a relative clause)", "… because of X"],
              ],
            },
            { k: "p", text: "**because** + clause (because prices are high); **because of / due to** + noun (because of high prices)." },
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
                  code: "T2-46",
                  where: "A",
                  quote: "Moreover, people who live far from city centres usually depend on cars to reach work, schools and shops, which leads to long commutes, traffic congestion and higher emissions.",
                  mark: ["which leads to"],
                },
                {
                  code: "T2-27",
                  where: "B",
                  quote: "In conclusion, I believe online shopping will lead to the closure of most traditional town-centre shops, because it is cheaper and more convenient and because shopping habits are changing in a way that is unlikely to reverse.",
                  mark: ["will lead to the closure of"],
                },
                {
                  code: "T2-44",
                  where: "B",
                  quote: "There have been many cases in which constant press attention has contributed to mental health problems, and children of celebrities have been followed and photographed simply because of who their parents are.",
                  mark: ["has contributed to", "because of"],
                },
                {
                  code: "T2-13",
                  where: "B",
                  quote: "Modern reactors are designed with multiple safety systems, and serious accidents have been extremely rare, whereas the air pollution caused by burning coal shortens millions of lives every year.",
                  mark: ["caused by"],
                },
                {
                  code: "T2-68",
                  where: "B",
                  quote: "The main reason why so much food is wasted is that, for most people in developed countries, food takes up a much smaller share of their income than it did for previous generations.",
                  mark: ["The main reason why"],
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
                ["This leads to people are stressed.", "This leads to stress. / This leads to people feeling stressed.", "lead to + noun or -ing."],
                ["Because of prices are high, …", "Because prices are high, … / Because of high prices, …", "because of + noun."],
                ["Pollution is resulted from traffic.", "Pollution results from traffic.", "result from is active."],
                ["The reason is because …", "The reason is that …", "Avoid the reason … because."],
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
              id: "9.1",
              title: "Cause and effect",
              instr: "Complete each sentence with one word.",
              items: [
                "Heavy traffic __ to longer journeys.",
                "Obesity partly __ from a lack of exercise.",
                "Social media can __ to feelings of loneliness.",
                "The flood was __ by heavy rain.",
                "Prices rose sharply. As a __, many families struggled.",
              ],
              answers: ["leads", "results / stems", "contribute", "caused", "result"],
            },
          ],
        },
      ],
    },
    {
      code: "V-28",
      title: "Problems and solutions",
      kicker: "Task 2 · Proposing",
      topic: "Solutions",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which verbs go with **a problem**? **solve · tackle · address · make · do · reduce**." },
            { k: "p", text: "solve, tackle, address, reduce (not make or do)." },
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
                { before: ["tackle", "address", "solve", "ease"], word: "a problem", after: [] },
                { before: ["place a heavy"], word: "burden", after: ["on health systems"] },
                { before: ["introduce", "impose"], word: "a tax", after: ["on unhealthy food"] },
                { before: ["give", "create", "offer"], word: "an incentive", after: ["to do something"] },
                { before: ["fund", "invest in"], word: "research", after: ["into alternatives"] },
                { before: ["the most effective", "a practical", "a long-term"], word: "solution", after: ["to the problem"] },
                { before: ["take", "introduce"], word: "measures", after: ["to reduce waste"] },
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
                  code: "T2-14",
                  where: "B",
                  quote: "Diet-related illnesses now place a heavy burden on health systems in many countries, and one proposed solution is to impose high taxes on unhealthy foods and drinks.",
                  mark: ["place a heavy burden on", "one proposed solution", "impose high taxes on"],
                },
                {
                  code: "T2-09",
                  where: "B",
                  quote: "In conclusion, because animal testing is cruel and only partly reliable, I believe it should be banned, with a fixed timetable that gives scientists and companies a strong incentive to adopt better alternatives.",
                  mark: ["a strong incentive to adopt"],
                },
                {
                  code: "T2-09",
                  where: "A",
                  quote: "Governments can speed up this process by funding research into alternatives, such as miniature human organs grown on chips, and by requiring companies to use these methods once they have been shown to work.",
                  mark: ["by funding research into", "by requiring companies to"],
                },
                {
                  code: "T2-17",
                  where: "A",
                  quote: "I agree that this is necessary, but I believe the change must be introduced gradually and with flexibility for people whose jobs are physically demanding.",
                  mark: ["must be introduced gradually"],
                },
                {
                  code: "T2-05",
                  where: "A",
                  quote: "The sensible solution is a mixed system, in which projects and coursework assess research and creativity while exams confirm that students have genuinely mastered the core knowledge themselves.",
                  mark: ["The sensible solution"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "How to propose",
          body: [
            {
              k: "formula",
              rows: [
                ["Governments should + verb", "Governments should ban most single-use plastics.", "direct"],
                ["One (possible) solution is to + verb", "One proposed solution is to impose high taxes …", "neutral"],
                ["X can do Y by + -ing", "Governments can speed up this process by funding research …", "explains the method"],
                ["A better approach would be to + verb", "A better approach would be to keep the current retirement age …", "compares solutions"],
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
                ["The government should solve this problem.", "The government could tackle this by funding free school meals.", "Say how."],
                ["give a solution for the problem", "find a solution to the problem", "a solution to."],
                ["make a tax to unhealthy food", "impose a tax on unhealthy food", "impose a tax on."],
                ["Many solutions: ban, tax, education, apps, fines …", "Two solutions, each explained and supported.", "Depth beats a list."],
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
              id: "9.2",
              title: "Collocations for solutions",
              instr: "Choose the correct word.",
              items: [
                "Governments must (make / tackle) the problem of air pollution.",
                "A tax would (impose / give) companies an incentive to cut sugar.",
                "Traffic places a heavy (burden / weight) on city roads.",
                "The city has (taken / done) measures to reduce waste.",
                "There is no simple solution (for / to) this problem.",
              ],
              answers: ["tackle", "give", "burden", "taken", "to"],
            },
          ],
        },
      ],
    },
    {
      code: "V-29",
      title: "Examples, evidence and generalisation",
      kicker: "Task 2 · Supporting",
      topic: "Examples",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Where does **for instance** go in this sentence? **A student who works as an assistant in a hospital will discover whether she genuinely enjoys caring for patients.**" },
            { k: "p", text: "After the subject, between commas: **A student who works as an assistant in a hospital, for instance, will discover …** (T2-02 · Model A). This is more natural than starting every example with For example." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "table",
              head: ["Purpose", "Language"],
              rows: [
                ["a list of examples inside a sentence", "such as A, B and C; including A and B"],
                ["one developed example", "For example, …; …, for instance, …; Take X, which …"],
                ["evidence", "Research suggests that …; Studies have shown …; There have been many cases in which …"],
                ["careful generalisation", "in most cases, generally, largely, on the whole, tend to"],
              ],
            },
            { k: "p", text: "IELTS does not require real statistics. A specific, realistic example (a student who works in a hospital) is better than an invented number (“87% of students …”), which can make the examiner doubt you." },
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
                  quote: "A foreign manager who can chat in Vietnamese with local colleagues over lunch, for example, will understand their jokes, their concerns and their way of doing things far better than one who communicates through a phone screen.",
                  mark: ["for example"],
                },
                {
                  code: "T2-12",
                  where: "A",
                  quote: "The Arabian oryx, for example, became extinct in the wild in the 1970s, but animals bred in zoos were later released and now live wild again.",
                  mark: ["for example"],
                  note: "A real, well-known example used as evidence. Use these only if you are sure of the facts.",
                },
                {
                  code: "T2-14",
                  where: "B",
                  quote: "Moreover, the revenue can be used to make healthy food cheaper, for example by funding free fruit in schools, so that the policy not only discourages bad choices but actively supports good ones.",
                  mark: ["for example by funding"],
                },
                {
                  code: "T2-37",
                  where: "A",
                  quote: "Big companies are generally more financially stable, so employees are less likely to lose their jobs during an economic downturn, and they often provide benefits such as health insurance and generous pension schemes.",
                  mark: ["generally", "such as"],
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
                ["For example, my cousin he works in a hospital.", "My cousin, for example, works in a hospital.", "No extra pronoun."],
                ["such as: hospitals, libraries, parks", "such as hospitals, libraries and parks", "No colon after such as."],
                ["According to research, 92.7% of people agree.", "Research suggests that most people agree.", "Do not invent exact statistics."],
                ["Everyone in Vietnam loves football.", "Football is generally the most popular sport in Vietnam.", "Generalise carefully."],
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
              id: "9.3",
              title: "Support the claim",
              instr: "Add a specific example to each claim. Model answers are in the key.",
              lines: true,
              items: [
                "Learning a foreign language can help your career.",
                "Some jobs cannot be done from home.",
                "Tourism can help protect traditions.",
              ],
              answers: [
                "An engineer who can speak Japanese, for instance, can work with Japanese partners without an interpreter and is more likely to be promoted to an international role.",
                "Nurses and bus drivers, for example, must be physically present to do their jobs.",
                "Traditional crafts such as silk weaving, for instance, survive in some villages because tourists buy the products and pay to watch them being made.",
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
          id: "9.4",
          title: "Problem and solution paragraph",
          instr: "Question: Many young people in cities live with their parents for longer than before. What are the causes, and what can be done? Write one cause and one solution, each with an example. A model answer is in the key.",
          lines: true,
          items: ["Young adults living with their parents"],
          answers: [
            "The main reason for this trend is the high cost of housing, which in many cities has risen far faster than starting salaries. A graduate in their first job, for instance, may find that rent for a small flat takes up more than half of their income. One practical solution would be for governments to fund affordable rental housing for young workers, which would give them an incentive to become independent earlier without falling into debt.",
          ],
        },
      ],
    },
  ],
};
