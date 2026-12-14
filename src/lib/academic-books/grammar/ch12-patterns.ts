/** Grammar book, Chapter 12: Sentence patterns and functions. */
import type { LangChapterBody } from "../types";

export const PATTERNS: LangChapterBody = {
  kicker: "Part D · Sentences",
  intro: [
    "Every English clause is built on one of five basic patterns. The verb decides the pattern: fall needs nothing after it, give needs two objects, make can take an object and a description of that object. Knowing the pattern of a verb stops the commonest Band 6 errors (missing objects, extra prepositions, wrong word order) and opens the patterns that Band 9 writers use for compact arguments, such as make + object + adjective.",
    "G-30 covers the five patterns. G-31 covers sentence functions: statements, questions, commands, and the indirect question (how interest on a loan works), which is the form questions take inside academic writing and polite speech.",
  ],
  covers: [
    "SV, SVO, SVC, SVOO and SVOC, and the verbs that go with each.",
    "Linking verbs (be, become, seem, remain) and the complement.",
    "Give / offer / cost + two objects; make / leave / find + object + adjective.",
    "Direct and indirect questions; word order in embedded questions.",
    "Why essays avoid direct questions and commands, and where Speaking uses them.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-47"] },
    { label: "Writing Task 2", codes: ["T2-05", "T2-19", "T2-21", "T2-24", "T2-26", "T2-30", "T2-34", "T2-42", "T2-44", "T2-45", "T2-52", "T2-70", "T2-78"] },
    { label: "Speaking", codes: ["P1-12", "P1-15", "P1-44", "P2-02", "P2-27"] },
  ],
  units: [
    {
      code: "G-30",
      title: "The five basic clause patterns (SV, SVO, SVC, SVOO, SVOC)",
      kicker: "Clause patterns · Writing and Speaking",
      topic: "Clause patterns",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "What is wrong with each sentence? **“The number of tourists increased 20%.”** · **“Free entry makes accessible culture to everyone.”** · **“The government should give for every child a laptop.”**" },
            { k: "p", text: "Answers: increased **by** 20% (increase is SV, so the amount needs by); free entry makes **culture accessible** to everyone (SVOC: object before its description, as in T2-24 · Model A); give **every child** a laptop (SVOO: no preposition before the first object)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**S** = subject, **V** = verb, **O** = object, **C** = complement (a word that describes the subject or the object). Adverbials (time, place, reason) can be added to any pattern and do not change it." },
            { k: "p", text: "**SV**: the verb needs nothing after it (rise, fall, grow, remain stable, arrive). **SVO**: the verb needs an object (create, reduce, affect, discuss). **SVC**: a linking verb (be, become, seem, remain, appear, look) + an adjective or noun that describes the subject. **SVOO**: give, offer, send, show, teach, cost, save + a person + a thing. **SVOC**: make, keep, leave, find, consider, call + an object + an adjective or noun describing it." },
            { k: "p", text: "Vietnamese learners often add a preposition where English has none (discuss **about**, give **for** someone) or put the object after its description (makes **accessible culture**). Learn each new verb with its pattern." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Pattern", "Verbs", "Example from the models"],
              rows: [
                ["SV", "rise, fall, grow, decline, remain, occur", "The three remaining reasons all fell."],
                ["SVO", "create, reduce, affect, discuss, require", "Depopulation also creates a vicious circle."],
                ["SVC", "be, become, seem, remain, appear", "The greatest threat to wildlife is the loss of the places where animals live."],
                ["SVOO", "give, offer, send, show, cost, save", "A requirement gives everyone the same opportunity."],
                ["SVOC", "make, keep, leave, find, consider", "… it makes culture accessible to everyone."],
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
                { code: "T2-19", where: "A", type: "SVOO", segs: [["ind", "A requirement gives everyone the same opportunity."]], note: "**gives** + indirect object (**everyone**) + direct object (**the same opportunity**). No to or for." },
                { code: "T2-21", where: "B", type: "SVOC", segs: [["phrase", "Banning all adverts aimed at them"], ["ind", " would therefore leave them less prepared for that world."]], note: "The subject is an -ing phrase. **leave** + object (**them**) + complement (**less prepared**)." },
                { code: "T2-34", where: "A", type: "SVOC", segs: [["plain", "In my view, "], ["ind", "technology makes people more sociable"], ["plain", " "], ["dep", "when it supports real relationships"], ["punct", ", "], ["conj", "but"], ["plain", " "], ["ind", "more isolated"], ["plain", " "], ["dep", "when it replaces them"], ["plain", "."]], note: "One SVOC pattern with two complements (**more sociable** … **more isolated**), each with its own condition. The second half leaves out the repeated words (makes people)." },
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
                { code: "T2-24", where: "A", quote: "The main argument for free entry is that it makes culture accessible to everyone, regardless of income.", mark: ["makes culture accessible to everyone"] },
                { code: "T2-26", where: "B", quote: "A sudden ban would therefore make daily life much harder for exactly those groups who already find the city difficult to navigate.", mark: ["make daily life much harder", "find the city difficult to navigate"], note: "Two SVOC patterns in one sentence." },
                { code: "T2-42", where: "A", quote: "Ownership also gives people the freedom to decorate, renovate and put down roots in a community.", mark: ["gives people the freedom"] },
                { code: "P1-44", where: "Q4B", quote: "I think it gives people a sense of identity.", mark: ["gives people a sense of identity"], note: "Speaking: the same pattern sounds natural and precise." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "SVOC is the pattern behind many Band 9 arguments, because it states an effect and its result in one clause: technology **makes people more sociable**; a ban would **leave them less prepared**; free entry **makes culture accessible**. A weaker answer needs two clauses: “Technology helps people. Then they are more sociable.”" },
            { k: "p", text: "Band 9 grammar is also about getting the basics right every time. Most errors at Band 6 and 7 are pattern errors: discuss about, emphasise on, increase 20%, make them to feel. Examiners notice them because they break a pattern the reader expects." },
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
                ["We will discuss about this problem.", "We will discuss this problem.", "discuss is SVO: no about."],
                ["Video games make children to be violent.", "Video games make children violent.", "make + object + adjective (or base verb), never to."],
                ["The price increased 20%.", "The price increased by 20%.", "SV verb: the amount needs by."],
                ["It costs for students a lot of money.", "It costs students a lot of money.", "SVOO: no for."],
                ["She became to be a teacher.", "She became a teacher.", "Linking verb + noun or adjective."],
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
              id: "12.1",
              title: "Name the pattern",
              instr: "Write SV, SVO, SVC, SVOO or SVOC.",
              items: [
                "Unemployment remained high.",
                "The internet has changed the way we work.",
                "Most parents consider homework essential.",
                "Crime fell sharply after 2015.",
                "The scheme offers young farmers cheap loans.",
              ],
              answers: ["SVC", "SVO", "SVOC", "SV", "SVOO"],
            },
            {
              k: "exercise",
              id: "12.2",
              title: "Correct the pattern",
              instr: "Each sentence has one pattern error. Correct it.",
              items: [
                "Long working hours make employees to feel tired.",
                "The report emphasises on the need for change.",
                "The company gave to each worker a bonus.",
                "Many people find difficult the new system.",
              ],
              answers: [
                "Long working hours make employees feel tired.",
                "The report emphasises the need for change.",
                "The company gave each worker a bonus.",
                "Many people find the new system difficult.",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "G-31",
      title: "Questions, indirect questions and commands",
      kicker: "Sentence functions · Writing Task 2 and Speaking",
      topic: "Questions",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Correct the word order: **“Many adults do not understand how does interest on a loan work.”** · **“A useful test is to ask does a story help citizens.”**" },
            { k: "p", text: "Model versions: they may not understand **how interest on a loan works** (T2-30 · Model A); a useful test is to ask **whether a story helps citizens** make better decisions (T2-44 · Model A). Inside a sentence, a question uses statement word order." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **direct question** inverts the subject and the auxiliary: How **does interest** work? An **indirect (embedded) question** sits inside another sentence, after verbs like know, understand, ask, explain, decide, wonder, and adjectives like difficult to know. It uses **statement order** and **no do**: how interest **works**, why young people **offend**, what their students **can** actually do. Yes/no questions become **whether** or **if**." },
            { k: "p", text: "In **Task 2**, avoid direct questions to the reader (“Is this fair? I don't think so.”) and commands (“Imagine a city without cars.”). They sound like speech and replace the argument with a pause. Turn the question into an embedded question: It is worth asking whether …, The key question is why …." },
            { k: "p", text: "In **Speaking**, a direct question back to the examiner is fine when you need it (“Do you mean in my city or in Vietnam in general?”), and embedded questions are a natural way to think aloud: I'm not sure **if it's the colour itself** or …; I wonder **what he photographed** with it." },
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
                ["Direct wh-question", "Why [[do young people offend]]?", "Auxiliary before the subject."],
                ["verb + wh-word + S + V", "consider [[why many young people offend]]", "Statement order, no do."],
                ["it is + adj + to know + wh-clause", "difficult to know [[how much of the work is the student's own]]", "A common academic frame."],
                ["ask / wonder + whether / if + S + V", "ask [[whether a story helps citizens]]", "Yes/no question embedded."],
                ["wh-word + to + verb", "decide [[what to do]], [[whom to vote for]]", "Short form when the subject is clear."],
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
                { code: "T2-05", where: "A", quote: "Coursework and projects are completed over long periods outside the classroom, so it is difficult to know how much of the work is the student's own.", mark: ["how much of the work is the student's own"] },
                { code: "T2-44", where: "A", quote: "A useful test is to ask whether a story helps citizens make better decisions, for instance about whom to vote for or which company to trust.", mark: ["whether a story helps citizens make better decisions", "whom to vote for", "which company to trust"], note: "A yes/no question and two wh- + to-infinitive forms." },
                { code: "T2-78", where: "A", quote: "When young people both understand why their vote matters and can cast it without difficulty, they are far more likely to take part.", mark: ["why their vote matters"] },
                { code: "T2-52", where: "B", quote: "Many will end up with tidy homework but weak foundations, and teachers will find it increasingly difficult to know what their students can actually do.", mark: ["what their students can actually do"] },
                { code: "P1-15", where: "Q2B", quote: "I'm not sure if it's the colour itself or just the fact that I'm making an effort, though.", mark: ["I'm not sure if it's the colour itself"] },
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
                "Task 2: replace “But is this really true?” with “It is far from clear whether this is true.” The doubt stays; the style becomes academic.",
                "Task 2: a paragraph can open with an embedded question as a frame: “It is important to understand why elite athletes earn such enormous sums.” (T2-25 · Model A)",
                "Speaking Part 3: embedded questions buy thinking time naturally: “That's a hard one. I'm not sure whether …”, “It depends on what you mean by …”.",
                "Speaking: if you do not understand, ask a direct question: “Sorry, could you repeat that?” is not penalised.",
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
                ["I don't know why is he late.", "I don't know why he is late.", "Statement order inside a sentence."],
                ["It is hard to know how much does it cost.", "It is hard to know how much it costs.", "No do in an embedded question."],
                ["They asked that whether the plan worked.", "They asked whether the plan worked.", "No that before whether."],
                ["Why do people move to cities? There are two reasons. (essay)", "There are two main reasons why people move to cities.", "Turn the question into a statement."],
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
              id: "12.3",
              title: "Embed the question",
              instr: "Complete the second sentence so that it includes the question.",
              items: [
                "Why do some students cheat? → It is worth asking __",
                "Does homework improve results? → Research has not shown __",
                "How much does a degree cost? → Many families do not know __",
                "Where will the new hospital be built? → The council has not decided __",
              ],
              answers: [
                "why some students cheat.",
                "whether homework improves results.",
                "how much a degree costs.",
                "where the new hospital will be built.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
