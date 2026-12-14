/** Grammar book, Chapter 6: Prepositions and conjunctions. */
import type { LangChapterBody } from "../types";

export const PREPOSITIONS: LangChapterBody = {
  kicker: "Part B · Parts of speech",
  intro: [
    "Prepositions and conjunctions are short, but they decide the meaning of whole sentences. In Task 1, “rose by 10%” and “rose to 10%” describe different data. In Task 2, “although” and “however” mean the same thing but need different grammar and punctuation. Most errors with these words come from translating directly from Vietnamese.",
    "G-14 covers prepositions of time and place and the prepositions of change that Task 1 depends on. G-15 covers coordinating and subordinating conjunctions. G-16 compares although, however, despite and their partners: the same meaning with three different grammars.",
  ],
  covers: [
    "in, on, at for time and place; from … to, between … and, by, until.",
    "Prepositions of change: rise to, rise by, a rise of, a rise in, at a peak of.",
    "Noun + preposition and adjective + preposition combinations.",
    "FANBOYS (for, and, nor, but, or, yet, so) and the main subordinators.",
    "although / though / even though, however / nevertheless, despite / in spite of, whereas / while.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-01", "T1-02", "T1-05", "T1-06", "T1-09", "T1-10", "T1-12", "T1-20"] },
    { label: "Writing Task 2", codes: ["T2-01", "T2-02", "T2-06", "T2-07", "T2-09"] },
  ],
  units: [
    {
      code: "G-14",
      title: "Prepositions of time, place, change and data",
      kicker: "Prepositions · Writing Task 1",
      topic: "Prepositions",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Complete with one preposition: **“The share jumped __ 30 percentage points __ 86%, the highest figure __ the graph, and remained __ that level __ 2020.”**" },
            { k: "p", text: "Answers: by, to, on, at, until. **by** gives the size of the change; **to** gives the final figure." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Time:** at + clock time and festivals (at Tet); on + days and dates; in + months, years, decades and periods (in 2010, in the 1990s, in the first decade). **from … to / until** and **between … and** mark a period. **by 2020** means at the latest in 2020." },
            { k: "p", text: "**Change:** a verb of change takes **to** (the new level), **by** (the amount of change) and **from** (the starting level): fell **from** 410,000 **to** 230,000; jumped **by** 14 points. A noun of change takes **in** for what changed and **of** for the amount: a rise **in** sales **of** 20%." },
            { k: "p", text: "Many nouns, adjectives and verbs have a fixed preposition that does not follow Vietnamese: the effect **on**, access **to**, the reason **for**, responsible **for**, interested **in**, depend **on**." },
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
                ["verb + from X to Y", "fell [[from]] 410,000 [[to]] 230,000", "Start and end."],
                ["verb + by + amount", "jumped [[by]] 14 percentage points", "Size of the change."],
                ["a + noun + of + amount + in + topic", "[[a fall of]] 5% [[in]] car sales", "Noun phrase of change."],
                ["peak / high / low + at / of", "peaked [[at]] 27%; a high [[of]] 96 TWh", "verb + at; noun + of."],
                ["between + year + and + year", "[[between]] 2010 [[and]] 2015", "Not between 2010 to 2015."],
                ["on the graph / in the table / in the chart", "the highest figure [[on]] the graph", "on a graph, in a table."],
              ],
            },
            {
              k: "table",
              head: ["Noun / adjective", "Preposition", "Example"],
              rows: [
                ["effect, impact, influence, pressure", "on", "its effect on early learning"],
                ["access, approach, solution, alternative", "to", "access to specialist teachers"],
                ["reason, demand, need, responsible", "for", "the reason for the fall"],
                ["increase, decrease, rise, interest", "in", "an increase in demand"],
                ["aware, capable, afraid, typical", "of", "aware of the risks"],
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
                  code: "T1-20",
                  where: "A",
                  quote: "However, the largest improvement was in computer science, where the figure jumped by 14 percentage points from 78% to 92%, overtaking engineering.",
                  mark: ["by 14 percentage points", "from 78% to 92%"],
                },
                {
                  code: "T1-10",
                  where: "B",
                  quote: "Agriculture, in contrast, kept falling, and by 2010 its share of 22% was lower than that of industry, which had peaked at 27% in 2000 before slipping back to 24% in 2020.",
                  mark: ["by 2010", "peaked at 27% in 2000", "to 24% in 2020"],
                },
                {
                  code: "T1-05",
                  where: "A",
                  quote: "It climbed by 36 percentage points in the first fifteen years and overtook paper between 2015 and 2020, finishing at 80%, the highest figure on the graph.",
                  mark: ["between 2015 and 2020", "finishing at 80%", "on the graph"],
                },
                { code: "T2-01", where: "A", quote: "The strongest reason to keep handwriting is its effect on early learning.", mark: ["its effect on"] },
                { code: "T2-06", where: "A", quote: "School also gives access to specialist teachers and facilities.", mark: ["access to"] },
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
                ["increased 20%", "increased by 20% / increased to 20%", "by = amount; to = new level. Choose one."],
                ["between 2010 to 2015", "between 2010 and 2015 / from 2010 to 2015", "between … and; from … to."],
                ["an increase of car sales", "an increase in car sales", "in for what changed."],
                ["effect to the environment", "effect on the environment", "effect on."],
                ["in the graph", "on the graph", "on a graph; in a table or chart."],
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
              id: "6.1",
              title: "Prepositions",
              instr: "Complete with one preposition.",
              items: [
                "Car sales rose __ 2 million __ 3.5 million.",
                "There was a sharp fall __ the number of visitors.",
                "Unemployment peaked __ 12% in 2009.",
                "Social media has a strong influence __ young people.",
                "__ 2030, half of all cars are expected to be electric.",
              ],
              answers: ["from / to", "in", "at", "on", "By"],
            },
          ],
        },
      ],
    },
    {
      code: "G-15",
      title: "Coordinating and subordinating conjunctions",
      kicker: "Conjunctions · Writing and Speaking",
      topic: "Conjunctions",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Join each pair with one conjunction: **(1) Travelling abroad costs a lot. Rich students enjoy the best gap years. (2) A ban will not stop all cheating. It sets a clear standard.**" },
            { k: "p", text: "Model answers: (1) Travelling abroad often costs thousands of dollars, **so** the most attractive gap-year experiences are mainly enjoyed by students from wealthy families (T2-02 · Model B). (2) **Although** a ban will not stop all cheating, it sets a clear standard." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Coordinating conjunctions** join two equal clauses: **for, and, nor, but, or, yet, so** (FANBOYS). Put a comma before them when they join two independent clauses: …, so the most attractive experiences … ." },
            { k: "p", text: "**Subordinating conjunctions** make a clause dependent: **because, since, as** (reason); **although, though, even though, while, whereas** (contrast); **when, while, before, after, until, once, as soon as** (time); **if, unless, provided that** (condition); **so that, in order that** (purpose). The dependent clause can go first (with a comma after it) or second (usually with no comma)." },
            { k: "p", text: "Use **one** conjunction per link. Vietnamese pairs like vì … nên and tuy … nhưng become **because** alone or **so** alone, **although** alone or **but** alone, never both." },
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
                ["Clause, + FANBOYS + clause", "It costs a lot[[, so]] wealthy students benefit most.", "Two equal clauses."],
                ["Subordinator + clause, + main clause", "[[Although]] the rate then declined, it was still 15.3%.", "Dependent clause first: comma."],
                ["Main clause + subordinator + clause", "Quick learners are bored [[because]] lessons are too slow.", "Dependent clause second: no comma."],
                ["Main clause, + whereas / while + clause", "Mobile use grew[[, whereas]] landlines declined.", "Contrast clauses usually take a comma."],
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
                  code: "T2-02",
                  where: "B",
                  quote: "Travelling abroad or volunteering overseas often costs thousands of dollars, so the most attractive gap-year experiences are mainly enjoyed by students from wealthy families.",
                  mark: [", so"],
                },
                { code: "T1-09", where: "A", quote: "Although the rate then declined, it was still 15.3% in 2018, almost double its initial level.", mark: ["Although", ", it was still"] },
                {
                  code: "T1-02",
                  where: "B",
                  quote: "Nearly half of homes in Sweden were connected, a figure almost three times higher than Italy's 18%, whereas internet access was still rare in Mexico (5%) and almost non-existent in India (1%).",
                  mark: [", whereas"],
                },
                {
                  code: "T2-07",
                  where: "B",
                  quote: "However, language is about much more than information, which is why the wider claim is mistaken.",
                  mark: ["which is why"],
                  note: "which is why: a relative clause that gives a result (Unit G-33).",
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
                ["Although it is expensive, but it is useful.", "Although it is expensive, it is useful.", "One conjunction only."],
                ["Because the traffic is bad, so I take the metro.", "Because the traffic is bad, I take the metro.", "One conjunction only."],
                ["Because the traffic is bad.", "I take the metro because the traffic is bad.", "A because-clause alone is a fragment."],
                ["It is cheap, it is convenient.", "It is cheap, and it is convenient.", "Two clauses need a conjunction, not just a comma."],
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
              id: "6.2",
              title: "Join the clauses",
              instr: "Join each pair with the conjunction in brackets. Add a comma where needed.",
              items: [
                "The city built more roads. Traffic got worse. (yet)",
                "Rents rose. Many families moved out. (because, first)",
                "Sweden led throughout. India stayed far behind. (whereas)",
                "You must book early. Tickets sell out quickly. (as)",
              ],
              answers: [
                "The city built more roads, yet traffic got worse.",
                "Because rents rose, many families moved out.",
                "Sweden led throughout, whereas India stayed far behind.",
                "You must book early, as tickets sell out quickly.",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "G-16",
      title: "Although, however, despite: same meaning, different grammar",
      kicker: "Contrast · Writing Task 1 and Task 2",
      topic: "Contrast words",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which are correct? **A:** Despite it is expensive, … **B:** Despite the high cost, … **C:** Although the high cost, … **D:** However the cost is high, …" },
            { k: "p", text: "Only B. **despite** takes a noun phrase (or -ing); **although** takes a clause; **however** starts a new sentence (or follows a semicolon) and needs a comma." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Word", "Followed by", "Example"],
              rows: [
                ["although / though / even though", "a clause (subject + verb)", "Although the rate declined, it was still high."],
                ["while / whereas", "a clause, often after a comma", "…, whereas landline subscriptions declined."],
                ["despite / in spite of", "a noun phrase or -ing", "despite a fall in the early years; despite accelerating"],
                ["despite the fact that", "a clause", "despite the fact that it is expensive"],
                ["however / nevertheless", "a new sentence: However, …", "However, language is about much more than information."],
                ["but / yet", "a clause, after a comma", "…, yet none of these skills appears on the paper."],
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
                  code: "T1-12",
                  where: "A",
                  quote: "Overall, printed books remained by far the best-selling format throughout the period, despite a fall in the early years.",
                  mark: ["despite a fall in the early years"],
                },
                {
                  code: "T1-02",
                  where: "A",
                  quote: "Sweden led throughout and was close to universal coverage by the end of the period, whereas India, despite accelerating in the final years, stayed far behind the other three.",
                  mark: ["whereas", "despite accelerating"],
                  note: "Two contrast words, two grammars, in one controlled sentence.",
                },
                {
                  code: "T2-09",
                  where: "B",
                  quote: "However, developing and approving these methods requires investment, and companies naturally continue with familiar procedures as long as they are legally accepted.",
                  mark: ["However,"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In T1-02 · Model A, whereas contrasts Sweden with India, and despite, placed inside the second clause, adds a contrast within India's own data. The writer uses two different contrast structures without confusing the reader. This is what “flexible use of a wide range of structures” looks like in practice: the right grammar for each link." },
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
                ["Despite it is expensive, …", "Despite the cost, … / Although it is expensive, …", "despite + noun phrase."],
                ["Although the high cost, …", "Despite the high cost, …", "although + clause."],
                ["The rent is high, however many people live there.", "The rent is high. However, many people live there.", "however needs a full stop or semicolon before it."],
                ["In spite of it was raining", "In spite of the rain / Although it was raining", "in spite of + noun."],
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
              id: "6.3",
              title: "Rewrite the contrast",
              instr: "Rewrite each sentence starting with the word in brackets.",
              items: [
                "Although prices rose, demand stayed high. (Despite)",
                "Despite being cheap, the bus is slow. (Although)",
                "Online learning is flexible, but it can be lonely. (However)",
                "Despite the fact that he studied hard, he failed. (In spite of)",
              ],
              answers: [
                "Despite the rise in prices, demand stayed high.",
                "Although the bus is cheap, it is slow.",
                "Online learning is flexible. However, it can be lonely.",
                "In spite of studying hard, he failed.",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Sentences to learn by heart",
          body: [
            { k: "learn", items: [{ text: "Overall, printed books remained by far the best-selling format throughout the period, despite a fall in the early years.", code: "T1-12 A" }] },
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
          id: "6.4",
          title: "Correct the paragraph",
          instr: "There are seven errors with prepositions and conjunctions. Rewrite the paragraph correctly.",
          lines: true,
          items: [
            "Although car sales increased 20% between 2010 to 2020, but bus use also rose. Despite bus fares were high, there was an increase of passengers. However the metro had a big effect to traffic.",
          ],
          answers: [
            "Although car sales increased by 20% between 2010 and 2020, bus use also rose. Despite high bus fares, there was an increase in passengers. However, the metro had a big effect on traffic.",
          ],
        },
      ],
    },
  ],
};
