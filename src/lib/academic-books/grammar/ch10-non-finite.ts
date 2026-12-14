/** Grammar book, Chapter 10: Non-finite phrases. */
import type { LangChapterBody } from "../types";

export const NON_FINITE: LangChapterBody = {
  kicker: "Part C · Phrases",
  intro: [
    "A non-finite phrase is built on a verb form with no tense: an -ing participle (reaching 73%), an -ed participle (faced with few options), or a to-infinitive (to prevent cheating). Because it has no tense and usually no subject, it can be attached to a main clause without and, but or because, and it borrows its time and its subject from that clause.",
    "This chapter covers the four phrase types that most clearly separate Band 7 from Band 9 writing: participle phrases (G-22), infinitive phrases (G-23), appositives (G-24) and absolute phrases (G-25). Each one adds information without adding a new clause, which is how Band 9 writers achieve density without long chains of and.",
  ],
  covers: [
    "-ing and -ed participle phrases before and after the main clause.",
    "The dangling participle: who is doing the action?",
    "To-infinitives of purpose (To prevent cheating, …), result (… to reach 42%) and comment (To be fair, …).",
    "Appositives: a noun phrase that renames the one before it, including the Task 1 pattern “…, a figure that …”.",
    "Absolute phrases: with + noun + -ing (with rents rising by $800).",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-01", "T1-05", "T1-07", "T1-08", "T1-13", "T1-17", "T1-28", "T1-31", "T1-85"] },
    { label: "Writing Task 2", codes: ["T2-08", "T2-20", "T2-25", "T2-52", "T2-57", "T2-67", "T2-69", "T2-77"] },
    { label: "Speaking", codes: ["P1-03", "P2-19", "P2-24", "P2-37"] },
  ],
  units: [
    {
      code: "G-22",
      title: "Participle phrases: -ing and -ed",
      kicker: "Participle phrases · Writing and Speaking",
      topic: "Participle phrases",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Join with a participle phrase, without and: **“The rate for paper grew only slightly. It reached 73% in 2025.”** · **“Working from home has become common. Fast internet has helped it.”**" },
            { k: "p", text: "Model versions: “The rate for paper rose quickly to 70% in 2015 but then grew only slightly, **reaching 73% in 2025**.” (T1-05 · Model A) · “Working from home has become increasingly common, **helped by fast internet connections and video-conferencing software**.” (T2-57 · Model B)" },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "An **-ing phrase** has an active meaning (the subject does the action): reaching 73%, trying to call the bride's family. An **-ed phrase** has a passive meaning (something is done to the subject): helped by fast internet, faced with few legal ways, used in this way. A **having + -ed** phrase shows that one action came first: Having finished school, she …" },
            { k: "p", text: "A participle phrase has **no subject of its own**. Its subject is the subject of the main clause. If they are different, the phrase **dangles**: “Walking into the room, the noise was terrible” says that the noise walked. Always check: who is doing the -ing?" },
            { k: "p", text: "After the main clause, an -ing phrase often adds a result or a further detail: …, **leaving** very little at the end of the month. In Task 1 this is the most useful way to add the final figure to a trend." },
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
                ["Main clause, -ing …", "…, [[reaching 73% in 2025]]", "Task 1: add the end point of a trend."],
                ["Main clause, -ing … (result)", "…, [[leaving very little at the end of the month]]", "The result of the whole clause."],
                ["-ed …, main clause", "[[Faced with few legal ways to earn a living]], many return to crime", "Passive meaning; reason or condition."],
                ["Fixed -ed openers", "[[Taken together]], … / [[Seen in this light]], … / [[Used in this way]], …", "Short frames that link to the last sentence."],
                ["Having + -ed …, main clause", "[[Having lived abroad]], she understood …", "The earlier of two actions."],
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
                { code: "T2-20", where: "A", quote: "Faced with few legal ways to earn a living, many return to crime, which explains why rates of reoffending among young people released from prison are often very high.", mark: ["Faced with few legal ways to earn a living", "released from prison"], note: "One fronted -ed phrase gives the cause; a second, released from prison, shortens a relative clause (who have been released)." },
                { code: "T2-52", where: "A", quote: "Used in this way, the technology supports learning rather than replacing it.", mark: ["Used in this way"], note: "The subject of used is the technology: no dangling." },
                { code: "T2-77", where: "B", quote: "Rent, transport and food can take up almost all of a starting salary in a big city, leaving very little at the end of the month.", mark: ["leaving very little at the end of the month"] },
                { code: "T1-08", where: "A", quote: "Brazil followed a similar but lower path, climbing steadily by a total of 21 years to finish at 75.", mark: ["climbing steadily by a total of 21 years"] },
                { code: "P2-37", where: "B", quote: "Their parents had fed them the plastic, thinking it was food.", mark: ["thinking it was food"], note: "Speaking: a participle phrase gives the reason in a natural, spoken way." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In T2-20 · Model A, “**Faced with few legal ways to earn a living**, many return to crime” compresses a whole cause-and-effect chain (young offenders leave prison; they cannot find legal work; so they reoffend) into one sentence with one main verb. The phrase stays attached to the right subject (many = young offenders), so there is no ambiguity." },
            { k: "p", text: "Participle phrases are a clear marker of grammatical range, but they are also where Band 7 writers make their most noticeable errors: the dangling participle. Band 9 is not about using more participles; it is about using them with full control." },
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
                ["Living in the city, the traffic is a problem.", "Living in the city, I find the traffic a problem.", "Dangling: the traffic does not live in the city."],
                ["Sales rose, reached 50% in 2020.", "Sales rose, reaching 50% in 2020.", "-ing, not a second finite verb."],
                ["Helping by fast internet, remote work grew.", "Helped by fast internet, remote work grew.", "Passive meaning: -ed."],
                ["After finished school, she …", "After finishing school, she … / Having finished school, she …", "-ing after a preposition."],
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
              id: "10.1",
              title: "Join with a participle",
              instr: "Join the two sentences with an -ing or -ed phrase.",
              items: [
                "Car sales rose steadily. They reached 2 million in 2020.",
                "The village was surrounded by mountains. It had no road until 1990.",
                "Many graduates cannot find work. They move abroad. (Unable …)",
                "The town lost its factory. This left hundreds of people unemployed.",
              ],
              answers: [
                "Car sales rose steadily, reaching 2 million in 2020.",
                "Surrounded by mountains, the village had no road until 1990.",
                "Unable to find work, many graduates move abroad.",
                "The town lost its factory, leaving hundreds of people unemployed.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-23",
      title: "Infinitive phrases: purpose, comment and result",
      kicker: "Infinitive phrases · Writing Task 1 and Task 2",
      topic: "Infinitive phrases",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "What does the to-infinitive do in each sentence: purpose, result or frame? **“To prevent cheating, institutions should first teach students what academic honesty means.”** · **“15% of American adults were obese, a figure that climbed steadily to reach 42% in 2020.”** · **“To understand why, it is necessary to consider why many young people offend in the first place.”**" },
            { k: "p", text: "Answers: purpose (T2-67 · Model B); result, the end point of the climb (T1-07 · Model A); a frame that sets up the next step of the argument (T2-20 · Model B)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **to-infinitive of purpose** says why: To solve the problem, governments must …. At the start of a sentence it is followed by a comma, and the subject of the main clause must be the one with the purpose. **In order to** and **so as to** are more formal and make the purpose clearer, especially in the negative: in order not to, so as not to." },
            { k: "p", text: "A **to-infinitive of result** after a verb of change gives the end point: climbed steadily **to reach** 42%, fell **to stand at** 9%. Use it in Task 1 to finish a trend in the same sentence." },
            { k: "p", text: "**Comment and frame infinitives** organise the text: To begin with, … · To conclude, … · To be fair, … · To put it simply, …. Use them sparingly; one or two per essay is enough." },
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
                ["To + verb …, main clause", "[[To prevent cheating]], institutions should …", "Purpose, fronted."],
                ["main clause + (in order) to + verb", "… [[in order to]] reduce traffic", "Purpose, at the end."],
                ["verb of change + to + verb", "climbed steadily [[to reach]] 42%", "Task 1 result."],
                ["To + verb, (frame)", "[[To begin with]], … / [[To conclude]], …", "Organising the essay."],
                ["it is + adj + to + verb", "it is necessary [[to consider]] …", "A judgement about an action."],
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
                { code: "T2-67", where: "B", quote: "To prevent cheating, institutions should first teach students what academic honesty means and why it matters.", mark: ["To prevent cheating"] },
                { code: "T2-20", where: "B", quote: "To understand why, it is necessary to consider why many young people offend in the first place.", mark: ["To understand why", "to consider"], note: "Two infinitives: one frames the paragraph, one follows necessary." },
                { code: "T1-07", where: "A", quote: "In 1980, 15% of American adults were obese, a figure that climbed steadily to reach 42% in 2020.", mark: ["to reach 42% in 2020"] },
                { code: "T2-69", where: "B", quote: "To solve the problem, governments must encourage people to value water.", mark: ["To solve the problem", "to value water"] },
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
                ["For prevent cheating, …", "To prevent cheating, …", "Purpose: to + verb, not for + verb."],
                ["To save money, the bus is a good choice.", "To save money, many people take the bus.", "The subject must be the one with the purpose."],
                ["in order to not waste water", "in order not to waste water", "not comes before to."],
                ["Sales rose to reached 50%.", "Sales rose to reach 50%.", "Base form after to."],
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
              id: "10.2",
              title: "Infinitives",
              instr: "Rewrite with a to-infinitive at the start or the end.",
              items: [
                "Governments should tax sugary drinks because they want to reduce obesity.",
                "The price fell steadily and stood at $20 in 2020.",
                "If you want to understand the problem, you need to look at its history.",
                "Many students work part-time so that they do not borrow money.",
              ],
              answers: [
                "To reduce obesity, governments should tax sugary drinks.",
                "The price fell steadily to stand at $20 in 2020.",
                "To understand the problem, you need to look at its history.",
                "Many students work part-time so as not to borrow money.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-24",
      title: "Appositive phrases",
      kicker: "Appositives · Writing Task 1 and Speaking Part 2",
      topic: "Appositives",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "An **appositive** is a noun phrase placed next to another noun phrase to rename or explain it, usually between commas: each larva turns into a pupa, **a non-feeding form in which the adult body develops**. It is a relative clause with “which is” removed." },
            { k: "p", text: "A very useful Task 1 version renames a **whole figure or change**: sales plummeted to 98 million, **a fall of more than 40%** · 15% of adults were obese, **a figure that climbed steadily**. This lets you give the number and then comment on it in one sentence." },
            { k: "p", text: "In Speaking Part 2, an appositive introduces a person or place quickly: my grandfather, **a retired teacher**, …. A non-defining relative clause (my grandfather, **who is usually a man of very few words**, …) does the same job with a verb." },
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
                { code: "T1-85", where: "B", quote: "In the following stage, each larva turns into a pupa, a non-feeding form in which the adult body develops over two to three days.", mark: ["a non-feeding form in which the adult body develops over two to three days"], note: "Process diagram: the appositive defines a technical word." },
                { code: "T1-13", where: "A", quote: "In 2022, however, sales plummeted to 98 million, a fall of more than 40%.", mark: ["a fall of more than 40%"], note: "The appositive renames the whole change and gives its size." },
                { code: "T1-01", where: "B", quote: "Full-time enrolment showed modest but continuous growth, from 820,000 students in 2005 to just over one million by 2025, an increase of roughly a quarter.", mark: ["an increase of roughly a quarter"] },
                { code: "P2-19", where: "A", quote: "But the moment I remember best came at the end, when my grandfather, who is usually a man of very few words, stood up to make a short speech.", mark: ["who is usually a man of very few words"], note: "Speaking: the same job done with a relative clause." },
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
                ["Sales fell to 98 million, it was a fall of 40%.", "Sales fell to 98 million, a fall of 40%.", "Comma splice: drop it was."],
                ["My uncle a doctor lives in Hue.", "My uncle, a doctor, lives in Hue.", "Commas on both sides."],
                ["Hanoi, is the capital, has many lakes.", "Hanoi, the capital, has many lakes.", "No verb in an appositive."],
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
              id: "10.3",
              title: "Appositives",
              instr: "Join with an appositive.",
              items: [
                "Exports reached $40 billion. This was a record for the country.",
                "Prices rose from $2 to $3. This was an increase of 50%.",
                "Ms Lan teaches me English. She is a former journalist.",
              ],
              answers: [
                "Exports reached $40 billion, a record for the country.",
                "Prices rose from $2 to $3, an increase of 50%.",
                "Ms Lan, a former journalist, teaches me English.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-25",
      title: "Absolute phrases",
      kicker: "Absolute phrases · Writing Task 1",
      topic: "Absolute phrases",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "An **absolute phrase** has its own subject but no finite verb: **with** + noun + -ing / -ed / adjective / prepositional phrase. It adds a detail or a second piece of data to the main clause: Berlin experienced the steepest growth, **with rents rising by $800**." },
            { k: "p", text: "It is the cleanest way to add a related figure in Task 1, because the second subject (rents, the rate, clothing) does not have to be the subject of the main clause. Without with, the same structure is formal and rare (Weather permitting, …; All things considered, …)." },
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
                ["…, with + noun + -ing", "…, [[with rents rising by $800]]", "A second trend or the size of the change."],
                ["…, with + noun + being + noun", "…, [[with clothing being the only exception]]", "The exception or the leader."],
                ["…, with + noun + -ed", "…, [[with most of the land used for farming]]", "Passive detail."],
                ["Noun + -ing/-ed …, (no with)", "[[All things considered]], …", "Fixed formal openers."],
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
                { code: "T1-17", where: "B", quote: "Berlin experienced the steepest and most consistent growth, with rents rising by $800 to reach $1,450 in 2024.", mark: ["with rents rising by $800 to reach $1,450 in 2024"], note: "Absolute phrase + infinitive of result: the full trend in one sentence." },
                { code: "T1-28", where: "A", quote: "Overall, weekly expenditure rose in five of the six categories, with clothing being the only exception.", mark: ["with clothing being the only exception"] },
                { code: "T1-31", where: "A", quote: "People aged 65–74 also volunteered more, with the proportion increasing from 31% to 36%, the highest figure on the chart.", mark: ["with the proportion increasing from 31% to 36%", "the highest figure on the chart"], note: "An absolute phrase and then an appositive." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T1-31 · Model A packs a trend, its size and a comparison with the rest of the chart into one sentence: main clause (People aged 65–74 also volunteered more), absolute phrase (with the proportion increasing from 31% to 36%), appositive (the highest figure on the chart). Each part is grammatically simple; the skill is in joining them without and or a second main verb." },
            { k: "p", text: "Task 1 rewards this directly under both grammar and coherence: the report is shorter, the key figures are selected, and every sentence has one clear subject. Use the pattern two or three times in a report, not in every sentence." },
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
                ["…, with rents rose by $800.", "…, with rents rising by $800.", "No finite verb after with."],
                ["…, with clothing is the only exception.", "…, with clothing being the only exception.", "being, not is."],
                ["Rents rose, with rising by $800.", "Rents rose, with rents rising by $800. / Rents rose by $800.", "An absolute phrase needs its own subject."],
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
              id: "10.4",
              title: "With + noun + -ing",
              instr: "Join with an absolute phrase.",
              items: [
                "Spending rose in all categories. Food rose the most.",
                "Most countries saw a fall in 2020. Spain fell the furthest.",
                "Car use declined. The number of cyclists doubled.",
              ],
              answers: [
                "Spending rose in all categories, with food rising the most.",
                "Most countries saw a fall in 2020, with Spain falling the furthest.",
                "Car use declined, with the number of cyclists doubling.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
  ],
};
