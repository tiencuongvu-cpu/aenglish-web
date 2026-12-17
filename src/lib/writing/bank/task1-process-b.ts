import type { Task1Prompt } from "../types";

export const TASK1_PROCESS_B: Task1Prompt[] = [
  {
    id: "t1-process-06",
    task: 1,
    type: "process",
    topic: "environment",
    title: "How waste paper is recycled",
    prompt: "The diagram below shows how waste paper is recycled to make new paper products.",
    visuals: [
      {
        kind: "process",
        title: "Recycling waste paper",
        steps: [
          { label: "Collection", note: "Used paper is collected from homes and offices in recycling bins.", icon: "bin" },
          { label: "Sorting", note: "Paper is sorted by type and grade at a recycling centre.", icon: "sort" },
          { label: "Pulping", note: "Paper is mixed with water and chemicals and broken down into pulp.", icon: "mixer" },
          { label: "Screening", note: "Pulp is passed through screens to remove staples, plastic and glue.", icon: "sieve" },
          { label: "De-inking", note: "Air bubbles lift ink off the fibres; the ink is skimmed away.", icon: "bubbles" },
          { label: "Pressing", note: "Clean pulp is spread on a mesh and pressed between rollers to remove water.", icon: "roller" },
          { label: "Drying", note: "Heated rollers dry the sheet.", icon: "hotair" },
          { label: "Rolling and cutting", note: "Paper is wound onto large rolls and cut for new products.", icon: "paperroll" },
        ],
      },
    ],
    plan: {
      thinking: [
        "A man-made, linear process with 8 stages, from the recycling bin to new paper.",
        "Two clear phases: preparing the waste paper (collection to de-inking) and turning clean pulp into new paper (pressing to cutting).",
        "Keep the purpose of each cleaning stage: screening removes solid items, de-inking removes ink.",
        "Use the passive and a variety of sequencers: initially, once, at this point, subsequently, finally.",
      ],
      thesis: "Paper recycling has eight stages in two phases: the waste is collected, sorted and cleaned into pulp, and the pulp is then pressed, dried and cut into new paper.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["how waste paper is recycled → 'the process by which used paper is turned into new paper'"] },
        { role: "Overview", idea: "Stages, start, end, two phases.", develop: ["Eight stages.", "Collection → rolls of new paper.", "Cleaning the pulp takes up the middle of the process."] },
        { role: "Body 1", idea: "Collection to de-inking.", develop: ["Collected from homes and offices; sorted by grade.", "Pulped with water and chemicals.", "Screened (staples, plastic, glue); de-inked with air bubbles."] },
        { role: "Body 2", idea: "Pressing to cutting.", develop: ["Spread on mesh, pressed by rollers.", "Dried on heated rollers.", "Wound onto rolls and cut."] },
      ],
      language: ["is broken down into", "is passed through", "so that", "at this point", "is wound onto", "ready to be"],
    },
    samples: [
      {
        approach: "Two phases: cleaning, then remaking",
        text: `The diagram illustrates the process by which used paper is turned into new paper products.

Overall, there are eight stages in the process, which can be divided into two phases. In the first, waste paper is collected and gradually cleaned until it becomes pure pulp, while in the second, this pulp is turned back into sheets of paper.

The process begins with the collection of used paper from homes and offices in recycling bins. At a recycling centre, it is then sorted according to type and grade. Next, the paper is mixed with water and chemicals and broken down into a wet pulp. This pulp is passed through screens, which remove unwanted items such as staples, plastic and glue. After this, air bubbles are used to lift the ink off the fibres, and the ink is skimmed away.

In the second phase, the clean pulp is spread onto a mesh and pressed between rollers so that most of the water is squeezed out. The resulting sheet is then dried by heated rollers. Finally, the new paper is wound onto large rolls, which are cut to size for a range of new products.`,
        notes: {
          ta: "All eight stages are covered in order, with the key purpose of each cleaning step (screens remove staples, plastic and glue; air bubbles lift the ink). The overview gives the number of stages and the two phases, which is the main feature of a process diagram.",
          cc: "The body paragraphs match the two phases named in the overview. Sequencing is varied and natural ('The process begins with', 'Next', 'After this', 'In the second phase', 'Finally'), and 'This pulp' and 'The resulting sheet' link each stage to the one before.",
          lr: "Precise process vocabulary: 'broken down into a wet pulp', 'skimmed away', 'squeezed out', 'wound onto large rolls', 'cut to size'. The diagram notes are paraphrased rather than copied.",
          gra: "Accurate present simple passives throughout, a purpose clause ('so that most of the water is squeezed out'), non-defining relative clauses ('which remove unwanted items', 'which are cut to size') and a noun phrase as subject ('the collection of used paper'). Error-free.",
        },
        study: {
          grammar: [
            ["'the process by which…'", "the process by which used paper is turned into new paper products", "A formal way to introduce a process: preposition + which."],
            ["Purpose clause with 'so that' + passive", "pressed between rollers so that most of the water is squeezed out", "Gives the reason for a stage."],
            ["Non-defining relative clause on a thing", "This pulp is passed through screens, which remove unwanted items such as staples, plastic and glue.", "Adds the purpose of a stage without a new sentence."],
          ],
          vocab: [
            ["pulp", "a soft wet mass of broken-down fibres"],
            ["fibres", "thin threads that paper is made of"],
            ["skimmed away", "removed from the surface of a liquid"],
            ["squeezed out", "pressed out by force"],
            ["cut to size", "cut to the exact size needed"],
          ],
          phrases: ["can be divided into two phases", "sorted according to type and grade", "broken down into a wet pulp", "The resulting sheet", "wound onto large rolls"],
          sentences: ["In the first, waste paper is collected and gradually cleaned until it becomes pure pulp, while in the second, this pulp is turned back into sheets of paper."],
        },
      },
      {
        approach: "Stage by stage, focusing on what is removed",
        text: `The diagram shows the stages involved in recycling waste paper, from its collection to the production of new rolls of paper.

It is clear that this is a linear process consisting of eight steps. A large part of the process is devoted to removing impurities, first solid objects and then ink, before the clean fibres are formed into new sheets.

Initially, used paper is put into recycling bins at homes and offices and taken to a recycling centre, where it is sorted into different types and grades. It is then combined with water and chemicals, which break it down into pulp. At this point, the pulp still contains impurities, so it is forced through screens that catch staples, pieces of plastic and glue. The next step is de-inking, in which air bubbles carry the ink to the surface, where it can be skimmed off.

Once the pulp is clean, it is spread across a mesh and squeezed between rollers to remove the water. The damp sheet is subsequently dried as it passes over heated rollers. In the final stage, the finished paper is wound onto large rolls and cut, ready to be made into new paper products.`,
        notes: {
          ta: "Every stage is described accurately and in sequence. The overview goes beyond listing by identifying what most of the process is for (removing impurities: first solids, then ink), which shows a full understanding of the diagram.",
          cc: "Cohesion relies on reference and time clauses that pick up the previous step ('At this point, the pulp still contains impurities', 'Once the pulp is clean', 'The damp sheet'). Paragraphing follows the logic of the overview.",
          lr: "'Devoted to removing impurities', 'forced through screens', 'carry the ink to the surface', 'skimmed off' and 'ready to be made into' are precise and natural.",
          gra: "Relative clauses with 'where' and 'in which', a time clause with 'Once', a cause clause with 'so', the passive with 'as it passes over', and a reduced clause ('ready to be made into'). Fully controlled.",
        },
        study: {
          grammar: [
            ["'in which' to define a stage", "The next step is de-inking, in which air bubbles carry the ink to the surface", "Explains what happens inside a named stage."],
            ["'Once' + present simple for sequence", "Once the pulp is clean, it is spread across a mesh", "Shows that one stage must finish before the next."],
            ["'ready to be' + past participle", "ready to be made into new paper products", "An elegant way to end a process description."],
          ],
          vocab: [
            ["impurities", "unwanted substances that make something unclean"],
            ["linear", "going in a straight line from start to finish"],
            ["devoted to", "used only or mainly for"],
            ["damp", "slightly wet"],
            ["forced through", "pushed through with pressure"],
          ],
          phrases: ["a linear process consisting of eight steps", "devoted to removing impurities", "sorted into different types and grades", "skimmed off", "In the final stage"],
          sentences: ["A large part of the process is devoted to removing impurities, first solid objects and then ink, before the clean fibres are formed into new sheets."],
        },
      },
    ],
  },
  {
    id: "t1-process-07",
    task: 1,
    type: "process",
    topic: "work",
    title: "From beehive to honey jar",
    prompt: "The diagram below shows how honey is produced and prepared for sale.",
    visuals: [
      {
        kind: "process",
        natural: true,
        title: "Honey production",
        steps: [
          { label: "Collecting nectar", note: "Worker bees collect nectar from flowers.", icon: "flower" },
          { label: "Making honey", note: "In the hive, bees reduce the water in the nectar by fanning their wings.", icon: "hive" },
          { label: "Capping", note: "Bees seal the full honeycomb cells with wax.", icon: "honeycomb" },
          { label: "Removing frames", note: "The beekeeper calms the bees with smoke and lifts out the frames.", icon: "smoke" },
          { label: "Uncapping", note: "A hot knife cuts the wax caps off the cells.", icon: "knife" },
          { label: "Extracting", note: "Frames are spun in an extractor; the honey is thrown out of the cells.", icon: "spinner" },
          { label: "Filtering", note: "Honey is strained to remove wax and other particles.", icon: "sieve" },
          { label: "Bottling", note: "Honey is poured into jars and labelled for sale.", icon: "jar" },
        ],
      },
    ],
    plan: {
      thinking: [
        "This process mixes a natural part (bees) and a man-made part (the beekeeper). That is the best way to organise it.",
        "8 stages, linear: from flowers to a labelled jar.",
        "Use active verbs for the bees (bees collect, bees seal) and the passive for the beekeeper's work (frames are lifted out, honey is strained).",
        "Overview: number of stages, two phases (natural, then human), start and end.",
      ],
      thesis: "Honey production has eight stages: the first three are carried out by the bees themselves, and the remaining five are done by the beekeeper, ending with jars of honey ready for sale.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["how honey is produced and prepared for sale → 'the stages by which honey is made and made ready for shops'"] },
        { role: "Overview", idea: "Eight stages, natural then human.", develop: ["Bees: nectar → honey → capping.", "Beekeeper: frames → jars."] },
        { role: "Body 1", idea: "The bees' work.", develop: ["Collect nectar.", "Fan wings to reduce water.", "Seal cells with wax."] },
        { role: "Body 2", idea: "The beekeeper's work.", develop: ["Smoke, remove frames.", "Hot knife uncaps.", "Spin in extractor, strain, bottle and label."] },
      ],
      language: ["is carried out by", "by fanning their wings", "once the cells are full", "is spun", "is strained", "labelled for sale"],
    },
    samples: [
      {
        approach: "Natural phase, then human phase",
        text: `The diagram illustrates the stages by which honey is made and then prepared for sale.

Overall, the process consists of eight stages. The first three take place naturally inside the hive and are carried out by the bees themselves, whereas the last five are performed by the beekeeper and end with jars of honey ready to be sold.

To begin with, worker bees fly from flower to flower collecting nectar, which they carry back to the hive. There, they turn the nectar into honey by fanning their wings, which reduces the amount of water it contains. Once the honeycomb cells are full, the bees seal them with a layer of wax.

At this point, the beekeeper takes over. The bees are first calmed with smoke so that the frames can be safely lifted out of the hive. A hot knife is then used to cut the wax caps off the cells. After this, the frames are placed in an extractor and spun, a process that throws the honey out of the cells. The honey is then strained to remove wax and other small particles. In the final stage, it is poured into jars, which are labelled and sent for sale.`,
        notes: {
          ta: "All eight stages are reported accurately, and the overview identifies the most important feature: the process is shared between the bees (natural stages) and the beekeeper (human stages). Key details such as the smoke, the hot knife and the extractor are all included.",
          cc: "The two body paragraphs follow the natural/human split from the overview, and 'At this point, the beekeeper takes over' is a clear, elegant hinge between them. Sequencers are varied and never mechanical.",
          lr: "Accurate topic vocabulary: 'nectar', 'honeycomb cells', 'a layer of wax', 'extractor', 'strained', 'particles'. 'Fly from flower to flower' and 'takes over' are natural, idiomatic choices.",
          gra: "Active forms for the bees and passive forms for the beekeeper's work show deliberate control. A noun phrase in apposition ('a process that throws the honey out of the cells'), a purpose clause with 'so that', and relative clauses are all accurate.",
        },
        study: {
          grammar: [
            ["Active for nature, passive for people", "the bees seal them with a layer of wax … A hot knife is then used to cut the wax caps off the cells", "Switch voice to match who does the action and what matters most."],
            ["Apposition: ', a process that…'", "the frames are placed in an extractor and spun, a process that throws the honey out of the cells", "Explains a stage at the end of a sentence."],
            ["'by' + -ing for method", "they turn the nectar into honey by fanning their wings", "Says how something is done."],
          ],
          vocab: [
            ["nectar", "the sweet liquid in flowers"],
            ["particles", "very small pieces"],
            ["strained", "passed through a fine filter"],
            ["calmed", "made quiet and less active"],
            ["extractor", "a machine that pulls a liquid out"],
          ],
          phrases: ["fly from flower to flower", "carried out by the bees themselves", "the beekeeper takes over", "safely lifted out of the hive", "labelled and sent for sale"],
          idioms: [["the beekeeper takes over", "take over = start doing something that someone else was doing"]],
          sentences: ["At this point, the beekeeper takes over."],
        },
      },
      {
        approach: "From flower to shop, with the purpose of each step",
        text: `The diagram shows how honey is produced by bees and then processed by a beekeeper before it reaches the shops.

It is clear that honey production is a linear process with eight steps, beginning with nectar in flowers and ending with labelled jars. Interestingly, the most important transformation, from nectar to honey, is completed by the bees before any human involvement begins.

The process starts when worker bees gather nectar from flowers and bring it to the hive. Inside the hive, they fan their wings over the nectar so that much of its water evaporates, and this thickened liquid becomes honey. When a cell is full, the bees cap it with wax to keep the honey in.

The remaining stages are the work of the beekeeper. Smoke is used to calm the bees, allowing the frames to be removed from the hive without danger. The wax caps are sliced off with a heated knife, and the uncapped frames are spun in an extractor, which forces the honey out. Before bottling, the honey is filtered in order to remove pieces of wax and other impurities. Lastly, it is poured into jars and labelled, ready for sale.`,
        notes: {
          ta: "Every stage is included in order, with the purpose of each human step made clear (to calm the bees, to remove impurities). The overview highlights a perceptive key point: the main change happens before people get involved.",
          cc: "Reference chains ('this thickened liquid', 'The remaining stages', 'the uncapped frames') link the stages smoothly. Paragraph 2 covers the bees and paragraph 3 the beekeeper, exactly as the overview prepares.",
          lr: "'Transformation', 'human involvement', 'evaporates', 'thickened liquid', 'sliced off', 'uncapped frames' and 'impurities' show precise and flexible vocabulary.",
          gra: "A participle clause of result ('allowing the frames to be removed'), purpose clauses ('so that', 'in order to', 'to keep the honey in'), time clauses ('When a cell is full') and passive infinitives. Error-free.",
        },
        study: {
          grammar: [
            ["Participle clause of result: ', allowing…'", "Smoke is used to calm the bees, allowing the frames to be removed from the hive without danger.", "Shows what a stage makes possible."],
            ["'so that' + result in nature", "they fan their wings over the nectar so that much of its water evaporates", "Explains why a natural action happens."],
            ["'Before' + -ing", "Before bottling, the honey is filtered in order to remove pieces of wax and other impurities.", "Places one stage before another in a compact way."],
          ],
          vocab: [
            ["transformation", "a complete change in form"],
            ["involvement", "taking part in something"],
            ["evaporates", "turns from liquid into gas"],
            ["sliced off", "cut off in a thin piece"],
            ["impurities", "unwanted substances mixed in"],
          ],
          phrases: ["the most important transformation", "before any human involvement begins", "The remaining stages are the work of the beekeeper", "without danger", "ready for sale"],
          sentences: ["Interestingly, the most important transformation, from nectar to honey, is completed by the bees before any human involvement begins."],
        },
      },
    ],
  },
  {
    id: "t1-process-08",
    task: 1,
    type: "process",
    topic: "environment",
    title: "Turning seawater into drinking water",
    prompt: "The diagram below shows how drinking water is produced from seawater at a desalination plant.",
    visuals: [
      {
        kind: "process",
        title: "A reverse osmosis desalination plant",
        steps: [
          { label: "Intake", note: "Seawater is pumped in through a pipe far from the shore.", icon: "pipe" },
          { label: "Screening", note: "Screens remove fish, seaweed and rubbish.", icon: "sieve" },
          { label: "Pre-treatment", note: "Sand filters remove fine particles.", icon: "filter" },
          { label: "High-pressure pumping", note: "Pumps raise the water pressure about 60 times.", icon: "pump" },
          { label: "Reverse osmosis", note: "Membranes let water through but hold back salt.", icon: "membrane" },
          { label: "Brine discharge", note: "Very salty water (brine) is returned to the sea through a separate pipe.", icon: "outlet" },
          { label: "Remineralisation", note: "Minerals are added to the fresh water for taste and health.", icon: "drop" },
          { label: "Storage and supply", note: "Water is stored in tanks and piped to homes.", icon: "tank" },
        ],
      },
    ],
    plan: {
      thinking: [
        "A man-made process with 8 stages. It splits into two outputs at the reverse osmosis stage: fresh water goes on, brine goes back to the sea.",
        "Phases: cleaning the seawater (intake, screening, pre-treatment), removing salt (pumping, reverse osmosis), and finishing (remineralisation, storage). Brine is a side branch.",
        "Mention the key numbers: pressure raised about 60 times.",
        "Explain the technical term simply the first time: membranes that let water through but hold back salt.",
      ],
      thesis: "Desalination has eight stages: seawater is cleaned, forced at high pressure through membranes that remove the salt, and the fresh water is improved and supplied, while the leftover brine is returned to the sea.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["how drinking water is produced from seawater → 'the way a desalination plant turns seawater into water that is safe to drink'"] },
        { role: "Overview", idea: "Stages, phases, two outputs.", develop: ["Eight stages.", "Reverse osmosis is the central stage.", "Two outputs: drinking water and brine."] },
        { role: "Body 1", idea: "Intake to high-pressure pumping.", develop: ["Pipe far from the shore.", "Screens; sand filters.", "Pressure raised about 60 times."] },
        { role: "Body 2", idea: "Reverse osmosis to supply.", develop: ["Membranes hold back salt.", "Brine back to the sea.", "Minerals added; stored and piped to homes."] },
      ],
      language: ["is pumped in", "far from the shore", "is forced through", "hold back", "meanwhile", "is piped to"],
    },
    samples: [
      {
        approach: "Clean, desalinate, finish",
        text: `The diagram illustrates the way in which a desalination plant turns seawater into water that is safe to drink.

Overall, the process involves eight stages and can be divided into three main phases: the seawater is first cleaned, then the salt is removed, and finally the fresh water is treated and supplied. The central stage is reverse osmosis, at which point the water separates into two streams: fresh water and brine.

The process begins when seawater is pumped into the plant through a pipe located far from the shore. It passes through screens that remove fish, seaweed and rubbish, and then through sand filters, which take out finer particles. Next, high-pressure pumps raise the pressure of the water by around 60 times.

This pressurised water is forced through special membranes, which allow water molecules to pass but hold back the salt. The very salty water left behind, known as brine, is returned to the sea through a separate pipe. Meanwhile, minerals are added to the fresh water to improve its taste and make it healthier. In the final stage, the water is stored in tanks before being piped to people's homes.`,
        notes: {
          ta: "All eight stages are covered, including the key figure (pressure raised about 60 times) and the side branch where brine is returned to the sea. The overview identifies three phases and the central stage where the flow divides, which is exactly the main feature.",
          cc: "The paragraphs follow the phases in the overview. 'This pressurised water', 'The very salty water left behind' and 'Meanwhile' guide the reader through a process that divides into two branches.",
          lr: "Technical terms are used accurately and explained naturally ('special membranes, which allow water molecules to pass but hold back the salt'; 'known as brine'). 'Located far from the shore' and 'finer particles' are precise.",
          gra: "Varied passives, non-defining relative clauses, a reduced participle phrase ('known as brine'), 'at which point', and a passive gerund ('before being piped'). Error-free.",
        },
        study: {
          grammar: [
            ["'at which point' to mark a key moment", "The central stage is reverse osmosis, at which point the water separates into two streams", "Links a stage with what happens at that moment."],
            ["Reduced participle phrase 'known as…'", "The very salty water left behind, known as brine, is returned to the sea", "Introduces a technical term inside a sentence."],
            ["'before being' + past participle", "the water is stored in tanks before being piped to people's homes", "Passive gerund after a preposition."],
          ],
          vocab: [
            ["desalination", "removing salt from seawater"],
            ["membranes", "very thin layers that let only some things pass"],
            ["pressurised", "kept at a high pressure"],
            ["brine", "water with a lot of salt in it"],
            ["molecules", "the smallest units of a substance"],
          ],
          phrases: ["safe to drink", "located far from the shore", "take out finer particles", "hold back the salt", "separates into two streams"],
          sentences: ["This pressurised water is forced through special membranes, which allow water molecules to pass but hold back the salt."],
        },
      },
      {
        approach: "Following the water, then the brine",
        text: `The diagram shows how seawater is converted into drinking water at a desalination plant that uses reverse osmosis.

It is clear that the process is made up of eight stages, beginning with the intake of seawater and ending with the supply of fresh water to homes. Most of the stages prepare the water for, or finish it after, a single key step in which the salt is removed under very high pressure.

First, seawater is drawn into the plant through an intake pipe some distance offshore. Two cleaning stages follow. Screens catch larger objects such as fish, seaweed and litter, after which sand filters remove smaller particles. The cleaned water then enters high-pressure pumps, where its pressure is increased roughly sixty-fold.

At the heart of the process is reverse osmosis. Here, the water is pushed against membranes that only water can pass through, so the salt is left behind. As a result, the flow divides: the concentrated brine is sent back to the sea through its own pipe, whereas the fresh water continues to the remineralisation stage, where minerals are added for flavour and health. Finally, it is kept in storage tanks and distributed to households through pipes.`,
        notes: {
          ta: "Every stage is described accurately, including the 60-fold pressure increase and the separate brine pipe. The overview offers an insightful summary: almost every stage exists to prepare for or follow the one salt-removal step.",
          cc: "'Two cleaning stages follow', 'At the heart of the process' and 'As a result, the flow divides' are signposts that make the structure easy to follow. The contrast between brine and fresh water is handled with 'whereas'.",
          lr: "Wide and precise range: 'drawn into', 'some distance offshore', 'roughly sixty-fold', 'concentrated brine', 'for flavour and health', 'distributed to households'.",
          gra: "Fronted phrases ('At the heart of the process is reverse osmosis'), relative clauses with 'where' and 'that', 'after which', and cause–result linking. Full flexibility and accuracy.",
        },
        study: {
          grammar: [
            ["Inversion after a fronted place phrase", "At the heart of the process is reverse osmosis.", "Puts the most important stage in focus."],
            ["'after which' to link two stages", "Screens catch larger objects such as fish, seaweed and litter, after which sand filters remove smaller particles.", "Joins two steps in one sentence."],
            ["Colon to introduce a division", "the flow divides: the concentrated brine is sent back to the sea through its own pipe, whereas the fresh water continues", "The colon announces the two branches."],
          ],
          vocab: [
            ["offshore", "in the sea, away from the coast"],
            ["sixty-fold", "sixty times as much"],
            ["concentrated", "with a lot of a substance in a small amount of liquid"],
            ["distributed", "supplied to many places"],
            ["converted", "changed into another form"],
          ],
          phrases: ["drawn into the plant", "some distance offshore", "Two cleaning stages follow", "At the heart of the process", "for flavour and health"],
          sentences: ["Most of the stages prepare the water for, or finish it after, a single key step in which the salt is removed under very high pressure."],
        },
      },
    ],
  },
];
