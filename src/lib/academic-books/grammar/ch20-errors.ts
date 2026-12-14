/** Grammar book, Chapter 20: Sentence errors. */
import type { LangChapterBody } from "../types";

export const ERRORS: LangChapterBody = {
  kicker: "Part E · Style and accuracy",
  intro: [
    "The Band 9 grammar descriptor allows only rare minor errors, the kind a careful native writer also makes. Between Band 7 and Band 9 the difference is often not range but accuracy: the same sentence types, without the errors that break them. This chapter is a repair manual for those errors.",
    "G-50 covers broken sentences: fragments, run-ons and comma splices. G-51 covers missing and doubled subjects and word order. G-52 covers dangling modifiers and faulty parallelism. G-53 lists the ten errors that Vietnamese learners make most often, with the reason each one happens and the fix. Each unit shows the correct form from a Band 9 model next to the error.",
  ],
  covers: [
    "Fragments: Because …, Which …, For example … on their own.",
    "Run-on sentences and comma splices, and four ways to fix them.",
    "Missing subjects (Is important to …) and double subjects (My father he …).",
    "Word order in questions, noun clauses and adverbs.",
    "Dangling participles and misplaced modifiers.",
    "Faulty parallelism (see also G-45).",
    "The ten most common errors of Vietnamese learners, with the Vietnamese pattern that causes each one.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-01", "T2-02", "T2-03", "T2-04", "T2-05", "T2-10", "T2-11", "T2-13", "T2-17", "T2-23", "T2-52"] },
  ],
  units: [
    {
      code: "G-50",
      title: "Fragments, run-ons and comma splices",
      kicker: "Sentence boundaries · Writing",
      topic: "Sentence errors",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which of these are complete sentences? **(a)** Because many families cannot afford it. **(b)** These concerns are real, but they are manageable. **(c)** Prices have risen, people cannot buy homes. **(d)** For example, students in rural areas." },
            { k: "p", text: "Only (b), from T2-11 · Model A. (a) and (d) are **fragments** (no main clause). (c) is a **comma splice** (two sentences joined only by a comma)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A sentence needs at least one **main clause**: a subject and a finite verb that can stand alone. A **fragment** is a piece without one: a because-clause, a which-clause, an example phrase or an -ing phrase standing alone. Fix it by joining it to the sentence before or after, or by adding the missing subject and verb." },
            { k: "p", text: "A **run-on** joins two main clauses with nothing between them; a **comma splice** joins them with only a comma. Both are common when a writer thinks in long chains. Four fixes: (1) a full stop; (2) a semicolon if the ideas are closely linked; (3) a comma + and / but / so; (4) make one clause subordinate (because, although, which)." },
            { k: "p", text: "Watch for **however, therefore, as a result, for example**: these are adverbs, not conjunctions, so they cannot join two clauses with a comma. Use a full stop or a semicolon before them." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Error", "Fix", "Correct pattern"],
              rows: [
                ["Fragment: Because it is cheap.", "Join to a main clause.", "Many people use it because it is cheap."],
                ["Fragment: For example, students in rural areas.", "Add subject + verb.", "For example, students in rural areas have fewer options."],
                ["Comma splice: Prices rose, demand fell.", "Full stop / semicolon / conjunction.", "Prices rose, so demand fell."],
                ["Comma splice with an adverb: …, however it failed.", "Semicolon or full stop before however.", "…; however, it failed."],
                ["Run-on: Cars are useful they cause pollution.", "Add a conjunction.", "Cars are useful, but they cause pollution."],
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
                { code: "T2-11", where: "A", quote: "These concerns are real, but they are manageable.", note: "Two short main clauses joined correctly by , but." },
                { code: "T2-04", where: "A", quote: "This concern is reasonable, but it is an argument about quantity rather than principle.", mark: [", but"] },
                { code: "T2-10", where: "B", quote: "This struggle is not an obstacle to education; it is education.", mark: [";"], note: "A semicolon where a comma would make a splice." },
                { code: "T2-05", where: "A", quote: "Nevertheless, replacing exams entirely would create problems of its own.", mark: ["Nevertheless,"], note: "The adverb starts a new sentence; it does not join two clauses." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "The models use many short sentences next to long ones, and every boundary is marked: a full stop, a semicolon, or a conjunction with a comma. No sentence relies on a comma alone to join two ideas. This is the clearest single difference between Band 7 and Band 9 scripts: at Band 7 the comma splice is “frequent”, at Band 9 it does not appear." },
            { k: "p", text: "Check every comma in your essay: if the words on both sides could each be a sentence, you need something stronger than a comma." },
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
                ["Many people move to cities. Because there are more jobs.", "Many people move to cities because there are more jobs.", "Fragment."],
                ["Tourism brings money, however, it damages culture.", "Tourism brings money; however, it damages culture.", "Comma splice with however."],
                ["The government should act now it is urgent.", "The government should act now because it is urgent.", "Run-on."],
                ["Which is why I disagree.", "This is why I disagree. / …, which is why I disagree.", "A which-clause cannot stand alone."],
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
              title: "Fix the boundaries",
              instr: "Correct each fragment, run-on or comma splice.",
              items: [
                "Online learning is flexible, students can study at any time.",
                "Since most crimes are committed by young people.",
                "Prices rose sharply, as a result many families struggled.",
                "Some people prefer cities others prefer the countryside.",
                "For instance, the new metro line in Hanoi.",
              ],
              answers: [
                "Online learning is flexible, so students can study at any time.",
                "Since most crimes are committed by young people, prevention should focus on them.",
                "Prices rose sharply; as a result, many families struggled.",
                "Some people prefer cities, whereas others prefer the countryside.",
                "For instance, the new metro line in Hanoi has reduced traffic.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-51",
      title: "Missing subjects, double subjects and word order",
      kicker: "Subjects and word order · Writing and Speaking",
      topic: "Sentence errors",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "Every English clause needs a subject, even when it means nothing. Vietnamese can drop the subject (Có nhiều lý do. / Rất quan trọng …), so learners write “Is important to …” or “Have many reasons”. Use the **dummy subjects** it and there: **It** is important to …; **There** are many reasons …." },
            { k: "p", text: "Do not use two subjects for one verb: “My father **he** works in a bank”, “The people who live here **they** …”. In Vietnamese a topic can be repeated; in English the subject appears once." },
            { k: "p", text: "Word order: subject – verb – object, with the object directly after the verb (I like **very much** football → I like football very much). Frequency adverbs go before the main verb and after be (people **often** feel; they **are often** bored). Embedded questions use statement order (G-31). Adjectives go before the noun (a **big** problem), but a long phrase goes after it (a problem **bigger than any other**)." },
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
                { code: "T2-01", where: "A", quote: "Admittedly, it would be unrealistic to ignore typing.", mark: ["it would be unrealistic"], note: "Dummy it: the real subject (to ignore typing) comes at the end." },
                { code: "T2-13", where: "B", quote: "These risks are real, but they need to be compared with the alternatives.", mark: ["they need"], note: "Each clause has its own subject, once." },
                { code: "T2-52", where: "B", quote: "While schools can try to control how AI is used, it is hard to monitor what happens at home, so this risk is difficult to remove.", mark: ["how AI is used", "it is hard to monitor", "what happens at home"], note: "Statement order in two embedded questions, and a dummy it." },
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
                ["Is very important to learn English.", "It is very important to learn English.", "Add the dummy subject it."],
                ["Have many people who disagree.", "There are many people who disagree.", "Use there are for có."],
                ["My mother she is a teacher.", "My mother is a teacher.", "One subject only."],
                ["I like very much this city.", "I like this city very much.", "Object directly after the verb."],
                ["They go always to the market.", "They always go to the market.", "Frequency adverb before the main verb."],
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
              title: "Subjects and order",
              instr: "Correct each sentence.",
              items: [
                "Is difficult for old people to use smartphones.",
                "In my city has a lot of motorbikes.",
                "Students who study abroad they become more independent.",
                "I don't know where is the station.",
                "People use usually their phones on the bus.",
              ],
              answers: [
                "It is difficult for old people to use smartphones.",
                "In my city, there are a lot of motorbikes.",
                "Students who study abroad become more independent.",
                "I don't know where the station is.",
                "People usually use their phones on the bus.",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "G-52",
      title: "Dangling modifiers and faulty parallelism",
      kicker: "Modifiers and parallelism · Writing",
      topic: "Sentence errors",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **dangling modifier** is an opening phrase whose understood subject is not the subject of the main clause: “Having finished the course, a certificate was given to me” (the certificate did not finish the course). Fix it by making the right person the subject: Having finished the course, **I** received a certificate. Check every opening -ing, -ed, to-infinitive and as + noun phrase (As a student, …)." },
            { k: "p", text: "A **misplaced modifier** sits next to the wrong word: “Parents only let children use phones at weekends” can mean parents and no one else. Put only, just, even and almost directly before the word they limit: Parents let children use phones **only at weekends**." },
            { k: "p", text: "**Faulty parallelism** breaks the pattern in a list or pair (G-45): to save money and protecting the environment → to save money and (to) protect the environment." },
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
                { code: "T2-23", where: "A", quote: "Nevertheless, these risks are outweighed by the fact that tourism often gives traditions a reason to survive.", mark: ["these risks are outweighed"], note: "A passive keeps the subject (these risks) linked to the last paragraph." },
                { code: "T2-03", where: "A", quote: "Above all, it can turn reading into a lifelong habit rather than a school task.", mark: ["a lifelong habit rather than a school task"], note: "Parallel: a + noun phrase rather than a + noun phrase." },
                { code: "T2-17", where: "A", quote: "Nevertheless, a single retirement age for everyone would be unjust.", note: "A clear subject and a clear judgement, with no opening modifier to misattach." },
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
                ["Walking in the old quarter, the buildings are beautiful.", "Walking in the old quarter, you see beautiful buildings.", "Dangling -ing."],
                ["As a teacher, my opinion is that homework helps.", "As a teacher, I believe that homework helps.", "As + role needs the person as subject."],
                ["To reduce traffic, more buses are needed by the city.", "To reduce traffic, the city needs more buses.", "The subject must be the one with the purpose."],
                ["He almost spent all his salary.", "He spent almost all his salary.", "almost before the word it limits."],
                ["The plan aims to cut costs and improving safety.", "The plan aims to cut costs and improve safety.", "Parallel verbs."],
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
              id: "20.3",
              title: "Fix the modifier",
              instr: "Rewrite so that each opening phrase describes the subject.",
              items: [
                "Born in a small village, city life was a shock to her.",
                "After reading the report, the problem seemed serious.",
                "As a young person, social media is important to me.",
              ],
              answers: [
                "Born in a small village, she found city life a shock.",
                "After reading the report, I thought the problem seemed serious.",
                "As a young person, I find social media important.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-53",
      title: "The ten most common errors of Vietnamese learners",
      kicker: "Error clinic · Writing and Speaking",
      topic: "Sentence errors",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "Vietnamese has no verb endings, no articles, no plural -s and a flexible subject, so the same few errors appear again and again in Vietnamese learners' scripts, even at Band 7. Each error below has its reason and the unit that covers it. Use this list as a final check before you finish an essay: read once for each error, not once for everything." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "The ten errors",
          body: [
            {
              k: "table",
              head: ["Error", "Why it happens", "Fix and unit"],
              rows: [
                ["1 Missing articles: Government should invest in public transport.", "No articles in Vietnamese.", "The government … (G-02)"],
                ["2 Missing plural -s: many student, two reason", "Plural is shown by many/các, not the noun.", "many students, two reasons (G-01)"],
                ["3 Wrong verb agreement: The number of cars are rising.", "Verbs do not change in Vietnamese.", "The number … is rising (G-11)"],
                ["4 Tense: In 2010, sales increase to 5 million.", "Time words show the time, not the verb.", "increased (G-07)"],
                ["5 No subject: Is important to protect …", "Vietnamese can drop the subject.", "It is important … (G-51)"],
                ["6 There is / it has: It has many problems in cities.", "có = have.", "There are many problems … (G-44)"],
                ["7 Double conjunction: Although …, but …", "tuy … nhưng / vì … nên.", "Although …, … (G-34)"],
                ["8 Comma splice: Prices rose, people complained.", "Vietnamese joins clauses with commas.", "Prices rose, so … / Prices rose. People … (G-50)"],
                ["9 Wrong word form: The develop of economy", "Words do not change form in Vietnamese.", "The development of the economy (G-18)"],
                ["10 Verb pattern: make them to feel, discuss about", "Direct translation of làm cho … cảm thấy, thảo luận về.", "make them feel, discuss (G-30)"],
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
                { code: "T2-02", where: "A", quote: "On the other hand, a gap year without a plan can easily become a wasted year.", mark: ["a gap year", "a plan", "a wasted year"], note: "Error 1: three singular countable nouns, three articles." },
                { code: "T2-05", where: "A", quote: "Nevertheless, replacing exams entirely would create problems of its own.", mark: ["exams", "problems", "its own"], note: "Error 2: plural nouns with no article for a general meaning; its without an apostrophe." },
                { code: "T2-23", where: "A", quote: "Nevertheless, these risks are outweighed by the fact that tourism often gives traditions a reason to survive.", mark: ["these risks are", "tourism often gives"], note: "Error 3: plural subject + are, singular subject + gives." },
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
                "Leave three minutes at the end of Task 2 and two at the end of Task 1 for a targeted check.",
                "Read once for nouns only: is each one singular with an article, plural with -s, or uncountable?",
                "Read once for verbs only: does each verb agree with its subject, and is the tense right for the time phrase?",
                "Read once for commas only: is there a full sentence on both sides of any comma? Then you need and/but/so, a semicolon or a full stop.",
                "In Speaking, the examiner also hears errors 1 to 4. Slow down slightly on the verb ending (-s, -ed) rather than speeding up.",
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
              id: "20.4",
              title: "Error clinic",
              instr: "Each sentence has two errors. Correct them.",
              items: [
                "Although government spend a lot of money, but the problem remain.",
                "In 2015, number of tourist increase sharply.",
                "Have many reason why young people move to city.",
                "The develop of technology make people to feel lonely.",
                "Many student work part-time, this affect their study.",
              ],
              answers: [
                "Although the government spends a lot of money, the problem remains.",
                "In 2015, the number of tourists increased sharply.",
                "There are many reasons why young people move to the city.",
                "The development of technology makes people feel lonely.",
                "Many students work part-time, which affects their studies.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
  ],
};
