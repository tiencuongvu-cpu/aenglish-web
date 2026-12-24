/** B2 Unit 5, "Changing landscapes". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_05: CourseUnit = {
  level: "B2",
  no: 5,
  code: "B2-05",
  title: "Changing landscapes",
  theme: "Environment",
  topic: "environment",
  ielts: "B2 First Writing: essay and article; B2 First Speaking: long turn and collaborative task",
  goals: [
    "read an article about a coastline that has changed and match headings to paragraphs",
    "use second, third and mixed conditionals to talk about unreal situations, past choices and their results now",
    "follow a guided talk about a park and complete notes about places on a map",
    "say would have and had in their short spoken forms: would've, wouldn't have, you'd",
    "compare photographs of beaches used in different ways, and discuss with a partner how change affects a seaside town (B2 First Speaking)",
    "write a B2 First essay on protecting farmland and an article about a place that has changed",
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
    title: "Where the marsh met the sea",
    lead: "Thirty years ago, a village on the Essex coast dug up its saltmarsh to make room for fish ponds. Now it is trying to bring the marsh back.",
    paras: [
      "When Felix Lambert was a boy, the walk from his family's house to the sea took almost an hour. Between the village of Seaford and the open water lay a wide belt of saltmarsh, a grey-green maze of grasses, roots and muddy channels where crabs, fish and birds lived in enormous numbers. Today, the same walk takes less than five minutes. \"The marsh used to stand between us and the sea,\" says Mr Lambert, who is now sixty-three. \"Now the sea is almost at my door.\"",
      "The change began in the early 1990s, when the price of farmed fish rose sharply on world markets. Families in Seaford, like hundreds of others along the Essex coast, cleared and dug up the marsh to build fish ponds. By 2005, more than two thirds of the marsh around the village had disappeared. For a few years, the decision seemed a wise one. Many households added extensions to their houses, bought new cars and sent their children to university. \"Fish farming changed our lives,\" Mr Lambert remembers. \"For the first time, we had money to spare.\"",
      "The good times did not last. Disease spread quickly through the crowded ponds, and many farmers lost a whole harvest of fish. A more serious problem was slower to appear. The roots of marsh plants hold mud in place and break the force of the waves; without them, the coastline began to wash away. In some places near Seaford, the shore moved inland by up to five metres a year. In 2013, a winter storm pushed sea water over the old sea wall and ruined the crops on three neighbouring farms. \"If the marsh had still been there, that storm would have done far less damage,\" says Dr Hannah Smith, a coastal scientist from the University of Essex who has studied the area for fifteen years.",
      "Many people in the village now look back with regret. \"If we had understood what the marsh did for us, we would never have dug it up,\" Mr Lambert says. \"But money was short, and nobody explained it to us.\" Dr Smith is careful not to blame the farmers. \"If I had been in their position, with a family to feed and no other income, I would probably have made the same choice,\" she says. \"The real lesson is for planners. Land use decisions need to look thirty years ahead, not three.\"",
      "Since 2016, the village has been trying to undo some of the damage. With help from a county programme, local families and volunteer students have replanted more than 120 hectares of saltmarsh. Young plants cannot survive strong waves on their own, so the planters first build low wooden fences out in the shallow water, which slow the waves down and let mud collect behind them. About seventy per cent of the young plants have survived, a result that Dr Smith calls \"better than anyone expected\". At the same time, many farmers have switched to a mixed system, in which marsh plants cover around a third of each pond. Their income from fish is a little lower, but it is far more stable, and they can also catch and sell crabs.",
      "The village's problems are not over, however. Sea levels are rising slowly because of climate change, and along much of the east coast the land itself is slowly sinking, a natural process that began at the end of the last Ice Age. Some officials would prefer to build higher concrete sea walls. Dr Smith is not convinced. \"If we built a wall along the whole coast, it would cost a fortune, and it would still need repairs every few years,\" she explains. \"A healthy saltmarsh repairs itself, and it grows higher as the mud builds up. If I had to choose one investment for this coast, I would choose the marsh.\"",
      "Every Sunday morning, Mr Lambert takes his two grandchildren down to the new marsh to check on the plants they put in last spring. Some are already as tall as the children's knees. \"If my generation had protected the marsh, my grandchildren would be walking to the sea through it today, not through mud,\" he says. \"We can't change that. But if these plants grow, their children will have the marsh that I had.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "The reading has seven paragraphs, A–G. Choose the correct heading for paragraphs B, C, D, E and F from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Hidden costs of a new industry",
          "A local business closes",
          "Rebuilding nature's defences",
          "Quick profits from a new kind of farming",
          "Concrete or marsh?",
          "Tourists come back to the coast",
          "Regret, but not blame",
          "A government ban on fish ponds",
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
        kind: "match",
        title: "B2 First Reading Part 7: Multiple matching",
        instruction: "For questions 1–6, choose from the paragraphs (A–G). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        items: [
          {
            q: "In which paragraph does the writer describe how a new source of income improved people's lives?",
            answer: 1,
          },
          {
            q: "explain how the loss of plants allowed the land to wash away?",
            answer: 2,
          },
          {
            q: "report that an expert refuses to blame local people for a decision?",
            answer: 3,
          },
          {
            q: "describe a method used to protect young plants from the waves?",
            answer: 4,
          },
          {
            q: "compare the cost of a built structure with a natural one?",
            answer: 5,
          },
          {
            q: "describe someone visiting plants put in by his family?",
            answer: 6,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the reading for each answer.",
        items: [
          "By 2005, more than [[two thirds]] of the marsh around Seaford had disappeared.",
          "Before the young plants are put in, volunteers build low [[wooden fences]] to slow the waves down.",
          "In the mixed system, marsh plants cover around [[a third|one third]] of each pond.",
          "Dr Smith believes that land use decisions should look [[thirty years|30 years]] ahead.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["coastline", "noun", "the land along the edge of the sea", "Britain has a coastline of more than 17,000 kilometres."],
      ["clear (land)", "verb", "remove trees or plants so the land can be used", "The company cleared the hillside to build holiday homes."],
      ["wash away", "phrasal verb", "carry something away with moving water", "The heavy rain washed away part of the road."],
      ["inland", "adverb", "away from the sea, towards the middle of a country", "After the storm, many families moved further inland."],
      ["harvest", "noun", "the crop that farmers collect, or the time when they collect it", "This year's fish harvest was smaller than usual."],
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
          "Some areas of the east coast are only a few centimetres above [[sea level]].",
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
    notice: "Find these sentences in the reading. Which one is about an imaginary present or future? Which one is about an imaginary past? Which one links the past and the present? If we built a wall along the whole coast, it would cost a fortune. / If we had understood what the marsh did for us, we would never have dug it up. / If my generation had protected the marsh, my grandchildren would be walking to the sea through it today.",
    rules: [
      ["Second conditional: if + past simple, would + infinitive", "If we built a wall along the whole coast, it would cost a fortune", "An imaginary or unlikely situation now or in the future. The past form does NOT mean past time."],
      ["Third conditional: if + past perfect, would have + past participle", "If we had understood what the marsh did for us, we would never have dug it up", "An imaginary past: things did not happen this way, so we imagine a different result in the past. Often used for regret or criticism."],
      ["Mixed: past condition → present result (if + past perfect, would + infinitive)", "If my generation had protected the marsh, my grandchildren would be walking to the sea through it today", "A different past would make the present different. Look for now, today, still in the result."],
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
          "If the farmers (know) [[had known]] about the risk, they would have kept the marsh.",
          "If sea levels (rise) [[rose]] by another metre, much of the east coast would be under water.",
          "If the dam hadn't been built, the river (still / be) [[would still be]] full of fish today.",
          "We (not / get) [[wouldn't have got|would not have got|wouldn't have gotten|would not have gotten]] lost if we had brought a map.",
          "If I (live) [[lived]] near the coast, I would join a saltmarsh planting group.",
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
        title: "B2 First Listening Part 4: Multiple choice",
        instruction: "For each question, choose the best answer (A, B or C).",
        items: [
          { q: "What was on the site thirty years ago?", options: ["a paper factory and a car park", "a shopping centre", "farmland and a river"], answer: 0 },
          { q: "Why did the council decide not to allow building on the site?", options: ["Local people protested.", "The land was too expensive.", "The river flooded more than once."], answer: 2 },
          { q: "What is the bird hide?", options: ["a new wooden tower", "the factory's old water tower", "part of the visitor centre"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B2 First Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence. Write ONE WORD AND/OR A NUMBER, or a short phrase, as you hear it.",
        items: [
          "The paper factory closed in [[1996]].",
          "The council bought the land in [[2004]].",
          "The visitor centre is in the south-west [[corner]] of the park.",
          "At its deepest point, the lake is about [[four|4]] metres deep.",
          "About [[three hundred|300]] volunteers have helped in the park.",
          "The family planting morning is on the first [[Saturday]] of every month.",
          "Families are asked to bring [[boots]].",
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
    exam: "B2 First",
    part1: [
      "Do you prefer spending time by the sea, in the mountains or in the city? Why?",
      "Are there many green spaces in the area where you live?",
      "Has the weather in your hometown changed since you were a child?",
      "What do people in your area do to protect the environment?",
    ],
    pictures: [
      "A family is having a picnic on a quiet beach with clean sand and palm trees. There is nobody else around.",
      "Bulldozers are working on a beach where a large hotel is being built. Some fishing boats are pulled up on the sand nearby.",
    ],
    longTurn: {
      task: "Your photographs show beaches that are being used in different ways. Compare the photographs, and say how the people in each place might feel about the beach.",
      question: "How might the people in each place feel about the beach?",
      partner: "Would you prefer to spend a holiday at a quiet beach or a busy resort? Why?",
    },
    collab: {
      task: "Here are some things that could change a town by the sea, and a question for you to discuss.",
      question: "How might these things change life in a town by the sea?",
      prompts: ["a new airport", "large hotels", "a sea wall", "more fishing boats", "a national park"],
      decide: "Which change would be the best for the people who live there?",
    },
    model: {
      band: "B2 First: a strong answer (Grade A)",
      text:
        "Both photographs show beaches, but they're being used in completely different ways. In the first, a family is having a picnic on a quiet, empty beach, whereas the second shows a hotel being built right on the sand.\n\nThe family probably feel very lucky. If the beach were crowded, they wouldn't be able to relax like this. They might even think of it as their own secret place.\n\nThe fishermen in the second picture might have mixed feelings. On the one hand, the hotel could bring jobs and tourists who buy their fish. On the other hand, if the hotel hadn't been built there, they would still have space for their boats. I imagine some of them are worried that they'll have to move.\n\nPersonally, I'd feel sad about the second beach, because once a place like that changes, you can't undo it.",
    },
    part4: [
      "Should governments protect natural areas even if it means fewer jobs for local people?",
      "How do you think the coastline of your country might look in fifty years' time?",
      "What could ordinary people do to reduce the effects of climate change where they live?",
    ],
    phrases: [
      "they're being used in completely different ways",
      "If the beach were crowded, they wouldn't …",
      "might have mixed feelings",
      "If the hotel hadn't been built there, they would still …",
      "once a place like that changes, you can't undo it",
      "What would happen if …?",
      "I hadn't thought of that.",
      "I think we both agree that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B2 First Part 1 (essay)",
        task: 2,
        prompt:
          "In your English class you have been talking about cities and the countryside. Now, your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and giving reasons for your point of view.\n\nShould farmland around cities be protected from new building?\n\nNotes. Write about:",
        notes: ["the need for new homes", "food and the environment", "your own idea"],
        target: "Write your essay in 140–190 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Cities grow; my view: protect most farmland", develop: [] },
          { role: "Note 1", idea: "New homes", develop: ["people need somewhere to live; prices are rising"] },
          { role: "Note 2", idea: "Food and environment", develop: ["fresh food close to the city", "fields soak up rain: fewer floods"] },
          { role: "Own idea", idea: "Build upwards and on old industrial land", develop: [] },
          { role: "Conclusion", idea: "Protect it; once lost, it cannot be got back", develop: [] },
        ],
        model:
          "As cities grow, fields on their edges are often covered with new housing. In my opinion, most of this farmland should be protected.\n\nOf course, people need somewhere to live. Housing in many cities is so expensive that young people cannot afford a home, and building on cheap farmland seems an easy answer.\n\nHowever, the farms around a city have an important role. They provide fresh food without long, polluting journeys, and the fields soak up heavy rain. If the land around my own city had been protected, the new suburbs would not flood every rainy season, as they do now.\n\nIn addition, there are other places to build. Old factories and empty warehouses could be turned into flats, and new apartment blocks could be taller rather than wider. This would give people homes without losing any more countryside.\n\nTo conclude, farmland should be protected, because once it is covered in concrete, it can never be farmed again.",
        trap: "A mixed conditional is a good way to show range, but only if it fits the meaning: past cause (\"if the land had been protected\"), present result (\"would not flood now\").",
      },
      {
        label: "Writing 2 · B2 First Part 2 (article)",
        task: 2,
        prompt:
          "You see this announcement on an English-language travel website.\n\nArticles wanted: A place that has changed\nTell us about a place you know that has changed a lot. What was it like before, what is it like now, and do you think the changes have been good?\nWe will publish the most interesting articles.\n\nWrite your article.",
        target: "Write your answer in 140–190 words in an appropriate style.",
        plan: [
          { role: "Title", idea: "Short and interesting", develop: ["Goodbye, fishing village"] },
          { role: "Before", idea: "Childhood memories", develop: ["grandmother's village, wooden boats, empty beach"] },
          { role: "Now", idea: "What changed", develop: ["resort, hotels, airport road"] },
          { role: "Good or bad", idea: "Mixed feelings, with conditionals", develop: ["jobs for young people; if they hadn't built the hotels, my cousins would have moved away"] },
          { role: "Ending", idea: "A question for the reader", develop: [] },
        ],
        model:
          "Goodbye, fishing village\n\nWhen I was a child, I spent every summer at my grandmother's house in a small fishing village. In the mornings, the beach was covered with wooden boats, and in the afternoons we had it all to ourselves. If I didn't love that place so much, I wouldn't have gone back there so often as an adult.\n\nThe village is hardly recognisable today. A new road from the airport was built ten years ago, and now there are six hotels along the beach and dozens of restaurants. The boats have moved to a small harbour further down the coast.\n\nSo, have the changes been good? Honestly, I have mixed feelings. If the hotels hadn't been built, my cousins would probably have moved to the city to find work, and now they run a successful café. On the other hand, the beach is crowded and much less clean than it used to be.\n\nI suppose every place has to change. But if I could, I would bring back just one quiet morning on that empty beach. Is there a place you feel the same way about?",
      },
    ],
  },

  study: {
    grammar: [
      ["third conditional: regret about the past", "If we had understood what the marsh did for us, we would never have dug it up", "if + had + past participle, would have + past participle"],
      ["second conditional: an imaginary present or future", "If we built a wall along the whole coast, it would cost a fortune", "if + past simple, would + infinitive"],
      ["mixed: past condition, present result", "If my generation had protected the marsh, my grandchildren would be walking to the sea through it today", "if + had + past participle, would + infinitive (now, today)"],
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
    phrases: ["a wide belt of saltmarsh", "rose sharply on world markets", "money to spare", "break the force of the waves", "undo some of the damage", "cost a fortune", "make way for", "build upwards rather than outwards"],
    sentences: [
      "Now the sea is almost at my door.",
      "Land use decisions need to look thirty years ahead, not three.",
      "A healthy saltmarsh repairs itself, and it grows higher as the mud builds up.",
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
        "Without the roots of marsh plants, the coastline began to [[wash]] away.",
        "If I had known about the storm, I would [[have]] stayed at home.",
        "Many farmers have [[switched]] to a mixed system with plants and fish.",
        "Parts of the coast are only one metre above sea [[level]].",
      ],
    },
  ],

  vnTip: "Khi luyện câu điều kiện, hãy viết về chính mình: 1 câu loại 2 (If I lived by the sea, I would…), 1 câu loại 3 (If I had studied harder, I would have…) và 1 câu hỗn hợp (If I had chosen…, I would be… now). Đọc to với dạng rút gọn would've, I'd have cho tự nhiên.",
};
