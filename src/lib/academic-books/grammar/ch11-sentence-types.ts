/** Grammar book, Chapter 11: The four sentence types. */
import type { LangChapterBody } from "../types";

export const SENTENCE_TYPES: LangChapterBody = {
  kicker: "Part D · Clauses and sentences",
  intro: [
    "Every sentence in English is one of four types: simple, compound, complex or compound-complex. The type depends on how many clauses the sentence has, and how they are joined. Knowing the four types is the quickest way to control your sentences, and the band descriptors mention them directly: Band 6 uses “a mix of simple and complex sentence forms”; Band 7 and above use “a variety of complex structures” with frequent error-free sentences.",
    "Unit G-26 explains what a clause is and shows that a simple sentence can still be long and impressive. G-27 joins clauses as equals, G-28 makes one clause depend on another, and G-29 combines both methods and shows how Band 9 writers mix the four types in a paragraph.",
  ],
  covers: [
    "What a clause is, and how to find the subject and the finite verb in any sentence.",
    "The four sentence types, with sentence diagrams of Band 9 model sentences.",
    "The seven coordinating conjunctions (FANBOYS) and the semicolon.",
    "The main subordinating conjunctions and relative words, and where to put the comma.",
    "Comma splices, run-on sentences and fragments: what they are and how to fix them.",
    "How to vary sentence types in Writing and in Speaking without losing control.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-02", "T1-06", "T1-10", "T1-12"] },
    { label: "Writing Task 2", codes: ["T2-02", "T2-10", "T2-12", "T2-14", "T2-21", "T2-76"] },
    { label: "Speaking", codes: ["P1-01", "P1-03", "P1-49", "P2-44"] },
  ],
  units: [
    // ------------------------------------------------------------------------------------------
    {
      code: "G-26",
      title: "Clauses and the simple sentence",
      kicker: "Sentence grammar · Writing and Speaking",
      topic: "Sentence types",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "How many clauses are there in each sentence? Count the verbs that have a tense." },
            {
              k: "bullets",
              items: [
                "1. Depopulation also creates a vicious circle.",
                "2. In 2000, almost half of Swedish households (48%) were already online, compared with 18% in Italy.",
                "3. Because the child trusts the character, they accept the message completely.",
              ],
            },
            { k: "p", text: "Answers: 1 and 2 have **one** clause each, so they are simple sentences, even though sentence 2 is long. Sentence 3 has **two** clauses." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule: what is a clause?",
          body: [
            { k: "p", text: "A **clause** is a group of words with a **subject** and a **finite verb**. A finite verb shows tense or agreement: **creates**, **were**, **has risen**, **will remain**, **can be**. Forms like **to create**, **creating** and **created** (without an auxiliary) are **non-finite**: they make phrases, not clauses." },
            { k: "p", text: "An **independent clause** can stand alone as a sentence. A **dependent clause** begins with a word such as **because**, **although**, **which** or **if**, and cannot stand alone." },
            { k: "p", text: "A **simple sentence** has exactly **one independent clause**. It can still have a compound subject, a compound verb and many phrases." },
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
                ["Subject + verb (+ object / complement)", "[[Depopulation]] also [[creates]] a vicious circle.", "The core of every clause."],
                ["Compound subject + verb", "[[Italy and Mexico]] [[followed]] broadly similar upward paths.", "Two subjects share one verb: still one clause."],
                ["Subject + compound verb", "Gas [[rose and then fell]].", "One subject does two actions: still one clause."],
                ["Phrase + clause + phrase", "In 2000, almost half of Swedish households [[were]] already online, compared with 18% in Italy.", "Prepositional and participle phrases add detail without adding a clause."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Sentence diagrams from the Band 9 models",
          sub: "Blue = independent clause; lilac = phrase added to it",
          body: [
            {
              k: "parse",
              items: [
                { code: "T2-76", where: "A", type: "Simple", segs: [["ind", "Depopulation also creates a vicious circle."]], note: "Short simple sentences give a strong, clear topic sentence. This one opens a body paragraph." },
                { code: "T1-02", where: "A", type: "Simple", segs: [["ind", "Italy and Mexico followed broadly similar upward paths."]], note: "Compound subject (**Italy and Mexico**), one verb (**followed**)." },
                {
                  code: "T1-02",
                  where: "A",
                  type: "Simple",
                  segs: [
                    ["phrase", "In 2000"],
                    ["plain", ", "],
                    ["ind", "almost half of Swedish households (48%) were already online"],
                    ["plain", ", "],
                    ["phrase", "compared with 18% in Italy and just 5% and 1% in Mexico and India respectively"],
                    ["plain", "."],
                  ],
                  note: "Twenty-six words, but only one finite verb (**were**). The phrases carry four more figures. Long is not the same as complex.",
                },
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
                "**Writing:** use a short simple sentence for a topic sentence or an overview, where you want the reader to remember one idea. Use a long simple sentence with phrases in Task 1 to give several figures at once.",
                "**Speaking:** simple sentences are natural for the first, direct answer in Part 1 (“I'm a student at a university in Hanoi.”). Then add a reason or example with a second clause.",
                "**Do not** write only simple sentences. A paragraph of short simple sentences sounds like Band 5 (“Plastic is cheap. People use it a lot. It pollutes the sea.”).",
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
                ["In my city have many parks.", "My city has many parks. / There are many parks in my city.", "Every clause needs a subject. Vietnamese can drop it; English cannot."],
                ["The number of tourists it increased.", "The number of tourists increased.", "Do not repeat the subject with a pronoun."],
                ["The government should to ban plastic.", "The government should ban plastic.", "Modal + bare verb, no to."],
                ["Rising sharply in 2010.", "Sales rose sharply in 2010.", "-ing alone is not a finite verb: this is a fragment."],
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
              id: "11.1",
              title: "Find the finite verbs",
              instr: "Write the finite verb(s) in each sentence. Then say whether the sentence is simple (one clause) or not.",
              items: [
                "Over the next decade, coal consumption fell steadily, reaching its lowest point in 2020.",
                "Children who read every day develop a wider vocabulary.",
                "Cheap flights have made foreign travel affordable for millions of families.",
                "Japan and Nigeria both gained 16 years.",
                "The figure for India, having remained almost flat for a decade, began to rise in 2008.",
              ],
              answers: [
                "fell · simple (reaching is non-finite)",
                "read, develop · not simple (who read every day is a relative clause)",
                "have made · simple",
                "gained · simple (compound subject)",
                "began · simple (having remained is non-finite)",
              ],
            },
            {
              k: "exercise",
              id: "11.2",
              title: "Fix the sentence",
              instr: "Each sentence has a missing or extra subject, or no finite verb. Correct it.",
              items: [
                "In Vietnam have a lot of motorbikes.",
                "My father he works in a bank.",
                "A significant rise in the number of students.",
                "Is very important to protect endangered animals.",
              ],
              answers: [
                "In Vietnam there are a lot of motorbikes. / Vietnam has a lot of motorbikes.",
                "My father works in a bank.",
                "There was a significant rise in the number of students.",
                "It is very important to protect endangered animals.",
              ],
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------------------------------
    {
      code: "G-27",
      title: "Compound sentences",
      kicker: "Sentence grammar · Writing and Speaking",
      topic: "Sentence types",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Join each pair of sentences into one sentence, without changing the meaning." },
            {
              k: "bullets",
              items: [
                "1. In 1970, most people worked in agriculture. By 2020 the services sector employed the majority of workers.",
                "2. This struggle is not an obstacle to education. It is education.",
              ],
            },
            { k: "p", text: "Compare your answers with the Band 9 versions in the diagrams below." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **compound sentence** has **two or more independent clauses** and **no dependent clause**. The clauses are equal: each could stand alone." },
            { k: "p", text: "Join them in one of three ways: a **comma + coordinating conjunction**, a **semicolon**, or a **colon** (when the second clause explains the first)." },
            { k: "p", text: "There are seven coordinating conjunctions. Remember them as **FANBOYS**: **f**or, **a**nd, **n**or, **b**ut, **o**r, **y**et, **s**o. In IELTS, the most useful are **and**, **but**, **yet**, **so** and **or**." },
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
                ["Clause, and clause.", "Gas rose and then fell, [[and]] nuclear power changed little.", "Adds a second fact."],
                ["Clause, but / yet clause.", "In 1970, most people worked in agriculture, [[but]] by 2020 the services sector employed the majority of workers.", "Contrast. Yet is more formal and stresses surprise."],
                ["Clause, so clause.", "The sun in Vietnam is really fierce, [[so]] I prefer going early in the morning.", "Result. Very common in Speaking."],
                ["Clause, or clause.", "Governments must act now, [[or]] the damage will be permanent.", "Alternative or warning."],
                ["Clause; clause.", "This struggle is not an obstacle to education[[;]] it is education.", "Two closely linked ideas, often a contrast or a restatement."],
                ["Clause: clause.", "India's trajectory was different[[:]] connection levels were negligible until 2008.", "The second clause explains or gives details of the first."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Sentence diagrams from the Band 9 models",
          sub: "Blue = independent clause; yellow = coordinating conjunction",
          body: [
            {
              k: "parse",
              items: [
                {
                  code: "T1-10",
                  where: "B",
                  type: "Compound",
                  segs: [["ind", "In 1970, most people worked in agriculture"], ["punct", ", "], ["conj", "but"], ["plain", " "], ["ind", "by 2020 the services sector employed the majority of workers"], ["plain", "."]],
                  note: "Two time phrases (**In 1970**, **by 2020**) at the start of each clause make the contrast easy to follow.",
                },
                {
                  code: "T1-06",
                  where: "B",
                  type: "Compound",
                  segs: [["ind", "Gas rose and then fell"], ["punct", ", "], ["conj", "and"], ["plain", " "], ["ind", "nuclear power changed little"], ["plain", "."]],
                  note: "The first **and** joins two verbs inside one clause (no comma). The second **and** joins two clauses (comma before it).",
                },
                {
                  code: "T2-10",
                  where: "B",
                  type: "Compound",
                  segs: [["ind", "This struggle is not an obstacle to education"], ["punct", "; "], ["ind", "it is education"], ["plain", "."]],
                  note: "A semicolon with no conjunction gives a sharp, memorable contrast. This works best when both clauses are short.",
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Punctuation",
          body: [
            {
              k: "table",
              head: ["Rule", "Correct", "Wrong"],
              rows: [
                ["Put a comma before FANBOYS when it joins two clauses.", "Prices rose, but demand stayed high.", "Prices rose but, demand stayed high."],
                ["No comma when and/but joins two verbs with one subject.", "Prices rose and then fell.", "Prices rose, and then fell. (not wrong, but unnecessary)"],
                ["A comma alone cannot join two clauses.", "Prices rose; demand fell.", "Prices rose, demand fell. (comma splice)"],
                ["However, therefore and moreover are not conjunctions: use a semicolon or a full stop before them.", "Prices rose; however, demand stayed high.", "Prices rose, however demand stayed high."],
                ["After a semicolon, use a small letter.", "It is cheap; it is also fast.", "It is cheap; It is also fast."],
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
                ["Online learning is convenient, it is also cheap.", "Online learning is convenient, and it is also cheap. / Online learning is convenient; it is also cheap.", "Comma splice: a comma cannot join two clauses on its own."],
                ["The rate fell sharply however it recovered later.", "The rate fell sharply; however, it recovered later.", "Run-on sentence. However needs a semicolon or full stop before it and a comma after it."],
                ["Although it is expensive, but many people buy it.", "Although it is expensive, many people buy it. / It is expensive, but many people buy it.", "Use although or but, never both (Vietnamese tuy … nhưng)."],
                ["Because of the cost so many families cannot afford it.", "Because of the cost, many families cannot afford it.", "Use because (of) or so, never both (Vietnamese vì … nên)."],
                ["And the second reason is time.", "The second reason is time.", "Starting every sentence with And sounds spoken. In essays, use it rarely."],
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
              id: "11.3",
              title: "Join the clauses",
              instr: "Join each pair with the conjunction in brackets, or with a semicolon. Add commas where needed.",
              items: [
                "Car ownership doubled. Bus use fell by half. (while not allowed: use a FANBOYS word)",
                "The tax would raise money. It would also change behaviour. (semicolon)",
                "The building is old. It is still used every day. (yet)",
                "Housing in the capital is expensive. Many young people commute from nearby towns. (so)",
                "Students can study abroad. They can take an online degree at home. (or)",
              ],
              answers: [
                "Car ownership doubled, and / but bus use fell by half.",
                "The tax would raise money; it would also change behaviour.",
                "The building is old, yet it is still used every day.",
                "Housing in the capital is expensive, so many young people commute from nearby towns.",
                "Students can study abroad, or they can take an online degree at home.",
              ],
            },
            {
              k: "exercise",
              id: "11.4",
              title: "Correct the punctuation",
              instr: "Some sentences are correct. Correct the others.",
              items: [
                "Exports rose steadily, imports remained stable.",
                "The museum is free, so it attracts many students.",
                "Many people work from home, therefore traffic has fallen.",
                "The figure peaked in 2015 and then declined.",
                "Although public transport is cheap, but few people use it.",
              ],
              answers: [
                "Exports rose steadily, but / while imports remained stable. (or: steadily; imports …)",
                "Correct.",
                "Many people work from home; therefore, traffic has fallen.",
                "Correct (one clause with two verbs: no comma needed).",
                "Although public transport is cheap, few people use it.",
              ],
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------------------------------
    {
      code: "G-28",
      title: "Complex sentences",
      kicker: "Sentence grammar · Writing and Speaking",
      topic: "Sentence types",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Underline the clause in each sentence that **cannot** stand alone." },
            {
              k: "bullets",
              items: [
                "1. Because the child trusts the character, they accept the message completely.",
                "2. Problems come when change is forced from outside or driven only by money.",
                "3. To be honest, I didn't take it very seriously at first, because we get storms every year.",
              ],
            },
            { k: "p", text: "Answers: 1 **Because the child trusts the character**; 2 **when change is forced from outside or driven only by money**; 3 **because we get storms every year**." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **complex sentence** has **one independent clause** and **at least one dependent clause**. The dependent clause gives a reason, a condition, a time, a contrast, or more information about a noun." },
            { k: "p", text: "Dependent clauses come in three kinds. This unit gives an overview; each kind has its own chapter later in the book." },
            {
              k: "table",
              head: ["Kind", "Begins with", "Example", "Chapter"],
              rows: [
                ["Adverbial clause", "because, although, while, when, if, unless, as, since, so that, whereas", "[[Although I believe such a tax can be a useful tool]], I do not think it is the best way.", "14, 15"],
                ["Relative clause", "who, which, that, whose, where, when", "the age [[at which citizens can retire]]", "13"],
                ["Noun clause", "that, what, whether, how, why", "I do not think [[(that) it is the best way]].", "16"],
              ],
            },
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
                ["Dependent clause, independent clause.", "[[Because the child trusts the character]], they accept the message completely.", "Puts the reason or condition first. Comma after it."],
                ["Independent clause + dependent clause.", "Problems come [[when change is forced from outside]].", "Puts the main idea first. Usually no comma."],
                ["Independent clause, whereas / while + clause.", "Sweden led throughout, [[whereas India stayed far behind]].", "Contrast clauses after the main clause take a comma."],
                ["Noun + relative clause", "the figure rose in India, [[where connection levels had been negligible]]", "Adds information about a noun or a place."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Sentence diagrams from the Band 9 models",
          sub: "Blue = independent clause; green = dependent clause",
          body: [
            {
              k: "parse",
              items: [
                {
                  code: "T2-21",
                  where: "A",
                  type: "Complex",
                  segs: [["dep", "Because the child trusts the character"], ["punct", ", "], ["ind", "they accept the message completely"], ["plain", "."]],
                  note: "The reason comes first, so a comma separates it from the main clause.",
                },
                {
                  code: "T2-14",
                  where: "A",
                  type: "Complex",
                  segs: [["dep", "Although I believe such a tax can be a useful tool"], ["punct", ", "], ["ind", "I do not think it is the best way to make a population healthier"], ["plain", "."]],
                  note: "The classic Task 2 position sentence: concede with **Although**, then state your own view in the main clause. Notice the noun clauses inside each part (**[that] such a tax can be …**, **[that] it is the best way …**).",
                },
                {
                  code: "P2-44",
                  where: "A",
                  type: "Complex",
                  segs: [["phrase", "To be honest"], ["plain", ", "], ["ind", "I didn't take it very seriously at first"], ["punct", ", "], ["dep", "because we get storms every year"], ["plain", "."]],
                  note: "In Speaking, the reason usually comes after the main clause, just as people say it.",
                },
                {
                  code: "T1-02",
                  where: "A",
                  type: "Complex",
                  segs: [["ind", "Sweden's figure climbed steeply to 84% by 2008"], ["punct", ", "], ["dep", "after which growth slowed as it approached saturation"], ["plain", ", "], ["phrase", "finishing at 97%"], ["plain", "."]],
                  note: "**after which** is a relative clause that refers to the whole time period. Inside it, **as it approached saturation** is a second dependent clause. The participle phrase **finishing at 97%** adds the final figure.",
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Punctuation: where the comma goes",
          body: [
            {
              k: "table",
              head: ["Pattern", "Comma?", "Example"],
              rows: [
                ["Dependent clause first", "Yes, after it", "If prices rise, demand falls."],
                ["Dependent clause second (because, when, if, until, unless)", "Usually no", "Demand falls if prices rise."],
                ["Contrast clause second (although, whereas, while = contrast)", "Yes, before it", "Demand fell, whereas supply rose."],
                ["Defining relative clause (who / that)", "No", "Students who work part-time …"],
                ["Non-defining relative clause (which / who)", "Yes, both sides", "Hanoi, which is the capital, …"],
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
                ["Because many people cannot afford houses.", "Many young people rent because they cannot afford houses.", "A dependent clause alone is a fragment. Attach it to a main clause."],
                ["Although the price is high. Many people buy it.", "Although the price is high, many people buy it.", "Join the two parts with a comma, not a full stop."],
                ["Despite it is expensive, people buy it.", "Although it is expensive, people buy it. / Despite the high price, people buy it.", "Despite + noun or -ing; although + clause."],
                ["The man which lives next door is a doctor.", "The man who lives next door is a doctor.", "Who for people, which for things."],
                ["Students, who work part-time, have less time to study.", "Students who work part-time have less time to study.", "Defining clause (only those students): no commas."],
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
              id: "11.5",
              title: "Make it complex",
              instr: "Join the two sentences with the word in brackets. Put the dependent clause first if the word is in bold, and add a comma where needed.",
              items: [
                "Fewer people smoke. Cigarettes are taxed heavily. (because)",
                "The city is very crowded. Many people still want to live there. (**although**)",
                "Children learn a language easily. They start before the age of ten. (**if**)",
                "Car use rose by 40%. Bus use fell by a quarter. (whereas)",
                "The museum attracts millions of visitors. It is free. (which, after museum)",
              ],
              answers: [
                "Fewer people smoke because cigarettes are taxed heavily.",
                "Although the city is very crowded, many people still want to live there.",
                "If children start before the age of ten, they learn a language easily.",
                "Car use rose by 40%, whereas bus use fell by a quarter.",
                "The museum, which is free, attracts millions of visitors.",
              ],
            },
            {
              k: "exercise",
              id: "11.6",
              title: "Fix the fragment",
              instr: "Each item is not a full sentence. Rewrite it as a complex sentence.",
              lines: true,
              items: [
                "Because the cost of living in cities is so high.",
                "Which is why many graduates move abroad.",
                "Although online courses are cheaper and more flexible.",
              ],
              answers: [
                "Many families leave the capital because the cost of living in cities is so high.",
                "Salaries at home are low, which is why many graduates move abroad.",
                "Although online courses are cheaper and more flexible, many students still prefer classroom learning.",
              ],
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------------------------------
    {
      code: "G-29",
      title: "Compound-complex sentences and sentence variety",
      kicker: "Sentence grammar · Writing and Speaking",
      topic: "Sentence types",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "This sentence comes from a Band 9 Speaking answer. How many independent clauses does it have? How many dependent clauses?" },
            { k: "p", text: "**My name is Nam, which literally means ‘south’, and my parents chose it simply because I was born in Ho Chi Minh City.**" },
            { k: "p", text: "Answer: two independent clauses (**My name is Nam**; **my parents chose it**) and two dependent clauses (**which literally means ‘south’**; **because I was born …**). See the diagram below." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **compound-complex sentence** has **at least two independent clauses** and **at least one dependent clause**. It combines the two methods: coordination (FANBOYS, semicolon) and subordination (because, which, if …)." },
            { k: "p", text: "Use these sentences when two connected ideas each need a reason, a condition or extra detail. Do not use them in every sentence: they need careful punctuation, and two in a row are hard to read." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Sentence diagrams from the Band 9 models",
          sub: "Blue = independent clause; green = dependent clause; yellow = conjunction",
          body: [
            {
              k: "parse",
              items: [
                {
                  code: "P1-03",
                  where: "Q1B",
                  type: "Compound-complex",
                  segs: [["ind", "My name is Nam"], ["plain", ", "], ["dep", "which literally means 'south'"], ["punct", ", "], ["conj", "and"], ["plain", " "], ["ind", "my parents chose it simply"], ["plain", " "], ["dep", "because I was born in Ho Chi Minh City"], ["plain", "."]],
                  note: "Each independent clause carries its own dependent clause: a fact with a comment, then an action with its reason.",
                },
                {
                  code: "T2-12",
                  where: "A",
                  type: "Compound-complex",
                  segs: [["dep", "If all zoos were closed"], ["punct", ", "], ["ind", "these breeding programmes would end"], ["punct", ", "], ["conj", "and"], ["plain", " "], ["ind", "for some of the rarest species, there would be no safety net left"], ["plain", "."]],
                  note: "One condition (**If all zoos were closed**) leads to two results, joined by **and**. The second result is the stronger one, so it comes last.",
                },
                {
                  code: "T2-02",
                  where: "A",
                  type: "Compound-complex",
                  segs: [["dep", "If she does"], ["plain", ", "], ["ind", "she will start her degree with a strong sense of direction"], ["punct", "; "], ["dep", "if she does not"], ["plain", ", "], ["ind", "she will have avoided a costly mistake"], ["plain", "."]],
                  note: "Two balanced halves joined by a semicolon. The repeated pattern (**if … ; if not …**) shows control and makes the argument easy to follow.",
                },
                {
                  code: "P1-49",
                  where: "Q1B",
                  type: "Compound-complex",
                  segs: [["ind", "The sun in Vietnam is really fierce"], ["punct", ", "], ["conj", "so"], ["plain", " "], ["ind", "I prefer going early in the morning"], ["plain", ", "], ["dep", "when the sand is cool and the beach is almost empty"], ["plain", "."]],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Sentence variety in a Band 9 paragraph",
          sub: "T1-02 · Model A: four sentences, three different types",
          body: [
            {
              k: "table",
              head: ["Sentence", "Type", "Why it works"],
              rows: [
                ["Italy and Mexico followed broadly similar upward paths.", "Simple", "A short topic sentence groups two countries."],
                ["Italian access rose by around 15 percentage points every four years until 2016 before easing to reach 88%, while the Mexican rate grew more than twelvefold to 62%.", "Complex", "The details, with a contrast clause (while …)."],
                ["India's trajectory was different: connection levels were negligible until 2008, at only 4%, but then roughly doubled in each subsequent interval, ending the period at 38%.", "Compound", "A short claim, then a colon and the evidence."],
              ],
            },
            { k: "p", text: "Notice that the writer never decides “now I will write a compound-complex sentence”. Each sentence type matches its job: short for a claim, longer for evidence and contrast. That is real range." },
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
                "**Task 1:** mix a simple overview sentence with complex sentences that compare (whereas, while) and compound sentences that report two changes (and, but).",
                "**Task 2:** aim for roughly one compound-complex sentence per body paragraph, usually where you explain a result or a condition. Keep topic sentences short.",
                "**Speaking:** complex sentences come naturally when you give reasons (because, so, which means). Don't plan long sentences in Speaking: one clause at a time, linked clearly, sounds more fluent.",
                "**Check:** every sentence you write must still have one clear main clause. If you cannot find it, split the sentence.",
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
                ["Many students study abroad, because they want a better job, they also want to experience a new culture.", "Many students study abroad because they want a better job, and they also want to experience a new culture.", "Comma splice inside a long sentence. Add and, or split it."],
                ["The government should invest in public transport which is cheaper and it reduces pollution and people will use it more.", "The government should invest in public transport, which is cheaper and less polluting. If services improve, more people will use it.", "Too many clauses chained with and. Split the sentence and choose clear links."],
                ["Although the population grew rapidly, but the number of houses rose slowly, so prices increased.", "Although the population grew rapidly, the number of houses rose slowly, so prices increased.", "Remove but after an although clause."],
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
              id: "11.7",
              title: "Name the type",
              instr: "Write S (simple), C (compound), CX (complex) or CC (compound-complex).",
              items: [
                "Overall, per capita emissions fell in the four industrialised nations but rose markedly in China and India.",
                "In 2010, 300 million printed books were sold, but this figure dropped by 60 million over the next six years.",
                "Although I agree that machines will take over a great deal of routine work, I disagree with both of these predictions.",
                "Not that many, to be honest, but I prefer it that way.",
                "If the money were redirected to anti-poaching patrols, far more animals would benefit, and zoos could focus on education.",
                "Sweden led throughout and was close to universal coverage by the end of the period, whereas India stayed far behind the other three.",
              ],
              answers: [
                "S (one subject, two verbs: fell … but rose)",
                "C",
                "CX",
                "C (spoken: the first part is a short form of “I don't have that many”)",
                "CC",
                "CX",
              ],
            },
            {
              k: "exercise",
              id: "11.8",
              title: "Rewrite with variety",
              instr: "This Band 5 paragraph uses only simple sentences. Rewrite it with at least one compound, one complex and one compound-complex sentence. A model answer is in the key.",
              lines: true,
              items: [
                "Many young people move to big cities. They want better jobs. Cities offer more opportunities. Living costs are very high there. Many of them share small flats. Some of them return home after a few years.",
              ],
              answers: [
                "Many young people move to big cities because they want better jobs. Cities certainly offer more opportunities, but living costs there are very high. As a result, many newcomers share small flats, and some return home after a few years when they realise that a higher salary does not always mean a better life.",
              ],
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
                { text: "Although I believe such a tax can be a useful tool, I do not think it is the best way to make a population healthier.", code: "T2-14 A" },
                { text: "If she does, she will start her degree with a strong sense of direction; if she does not, she will have avoided a costly mistake.", code: "T2-02 A" },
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
      sub: "Mixed practice from all four units",
      body: [
        {
          k: "exercise",
          id: "11.9",
          title: "Correct the sentences",
          instr: "Each sentence has one error with clauses or punctuation. Correct it.",
          items: [
            "The graph shows the number of tourists, it rose steadily.",
            "Although many people use cars but traffic is not a problem.",
            "Because public transport is cheap and reliable.",
            "Prices fell sharply in 2008 however they recovered by 2012.",
            "In my hometown have a famous pagoda.",
            "People who they live in cities have more choices.",
          ],
          answers: [
            "The graph shows the number of tourists, which rose steadily. (or: … tourists. It rose steadily.)",
            "Although many people use cars, traffic is not a problem.",
            "Many people use buses because public transport is cheap and reliable.",
            "Prices fell sharply in 2008; however, they recovered by 2012.",
            "My hometown has a famous pagoda. / There is a famous pagoda in my hometown.",
            "People who live in cities have more choices.",
          ],
        },
        {
          k: "exercise",
          id: "11.10",
          title: "Write your own",
          instr: "Write one sentence of each type about the topic: **Should university education be free?** Model answers are in the key.",
          lines: true,
          items: ["Simple:", "Compound:", "Complex:", "Compound-complex:"],
          answers: [
            "Free tuition would open university to talented students from poor families.",
            "Free tuition sounds fair, but someone still has to pay for it.",
            "If university were free, taxpayers who never studied would pay for those who did.",
            "Although free tuition helps poorer students, it is expensive for the state, and a system of loans repaid from future earnings may be fairer.",
          ],
        },
      ],
    },
  ],
};
