/** Vocabulary book, Chapter 3: Style and precision. */
import type { LangChapterBody } from "../types";

export const STYLE_PRECISION: LangChapterBody = {
  kicker: "Part A · How words work",
  intro: [
    "Two answers can use the same number of words and the same grammar, yet one scores Band 6 and the other Band 8. The difference is usually precision: the Band 8 answer chooses the word that says exactly what the writer means, in the right style for the situation.",
    "This chapter trains that choice. V-07 is about register: formal words for essays, natural words for Speaking. V-08 and V-09 replace the general words that every learner overuses (get, make, do, good, bad, big, very) with precise ones. V-10 shows how to make claims stronger or weaker, and V-11 introduces the abstract nouns that give academic writing its density.",
  ],
  covers: [
    "Formal and informal vocabulary, and which to use in each part of the test.",
    "Precise verbs to replace get, make, do and have.",
    "Precise adjectives and adverbs to replace good, bad, big and very.",
    "Hedging (tend to, likely, arguably) and boosting (clearly, undoubtedly) to control how strong a claim is.",
    "Abstract nouns such as clarity, compulsion and perspective, and how to use them.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-02", "T2-04", "T2-07", "T2-09", "T2-10", "T2-11", "T2-13", "T2-16", "T2-17", "T2-19", "T2-20", "T2-36"] },
    { label: "Speaking", codes: ["P1-04", "P1-06"] },
  ],
  units: [
    {
      code: "V-07",
      title: "Formal and informal: choosing the right register",
      kicker: "Style · Writing and Speaking",
      topic: "Register",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Find four informal expressions in this essay sentence: **“These days lots of kids get really stressed out because they've got loads of homework.”**" },
            { k: "p", text: "Answer: lots of, kids, get really stressed out, they've got, loads of. Formal version: **“Many children now experience considerable stress because of the amount of homework they are given.”**" },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Register** is the level of formality. Task 1 and Task 2 need a **neutral-to-formal** register: no contractions (don't), no slang (kids, stuff), few phrasal verbs that have a clear one-word alternative, and no direct questions to the reader. Speaking needs a **natural, conversational** register: contractions, phrasal verbs and everyday expressions are not only allowed but expected." },
            { k: "p", text: "Formal does not mean rare. **Many** is formal enough; **a plethora of** is not more formal, just unusual." },
          ],
        },
        {
          k: "panel",
          tone: "idiom",
          title: "Informal → formal",
          body: [
            {
              k: "register",
              head: ["Informal (Speaking)", "Formal (Writing)"],
              rows: [
                ["kids, teenagers", "children, young people, adolescents"],
                ["a lot of / lots of", "many, much, a large number of, a great deal of"],
                ["get better / get worse", "improve / deteriorate"],
                ["cut down on", "reduce"],
                ["look into", "investigate, examine"],
                ["put up with", "tolerate, accept"],
                ["find out", "discover, establish"],
                ["really big", "substantial, considerable"],
                ["stuff, things", "items, products, belongings, factors"],
                ["OK / fine", "acceptable, reasonable"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          sub: "Natural informality in Speaking",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "P1-06",
                  where: "Q1A",
                  quote: "It's nothing fancy, just two bedrooms and a living room, but it gets a lot of natural light, which makes a big difference.",
                  mark: ["nothing fancy", "a lot of", "makes a big difference"],
                  note: "Perfect in Speaking. In an essay you would write “The flat is modest but receives a great deal of natural light”.",
                },
                {
                  code: "P1-04",
                  where: "Q4A",
                  quote: "If a famous singer promotes something harmful, like vaping, a lot of teenagers will try it.",
                  mark: ["a lot of teenagers"],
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
                ["Why should we ban cars? Because they're dangerous!", "Cars should be restricted because they are dangerous.", "No rhetorical questions, contractions or exclamation marks in essays."],
                ["Moreover, I reckon kids need more freedom.", "Moreover, I believe children need more freedom.", "reckon and kids are informal."],
                ["In Part 1: “I reside in an apartment situated in the vicinity of the city centre.”", "I live in a flat near the city centre.", "Formal words sound strange in Speaking."],
                ["Etc., and so on, …", "such as A, B and C", "Give examples instead of etc. in essays."],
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
              title: "Make it formal",
              instr: "Rewrite each sentence for a Task 2 essay.",
              lines: true,
              items: [
                "Lots of kids don't get enough sleep.",
                "Things have got a lot worse in big cities.",
                "The government should look into this problem.",
                "People can't put up with all the noise.",
              ],
              answers: [
                "Many children do not get enough sleep.",
                "Conditions in large cities have deteriorated considerably.",
                "The government should investigate this problem.",
                "Residents cannot tolerate the noise.",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-08",
      title: "Precise verbs instead of get, make, do and have",
      kicker: "Precision · Writing and Speaking",
      topic: "Verbs",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Replace **get** in each phrase with a more precise verb: get a degree · get experience · get worse · get money from tourism · get a job." },
            { k: "p", text: "Possible answers: earn / obtain a degree · gain experience · deteriorate · earn / generate revenue · find / secure a job." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Get, make, do, have, give** and **put** are the most common verbs in English, and they are correct. The problem is that they are vague: each has dozens of meanings. A precise verb tells the examiner exactly what happens and usually creates a strong collocation." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Precise alternatives",
          body: [
            {
              k: "table",
              head: ["Instead of", "Use", "Example"],
              rows: [
                ["get", "gain, obtain, earn, acquire, receive, reach, become", "gain experience; reach maturity; become independent"],
                ["make", "create, cause, produce, build, raise, force", "create problems; raise costs; force companies to …"],
                ["do", "carry out, conduct, perform, complete, undertake", "carry out research; complete a task"],
                ["have", "experience, face, suffer from, possess, include", "face a shortage; suffer from stress"],
                ["give", "provide, offer, grant, allow", "provide access; allow children to …"],
                ["help", "enable, encourage, support, improve, boost", "enable students to …; boost the economy"],
                ["stop", "prevent, deter, discourage, ban, curb", "deter crime; prevent accidents"],
                ["show", "demonstrate, reveal, indicate, illustrate", "The data reveal a clear trend."],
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
                { code: "T2-04", where: "A", quote: "In return, they would gain a broader perspective that would make them more thoughtful professionals and better-informed citizens.", mark: ["gain a broader perspective"] },
                { code: "T2-11", where: "A", quote: "Opponents claim that a ban would raise costs for businesses and make daily life less convenient.", mark: ["raise costs"] },
                { code: "T2-20", where: "B", quote: "It is often assumed that the threat of prison is the strongest way to deter crime.", mark: ["deter crime"] },
                {
                  code: "T2-36",
                  where: "A",
                  quote: "In conclusion, although individuals are responsible for their own daily habits, I believe governments have the larger responsibility, because they create the environment that determines how healthy those habits can be.",
                  mark: ["create the environment", "determines"],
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
                ["Students can get many skills at university.", "Students can develop / acquire many skills at university.", "get skills is vague."],
                ["The factory makes pollution.", "The factory causes / produces pollution.", "cause a problem."],
                ["Scientists do experiments on animals.", "Scientists carry out / conduct experiments on animals.", "carry out is more precise and formal."],
                ["This helps people to have more chances.", "This gives people more opportunities. / This creates more opportunities.", "have chances is weak."],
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
              title: "Replace the verb",
              instr: "Replace the verb in bold with a more precise verb from this unit.",
              items: [
                "Working abroad lets young people **get** independence.",
                "Heavy traffic **makes** delays for commuters.",
                "Universities should **do** more research into renewable energy.",
                "Many cities **have** a shortage of affordable housing.",
                "Online courses **help** busy adults to study.",
                "Higher fines would **stop** people from dropping litter.",
              ],
              answers: ["gain", "causes", "carry out / conduct", "face", "enable", "deter / discourage"],
            },
          ],
        },
      ],
    },
    {
      code: "V-09",
      title: "Precise adjectives and adverbs instead of good, bad, big and very",
      kicker: "Precision · Writing and Speaking",
      topic: "Adjectives and adverbs",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Make each phrase precise: a **good** idea (that works in practice) · a **bad** effect (on health) · a **big** increase (fast and large) · **very** important (cannot be done without)." },
            { k: "p", text: "Possible answers: a **practical** idea · a **harmful** effect · a **sharp / dramatic** increase · **essential**." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Precise alternatives",
          body: [
            {
              k: "table",
              head: ["Instead of", "Choose by meaning"],
              rows: [
                ["good", "beneficial (has benefits), effective (works), practical (works in real life), valuable (worth a lot), rewarding (satisfying), fair (just)"],
                ["bad", "harmful (causes damage), ineffective, unfair, costly, dangerous, poor (quality)"],
                ["big", "large, considerable, substantial (amount); serious, major (problem); sharp, dramatic (change); widespread (common)"],
                ["small", "slight, minor, modest, negligible, marginal"],
                ["very + adjective", "a stronger adjective: very important → essential, vital; very bad → disastrous; very big → huge, enormous; very surprising → remarkable"],
                ["very + adverb", "a precise adverb: very fast → rapidly; very much → considerably, substantially"],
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
                  code: "T2-17",
                  where: "B",
                  quote: "Average figures hide large differences between social groups: people in well-paid professional jobs tend to live considerably longer and stay healthier than those in low-paid manual work.",
                  mark: ["considerably longer", "well-paid professional jobs", "low-paid manual work"],
                },
                {
                  code: "T2-09",
                  where: "B",
                  quote: "Many medicines that pass animal tests later fail in human trials because they are ineffective or cause side effects that the animals never showed.",
                  mark: ["ineffective", "side effects"],
                },
                {
                  code: "T2-07",
                  where: "B",
                  quote: "In this narrow sense, demand for human translation will certainly fall, and fewer people may choose to study a language purely in order to read basic information.",
                  mark: ["In this narrow sense", "purely"],
                  note: "**narrow** and **purely** limit the claim precisely: the writer agrees only with one small part of the statement.",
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
                ["Smoking is very very bad for health.", "Smoking is extremely harmful to health.", "Never repeat very in writing."],
                ["This is a very essential skill.", "This is an essential skill.", "Strong adjectives (essential, vital, huge) do not take very."],
                ["There was a big rise in sales.", "There was a sharp rise in sales.", "Changes are sharp, steep, dramatic, slight, gradual."],
                ["Online learning has many good points.", "Online learning has several advantages.", "points is vague; advantages is precise."],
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
              id: "3.3",
              title: "Upgrade the word",
              instr: "Replace the words in bold with one precise adjective or adverb.",
              items: [
                "Teachers do a **very important** job.",
                "Fast food has a **bad** effect on children's health.",
                "The number of visitors rose **very fast** in 2015.",
                "Unpaid internships are **not fair** for poorer students.",
                "There was a **very small** fall in prices.",
                "Plastic pollution is a **big** problem in coastal towns.",
              ],
              answers: ["vital / essential", "harmful", "rapidly / sharply", "unfair", "slight / marginal", "serious / major"],
            },
          ],
        },
      ],
    },
    {
      code: "V-10",
      title: "Hedging and boosting: tend to, arguably, undoubtedly",
      kicker: "Precision · Writing Task 2 and Speaking Part 3",
      topic: "Hedging",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which sentence would an examiner trust more? Why?" },
            {
              k: "bullets",
              items: [
                "**A** People who sleep well always work faster.",
                "**B** People who are well rested tend to work faster and make fewer mistakes. (T2-16 · Model A)",
              ],
            },
            { k: "p", text: "B. Sentence A is an overgeneralisation: one exception makes it false. **tend to** makes the claim accurate." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Hedging** makes a claim softer and more accurate. **Boosting** makes it stronger. Good academic writers hedge general claims about people and society, and boost only what they can support. Overusing either sounds unnatural." },
            {
              k: "table",
              head: ["Hedging (softer)", "Boosting (stronger)"],
              rows: [
                ["tend to, are likely to, may, can, could", "will certainly, clearly, undoubtedly"],
                ["arguably, probably, perhaps", "without doubt, there is no question that"],
                ["in many cases, to some extent, generally", "in every case, entirely, completely"],
                ["it seems that, appears to", "it is clear that, evidence shows that"],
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
                { code: "T2-16", where: "B", quote: "A society in which people are less exhausted is likely to be both healthier and happier.", mark: ["is likely to be"] },
                { code: "T2-07", where: "A", quote: "The profession is likely to change, in other words, rather than disappear.", mark: ["is likely to change"] },
                {
                  code: "T2-13",
                  where: "A",
                  quote: "Since the world needs to cut emissions within the next few decades, energy sources that can be installed quickly are arguably more realistic than those that take a decade to start working.",
                  mark: ["arguably more realistic"],
                },
                { code: "T2-10", where: "A", quote: "A rule that cannot be enforced fairly tends to punish the unlucky rather than the dishonest.", mark: ["tends to punish"] },
                {
                  code: "T2-07",
                  where: "B",
                  quote: "In this narrow sense, demand for human translation will certainly fall, and fewer people may choose to study a language purely in order to read basic information.",
                  mark: ["will certainly fall", "may choose"],
                  note: "Boost (**will certainly**) where the writer is sure, hedge (**may**) where they are not: both in one sentence.",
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
                ["All teenagers are addicted to their phones.", "Many teenagers spend excessive time on their phones.", "Overgeneralisation."],
                ["It may possibly perhaps be true.", "It may be true.", "One hedge is enough."],
                ["Undoubtedly, I think that maybe it is good.", "I believe it is beneficial.", "Boost and hedge together cancel out."],
                ["Old people tend to be bad at technology.", "Older people may find new technology harder to learn.", "Hedge sensitive claims about groups of people."],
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
              id: "3.4",
              title: "Hedge the claim",
              instr: "Rewrite each overgeneralisation with a suitable hedge.",
              lines: true,
              items: [
                "Students who live at home study better.",
                "Tourism destroys local culture.",
                "Video games make children violent.",
                "City people are more stressed than country people.",
              ],
              answers: [
                "Students who live at home tend to have fewer distractions, which may help them study.",
                "Mass tourism can weaken local traditions in some cases.",
                "Some research suggests that violent video games may make children more aggressive in the short term.",
                "City dwellers are likely to experience more stress than people in rural areas.",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-11",
      title: "Abstract nouns for academic writing",
      kicker: "Precision · Writing Task 2",
      topic: "Abstract nouns",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Compare: **“If people are forced to do it, they will not want to do it.”** and **“Compulsion undermines the very benefit the policy aims to achieve.”** (T2-04 · Model B)" },
            { k: "p", text: "The second sentence uses abstract nouns (**compulsion**, **benefit**) to say the same idea in fewer words, and in a style that fits an academic argument." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "An **abstract noun** names an idea, a quality or a process rather than a thing you can touch: **freedom, inequality, awareness, independence, clarity**. Academic writing uses them to talk about ideas as things, which lets you connect and compare them. Unit G-18 in the Grammar book shows how to turn verbs and adjectives into these nouns (nominalisation)." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Abstract nouns for Task 2",
          body: [
            {
              k: "words",
              rows: [
                ["awareness", "noun", "knowing about a problem and understanding it", "Campaigns raise [[awareness]] of the risks."],
                ["inequality", "noun", "an unfair difference between groups", "Private tutoring can widen educational [[inequality]]."],
                ["independence", "noun", "being able to manage without help", "Living away from home builds [[independence]]."],
                ["reliance (on)", "noun", "needing something too much", "Our [[reliance]] on cars causes congestion."],
                ["compulsion", "noun", "forcing someone to do something", "[[Compulsion]] rarely creates real commitment."],
                ["clarity", "noun", "being clear and easy to understand", "A gap year can give young people [[clarity]] about their goals."],
                ["perspective", "noun", "a way of seeing a situation", "Travel gives people a broader [[perspective]]."],
                ["resentment", "noun", "anger at being treated unfairly", "Forced service tends to produce [[resentment]]."],
                ["commitment", "noun", "a strong wish to keep doing something", "Volunteers show genuine [[commitment]]."],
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
                { code: "T2-04", where: "B", quote: "My second concern is that compulsion undermines the very benefit the policy aims to achieve.", mark: ["compulsion", "benefit"] },
                {
                  code: "T2-02",
                  where: "A",
                  quote: "In conclusion, I agree that taking a year off before university can be highly beneficial, provided that it is used to gain experience and clarity rather than simply as a long holiday.",
                  mark: ["experience and clarity"],
                },
                {
                  code: "T2-19",
                  where: "B",
                  quote: "While I accept that community work can be highly beneficial, I disagree that it should be required, because forced service is unfair to many teenagers and tends to produce resentment rather than genuine commitment.",
                  mark: ["resentment", "genuine commitment"],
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
                ["The independent of young people is important.", "The independence of young people is important.", "Use the noun form after the."],
                ["People's awareness about pollution is low.", "Public awareness of pollution is low.", "awareness of."],
                ["Too many abstract nouns: The facilitation of the implementation of reductions in consumption …", "Helping people consume less …", "Too many abstract nouns in a row make writing hard to read."],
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
              id: "3.5",
              title: "Use the abstract noun",
              instr: "Complete each sentence with an abstract noun from this unit.",
              items: [
                "Our growing __ on smartphones affects our concentration.",
                "Studying abroad gives students a wider __ on the world.",
                "A part-time job helps teenagers develop financial __.",
                "Low wages in rural areas increase __ between regions.",
                "The campaign aims to raise __ of mental health problems.",
              ],
              answers: ["reliance", "perspective", "independence", "inequality", "awareness"],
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
      body: [
        {
          k: "exercise",
          id: "3.6",
          title: "Rewrite the paragraph",
          instr: "Improve the style and precision of this paragraph. Use formal words, precise verbs and adjectives, one hedge and one abstract noun. A model answer is in the key.",
          lines: true,
          items: [
            "Lots of kids get really bad marks because they don't sleep enough. They do their homework very late and get tired. Schools should make homework smaller. This would be very good for everyone.",
          ],
          answers: [
            "Many children perform poorly at school because they do not get enough sleep. They tend to complete their homework late at night and arrive at school exhausted. Schools should therefore reduce the amount of homework they set. This would benefit pupils' health and concentration, and it might also ease the pressure on parents.",
          ],
        },
      ],
    },
  ],
};
