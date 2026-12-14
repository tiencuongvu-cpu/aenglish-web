/** Grammar book, Chapter 18: Emphasis and information flow. */
import type { LangChapterBody } from "../types";

export const EMPHASIS: LangChapterBody = {
  kicker: "Part E · Style and accuracy",
  intro: [
    "Two essays can use the same words and the same grammar and still read very differently, because one puts each idea in the right place in the sentence and the other does not. English sentences have a natural rhythm: known information first, new and important information last, and the end of the sentence carries the most weight. Band 9 writers control this rhythm on purpose.",
    "This chapter covers four tools for it: cleft sentences (G-42) and inversion (G-43) put an idea in focus; there is / it is and the given-new principle (G-44) decide what comes first and what comes last; parallel structure (G-45) makes lists and contrasts easy to follow.",
  ],
  covers: [
    "It-clefts: It is only when … that …",
    "What-clefts: What would make a difference is …",
    "Inversion after negative and limiting openers: Not only did …, Only by … can …, Rarely …",
    "There is / there are for new information, and it for known information.",
    "The given-new principle: linking each sentence to the last with this + noun.",
    "Parallel structure in lists, both … and, not only … but also, either … or.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-81"] },
    { label: "Writing Task 2", codes: ["T2-01", "T2-05", "T2-09", "T2-11", "T2-14", "T2-17", "T2-20", "T2-23", "T2-25", "T2-29", "T2-36", "T2-39", "T2-47", "T2-70", "T2-76", "T2-78"] },
    { label: "Speaking", codes: ["P2-01", "P2-03", "P2-13", "P2-20", "P2-38", "P2-49"] },
  ],
  units: [
    {
      code: "G-42",
      title: "Cleft sentences: It is … that, What … is",
      kicker: "Clefts · Writing Task 2 and Speaking Part 2",
      topic: "Cleft sentences",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which sentence puts more weight on the solution? **(a)** A political decision to value essential work more highly would make a difference. **(b)** What would make a difference is a political decision to value essential work more highly and to fund it properly." },
            { k: "p", text: "(b), from T2-25 · Model A. The what-clause sets up an expectation (what would make a difference?) and the answer arrives at the end of the sentence, where English puts its strongest emphasis." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **cleft sentence** splits one clause into two to put one part in focus. An **it-cleft**: It is / was + **focus** + that / who + the rest: It is **only when individuals accept responsibility** that lasting change becomes possible. The focus can be a noun phrase, a time phrase or a clause, and it is often used to correct or contrast (It is not the cost but the time that …)." },
            { k: "p", text: "A **what-cleft (pseudo-cleft)**: What + clause + is / was + **focus**: What made the story remarkable was **not just her effort but the results**. It builds up to the focus, so it is ideal for a key point in Task 2 and for the highlight of a Speaking Part 2 story. Related forms: All (that) … is …, The thing that … is …, The reason why … is that …." },
            { k: "p", text: "Use clefts for the one or two ideas that matter most. Three in a paragraph sound forced." },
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
                ["It is + focus + that + clause", "[[It is only when]] individuals accept … [[that]] lasting change becomes possible", "Focus on a condition or time."],
                ["It is not X but Y that …", "It is not the price but the time that puts people off.", "Contrast and correction."],
                ["What + clause + is + noun phrase", "[[What would make a difference is]] a political decision …", "Build-up to the key idea."],
                ["What + clause + is + that-clause", "[[What makes the dictionary special is that]] it's full of her handwriting.", "Build-up to a fact."],
                ["What + clause + is + to + verb", "What governments need to do is to invest in teachers.", "Build-up to an action."],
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
                { code: "T2-36", where: "B", quote: "It is only when individuals accept that their daily choices are their own responsibility that lasting change becomes possible.", mark: ["It is only when", "that lasting change becomes possible"], note: "The focus is a whole when-clause; the rest of the sentence waits for it." },
                { code: "T2-25", where: "A", quote: "What would make a difference is a political decision to value essential work more highly and to fund it properly.", mark: ["What would make a difference is"] },
                { code: "T2-78", where: "B", quote: "What they often reject is the formal political system.", mark: ["What they often reject is"], note: "Correcting a belief: young people are not rejecting politics, only the formal system." },
                { code: "P2-38", where: "A", quote: "What made the story remarkable was not just her effort but the results.", mark: ["What made the story remarkable was"] },
                { code: "P2-49", where: "A", quote: "What shocked me most was that a lot of it was exactly the kind of stuff I used every day without thinking.", mark: ["What shocked me most was that"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In T2-78 · Model B, “**What they often reject is the formal political system.**” follows a claim that young people are not interested in politics. The cleft quietly corrects it: they reject one thing, not everything. This is how Band 9 writers argue with grammar rather than with louder words such as “absolutely” or “totally wrong”." },
            { k: "p", text: "In Speaking Part 2, the models use what-clefts at the turning point of a story (What changed my mind was …; What made it different … was …). It signals to the examiner that the most important part is coming, which helps fluency and coherence as well as grammar." },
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
                ["What makes me happy it is my family.", "What makes me happy is my family.", "No extra it."],
                ["It is the government who must act.", "It is the government that must act.", "that is safer for an organisation."],
                ["What I want is that I travel.", "What I want is to travel.", "Use to + verb for an action."],
                ["It is only when people accept responsibility, lasting change becomes possible.", "It is only when people accept responsibility that lasting change becomes possible.", "Keep that."],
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
              id: "18.1",
              title: "Clefts",
              instr: "Rewrite to put the key idea in focus with the structure given.",
              items: [
                "Cheap flights changed tourism most. (What …)",
                "People need practical skills, not more theory. (What …)",
                "Parents, not teachers, should teach money skills. (It is …)",
                "Change becomes possible only when people work together. (It is only when …)",
              ],
              answers: [
                "What changed tourism most was cheap flights.",
                "What people need is practical skills, not more theory.",
                "It is parents, not teachers, who should teach money skills.",
                "It is only when people work together that change becomes possible.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-43",
      title: "Inversion: not only, rarely, only when",
      kicker: "Inversion · Writing Task 2",
      topic: "Inversion",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "When a sentence starts with a **negative or limiting word or phrase**, the auxiliary comes before the subject, as in a question: **Not only did** my English improve, but …; **Only when** they reach the age of 20 to 30 **do they** become sexually mature; **only by** changing their circumstances **can society** stop them. If there is no auxiliary, add do / does / did." },
            { k: "p", text: "Openers that trigger inversion: not only, only by / when / if / after / then, rarely, seldom, never, little, at no time, under no circumstances, no sooner … than, hardly … when, nor / neither. Openers that do **not**: only a few (Only a few people agree), not long ago, rarely as a one-word answer in speech." },
            { k: "p", text: "Inversion is formal and emphatic. One well-placed example in an essay, usually in the conclusion or at a key point, is enough. In Speaking, not only did … is natural in a Part 2 story; most other inversions sound like writing." },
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
                ["Not only + aux + S + V, but (also) …", "[[Not only did my English improve]], but …", "Two points, the second stronger."],
                ["Only by + -ing + aux + S + V", "only by changing their circumstances [[can society stop]] them", "The only method."],
                ["Only when + clause + aux + S + V", "[[Only when]] they reach 20 to 30 [[do they become]] mature", "The only time."],
                ["Rarely / Seldom + aux + S + V", "[[Rarely]] has a policy been so popular.", "Emphasis on frequency."],
                ["Under no circumstances + aux + S + V", "Under no circumstances should children be left alone.", "Strong prohibition."],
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
              k: "learn",
              items: [
                { text: "since only by changing their circumstances can society stop them from offending again", code: "T2-20 B" },
                { text: "Only when they reach the age of 20 to 30 do they become sexually mature.", code: "T1-81 B" },
                { text: "Not only did my English improve, but she's the main reason I decided to study English teaching at university.", code: "P2-03 A" },
              ],
            },
            { k: "p", text: "T2-20 · Model B uses inversion once, in the final sentence of the essay, to make the conclusion memorable. T1-81 · Model B uses it in a process description to stress a long delay. P2-03 · Model A uses not only did … in a story, where it sounds natural." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Inversion is often taught as a shortcut to a high grammar score. The models show a different picture: across the Band 9 essays, inversion is rare, and each example sits where emphasis is earned (the last line of T2-20 · Model B). Examiners reward structures that are used naturally and appropriately; a forced inversion in every paragraph shows range but not control." },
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
                ["Not only my English improved, but …", "Not only did my English improve, but …", "Add the auxiliary did."],
                ["Only by working together we can solve this.", "Only by working together can we solve this.", "Auxiliary before the subject."],
                ["Rarely people read newspapers now.", "Rarely do people read newspapers now. / People rarely read newspapers now.", "Invert or move rarely."],
                ["Not only is it cheap but it is also it fast.", "Not only is it cheap, but it is also fast.", "Keep the second half simple."],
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
              id: "18.2",
              title: "Inversion",
              instr: "Rewrite starting with the words given.",
              items: [
                "The plan reduces costs and it also cuts pollution. (Not only …)",
                "We can stop climate change only by acting together. (Only by …)",
                "People seldom question these figures. (Seldom …)",
                "The town became famous only after the film was released. (Only after …)",
              ],
              answers: [
                "Not only does the plan reduce costs, but it also cuts pollution.",
                "Only by acting together can we stop climate change.",
                "Seldom do people question these figures.",
                "Only after the film was released did the town become famous.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-44",
      title: "There is / it is, and the given-new principle",
      kicker: "Information flow · Writing Task 1 and Task 2",
      topic: "Information flow",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which second sentence follows more smoothly? **“Scientists have recorded steep declines in the numbers of many wild species, from large mammals to birds and insects.”** (a) The destruction of natural habitats and the heavy use of chemicals in farming mainly drive this loss. (b) This loss is driven mainly by the destruction of natural habitats and the heavy use of chemicals in farming." },
            { k: "p", text: "(b), from T2-70 · Model A. It starts with **This loss**, which the reader already knows from the first sentence, and ends with the new information (the causes). The passive is chosen to make that order possible." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Given-new principle**: start a sentence with information the reader already has (a word from the last sentence, this / these + a summary noun, a pronoun) and end with what is new. This creates the chain that examiners call cohesion. The passive (G-09), fronted phrases (G-21) and clefts (G-42) are all tools for getting the order right." },
            { k: "p", text: "**There is / there are** introduces something new, with the new item after the verb: There is good evidence that higher prices change what people buy. The verb agrees with the noun that follows (there **are** also practical benefits). It is especially useful with no doubt, little doubt, good evidence, a risk, a long-standing debate." },
            { k: "p", text: "**It is + adjective + that / to** (extraposition) moves a long subject to the end, where long information belongs: It is clear that …, It is difficult to know how much … . Do not use there is with an adjective (there is difficult) or it is to introduce a new thing (it is many problems)." },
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
                ["There is no / little doubt that …", "[[There is no doubt that]] traditional exams have serious limitations.", "A concession or a firm fact."],
                ["There is good evidence that …", "[[There is good evidence that]] higher prices change what people buy.", "Introduces support."],
                ["There are also + noun phrase", "[[There are also]] practical benefits that a ban would remove.", "A new point."],
                ["This / These + summary noun", "[[This loss]] is driven mainly by …", "Given information first."],
                ["It is + adj + that / to", "It is difficult to know how much of the work is the student's own.", "Long subject moved to the end."],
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
                { code: "T2-70", where: "A", quote: "This loss is driven mainly by the destruction of natural habitats and the heavy use of chemicals in farming, although climate change and hunting also play a part.", mark: ["This loss"], note: "A summary noun links back; the new causes come last." },
                { code: "T2-05", where: "A", quote: "There is no doubt that traditional exams have serious limitations.", mark: ["There is no doubt that"], note: "A concession that opens a paragraph the writer will then answer." },
                { code: "T2-14", where: "A", quote: "There is good evidence that higher prices change what people buy.", mark: ["There is good evidence that"] },
                { code: "T2-47", where: "B", quote: "There is a long-standing debate about whether children are better off growing up in a large city or in the countryside.", mark: ["There is a long-standing debate about whether"], note: "An essay introduction that names the issue without copying the question." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Read the first two sentences of T2-70 · Model A aloud: steep declines in wild species → **This loss** is driven mainly by …. The reader never has to search for the link, because the second sentence opens with the idea the first one ended on. The Band 9 descriptor for Coherence and Cohesion asks for cohesion that attracts no attention; given-new order is how that happens." },
            { k: "p", text: "A Band 6 essay usually links sentences only with connectors (Moreover, Furthermore, In addition). A Band 9 essay links them through what comes first in each sentence, and uses connectors only where the logic changes." },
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
                ["There is many reasons for this.", "There are many reasons for this.", "Agree with the noun after the verb."],
                ["It has many problems in big cities.", "There are many problems in big cities.", "Vietnamese có → there is / there are, not it has."],
                ["Have many people who agree.", "There are many people who agree.", "English needs a subject (there)."],
                ["Difficult to know is the student's real level.", "It is difficult to know the student's real level.", "Use it + adjective + to."],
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
              id: "18.3",
              title: "Given before new",
              instr: "Rewrite the second sentence so that it begins with known information (this / these + noun).",
              items: [
                "Many young people are leaving rural areas. Schools and shops are closing because of it.",
                "House prices doubled in ten years. Low wages and high interest rates make this rise worse.",
                "The city built 50 km of cycle lanes. Car traffic fell by 12% as a result of the lanes.",
              ],
              answers: [
                "This movement is causing schools and shops to close.",
                "This rise is made worse by low wages and high interest rates.",
                "These lanes led to a 12% fall in car traffic.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-45",
      title: "Parallel structure",
      kicker: "Parallelism · Writing and Speaking",
      topic: "Parallel structure",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Correct the sentence: **“A firm law would not only reduce pollution but also creating new industries.”**" },
            { k: "p", text: "Model version: a firm law would **not only reduce** pollution **but also create** new industries (T2-11 · Model B). The two parts after not only and but also have the same form (base verb + object)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "Items joined by **and, or, but**, by **paired conjunctions** (both … and, either … or, neither … nor, not only … but also) or by **comparison** (rather than, more … than) must have the same grammatical form: noun + noun, -ing + -ing, to + verb + to + verb, clause + clause." },
            { k: "p", text: "With paired conjunctions, put each word directly before the parts it joins: both **their learning** and **their mental health**; either **to raise** taxes … or **to reduce** pensions. Misplacing not only is a common Band 7 error: “It not only reduces pollution but also new industries” (the second part has no verb)." },
            { k: "p", text: "Parallel structure is also a style tool: a list of three parallel items (forests are cleared, wetlands are drained and grasslands are covered) gives a sentence rhythm and makes the point feel complete." },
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
                ["both + X + and + Y", "harm [[both their learning and their mental health]]", "Noun phrase + noun phrase."],
                ["either to + V … or to + V …", "[[either to raise]] taxes … [[or to reduce]] pensions", "to-infinitive + to-infinitive."],
                ["not only + V … but also + V …", "[[not only reduce]] pollution [[but also create]] new industries", "Verb + verb."],
                ["not only + noun … but also + noun …", "shapes [[not only resources but also expectations]]", "Noun + noun."],
                ["A, B and C (same form)", "eat less meat, fly less often and use public transport", "Three parallel verb phrases."],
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
                { code: "T2-11", where: "B", quote: "In this way, a firm law would not only reduce pollution but also create new industries.", mark: ["not only reduce pollution but also create new industries"] },
                { code: "T2-17", where: "A", quote: "Unless people work for longer, governments will be forced either to raise taxes on younger workers or to reduce pensions, both of which would cause hardship.", mark: ["either to raise taxes on younger workers or to reduce pensions"] },
                { code: "T2-23", where: "A", quote: "In this sense, tourism provides both the money and the motivation to preserve cultural heritage.", mark: ["both the money and the motivation"] },
                { code: "T2-29", where: "B", quote: "A country that wastes talent in this way not only treats its citizens unfairly but also weakens its own economy, which depends on skilled professionals.", mark: ["not only treats its citizens unfairly but also weakens its own economy"] },
                { code: "T2-09", where: "B", quote: "A similar deadline for medicines, announced several years in advance, would focus research and funding on methods that are both more humane and more relevant to people.", mark: ["both more humane and more relevant to people"], note: "Two comparative adjectives in parallel." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In T2-39 · Model A, “Background shapes **not only resources but also expectations and confidence**” moves the argument from something visible (money, schools) to something invisible (what children expect of themselves). The parallel structure makes the step easy to follow, and the second half carries the new, stronger idea, as the given-new principle requires." },
            { k: "p", text: "Faulty parallelism is one of the errors that keeps otherwise strong scripts at Band 7: the reader understands, but the sentence is not fully accurate. Check every and, or and not only … but also before you finish." },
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
                ["Students like reading, to swim and go out.", "Students like reading, swimming and going out.", "Same form for every item."],
                ["It not only saves money but also time.", "It saves not only money but also time.", "not only directly before the first item."],
                ["Either we act now or will pay later.", "Either we act now or we will pay later.", "Clause + clause."],
                ["The plan is cheap, effective and it is popular.", "The plan is cheap, effective and popular.", "Adjective + adjective + adjective."],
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
              id: "18.4",
              title: "Make it parallel",
              instr: "Correct the parallel structure.",
              items: [
                "Remote work saves time, reduces costs and it is good for the environment.",
                "Governments should either invest in public transport or taxing cars.",
                "Tourism brings not only jobs but also it brings pollution.",
                "She is both a talented singer and writes songs.",
              ],
              answers: [
                "Remote work saves time, reduces costs and helps the environment.",
                "Governments should either invest in public transport or tax cars.",
                "Tourism brings not only jobs but also pollution.",
                "She is both a talented singer and a songwriter.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
  ],
};
