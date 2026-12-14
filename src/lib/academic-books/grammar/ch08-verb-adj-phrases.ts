/** Grammar book, Chapter 8: Verb, adjective and adverb phrases. */
import type { LangChapterBody } from "../types";

export const VERB_ADJ_PHRASES: LangChapterBody = {
  kicker: "Part C · Phrases",
  intro: [
    "A verb phrase is the main verb with everything that comes before it: auxiliaries, modals, not, and the particle of a phrasal verb. Adjective and adverb phrases are built the same way, around one adjective or adverb with words that grade it (too, enough, so, increasingly) and words that complete it (to + verb, that-clause, of + noun).",
    "G-19 shows how auxiliaries stack in a fixed order, how modal perfects (could have been prevented) let you talk about the past with judgement, and when phrasal verbs fit academic writing. G-20 covers too, enough, so … that and such … that, and the it is + adjective + to pattern that Band 9 writers use to open a topic.",
  ],
  covers: [
    "The order of auxiliaries: modal + have + been + being + main verb.",
    "Modal perfects: could have, should have, might have, must have, will have.",
    "Phrasal verbs: which ones suit academic writing and which to replace.",
    "Too … to, (not) … enough to, so … that, such (a) … that.",
    "Adjective phrases with complements: too important to ignore, increasingly common for … to.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-02", "T2-30", "T2-36", "T2-40", "T2-54", "T2-60", "T2-67", "T2-72", "T2-75", "T2-80", "T2-83", "T2-86", "T2-88", "T2-92"] },
    { label: "Speaking", codes: ["P1-10", "P1-16", "P1-42", "P1-47", "P2-05"] },
  ],
  units: [
    {
      code: "G-19",
      title: "Verb phrases: auxiliaries, modals and phrasal verbs",
      kicker: "Verb phrases · Writing and Speaking",
      topic: "Verb phrases",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Put the words in the right order: **“prevented / been / have / could”** · **“playing / been / have / they”** · **“avoided / have / will / she”**." },
            { k: "p", text: "Answers: diseases that **could have been prevented** (T2-36 · Model B); how long **they have been playing** (T2-72 · Model B); she **will have avoided** a costly mistake (T2-02 · Model A). The order of auxiliaries never changes: modal → have → be → main verb." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A verb phrase can have up to four auxiliaries, always in this order: **modal** (can, could, may, might, must, should, will, would) → **perfect have** → **progressive be** (+ -ing) → **passive be** (+ -ed). Each auxiliary decides the form of the word after it: a modal takes the base form (could **have**), have takes the past participle (have **been**), progressive be takes -ing, passive be takes the past participle." },
            { k: "p", text: "**Modal perfects** look back at the past with a judgement: **could have** + -ed (it was possible but did not happen), **should have** (it was right but did not happen), **must have** (I am sure it happened), **might/may have** (perhaps it happened), **will have** (it will be complete by a future point)." },
            { k: "p", text: "**Phrasal verbs** (verb + particle) are normal in speaking and acceptable in academic writing when there is no stiff one-word equivalent: look after, deal with, keep up with, set up, take up. Replace the informal ones in essays: put up with → tolerate, find out → discover, go up → rise, cut down on → reduce." },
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
                ["modal + base", "they [[may not understand]] how interest works", "Simple modal."],
                ["have + been + -ing", "how long they [[have been playing]]", "Present perfect progressive: duration up to now."],
                ["modal + have + -ed", "they [[may have fallen]] into debt", "Possible past."],
                ["modal + have + been + -ed", "diseases that [[could have been prevented]]", "Past possibility, passive."],
                ["will + have + -ed", "she [[will have avoided]] a costly mistake", "Complete before a future point."],
                ["verb + particle (+ object)", "[[keep up with]] demand, [[set up]] online shops", "Phrasal verb: the particle is part of the meaning."],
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
                { code: "T2-36", where: "B", quote: "Even in countries with excellent public health systems, millions of people develop diseases that could have been prevented by changes in their lifestyle.", mark: ["could have been prevented"], note: "Three auxiliaries: could (possible) + have (past) + been (passive)." },
                { code: "T2-30", where: "A", quote: "Many adults struggle with their own finances: they may not understand how interest on a loan works, or they may have fallen into credit card debt themselves.", mark: ["may not understand", "may have fallen"], note: "Present and past possibility side by side." },
                { code: "T2-40", where: "B", quote: "In many modern cities, free time does not mean playing outside with friends, as it might have done in the past; for many children it means hours in front of a screen.", mark: ["might have done"], note: "do replaces the verb mean, so the writer avoids repetition." },
                { code: "T2-02", where: "A", quote: "If she does, she will start her degree with a strong sense of direction; if she does not, she will have avoided a costly mistake.", mark: ["will have avoided"] },
                { code: "T2-83", where: "A", quote: "The most fundamental cause is that the supply of housing has failed to keep up with demand.", mark: ["has failed to keep up with"], note: "A phrasal verb that suits an essay: there is no neater one-word verb." },
                { code: "P1-10", where: "Q2B", quote: "There must have been tens of thousands of people there.", mark: ["must have been"], note: "Speaking: a confident guess about the past." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In T2-36 · Model B, **could have been prevented** carries an argument by itself: the diseases happened, they were preventable, and the cause was lifestyle. A Band 6 writer needs two sentences for this (“Many people get diseases. They can prevent them by changing their lifestyle.”) and loses the sense of a missed chance." },
            { k: "p", text: "Band 9 accuracy means these chains are always right: could **have been**, not could **had been** or could **be** prevented. Practise them until they are automatic, because examiners notice an error in a complex verb phrase more than in a simple one." },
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
                ["could had been prevented", "could have been prevented", "After a modal, always have, never had or has."],
                ["They should prevented it.", "They should have prevented it.", "Past criticism: should have + -ed."],
                ["I have been knowing him for years.", "I have known him for years.", "State verbs (know, believe, own) do not take -ing."],
                ["House prices went up a lot. (essay)", "House prices rose sharply.", "Use a one-word verb when a neutral one exists."],
                ["deal the problem, keep up demand", "deal with the problem, keep up with demand", "Keep every particle."],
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
              id: "8.1",
              title: "Modal perfects",
              instr: "Complete with could have, should have, must have or will have and the verb in brackets.",
              items: [
                "The road was wet, so it __ (rain) in the night.",
                "By 2030 the city __ (build) three new metro lines.",
                "The flood __ (be) avoided if the drains had been cleaned.",
                "You __ (tell) me you were coming. I would have cooked.",
                "Many of these deaths __ (prevent) with simple safety rules.",
              ],
              answers: ["must have rained", "will have built", "could have been", "should have told", "could have been prevented"],
            },
            {
              k: "exercise",
              id: "8.2",
              title: "Register",
              instr: "Replace the informal phrasal verb with a more academic verb.",
              items: [
                "Prices went up by 10%.",
                "Scientists found out that the drug was unsafe.",
                "We need to cut down on plastic.",
                "Many people cannot put up with the noise.",
                "The government brought in a new tax.",
              ],
              answers: ["rose", "discovered", "reduce", "tolerate", "introduced"],
            },
          ],
        },
      ],
    },
    {
      code: "G-20",
      title: "Adjective and adverb phrases: too, enough, so, such",
      kicker: "Adjective and adverb phrases · Writing and Speaking",
      topic: "Degree",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Join each pair with too, enough, so … that or such … that: **“The benefits are very significant. We cannot ignore them.”** · **“Clothes are very cheap. People throw them away without thought.”**" },
            { k: "p", text: "Model versions: the benefits are **too significant to ignore** (T2-54 · Model A); clothes are **so cheap that** they can be thrown away without thought (T2-88 · Model B)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**too + adjective/adverb (+ for someone) + to + verb** means more than is acceptable, so the action is impossible: too important to be left to personal choice. **adjective/adverb + enough + to + verb** means the right amount: mature **enough to** use them. Enough goes **after** an adjective or adverb but **before** a noun: old enough, enough money." },
            { k: "p", text: "**so + adjective/adverb + that-clause** and **such (a/an) + (adjective) + noun + that-clause** both give a result: so cheap that …, such a hassle that …. Use so before an adjective alone and such before a noun phrase." },
            { k: "p", text: "Adjectives can also take their own complements: **it is increasingly common for** families **to** spend …; **relevant to** society; **valuable for** most young people. These patterns let you open a paragraph with a judgement." },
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
                ["too + adj + to + verb", "[[too significant to ignore]]", "Excess: the action does not happen."],
                ["adj/adv + enough + to + verb", "[[mature enough to]] use them, [[long enough to]] get to know", "Sufficient degree."],
                ["enough + noun (+ to)", "[[enough to]] support their families", "Enough as a pronoun or before a noun."],
                ["so + adj/adv + that", "[[so quickly that]] skills may be out of date", "Result."],
                ["such (a) + adj + noun + that", "[[such a hassle that]] I don't bother", "Result with a noun phrase."],
                ["it is + adj + for sb + to + verb", "[[It is increasingly common for]] families [[to]] spend …", "A judgement opening a topic."],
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
                { code: "T2-36", where: "B", quote: "People who believe governments should be responsible argue that health is too important to be left to personal choice.", mark: ["too important to be left"], note: "too … to + passive infinitive." },
                { code: "T2-75", where: "A", quote: "People also move frequently, for new jobs or cheaper rent, so they rarely stay in one neighbourhood long enough to get to know their neighbours.", mark: ["long enough to get to know"] },
                { code: "T2-86", where: "A", quote: "Technology and automation are changing many industries so quickly that skills learned twenty years ago may now be out of date, and some jobs have disappeared altogether.", mark: ["so quickly that"] },
                { code: "T2-88", where: "B", quote: "When clothes are so cheap that they can be thrown away without thought, people lose respect for the skill and labour involved in making them.", mark: ["so cheap that"] },
                { code: "T2-87", where: "B", quote: "It is increasingly common for families to spend their evenings in the same room but in separate digital worlds.", mark: ["It is increasingly common for families to spend"], note: "An adjective phrase as the opening of an essay." },
                { code: "P1-16", where: "Q3B", quote: "Online, the colours often look completely different on the screen, and returning things can be such a hassle that I sometimes don't bother.", mark: ["such a hassle that"] },
                { code: "P1-47", where: "Q4B", quote: "Yes, but only if the child is old enough to understand that a pet isn't a toy.", mark: ["old enough to understand"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T2-54 · Model A ends a concession with “the benefits are **too significant to ignore**.” Five words turn a list of problems into a verdict. The structure is compact, it states the writer's position, and it is exactly right: too + adjective + to + verb, with no extra object (not “too significant to ignore them”)." },
            { k: "p", text: "This is what Band 9 range looks like in practice: not rare structures for their own sake, but the precise pattern for the job. Examiners also check for errors like “enough old”, “so a hassle” or “too … that”, which are common at Band 6 and 7." },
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
                ["He is enough old to vote.", "He is old enough to vote.", "enough after an adjective."],
                ["The benefits are too significant to ignore them.", "The benefits are too significant to ignore.", "The subject is already the object of ignore."],
                ["It was so a hassle that …", "It was such a hassle that …", "such before a noun phrase."],
                ["The film was too good that I watched it twice.", "The film was so good that I watched it twice.", "too has a negative result: too … to."],
                ["The water is too hot. (meaning very pleasant)", "The water is very warm.", "too means more than is acceptable."],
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
              id: "8.3",
              title: "Too, enough, so, such",
              instr: "Rewrite each pair as one sentence with the word in brackets.",
              items: [
                "The issue is very complex. One law cannot solve it. (too)",
                "Most students are not confident. They cannot speak in class. (enough)",
                "The traffic was very heavy. We missed the start. (so)",
                "It was a very difficult test. Half the class failed. (such)",
                "The town is quite large. It needs its own hospital. (enough)",
              ],
              answers: [
                "The issue is too complex to be solved by one law.",
                "Most students are not confident enough to speak in class.",
                "The traffic was so heavy that we missed the start.",
                "It was such a difficult test that half the class failed.",
                "The town is large enough to need its own hospital.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
  ],
};
