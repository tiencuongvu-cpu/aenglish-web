/** B2 Unit 5, "Changing landscapes". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_05: CourseUnit = {
  level: "B2",
  no: 5,
  code: "B2-05",
  title: "Changing landscapes",
  theme: "Environment",
  topic: "environment",
  ielts: "Writing Task 1: describing changes on two maps; conditionals for talking about past choices and present results",
  goals: [
    "read an article about a coastline that has changed and match headings to paragraphs",
    "use second, third and mixed conditionals to talk about unreal situations, past choices and their results now",
    "follow a guided talk about a park and complete notes about places on a map",
    "say would have and had in their short spoken forms: would've, wouldn't have, you'd",
    "describe a natural place that has changed and say how you feel about it",
    "write a report comparing two maps and an opinion essay about land use",
  ],

  warmup: {
    intro: "Work in pairs. Think of a place you knew as a child: a field, a river, a beach or a piece of empty land.",
    questions: [
      "What is on that land now? Who decided to change it?",
      "Has the change made life better or worse for the people who live nearby?",
      "If you could bring back one natural place in your town, which one would it be?",
    ],
  },

  reading: {
    title: "Where the forest met the sea",
    lead: "Thirty years ago, a coastal village in the Mekong Delta cut down its mangrove forest to make room for shrimp ponds. Now it is trying to bring the trees back.",
    paras: [
      "When Lâm Văn Phúc was a boy, the walk from his family's house to the sea took almost an hour. Between the village of Tân Hải and the open water lay a wide belt of mangrove forest, a dark green maze of roots and muddy channels where crabs, fish and birds lived in enormous numbers. Today, the same walk takes less than five minutes. \"The forest used to stand between us and the sea,\" says Mr Phúc, who is now sixty-three. \"Now the sea is almost at my door.\"",
      "The change began in the early 1990s, when the price of shrimp rose sharply on world markets. Families in Tân Hải, like thousands of others along the coast of the delta, cleared the mangroves to dig shrimp ponds. By 2005, more than two thirds of the forest around the village had disappeared. For a few years, the decision seemed a wise one. Many households built brick houses, bought motorbikes and sent their children to secondary school in the town. \"Shrimp changed our lives,\" Mr Phúc remembers. \"For the first time, we had money to spare.\"",
      "The good times did not last. Disease spread quickly through the crowded ponds, and many farmers lost whole harvests. A more serious problem was slower to appear. Mangrove roots hold mud in place and break the force of the waves; without them, the coastline began to wash away. In some places near Tân Hải, the shore moved inland by up to thirty metres a year. In 2012, a storm pushed sea water over the land and ruined the rice harvest in three neighbouring communes. \"If the forest had still been there, that storm would have done far less damage,\" says Dr Nguyễn Thu Hà, a coastal scientist from Cần Thơ who has studied the area for fifteen years.",
      "Many people in the village now look back with regret. \"If we had understood what the forest did for us, we would never have cut it down,\" Mr Phúc says. \"But we were poor, and nobody explained it to us.\" Dr Hà is careful not to blame the farmers. \"If I had been in their position, with hungry children and no other income, I would probably have made the same choice,\" she says. \"The real lesson is for planners. Land use decisions need to look thirty years ahead, not three.\"",
      "Since 2016, the village has been trying to undo some of the damage. With help from a provincial programme, local families and volunteer students have replanted more than 120 hectares of mangroves. Young trees cannot survive strong waves on their own, so the planters first build low bamboo fences out in the shallow water, which slow the waves down and let mud collect behind them. About seventy per cent of the young trees have survived, a result that Dr Hà calls \"better than anyone expected\". At the same time, many farmers have switched to a mixed system, in which trees cover around a third of each pond. Their income from shrimp is a little lower, but it is far more stable, and they can also catch and sell crabs.",
      "The village's problems are not over, however. Sea levels are rising slowly because of climate change, and in many parts of the delta the land itself is sinking, partly because so much water is pumped out from under the ground. Some officials would prefer to build concrete sea walls. Dr Hà is not convinced. \"If we built a wall along the whole coast, it would cost a fortune, and it would still need repairs every few years,\" she explains. \"A healthy mangrove forest repairs itself, and it grows taller as the mud builds up. If I had to choose one investment for this coast, I would choose trees.\"",
      "Every Sunday morning, Mr Phúc takes his two grandchildren down to the new forest to check on the trees they planted last spring. Some are already taller than the children. \"If my generation had protected the forest, my grandchildren would be walking to the sea through trees today, not through mud,\" he says. \"We can't change that. But if these trees grow, their children will have the forest that I had.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction: "The reading has seven paragraphs, A–G. Choose the correct heading for paragraphs B, C, D, E and F from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Hidden costs of a new industry",
          "A local business closes",
          "Rebuilding nature's defences",
          "Quick profits from a new kind of farming",
          "Concrete or trees?",
          "Tourists come back to the coast",
          "Regret, but not blame",
          "A government ban on shrimp ponds",
        ],
        items: [
          { para: "Paragraph B", answer: 3 },
          { para: "Paragraph C", answer: 0 },
          { para: "Paragraph D", answer: 6 },
          { para: "Paragraph E", answer: 2 },
          { para: "Paragraph F", answer: 4 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the reading? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "When Mr Phúc was a child, it took nearly an hour to walk from his home to the sea.", answer: "TRUE" },
          { q: "The mangroves around Tân Hải were cleared to make room for rice fields.", answer: "FALSE" },
          { q: "The storm in 2012 damaged farms outside Tân Hải.", answer: "TRUE" },
          { q: "The provincial programme paid local families for each tree they planted.", answer: "NOT GIVEN" },
          { q: "Farmers who use the mixed system now earn more from shrimp than before.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the reading for each answer.",
        items: [
          "By 2005, more than [[two thirds]] of the forest around Tân Hải had disappeared.",
          "Before the young trees are planted, volunteers build low [[bamboo fences]] to slow the waves down.",
          "In the mixed system, trees cover around [[a third|one third]] of each pond.",
          "Dr Hà believes that land use decisions should look [[thirty years|30 years]] ahead.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["coastline", "noun", "the land along the edge of the sea", "Vietnam has a coastline of more than 3,000 kilometres."],
      ["clear (land)", "verb", "remove trees or plants so the land can be used", "The company cleared the hillside to build holiday homes."],
      ["wash away", "phrasal verb", "carry something away with moving water", "The heavy rain washed away part of the road."],
      ["inland", "adverb", "away from the sea, towards the middle of a country", "After the storm, many families moved further inland."],
      ["harvest", "noun", "the crop that farmers collect, or the time when they collect it", "This year's coffee harvest was smaller than usual."],
      ["regret", "noun", "a feeling of sadness about something you did or did not do", "She has no regrets about leaving her job in the city."],
      ["land use", "noun", "how an area of land is used, e.g. for farming, housing or industry", "The new plan changes land use around the airport."],
      ["undo", "verb", "remove the effects of something that was done before", "It may take decades to undo the damage to the river."],
      ["stable", "adjective", "not likely to change suddenly", "Farmers want a stable price for their rice."],
      ["switch to", "phrasal verb", "change from one thing to another", "Many cafés have switched to paper straws."],
      ["sea level", "noun", "the average height of the sea, used to measure land height", "Parts of the city are less than one metre above sea level."],
      ["sink", "verb", "go down slowly below a surface or to a lower level", "Some old buildings in the city centre are slowly sinking."],
      ["convinced", "adjective", "completely sure that something is true or right", "I'm not convinced that a new road will reduce traffic."],
      ["investment", "noun", "money or effort spent on something to get a benefit later", "Planting trees is a long-term investment."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The flood [[washed away]] three bridges and dozens of houses.",
          "Some areas of the delta are only a few centimetres above [[sea level]].",
          "Our family [[switched to]] solar power two years ago, and our bills have fallen.",
          "Workers [[cleared]] the land for the new factory in just three weeks.",
          "Scientists say it will take many years to [[undo]] the damage to the reef.",
          "The minister says the new dam is a good idea, but many local people are not [[convinced]].",
        ],
      },
    ],
  },

  grammar: {
    title: "Second, third and mixed conditionals",
    notice: "Find these sentences in the reading. Which one is about an imaginary present or future? Which one is about an imaginary past? Which one links the past and the present? If we built a wall along the whole coast, it would cost a fortune. / If we had understood what the forest did for us, we would never have cut it down. / If my generation had protected the forest, my grandchildren would be walking to the sea through trees today.",
    rules: [
      ["Second conditional: if + past simple, would + infinitive", "If we built a wall along the whole coast, it would cost a fortune", "An imaginary or unlikely situation now or in the future. The past form does NOT mean past time."],
      ["Third conditional: if + past perfect, would have + past participle", "If we had understood what the forest did for us, we would never have cut it down", "An imaginary past: things did not happen this way, so we imagine a different result in the past. Often used for regret or criticism."],
      ["Mixed: past condition → present result (if + past perfect, would + infinitive)", "If my generation had protected the forest, my grandchildren would be walking to the sea through trees today", "A different past would make the present different. Look for now, today, still in the result."],
      ["Mixed: present condition → past result (if + past simple, would have + past participle)", "If I didn't love that place so much, I wouldn't have gone back there so often", "Something that is generally true (or not true) about a person or place explains a past event."],
      ["could / might instead of would", "If it weren't for the reeds, the water in the lake would be far dirtier than it is", "could = would be able to; might = would perhaps. If it weren't for = without."],
    ],
    signals: {
      head: ["Type", "if-clause", "main clause", "Time"],
      rows: [
        ["Second", "If we built a wall,", "it would cost a fortune.", "present / future (imaginary)"],
        ["Third", "If we had understood,", "we wouldn't have cut it down.", "past (imaginary)"],
        ["Mixed 1", "If they had protected the forest,", "it would still be here today.", "past → present"],
        ["Mixed 2", "If I didn't love the sea,", "I wouldn't have gone back.", "present → past"],
      ],
    },
    vn: "Tiếng Việt chỉ cần \"nếu… thì…\" cho mọi thời, nên người học hay viết \"If we knew, we would not cut it\" cho chuyện đã xảy ra. Hãy hỏi: chuyện này ở hiện tại hay quá khứ? Quá khứ thì dùng had + V3 và would have + V3. Và không bao giờ dùng would trong mệnh đề if.",
    trap: [
      { wrong: "If I would have known about the flood, I would have left earlier.", right: "If I had known about the flood, I would have left earlier.", why: "Do not use would in the if-clause. The third conditional uses had + past participle after if." },
      { wrong: "If they had kept the trees, the village would have been safe now.", right: "If they had kept the trees, the village would be safe now.", why: "The result is in the present (now), so use a mixed conditional: would + infinitive." },
      { wrong: "If it rains more, the river would flood.", right: "If it rained more, the river would flood. / If it rains more, the river will flood.", why: "Do not mix the first and second conditionals. Imaginary: past simple + would. Real possibility: present + will." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "If the city ___ more trees, the streets wouldn't be so hot in summer.", options: ["planted", "would plant", "has planted"], answer: 0 },
          { q: "If we had left earlier, we ___ the storm.", options: ["would avoid", "would have avoided", "had avoided"], answer: 1 },
          { q: "If my grandparents hadn't sold their land, we ___ a farm now.", options: ["would have had", "had", "would have"], answer: 2 },
          { q: "If I ___ afraid of water, I would have gone swimming with you yesterday.", options: ["wasn't", "hadn't", "wouldn't be"], answer: 0 },
          { q: "___ the volunteers, the park would close.", options: ["If it wasn't", "If it weren't for", "Unless"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the verbs in the correct form",
        instruction: "Use the verbs in brackets. Decide whether each sentence is second, third or mixed.",
        items: [
          "If the farmers (know) [[had known]] about the risk, they would have kept the forest.",
          "If sea levels (rise) [[rose]] by another metre, much of the delta would be under water.",
          "If the dam hadn't been built, the river (still / be) [[would still be]] full of fish today.",
          "We (not / get) [[wouldn't have got|would not have got|wouldn't have gotten|would not have gotten]] lost if we had brought a map.",
          "If I (live) [[lived]] near the coast, I would join a mangrove planting group.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Write one conditional sentence with the same meaning.",
        items: [
          { q: "The council didn't protect the wetland, so the area floods every year now.", answer: "If the council had protected the wetland, the area wouldn't flood every year now." },
          { q: "We didn't check the weather forecast, so we got caught in the rain.", answer: "If we had checked the weather forecast, we wouldn't have got caught in the rain." },
          { q: "I'm not a good swimmer, so I didn't join the river clean-up.", answer: "If I were a good swimmer, I would have joined the river clean-up." },
          { q: "There is so much traffic that the air in the city is dirty.", answer: "If there wasn't / weren't so much traffic, the air in the city would be cleaner." },
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "If they would build more parks, people would be healthier.", answer: "If they built more parks, people would be healthier." },
          { q: "If she had studied geography, she would have been a planner now.", answer: "If she had studied geography, she would be a planner now." },
          { q: "If we hadn't cut down the trees, the hill wouldn't washed away.", answer: "If we hadn't cut down the trees, the hill wouldn't have washed away." },
        ],
      },
    ],
  },

  listening: {
    title: "A walk round Millbrook Wetland Park",
    context: "You will hear a park ranger talking to a group of visitors at the start of a guided walk. She explains how the site has changed and where things are on the park map.",
    speakers: {
      Ruth: "female, British, park ranger, friendly and clear",
      Visitor: "male, Australian, a visitor on the walk, curious",
    },
    script: [
      ["Ruth", "Morning, everyone, and welcome to Millbrook Wetland Park. I'm Ruth, and I'm one of the rangers here. Before we start walking, let me give you a quick idea of how this place has changed. If you'd stood on this spot thirty years ago, you'd have been looking at a paper factory and a huge car park. The factory closed in 1996, and for almost ten years the site was just empty land."],
      ["Visitor", "So who decided to turn it into a park?"],
      ["Ruth", "Well, actually, there was a plan to build a shopping centre here. But the river next to the site flooded twice in three years, and the town council realised that building on it would be a mistake. So in 2004 they bought the land, and work on the wetland started a year later. Honestly, if the council hadn't bought it, we'd probably be standing in a car park right now."],
      ["Ruth", "Right, let's look at the map on the board. We're at the visitor centre, in the south-west corner, which is where the factory office used to be. The big lake in the middle of the park is on the site of the old car park. It's about four metres deep at its deepest point, and it holds water when the river floods, so the houses on the other side of the river stay dry."],
      ["Visitor", "And what's that tall building to the north?"],
      ["Ruth", "That's the bird hide. It's actually the factory's old water tower, which we kept and turned into a viewing platform. From the top, you can see more than forty kinds of birds in spring. Along the eastern edge, where the factory's main building stood, there's now a reed bed. Reeds clean the water naturally before it goes back into the river. If it weren't for the reeds, the water in the lake would be far dirtier than it is."],
      ["Ruth", "Now, a few practical things. The full walk round the lake takes about an hour. Please stay on the wooden paths, because the ground is very soft in places. The café in the visitor centre is open until half past four, and the toilets are next to the main gate. We've got about three hundred volunteers who help with planting and cleaning, and to be honest, if we didn't have them, we couldn't keep the park open seven days a week."],
      ["Visitor", "Can children help too?"],
      ["Ruth", "Absolutely. On the first Saturday of every month we run a family planting morning. You just need to bring boots, and we provide the gloves and tools. OK, any other questions? No? Then let's head north towards the bird hide."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Listen once. Choose the correct answer, a, b or c.",
        items: [
          { q: "What was on the site thirty years ago?", options: ["a paper factory and a car park", "a shopping centre", "farmland and a river"], answer: 0 },
          { q: "Why did the council decide not to allow building on the site?", options: ["Local people protested.", "The land was too expensive.", "The river flooded more than once."], answer: 2 },
          { q: "What is the bird hide?", options: ["a new wooden tower", "the factory's old water tower", "part of the visitor centre"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Paper factory closed in: [[1996]]",
          "Council bought the land in: [[2004]]",
          "Visitor centre: in the south-west [[corner]]",
          "Lake: about [[four|4]] metres deep at its deepest point",
          "Volunteers: about [[three hundred|300]]",
          "Family planting morning: first [[Saturday]] of every month",
          "Families should bring: [[boots]]",
        ],
      },
    ],
  },

  pron: {
    title: "Contracted would have and had",
    explain: [
      "In fast speech, would have is usually /wʊdəv/ (would've) or even /wʊdə/, and wouldn't have is /wʊdntəv/. The word have is almost never stressed: we'd've /wiːdəv/, I'd've /aɪdəv/.",
      "'d can mean had or would. Listen to what follows: 'd + past participle after if = had (If you'd stood here…); 'd + have or a bare verb in the result = would (you'd have been looking…, we'd be standing…).",
      "Never write would of or could of. It sounds similar, but the written form is always would have or would've.",
    ],
    drill: [
      "I would've stayed longer.",
      "We wouldn't have known.",
      "If you'd come earlier, you'd have seen it.",
      "If they'd asked us, we'd have helped.",
      "She'd've been happier by the sea.",
      "If the trees had stayed, the coast would've survived.",
    ],
    practice: [
      {
        kind: "choice",
        title: "What does 'd mean?",
        instruction: "Read each sentence aloud. Does the 'd in brackets mean had or would?",
        items: [
          { q: "If you'd stood here thirty years ago … (you'd)", options: ["had", "would"], answer: 0 },
          { q: "… you'd have been looking at a factory. (you'd)", options: ["had", "would"], answer: 1 },
          { q: "If the council hadn't bought it, we'd probably be standing in a car park. (we'd)", options: ["had", "would"], answer: 1 },
          { q: "I'd never seen so many birds before that trip. (I'd)", options: ["had", "would"], answer: 0 },
          { q: "If I'd known about the flood, I'd have left earlier. (the first I'd)", options: ["had", "would"], answer: 0 },
          { q: "She'd love to work as a park ranger. (She'd)", options: ["had", "would"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you prefer spending time by the sea, in the mountains or in the city? Why?",
      "Are there many green spaces in the area where you live?",
      "Has the weather in your hometown changed since you were a child?",
      "What do people in your area do to protect the environment?",
    ],
    card: {
      cue: "Describe a natural place (a beach, a forest, a river or a park) that has changed.",
      points: ["where it is", "what it was like before", "what changed it"],
      explain: "and explain how you feel about the change.",
    },
    notes: [
      "beach in Quảng Ngãi, near grandparents",
      "childhood: casuarina trees, fields, dark sky, stars",
      "8 years ago: resort, trees cut, cafés on the road",
      "good: jobs (cousin = receptionist); bad: narrower sand, waves",
      "mixed feelings; replant the trees",
    ],
    model: {
      band: "around Band 7",
      text:
        "Well, I'd like to describe a small beach in Quảng Ngãi province, about twenty minutes by motorbike from my grandparents' house. I spent every summer there until I was around fifteen, so it's a place that means a lot to me.\n\nWhen I was a kid, the beach was really wild. There was a long row of casuarina trees along the sand, and behind them there were just rice fields and a few fishing families. At night it was completely dark, and you could see thousands of stars.\n\nThe big change came about eight years ago, when a company built a resort right next to the beach. They cut down most of the trees to make space for a hotel and a swimming pool, and now there are restaurants and cafés all along the road. To be fair, it has brought jobs, and my cousin actually works as a receptionist there. But the sand has become much narrower, and local people told me the waves come further up the beach than they used to.\n\nHonestly, I have mixed feelings about it. If the resort hadn't been built, my cousin would probably have moved to Hồ Chí Minh City to find work, like most young people from the area. On the other hand, if the company had kept the trees, I think the beach would be in much better condition today. If I didn't love that place so much, I wouldn't have gone back there so often to see what's happening. What I'd really like is for the local government to plant the trees again, because then both the tourists and the villagers would benefit.",
    },
    part3: [
      "Should governments protect natural areas even if it means fewer jobs for local people?",
      "How do you think the coastline of Vietnam might look in fifty years' time?",
      "What could ordinary people do to reduce the effects of climate change where they live?",
    ],
    phrases: [
      "When I was a kid, …",
      "The big change came about … ago, when …",
      "To be fair, it has brought …",
      "Honestly, I have mixed feelings about it.",
      "If … hadn't been built, … would probably have …",
      "If they had kept …, it would be … today.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (maps)",
        task: 1,
        prompt:
          "The two maps below show the village of Sơn Thủy in 2000 and in 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.\n\nMap 1 (2000): A river runs from north to south through the middle of the village. West of the river, houses line a main road that runs east to west. There is a primary school in the north-west and a forest in the south-west. A small wooden bridge crosses the river at the end of the main road. East of the river, the whole area is rice fields.\n\nMap 2 (2025): The river and the houses along the main road are still there. The forest in the south-west has been replaced by a housing estate. The primary school has been extended, and a sports ground has been built next to it. A park with a lake has been built beside the river, in the centre. The wooden bridge has been replaced by a concrete bridge, and the main road now continues across the river. In the north-east, the rice fields have become a factory with a car park. The rice fields in the south-east have not changed.",
        table: {
          caption: "Sơn Thủy village: main features in 2000 and 2025 (practice data)",
          head: ["Area", "2000", "2025"],
          rows: [
            ["North-west", "primary school", "primary school (extended) + new sports ground next to it"],
            ["South-west", "forest", "housing estate"],
            ["Centre, west bank of the river", "houses along the main road", "houses along the main road + new park with a lake beside the river"],
            ["River crossing", "small wooden bridge", "concrete bridge; main road continues east across the river"],
            ["North-east", "rice fields", "factory and car park"],
            ["South-east", "rice fields", "rice fields (no change)"],
          ],
        },
        target: "at least 150 words (model: about 185)",
        plan: [
          { role: "Intro", idea: "Say what the maps show, in your own words", develop: ["show → how the village of Sơn Thủy changed between 2000 and 2025"] },
          { role: "Overview", idea: "The biggest change and what stayed the same", develop: ["far more developed: housing, industry, leisure", "unchanged: the river, the houses on the main road, the south-east fields"] },
          { role: "Body 1", idea: "West of the river", develop: ["forest → housing estate", "school extended + sports ground", "new park with a lake"] },
          { role: "Body 2", idea: "The river and the east", develop: ["wooden bridge → concrete bridge, road extended", "north-east fields → factory + car park", "south-east fields: unchanged"] },
        ],
        model:
          "The maps show how the village of Sơn Thủy changed between 2000 and 2025.\n\nOverall, the village became far more developed, with much of its natural and farming land replaced by housing, industry and leisure facilities. Only the river, the houses along the main road and the rice fields in the south-east stayed the same.\n\nIn 2000, the area west of the river consisted of houses along a main road, a primary school in the north-west and a forest in the south-west. By 2025, the forest had been cleared to make way for a housing estate, while the school had been extended and a sports ground had been added next to it. A park with a lake had also been built beside the river, close to the houses in the centre.\n\nEast of the river, the rice fields in the north-east were replaced by a factory and a car park. To give access to this site, the small wooden bridge was replaced by a concrete one, and the main road was extended across the river. The fields in the south-east, however, remained unchanged.",
        trap: "Use the passive for changes to a place: \"the forest was cleared\", \"a park had been built\". Do not write \"the forest was disappeared\" or \"the school extended\" (without was / had been). Do not give reasons or opinions; describe only what the maps show.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion essay)",
        task: 2,
        prompt:
          "In many countries, farmland on the edge of cities is being used to build new housing. Some people think this farmland should be protected. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "at least 250 words (model: about 290)",
        plan: [
          { role: "Introduction", idea: "Paraphrase the issue; give a clear position", develop: ["I largely agree that farmland near cities should be protected"] },
          { role: "Body 1", idea: "The other side: why people build on farmland", develop: ["housing shortage, long journeys", "farming near cities earns little", "a second conditional: If governments banned…, prices would…"] },
          { role: "Body 2", idea: "Your main reasons", develop: ["fresh food, less transport", "fields absorb rain: a mixed conditional about floods", "concrete is almost impossible to undo"] },
          { role: "Body 3 + Conclusion", idea: "A better solution; restate your view", develop: ["build upwards, not outwards; old factory sites", "public transport", "too valuable to lose"] },
        ],
        model:
          "As cities grow, the land around them is often sold to developers, and fields that once produced rice or vegetables quickly disappear under apartment blocks. While I accept that people need affordable homes, I largely agree that farmland on the edge of cities should be protected.\n\nThe main argument for building on farmland is that cities are short of housing. When young families cannot afford to live near their workplaces, they face long journeys every day, and prices in the city centre continue to rise. Supporters of development also point out that farming near a city often earns very little, so landowners understandably want to sell. If governments banned all building on these fields, house prices would almost certainly rise even further.\n\nHowever, I believe the long-term costs of losing this land are greater. Fields close to cities supply fresh food that does not need to travel long distances, which keeps prices down and reduces pollution from lorries. They also absorb rainwater. In several Asian cities, districts that flood every rainy season were rice fields only twenty years ago, and if they had been left as farmland, many of these floods would not happen today. Once land has been covered in concrete, it is almost impossible to turn it back into fields.\n\nA better solution, in my view, is to build upwards rather than outwards. Old factory sites and low-rise areas inside cities could be redeveloped with taller, well-designed apartment buildings, and good public transport would allow people to live a little further out without needing a car.\n\nIn conclusion, although new homes are urgently needed, I am convinced that farmland near cities is too valuable to lose. Governments should make better use of land that has already been built on instead.",
        trap: "Keep your position the same from the introduction to the conclusion. If you \"largely agree\" in the introduction, do not finish with \"there are good arguments on both sides\".",
      },
    ],
  },

  study: {
    grammar: [
      ["third conditional: regret about the past", "If we had understood what the forest did for us, we would never have cut it down", "if + had + past participle, would have + past participle"],
      ["second conditional: an imaginary present or future", "If we built a wall along the whole coast, it would cost a fortune", "if + past simple, would + infinitive"],
      ["mixed: past condition, present result", "If my generation had protected the forest, my grandchildren would be walking to the sea through trees today", "if + had + past participle, would + infinitive (now, today)"],
      ["mixed: present condition, past result", "If I didn't love that place so much, I wouldn't have gone back there so often", "if + past simple, would have + past participle"],
    ],
    vocab: [
      ["coastline", "the land along the edge of the sea"],
      ["land use", "how an area of land is used"],
      ["wash away", "carry away with moving water"],
      ["undo", "remove the effects of something"],
      ["stable", "not likely to change suddenly"],
      ["sea level", "the average height of the sea"],
    ],
    phrases: ["a wide belt of mangrove forest", "rose sharply on world markets", "money to spare", "break the force of the waves", "undo some of the damage", "cost a fortune", "make way for", "build upwards rather than outwards"],
    sentences: [
      "Now the sea is almost at my door.",
      "Land use decisions need to look thirty years ahead, not three.",
      "A healthy mangrove forest repairs itself, and it grows taller as the mud builds up.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "If the government [[built]] a sea wall, it would cost a fortune.",
        "If we had planted trees ten years ago, the beach [[would]] be wider today.",
        "Without mangrove roots, the coastline began to [[wash]] away.",
        "If I had known about the storm, I would [[have]] stayed at home.",
        "Many farmers have [[switched]] to a mixed system with trees and shrimp.",
        "Parts of the delta are only one metre above sea [[level]].",
      ],
    },
  ],

  vnTip: "Khi luyện câu điều kiện, hãy viết về chính mình: 1 câu loại 2 (If I lived by the sea, I would…), 1 câu loại 3 (If I had studied harder, I would have…) và 1 câu hỗn hợp (If I had chosen…, I would be… now). Đọc to với dạng rút gọn would've, I'd have cho tự nhiên.",
};
