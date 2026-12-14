/** Grammar book, Chapter 9: Prepositional phrases. */
import type { LangChapterBody } from "../types";

export const PREP_PHRASES: LangChapterBody = {
  kicker: "Part C · Phrases",
  intro: [
    "A prepositional phrase is a preposition followed by its object: a noun phrase (in 2005), a pronoun (for them) or an -ing form (despite being surrounded). It never contains a finite verb, so it cannot stand alone, but it can add time, place, cause, contrast, comparison and condition to a sentence in two or three words.",
    "G-21 shows the two jobs a prepositional phrase does: describing a noun (a modifier) and describing a whole clause (an adverbial). It also covers the multi-word prepositions that Band 9 writers rely on: compared with, regardless of, rather than, thanks to, unlike.",
  ],
  covers: [
    "Prepositional phrases as noun modifiers and as adverbials.",
    "Fronting a phrase for cohesion and contrast, and the comma after it.",
    "Multi-word prepositions: compared with, regardless of, instead of, thanks to, unlike.",
    "Preposition + -ing: despite being, instead of reading, rather than banning.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-01", "T1-02", "T1-03", "T1-13"] },
    { label: "Writing Task 2", codes: ["T2-07", "T2-08", "T2-11", "T2-16", "T2-24", "T2-28", "T2-30", "T2-33", "T2-62", "T2-75", "T2-79", "T2-81"] },
  ],
  units: [
    {
      code: "G-21",
      title: "Prepositional phrases as modifiers and adverbials",
      kicker: "Prepositional phrases · Writing Task 1 and Task 2",
      topic: "Prepositional phrases",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Rewrite each clause as a short prepositional phrase at the start of the sentence: **“Although they are surrounded by people, many city dwellers report feeling lonely.”** · **“If a family does not use a language every day, it can disappear within two or three generations.”**" },
            { k: "p", text: "Model versions: “**Despite being surrounded by people**, many city dwellers report feeling lonely.” (T2-75 · Model B) · “**Without daily use in the family**, a language can disappear within two or three generations.” (T2-81 · Model B). The idea stays the same; the sentence is shorter and tighter." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A prepositional phrase after a **noun** works like an adjective and tells you which one or what kind: the loss **of young lives**, sources **of information**, food **from many countries**. A prepositional phrase that describes the **whole clause** works like an adverb: it says when, where, why, how, in spite of what, compared with what." },
            { k: "p", text: "Adverbial phrases can move. At the **start** of a sentence they link back to the previous sentence or set the frame (In 2005, … / Compared with the loss of young lives, …), and they take a comma unless they are very short. At the **end** they add detail. Choose the position that puts old information first and new information last." },
            { k: "p", text: "After a preposition, a verb must be an **-ing** form: despite **being**, instead of **reading**, rather than **banning**, without **realising**. Never “despite they are” or “instead of read”." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Meaning", "Prepositions", "Example from the models"],
              rows: [
                ["Contrast", "despite, in spite of, unlike", "Unlike newspapers and broadcasters, which employ editors …"],
                ["Comparison", "compared with, in contrast to", "Compared with plastic that remains in the sea …"],
                ["Cause", "thanks to, because of, due to, as a result of", "Thanks to artificial intelligence, …"],
                ["Alternative", "instead of, rather than", "Rather than banning them, parents can …"],
                ["Condition", "without, with, in the absence of", "Without daily use in the family, …"],
                ["Scope", "for many …, in terms of, beyond", "For many office-based jobs, …"],
                ["Not depending on", "regardless of, irrespective of", "… accessible to everyone, regardless of income."],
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
                  code: "T2-28",
                  where: "B",
                  type: "Fronted phrase",
                  segs: [["phrase", "Compared with the loss of young lives"], ["punct", ", "], ["ind", "these inconveniences are relatively minor."]],
                  note: "The phrase sets the scale first, so the main clause can give the judgement. **these inconveniences** links back to the previous sentence.",
                },
                {
                  code: "T2-75",
                  where: "B",
                  type: "Preposition + -ing",
                  segs: [["phrase", "Despite being surrounded by people"], ["punct", ", "], ["ind", "many city dwellers report feeling lonely."]],
                  note: "**being** after despite. The subject of being is the subject of the main clause (city dwellers).",
                },
                {
                  code: "T2-62",
                  where: "A",
                  type: "Phrase + relative clause",
                  segs: [["phrase", "Unlike newspapers and broadcasters, which employ editors to check facts before publishing"], ["punct", ", "], ["ind", "most social media posts are shared without any verification."]],
                  note: "A relative clause inside the prepositional phrase, then a second phrase at the end (**without any verification**).",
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
                { code: "T2-07", where: "A", quote: "Thanks to artificial intelligence, translation apps can now turn a page of text into another language in seconds.", mark: ["Thanks to artificial intelligence", "into another language", "in seconds"], note: "Three phrases: cause, result, time." },
                { code: "T2-08", where: "B", quote: "Rather than banning them, parents can use built-in controls to block certain apps, set daily time limits and keep phones out of bedrooms at night.", mark: ["Rather than banning them"], note: "rather than + -ing at the start, before the better alternative." },
                { code: "T2-24", where: "A", quote: "The main argument for free entry is that it makes culture accessible to everyone, regardless of income.", mark: ["for free entry", "regardless of income"] },
                { code: "T2-79", where: "A", quote: "Beyond such direct harm, fake news also weakens trust in reliable sources of information.", mark: ["Beyond such direct harm"], note: "A fronted phrase that moves the essay from one point to the next." },
                { code: "T1-02", where: "A", quote: "In 2000, almost half of Swedish households (48%) were already online, compared with 18% in Italy and just 5% and 1% in Mexico and India respectively.", mark: ["In 2000", "compared with 18% in Italy"], note: "Task 1: a comparison phrase at the end saves a second sentence." },
                { code: "T2-16", where: "A", quote: "For many office-based jobs, a shorter week has clear advantages.", mark: ["For many office-based jobs"], note: "A scope phrase limits the claim, which is a form of hedging." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In T2-11 · Model A the writer opens with “**Compared with plastic that remains in the sea for hundreds of years**, the inconvenience of carrying a water bottle seems a modest price to pay.” The long phrase sets the scale (centuries of pollution) before the main clause gives a small cost. The reader reaches the judgement already persuaded." },
            { k: "p", text: "This is cohesion and argument through grammar. Band 9 writing chooses where each phrase goes so that the sentence moves from what the reader knows to what is new. Band 7 writing tends to keep the same order every time: subject, verb, object, then a phrase at the end." },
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
                ["Despite they are busy, they volunteer.", "Despite being busy, they volunteer. / Although they are busy, …", "despite + noun or -ing, never a clause."],
                ["Instead of read the news, …", "Instead of reading the news, …", "-ing after every preposition."],
                ["Compare with last year, sales rose.", "Compared with last year, sales rose.", "The fixed form is compared with (or compared to)."],
                ["Regardless their income, …", "Regardless of their income, …", "Keep the of."],
                ["In the other hand, …", "On the other hand, …", "Fixed phrases have fixed prepositions."],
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
              id: "9.1",
              title: "Clause to phrase",
              instr: "Rewrite the first idea as a prepositional phrase. Use the word in brackets.",
              items: [
                "Although the weather was bad, the festival went ahead. (despite)",
                "Because the internet is fast, video calls are easy. (thanks to)",
                "If people do not have a car, they depend on buses. (without)",
                "City life is noisy, but village life is quiet. (unlike)",
                "Students should practise speaking. They should not only memorise answers. (rather than)",
              ],
              answers: [
                "Despite the bad weather, the festival went ahead.",
                "Thanks to fast internet, video calls are easy.",
                "Without a car, people depend on buses.",
                "Unlike city life, village life is quiet.",
                "Rather than only memorising answers, students should practise speaking.",
              ],
              lines: true,
            },
            {
              k: "exercise",
              id: "9.2",
              title: "Choose",
              instr: "Choose the correct option.",
              items: [
                "(Despite / Although) rising costs, the project continued.",
                "Healthcare should be free (regardless / regardless of) income.",
                "(Instead of / Instead) driving, he cycles to work.",
                "(Compared / Compared with) 2010, prices doubled.",
              ],
              answers: ["Despite", "regardless of", "Instead of", "Compared with"],
            },
          ],
        },
      ],
    },
  ],
};
