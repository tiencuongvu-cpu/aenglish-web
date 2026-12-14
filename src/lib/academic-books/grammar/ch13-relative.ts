/** Grammar book, Chapter 13: Relative clauses. */
import type { LangChapterBody } from "../types";

export const RELATIVE: LangChapterBody = {
  kicker: "Part D · Sentences",
  intro: [
    "A relative clause describes a noun inside the same sentence: the age at which workers retire, the poorest workers, who often live far from city centres. It is the most common way to make a sentence complex, and it is where Band 9 writers show the clearest control: commas used correctly, prepositions placed before which and whom, whose and quantity expressions (all of which, both of which), and short reduced forms.",
    "G-32 covers the difference between defining and non-defining relative clauses, which is a matter of meaning and punctuation, not style. G-33 covers the advanced forms that mark Band 8 and 9 writing.",
  ],
  covers: [
    "Who, which, that, where, when, whose, and when the relative pronoun can be left out.",
    "Defining clauses (no commas) and non-defining clauses (commas).",
    "Sentential which: …, which means that …",
    "Preposition + which / whom: the age at which, the process by which.",
    "Quantity + of which / of whom: all of which, both of which, most of whom.",
    "Reduced relative clauses: people aged 65 and over, young people released from prison.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-03", "T1-06", "T1-21", "T1-22", "T1-28", "T1-29", "T1-33", "T1-75", "T1-76", "T1-79"] },
    { label: "Writing Task 2", codes: ["T2-01", "T2-06", "T2-07", "T2-15", "T2-16", "T2-17", "T2-29", "T2-48", "T2-86"] },
    { label: "Speaking", codes: ["P1-47", "P2-17"] },
  ],
  units: [
    {
      code: "G-32",
      title: "Defining and non-defining relative clauses",
      kicker: "Relative clauses · Writing and Speaking",
      topic: "Relative clauses",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "What is the difference in meaning? **(a) Fares fall most heavily on the poorest workers who live far from city centres.** **(b) Fares fall most heavily on the poorest workers, who often live far from city centres.**" },
            { k: "p", text: "In (a), without a comma, the clause chooses a group: only those poor workers who live far away. In (b), with a comma, the clause adds a fact about all the poorest workers: they often live far away. T2-48 · Model B uses (b), because the writer is explaining why fares hurt this whole group." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **defining** clause tells you which person or thing: the subjects in which each group did best. It has **no commas**, and you can use **that** instead of who or which. If the relative pronoun is the object of the clause, you can leave it out: the time (that) each user spent." },
            { k: "p", text: "A **non-defining** clause adds extra information about something already identified: gas, whose production had declined. It is **always between commas** (or a comma and a full stop), it **cannot use that**, and the pronoun can never be left out." },
            { k: "p", text: "**Sentential which** refers back to the whole previous clause, not one noun: the number had passed 100, **which indicates** that some people had more than one subscription. It always follows a comma. In Task 1 it is the neatest way to add an interpretation to a figure." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Pronoun", "Use", "Defining / non-defining"],
              rows: [
                ["who", "people (subject or object)", "Both"],
                ["which", "things, animals, a whole clause", "Both; sentential which only non-defining"],
                ["that", "people or things", "Defining only"],
                ["whose", "possession (people or things)", "Both"],
                ["where / when", "place / time (= in which / at which)", "Both"],
                ["(no pronoun)", "when the pronoun is the object", "Defining only"],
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
                { code: "T2-29", where: "A", type: "Non-defining", segs: [["ind", "Furthermore, fees discourage capable students from poorer families"], ["punct", ", "], ["dep", "who are often unwilling to take on large debts for an uncertain reward"], ["plain", "."]], note: "The comma shows that the clause describes all such students; it does not pick out a smaller group." },
                { code: "T1-03", where: "A", type: "Sentential which", segs: [["ind", "By 2010, the number had passed 100, reaching 112"], ["punct", ", "], ["dep", "which indicates that some people had more than one mobile subscription"], ["plain", "."]], note: "**which** refers to the whole fact (more than 100 subscriptions per 100 people), and gives the meaning of the figure." },
                { code: "T1-21", where: "A", type: "whose", segs: [["ind", "The sharpest declines were among young people, especially teenagers aged 15 to 19"], ["punct", ", "], ["dep", "whose reading time more than halved"], ["plain", "."]], note: "**whose** + noun: the teenagers' reading time." },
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
                { code: "T2-48", where: "B", quote: "Furthermore, fares fall most heavily on the poorest workers, who often live far from city centres and cannot afford to drive.", mark: [", who often live far from city centres"] },
                { code: "T2-86", where: "B", quote: "Their success can also inspire their children, who see that learning does not end with school and that effort is valued at any age.", mark: [", who see that learning does not end with school"] },
                { code: "T1-76", where: "A", quote: "Overall, although the number of cinemas fell, the total number of screens rose substantially, which means that cinemas became considerably larger.", mark: ["which means that cinemas became considerably larger"], note: "Task 1 overview: sentential which turns two figures into one conclusion." },
                { code: "T2-01", where: "B", quote: "Handwriting, by contrast, requires nothing more than a pen and a piece of paper, which makes it the most reliable form of writing we have.", mark: ["which makes it the most reliable form of writing we have"], note: "Two relative clauses: sentential which, then a reduced defining clause (writing (that) we have)." },
                { code: "P2-17", where: "A", quote: "But the moment I remember best came at the end, when my grandfather, who is usually a man of very few words, stood up to make a short speech.", mark: ["the moment I remember best", "who is usually a man of very few words"], note: "Speaking: a defining clause with no pronoun and a non-defining clause in one sentence." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "The Band 9 descriptor for grammar asks for accurate punctuation as well as a wide range of structures. Relative clauses are where punctuation changes meaning: one comma in T2-48 · Model B decides whether the writer means all poor workers or some of them. A Band 7 script often uses relative clauses freely but puts commas in the wrong places, or uses that after a comma." },
            { k: "p", text: "Sentential which is a Band 9 habit in Task 1. In T1-76 · Model A the writer sees that fewer cinemas but more screens means bigger cinemas, and says so in one clause. That is the “clear overview” and the “key features” that the Task 1 descriptors reward, delivered through grammar." },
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
                ["Hanoi, that is the capital, has many lakes.", "Hanoi, which is the capital, has many lakes.", "No that after a comma."],
                ["The number passed 100 which shows …", "The number passed 100, which shows …", "Sentential which needs a comma."],
                ["The people which live here …", "The people who live here …", "who for people."],
                ["The man who his car was stolen …", "The man whose car was stolen …", "whose replaces his/her/their."],
                ["The book that I bought it is good.", "The book (that) I bought is good.", "Do not repeat the object."],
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
              id: "13.1",
              title: "Commas or not?",
              instr: "Add commas where the clause is non-defining. Write “no commas” if it is defining.",
              items: [
                "My father who is a doctor works long hours.",
                "Students who work part-time often get lower marks.",
                "Da Nang which is on the coast attracts many tourists.",
                "The figure rose to 60% which was the highest on the chart.",
                "The reason that most people gave was cost.",
              ],
              answers: [
                "My father, who is a doctor, works long hours.",
                "No commas.",
                "Da Nang, which is on the coast, attracts many tourists.",
                "The figure rose to 60%, which was the highest on the chart.",
                "No commas.",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "G-33",
      title: "Relative clauses with prepositions, whose, which and reduced forms",
      kicker: "Advanced relative clauses · Writing Task 1 and Task 2",
      topic: "Relative clauses",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Make each sentence more formal: **“the age which workers retire at”** · **“the process which water moves between the oceans and the land by”** · **“…both raising taxes and cutting pensions would cause hardship”**." },
            { k: "p", text: "Model versions: **the age at which workers retire** (T2-17 · Model A); **the natural process by which water continuously moves** (T1-79 · Model A); governments will be forced either to raise taxes on younger workers or to reduce pensions, **both of which would cause hardship** (T2-17 · Model A)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "When the relative pronoun is the object of a preposition, formal English puts the **preposition before which or whom**: a society **in which** people are less exhausted; the average age **at which** women gave birth; the purposes **for which** people used libraries. Informal English leaves the preposition at the end (the age which people retire at). After a preposition, use **which** or **whom**, never that or who." },
            { k: "p", text: "**Quantity + of which / of whom** adds a comment on a list or group: **all of which** are expensive, **both of which** would cause hardship, 185,000 arrivals, **of whom** almost two thirds were domestic tourists. The clause is non-defining, so it follows a comma." },
            { k: "p", text: "A **reduced relative clause** removes who/which + be: young people (who are) released from prison, teenagers (who are) aged 15 to 19, people (who are) using the platform. It is shorter and very common in academic writing (see G-22 for participle phrases)." },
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
                ["noun + prep + which + clause", "the subjects [[in which]] each group did best", "Formal; the preposition comes from the verb or noun (do best in)."],
                ["the process / way + by / in which", "the process [[by which]] water moves", "Defining a method."],
                ["…, quantity + of which / whom + verb", "…, [[all of which]] are expensive", "Comment on a list or group."],
                ["…, by which point / time", "…, [[by which point]] it had overtaken coal", "Task 1: time link inside a sentence."],
                ["noun + -ed / -ing (reduced)", "teenagers [[aged 15 to 19]]", "who/which + be removed."],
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
                { code: "T2-16", where: "B", quote: "A society in which people are less exhausted is likely to be both healthier and happier.", mark: ["in which people are less exhausted"] },
                { code: "T2-07", where: "B", quote: "Meaning often depends on tone, humour and cultural background, and these are exactly the areas in which software is weakest.", mark: ["the areas in which software is weakest"] },
                { code: "T2-15", where: "B", quote: "Teaching cooking properly requires fully equipped kitchens, regular supplies of fresh ingredients and specially trained teachers, all of which are expensive.", mark: ["all of which are expensive"], note: "A three-part list, then one comment on all three." },
                { code: "T1-06", where: "A", quote: "Its output more than doubled from 40 TWh to a high of 96 TWh in 2015, by which point it had overtaken coal, although it then eased back to 80 TWh.", mark: ["by which point it had overtaken coal"] },
                { code: "T1-75", where: "B", quote: "In summer, arrivals rose to 185,000, of whom almost two thirds (120,000) were domestic tourists, and the average room price doubled from the spring level to $140.", mark: ["of whom almost two thirds (120,000) were domestic tourists"] },
                { code: "T1-03", where: "B", quote: "It is clear that the country moved from a situation in which landlines were far more common than mobile phones to one in which the reverse was true.", mark: ["a situation in which landlines were far more common than mobile phones", "one in which the reverse was true"], note: "A whole overview built on two parallel relative clauses." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T1-03 · Model B writes a complete overview in one sentence: the country moved from **a situation in which** landlines were far more common **to one in which** the reverse was true. The two relative clauses mirror each other, so the reader sees the change at once. It is accurate, formal and economical, which is exactly what “full flexibility and accuracy” means." },
            { k: "p", text: "Use preposition + which in Writing and in formal Part 3 answers. In Part 1 and Part 2, the informal order (the town I grew up in) sounds more natural, and using the right register for the situation is itself part of Band 9." },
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
                ["the age at that workers retire", "the age at which workers retire", "which or whom after a preposition."],
                ["the people to who I spoke", "the people to whom I spoke", "whom after a preposition."],
                ["the city in which I grew up in", "the city in which I grew up", "Do not repeat the preposition."],
                ["…, all of them are expensive.", "…, all of which are expensive.", "Comma splice: use of which."],
                ["the way in how people live", "the way (in which) people live / how people live", "Not both way and how."],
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
              id: "13.2",
              title: "Formal relative clauses",
              instr: "Rewrite in formal style with a preposition + which or whom, or quantity + of which / of whom.",
              items: [
                "This is the city which I was born in.",
                "The method which the data was collected by is not clear.",
                "There were 200 applicants. Most of them were women.",
                "Three policies were proposed. None of them was adopted.",
                "These are the conditions which people work under.",
              ],
              answers: [
                "This is the city in which I was born.",
                "The method by which the data was collected is not clear.",
                "There were 200 applicants, most of whom were women.",
                "Three policies were proposed, none of which was adopted.",
                "These are the conditions under which people work.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
  ],
};
