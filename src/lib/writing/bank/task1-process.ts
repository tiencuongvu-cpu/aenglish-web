import type { Task1Prompt } from "../types";

export const TASK1_PROCESS: Task1Prompt[] = [
  {
    id: "t1-process-01",
    task: 1,
    type: "process",
    topic: "health",
    title: "How green tea is produced",
    prompt: "The diagram below shows the stages in the production of green tea.",
    visuals: [
      {
        kind: "process",
        title: "The production of green tea",
        steps: [
          { label: "Plucking", note: "Young leaves and buds are picked by hand.", icon: "hand" },
          { label: "Withering", note: "Leaves are spread out for 1–2 hours to soften.", icon: "leaves" },
          { label: "Heating", note: "Leaves are steamed or pan-fired to stop oxidation and keep them green.", icon: "steam" },
          { label: "Rolling", note: "Leaves are rolled to shape them and release their juices.", icon: "roller" },
          { label: "Drying", note: "Hot air reduces moisture to about 3%.", icon: "hotair" },
          { label: "Sorting", note: "Tea is graded by leaf size and quality.", icon: "sieve" },
          { label: "Packing", note: "Tea is sealed in airtight packets.", icon: "packet" },
          { label: "Distribution", note: "Packets are sent to shops.", icon: "truck" },
        ],
      },
    ],
    plan: {
      thinking: [
        "A man-made process with 8 stages, from the tea field to the shop. It is linear, not a cycle.",
        "Use the passive (leaves are picked, are spread out) and the present simple.",
        "Overview: number of stages, start and end, and the main phases: preparing the leaves, processing them, then packaging and sale.",
        "Use sequencing that varies: first, once, after this, following which, finally. Avoid 'Firstly… Secondly… Thirdly'.",
      ],
      thesis: "Green tea production has eight stages, beginning with picking the leaves and ending with distribution to shops, and it consists of three phases: harvesting, processing and packaging.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["stages in the production → 'how green tea is made'"] },
        { role: "Overview", idea: "Stages, start, end, phases.", develop: ["Eight stages.", "Picking → distribution.", "Heating is the key stage that keeps the tea green."] },
        { role: "Body 1", idea: "Plucking to rolling.", develop: ["Picked by hand; withered 1–2 hours.", "Steamed or pan-fired to stop oxidation.", "Rolled to shape and release juices."] },
        { role: "Body 2", idea: "Drying to distribution.", develop: ["Dried by hot air to 3% moisture.", "Graded, sealed in airtight packets, sent to shops."] },
      ],
      language: ["are picked / are spread out / are steamed", "once…, the leaves are…", "following which", "in order to", "airtight", "the final stage"],
    },
    samples: [
      {
        approach: "Two phases: field to factory, factory to shop",
        text: `The diagram illustrates how green tea is produced, from the picking of the leaves to the delivery of the finished product to shops.

Overall, the process consists of eight stages. It can be divided into two main phases: first, the fresh leaves are prepared and processed, and second, the dried tea is graded, packaged and distributed.

The process begins when young leaves and buds are picked by hand. The leaves are then spread out and left for one to two hours so that they soften, a stage known as withering. After this, they are either steamed or heated in a pan, which stops oxidation and ensures that the leaves stay green. Next, the leaves are rolled in order to shape them and release their juices.

In the second phase, hot air is used to dry the rolled leaves until only around 3% of their moisture remains. The dried tea is then sorted and graded according to the size and quality of the leaves. Following this, it is sealed in airtight packets, and in the final stage, these packets are sent to shops for sale.`,
        notes: {
          ta: "Every one of the eight stages is included, in order, with the key details from the diagram (by hand, 1–2 hours, to stop oxidation, about 3%). The overview gives the number of stages and the two main phases, which is exactly what an examiner expects for a process.",
          cc: "Sequencing is varied and natural ('The process begins when', 'then', 'After this', 'Next', 'Following this', 'in the final stage'), never a mechanical list of 'Firstly, Secondly'. The two body paragraphs match the two phases in the overview.",
          lr: "Accurate process vocabulary: 'withering', 'oxidation', 'graded according to', 'airtight', 'release their juices'. Paraphrase of the diagram notes is natural ('until only around 3% of their moisture remains').",
          gra: "A wide range of passive forms (present simple passive, 'are left… so that they soften', 'hot air is used to dry'), purpose clauses ('in order to', 'so that'), and relative clauses ('which stops oxidation'). Error-free.",
        },
      },
      {
        approach: "Stage by stage with purposes",
        text: `The diagram shows the various stages involved in making green tea, starting in the tea garden and ending when the tea reaches the shops.

It is clear that green tea production is a linear process with eight steps. Most of the stages involve treating the leaves physically, through softening, heating, rolling and drying, before the finished tea is graded and packed.

At the first stage, young tea leaves and buds are carefully picked by hand. They are then withered, which means that they are spread out for between one and two hours until they become soft. The softened leaves are subsequently steamed or pan-fired. This heating stage is essential, as it stops oxidation and therefore preserves the green colour of the tea. Once heated, the leaves are rolled, a process which gives them their shape and releases their juices.

The rolled leaves are dried with hot air, which reduces their moisture content to approximately 3%. Once dry, the tea is sorted into grades based on the size and quality of the leaves, before being sealed in airtight packets. Finally, the packets are distributed to shops, where the tea is sold to consumers.`,
        notes: {
          ta: "All stages are described accurately and in order, including the purpose of each key step, which shows full understanding of the diagram. The overview identifies the type of process (linear), the number of stages and what most stages have in common.",
          cc: "Cohesion is achieved mainly through reference and reduced clauses that pick up the previous stage ('The softened leaves…', 'Once heated, the leaves…', 'The rolled leaves…', 'Once dry, the tea…'). This creates a chain that the reader follows effortlessly.",
          lr: "'Linear process', 'treating the leaves physically', 'preserves the green colour', 'moisture content', 'sorted into grades' are precise and appropriate in register.",
          gra: "Reduced adverbial clauses ('Once heated', 'Once dry'), passive gerund ('before being sealed'), clauses of reason ('as it stops oxidation'), and non-defining relative clauses. Full flexibility and control.",
        },
      },
    ],
  },
  {
    id: "t1-process-02",
    task: 1,
    type: "process",
    topic: "environment",
    title: "The water cycle",
    prompt: "The diagram below shows the water cycle, which is the continuous movement of water on, above and below the surface of the Earth.",
    visuals: [
      {
        kind: "process",
        natural: true,
        cycle: true,
        title: "The water cycle",
        steps: [
          { label: "Evaporation", note: "The sun heats sea water, which turns into water vapour.", icon: "sun" },
          { label: "Transpiration", note: "Plants also release water vapour from their leaves.", icon: "plant" },
          { label: "Condensation", note: "Rising vapour cools and forms clouds.", icon: "cloud" },
          { label: "Precipitation", note: "Water falls as rain, snow or hail.", icon: "rain" },
          { label: "Surface run-off", note: "Some water flows over the land into rivers and lakes.", icon: "river" },
          { label: "Infiltration", note: "Some water soaks into the ground and becomes groundwater.", icon: "ground" },
          { label: "Return to the sea", note: "Rivers and groundwater carry water back to the oceans.", icon: "sea" },
        ],
      },
    ],
    plan: {
      thinking: [
        "A natural cycle: no clear beginning or end, so say where you will start (the oceans) and that it repeats.",
        "Natural processes often use the active voice (water evaporates, clouds form) mixed with the passive (is carried).",
        "Group: water goes up (evaporation, transpiration, condensation), comes down (precipitation), and returns (run-off, infiltration, back to sea).",
      ],
      thesis: "The water cycle is a continuous natural process in which water rises into the atmosphere as vapour, falls as precipitation and returns to the sea over or under the ground.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["continuous movement → 'how water constantly circulates'"] },
        { role: "Overview", idea: "Cycle, three main phases.", develop: ["Seven stages; no start or end.", "Up, down, back."] },
        { role: "Body 1", idea: "Into the atmosphere.", develop: ["Evaporation from the sea (sun).", "Transpiration from plants.", "Condensation → clouds."] },
        { role: "Body 2", idea: "Back to the Earth and the sea.", develop: ["Precipitation: rain, snow, hail.", "Run-off to rivers/lakes; infiltration to groundwater.", "Both return to the oceans; cycle repeats."] },
      ],
      language: ["evaporate / water vapour", "condense", "precipitation", "soak into the ground", "is carried back", "the cycle begins again"],
    },
    samples: [
      {
        approach: "Up, then down and back",
        text: `The diagram illustrates the water cycle, the natural process by which water continuously moves between the oceans, the atmosphere and the land.

Overall, the cycle has seven stages and no fixed beginning or end. Water rises into the air as vapour, condenses into clouds, falls back to the Earth as precipitation and eventually returns to the sea, after which the cycle repeats itself.

Starting with the oceans, the sun heats the surface of the sea, causing water to evaporate and turn into water vapour. Additional vapour enters the atmosphere through transpiration, as plants release moisture from their leaves. As this vapour rises, it cools and condenses, forming clouds.

When the clouds become heavy enough, the water falls back to the ground as rain, snow or hail. Part of this precipitation flows over the surface of the land into rivers and lakes, a stage known as surface run-off, while the rest soaks into the soil and becomes groundwater. Both rivers and groundwater then carry the water back to the oceans, where it is once again heated by the sun and the cycle begins anew.`,
        notes: {
          ta: "All seven stages are covered in a logical order, and the overview makes clear that this is a cycle with three movements (up, down, back). The writer explains how one stage leads to the next, exactly as the diagram shows, without adding outside information.",
          cc: "Clear starting point ('Starting with the oceans') and a chain of time and cause links ('As this vapour rises', 'When the clouds become heavy enough', 'Part of this… while the rest…'). The final sentence closes the loop back to the first stage.",
          lr: "Precise scientific terms used naturally: 'evaporate', 'transpiration', 'condenses', 'precipitation', 'surface run-off', 'groundwater'. 'Begins anew' and 'repeats itself' vary the expression of the cycle.",
          gra: "Mix of active (natural processes) and passive ('is once again heated'), participle clauses of result ('causing water to evaporate', 'forming clouds'), time clauses, and relative clauses ('by which', 'where'). Error-free.",
        },
      },
      {
        approach: "Two routes back to the sea",
        text: `The diagram shows how water circulates continuously on, above and below the surface of the Earth in what is known as the water cycle.

It is clear that the cycle consists of seven connected stages. Water enters the atmosphere from the sea and from plants, falls back to the land as precipitation and then returns to the oceans by two different routes, one above ground and one below it.

The cycle can be said to begin when energy from the sun heats sea water, which evaporates and becomes water vapour. Plants also add vapour to the air through their leaves, a process called transpiration. The water vapour then rises and cools, condensing into droplets that form clouds.

Eventually, this water falls from the clouds as precipitation, which may take the form of rain, snow or hail. On reaching the ground, it follows one of two paths. Some of it runs off the surface into rivers and lakes, whereas some is absorbed by the soil, a process known as infiltration, and is stored as groundwater. Ultimately, both the rivers and the groundwater flow back into the sea, and the whole cycle starts again.`,
        notes: {
          ta: "Accurate and complete, with an insightful overview that notes the two routes back to the sea (surface and underground), a key structural feature of the diagram. No stage is omitted or misdescribed.",
          cc: "Organised by the journey of the water. 'On reaching the ground, it follows one of two paths' sets up the two routes, which are then delivered with 'Some of it… whereas some…'. 'Eventually' and 'Ultimately' mark the later stages naturally.",
          lr: "'Circulates', 'connected stages', 'droplets', 'take the form of', 'absorbed by the soil' are precise and natural.",
          gra: "Impersonal passive ('can be said to begin'), 'On reaching the ground' (preposition + gerund), relative clauses with 'which' and 'that', and coordinated passive verbs ('is absorbed… and is stored'). Full control.",
        },
      },
    ],
  },
  {
    id: "t1-process-03",
    task: 1,
    type: "process",
    topic: "environment",
    title: "Recycling aluminium cans",
    prompt: "The diagram below shows how aluminium drinks cans are recycled.",
    visuals: [
      {
        kind: "process",
        cycle: true,
        title: "Recycling aluminium cans",
        steps: [
          { label: "Collection", note: "Used cans are put into recycling bins.", icon: "bin" },
          { label: "Transport", note: "Cans are taken by lorry to a recycling plant.", icon: "truck" },
          { label: "Sorting and cleaning", note: "Magnets remove steel; cans are washed.", icon: "magnet" },
          { label: "Shredding", note: "Cans are cut into small pieces.", icon: "shredder" },
          { label: "Melting", note: "Pieces are melted in a furnace at about 750°C.", icon: "furnace" },
          { label: "Casting", note: "Molten aluminium is poured into moulds to make blocks (ingots).", icon: "mould" },
          { label: "Rolling", note: "Blocks are rolled into thin sheets.", icon: "roller" },
          { label: "Manufacturing", note: "Sheets are made into new cans.", icon: "can" },
          { label: "Filling and sale", note: "New cans are filled with drinks and sold, within about 60 days.", icon: "shop" },
        ],
      },
    ],
    plan: {
      thinking: [
        "A man-made cycle with 9 stages: the end (new cans sold) leads back to the start (collection).",
        "Passive throughout: are collected, are transported, are melted.",
        "Group: collection and preparation (1–4); turning scrap into new metal (5–7); new products (8–9).",
      ],
      thesis: "Aluminium can recycling is a nine-stage cycle in which used cans are collected, melted down and turned into new cans that can be back on sale within about two months.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["how cans are recycled → 'the process by which used cans are turned into new ones'"] },
        { role: "Overview", idea: "Nine stages, cycle, phases.", develop: ["Cycle.", "Collected, processed into metal, made into cans.", "About 60 days."] },
        { role: "Body 1", idea: "Stages 1–4: collection and preparation.", develop: ["Bins → lorry → plant.", "Steel removed by magnets; washed; shredded."] },
        { role: "Body 2", idea: "Stages 5–9: new metal and new cans.", develop: ["Melted at 750°C; cast into ingots.", "Rolled into sheets; made into cans.", "Filled and sold; back into bins."] },
      ],
      language: ["are deposited in", "are conveyed / transported", "molten", "ingots", "are poured into moulds", "the cycle is complete"],
    },
    samples: [
      {
        approach: "Preparing the scrap, then making new cans",
        text: `The diagram shows the process by which used aluminium drinks cans are recycled and turned into new ones.

Overall, the process is a cycle consisting of nine stages. Used cans are collected and prepared at a recycling plant, melted down and reshaped into aluminium sheets, and then made into new cans, which can be back on sale within around 60 days.

The process begins when consumers put their used cans into recycling bins. The cans are then taken by lorry to a recycling plant, where any steel items are removed with magnets and the aluminium cans are washed. After that, the cans are shredded into small pieces.

These pieces are melted in a furnace at a temperature of about 750°C, and the molten aluminium is poured into moulds to form solid blocks known as ingots. The ingots are then rolled into thin sheets, which are used to manufacture new cans. Finally, the new cans are filled with drinks and sold to consumers, and once they have been used, they can be placed in recycling bins again, completing the cycle.`,
        notes: {
          ta: "All nine stages are described in order with the important details (magnets, 750°C, ingots, about 60 days). The overview identifies the cycle, the number of stages and the three phases, giving the reader the big picture first.",
          cc: "The chain of reference is excellent: 'These pieces', 'the molten aluminium', 'The ingots', 'thin sheets, which…'. Each sentence starts with what the previous one ended with, so the process reads as one continuous flow.",
          lr: "Technical but accessible vocabulary: 'shredded', 'molten', 'moulds', 'ingots', 'manufacture'. 'Reshaped into aluminium sheets' paraphrases several stages concisely in the overview.",
          gra: "Consistent present passive, relative clauses ('where any steel items are removed', 'which are used to'), perfect passive in a time clause ('once they have been used'), and a participle of result ('completing the cycle').",
        },
      },
      {
        approach: "Grouped into three phases",
        text: `The diagram illustrates the various steps involved in recycling aluminium drinks cans.

It is clear that this is a circular process with nine stages, which can be grouped into three main phases: the collection and preparation of used cans, the production of new aluminium, and the manufacture and sale of new cans.

In the first phase, empty cans are deposited in recycling bins and then transported by lorry to a recycling plant. There, magnets are used to separate out any steel, and the remaining aluminium cans are cleaned before being cut into small pieces by a shredding machine.

The second phase involves turning these pieces into usable metal. They are heated in a furnace to approximately 750°C until they melt, after which the liquid aluminium is cast into blocks, or ingots, using moulds. These ingots are then passed through rollers to create thin sheets of aluminium.

In the third and final phase, the sheets are made into new drinks cans, which are filled and sold. According to the diagram, this whole process can take as little as 60 days, after which the cans can be recycled once more.`,
        notes: {
          ta: "Every stage is included accurately, and grouping them into three named phases shows a clear understanding of the process as a whole. The '60 days' detail is reported faithfully ('as little as' reflects 'within about 60 days').",
          cc: "Five short paragraphs, each with a single clear job, organised by the phases named in the overview. 'There', 'The second phase involves…', 'These ingots' and 'after which' link stages smoothly.",
          lr: "'Circular process', 'separate out', 'usable metal', 'cast into blocks', 'passed through rollers' are precise and natural.",
          gra: "Passive gerund ('before being cut'), purpose infinitive ('to create thin sheets'), gerund as object ('involves turning'), and relative 'after which' clauses. Full control.",
        },
      },
    ],
  },
  {
    id: "t1-process-04",
    task: 1,
    type: "process",
    topic: "cities",
    title: "Rainwater harvesting at home",
    prompt: "The diagram below shows how rainwater is collected and used in a house with a rainwater harvesting system.",
    visuals: [
      {
        kind: "process",
        title: "A household rainwater harvesting system",
        steps: [
          { label: "Rain falls on the roof", icon: "roof" },
          { label: "Gutters", note: "Water flows along the gutters to a downpipe.", icon: "pipe" },
          { label: "Filter", note: "Leaves and dirt are removed.", icon: "filter" },
          { label: "First-flush diverter", note: "The first, dirtiest water is sent to the drain.", icon: "drain" },
          { label: "Storage tank", note: "Clean water is stored in an underground tank.", icon: "tank" },
          { label: "Pump", note: "Water is pumped up to the house when needed.", icon: "pump" },
          { label: "Use", note: "For toilets, the washing machine and the garden (not for drinking).", icon: "house" },
        ],
      },
    ],
    plan: {
      thinking: [
        "A man-made, linear system with 7 stages: from the roof to household use.",
        "Two phases: collecting and cleaning the water (1–4); storing and using it (5–7).",
        "Important detail to include: the water is NOT for drinking.",
      ],
      thesis: "The system has seven stages in which rain is collected from the roof, cleaned in two steps, stored underground and pumped back into the house for uses other than drinking.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["rainwater harvesting → 'collecting rainwater for use at home'"] },
        { role: "Overview", idea: "Stages, phases, limitation.", develop: ["Seven stages; roof to taps.", "Cleaned twice; not drinking water."] },
        { role: "Body 1", idea: "Collection and cleaning.", develop: ["Roof → gutters → downpipe.", "Filter removes leaves; first-flush diverter sends dirty water to the drain."] },
        { role: "Body 2", idea: "Storage and use.", develop: ["Underground tank.", "Pumped when needed.", "Toilets, washing machine, garden; not drinking."] },
      ],
      language: ["is channelled", "is diverted", "debris", "is stored", "on demand", "is unsuitable for drinking"],
    },
    samples: [
      {
        approach: "Collect and clean, then store and use",
        text: `The diagram illustrates how a rainwater harvesting system collects rain from the roof of a house and supplies it for household use.

Overall, the system involves seven stages, from the moment rain falls on the roof to the point at which the water is used in and around the house. The water is cleaned in two separate steps before it is stored, but it is not intended for drinking.

First, rain lands on the roof and is channelled along the gutters into a downpipe. As it flows down, it passes through a filter that removes leaves and other dirt. The water then reaches a first-flush diverter, which sends the first and dirtiest water of each rainfall into the drain.

The remaining cleaner water is stored in a tank buried underground. When the household needs water, it is pumped up from the tank into the house. There, it is used for flushing toilets, running the washing machine and watering the garden, although, according to the diagram, it is not suitable for drinking.`,
        notes: {
          ta: "All seven stages are covered in order, and the overview highlights two key features: the two cleaning steps and the limitation on use. The important detail 'not for drinking' is included in both the overview and the body.",
          cc: "Sequencers are few and natural ('First', 'then', 'When the household needs water', 'There'), with most cohesion coming from following the water itself ('As it flows down', 'The remaining cleaner water'). The two body paragraphs match the two phases.",
          lr: "'Channelled', 'first-flush diverter', 'buried underground', 'flushing toilets', 'not intended for drinking' are accurate and precise.",
          gra: "Mix of active and passive forms, relative clauses ('a filter that removes', 'which sends'), reduced relative ('a tank buried underground'), and a carefully placed concessive clause. Error-free.",
        },
      },
      {
        approach: "Following the water's journey",
        text: `The diagram shows the stages by which rainwater is collected, cleaned, stored and reused in a home fitted with a rainwater harvesting system.

It is clear that the process is linear and consists of seven stages. The water travels from the roof through a series of cleaning devices to an underground storage tank, from which it is pumped back into the house for non-drinking purposes.

The process starts on the roof, where rainwater is collected and directed into gutters. From the gutters, the water flows into a downpipe and through a filter, which traps leaves and other debris. Next, a first-flush diverter separates out the first portion of rainwater, which is the most polluted, and diverts it into the drain.

The filtered water is then stored in an underground tank until it is required. On demand, a pump lifts the water from the tank into the house, where it can be used in toilets and washing machines or for watering the garden. The diagram makes it clear, however, that this water should not be used for drinking.`,
        notes: {
          ta: "Every stage is reported accurately and in sequence, with the purpose of each cleaning device explained. The overview's description of the water's route gives an excellent summary of the whole system.",
          cc: "The journey of the water provides natural cohesion: 'The process starts on the roof', 'From the gutters', 'The filtered water', 'On demand'. 'however' introduces the one important limitation.",
          lr: "'Fitted with', 'a series of cleaning devices', 'traps leaves and other debris', 'separates out', 'non-drinking purposes' show precise and varied vocabulary.",
          gra: "Relative clauses ('from which it is pumped', 'where it can be used'), passive with modals ('can be used', 'should not be used'), and a time clause ('until it is required'). Fully controlled.",
        },
      },
    ],
  },
  {
    id: "t1-process-05",
    task: 1,
    type: "process",
    topic: "environment",
    title: "The life cycle of a sea turtle",
    prompt: "The diagram below shows the life cycle of a sea turtle.",
    visuals: [
      {
        kind: "process",
        natural: true,
        cycle: true,
        title: "The life cycle of a sea turtle",
        steps: [
          { label: "Return to the beach", note: "An adult female returns to the beach where she hatched.", icon: "turtle" },
          { label: "Nesting", note: "She lays about 100 eggs in a hole in the sand.", icon: "eggs" },
          { label: "Incubation", note: "The eggs are warmed by the sand for about 60 days.", icon: "thermometer" },
          { label: "Hatching", note: "Hatchlings come out at night and crawl to the sea.", icon: "hatchling" },
          { label: "Ocean years", note: "Young turtles drift in ocean currents for several years.", icon: "sea" },
          { label: "Coastal feeding", note: "Juveniles move to coastal waters to feed and grow.", icon: "seaweed" },
          { label: "Maturity", note: "Turtles become adults at 20–30 years of age.", icon: "turtle" },
          { label: "Mating", note: "Adults mate at sea; females return to nest.", icon: "heart" },
        ],
      },
    ],
    plan: {
      thinking: [
        "A natural cycle with 8 stages: begin with the female returning to nest and end with mating, which leads back to nesting.",
        "Time spans matter: 60 days of incubation, several years drifting, 20–30 years to maturity.",
        "Group: on land (1–4) and at sea (5–8).",
      ],
      thesis: "The sea turtle's life cycle has eight stages, the first four on a beach and the rest at sea, and it takes 20 to 30 years for a hatchling to become an adult.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["life cycle → 'how a sea turtle develops from an egg into an adult'"] },
        { role: "Overview", idea: "Eight stages; land and sea; long time.", develop: ["Cycle.", "Land phase short; sea phase long.", "20–30 years to maturity."] },
        { role: "Body 1", idea: "The beach stages.", develop: ["Female returns to her birth beach.", "~100 eggs in the sand.", "60 days' incubation; hatchlings crawl to sea at night."] },
        { role: "Body 2", idea: "The sea stages.", develop: ["Drift in currents for years.", "Coastal waters to feed.", "Mature at 20–30; mate; females return."] },
      ],
      language: ["hatch / hatchlings", "lay eggs", "incubate", "drift", "reach maturity", "the cycle begins again"],
    },
    samples: [
      {
        approach: "On land, then at sea",
        text: `The diagram illustrates the eight stages in the life cycle of a sea turtle, from the laying of eggs on a beach to adulthood.

Overall, the cycle can be divided into two phases: a short phase on land, during which eggs are laid and hatch, and a much longer phase at sea, during which the turtles grow into adults. It takes between 20 and 30 years for a turtle to reach maturity.

The cycle begins when an adult female turtle returns to the beach where she herself hatched. There, she digs a hole in the sand and lays approximately 100 eggs. The eggs are kept warm by the sand for about 60 days, after which the young turtles, known as hatchlings, emerge at night and crawl down the beach into the sea.

Once in the water, the young turtles drift in ocean currents for several years. As juveniles, they then move to coastal waters, where they feed and continue to grow. When they are between 20 and 30 years old, the turtles become adults and mate at sea. The females then return to their home beach to nest, and the cycle begins again.`,
        notes: {
          ta: "All eight stages appear in order with the key numbers (about 100 eggs, about 60 days, 20–30 years). The overview gives two phases and the total time to maturity, which are the most important features of this cycle.",
          cc: "Two paragraphs matching 'land' and 'sea'. 'Once in the water' opens the second phase perfectly; reference ('There', 'after which', 'As juveniles') keeps every stage linked. The closing clause returns to the start of the cycle.",
          lr: "Accurate biological vocabulary: 'hatchlings', 'emerge', 'juveniles', 'reach maturity', 'nest'. 'Where she herself hatched' captures the diagram's point precisely.",
          gra: "Relative clauses with prepositions ('during which'), reduced clause ('Once in the water'), passive ('are kept warm'), and an emphatic reflexive ('she herself'). Error-free.",
        },
      },
      {
        approach: "By age and time span",
        text: `The diagram shows the life cycle of a sea turtle, which consists of eight stages and repeats itself from one generation to the next.

The most striking feature of the cycle is the great difference in the length of its stages. Hatching takes only around two months, whereas the young turtles then spend many years at sea, and they do not become adults until they are 20 to 30 years old.

At the start of the cycle, a mature female comes ashore on the same beach where she was born. She lays about 100 eggs in a hole that she has dug in the sand, and these eggs incubate in the warm sand for roughly 60 days. When they hatch, the hatchlings make their way to the sea under the cover of darkness.

The turtles then enter a long period of growth. For several years, they drift with the ocean currents, before moving to coastal waters, where they feed and develop as juveniles. Only when they reach the age of 20 to 30 do they become sexually mature. At this point, adult turtles mate at sea, and the females return to the beach where they hatched to lay their own eggs, completing the cycle.`,
        notes: {
          ta: "Complete and accurate, with an insightful overview that focuses on the difference in the length of the stages, a genuine key feature. 'Under the cover of darkness' faithfully paraphrases 'at night'.",
          cc: "'At the start of the cycle' and 'The turtles then enter a long period of growth' mark the two parts. Time expressions ('For several years', 'before moving', 'Only when…', 'At this point') carry the sequence naturally.",
          lr: "'Comes ashore', 'make their way to', 'under the cover of darkness', 'sexually mature' are precise and sophisticated, used appropriately.",
          gra: "Inversion after 'Only when' ('Only when they reach the age of 20 to 30 do they become…'), present perfect in a relative clause ('a hole that she has dug'), 'before + -ing', and a participle of result. Full flexibility.",
        },
      },
    ],
  },
];
