/** Vocabulary book, Chapter 14: Work and the economy. */
import type { LangChapterBody } from "../types";

export const WORK: LangChapterBody = {
  kicker: "Part D · Topic vocabulary",
  intro: [
    "Work questions in Task 2 ask about working hours, retirement, internships, pay and the choice between large and small employers. In Speaking, Part 1 almost always begins with “Do you work or are you a student?”, and Part 2 often asks about a job you would like to do. The vocabulary is part business English and part everyday conversation.",
    "V-41 covers jobs, careers and the workplace. V-42 covers business and the economy. V-43 is the spoken language of your own job or future career.",
  ],
  covers: [
    "The workplace: employer, employee, staff, productivity, retention, promotion, burnout.",
    "Careers: a career path, job security, a pension, retire, an internship.",
    "Business and the economy: a downturn, a multinational, a small firm, costs, competition.",
    "Speaking: describing what a job involves and why you want it.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-16", "T2-17", "T2-18", "T2-37"] },
    { label: "Speaking", codes: ["P1-39", "P2-40"] },
  ],
  units: [
    {
      code: "V-41",
      title: "Work, careers and the workplace",
      kicker: "Writing Task 2 · Work",
      topic: "Workplace",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Find the more precise word: **staff who stay in the company** → staff ___ · **staff who leave** → staff who ___ · **how much work a person does in an hour** → ___." },
            { k: "p", text: "retention · resign · productivity. All three are in T2-16." },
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
                ["productivity", "noun", "how much work is done in a given time", "higher [[productivity]] and better staff retention"],
                ["staff retention", "noun", "keeping employees in the company", "better [[staff retention]]"],
                ["resign", "verb", "leave a job by choice", "staff who feel trusted are less likely to [[resign]]"],
                ["recruit", "verb", "find and employ new people", "the cost of [[recruiting]] and training replacements"],
                ["promotion", "noun", "a move to a higher position", "[[promotions]] for younger staff are delayed"],
                ["retire / retirement", "verb / noun", "stop working because of age", "the age at which workers [[retire]]"],
                ["pension", "noun", "money paid regularly after you retire", "draw a [[pension]] for twenty-five years"],
                ["exploitation", "noun", "using people unfairly for profit", "a form of [[exploitation]]"],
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
                  code: "T2-16",
                  where: "B",
                  quote: "Employers would also gain in other ways: staff who feel trusted are less likely to resign, which saves the considerable cost of recruiting and training replacements.",
                  mark: ["less likely to resign", "recruiting and training replacements"],
                },
                {
                  code: "T2-16",
                  where: "A",
                  quote: "For employers in these sectors, the change could therefore pay for itself through higher productivity and better staff retention.",
                  mark: ["pay for itself", "higher productivity", "better staff retention"],
                },
                {
                  code: "T2-17",
                  where: "B",
                  quote: "When older employees are required to stay in their jobs for longer, fewer senior positions become available, and promotions for younger staff are delayed.",
                  mark: ["senior positions", "promotions for younger staff"],
                },
                {
                  code: "T2-18",
                  where: "A",
                  quote: "Since internships are often the main route into careers such as journalism, law, fashion and politics, these professions gradually fill with people from wealthy backgrounds.",
                  mark: ["the main route into careers"],
                },
                {
                  code: "T2-17",
                  where: "B",
                  quote: "In countries where youth unemployment is already high, this could make it even harder for graduates to find secure work.",
                  mark: ["youth unemployment", "secure work"],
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
                ["job", "a particular paid position", "She got a job at a bank."],
                ["work", "activity or employment in general (uncountable)", "He is looking for work."],
                ["career", "your jobs over a whole working life", "a career in law"],
                ["profession", "a job that needs special training", "the medical profession"],
                ["occupation", "a formal word for a job (forms, essays)", "physically demanding occupations"],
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
                ["I am looking for a work.", "I am looking for work / a job.", "work is uncountable."],
                ["The company fired him because he retired.", "He retired at sixty-five.", "retire = stop because of age."],
                ["employees get a high salary per hour", "employees earn a high hourly wage", "salary is yearly; wage is hourly or weekly."],
                ["working overtime make them tired", "working overtime makes them tired", "-ing subject takes a singular verb."],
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
              id: "14.1",
              title: "Work words",
              instr: "Complete each sentence with one word from this unit.",
              items: [
                "A shorter week can raise __ because rested workers make fewer mistakes.",
                "Unpaid internships can be a form of __.",
                "If staff are unhappy, many will __ and the company must recruit again.",
                "People now draw a __ for many years after they retire.",
                "Older employees staying longer can delay __ for younger staff.",
              ],
              answers: ["productivity", "exploitation", "resign", "pension", "promotions"],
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
                { text: "Employers would also gain in other ways: staff who feel trusted are less likely to resign, which saves the considerable cost of recruiting and training replacements.", code: "T2-16 B" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-42",
      title: "Business, trade and the economy",
      kicker: "Writing Task 2 · Economy",
      topic: "Business",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which word means a period when the economy becomes weaker? **a boom · a downturn · a profit**." },
            { k: "p", text: "A downturn. T2-37 · Model A: “… less likely to lose their jobs during an economic downturn.”" },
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
                ["economic downturn", "noun", "a period when the economy gets worse", "lose their jobs during an [[economic downturn]]"],
                ["multinational", "noun / adjective", "a company working in many countries", "a [[multinational]] bank"],
                ["small firm / small business", "noun", "a company with few employees", "others feel happier in [[small firms]]"],
                ["vulnerable", "adjective", "easily harmed", "Small businesses are more [[vulnerable]] to economic problems."],
                ["cut jobs", "phrase", "reduce the number of employees", "force them to [[cut jobs]]"],
                ["financially stable", "phrase", "with secure money", "Big companies are generally more [[financially stable]]."],
                ["adaptable", "adjective", "able to change for new situations", "broad skills make them more [[adaptable]]"],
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
                  code: "T2-37",
                  where: "B",
                  quote: "Small businesses are more vulnerable to economic problems; a single lost client or a sudden rise in costs can force them to cut jobs or even close.",
                  mark: ["more vulnerable to economic problems", "cut jobs"],
                },
                {
                  code: "T2-37",
                  where: "A",
                  quote: "Big companies are generally more financially stable, so employees are less likely to lose their jobs during an economic downturn, and they often provide benefits such as health insurance and generous pension schemes.",
                  mark: ["financially stable", "an economic downturn", "generous pension schemes"],
                },
                {
                  code: "T2-37",
                  where: "A",
                  quote: "These broad skills also make them more adaptable later, whether they move to a larger organisation or start a business of their own.",
                  mark: ["more adaptable", "start a business of their own"],
                },
                {
                  code: "T2-17",
                  where: "A",
                  quote: "At the same time, birth rates have fallen, so there are fewer people of working age paying taxes to support each retired person.",
                  mark: ["people of working age", "paying taxes"],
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
                { before: ["start", "run", "set up"], word: "a business", after: [] },
                { before: ["boost", "strengthen", "damage"], word: "the economy", after: [] },
                { before: ["cut", "reduce", "cover"], word: "costs", after: [] },
                { before: ["make", "earn"], word: "a profit", after: [] },
                { before: ["high", "rising", "youth"], word: "unemployment", after: [] },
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
                ["The economic of Vietnam is growing.", "The economy of Vietnam is growing. / Vietnam's economy is growing.", "economy (noun) vs economic (adjective)."],
                ["This is very economy.", "This is very economical.", "economical = cheap to use."],
                ["open a business", "start / set up a business", "open is for a shop or a branch."],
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
              id: "14.2",
              title: "economy, economic, economical or economics?",
              instr: "Choose the correct word.",
              items: [
                "Tourism is important for the local __.",
                "The country faced an __ downturn in 2020.",
                "Small cars are more __ to run.",
                "She is studying __ at university.",
              ],
              answers: ["economy", "economic", "economical", "economics"],
            },
          ],
        },
      ],
    },
    {
      code: "V-43",
      title: "Speaking about your work or future job",
      kicker: "Speaking Parts 1 to 3 · Work",
      topic: "Your job",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Part 2: **Describe a job you would like to do.** Make notes for one minute: what the job involves, what qualities it needs, and why you want it. Then compare with the model below." },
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
                { code: "P2-40", where: "A", quote: "A teacher's job involves much more than standing in front of a class.", mark: ["involves much more than"] },
                {
                  code: "P2-40",
                  where: "A",
                  quote: "Outside lessons, there's a lot of planning, marking homework and giving feedback, and many teachers also run clubs or meet parents.",
                  mark: ["marking homework", "giving feedback"],
                },
                {
                  code: "P2-40",
                  where: "A",
                  quote: "Patience is probably the most important, because students learn at very different speeds and some need the same thing explained five times in five different ways.",
                  mark: ["Patience is probably the most important"],
                },
                {
                  code: "P1-39",
                  where: "Q2B",
                  quote: "English opens a lot of doors in Vietnam, and teachers are always in demand.",
                  mark: ["opens a lot of doors", "always in demand"],
                },
                {
                  code: "P1-39",
                  where: "Q4A",
                  quote: "Ideally, I'd like to teach at a secondary school for a few years to build up some experience.",
                  mark: ["build up some experience"],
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
                ["employees resign", "people quit"],
                ["job security", "a steady job"],
                ["gain work experience", "build up some experience"],
                ["the profession is in high demand", "teachers are always in demand"],
                ["the position involves a heavy workload", "there's a lot on my plate"],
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
                ["I work as an accountant in ABC company.", "I work as an accountant for a logistics company.", "work for a company; describe it rather than naming it."],
                ["My job is very busy.", "I'm very busy at work. / My job is very demanding.", "A job is demanding; a person is busy."],
                ["I want to become a teacher because I like.", "… because I really enjoy explaining things.", "Give a real reason."],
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
              id: "14.3",
              title: "Your answers",
              instr: "Answer in two or three sentences. Sample answers are in the key.",
              lines: true,
              items: ["What do you do?", "What do you like most about your job or studies?", "What job would you like to do in ten years?"],
              answers: [
                "I work as an accountant for a logistics company in Hanoi. Most of my day is spent checking invoices and preparing monthly reports.",
                "The people, definitely. My team is small, so we help each other a lot, and I've learned far more than I expected in my first year.",
                "Ideally, I'd like to manage a small finance team. I'd need a few more years to build up some experience first, though.",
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
          id: "14.4",
          title: "Topic paragraph",
          instr: "Question: Is it better to work for a large company or a small business? Write a body paragraph for one side, using at least five words from this chapter. A model answer is in the key.",
          lines: true,
          items: ["Large company or small business?"],
          answers: [
            "Large companies offer greater job security. Because they are more financially stable, their employees are less likely to lose their jobs during an economic downturn, whereas a small firm may be forced to cut jobs after losing a single client. Large employers also tend to provide structured training, a clear path to promotion and benefits such as a generous pension scheme, which matter more and more as a career develops.",
          ],
        },
      ],
    },
  ],
};
