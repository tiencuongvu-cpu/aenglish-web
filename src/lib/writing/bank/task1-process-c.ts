import type { Task1Prompt } from "../types";

export const TASK1_PROCESS_C: Task1Prompt[] = [
  {
    id: "t1-process-09",
    task: 1,
    type: "process",
    topic: "health",
    title: "The life cycle of a mosquito",
    prompt: "The diagram below shows the life cycle of a mosquito.",
    visuals: [
      {
        kind: "process",
        natural: true,
        cycle: true,
        title: "The life cycle of a mosquito (in warm weather)",
        steps: [
          { label: "Eggs", note: "The female lays 100–200 eggs on still water. They hatch in 2–3 days.", icon: "eggs" },
          { label: "Larva", note: "Lives in the water and breathes through a tube at the surface. Sheds its skin four times over 7–10 days.", icon: "larva" },
          { label: "Pupa", note: "Does not feed. Changes into an adult inside its case in 2–3 days.", icon: "pupa" },
          { label: "Adult emerges", note: "Rests on the water surface until its wings are dry and hard.", icon: "mosquito" },
          { label: "Blood meal", note: "Only the female bites, because she needs blood to develop her eggs.", icon: "drop" },
        ],
      },
    ],
    plan: {
      thinking: [
        "A natural cycle with five stages. Four stages are in water; only the adult lives in the air.",
        "Add up the time: about 2 weeks from egg to adult in warm weather (2–3 + 7–10 + 2–3 days).",
        "Explain why the cycle is complete: the female needs a blood meal before she lays eggs again.",
        "Use the present simple, mostly active (the larva breathes, the female lays).",
      ],
      thesis: "The mosquito passes through four stages, egg, larva, pupa and adult, three of which take place in water, and the cycle repeats when the adult female takes a blood meal and lays new eggs.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["shows the life cycle → 'how a mosquito develops from an egg into an adult and reproduces'"] },
        { role: "Overview", idea: "Stages, water vs air, cycle, total time.", develop: ["Four main stages + blood meal.", "First three in water.", "About two weeks from egg to adult."] },
        { role: "Body 1", idea: "Eggs and larva.", develop: ["100–200 eggs on still water, hatch in 2–3 days.", "Larva breathes through a tube, sheds skin 4 times over 7–10 days."] },
        { role: "Body 2", idea: "Pupa, adult, blood meal.", develop: ["Pupa does not feed, 2–3 days.", "Adult dries wings on the surface.", "Female bites to develop eggs → cycle begins again."] },
      ],
      language: ["passes through", "hatch into", "sheds its skin", "emerges from", "in order to", "the cycle begins again"],
    },
    samples: [
      {
        approach: "Water stages, then the adult",
        text: `The diagram illustrates the life cycle of a mosquito, showing how it develops from an egg into an adult that is able to reproduce.

Overall, the mosquito passes through four main stages: egg, larva, pupa and adult. The first three all take place in water, and in warm weather the insect takes roughly two weeks to develop from an egg into an adult. The cycle is completed when the adult female feeds on blood and lays a new batch of eggs.

The cycle begins when a female mosquito lays between 100 and 200 eggs on the surface of still water. After two to three days, these hatch into larvae, which live in the water and breathe through a tube that reaches the surface. Over the next seven to ten days, each larva grows quickly, shedding its skin four times.

The larva then becomes a pupa. At this stage, it does not feed at all, and within two to three days it changes into an adult inside its case. The adult emerges and rests on the surface of the water until its wings are dry and hard enough for flight. Finally, the female bites an animal or person, because she needs blood in order to develop her eggs, and the cycle starts again.`,
        notes: {
          ta: "All five stages are covered with their key details and timings, and the overview adds a valid calculation (about two weeks from egg to adult: 2–3 + 7–10 + 2–3 days) and the key point that three stages are in water. The reason for the blood meal shows full understanding of why the cycle repeats.",
          cc: "Clear progression from egg to adult, with the cycle closing in the final sentence ('and the cycle starts again'). Reference words ('these hatch into larvae', 'The larva then becomes a pupa', 'At this stage') link each stage to the previous one.",
          lr: "Accurate biological vocabulary ('hatch into larvae', 'shedding its skin', 'emerges', 'a new batch of eggs') used naturally. Correct irregular plural 'larvae'.",
          gra: "A participle clause ('shedding its skin four times'), relative clauses, time clauses ('until its wings are dry and hard enough for flight', 'within two to three days'), and reason and purpose clauses. Error-free.",
        },
        study: {
          grammar: [
            ["Participle clause for an accompanying action", "each larva grows quickly, shedding its skin four times", "Adds a second action without a new clause."],
            ["'until' + adjective + 'enough for'", "rests on the surface of the water until its wings are dry and hard enough for flight", "Shows when a stage ends."],
            ["'in order to' for purpose", "she needs blood in order to develop her eggs", "Explains the reason behind a natural behaviour."],
          ],
          vocab: [
            ["larvae", "young insects in the stage after the egg (singular: larva)"],
            ["batch", "a group produced at the same time"],
            ["emerges", "comes out"],
            ["reproduce", "produce young"],
            ["still water", "water that does not move or flow"],
          ],
          phrases: ["passes through four main stages", "a new batch of eggs", "hatch into larvae", "shedding its skin", "the cycle starts again"],
          sentences: ["The cycle is completed when the adult female feeds on blood and lays a new batch of eggs."],
        },
      },
      {
        approach: "Stage by stage with total time",
        text: `The diagram shows the stages in the life of a mosquito, from the laying of eggs to the moment the adult female is ready to lay eggs of her own.

It is clear that the mosquito's development is a continuous cycle with five stages. Water is essential to the process, since the eggs, larvae and pupae all live in it, and only the fully formed adult leaves it. In warm conditions, the whole journey from egg to adult takes about a fortnight.

At the start of the cycle, the female deposits 100 to 200 eggs on still water, and these hatch within two to three days. The larvae that come out remain in the water, taking in air through a tube at the surface. They spend seven to ten days feeding and growing, during which time they shed their skin on four occasions.

In the following stage, each larva turns into a pupa, a non-feeding form in which the adult body develops over two to three days. Once it has emerged, the young adult rests on the water until its wings have dried and hardened. The female must then find a blood meal, as this provides what she needs to produce eggs, which brings the cycle back to its beginning.`,
        notes: {
          ta: "Every stage and figure is reported accurately, and the overview gives two strong key features: the role of water and the total time (a fortnight). The final sentence explains why the female bites, linking the end of the cycle to its start.",
          cc: "Paragraphing follows the life cycle logically. Relative clauses such as 'during which time' and 'in which the adult body develops' carry the description forward, and 'which brings the cycle back to its beginning' closes the loop neatly.",
          lr: "'Deposits', 'taking in air', 'on four occasions', 'a non-feeding form', 'fully formed adult', 'a fortnight' show a wide, precise range and good paraphrase of the diagram.",
          gra: "'During which time', 'in which', a present perfect in a time clause ('Once it has emerged', 'until its wings have dried'), and a sentence relative clause ('which brings the cycle back'). Fully accurate.",
        },
        study: {
          grammar: [
            ["'during which time'", "They spend seven to ten days feeding and growing, during which time they shed their skin on four occasions.", "Adds what happens inside a period."],
            ["Present perfect in a time clause", "Once it has emerged, the young adult rests on the water until its wings have dried and hardened.", "Stresses that one stage is complete first."],
            ["Sentence relative clause ', which…'", "as this provides what she needs to produce eggs, which brings the cycle back to its beginning", "'which' refers to the whole idea before it."],
          ],
          vocab: [
            ["deposits", "puts down or leaves"],
            ["a fortnight", "two weeks"],
            ["fully formed", "completely developed"],
            ["on four occasions", "four times"],
            ["hardened", "became hard"],
          ],
          phrases: ["Water is essential to the process", "only the fully formed adult leaves it", "takes about a fortnight", "taking in air", "brings the cycle back to its beginning"],
          sentences: ["Water is essential to the process, since the eggs, larvae and pupae all live in it, and only the fully formed adult leaves it."],
        },
      },
    ],
  },
  {
    id: "t1-process-10",
    task: 1,
    type: "process",
    topic: "cities",
    title: "Turning city food waste into compost",
    prompt: "The diagram below shows how food waste from homes in a city is turned into compost.",
    visuals: [
      {
        kind: "process",
        cycle: true,
        title: "Food waste composting in a city",
        steps: [
          { label: "Collection", note: "Households put food scraps in small caddies, collected weekly.", icon: "bin" },
          { label: "Shredding", note: "At the plant, waste is shredded and mixed with garden waste.", icon: "shredder" },
          { label: "Heating", note: "The mixture is heated to 60–70°C in sealed tunnels for two weeks to kill harmful bacteria.", icon: "flame" },
          { label: "Maturing", note: "Compost is laid in long rows outdoors for 8–10 weeks and turned regularly.", icon: "heap" },
          { label: "Screening", note: "Compost is sieved to remove plastic and large pieces.", icon: "sieve" },
          { label: "Use on farms", note: "Compost is sold to farmers and gardeners to enrich the soil.", icon: "field" },
          { label: "Food grown", note: "Crops grown in the soil are sold back to households.", icon: "plant" },
        ],
      },
    ],
    plan: {
      thinking: [
        "A man-made cycle with 7 stages: food waste goes from homes to a plant, becomes compost, helps grow food, and the food returns to homes.",
        "The processing at the plant (shredding to screening) takes about 10–12 weeks in total: 2 weeks heating + 8–10 weeks maturing.",
        "Group: collection; processing at the plant; use and return.",
        "Mix passive (waste is shredded) with time phrases (for two weeks, at 60–70°C).",
      ],
      thesis: "Composting city food waste is a seven-stage cycle in which household scraps are collected, processed at a plant over roughly three months, and returned to the soil, where they help to grow food for the same households.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["food waste from homes is turned into compost → 'how scraps from city kitchens become compost'"] },
        { role: "Overview", idea: "Cycle, seven stages, longest stage.", develop: ["Starts and ends with households.", "Plant stages take about 10–12 weeks; maturing is the longest."] },
        { role: "Body 1", idea: "Collection to heating.", develop: ["Caddies, weekly.", "Shredded + garden waste.", "60–70°C sealed tunnels, two weeks, kills bacteria."] },
        { role: "Body 2", idea: "Maturing to food grown.", develop: ["Rows outdoors, 8–10 weeks, turned.", "Sieved.", "Sold to farmers; food back to households."] },
      ],
      language: ["is mixed with", "in order to kill", "is laid out", "is turned regularly", "enrich the soil", "completing the cycle"],
    },
    samples: [
      {
        approach: "From kitchen to plant to field",
        text: `The diagram illustrates how food scraps from households in a city are turned into compost and eventually return to people's homes as food.

Overall, the process is a cycle made up of seven stages, which begins and ends with households. The treatment of the waste at the composting plant forms the core of the process and takes around three months, with the maturing stage being by far the longest.

At the start of the cycle, residents put their food scraps into small caddies, which are collected every week. On arrival at the plant, the waste is shredded and mixed with garden waste. This mixture is then heated to between 60 and 70°C in sealed tunnels for two weeks, which kills any harmful bacteria.

After heating, the compost is laid out in long rows in the open air, where it is left to mature for eight to ten weeks and turned regularly. It is then sieved to remove any plastic and large pieces. The finished compost is sold to farmers and gardeners, who use it to enrich their soil. In the final stage, the crops grown in this soil are sold back to households, completing the cycle.`,
        notes: {
          ta: "All seven stages are included with the key details (weekly collection, 60–70°C for two weeks, 8–10 weeks maturing). The overview correctly identifies the cycle, its start and end point, and the length of processing at the plant (2 + 8–10 weeks ≈ three months), with maturing as the longest stage.",
          cc: "The body paragraphs split the cycle logically, and the closing participle 'completing the cycle' links the end back to the beginning. 'On arrival at the plant', 'This mixture' and 'After heating' create smooth links.",
          lr: "Natural, precise vocabulary: 'food scraps', 'caddies', 'shredded', 'sealed tunnels', 'harmful bacteria', 'left to mature', 'sieved', 'enrich their soil'.",
          gra: "Passives with time and place phrases, a 'with' + noun + -ing structure ('with the maturing stage being by far the longest'), relative clauses with 'where' and 'who', and a final participle clause. Error-free.",
        },
        study: {
          grammar: [
            ["'with' + noun + -ing", "with the maturing stage being by far the longest", "Adds a detail to the overview in one compact phrase."],
            ["'On arrival at…'", "On arrival at the plant, the waste is shredded and mixed with garden waste.", "A formal noun phrase instead of 'When it arrives'."],
            ["Final participle clause of result", "the crops grown in this soil are sold back to households, completing the cycle", "A neat way to close a cycle description."],
          ],
          vocab: [
            ["scraps", "small leftover pieces of food"],
            ["caddies", "small containers"],
            ["shredded", "cut or torn into small pieces"],
            ["sieved", "passed through a net to separate large pieces"],
            ["enrich", "make better by adding something"],
          ],
          phrases: ["forms the core of the process", "by far the longest", "in the open air", "left to mature", "harmful bacteria"],
          sentences: ["The treatment of the waste at the composting plant forms the core of the process and takes around three months, with the maturing stage being by far the longest."],
        },
      },
      {
        approach: "Emphasising time and purpose",
        text: `The diagram shows the process by which household food waste in a city is converted into compost that is used to grow new food.

It is clear that this is a circular system with seven steps. Waste leaves homes as scraps and comes back as crops, and most of the time is spent at the composting plant, where the material is treated for roughly ten to twelve weeks before it can be used.

The first step is the weekly collection of food scraps, which residents place in small caddies. These are taken to a composting plant, where the waste is cut into small pieces by a shredder and combined with garden waste. The mixture is kept in sealed tunnels at a temperature of 60–70°C for a fortnight, a stage that is essential in order to kill harmful bacteria.

Following this, the material is moved outdoors and arranged in long rows to mature. During this eight- to ten-week period, it is turned at regular intervals. Before it leaves the plant, the compost is screened to take out plastic and other large items. It is then sold to farmers and gardeners as a way of improving the soil, and the food grown there finally makes its way back to households.`,
        notes: {
          ta: "Every stage is reported accurately. The overview contains a precise calculation of the total time at the plant (two weeks plus eight to ten weeks = ten to twelve weeks) and a memorable summary of the cycle (scraps out, crops back).",
          cc: "Logical chain from start to finish, with reference words ('These', 'The mixture', 'During this eight- to ten-week period') and sequencers ('The first step', 'Following this', 'Before it leaves the plant', 'finally').",
          lr: "'Circular system', 'combined with', 'at regular intervals', 'as a way of improving the soil' and 'makes its way back' are flexible and natural. Numbers are expressed in different ways ('a fortnight', 'ten to twelve weeks').",
          gra: "A compound adjective ('eight- to ten-week period'), noun phrases in apposition ('a stage that is essential'), passive forms, and 'by which'. Error-free.",
        },
        study: {
          grammar: [
            ["Compound adjective with numbers", "During this eight- to ten-week period, it is turned at regular intervals.", "Note: 'ten-week' (no -s) before a noun."],
            ["Apposition to comment on a stage", "for a fortnight, a stage that is essential in order to kill harmful bacteria", "Explains why a stage matters."],
            ["Parallel contrast", "Waste leaves homes as scraps and comes back as crops", "A memorable, balanced sentence for an overview."],
          ],
          vocab: [
            ["circular", "going round and returning to the start"],
            ["converted", "changed into something else"],
            ["at regular intervals", "again and again with the same time between"],
            ["residents", "people who live in a place"],
            ["screened", "checked and cleaned by removing unwanted items"],
          ],
          phrases: ["a circular system with seven steps", "comes back as crops", "at regular intervals", "as a way of improving the soil", "makes its way back to households"],
          idioms: [["makes its way back to households", "make your way back = return, often gradually"]],
          sentences: ["Waste leaves homes as scraps and comes back as crops"],
        },
      },
    ],
  },
  {
    id: "t1-process-11",
    task: 1,
    type: "process",
    topic: "culture",
    title: "Making traditional rice paper by hand",
    prompt: "The diagram below shows how traditional rice paper (used for spring rolls) is made by hand in a Vietnamese village.",
    visuals: [
      {
        kind: "process",
        title: "Making rice paper by hand",
        steps: [
          { label: "Soaking", note: "Rice is washed and soaked in water for about 8 hours.", icon: "bowl" },
          { label: "Grinding", note: "The rice is ground with water into a smooth, thin batter.", icon: "grinder" },
          { label: "Steaming", note: "A ladle of batter is spread thinly over a cloth stretched above boiling water and steamed for about 30 seconds.", icon: "steam" },
          { label: "Lifting", note: "The soft sheet is lifted off with a bamboo stick.", icon: "stick" },
          { label: "Sun-drying", note: "Sheets are laid on woven bamboo racks and dried in the sun for 4–6 hours.", icon: "rack" },
          { label: "Stacking and packing", note: "Dry sheets are stacked, counted and packed for market.", icon: "packet" },
        ],
      },
    ],
    plan: {
      thinking: [
        "A man-made, linear process with 6 stages, done by hand with simple tools (cloth, bamboo stick, bamboo racks).",
        "Time contrast: soaking takes about 8 hours and drying 4–6 hours, but steaming takes only about 30 seconds.",
        "Group: preparing the batter (soaking, grinding); making the sheets (steaming, lifting); finishing (drying, packing).",
        "Explain 'batter' simply. Use the passive.",
      ],
      thesis: "Making rice paper by hand takes six stages: the rice is turned into batter, the batter is steamed into thin sheets, and the sheets are sun-dried and packed, with the slowest stages at the beginning and the end.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["how traditional rice paper is made by hand → 'the traditional method of producing rice paper in a Vietnamese village'"] },
        { role: "Overview", idea: "Six stages, simple tools, time contrast.", develop: ["Rice grains → packs for market.", "Soaking and drying take hours; steaming takes seconds."] },
        { role: "Body 1", idea: "Soaking to steaming.", develop: ["Washed, soaked 8 hours.", "Ground into batter.", "Spread on cloth over boiling water, 30 seconds."] },
        { role: "Body 2", idea: "Lifting to packing.", develop: ["Bamboo stick.", "Bamboo racks, sun, 4–6 hours.", "Stacked, counted, packed."] },
      ],
      language: ["is soaked for", "is ground into", "is spread thinly", "is lifted off", "is laid on", "packed for market"],
    },
    samples: [
      {
        approach: "Batter, sheets, drying",
        text: `The diagram illustrates the traditional method used in a Vietnamese village to produce rice paper by hand.

Overall, the process consists of six stages, beginning with raw rice and ending with packs of rice paper ready for market. It relies on simple equipment such as cloth and bamboo, and there is a striking contrast in timing: the first and fifth stages take several hours, while the key steaming stage lasts only about thirty seconds.

First, the rice is washed and left to soak in water for around eight hours. It is then ground together with water to produce a smooth, thin batter. In the third stage, a ladle of this batter is spread thinly over a piece of cloth that is stretched above a pot of boiling water, and it is steamed for roughly thirty seconds.

Once cooked, the soft sheet is carefully lifted off the cloth with a bamboo stick. The sheets are then laid on woven bamboo racks and dried in the sun for four to six hours. In the final stage, the dry rice paper is stacked, counted and packed, ready to be taken to market.`,
        notes: {
          ta: "All six stages and their timings are reported accurately. The overview notes the start and end points, the simple tools, and a clear key feature (long soaking and drying versus a 30-second steaming stage), which shows real analysis of the diagram.",
          cc: "The stages are grouped logically, and cohesive devices such as 'this batter', 'Once cooked' and 'The sheets' make the sequence flow. Sequencers are varied ('First', 'In the third stage', 'In the final stage').",
          lr: "Precise, natural vocabulary for food production: 'left to soak', 'ground together with water', 'batter', 'a ladle of', 'spread thinly', 'woven bamboo racks', 'ready for market'.",
          gra: "Passive forms including the irregular past participle 'ground', a reduced time clause ('Once cooked'), a relative clause ('that is stretched above a pot of boiling water'), and a colon to introduce the timing contrast. Error-free.",
        },
        study: {
          grammar: [
            ["Irregular passive: 'is ground'", "It is then ground together with water to produce a smooth, thin batter.", "grind – ground – ground. A common mistake is 'grinded'."],
            ["Reduced time clause 'Once' + past participle", "Once cooked, the soft sheet is carefully lifted off the cloth with a bamboo stick.", "Shorter than 'Once it has been cooked'."],
            ["Colon to explain a contrast", "there is a striking contrast in timing: the first and fifth stages take several hours, while the key steaming stage lasts only about thirty seconds", "Introduces the detail after a general statement."],
          ],
          vocab: [
            ["batter", "a thin mixture of flour or ground rice and water"],
            ["ladle", "a large deep spoon for liquids"],
            ["woven", "made by crossing strips over and under each other"],
            ["striking", "very noticeable"],
            ["equipment", "the tools needed for a job"],
          ],
          phrases: ["left to soak", "a striking contrast in timing", "spread thinly over a piece of cloth", "woven bamboo racks", "ready to be taken to market"],
          sentences: ["It relies on simple equipment such as cloth and bamboo, and there is a striking contrast in timing"],
        },
      },
      {
        approach: "Stage by stage, highlighting the craft",
        text: `The diagram shows how rice paper, which is used to make spring rolls, is traditionally made by hand in a Vietnamese village.

It is clear that the method is a linear, six-stage process that turns rice grains into thin, dry sheets. Most of the time is spent waiting for the rice to soften and for the sheets to dry, whereas the actual cooking of each sheet is extremely quick.

The process starts with washing the rice and soaking it for about eight hours to soften the grains. The softened rice is then ground with water until it becomes a smooth, runny batter. Next comes the stage that requires the most skill: a ladle of batter is poured onto a cloth stretched tightly over boiling water, spread into a thin circle and steamed for approximately half a minute.

The cooked sheet, which is still soft, is lifted off with a bamboo stick and transferred onto a woven bamboo rack. These racks are left in the sun for four to six hours until the sheets are completely dry, which also gives the paper its familiar criss-cross pattern. Finally, the finished sheets are stacked, counted and packed before being sold at market.`,
        notes: {
          ta: "All stages are covered accurately with every timing. The overview identifies the type of process, its start and end, and the key contrast in time. The remark about the criss-cross pattern is a reasonable inference from the woven racks and does not distort the data.",
          cc: "'Next comes the stage that requires the most skill' and 'These racks' guide the reader smoothly. Each paragraph covers a logical group of stages from the overview.",
          lr: "'Runny batter', 'stretched tightly', 'transferred onto', 'half a minute' and 'familiar criss-cross pattern' show flexible, precise vocabulary and good paraphrase of the numbers.",
          gra: "Inversion after a fronted adverb ('Next comes the stage…'), gerund phrases as subjects of prepositions ('starts with washing'), relative clauses, a 'which' clause referring to a whole idea, and a passive gerund ('before being sold'). Error-free.",
        },
        study: {
          grammar: [
            ["Inversion: 'Next comes…'", "Next comes the stage that requires the most skill", "Puts focus on the most important stage."],
            ["'starts with' + -ing", "The process starts with washing the rice and soaking it for about eight hours", "Gerunds after a preposition to begin a process."],
            ["'until' for the end point of a stage", "These racks are left in the sun for four to six hours until the sheets are completely dry", "Shows the condition that ends a stage."],
          ],
          vocab: [
            ["runny", "thin and liquid, flowing easily"],
            ["transferred", "moved from one place to another"],
            ["criss-cross", "lines crossing each other many times"],
            ["approximately", "about; roughly"],
            ["traditionally", "in the way it has been done for a long time"],
          ],
          phrases: ["a linear, six-stage process", "the stage that requires the most skill", "stretched tightly over boiling water", "half a minute", "its familiar criss-cross pattern"],
          sentences: ["Most of the time is spent waiting for the rice to soften and for the sheets to dry, whereas the actual cooking of each sheet is extremely quick."],
        },
      },
    ],
  },
];
