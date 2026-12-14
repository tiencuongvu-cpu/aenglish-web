/** Vocabulary book, Chapter 13: Health and food. */
import type { LangChapterBody } from "../types";

export const HEALTH: LangChapterBody = {
  kicker: "Part D · Topic vocabulary",
  intro: [
    "Health questions in Task 2 are usually about responsibility (individuals or governments?), about diet and obesity, or about technology and well-being. In Speaking, you will be asked about food, sport, sleep and your daily routine. The essays need the vocabulary of public health; the Speaking test needs the everyday language of habits and food.",
    "V-38 covers lifestyle, diet and fitness. V-39 covers healthcare and public health policy. V-40 is the spoken vocabulary of food, exercise and sleep.",
  ],
  covers: [
    "Lifestyle: a sedentary lifestyle, processed food, high in sugar, obesity, lack of exercise.",
    "Public health: healthcare, prevention, a health system, a tax on sugary drinks, campaigns.",
    "Responsibility: personal responsibility, the state, well-being.",
    "Speaking about food, sport and sleep: a big fan of, stay active, a short nap.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-14", "T2-15", "T2-36", "T2-56"] },
    { label: "Speaking", codes: ["P1-21", "P1-22", "P1-25"] },
  ],
  units: [
    {
      code: "V-38",
      title: "Lifestyle, diet and fitness",
      kicker: "Writing Task 2 · Health",
      topic: "Lifestyle",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Improve this Band 6 sentence: **“Young people eat a lot of junk food that has much sugar and they don't do sport, so they become fat.”**" },
            { k: "p", text: "Compare with T2-15 · Model A: **“… processed snacks that are high in salt, sugar and fat.”** and T2-36 · Model A: **“Smoking, poor diet, heavy drinking and lack of exercise …”**" },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "words",
              rows: [
                ["obesity", "noun", "being very overweight, in a way that harms health", "Rising rates of [[obesity]] and diabetes"],
                ["processed food", "noun", "food changed in a factory, often with added salt and sugar", "[[processed]] snacks"],
                ["high in", "phrase", "containing a lot of", "snacks that are [[high in]] salt, sugar and fat"],
                ["sedentary", "adjective", "spending a lot of time sitting", "a [[sedentary]] lifestyle"],
                ["lifestyle", "noun", "the way a person lives", "health problems are linked to [[lifestyle]]"],
                ["lack of exercise", "noun phrase", "not enough physical activity", "poor diet and [[lack of exercise]]"],
                ["diet", "noun", "the food a person usually eats", "a nation's [[diet]]"],
                ["well-being", "noun", "being healthy and happy", "mental [[well-being]]"],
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
                  code: "T2-15",
                  where: "A",
                  quote: "Teenagers who cannot cook depend on whatever is quick and ready to eat, which usually means instant noodles, takeaways and processed snacks that are high in salt, sugar and fat.",
                  mark: ["processed snacks", "high in salt, sugar and fat"],
                },
                {
                  code: "T2-36",
                  where: "A",
                  quote: "Smoking, poor diet, heavy drinking and lack of exercise all increase the risk of heart disease, diabetes and cancer, and these are choices that individuals make every day.",
                  mark: ["poor diet", "heavy drinking", "lack of exercise", "increase the risk of"],
                },
                {
                  code: "T2-36",
                  where: "A",
                  quote: "Those who emphasise personal responsibility point out that many of the most common health problems are linked to lifestyle.",
                  mark: ["are linked to lifestyle"],
                },
                {
                  code: "T2-56",
                  where: "A",
                  quote: "Many apps also reward progress with badges, charts and reminders, which makes exercise feel like a game rather than a duty.",
                  mark: ["feel like a game rather than a duty"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "colloc",
          title: "Collocations",
          body: [
            {
              k: "colloc",
              items: [
                { before: ["a healthy", "a balanced", "a poor"], word: "diet", after: [] },
                { before: ["increase", "reduce", "lower"], word: "the risk", after: ["of heart disease"] },
                { before: ["rising", "high"], word: "rates", after: ["of obesity"] },
                { before: ["take", "get", "do"], word: "exercise", after: ["regularly"] },
                { before: ["develop", "form", "break"], word: "habits", after: [] },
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
                ["People become fat.", "Obesity rates are rising. / People become overweight.", "fat is impolite and informal."],
                ["food has much sugar", "food is high in sugar", "high in is the natural phrase."],
                ["do sport regularly to have a good health", "exercise regularly to stay healthy", "health is uncountable, no a."],
                ["The risk of heart disease raises.", "The risk of heart disease rises / increases.", "raise needs an object."],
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
              id: "13.1",
              title: "Health words",
              instr: "Complete each sentence with one word.",
              items: [
                "Office workers often have a __ lifestyle.",
                "Many snacks are high __ salt and fat.",
                "Smoking increases the __ of cancer.",
                "Rising __ of obesity worry doctors.",
                "Fitness apps can make exercise feel like a game rather than a __.",
              ],
              answers: ["sedentary", "in", "risk", "rates", "duty"],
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
                { text: "Smoking, poor diet, heavy drinking and lack of exercise all increase the risk of heart disease, diabetes and cancer, and these are choices that individuals make every day.", code: "T2-36 A" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-39",
      title: "Healthcare and public health policy",
      kicker: "Writing Task 2 · Health",
      topic: "Public health",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "What is the difference between **health care** for one patient and **public health**?" },
            { k: "p", text: "Healthcare treats individual patients (hospitals, doctors). Public health protects the whole population, often by prevention (clean water, vaccinations, food rules, campaigns)." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "words",
              rows: [
                ["public health", "noun", "the health of the population as a whole", "the best way to improve [[public health]]"],
                ["healthcare", "noun", "medical services", "providing affordable [[healthcare]]"],
                ["prevent / prevention", "verb / noun", "stop something before it happens", "diseases that could have been [[prevented]]"],
                ["regulate", "verb", "control by rules", "[[regulating]] food"],
                ["a burden on", "noun", "a heavy cost or duty", "a heavy [[burden on]] health systems"],
                ["campaign", "noun", "planned activities to change behaviour", "[[campaigns]] about exercise"],
                ["take charge of", "phrase", "take control and responsibility", "governments should [[take charge of]] citizens' well-being"],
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
                  code: "T2-36",
                  where: "A",
                  quote: "By controlling pollution, regulating food, designing safer cities and providing affordable healthcare, governments make healthy behaviour realistic for everyone, not only for the wealthy.",
                  mark: ["regulating food", "providing affordable healthcare"],
                },
                {
                  code: "T2-36",
                  where: "B",
                  quote: "Governments already provide hospitals, vaccinations and clean water, and some people think they should go further by taxing unhealthy food, banning smoking in public and running campaigns about exercise.",
                  mark: ["vaccinations", "running campaigns about exercise"],
                },
                {
                  code: "T2-36",
                  where: "B",
                  quote: "Even in countries with excellent public health systems, millions of people develop diseases that could have been prevented by changes in their lifestyle.",
                  mark: ["public health systems", "could have been prevented"],
                },
                {
                  code: "T2-14",
                  where: "B",
                  quote: "A tax changes the companies' calculations: to protect their sales, they have a strong reason to reduce sugar, salt and fat in their recipes and to promote healthier lines.",
                  mark: ["promote healthier lines"],
                },
                {
                  code: "T2-15",
                  where: "B",
                  quote: "Measures that change this environment, such as healthy school lunches, limits on junk-food advertising and taxes on sugary drinks, would therefore do more for young people's health.",
                  mark: ["limits on junk-food advertising", "taxes on sugary drinks"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Choosing the right word",
          body: [
            {
              k: "compare",
              head: ["Word", "Meaning", "Example"],
              rows: [
                ["cure", "make a sick person well", "There is no cure for the common cold."],
                ["treat", "give medical care", "Doctors treat patients with diabetes."],
                ["prevent", "stop it happening", "Vaccinations prevent disease."],
                ["tackle", "deal with a wide problem", "tackle obesity"],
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
                ["Government should cure obesity.", "Governments should tackle obesity.", "You cure a patient, not a social problem."],
                ["prevent people to smoke", "prevent people from smoking", "prevent someone from + -ing."],
                ["The healthcare are expensive.", "Healthcare is expensive.", "Uncountable."],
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
              id: "13.2",
              title: "Choose the word",
              instr: "Choose the correct word.",
              items: [
                "Vaccinations (prevent / cure) many serious diseases.",
                "Governments should (regulate / control on) the sugar in children's food.",
                "Obesity places a heavy (burden / load) on hospitals.",
                "A national (campaign / advertisement) encouraged people to walk more.",
                "Doctors (treat / tackle) thousands of patients every year.",
              ],
              answers: ["prevent", "regulate", "burden", "campaign", "treat"],
            },
          ],
        },
      ],
    },
    {
      code: "V-40",
      title: "Speaking about health, food and sport",
      kicker: "Speaking Parts 1 to 3 · Health",
      topic: "Daily habits",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Answer: **Do you like cooking?** Then compare with the models. A good Part 1 answer gives a direct answer, a reason and one concrete detail." },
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
                  code: "P1-21",
                  where: "Q2B",
                  quote: "I'm not a great cook, but I've mastered a few simple dishes, like tomato and egg soup and caramelised pork.",
                  mark: ["I've mastered a few simple dishes"],
                },
                {
                  code: "P1-21",
                  where: "Q3A",
                  quote: "Eating out is nice for special occasions, but restaurant dishes are often quite salty or oily.",
                  mark: ["salty or oily"],
                },
                {
                  code: "P1-22",
                  where: "Q1A",
                  quote: "We're not particularly good, but it's a great way to get some exercise and have a laugh at the same time.",
                  mark: ["get some exercise", "have a laugh"],
                },
                { code: "P1-22", where: "Q3A", quote: "Now that I'm busier, I have to make a conscious effort to stay active.", mark: ["make a conscious effort to stay active"] },
                {
                  code: "P1-25",
                  where: "Q1B",
                  quote: "I used to stay up late scrolling, but I've become much stricter with myself, and my concentration in class has improved a lot.",
                  mark: ["stay up late scrolling"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "idiom",
          title: "Written to spoken: say it naturally",
          body: [
            {
              k: "register",
              head: ["In a Task 2 essay", "In the Speaking test"],
              rows: [
                ["take regular exercise", "stay active, get some exercise"],
                ["a sedentary lifestyle", "sitting down all day"],
                ["processed food high in fat", "junk food, oily food"],
                ["sleep deprivation", "not getting enough sleep"],
                ["I enjoy it greatly.", "I'm a big fan of it."],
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
                ["I play swimming.", "I go swimming.", "go + -ing for activities; play for games with a ball."],
                ["I do exercise at gym.", "I work out at the gym.", "the gym."],
                ["I'm a big fan with pho.", "I'm a big fan of pho.", "a fan of."],
                ["I sleep late (meaning: go to bed late).", "I stay up late.", "sleep late = wake up late."],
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
              id: "13.3",
              title: "Your answers",
              instr: "Answer in two or three sentences, using one phrase from the models. Sample answers are in the key.",
              lines: true,
              items: ["Do you do any sport?", "Do you prefer eating at home or eating out?", "How many hours do you usually sleep?"],
              answers: [
                "Not as much as I'd like. I go swimming at weekends, and now that I'm working I have to make a conscious effort to stay active.",
                "Eating at home, mainly because you know exactly what goes into the food. Restaurant dishes are often quite salty or oily.",
                "About seven on a good night, but during busy weeks I stay up late and only get five or six, which I really feel the next day.",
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
      body: [
        {
          k: "exercise",
          id: "13.4",
          title: "Topic paragraph",
          instr: "Question: Is good health mainly the responsibility of individuals or governments? Write a body paragraph that argues for governments. Use at least five words from this chapter. A model answer is in the key.",
          lines: true,
          items: ["Whose job is good health?"],
          answers: [
            "Although lifestyle choices matter, governments have the greater power to improve public health. Individuals cannot choose a healthy diet if fresh food is expensive and processed snacks high in sugar are everywhere. By regulating food, taxing sugary drinks and providing affordable healthcare, the state can make healthy choices realistic for everyone. Campaigns and better school lunches can also prevent illness before it develops, which reduces the burden on hospitals.",
          ],
        },
      ],
    },
  ],
};
