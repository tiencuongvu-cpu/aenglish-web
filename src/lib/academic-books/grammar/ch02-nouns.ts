/** Grammar book, Chapter 2: Nouns and determiners. */
import type { LangChapterBody } from "../types";

export const NOUNS: LangChapterBody = {
  kicker: "Part B · Parts of speech",
  intro: [
    "Vietnamese nouns do not change for plural and have no articles, so these two areas cause more errors for Vietnamese learners than any others. They are small errors, but they are systematic: an examiner who sees “many informations” and “the most important thing is the education” in every paragraph will not give a high score for accuracy, however good the ideas are.",
    "G-01 covers countable and uncountable nouns. G-02 covers articles. G-03 covers determiners and quantifiers, including the phrases that Task 1 reports use for proportions.",
  ],
  covers: [
    "Countable and uncountable nouns, and the nouns IELTS uses most that are uncountable.",
    "Plural -s and subject-verb agreement with tricky nouns (news, people, the number of).",
    "a/an, the and no article: the five rules that cover academic writing.",
    "Generic statements: Children …, The internet …, Tourism …",
    "much, many, few, little, less, fewer, a number of, the majority of, a proportion of.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-01", "T1-07", "T1-10", "T1-45", "T1-75"] },
    { label: "Writing Task 2", codes: ["T2-07", "T2-12", "T2-20", "T2-42", "T2-45", "T2-56", "T2-74", "T2-77"] },
  ],
  units: [
    {
      code: "G-01",
      title: "Countable and uncountable nouns",
      kicker: "Nouns · Writing and Speaking",
      topic: "Countable and uncountable",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Find the four errors: **“Students need many informations and advices before they choose a university. Researches show that a good equipments also help them.”**" },
            { k: "p", text: "Answers: much **information**, **advice**, **Research shows**, good **equipment helps**. All four nouns are uncountable in English: no -s, no a/an, singular verb." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **countable** noun has a singular and a plural (a student / students). A singular countable noun always needs a determiner in front: **a** student, **the** student, **this** student, **my** student. It can never stand alone." },
            { k: "p", text: "An **uncountable** noun has no plural and takes a singular verb (information **is**, research **shows**). It cannot follow a/an or a number. To count it, use a unit: **a piece of** advice, **an item of** equipment, **a source of** information." },
            { k: "p", text: "Some nouns are both, with a change of meaning: **experience** (uncountable: skill from practice) / **an experience** (an event); **work** (a job) / **a work of art**; **paper** (material) / **a paper** (a newspaper or an article)." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Uncountable in English (often countable in other languages)", "To count or specify"],
              rows: [
                ["information, advice, research, evidence, knowledge, progress", "a piece of advice, a study, a finding"],
                ["equipment, furniture, luggage, machinery, traffic", "a piece of equipment, a traffic jam"],
                ["pollution, transport, accommodation, employment", "a type of pollution, a means of transport"],
                ["money, time, energy, water, food (as substances)", "a sum of money, an amount of energy"],
                ["news, homework, feedback, software, technology (in general)", "a piece of news, a new technology (one type)"],
              ],
            },
            {
              k: "formula",
              rows: [
                ["Uncountable noun + singular verb", "Research [[shows]] that …", "No -s on the noun, -s on the verb."],
                ["a great deal of / a large amount of + uncountable", "[[a great deal of]] routine work", "Formal quantities for uncountable nouns."],
                ["Plural-only nouns + plural verb", "People [[are]] …; the police [[have]] …", "people is already plural."],
                ["news + singular verb", "The news [[is]] …", "Looks plural, is not."],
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
                  code: "T2-56",
                  where: "B",
                  quote: "This information is usually stored by technology companies, and users rarely read the long agreements that explain how it may be shared.",
                  mark: ["This information is", "it may be shared"],
                  note: "information: singular verb, and the pronoun that refers back to it is it, not they.",
                },
                {
                  code: "T2-07",
                  where: "A",
                  quote: "Although I agree that machines will take over a great deal of routine work, I disagree with both of these predictions.",
                  mark: ["a great deal of routine work"],
                  note: "work in the sense of tasks is uncountable: a great deal of, not many works.",
                },
                {
                  code: "T2-77",
                  where: "B",
                  quote: "Employers can automatically enrol young workers in pension and savings plans, which research shows greatly increases the number of people who save, because they must actively choose to opt out.",
                  mark: ["research shows"],
                  note: "research + singular verb, no article.",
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
                "**Task 2:** most abstract topic nouns are uncountable: education, health, pollution, crime, unemployment, technology. Use them without -s and without a/an when you mean the thing in general.",
                "**Task 1:** check every noun after a number: 3 million **tonnes**, 20 **percent** (no -s on percent), 5 **people**.",
                "**Band 9 control:** examiners notice when every uncountable noun is right across a whole essay. It is one of the easiest ways to move from frequent errors to error-free sentences.",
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
                ["many informations", "much information / a lot of information", "information is uncountable."],
                ["an advice", "a piece of advice / some advice", "advice is uncountable."],
                ["Researches shows", "Research shows / Studies show", "Use studies for a countable plural."],
                ["The people is …", "People are …", "people is plural."],
                ["I have many experiences in teaching.", "I have a lot of experience in teaching.", "experience = skill is uncountable."],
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
              id: "2.1",
              title: "Countable or uncountable",
              instr: "Choose the correct form.",
              items: [
                "Teachers should give students more (feedback / feedbacks).",
                "Air (pollution is / pollutions are) a serious problem in Hanoi.",
                "There (is / are) too much traffic in the centre.",
                "Several (study / studies) have shown the same result.",
                "The (news was / news were) shared on social media.",
              ],
              answers: ["feedback", "pollution is", "is", "studies", "news was"],
            },
          ],
        },
      ],
    },
    {
      code: "G-02",
      title: "Articles: a, an, the and no article",
      kicker: "Determiners · Writing and Speaking",
      topic: "Articles",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Add a, an or the where needed, or leave the gap empty: **“__ Internet has changed __ education. __ students can now watch __ lectures from __ best universities in __ world.”**" },
            { k: "p", text: "Answers: **The** Internet has changed (–) education. (–) Students can now watch (–) lectures from **the** best universities in **the** world." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule: five questions",
          body: [
            {
              k: "bullets",
              items: [
                "**1. Is it a singular countable noun?** It must have a determiner. If you mean one of many, or mention it for the first time, use **a / an**.",
                "**2. Does the reader know exactly which one?** Use **the**: because you mentioned it before, because a phrase or clause after it identifies it (the cost **of housing**, the people **who live there**), or because there is only one (the government, the environment, the internet).",
                "**3. Is it a superlative or an ordinal?** Use **the**: the most important, the first, the only.",
                "**4. Are you talking about a thing in general?** Use **no article** with plural and uncountable nouns: **Children** need play. **Tourism** brings money. Do not write “The tourism brings money”.",
                "**5. Is it a name?** Most countries, cities and people take no article (Vietnam, Hanoi). Names with Republic, Kingdom, States or a plural take the (the United States, the Philippines).",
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
                ["no article + plural (general)", "[[Children]] today are exposed to …", "All children, as a group."],
                ["no article + uncountable (general)", "[[Tourism]] can turn culture into …", "Tourism in general."],
                ["the + noun + of-phrase", "[[the number of]] part-time students", "The of-phrase identifies which number."],
                ["the + unique thing", "[[the internet]], [[the environment]], [[the public]]", "There is only one."],
                ["the + superlative / only", "[[the least common]] option", "Only one thing can be the least."],
                ["a / an + singular (one of many)", "[[a]] small number of young offenders", "Also in fixed quantity phrases."],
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
                  code: "T1-01",
                  where: "B",
                  quote: "In contrast, the number of part-time students fell from 410,000 to 230,000, with the sharpest drop of 80,000 between 2010 and 2015.",
                  mark: ["the number of", "the sharpest drop"],
                  note: "the + noun + of-phrase; the + superlative.",
                },
                {
                  code: "T2-20",
                  where: "A",
                  quote: "That said, a small number of young offenders are a genuine danger to others, and in such cases prison may be the only way to protect the public.",
                  mark: ["a small number of", "the only way", "the public"],
                  note: "a number of + plural verb; the only; the public (unique group).",
                },
                {
                  code: "T2-12",
                  where: "B",
                  quote: "Yet only a small proportion of animals in zoos belong to species that are actually returned to the wild, and many popular animals, such as lions and giraffes, are kept largely because they attract visitors.",
                  mark: ["animals in zoos", "the wild", "lions and giraffes"],
                  note: "General plurals with no article; the wild is a fixed unique place.",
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
                "**Task 2:** most nouns are general: Children, Parents, Technology, Governments. Before you write the in front of a general noun, ask: which ones exactly? If you cannot answer, remove the.",
                "**Task 1:** the is common because the chart defines things: the number of, the proportion of, the highest figure, the period. But years and percentages take no article: in 2010, 40% of …",
                "**Speaking:** article errors are less noticeable in speech, but a/an with singular nouns still matters: “I'm a student”, “I live in a small flat”.",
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
                ["The education is important.", "Education is important.", "General uncountable: no article."],
                ["I am student.", "I am a student.", "Singular countable nouns need a determiner."],
                ["Government should …", "The government should … / Governments should …", "Singular countable: the or plural."],
                ["the most of people", "most people / most of the people in my class", "most people for people in general."],
                ["in the 2010", "in 2010 / in the 2010s", "Years take no article; decades do."],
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
              id: "2.2",
              title: "Articles",
              instr: "Write a, an, the or – (no article).",
              items: [
                "__ unemployment is a serious problem for __ young people.",
                "The chart shows __ number of tourists who visited __ Vietnam.",
                "This was __ highest figure in __ period.",
                "My brother is __ engineer, and my sister works for __ United Nations.",
                "__ governments should protect __ environment.",
              ],
              answers: ["– / –", "the / –", "the / the", "an / the", "– / the"],
            },
          ],
        },
      ],
    },
    {
      code: "G-03",
      title: "Determiners and quantifiers: much, many, a number of, the majority of",
      kicker: "Determiners · Writing Task 1 and Task 2",
      topic: "Quantifiers",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Correct the sentence: **“The majority of household energy were used for heating, and less people used gas than before.”**" },
            { k: "p", text: "Answer: The majority of household energy **was** used for heating, and **fewer** people used gas than before. The verb agrees with the noun after **of**; **fewer** goes with countable plurals." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "Quantifiers tell the reader how much or how many. Some go only with countable nouns (many, few, fewer, a number of), some only with uncountable nouns (much, little, less, a great deal of, an amount of), and some with both (a lot of, most, some, the majority of, a proportion of)." },
            { k: "p", text: "With **the majority of**, **a proportion of**, **most of**, **some of** and percentages, the verb agrees with the noun after **of**: the majority of **workers were**; the majority of **energy was**. With **the number of** the verb is singular (the number **is**), but with **a number of** it is plural (a number of people **are**)." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["With countable plurals", "With uncountable nouns", "With both"],
              rows: [
                ["many, (very) few, a few, fewer", "much, (very) little, a little, less", "a lot of, plenty of, some, any, no, most"],
                ["a (large / small) number of", "a great deal of, a large amount of", "the majority of, a (large) proportion of, a quarter of"],
                ["several, a couple of, both, each, every (+ singular)", "–", "all, half of"],
              ],
            },
            {
              k: "formula",
              rows: [
                ["the majority of + plural noun + plural verb", "the majority of workers [[were]] …", "Agrees with workers."],
                ["the number of + plural noun + singular verb", "the number of cars [[has]] doubled", "The subject is number."],
                ["fewer than + number", "[[fewer than]] one adult in twenty", "Countable."],
                ["far / much less + uncountable", "[[far less]] money at the start", "Uncountable, with an intensifier."],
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
                  code: "T1-10",
                  where: "B",
                  quote: "In 1970, most people worked in agriculture, but by 2020 the services sector employed the majority of workers.",
                  mark: ["most people", "the majority of workers"],
                },
                {
                  code: "T1-45",
                  where: "A",
                  quote: "Overall, heating the home and heating water accounted for the majority of household energy use in both years, although their combined share decreased.",
                  mark: ["the majority of household energy use"],
                },
                {
                  code: "T1-07",
                  where: "B",
                  quote: "France's figure almost doubled in this period to 17%, while Japan, at 4.5%, was the only country where fewer than one adult in twenty was obese.",
                  mark: ["fewer than one adult in twenty"],
                },
                { code: "T2-42", where: "A", quote: "Renting also requires far less money at the start.", mark: ["far less money"] },
                {
                  code: "T2-74",
                  where: "B",
                  quote: "Work-related stress now affects a large proportion of employees, from factory workers to senior managers.",
                  mark: ["a large proportion of employees"],
                },
                {
                  code: "T2-45",
                  where: "B",
                  quote: "UNESCO, for example, has warned that a large proportion of the world's languages are endangered.",
                  mark: ["a large proportion of the world's languages are"],
                  note: "Plural verb because languages is plural.",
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
                "**Task 1:** quantifier phrases let you vary the language of figures: just over half of, a third of, the majority of, a small minority of, fewer than one in five. Unit V-19 in the Vocabulary book gives more.",
                "**Task 2:** avoid all and every unless you mean it. Many, most, a large proportion of and a significant number of make claims more careful and more accurate.",
                "**Band 9 control:** the agreement rule after of is one of the best tests of accuracy in Task 1. Check every verb after a proportion phrase.",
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
                ["less people", "fewer people", "people is countable."],
                ["The number of students have increased.", "The number of students has increased.", "The subject is number."],
                ["Most of people", "Most people", "Use of only with the, my, these: most of the people I know."],
                ["a large amount of cars", "a large number of cars", "amount is for uncountable nouns."],
                ["Every students has", "Every student has", "every + singular noun."],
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
              id: "2.3",
              title: "Quantifiers and agreement",
              instr: "Choose the correct form.",
              items: [
                "The number of visitors (has / have) doubled.",
                "A number of residents (has / have) complained.",
                "The majority of the budget (was / were) spent on health.",
                "There were (less / fewer) accidents in 2020.",
                "Governments spend (a great deal of / a large number of) money on defence.",
              ],
              answers: ["has", "have", "was", "fewer", "a great deal of"],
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
          id: "2.4",
          title: "Correct the paragraph",
          instr: "There are eight errors with nouns, articles and quantifiers. Rewrite the paragraph correctly.",
          lines: true,
          items: [
            "The technology has changed the education. Nowadays, the most of students use many softwares and get informations online. The number of online courses have increased, and less students go to the library.",
          ],
          answers: [
            "Technology has changed education. Nowadays, most students use a lot of software and get information online. The number of online courses has increased, and fewer students go to the library.",
          ],
        },
      ],
    },
  ],
};
