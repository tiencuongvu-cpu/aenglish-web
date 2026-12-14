/** Grammar book, Chapter 14: Adverbial clauses. */
import type { LangChapterBody } from "../types";

export const ADVERBIAL: LangChapterBody = {
  kicker: "Part D · Sentences",
  intro: [
    "An adverbial clause is a subordinate clause that tells you when, why, in spite of what, for what purpose, with what result or in what way the main clause happens. It begins with a subordinating conjunction (once, since, while, whereas, so that, as if) and cannot stand alone.",
    "G-34 covers time, reason and contrast clauses, the three that do most of the work in a Task 2 argument. G-35 covers purpose, result and manner. Chapter 15 covers conditional clauses, which are also adverbial clauses but need a chapter of their own.",
  ],
  covers: [
    "Time: once, as soon as, until, by the time, now that, whenever.",
    "Reason: since, as, because, given that.",
    "Contrast and concession: while, whereas, although, even though.",
    "Present tense for the future after time conjunctions.",
    "Purpose: so that, in order that. Result: so, so … that, such … that.",
    "Manner: as, as if, as though, the way.",
    "Where to put the clause and when to use a comma.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-03", "T1-04", "T1-11", "T1-12"] },
    { label: "Writing Task 2", codes: ["T2-06", "T2-07", "T2-08", "T2-11", "T2-24", "T2-27", "T2-41", "T2-52", "T2-53", "T2-64", "T2-70", "T2-74", "T2-86", "T2-97"] },
    { label: "Speaking", codes: ["P1-19", "P1-22", "P1-47", "P2-05", "P2-19", "P2-24"] },
  ],
  units: [
    {
      code: "G-34",
      title: "Time, reason and contrast clauses",
      kicker: "Adverbial clauses · Writing Task 2 and Speaking",
      topic: "Adverbial clauses",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Choose the best conjunction: **“(Because / Since / Although) habitat loss and farming practices are the main causes, solutions should focus on land and agriculture.”** · **“(Once / While / Whereas) people are used to reading reviews, they rarely return to old habits.”**" },
            { k: "p", text: "Model versions: **Since** habitat loss and farming practices are the main causes, … (T2-70 · Model A): since gives a reason the reader already accepts. **Once** people are used to reading reviews, … (T2-27 · Model B): once means after this point and because of it." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Time**: when, while, once, as soon as, until, by the time, now that, whenever. After a time conjunction, use the **present tense for the future**: As soon as I **have** a place of my own, I'd love to adopt one (not will have). **By the time** usually takes a perfect tense in the main clause: By the time I was twelve, I'd lived in three districts." },
            { k: "p", text: "**Reason**: because, since, as, given that. In academic writing, a fronted **since** clause presents a reason as already established and then draws a conclusion: Since these causes lie mainly in the way work is organised, employers have the greatest power to reduce stress. **Because** puts more weight on the reason itself and usually follows the main clause." },
            { k: "p", text: "**Contrast**: **whereas** compares two facts of equal weight (very common in Task 1). **While** can do the same, and at the start of a Task 2 sentence it introduces a **concession**: While these tools can encourage healthy habits, I believe their disadvantages … outweigh their benefits. **Although / even though** also concede; even though is stronger." },
            { k: "p", text: "Punctuation: a fronted adverbial clause takes a comma. A clause after the main clause usually takes no comma, except whereas and concessive while, which take one." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "formula",
              rows: [
                ["Since + reason, conclusion", "[[Since]] the problem is largely one of habits, education is …", "Task 2: established reason → recommendation."],
                ["While + concession, position", "[[While]] these machines may offer practical help, I believe …", "Task 2 thesis with a concession."],
                ["Fact A, whereas fact B", "… declined continuously, [[whereas]] fish farming expanded", "Task 1: two contrasting trends."],
                ["Once / As soon as + present, main", "[[Once]] plastic is prohibited, the competition moves to …", "One event starts another."],
                ["By the time + past, past perfect", "[[By the time]] we found the house, the speeches had started", "The earlier event is already complete."],
                ["Now that + present, main", "[[Now that]] I'm busier, I have to …", "A new situation and its effect."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Sentence diagrams",
          body: [
            {
              k: "parse",
              items: [
                { code: "T2-74", where: "A", type: "Reason clause", segs: [["dep", "Since these causes lie mainly in the way work is organised"], ["punct", ", "], ["ind", "employers have the greatest power to reduce stress."]], note: "The reason sums up the previous paragraph; the main clause gives the conclusion." },
                { code: "T2-53", where: "B", type: "Concession", segs: [["dep", "While these machines may offer practical help"], ["punct", ", "], ["ind", "I believe that the disadvantages of relying on robots to care for older people outweigh the advantages."]], note: "A one-clause concession, then a clear position. This is the standard Band 9 thesis shape." },
                { code: "T1-04", where: "A", type: "Contrast", segs: [["plain", "Overall, "], ["ind", "the quantity of fish caught in the wild rose slightly at first and then remained almost unchanged"], ["punct", ", "], ["dep", "whereas fish farming expanded dramatically"], ["plain", "."]], note: "Task 1 overview: two trends of equal weight joined by whereas." },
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
                { code: "T2-07", where: "B", quote: "As long as human communication remains subtle, these abilities will remain valuable.", mark: ["As long as human communication remains subtle"], note: "A condition that lasts over time; present tense for the future." },
                { code: "T2-11", where: "B", quote: "Once plastic is prohibited for all of them, however, the competition moves to finding the best substitute.", mark: ["Once plastic is prohibited for all of them"] },
                { code: "T2-41", where: "A", quote: "While there is good evidence that we inherit certain tendencies, I believe upbringing and environment play the greater role in shaping who we become.", mark: ["While there is good evidence that we inherit certain tendencies"] },
                { code: "T2-86", where: "B", quote: "Now that their children have grown up and their finances are more stable, they finally have the opportunity to fulfil this ambition.", mark: ["Now that their children have grown up"] },
                { code: "P1-47", where: "Q1B", quote: "As soon as I have a place of my own, I'd love to adopt one.", mark: ["As soon as I have a place of my own"], note: "Present tense after as soon as, even though the meaning is future." },
                { code: "P2-24", where: "B", quote: "By the time we finally found the right house, the formal part was over and the speeches had already started.", mark: ["By the time we finally found the right house", "had already started"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Compare a Band 6 thesis, “Robots can help. But they have many disadvantages. I disagree.”, with T2-53 · Model B: “**While** these machines may offer practical help, I believe that the disadvantages of relying on robots to care for older people outweigh the advantages.” The subordinate clause tells the reader that the help is real but less important, and the main clause carries the position. The grammar shows the writer's judgement." },
            { k: "p", text: "Band 9 writers choose the conjunction for its exact meaning: since (shared reason), because (new, important reason), once (a turning point), whereas (two equal facts), while (concession). At Band 6 and 7, because and although do almost all of this work, so the logic is less precise." },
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
                ["When I will finish university, I will travel.", "When I finish university, I will travel.", "Present tense after a time conjunction."],
                ["Although it is expensive, but many people buy it.", "Although it is expensive, many people buy it.", "One conjunction per link (Vietnamese tuy … nhưng)."],
                ["Because the problem is serious. Governments must act.", "Because the problem is serious, governments must act.", "A because clause alone is a fragment."],
                ["Coal fell whereas gas rose.", "Coal fell, whereas gas rose.", "Comma before whereas."],
                ["Since 2010 house prices are rising.", "Since 2010, house prices have risen.", "since + time point takes a perfect tense."],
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
              title: "Choose the conjunction",
              instr: "Complete with since, whereas, while, once, by the time or now that.",
              items: [
                "__ most workers now have smartphones, employers expect faster replies.",
                "Exports rose by 20%, __ imports stayed the same.",
                "__ online learning is convenient, it cannot replace a good teacher.",
                "__ the bridge is finished, the journey will take ten minutes.",
                "__ the ambulance arrived, the man had recovered.",
                "__ the cost is shared by all taxpayers, public transport should be free for all.",
              ],
              answers: ["Now that", "whereas", "While", "Once", "By the time", "Since"],
            },
          ],
        },
      ],
    },
    {
      code: "G-35",
      title: "Purpose, result and manner clauses",
      kicker: "Adverbial clauses · Writing Task 2 and Speaking",
      topic: "Adverbial clauses",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Purpose, result or manner? **(a)** Research funding should be transparent, **so that people can see who has paid for a study**. **(b)** It is hard to monitor what happens at home, **so this risk is difficult to remove**. **(c)** She talked about her failures openly, **as if they were just part of the process**." },
            { k: "p", text: "Answers: (a) purpose (T2-97 · Model A); (b) result (T2-52 · Model B); (c) manner (P2-05 · Model B). Note the difference between **so that** (purpose, usually with can/could/will/would) and **, so** (result)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Purpose**: so that + subject + can / could / will / would. Use so that when the subject of the purpose is different from the main subject: museums should not charge, **so that anyone can visit them**. When the subject is the same, a to-infinitive is shorter (see G-23). **In order that** is more formal." },
            { k: "p", text: "**Result**: **, so** + clause joins two independent clauses (it is a coordinator, so it takes a comma, not a full stop, in formal writing). **so + adjective + that** and **such + noun phrase + that** give a result from a degree (see G-20). **With the result that** and **, which means that** are formal alternatives." },
            { k: "p", text: "**Manner**: **as** (in the same way), **as if / as though** (it seems that, possibly untrue). After as if, a past form can show that something is not real: talk about childhood **as if it were** completely carefree. **The way** + clause is natural in speech: the way we are raised." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "formula",
              rows: [
                ["main clause, so that + S + can …", "…, [[so that anyone can visit them]]", "Purpose with a different subject."],
                ["main clause, so + clause", "…, [[so quick learners are often bored]]", "Result."],
                ["main clause, which means that …", "…, [[which means that]] cinemas became larger", "Formal result / interpretation."],
                ["as if / as though + clause", "[[as if they were just part of the process]]", "Manner; past form for unreal."],
                ["the way + clause", "[[the way we are raised]]", "Manner as a noun phrase."],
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
                { code: "T2-24", where: "A", quote: "Many people believe that museums and art galleries should not charge for entry, so that anyone can visit them.", mark: ["so that anyone can visit them"] },
                { code: "T2-08", where: "A", quote: "Parents often say that their child needs a phone for safety, so that they can contact them on the way to and from school.", mark: ["so that they can contact them"] },
                { code: "T2-06", where: "B", quote: "In a large class, a teacher must aim lessons at the middle, so quick learners are often bored and slower ones fall behind.", mark: ["so quick learners are often bored and slower ones fall behind"], note: "Result: two consequences joined by and." },
                { code: "P1-19", where: "Q4B", quote: "People talk about childhood as if it were completely carefree, but I remember being quite anxious about exams and what my parents thought of me.", mark: ["as if it were completely carefree"], note: "were after as if: the speaker does not think it is true." },
                { code: "P2-19", where: "A", quote: "In everyday life we're scattered across different cities and busy with our own lives, but that day it felt as if we were all part of the same story.", mark: ["it felt as if we were all part of the same story"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Using it in the test",
          body: [
            {
              k: "bullets",
              items: [
                "Task 2 solutions: end a recommendation with a so that clause to show its aim: “Research funding should be transparent, so that people can see who has paid for a study.” (T2-97 · Model A)",
                "Task 2 causes and effects: chain a cause and its result with , so … or , which means that …, instead of starting a new sentence with So.",
                "Speaking Part 2: as if / as though makes description vivid: “it felt as if we were all part of the same story”. One such line in a long turn is enough.",
                "Do not confuse so that (purpose) with so (result). “I studied hard, so that I passed” is wrong; “I studied hard, so I passed” or “I studied hard so that I would pass”.",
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
                ["Fees should be lower so that more students to attend.", "Fees should be lower so that more students can attend.", "so that + a full clause."],
                ["It rained heavily. So the match was cancelled.", "It rained heavily, so the match was cancelled.", "In formal writing, so joins clauses with a comma."],
                ["He acts like he is the boss. (essay)", "He acts as if he were the boss.", "as if in formal English."],
                ["I saved money for buying a car.", "I saved money so that I could buy a car. / … to buy a car.", "Purpose: to + verb or so that."],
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
              title: "Purpose, result, manner",
              instr: "Join the sentences with so that, , so or as if.",
              items: [
                "Streets should be well lit. People can walk home safely.",
                "The bus was late. I missed my exam.",
                "He spoke very confidently. He seemed to know everything.",
                "Schools should teach cooking. Children can eat more healthily.",
              ],
              answers: [
                "Streets should be well lit, so that people can walk home safely.",
                "The bus was late, so I missed my exam.",
                "He spoke very confidently, as if he knew everything.",
                "Schools should teach cooking, so that children can eat more healthily.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
  ],
};
