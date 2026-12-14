/** Grammar book, Chapter 22: Grammar for Task 1. */
import type { LangChapterBody } from "../types";

export const TASK1: LangChapterBody = {
  kicker: "Part F · Grammar in the test",
  intro: [
    "Task 1 asks for a small set of grammar done perfectly. Examiners mark Grammatical Range and Accuracy on Task 1 exactly as on Task 2, and at Band 9 they expect a full range of structures used with complete accuracy. In a report of about 170 words, one wrong tense or one broken comparison is easy to see.",
    "This chapter brings the earlier chapters together for the four kinds of Task 1: charts with a time line, charts with no time, processes and maps. For each one it shows which tenses the models use, how they compare and approximate, and where the passive does the work.",
  ],
  covers: [
    "Choosing the tense from the dates: past simple, present perfect, future forms for projections.",
    "Comparison and approximation: almost double, just over 9%, by far the largest.",
    "Result clauses with -ing and which: reaching 17.4%, which meant that …",
    "The passive for processes and maps, and the active verbs that maps also need.",
    "Sequence in a process: then, after this, following this, once.",
    "A Band 9 checklist for the grammar of a report.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-11", "T1-28", "T1-84", "T1-90", "T1-94"] },
  ],
  units: [
    {
      code: "G-56",
      title: "The grammar of a Band 9 report",
      kicker: "Tense, comparison, passive · Writing Task 1",
      topic: "Task 1",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "A graph runs from 1960 to 2020, with projections for 2040 and 2060. Which tenses do you need? Write one sentence about 2020 and one about 2060." },
            { k: "p", text: "The model T1-11 · Model A uses three time frames: past simple for the data (In 1960, Italy and the USA **had** the largest shares), present perfect for the overview that reaches the present (the proportion of older people **has increased**), and future forms for the projections (Japan's figure **is predicted to climb** to almost 38% by 2060)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Let the dates choose the tense.** Finished years in the past take the past simple. A period that runs up to now can take the present perfect, mainly in the overview. Projections take **is expected to / is predicted to / is projected to / is forecast to + verb**, or **will**. A chart with no date, a process and a description of what a map shows take the present simple." },
            { k: "p", text: "**Compare and approximate precisely** (Chapter 17): almost triple, rose by three quarters, more than double the amount, by far the largest, just over 9%, roughly 5%. A Band 9 report never gives a long list of raw numbers; it groups them and compares them." },
            { k: "p", text: "**Use the passive where the doer does not matter.** In a process, what happens to the material is the subject: the leaves are picked, are rolled, are dried. In a map, the passive describes the change (was cleared, was replaced by, is to be built), and the active describes position (extends, occupies, runs)." },
            { k: "p", text: "**Add a result with a non-finite or relative clause** (Chapters 10 and 13): Japan's population grew rapidly, **reaching** 17.4% in 2000; leisure climbed from £55 to £90, **which meant that** it overtook transport. One clause adds the consequence without a new sentence." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Task type", "Main tense", "Key structures"],
              rows: [
                ["Graph with past dates", "past simple", "rose from … to …, reaching …, overtook, by which time"],
                ["Overview up to now", "present perfect", "has increased in all four countries"],
                ["Projection", "be expected / predicted / forecast to", "is expected to almost triple to 23%"],
                ["Chart with no time", "present simple", "accounts for, is by far the largest"],
                ["Process", "present simple passive", "is picked, is then spread out, are sent"],
                ["Map, past", "past simple passive + active", "was replaced by, was built; now occupies"],
                ["Map, plans", "will / be to / be planned", "is to be replaced by, are planned, will make way for"],
              ],
            },
            {
              k: "formula",
              rows: [
                ["rise / fall + by + amount", "this figure rose [[by three quarters]] to £210", "by = the size of the change"],
                ["rise / fall + to + level", "rose … [[to £210]] in 2020", "to = the new level"],
                ["clause, + -ing result", "grew rapidly, [[reaching]] 17.4% in 2000", "Result of the change"],
                ["clause, which meant that …", "[[which meant that]] it overtook transport", "Consequence of the whole clause"],
                ["be + to be + past participle", "is [[to be replaced by]] a charging station", "Official plan (maps)"],
                [", by which time …", "28.6% in 2020, [[by which time]] it was clearly the oldest", "What was true at that point"],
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
                { code: "T1-11", where: "A", quote: "Overall, the proportion of older people has increased in all four countries and is expected to continue rising until 2060.", mark: ["has increased", "is expected to continue rising"], note: "Two time frames in one overview: the past up to now, and the projection." },
                { code: "T1-11", where: "A", quote: "Over the following sixty years, Japan's elderly population grew rapidly, reaching 17.4% in 2000, only just below Italy, and 28.6% in 2020, by which time it was clearly the oldest of the four.", mark: ["reaching", "by which time"], note: "One sentence carries the trend, two data points, a comparison and a result." },
                { code: "T1-28", where: "A", quote: "In 2000, households spent £120 a week on housing, and this figure rose by three quarters to £210 in 2020, more than double the amount spent on food.", mark: ["by three quarters to £210", "more than double the amount"] },
                { code: "T1-28", where: "A", quote: "Weekly spending on leisure activities climbed from £55 to £90, which meant that it overtook transport, where expenditure increased more slowly from £60 to £75.", mark: ["which meant that", "where"] },
                { code: "T1-84", where: "A", quote: "The leaves are then spread out and left for one to two hours so that they soften, a stage known as withering.", mark: ["are then spread out and left", "a stage known as withering"], note: "Present passive for the process; a noun phrase in apposition names the stage." },
                { code: "T1-90", where: "A", quote: "The library in the centre of the campus was replaced by a larger learning centre, which extends further to the north and south than the old library did.", mark: ["was replaced by", "which extends"], note: "Passive for the change, active present for the position now." },
                { code: "T1-94", where: "A", quote: "Further south, the petrol station is to be replaced by a charging station for electric vehicles.", mark: ["is to be replaced by"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Band 7 reports often have accurate tenses but write one fact per sentence: In 2000 it was 17.4%. In 2020 it was 28.6%. Japan was the oldest. The Band 9 model T1-11 · Model A puts the same facts into one controlled sentence with a participle clause (reaching …) and a relative clause (by which time …). That is what “a wide range of structures” means in practice: more information per sentence, with no loss of clarity." },
            { k: "p", text: "Notice also what the models do not do. They do not switch tense without a reason, they do not use the present perfect for a finished year (has increased in 2000 is wrong), and they never write a projection in the past simple. Range at Band 9 sits on top of complete accuracy." },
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
                ["In 2010, the number has increased to 40%.", "In 2010, the number increased to 40%.", "A finished year takes the past simple."],
                ["It is predicted to rose to 38%.", "It is predicted to rise to 38%.", "to + base verb."],
                ["The figure increased 5% to 20%.", "The figure increased by 5 percentage points to 20%.", "by for the change, to for the level; percentage points for a change in a percentage."],
                ["The leaves pick by hand.", "The leaves are picked by hand.", "The leaves do not pick anything: passive."],
                ["The library was replaced a learning centre.", "The library was replaced by a learning centre.", "replaced by + the new thing."],
                ["The sports field is reduced in 2025.", "The sports field was reduced (by 2025).", "A past map change: past simple passive."],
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
              id: "22.1",
              title: "Choose the tense",
              instr: "Put the verb in brackets into the correct form.",
              items: [
                "In 1990, only 12% of homes (have) internet access.",
                "Since 2000, the share of renewable energy (rise) steadily.",
                "By 2050, the figure (forecast / reach) 60%.",
                "Once the cans (collect), they (take) to a sorting plant.",
                "The old factory (demolish) and a park (create) in its place.",
              ],
              answers: [
                "had",
                "has risen",
                "is forecast to reach",
                "are collected; are taken",
                "was demolished; was created",
              ],
            },
            {
              k: "exercise",
              id: "22.2",
              title: "Combine with a result clause",
              instr: "Join each pair into one sentence with an -ing clause or which meant that.",
              items: [
                "Car sales fell sharply after 2015. They reached a low of 2 million in 2020.",
                "Spending on energy doubled. Energy overtook clothing.",
                "Visitor numbers peaked in July. They stood at 90,000.",
              ],
              answers: [
                "Car sales fell sharply after 2015, reaching a low of 2 million in 2020.",
                "Spending on energy doubled, which meant that it overtook clothing.",
                "Visitor numbers peaked in July, standing at 90,000.",
              ],
              lines: true,
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Band 9 checklist for a report",
          body: [
            {
              k: "bullets",
              items: [
                "Every verb matches its date: past simple, present perfect (overview only), present simple or a projection form.",
                "At least one sentence adds a result with -ing or which.",
                "Comparisons use by / to correctly and a few precise approximations (almost, just over, roughly).",
                "Process: present passive with sequence words. Map: passive for changes, active for position.",
                "No number is given without a comparison or a trend around it.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
