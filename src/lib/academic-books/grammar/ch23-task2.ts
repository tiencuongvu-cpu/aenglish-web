/** Grammar book, Chapter 23: Grammar for Task 2. */
import type { LangChapterBody } from "../types";

export const TASK2: LangChapterBody = {
  kicker: "Part F · Grammar in the test",
  intro: [
    "Task 2 is where Grammatical Range and Accuracy is won or lost. The Band 9 descriptor asks for a wide range of structures used with full flexibility and accuracy; the Band 7 descriptor already asks for a variety of complex structures and frequent error-free sentences. The step from 7 to 9 is not more difficult grammar. It is the right structure for each job, used every time without error.",
    "G-57 shows how the models state a position clearly and then limit it precisely, so that the claim is strong but never too strong. G-58 takes one Band 9 body paragraph sentence by sentence and shows how its grammar changes with what each sentence has to do.",
  ],
  covers: [
    "Stating a position: I believe, In my view, I largely agree, I disagree that …",
    "Hedging with verbs, adverbs and quantifiers: tend to, is likely to, arguably, largely, most, in many cases.",
    "Conditions that limit a claim: provided that, as long as, only if.",
    "Concession before the position: Although …, While …",
    "Sentence variety in a paragraph: matching the structure to the job of the sentence.",
    "A Band 9 checklist for a Task 2 paragraph.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-02", "T2-07", "T2-10", "T2-11", "T2-13", "T2-16", "T2-17", "T2-23", "T2-29"] },
  ],
  units: [
    {
      code: "G-57",
      title: "Stating and hedging a position",
      kicker: "Position and hedging · Writing Task 2",
      topic: "Task 2",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which sentence would an examiner trust more? **(a) People who are well rested always work faster.** **(b) People who are well rested tend to work faster and make fewer mistakes.**" },
            { k: "p", text: "**(b)**, from T2-16 · Model A. Always makes a claim that one counter-example destroys. **tend to** states the general pattern, which is all the argument needs. Hedging is not weakness; it is accuracy about how true a claim is." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**State the position once, clearly, in the introduction and the conclusion.** The models use a small set of frames: I believe (that) …, In my view, …, I agree that … but …, I largely agree with this view, I disagree that …. The verb after the frame carries the strength: should, must, would be a mistake." },
            { k: "p", text: "**Then hedge each supporting claim to the right strength.** Use a verb (tend to, is likely to, can, may), an adverb (largely, arguably, often, usually), a quantifier (most, many, the majority of, in many cases) or a condition (provided that, as long as, only if). One hedge per claim is enough; stacking them (it might possibly perhaps be) sounds unsure." },
            { k: "p", text: "**Do not hedge the position itself into nothing.** I think maybe it is partly good and partly bad is not a position. The models hedge the evidence and the scope (most single-use plastics, for the majority of young offenders) but keep the opinion clear." },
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
                ["I believe (that) + clause", "[[I believe]] governments should ban most single-use plastics", "Plain position"],
                ["I largely agree / partly agree", "[[I largely agree]] with this view", "Agreement with a limit"],
                ["Although I believe X, I disagree that Y", "[[Although I believe]] nuclear energy can play a useful role, [[I disagree that]] …", "Concession inside the position"],
                ["tend to + verb", "their prices [[tend to]] fall as demand grows", "General pattern"],
                ["be likely to + verb", "The profession [[is likely to]] change", "Probable future"],
                ["arguably + adjective", "[[arguably]] more realistic", "Strong but open claim"],
                ["provided that / as long as + clause", "[[provided that]] it is managed carefully", "Condition that limits the claim"],
                ["most / the majority of + noun", "for [[the majority of]] young offenders", "Limits the scope"],
              ],
            },
            {
              k: "table",
              head: ["Too strong", "Too weak", "Band 9"],
              rows: [
                ["Bans always work.", "Bans may maybe help a little.", "A ban is the only measure that changes behaviour quickly enough."],
                ["All graduates earn more.", "Some graduates might earn more.", "Graduates tend to earn considerably more."],
                ["Tourism destroys culture.", "Tourism is perhaps bad and good.", "Tourism can certainly distort local traditions, but …"],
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
                { code: "T2-11", where: "A", quote: "I largely agree with this view, as a ban is the only measure that changes behaviour quickly enough, although sensible exceptions will be needed.", mark: ["I largely agree", "although sensible exceptions will be needed"], note: "Position, reason and limit in one sentence." },
                { code: "T2-13", where: "A", quote: "Although I believe nuclear energy can play a useful role, I disagree that it is the only option, because renewable sources are now cheaper and much faster to build.", mark: ["Although I believe", "I disagree that"] },
                { code: "T2-13", where: "A", quote: "Since the world needs to cut emissions within the next few decades, energy sources that can be installed quickly are arguably more realistic than those that take a decade to start working.", mark: ["arguably"] },
                { code: "T2-23", where: "A", quote: "In my view, although tourism can certainly distort local traditions, its overall effect is more positive than negative, provided that it is managed carefully.", mark: ["can certainly", "provided that"], note: "can certainly concedes a real point; provided that sets the condition for the writer's view." },
                { code: "T2-10", where: "A", quote: "A rule that cannot be enforced fairly tends to punish the unlucky rather than the dishonest.", mark: ["tends to"] },
                { code: "T2-07", where: "A", quote: "The profession is likely to change, in other words, rather than disappear.", mark: ["is likely to"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T2-11 · Model A does not say “I agree”; it says **I largely agree**, and the end of the same sentence explains the limit: although sensible exceptions will be needed. The reader knows from the first paragraph exactly how far the writer goes. That precision is what the Task Response descriptor calls “a fully developed position”, and it is produced by grammar: an adverb, a reason clause and a concession clause." },
            { k: "p", text: "Band 6 and 7 essays tend to hedge too little in the body (always, everyone, never) and too much in the position (it depends). Band 9 essays do the opposite." },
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
                ["In my opinion, I think that …", "In my view, … / I believe that …", "One frame, not two."],
                ["People tend to working faster.", "People tend to work faster.", "tend to + base verb."],
                ["It is likely that prices will probably rise.", "Prices are likely to rise.", "One hedge is enough."],
                ["Although I agree, but …", "Although I agree, … / I agree, but …", "although and but together."],
                ["provided that it will be managed carefully", "provided that it is managed carefully", "Present tense after provided that, as after if."],
                ["Everyone knows that …", "It is widely accepted that … / Most people accept that …", "Overgeneralisation."],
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
              id: "23.1",
              title: "Fix the strength",
              instr: "Rewrite each claim so that it is accurate: hedge the overstatements and make the vague position clear.",
              items: [
                "Students who study abroad always become more independent.",
                "Online shopping will destroy all small shops.",
                "I think maybe working from home is good and bad.",
                "Taxes on sugar never change what people eat.",
              ],
              answers: [
                "Students who study abroad tend to become more independent.",
                "Online shopping is likely to force many small shops to close.",
                "I believe working from home benefits most employees, provided that they have a suitable place to work.",
                "Taxes on sugar alone rarely change what people eat.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-58",
      title: "Building a paragraph with sentence variety",
      kicker: "Sentence variety · Writing Task 2",
      topic: "Task 2",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Many students try to show range by making every sentence long and complex. Read the first two sentences of a body paragraph in T2-16 · Model B: **“The most persuasive argument is that working longer does not mean achieving more. When people know they have only four days to complete their work, they tend to plan more carefully, avoid distractions and refuse tasks that add little value.”** Why is the first sentence short?" },
            { k: "p", text: "Because its job is to state the point. The second sentence explains it, so it needs a time clause and a list of three verbs. Variety comes from matching the structure to the job, not from making everything complex." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A Band 9 body paragraph usually moves through four jobs: **point** (a clear, often short sentence), **explanation** (complex: when, because, so that), **evidence or example** (a longer sentence with a relative clause, a list or a concrete case), and **extension or link** (a result, a second benefit, or a sentence that ties the point back to the question)." },
            { k: "p", text: "Each job pulls toward particular grammar (Chapters 11 to 15): a noun clause or a simple sentence for the point; adverbial clauses for the explanation; relative clauses, participles and examples for the evidence; which, so and conditionals for the extension. The variety in the paragraph follows from the thinking." },
            { k: "p", text: "Check the paragraph aloud. If three sentences in a row begin with the subject and a main verb, or three in a row begin with a linker, change one. If one sentence runs past about 40 words, split it." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "One Band 9 paragraph, sentence by sentence",
          body: [
            {
              k: "table",
              head: ["Job", "Structure", "From T2-16 · Model B"],
              rows: [
                ["Point", "Simple sentence with a noun clause (that …)", "The most persuasive argument is that working longer does not mean achieving more."],
                ["Explanation", "Time clause (When …) + main clause with three verbs", "When people know they have only four days …, they tend to plan …, avoid … and refuse …"],
                ["Evidence", "Reported finding (have found that) + because clause + relative clauses", "Studies of companies that have tried a shorter week have found that …"],
                ["Extension", "Colon + relative clause of result (which saves …)", "Employers would also gain in other ways: staff who feel trusted are less likely to resign, which saves …"],
                ["Answer to an objection", "Example (such as hospitals) + so + conditional would", "Even services that never close, such as hospitals, already organise their staff in shifts, so they could move to four-day rotas …"],
              ],
            },
            {
              k: "cites",
              items: [
                { code: "T2-16", where: "B", quote: "The most persuasive argument is that working longer does not mean achieving more.", mark: ["is that"], note: "Point: short, with the idea in a noun clause." },
                { code: "T2-16", where: "B", quote: "When people know they have only four days to complete their work, they tend to plan more carefully, avoid distractions and refuse tasks that add little value.", mark: ["When", "plan more carefully, avoid distractions and refuse tasks"], note: "Explanation: adverbial clause and a parallel list (G-45)." },
                { code: "T2-16", where: "B", quote: "Employers would also gain in other ways: staff who feel trusted are less likely to resign, which saves the considerable cost of recruiting and training replacements.", mark: ["who feel trusted", "which saves"], note: "Extension: a colon introduces the detail; which adds the result." },
                { code: "T2-29", where: "A", quote: "However, this argument overlooks how much society as a whole depends on graduates.", mark: ["how much society as a whole depends on graduates"], note: "A turning point in another model: short sentence, wh- noun clause." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Count the sentence openings in the T2-16 · Model B paragraph: a noun phrase (The most persuasive argument), a clause (When people know …), a noun phrase with a relative clause (Studies of companies that …), a subject with also (Employers would also gain), and Even + noun phrase. Only one sentence starts with a linker. The paragraph is linked by its ideas and its reference words, so it does not need Firstly, Moreover, Furthermore." },
            { k: "p", text: "This is what the Band 9 descriptor means by a wide range of structures “used with full flexibility”: the writer chooses the structure for the sentence's job, not to show off." },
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
                ["Every sentence 35 words with three clauses.", "Short point, longer explanation and evidence.", "Variety, not length."],
                ["Firstly, … Moreover, … Furthermore, … In addition, …", "One or two linkers; reference words for the rest.", "Mechanical cohesion."],
                ["A point that only appears in the last sentence.", "Point first.", "The reader needs the claim before the support."],
                ["Which saves money. (as a sentence)", "…, which saves money.", "A relative clause is not a sentence."],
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
              id: "23.2",
              title: "Build a paragraph",
              instr: "Write a body paragraph for “Cities should make public transport free.” Use the four jobs: a short point, a when or because explanation, an example with a relative clause, and an extension with which or so.",
              items: [
                "Point:",
                "Explanation:",
                "Evidence or example:",
                "Extension:",
              ],
              answers: [
                "The strongest argument for free transport is that it changes how people travel.",
                "When a journey costs nothing, many people who would otherwise drive choose the bus or the metro instead.",
                "Cities that have removed fares, such as Tallinn in Estonia, have reported more passengers on their buses and trams.",
                "Fewer cars would mean less congestion and cleaner air, which would benefit even those who still need to drive.",
              ],
              lines: true,
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Band 9 checklist for a Task 2 paragraph",
          body: [
            {
              k: "bullets",
              items: [
                "The first sentence states the point; it can be short.",
                "At least one adverbial clause explains why or when.",
                "The evidence has a concrete example, often with a relative clause.",
                "No more than one or two sentences begin with a linker.",
                "Every claim is hedged to the right strength; the position is not.",
                "Read it aloud: no sentence runs past about 40 words.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
