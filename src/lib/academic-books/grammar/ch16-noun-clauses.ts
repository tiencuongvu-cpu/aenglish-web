/** Grammar book, Chapter 16: Noun clauses and reporting. */
import type { LangChapterBody } from "../types";

export const NOUN_CLAUSES: LangChapterBody = {
  kicker: "Part D · Sentences",
  intro: [
    "A noun clause does the job of a noun: it can be the subject, the object or the complement of a sentence. Task 2 is built on them. The question you answer is often a noun clause (Whether university education should be paid for by the state …), every paragraph's main point is often a noun clause (The central weakness of exams is that they measure performance on one day), and every view you report is one (others argue that prison is not the most effective way …).",
    "G-38 covers the three kinds of noun clause: that-clauses, wh-clauses and whether-clauses. G-39 covers reporting views: the verbs and impersonal patterns that Band 9 writers use to present other people's opinions accurately and to show how far they agree.",
  ],
  covers: [
    "That-clauses as object and complement: The problem is that …",
    "Wh-clauses and whether-clauses as subject: How teachers should be paid is …",
    "Statement word order inside a noun clause.",
    "Reporting verbs: argue, claim, maintain, point out, acknowledge, insist.",
    "Impersonal reporting: It is often argued that …; X is thought to …",
    "Choosing a reporting verb that shows your attitude.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-01", "T2-02", "T2-04", "T2-05", "T2-06", "T2-08", "T2-20", "T2-22", "T2-23", "T2-25", "T2-29", "T2-30", "T2-31", "T2-34", "T2-36", "T2-38", "T2-39", "T2-40", "T2-41"] },
    { label: "Speaking", codes: ["P1-21", "P1-33", "P1-35"] },
  ],
  units: [
    {
      code: "G-38",
      title: "That-clauses, wh-clauses and whether",
      kicker: "Noun clauses · Writing Task 2",
      topic: "Noun clauses",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Find the noun clause and say whether it is the subject, object or complement: **“The central weakness of exams is that they measure performance on one day rather than ability over time.”** · **“How children should spend their free time is a common source of debate among parents.”**" },
            { k: "p", text: "Answers: **that they measure performance on one day …** is the complement of is (T2-05 · Model B). **How children should spend their free time** is the subject of is (T2-40 · Model B). Each clause takes the place of a noun: The weakness is **this fact**; **This question** is a source of debate." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **that-clause** reports a statement. As an object (argue that …, believe that …) **that** can be left out in speech, but keep it in writing. As a complement after be (The problem is **that** …), **that** is never left out. As a subject, it is formal and heavy (That fees discourage poor students is clear), so English usually moves it to the end with **it**: It is clear that fees discourage poor students." },
            { k: "p", text: "A **wh-clause** (what, how, why, where, who) or **whether-clause** reports a question. It uses **statement word order** (how teachers **should be** paid, not how should teachers be paid). As the subject of a sentence, it is a strong way to introduce a Task 2 topic: Whether success is earned through effort … is a question that touches on deep beliefs about fairness." },
            { k: "p", text: "Use **whether**, not if, at the start of a sentence, after a preposition (the question **of whether**), and before or not." },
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
                ["The + noun + is + that-clause", "The greatest benefit … [[is that]] it helps students choose …", "Topic sentence: name the point, then state it."],
                ["Wh-clause + is + noun phrase", "[[How teachers should be paid]] is a controversial issue.", "Essay opening."],
                ["Whether-clause + is + noun phrase", "[[Whether university education should be paid for by the state …]] is a question that divides opinion.", "Essay opening for a two-sided question."],
                ["What-clause + is + noun phrase", "[[What would make a difference]] is a political decision …", "Focus (see G-42)."],
                ["It is + adj + that-clause", "[[It is clear that]] …", "Extraposition: the heavy clause goes last."],
                ["noun + of + whether / wh-", "the question [[of whether]] our character comes from our genes", "whether after a preposition."],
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
                { code: "T2-02", where: "A", quote: "The greatest benefit of a gap year is that it helps students choose their studies more wisely.", mark: ["is that it helps students choose their studies more wisely"] },
                { code: "T2-04", where: "B", quote: "My second concern is that compulsion undermines the very benefit the policy aims to achieve.", mark: ["is that compulsion undermines the very benefit the policy aims to achieve"] },
                { code: "T2-29", where: "A", quote: "Whether university education should be paid for by the state or by students themselves is a question that divides opinion.", mark: ["Whether university education should be paid for by the state or by students themselves"], note: "A long subject clause: the reader waits for is, so the topic is stated with weight." },
                { code: "T2-38", where: "B", quote: "How teachers should be paid is a controversial issue.", mark: ["How teachers should be paid"] },
                { code: "T2-01", where: "B", quote: "The main problem with the proposal is that it assumes keyboards are always available, which is far from true.", mark: ["is that it assumes keyboards are always available"], note: "A that-clause inside a that-clause (assumes (that) keyboards are …)." },
                { code: "T2-41", where: "A", quote: "The question of whether our character comes from our genes or from the way we are raised has been debated for centuries.", mark: ["of whether our character comes from our genes or from the way we are raised"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "The models use “The + noun + is that …” to open body paragraphs again and again: The greatest benefit … is that; The first problem is that; My second concern is that; The central weakness of exams is that. The noun (benefit, problem, concern, weakness) labels the point and the that-clause states it. The examiner sees the paragraph's job in the first five words, which is what the Band 9 descriptor calls skilfully managed paragraphing." },
            { k: "p", text: "Range comes from the variety of nouns, not the structure: benefit, strength, advantage, drawback, weakness, concern, problem, reason, argument, danger, risk. Keep a list and avoid using the same one twice in an essay." },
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
                ["The problem is the fees are too high.", "The problem is that the fees are too high.", "Keep that after be in writing."],
                ["How should teachers be paid is a controversial issue.", "How teachers should be paid is a controversial issue.", "Statement order in a noun clause."],
                ["If university should be free is debated.", "Whether university should be free is debated.", "whether at the start of a sentence."],
                ["The reason is because prices are high.", "The reason is that prices are high.", "reason is that, not reason is because."],
                ["What I want to say that education matters.", "What I want to say is that education matters.", "A what-clause needs its own verb (is)."],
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
              id: "16.1",
              title: "Topic sentences",
              instr: "Write a topic sentence with The + noun + is that …, using the idea given.",
              items: [
                "advantage / online learning / students can study at their own pace",
                "drawback / remote work / people feel isolated",
                "main reason / people move to cities / there are more jobs",
                "greatest danger / fake news / it weakens trust in reliable sources",
              ],
              answers: [
                "The main advantage of online learning is that students can study at their own pace.",
                "The biggest drawback of remote work is that people may feel isolated.",
                "The main reason why people move to cities is that there are more jobs.",
                "The greatest danger of fake news is that it weakens trust in reliable sources.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-39",
      title: "Reporting views: it is argued that, some claim that",
      kicker: "Reporting · Writing Task 2",
      topic: "Reporting views",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which verb shows that the writer does not fully accept the view? **“Others maintain that face-to-face teaching is always the better option.”** · **“Supporters of tourism point out that it brings money that can be spent on preserving heritage.”**" },
            { k: "p", text: "**maintain** (T2-31 · Model B) reports a firm view without the writer accepting it; the word **always** also signals that the view is too strong. **point out** (T2-23 · Model B) presents the view as a fact the writer accepts. The reporting verb is where the writer's attitude begins." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "Task 2 questions often ask you to discuss two views. Report each view with a **reporting verb + that-clause**, and choose the verb for its attitude: neutral (**argue, believe, say, suggest**), strong (**claim, insist, maintain**: the writer may disagree), accepting (**point out, show, note, acknowledge**: the writer agrees it is true)." },
            { k: "p", text: "**Impersonal reporting** keeps the writer at a distance: **It is often argued that** …, **It is sometimes assumed that** … (passive with it). Or use the subject: Athletes **are often thought to deserve** their pay (passive + to-infinitive). These forms are useful in the introduction to paraphrase the question." },
            { k: "p", text: "The most common Task 2 frame is **Some argue that X, while others believe that Y**. Vary it: Those who emphasise personal responsibility point out that …; Supporters of … argue that …; Critics warn that …. Then give your own view with a different form (I believe …, In my view, …) so the reader can tell your position from the views you report." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Attitude", "Verbs", "Example"],
              rows: [
                ["Neutral", "argue, believe, say, suggest, feel", "Some argue that only governments can make a real difference."],
                ["Strong (writer may disagree)", "claim, insist, maintain, assume", "Others insist that classroom teaching is always superior."],
                ["Accepting (writer agrees it is true)", "point out, note, show, acknowledge, recognise", "Supporters point out that adult life is competitive."],
                ["Warning", "warn, fear, worry", "Critics warn that the plan will raise costs."],
                ["Impersonal", "It is often argued / assumed / claimed that …", "It is often assumed that the threat of prison is the strongest deterrent."],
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
                { code: "T2-36", where: "A", quote: "Those who emphasise personal responsibility point out that many of the most common health problems are linked to lifestyle.", mark: ["Those who emphasise personal responsibility", "point out that"], note: "The subject names the group by its view; point out accepts the fact." },
                { code: "T2-20", where: "B", quote: "It is often assumed that the threat of prison is the strongest way to deter crime.", mark: ["It is often assumed that"], note: "assumed tells the reader that the writer will question this." },
                { code: "T2-22", where: "B", quote: "It is often argued that the best way for wealthy countries to help poorer ones is to give them much more financial aid.", mark: ["It is often argued that"] },
                { code: "T2-34", where: "B", quote: "Some people believe this has made us more sociable, while others claim that it has left us more isolated than ever.", mark: ["Some people believe", "while others claim that"] },
                { code: "T2-31", where: "B", quote: "Others maintain that face-to-face teaching is always the better option.", mark: ["Others maintain that"] },
                { code: "P1-33", where: "Q4A", quote: "I'd say not before about twelve, and even then a basic phone for calls is probably enough.", mark: ["I'd say"], note: "Speaking: I'd say reports your own view softly." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In T2-20 · Model B the essay opens “It is often **assumed** that the threat of prison is the strongest way to deter crime.” The verb assumed already says that this belief is not proven, so the reader expects the writer to challenge it, and the essay does. The position is clear from the first line, which the Band 9 Task Response descriptor requires." },
            { k: "p", text: "Band 7 essays usually report every view with “some people think” and “other people think”. The grammar is correct but the writer's attitude is invisible until the conclusion. A Band 9 writer chooses the verb so that each reported view already shows how much weight it deserves." },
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
                ["Some people argue about that schools should …", "Some people argue that schools should …", "argue that, not argue about that."],
                ["It is argued by some people that …", "Some people argue that … / It is often argued that …", "Do not add by + agent to impersonal reporting."],
                ["People claim it is fact that …", "People claim that …", "claim already signals doubt; do not mix with fact."],
                ["Others suggest to ban cars.", "Others suggest banning cars. / Others suggest that cars should be banned.", "suggest + -ing or that-clause, never to."],
                ["Supporters point out that this is wrong (writer disagrees).", "Supporters claim that this is right.", "point out means the writer accepts the fact."],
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
              id: "16.2",
              title: "Choose the reporting verb",
              instr: "Choose the verb that matches the writer's attitude in brackets.",
              items: [
                "Critics (point out / claim) that the scheme has never been tested. (the writer agrees it is true)",
                "Some (insist / note) that technology has made us lonelier. (the writer doubts it)",
                "Many (argue / show) that tuition should be free. (neutral)",
                "It is often (assumed / shown) that older workers are slower. (the writer will challenge it)",
              ],
              answers: ["point out", "insist", "argue", "assumed"],
            },
            {
              k: "exercise",
              id: "16.3",
              title: "Paraphrase the question",
              instr: "Rewrite each question statement with an impersonal pattern.",
              items: [
                "Many people say that zoos are cruel.",
                "Some people believe that exams are the fairest way to assess students.",
                "People often think that city life is lonely.",
              ],
              answers: [
                "It is often argued that zoos are cruel.",
                "It is sometimes claimed that exams are the fairest way to assess students.",
                "City life is often thought to be lonely.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
  ],
};
