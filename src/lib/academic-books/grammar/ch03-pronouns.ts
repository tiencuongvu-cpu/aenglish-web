/** Grammar book, Chapter 3: Pronouns and reference. */
import type { LangChapterBody } from "../types";

export const PRONOUNS: LangChapterBody = {
  kicker: "Part B · Parts of speech",
  intro: [
    "Pronouns and reference words point back to something you have already said. Used well, they hold a paragraph together and save you from repeating the same noun. Used badly, they confuse the reader: “it” could mean three different things, “they” refers to a singular noun, or “this” points to nothing in particular. Coherence and Cohesion and Grammatical Range and Accuracy both reward clear reference.",
    "G-04 covers personal, possessive and reflexive pronouns, and the gender-neutral they. G-05 covers the reference words that academic writers use most: this, these, such, those who, the former and the latter.",
  ],
  covers: [
    "Subject, object, possessive and reflexive pronouns, and agreement with the noun they replace.",
    "they for a person whose gender is unknown or not relevant.",
    "each other and one another.",
    "this / these + noun: the clearest way to point back to an idea.",
    "such, those who, the former, the latter and respectively.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-57", "T1-79", "T1-86"] },
    { label: "Writing Task 2", codes: ["T2-07", "T2-08", "T2-11", "T2-14", "T2-17", "T2-32", "T2-33", "T2-34", "T2-56"] },
  ],
  units: [
    {
      code: "G-04",
      title: "Personal, possessive and reflexive pronouns",
      kicker: "Pronouns · Writing and Speaking",
      topic: "Pronouns",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Find the three errors: **“When a student fails an exam, he should not blame theirselves. Their parents should support him, and the school should help they.”**" },
            { k: "p", text: "Answers: **themselves** (theirselves does not exist); help **them** (object form); and the writer switches between he and their for the same student. Use **they / them / their / themselves** throughout for a person of unknown gender." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A pronoun must agree with the noun it replaces (its **antecedent**) in number: a singular noun takes it / he / she / they (for a person), a plural noun takes they. It must also be in the right **form**: subject (they), object (them), possessive determiner (their), possessive pronoun (theirs) or reflexive (themselves)." },
            { k: "p", text: "In modern academic English, **they / their** is the normal choice for one person whose gender is unknown or does not matter: “When someone speaks to another person in that person's own language, **they** show respect.” Avoid “he or she” repeated many times." },
            { k: "p", text: "Reflexive pronouns (myself, itself, themselves) are used when the subject and object are the same (the cycle repeats **itself**), or for emphasis (the bees **themselves**)." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Subject", "Object", "Possessive determiner", "Possessive pronoun", "Reflexive"],
              rows: [
                ["I", "me", "my", "mine", "myself"],
                ["you", "you", "your", "yours", "yourself / yourselves"],
                ["he / she / it", "him / her / it", "his / her / its", "his / hers / –", "himself / herself / itself"],
                ["we", "us", "our", "ours", "ourselves"],
                ["they", "them", "their", "theirs", "themselves"],
              ],
            },
            {
              k: "formula",
              rows: [
                ["Reflexive (same subject and object)", "the cycle repeats [[itself]]", "Not: repeats it."],
                ["Emphatic reflexive", "carried out by the bees [[themselves]]", "Stresses who did it."],
                ["each other / one another", "compete with [[one another]]", "Two-way action between people."],
                ["its (possessive) vs it's (it is)", "the company and [[its]] staff", "No apostrophe for the possessive."],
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
                  code: "T2-07",
                  where: "A",
                  quote: "When someone speaks to another person in that person's own language, they show respect and effort, and this builds a kind of trust that no app can create.",
                  mark: ["they show respect"],
                  note: "they refers to someone: gender-neutral singular they.",
                },
                {
                  code: "T1-86",
                  where: "A",
                  quote: "The first three take place naturally inside the hive and are carried out by the bees themselves, whereas the last five are performed by the beekeeper and end with jars of honey ready to be sold.",
                  mark: ["the bees themselves"],
                },
                {
                  code: "T2-34",
                  where: "A",
                  quote: "Families separated by migration can see and talk to each other every day through free video calls, and old friends who would once have lost contact can follow each other's lives for decades.",
                  mark: ["each other", "each other's lives"],
                },
                {
                  code: "T2-08",
                  where: "A",
                  quote: "When children reach fourteen, they are more mature and better able to manage their own screen time, and parents can then introduce a smartphone gradually, with clear rules.",
                  mark: ["they are more mature", "their own screen time"],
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
                "**Writing:** after two sentences with the same pronoun, check that the reader still knows what it refers to. If not, repeat the noun or use this + noun (Unit G-05).",
                "**Writing:** write about people in the plural where you can (Children … they …). It avoids the he/she problem and is natural for general statements.",
                "**Speaking:** pronoun errors are very noticeable in speech, especially he/she for the same person in a Part 2 story. Decide before you start, and keep it.",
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
                ["Each student should bring his book.", "Each student should bring their book. / Students should bring their books.", "Use they or a plural."],
                ["The government should do it by theirself.", "The government should do it itself.", "theirself does not exist; government takes itself (or themselves in British usage)."],
                ["The company increased it's profits.", "The company increased its profits.", "it's = it is."],
                ["My mother, she is a teacher.", "My mother is a teacher.", "Do not repeat the subject with a pronoun."],
                ["They love themselves (meaning: each other).", "They love each other.", "themselves = each person to himself or herself."],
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
              id: "3.1",
              title: "Pronouns",
              instr: "Choose the correct word.",
              items: [
                "If a child is bullied, (he / they) should tell an adult.",
                "The process repeats (it / itself) every year.",
                "The two companies compete with (each other / themselves).",
                "The museum has increased (its / it's / their) entry fee.",
                "The teachers marked the tests (theirselves / themselves).",
              ],
              answers: ["they", "itself", "each other", "its", "themselves"],
            },
          ],
        },
      ],
    },
    {
      code: "G-05",
      title: "Reference words: this, these, such, the former, the latter",
      kicker: "Reference · Writing Task 1 and Task 2",
      topic: "Reference words",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "What does **This** refer to? **“Many parents give their children smartphones at a young age. This is worrying.”** Now improve the second sentence so the reference is clear." },
            { k: "p", text: "Answer: This could mean the parents, the smartphones or the trend. Clearer: **“This trend is worrying.”** Adding a noun after this is the single best way to make reference clear." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**this / that / these / those + noun** points back to an idea from the previous sentence and names it: this approach, this concern, these risks, such a system. The noun you choose also summarises the idea, which is a powerful cohesion tool." },
            { k: "p", text: "**such (a) + noun** means “of this kind”: such a tax, such lessons. **those who** means “the people who”. **the former / the latter** refer to the first and second of two things just mentioned. **respectively** matches two lists in order." },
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
                ["This / These + summary noun", "[[These concerns]] are real, but they are manageable.", "Points back and names the idea."],
                ["This + verb (only when clear)", "[[This]] has led some people to predict …", "Fine when the last sentence had one idea."],
                ["such (a) + noun", "[[such a tax]], [[such lessons]]", "A thing of the kind just described."],
                ["those who + verb", "[[those who]] want to continue working", "The people who."],
                ["the former / the latter", "[[the latter]] being the highest in the table", "Second of two items."],
                ["A and B … X and Y respectively", "81.5 and 84.5 years [[respectively]]", "A goes with X, B with Y."],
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
                { code: "T2-11", where: "A", quote: "These concerns are real, but they are manageable.", mark: ["These concerns"], note: "Two short clauses: the reference opens the paragraph's turning point." },
                {
                  code: "T2-33",
                  where: "B",
                  quote: "This approach would keep the most valuable skills that history develops while freeing time for the subjects that most directly shape students' futures.",
                  mark: ["This approach"],
                },
                { code: "T2-14", where: "A", quote: "Although I believe such a tax can be a useful tool, I do not think it is the best way to make a population healthier.", mark: ["such a tax"] },
                {
                  code: "T2-17",
                  where: "B",
                  quote: "A better approach would be to keep the current retirement age but make it easier for those who want to continue working to do so, for instance through part-time contracts and tax benefits.",
                  mark: ["those who want to continue working", "to do so"],
                  note: "do so replaces continue working: substitution (Unit G-55).",
                },
                {
                  code: "T1-57",
                  where: "A",
                  quote: "The UK and Japan both spent around $5,000 per person, roughly 40% of the American figure, and achieved life expectancies of 81.5 and 84.5 years respectively, the latter being the highest in the table.",
                  mark: ["respectively", "the latter"],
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
            { k: "p", text: "In T2-11 · Model A the writer reports that opponents fear a plastic ban would raise costs and make daily life less convenient, then replies with “These concerns are real, but they are manageable.” The phrase **These concerns** does three jobs: it points back, it names what came before, and it signals that a counter-argument is coming. Band 9 writers choose a summary noun (concern, approach, risk, trend, view) instead of a bare this." },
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
                ["This is a problem. (after a long sentence with three ideas)", "This shortage is a problem.", "Add a noun so the reader knows which idea."],
                ["These problem is serious.", "This problem is serious. / These problems are serious.", "this + singular, these + plural."],
                ["a such system", "such a system", "Word order: such a + noun."],
                ["The people who they work hard …", "Those who work hard …", "Do not add a pronoun after who."],
                ["the latter (with three items)", "the last", "former and latter are only for two."],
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
              id: "3.2",
              title: "Summary nouns",
              instr: "Complete the second sentence with This / These + a suitable noun from the box: trend, approach, risks, view, decision",
              items: [
                "More young people are moving to big cities. __ is likely to continue.",
                "Some argue that homework should be banned. I disagree with __.",
                "The school replaced exams with projects. __ was popular with students.",
                "Teaching children to cook at school takes time from other subjects. __ could work if lessons were short.",
                "Social media can harm sleep and concentration. __ are greater for teenagers.",
              ],
              answers: ["This trend", "this view", "This decision", "This approach", "These risks"],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Sentences to learn by heart",
          body: [
            { k: "learn", items: [{ text: "These concerns are real, but they are manageable.", code: "T2-11 A" }] },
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
          id: "3.3",
          title: "Make the reference clear",
          instr: "Rewrite the paragraph so every pronoun and reference word is correct and clear.",
          lines: true,
          items: [
            "Many teenagers spend hours on their phones every night. This is bad for him, because they cannot sleep. Parents should talk to theirselves about it, and these problem can be solved.",
          ],
          answers: [
            "Many teenagers spend hours on their phones every night. This habit is bad for them, because it stops them from sleeping. Parents should talk to their children about it, and in this way the problem can be solved.",
          ],
        },
      ],
    },
  ],
};
