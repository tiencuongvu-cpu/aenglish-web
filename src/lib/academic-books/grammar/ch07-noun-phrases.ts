/** Grammar book, Chapter 7: Noun phrases. */
import type { LangChapterBody } from "../types";

export const NOUN_PHRASES: LangChapterBody = {
  kicker: "Part C · Phrases",
  intro: [
    "Academic English packs most of its information into noun phrases. A Band 6 sentence says “cities grow, so problems appear”; a Band 9 sentence says “one reason for this trend is the growth of cities”. The verb does little work, and the noun phrase carries the meaning.",
    "G-17 shows how to build a noun phrase around a head noun with words before it (pre-modifiers) and words after it (post-modifiers). G-18 shows nominalisation: turning a verb or adjective into a noun so that an idea can become the subject of a sentence.",
  ],
  covers: [
    "The head noun and its determiner, adjectives and noun modifiers.",
    "Post-modifiers: prepositional phrases, -ing and -ed phrases, relative clauses and to-infinitives.",
    "How to read a long noun phrase: find the head first.",
    "Nominalisation: grow → the growth of, reduce → a reduction in, able → the ability to.",
    "The prepositions that go with common nominalised nouns.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-01", "T1-07", "T1-15", "T1-31", "T1-53", "T1-73"] },
    { label: "Writing Task 2", codes: ["T2-07", "T2-13", "T2-28", "T2-35", "T2-39", "T2-45", "T2-55", "T2-56", "T2-62", "T2-70", "T2-89", "T2-92", "T2-94"] },
    { label: "Speaking Part 3", codes: ["P2-07", "P2-37", "P2-42"] },
  ],
  units: [
    {
      code: "G-17",
      title: "Building noun phrases: pre- and post-modifiers",
      kicker: "Noun phrases · Writing and Speaking",
      topic: "Noun phrases",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Find the **head noun** (the one word the whole phrase is about) in each phrase: **“the proportion of people in six age groups who did voluntary work”** · **“the few traditions that are celebrated internationally”** · **“the greatest threat to wildlife”**." },
            { k: "p", text: "Answers: **proportion**, **traditions**, **threat**. Everything else in the phrase describes that one noun. The verb that follows must agree with the head: the proportion … **was**, the traditions … **hide**." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A noun phrase has a **head noun** in the middle. Before it come **pre-modifiers**: a determiner (the, a, this, many), numbers, adverbs + adjectives, and nouns used as adjectives (school task, care workers). After it come **post-modifiers**: a prepositional phrase (of cities, in six age groups), an -ing or -ed phrase (people using the platform, people aged 45 or over), a relative clause (who did voluntary work), or a to-infinitive (the ability to concentrate)." },
            { k: "p", text: "English puts short modifiers before the noun and long ones after it. Vietnamese puts almost every modifier after the noun, so Vietnamese learners often write “the people living in cities number” instead of **the number of people living in cities**. Build the phrase as: **determiner + (adjective) + HEAD + of / in / who … **." },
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
                ["det + adj + HEAD", "a [[severe shortage]]", "Short pre-modifiers before the noun."],
                ["noun + HEAD", "[[care workers]], [[school task]]", "The first noun works like an adjective and stays singular."],
                ["HEAD + of / in / to + noun", "the [[growth of cities]], the [[threat to wildlife]]", "The commonest post-modifier."],
                ["HEAD + -ing / -ed phrase", "people [[using]] an online platform, people [[aged]] 45 or over", "A reduced relative clause (who use, who are aged)."],
                ["HEAD + relative clause", "the traditions [[that are celebrated internationally]]", "For longer, verb-like information."],
                ["HEAD + to-infinitive", "the [[ability to concentrate]]", "After nouns such as ability, decision, attempt, need, right."],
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
                {
                  code: "T1-31",
                  where: "A",
                  type: "Noun phrase as object",
                  segs: [["ind", "The bar chart shows "], ["phrase", "the proportion of people in six age groups who did voluntary work"], ["plain", " in one country in 2010 and in 2025."]],
                  note: "Head **proportion** + of people + in six age groups + who did voluntary work: three post-modifiers in a row, each one narrowing the meaning.",
                },
                {
                  code: "T1-73",
                  where: "B",
                  type: "Noun phrase as subject",
                  segs: [["plain", "Meanwhile, "], ["phrase", "the proportion of people aged 45 or over"], ["ind", " rose from 17% to 43%."]],
                  note: "**aged 45 or over** is an -ed phrase after the noun. The verb **rose** agrees with the head, not with people.",
                },
                {
                  code: "T2-45",
                  where: "B",
                  type: "Noun phrase as subject",
                  segs: [["phrase", "The few traditions that are celebrated internationally"], ["ind", " therefore hide a wider loss of diversity."]],
                  note: "A relative clause inside the subject. The object **a wider loss of diversity** is a second noun phrase, built on a nominalisation.",
                },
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
                { code: "T2-70", where: "A", quote: "The greatest threat to wildlife is the loss of the places where animals live.", mark: ["The greatest threat to wildlife", "the loss of the places where animals live"], note: "Two noun phrases joined by is. The second one contains a relative clause inside a prepositional phrase." },
                { code: "T2-53", where: "B", quote: "In countries facing a severe shortage of care workers, they could reduce pressure on overworked staff and lower the cost of care.", mark: ["countries facing a severe shortage of care workers", "overworked staff", "the cost of care"], note: "An -ing phrase (facing …), a noun modifier (care workers) and an -ed adjective (overworked)." },
                { code: "T1-53", where: "A", quote: "The table compares the number of people using an online learning platform in five world regions and the average weekly time each user spent on it in 2020 and 2025.", mark: ["the number of people using an online learning platform in five world regions", "the average weekly time each user spent on it"], note: "Two long objects of compares. In the second, the relative pronoun is left out: the time (that) each user spent." },
                { code: "P2-42", where: "P3Q3B", quote: "Turning empty land or rooftops into small gardens would give everyone access to green space within walking distance.", mark: ["access to green space within walking distance"], note: "In Speaking too, a noun phrase lets you say a lot in a natural way." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In T2-70 · Model A the writer could have said “Animals are in danger mainly because people destroy where they live.” Instead, the whole idea becomes two noun phrases: **The greatest threat to wildlife** / **the loss of the places where animals live**. This lets the sentence state a judgement (greatest) and a cause in eight words of structure, and it leaves the next sentence free to explain the cause." },
            { k: "p", text: "Examiners reward this as **a wide range of structures used with full flexibility**: the writer controls long phrases without losing agreement or clarity. At Band 7 the phrases are shorter and the information is spread across more clauses; at Band 9 one noun phrase carries what a weaker writer needs a whole clause for." },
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
                ["The people living in cities number increased.", "The number of people living in cities increased.", "Head noun first, then of + the group."],
                ["The proportion of students who studied abroad were 12%.", "The proportion of students who studied abroad was 12%.", "The verb agrees with the head (proportion)."],
                ["cares workers, a two-years course", "care workers, a two-year course", "A noun or number used as a modifier stays singular."],
                ["the threat of wildlife", "the threat to wildlife", "threat to, access to, reduction in, ability to."],
                ["people who aged over 45", "people aged over 45 / people who are aged over 45", "Either reduce the clause or keep its verb."],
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
              id: "7.1",
              title: "Find the head",
              instr: "Underline the head noun, then choose the verb that agrees with it.",
              items: [
                "The number of cars on the roads (has / have) doubled.",
                "The skills that a good nurse needs (is / are) hard to teach.",
                "The cost of houses in big cities (keeps / keep) rising.",
                "A list of the best schools in the region (was / were) published.",
                "The students in the back row of the hall (was / were) talking.",
              ],
              answers: ["number → has", "skills → are", "cost → keeps", "list → was", "students → were"],
            },
            {
              k: "exercise",
              id: "7.2",
              title: "Build the phrase",
              instr: "Put the words in order to make one noun phrase.",
              items: [
                "of / the / using / people / number / public transport",
                "workers / shortage / a / of / severe / care",
                "the / living / of / cost / rising / in cities",
                "aged / the / 65 / of / over / proportion / people",
                "to / access / clean / water / safe",
              ],
              answers: [
                "the number of people using public transport",
                "a severe shortage of care workers",
                "the rising cost of living in cities",
                "the proportion of people aged over 65",
                "access to safe, clean water",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "G-18",
      title: "Nominalisation: from verbs to nouns",
      kicker: "Nominalisation · Writing Task 1 and Task 2",
      topic: "Nominalisation",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Rewrite with a noun instead of the underlined verb: **“Cities have grown, and this is one reason.”** · **“Misinformation spreads on social media, and this is the main concern.”**" },
            { k: "p", text: "Model versions: “One reason for this trend is **the growth of cities**.” (T2-94 · Model B) · “The main concern about social media news is **the spread of misinformation**.” (T2-62 · Model B). The event becomes a thing that can be discussed, judged and linked to other ideas." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Nominalisation** turns a verb or an adjective into a noun: grow → **growth**, reduce → **reduction**, rely → **reliance**, able → **ability**, lose → **loss**. The person or thing that did the action moves into an of-phrase (cities grow → the growth **of cities**), and the thing affected often follows **in** or **on** (emissions are reduced → a reduction **in emissions**)." },
            { k: "p", text: "Why it helps: (1) a whole event can be the **subject** or **object** of a sentence; (2) you can add an adjective to grade it (**a modest** reduction, **a sharp** drop); (3) it lets you refer back to what you said (**This growth** …), which builds cohesion; (4) it sounds objective because no person is named." },
            { k: "p", text: "Balance matters. A sentence made only of nouns is hard to read. Use nominalisation for the key ideas and keep strong verbs elsewhere: “the ability of health-tracking devices to motivate healthier habits … **makes** their advantages greater.”" },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Verb / adjective", "Noun + preposition", "Example"],
              rows: [
                ["grow, rise, increase", "growth of / in, a rise in, an increase in / of", "an increase of roughly a quarter"],
                ["fall, drop, decline", "a fall in, a drop in, a decline in", "a sharp drop in passengers"],
                ["reduce, cut", "a reduction in, a cut in", "a modest reduction in risk"],
                ["lose", "the loss of", "the loss of informal learning"],
                ["spread, use", "the spread of, the use of", "the use of screens late at night"],
                ["depend, rely", "dependence on, reliance on", "its dependence on coal and gas"],
                ["able, can", "the ability to + verb", "the ability to move into new work"],
                ["access (be able to use)", "access to", "equal access to education"],
                ["lack, short", "a lack of, a shortage of", "a lack of balance"],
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
                { code: "T2-89", where: "A", quote: "One major reason for reduced sleep is the use of screens late at night.", mark: ["reduced sleep", "the use of screens late at night"], note: "Both the problem and the cause are noun phrases." },
                { code: "T2-28", where: "B", quote: "Since road accidents are one of the leading causes of death among young people in many countries, even a modest reduction in risk would save a significant number of lives.", mark: ["a modest reduction in risk"], note: "The adjective modest grades the event; reduction in is the fixed preposition." },
                { code: "T2-13", where: "A", quote: "As the world tries to reduce its dependence on coal and gas, some people claim that nuclear power is the only realistic way to produce enough clean energy.", mark: ["its dependence on coal and gas"] },
                { code: "T1-15", where: "B", quote: "It is clear that the three airports experienced a sharp drop in passengers in 2021, followed by a rapid recovery, and that each had more passengers in 2025 than at the start of the period.", mark: ["a sharp drop in passengers", "a rapid recovery"], note: "In Task 1, experience + a noun phrase is an alternative to “passenger numbers fell sharply”." },
                { code: "T2-92", where: "A", quote: "In an economy where industries rise and fall quickly, the ability to move into new work is a form of security in itself; someone who has changed careers before is better prepared to do so again.", mark: ["the ability to move into new work", "a form of security"] },
                { code: "P2-07", where: "P3Q3A", quote: "When hotels and cafés aim at tourists, the cost of rent and even food goes up, which can push local families out of the areas where they've lived for generations.", mark: ["the cost of rent and even food"], note: "Speaking: nominalisation with a simple verb (goes up) sounds natural, not stiff." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Look at T2-56 · Model A: “the ability of health-tracking devices to motivate healthier habits and detect problems early makes their advantages greater.” The writer turns the whole case for the devices into one subject (**the ability of … to motivate … and detect …**) and then gives a single verdict verb (**makes**). That is how a conclusion can weigh an argument in one sentence." },
            { k: "p", text: "The descriptors for Band 9 ask for structures that are both wide-ranging and natural. Nominalisation shows range, but the model also keeps it natural: one long subject, one clear verb, no stacked nouns. A Band 7 answer often uses nominalisation correctly but in every sentence, which makes the text heavy." },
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
                ["a reduction of pollution in cities", "a reduction in pollution in cities", "reduction in, increase in, fall in, rise in (the thing that changes)."],
                ["The grow of cities", "The growth of cities", "Use the noun form, not the verb."],
                ["the dependence of coal", "dependence on coal", "depend on → dependence on."],
                ["an increase of 20% of sales", "a 20% increase in sales / an increase of 20% in sales", "of + the amount, in + the thing."],
                ["The improvement of the reduction of the use of cars", "Using cars less", "Too many nouns in a row: use a verb."],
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
              id: "7.3",
              title: "Nominalise",
              instr: "Rewrite each sentence so that it begins with the words given.",
              items: [
                "Tourism grew quickly, which damaged the old town. → The rapid __",
                "People rely heavily on cars, and this causes congestion. → Heavy __",
                "Many young people cannot find affordable housing. → The lack __",
                "Crime fell by 15% after the lights were installed. → There was __",
                "Students can study at their own pace, which is the main benefit. → The main benefit is __",
              ],
              answers: [
                "The rapid growth of tourism damaged the old town.",
                "Heavy reliance on cars causes congestion.",
                "The lack of affordable housing affects many young people.",
                "There was a 15% fall in crime after the lights were installed.",
                "The main benefit is the ability to study at your own pace.",
              ],
              lines: true,
            },
            {
              k: "exercise",
              id: "7.4",
              title: "Prepositions",
              instr: "Complete with in, of, on or to.",
              items: [
                "a sharp rise __ unemployment",
                "the loss __ farmland",
                "reliance __ imported food",
                "access __ clean water",
                "a decline __ the birth rate",
                "the spread __ fake news",
              ],
              answers: ["in", "of", "on", "to", "in", "of"],
            },
          ],
        },
      ],
    },
  ],
};
