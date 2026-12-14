/** Grammar book, Chapter 21: The grammar of cohesion. */
import type { LangChapterBody } from "../types";

export const COHESION: LangChapterBody = {
  kicker: "Part F · Grammar in the test",
  intro: [
    "Cohesion is one quarter of the Writing score (Coherence and Cohesion), and in Speaking it is part of Fluency and Coherence. It is often taught as a list of linking words, but most cohesion in a Band 9 text is grammatical: reference words (G-05), given-new order (G-44), and the two tools in this chapter.",
    "G-54 covers linking adverbials (however, therefore, nevertheless) and, just as important, how to punctuate them. G-55 covers substitution and ellipsis: one, do so, so, and leaving out words the reader can supply, which is how fluent writers avoid repetition without searching for synonyms.",
  ],
  covers: [
    "Linking adverbials by meaning: adding, contrasting, conceding, cause and result, example, summary.",
    "Linking adverbials versus conjunctions: Nevertheless, … versus although …",
    "Punctuation with linkers at the start, in the middle and after a semicolon.",
    "Overuse: why Band 9 texts use fewer linkers than Band 6 texts.",
    "Substitution: one / ones, do so, so, that of / those of, so do.",
    "Ellipsis: leaving out a repeated verb or phrase.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-10"] },
    { label: "Writing Task 2", codes: ["T2-01", "T2-02", "T2-03", "T2-05", "T2-06", "T2-11", "T2-13", "T2-22", "T2-31", "T2-34", "T2-35", "T2-44", "T2-92", "T2-98"] },
    { label: "Speaking", codes: ["P1-09", "P1-35"] },
  ],
  units: [
    {
      code: "G-54",
      title: "Linking adverbials and their punctuation",
      kicker: "Linking adverbials · Writing Task 1 and Task 2",
      topic: "Cohesion",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which linker fits? **“Exams have serious limitations. (Moreover / Nevertheless / Therefore), replacing exams entirely would create problems of its own.”**" },
            { k: "p", text: "**Nevertheless** (T2-05 · Model A): the second sentence goes against what the first sentence suggests. Moreover would add a similar point; therefore would give a result. Choosing a linker means deciding the logical relation first." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **linking adverbial** shows how a sentence relates to the one before. It is an adverb, not a conjunction, so it cannot join two clauses with a comma. Put it at the start of a sentence with a comma, in the middle between commas, or after a semicolon: Nevertheless, …; Reading, however, is …; …; however, …." },
            { k: "p", text: "Compare with conjunctions: **although** (conjunction) + clause, main clause; **nevertheless** (adverbial) after a full stop. **but** (conjunction) joins clauses; **however** (adverbial) begins a new one. **because** (conjunction) vs **therefore / as a result** (adverbials)." },
            { k: "p", text: "Use linkers where the logic changes direction or needs to be made explicit, not at the start of every sentence. The Band 9 models start roughly one sentence in four with a linker; the rest are linked by reference words and given-new order. A text with Firstly, Secondly, Moreover, Furthermore, In addition on every line is marked down for “mechanical” or “overused” cohesive devices." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Meaning", "Linkers", "From the models"],
              rows: [
                ["Adding", "furthermore, in addition, moreover, also", "Furthermore, a complete ban would push businesses to innovate."],
                ["Similar", "similarly, likewise, in the same way", "Similarly, governments act when voters show that they care."],
                ["Contrast", "however, by contrast, in contrast, on the other hand", "On the other hand, a gap year without a plan can easily become a wasted year."],
                ["Concession then return", "admittedly, of course … nevertheless, even so", "Admittedly, it would be unrealistic to ignore typing."],
                ["Result", "therefore, as a result, consequently, thus", "In a dense urban centre, therefore, the car is …"],
                ["Most important", "above all, most importantly, crucially", "Above all, it can turn reading into a lifelong habit …"],
                ["Rephrase", "in other words, that is", "The profession is likely to change, in other words, rather than disappear."],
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
                { code: "T2-01", where: "A", quote: "Admittedly, it would be unrealistic to ignore typing.", mark: ["Admittedly,"], note: "Admittedly opens a concession; the next sentence returns to the writer's view." },
                { code: "T2-11", where: "B", quote: "Furthermore, a complete ban would push businesses to innovate.", mark: ["Furthermore,"] },
                { code: "T2-35", where: "A", quote: "Similarly, governments act when voters show that they care.", mark: ["Similarly,"] },
                { code: "T2-03", where: "A", quote: "Reading, however, is a different matter.", mark: [", however,"], note: "In the middle: the contrast falls on Reading." },
                { code: "T2-31", where: "B", quote: "In addition, recorded lessons allow learners to revise difficult topics as many times as they need.", mark: ["In addition,"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Look at where T2-03 · Model A puts however: “Reading, **however**, is a different matter.” Placed after Reading, the linker tells the reader exactly what is being contrasted (other homework versus reading). At the start of the sentence it would only say that something is different. Band 9 writers move linkers into the sentence to point at the contrast." },
            { k: "p", text: "The Band 9 descriptor for Coherence and Cohesion says cohesion “attracts no attention”. That means precise linkers, used only where needed, and never a linker that does not match the logic (Moreover before a contrast, Therefore before a new point)." },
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
                ["Prices rose, however, demand stayed high.", "Prices rose; however, demand stayed high.", "however cannot join clauses with a comma."],
                ["Although it is expensive. Nevertheless, people buy it.", "Although it is expensive, people buy it. / It is expensive. Nevertheless, people buy it.", "One device, not two."],
                ["On the other hand, cars are also useful. (no contrast before)", "Cars are also useful.", "On the other hand needs a contrast."],
                ["Besides that, …, Beside, …", "Besides, … / In addition, …", "besides (adverb), not beside (preposition)."],
                ["In conclusion, … (in a body paragraph)", "Overall, … / In short, …", "In conclusion only in the conclusion."],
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
              id: "21.1",
              title: "Choose and punctuate",
              instr: "Join each pair with a suitable linker and correct punctuation.",
              items: [
                "Public transport is cheap. It is often slow.",
                "Fewer people drive. Air quality has improved.",
                "Exercise improves health. It reduces stress.",
                "Online courses are flexible. They require self-discipline.",
              ],
              answers: [
                "Public transport is cheap; however, it is often slow.",
                "Fewer people drive. As a result, air quality has improved.",
                "Exercise improves health. In addition, it reduces stress.",
                "Online courses are flexible. Nevertheless, they require self-discipline.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-55",
      title: "Substitution and ellipsis",
      kicker: "Substitution and ellipsis · Writing and Speaking",
      topic: "Cohesion",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Remove the repetition: **“In a large class, quick learners are often bored and slower learners fall behind.”** · **“Someone who has changed careers before is better prepared to change careers again.”**" },
            { k: "p", text: "Model versions: quick learners are often bored and slower **ones** fall behind (T2-06 · Model B); someone who has changed careers before is better prepared to **do so** again (T2-92 · Model A). The substitute word points back to the earlier phrase." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Substitution** replaces a repeated part with a short word. **one / ones** for a countable noun (slower ones, poorer ones); **do so / doing so** for a verb phrase (still do so, while doing so); **so** for a clause after think, hope, say, believe (I think so; I'd say so); **not** for a negative clause (I hope not); **that of / those of** for a noun + of (the population of Hanoi is larger than that of Hue); **so do / neither do** for an added subject (When a language disappears, so do the stories …)." },
            { k: "p", text: "**Ellipsis** leaves the repeated words out completely when the reader can supply them: services increased from 24% to 32%, and industry (increased) from 14% to 24%; technology makes people more sociable when …, but (makes people) more isolated when …. It is common in Task 1 lists of figures and in balanced Task 2 sentences." },
            { k: "p", text: "Substitution and ellipsis are better than hunting for synonyms. Repeating a key word (handwriting, exams) is fine and often clearer; repeating a whole phrase is what makes a text heavy." },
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
                ["adj + one / ones", "quick learners … slower [[ones]]", "Countable noun."],
                ["do so / doing so", "can still [[do so]], while [[doing so]]", "Verb phrase."],
                ["think / hope / say + so / not", "I think [[so]]; I don't think [[so]]", "Clause (Speaking)."],
                ["that of / those of", "Rents in Hanoi are lower than [[those of]] Ho Chi Minh City.", "Noun + of phrase."],
                ["so + aux + subject", "When a language disappears, [[so do]] the stories …", "The same thing happens to a second subject."],
                ["Ellipsis of the verb", "services increased from 24% to 32%, and industry from 14% to 24%", "Task 1 lists."],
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
                { code: "T2-22", where: "B", quote: "It is often argued that the best way for wealthy countries to help poorer ones is to give them much more financial aid.", mark: ["poorer ones"] },
                { code: "T2-03", where: "B", quote: "Children who enjoy reading or drawing at home can, of course, still do so, but by choice rather than as an obligation.", mark: ["still do so"] },
                { code: "T2-44", where: "A", quote: "In my view, the media should be allowed to report on a famous person's private life only when doing so serves the public interest.", mark: ["doing so"], note: "doing so = reporting on a famous person's private life, as the subject of serves." },
                { code: "T2-98", where: "B", quote: "When a language disappears, so do the stories, knowledge and ways of seeing the world that it contained.", mark: ["so do"] },
                { code: "T1-10", where: "B", quote: "Over the same twenty years, both other sectors grew: services increased from 24% to 32%, and industry from 14% to 24%.", mark: ["and industry from 14% to 24%"], note: "Ellipsis: increased is not repeated." },
                { code: "P1-09", where: "Q4A", quote: "I think so, mainly because of construction and the rising number of vehicles.", mark: ["I think so"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In T2-44 · Model A, **doing so** stands for a whole action (reporting on a famous person's private life) and becomes the subject of the next verb: only when doing so serves the public interest. The sentence stays short, and the reader has no doubt what doing so means. That is cohesion through grammar, and it is one of the clearest differences between Band 7 and Band 9 texts." },
            { k: "p", text: "Band 7 writers often avoid repetition by using a near-synonym that changes the meaning (handwriting → calligraphy, exams → tests → assessments). Band 9 writers keep the key word and substitute or omit the rest." },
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
                ["Cheap phones and expensive phone.", "Cheap phones and expensive ones.", "ones for plural."],
                ["The traffic in Hanoi is worse than Bangkok.", "The traffic in Hanoi is worse than that of Bangkok. / … than in Bangkok.", "Compare like with like."],
                ["I think it.", "I think so.", "so replaces the clause."],
                ["one money, a good one information", "some money, good information", "No one for uncountable nouns."],
                ["When a language dies, so does the stories.", "When a language dies, so do the stories.", "Agree with the new subject."],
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
              id: "21.2",
              title: "Substitute or omit",
              instr: "Remove the repetition with one/ones, do so, so, that of/those of or ellipsis.",
              items: [
                "Old buildings are more attractive than new buildings.",
                "Many people want to move abroad, but few can afford to move abroad.",
                "The population of Tokyo is larger than the population of London.",
                "Exports rose by 10%, and imports rose by 4%.",
                "Will prices rise? I believe prices will rise.",
              ],
              answers: [
                "Old buildings are more attractive than new ones.",
                "Many people want to move abroad, but few can afford to do so.",
                "The population of Tokyo is larger than that of London.",
                "Exports rose by 10%, and imports by 4%.",
                "I believe so.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
