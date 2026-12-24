/** A2 Unit 5, "Journeys". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_05: CourseUnit = {
  level: "A2",
  no: 5,
  code: "A2-05",
  title: "Journeys",
  theme: "Travel",
  topic: "places",
  ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story",
  goals: [
    "read a travel story and follow the order of events",
    "use the past continuous and the past simple to tell a story",
    "talk about transport and travel problems",
    "understand a conversation about a difficult bus journey",
    "stress the important words in a sentence",
    "talk with a partner about ways to travel (A2 Key Speaking), and write a message and a picture story",
  ],

  warmup: {
    intro: "Work with a partner. Think about the last long journey you made.",
    questions: [
      "How did you travel: by bus, train, plane or car?",
      "What was the longest journey of your life?",
      "Did anything go wrong on a journey? What happened?",
    ],
  },

  reading: {
    title: "A journey I will never forget",
    lead: "Hannah Smith is a student in London. She wrote this story about a journey home for her school's English blog.",
    paras: [
      "Last December, I went to see my grandparents in Inverness. I bought a ticket for the sleeper train, and I set off from Euston Station on a cold Friday evening. It was raining, and the platform was very crowded because a lot of people were going home for Christmas.",
      "The train was delayed by two hours. While I was waiting, I met an old man from Shropshire. He was carrying a big bag of oranges for his grandchildren, so I helped him with his luggage. We talked about our families until the train finally arrived at nine o'clock.",
      "Early the next morning, something strange happened. I was brushing my teeth when the train suddenly stopped. After a storm in the night, a big tree was lying across the railway line. The passengers waited for three hours while workers cut the tree. Some people were getting angry, but my new friend gave everyone oranges. Soon everybody was laughing and sharing food.",
      "We arrived in Inverness at four in the afternoon, seven hours late. My uncle was driving to the station to meet me when his car got a flat tyre. So I took a taxi, but there was a terrible traffic jam near the river, and I almost missed dinner.",
      "When I finally walked into the house, my grandmother was cooking my favourite shepherd's pie, and the whole family was waiting for me. It was a long, tiring journey, but I will never forget it. And every Christmas, the old man and I still send each other messages.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why was the platform crowded?", options: ["There was only one train that day.", "A lot of people were going home for Christmas.", "The train to Inverness was cancelled."], answer: 1 },
          { q: "How did Hannah help the old man?", options: ["She helped him with his luggage.", "She gave him some oranges.", "She bought him a ticket."], answer: 0 },
          { q: "Why did the train stop in the morning?", options: ["There was a problem with the engine.", "Some workers were getting on the train.", "A tree was lying across the railway line."], answer: 2 },
          { q: "Why didn't Hannah's uncle meet her at the station?", options: ["His car had a flat tyre.", "He forgot the time.", "He was cooking dinner."], answer: 0 },
          { q: "What happens every Christmas now?", options: ["Hannah takes the same train.", "Hannah and the old man send each other messages.", "The old man visits Hannah's family."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the story again. Are the sentences TRUE or FALSE?",
        items: [
          { q: "Hannah travelled to Inverness on a sleeper train.", answer: "TRUE" },
          { q: "The train left London on time.", answer: "FALSE" },
          { q: "Hannah met the old man after she got on the train.", answer: "FALSE" },
          { q: "The passengers waited for three hours while workers cut the tree.", answer: "TRUE" },
          { q: "Hannah's uncle met her at the station in Inverness.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write NO MORE THAN TWO WORDS from the story for each answer.",
        items: [
          "The train finally arrived at [[nine o'clock]].",
          "The old man was carrying a big bag of [[oranges]].",
          "The train stopped while Hannah was brushing her [[teeth]].",
          "Hannah arrived in Inverness [[seven hours]] late.",
          "On the way to the station, the uncle's car got a [[flat tyre]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["journey", "noun", "travelling from one place to another, often a long way", "The journey from London to Snowdonia takes about six hours by bus."],
      ["set off", "phrasal verb", "start a journey", "We set off early to miss the morning traffic."],
      ["platform", "noun", "the place in a station where you get on and off a train", "The train to Liverpool leaves from platform 2."],
      ["delayed", "adjective", "later than planned", "Our flight was delayed because of the bad weather."],
      ["crowded", "adjective", "full of people", "The bus is always crowded at five o'clock."],
      ["luggage", "noun (uncountable)", "the bags and suitcases you take on a journey", "How much luggage can I take on the plane?"],
      ["passenger", "noun", "a person who travels in a bus, train, plane or boat but does not drive it", "The bus driver said hello to every passenger."],
      ["miss", "verb", "be too late for something, like a bus or a meal", "Hurry up, or we'll miss the bus!"],
      ["traffic jam", "noun", "a long line of cars and buses that cannot move", "I was late for school because of a traffic jam."],
      ["flat tyre", "noun", "a tyre with no air in it", "I can't ride my bike today. It's got a flat tyre."],
    ],
    vn: "\"luggage\" là danh từ không đếm được: nói \"a lot of luggage\" hoặc \"two bags\", không nói \"two luggages\". \"miss the bus\" nghĩa là \"lỡ xe buýt\", không phải \"nhớ xe buýt\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "We [[set off]] at six o'clock and arrived in Malham at nine.",
          "Please wait on [[platform]] 3 for the train to Inverness.",
          "The train was so [[crowded]] that I had to stand for two hours.",
          "I'm sorry I'm late. I [[missed]] the first bus.",
          "How many [[passengers]] can this boat carry?",
          "Don't take too much [[luggage]]. The hotel is at the top of a hill!",
        ],
      },
    ],
  },

  grammar: {
    title: "Past continuous and past simple",
    notice: "Find these sentences in the story. Which verbs are was / were + -ing? Which verbs are short, finished actions? It was raining. / While I was waiting, I met an old man from Shropshire. / I was brushing my teeth when the train suddenly stopped.",
    rules: [
      ["Past continuous: was / were + -ing", "It was raining, and the platform was very crowded.", "An action in progress at a time in the past. It often sets the scene at the start of a story."],
      ["Past simple", "I bought a ticket for the sleeper train.", "A short, finished action. We use it for the main events of a story: first this happened, then that happened."],
      ["Past continuous + when + past simple", "I was brushing my teeth when the train suddenly stopped.", "A longer action (was brushing) is stopped by a short action (stopped)."],
      ["While + past continuous, past simple", "While I was waiting, I met an old man from Shropshire.", "Put while before the longer action. The short action is in the past simple."],
      ["Negatives and questions", "It wasn't raining. / Were you sleeping? Yes, I was.", "Use wasn't / weren't. In questions, put was / were before the subject."],
    ],
    signals: {
      head: ["Past continuous (the longer action)", "Past simple (the short action)"],
      rows: [
        ["while I was waiting", "when the train stopped"],
        ["at nine o'clock last night", "suddenly, then, finally"],
        ["all evening, all day", "yesterday, last week, two days ago"],
      ],
    },
    vn: "Tiếng Việt dùng \"đang\" cho cả hiện tại và quá khứ. Khi kể chuyện đã qua, \"đang làm gì\" phải là was / were + V-ing, không phải am / is / are + V-ing. Đừng quên was / were: \"I waiting\" là sai.",
    trap: [
      { wrong: "I was wait for the bus when it started to rain.", right: "I was waiting for the bus when it started to rain.", why: "The past continuous needs was / were + the -ing form." },
      { wrong: "When the phone rang, I watched TV.", right: "When the phone rang, I was watching TV.", why: "Watching TV is the longer action in progress, so use the past continuous." },
      { wrong: "They was sitting on the train.", right: "They were sitting on the train.", why: "Use were with you, we and they." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "I ___ TV when my friend called.", options: ["watched", "was watching"], answer: 1 },
          { q: "While we were walking to the station, it ___ to rain.", options: ["started", "was starting"], answer: 0 },
          { q: "What ___ you doing at eight o'clock last night?", options: ["did", "were"], answer: 1 },
          { q: "She ___ her phone while she was getting off the train.", options: ["dropped", "was dropping"], answer: 0 },
          { q: "They ___ about their holiday when the teacher came in.", options: ["talked", "were talking"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the verb in the correct form",
        instruction: "Use the past continuous or the past simple of the verb in brackets.",
        items: [
          "I (sleep) [[was sleeping]] when the plane landed.",
          "When we (arrive) [[arrived]] at the station, the train was waiting.",
          "My parents (drive) [[were driving]] to Cardigan when the car broke down.",
          "While Nick was cycling to school, he (see) [[saw]] his teacher at the bus stop.",
          "It (not / rain) [[wasn't raining|was not raining]] when we left the house.",
        ],
      },
      {
        kind: "gaps",
        title: "C. was or were?",
        instruction: "Write was or were.",
        items: [
          "We [[were]] waiting for the ferry when we saw the dolphins.",
          "[[Was]] your brother driving when the tyre went flat?",
          "The children [[were]] playing on the beach all afternoon.",
          "I [[was]] reading on the bus when I missed my stop.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I was wait for a taxi when it started to rain.", answer: "I was waiting for a taxi when it started to rain." },
          { q: "While I was walking home, I was finding a wallet.", answer: "While I was walking home, I found a wallet." },
          { q: "They was travelling to Brighton when the storm started.", answer: "They were travelling to Brighton when the storm started." },
        ],
      },
    ],
  },

  listening: {
    title: "A night on the bus",
    context: "You will hear two friends talking. Joe tells Sophie about his bus journey from Glasgow to Harrogate.",
    speakers: {
      Sophie: "female, British, young adult, friendly",
      "Joe": "male, young adult, lively",
    },
    script: [
      ["Sophie", "Hi, Joe! How was your trip to Harrogate?"],
      ["Joe", "Well, Harrogate was great, but the journey was terrible!"],
      ["Sophie", "Oh no. What happened?"],
      ["Joe", "We took the night bus from Glasgow. It left at ten o'clock. Everybody was sleeping when the bus suddenly stopped on the mountain road."],
      ["Sophie", "Why? Was there a problem with the engine?"],
      ["Joe", "No, it had a flat tyre. The driver changed it, but it took about an hour, and it was raining really hard."],
      ["Sophie", "Poor driver! Did you get any sleep?"],
      ["Joe", "Not really. And then, when we arrived, I couldn't find my backpack."],
      ["Sophie", "Your backpack? Where was it?"],
      ["Joe", "Another passenger took it by mistake. It looked exactly like his. Luckily, he was walking to a taxi when I saw him!"],
      ["Sophie", "Phew! What does your backpack look like?"],
      ["Joe", "It's dark green, with a small yellow star on it. My sister gave it to me."],
      ["Sophie", "So how long was the journey in the end?"],
      ["Joe", "Nine hours. Usually it only takes seven."],
      ["Sophie", "Would you take the night bus again?"],
      ["Joe", "Maybe. The ticket was cheap, only twenty pounds. But next time, I think I'll fly!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Listening Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "How does Joe feel about the journey?", options: ["He enjoyed it.", "He thinks it was terrible.", "He thinks it was boring."], answer: 1 },
          { q: "What was the problem with the bus?", options: ["It had a flat tyre.", "The engine stopped working.", "The driver was ill."], answer: 0 },
          { q: "What happened to Joe's backpack?", options: ["He left it on the bus.", "The driver put it in a taxi.", "Another passenger took it by mistake."], answer: 2 },
          { q: "Who gave Joe the backpack?", options: ["his sister", "his friend", "his mum"], answer: 0 },
          { q: "How will Joe probably travel next time?", options: ["by night bus", "by plane", "by train"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key Listening Part 2: Gap fill",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "The bus left at: [[ten|10]] o'clock",
          "Time to change the tyre: about one [[hour]]",
          "Colour of the backpack: dark [[green]]",
          "Length of the journey: [[nine|9]] hours",
          "Price of the ticket: £[[20|twenty]]",
        ],
      },
    ],
  },

  pron: {
    title: "Sentence stress",
    explain: [
      "In English sentences, we stress the important words: nouns (train, bag), main verbs (waiting, stopped), adjectives (late, crowded), adverbs (suddenly) and question words (where, why). These words are louder, longer and clearer.",
      "Small grammar words like was, were, a, the, to, at and of are usually not stressed. We say them quickly and softly: was /wəz/, were /wə/, to /tə/. This gives English its rhythm.",
      "In the lines below, the stressed words are in CAPITAL letters.",
    ],
    drill: [
      "It was RAINING HARD.",
      "The TRAIN was DELAYED.",
      "I was WAITING for a TAXI.",
      "We were SLEEPING when the BUS STOPPED.",
      "WHERE were you GOING?",
      "I MET an OLD MAN on the PLATFORM.",
      "We MISSED the LAST BUS HOME.",
    ],
    vn: "Tiếng Việt nói mỗi âm tiết rõ và mạnh như nhau, nên người Việt hay đọc mọi từ tiếng Anh mạnh bằng nhau. Hãy nói nhẹ và nhanh các từ nhỏ như was, were, a, the, to; nhấn mạnh danh từ, động từ chính và tính từ.",
    practice: [
      {
        kind: "choice",
        title: "Where is the stress?",
        instruction: "Say each sentence aloud. Choose the version with the correct stress (stressed words in CAPITALS).",
        items: [
          { q: "The bus was late.", options: ["THE bus WAS late.", "The BUS was LATE.", "The bus WAS LATE."], answer: 1 },
          { q: "I was reading a book.", options: ["I was READING a BOOK.", "I WAS reading A book.", "I was reading A BOOK."], answer: 0 },
          { q: "Where were you going?", options: ["Where WERE you going?", "where were YOU going?", "WHERE were you GOING?"], answer: 2 },
          { q: "We missed the train.", options: ["WE missed THE train.", "We MISSED the TRAIN.", "we missed THE TRAIN."], answer: 1 },
          { q: "It was snowing in Snowdonia.", options: ["It WAS snowing IN Snowdonia.", "IT was snowing in SA PA.", "It was SNOWING in SA PA."], answer: 2 },
          { q: "They were waiting at the station.", options: ["They were WAITING at the STATION.", "THEY WERE waiting at the station.", "They were waiting AT THE station."], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    part1: [
      "What's your name? Where do you live?",
      "How do you usually travel to school or work?",
      "Do you like travelling by bus or by train? Why?",
      "Where did you go on your last holiday?",
      "Tell me about a long journey you went on.",
    ],
    pictures: ["A: travelling by plane", "B: travelling by train", "C: travelling by bus", "D: travelling by bike", "E: travelling by boat"],
    collab: {
      task: "Here are some different ways to travel.",
      question: "Do you like travelling in these ways? Say why or why not.",
      prompts: ["by plane", "by train", "by bus", "by bike", "by boat"],
      decide: "Which way of travelling is the best for a long journey? Why?",
    },
    model: {
      band: "A2 Key: a strong answer (Grade A)",
      text: "A: Do you like travelling by plane?\nB: Yes, I do. It's fast, and you can watch films. Do you?\nA: Not really. I was flying to Spain last year when there was a storm. It was scary! I prefer trains.\nB: Trains are nice, because you can walk around. But buses are cheaper.\nA: That's true, but they're slow. I love cycling, but not for a long journey!\nB: Me neither. What about boats?\nA: I don't like boats. I feel sick on them.",
    },
    part4: ["Why do so many people travel at Christmas?", "What can people do to enjoy a long journey?"],
    phrases: [
      "Do you like travelling by …?",
      "It's fast / cheap / slow.",
      "I was … when …",
      "I prefer …, because …",
      "Me neither.",
      "I feel sick on …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A2 Key Part 6 (message)",
        task: 2,
        prompt: "Yesterday you were late for a meeting with your friend Jack. Write a message to Jack.\n\nIn your message:\n• say sorry\n• explain what happened\n• suggest another day to meet",
        notes: ["sorry", "what happened", "another day"],
        target: "Write 25 words or more.",
        plan: [
          {
            role: "Point 1",
            idea: "Say sorry",
            develop: ["I'm really sorry about yesterday."],
          },
          {
            role: "Point 2",
            idea: "Past continuous + past simple",
            develop: ["I was cycling to the café when …"],
          },
          {
            role: "Point 3",
            idea: "A suggestion",
            develop: ["Are you free on …?"],
          },
        ],
        model: "Hi Jack,\n\nI'm really sorry about yesterday. I was cycling to the café when my bike got a flat tyre, and my phone battery died. Are you free on Saturday afternoon? Let's meet at the same café!\n\nNick",
        trap: "Use the past continuous for the longer action and the past simple for what happened: I was cycling when my bike got a flat tyre.",
      },
      {
        label: "Writing 2 · A2 Key Part 7 (picture story)",
        task: 2,
        prompt: "Look at the three pictures. Write the story shown in the pictures.\n\nPicture 1: A boy is waiting at a bus stop in the rain. His bus is driving past.\n\nPicture 2: An old woman at the bus stop is giving him her umbrella.\n\nPicture 3: The boy arrives at school late and wet, but he is smiling.",
        target: "Write 35 words or more.",
        plan: [
          {
            role: "Picture 1",
            idea: "Past continuous: the background",
            develop: ["Sam was waiting at the bus stop when …"],
          },
          {
            role: "Picture 2",
            idea: "What happened",
            develop: ["While he was standing there, …"],
          },
          {
            role: "Picture 3",
            idea: "How it ended",
            develop: ["In the end, …"],
          },
        ],
        model: "It was raining hard. Sam was waiting at the bus stop when his bus drove past. It didn't stop, because it was too crowded. While he was standing in the rain, a kind old woman gave him her umbrella. In the end, he arrived at school late and wet, but he was smiling.",
      },
    ],
  },

  study: {
    grammar: [
      ["was / were + -ing (the background)", "It was raining, and the platform was very crowded", "sets the scene at the start of a story"],
      ["past continuous + when + past simple", "I was brushing my teeth when the train suddenly stopped", "a longer action stopped by a short one"],
      ["while + past continuous", "While I was waiting, I met an old man from Shropshire", "while + the longer action"],
      ["past simple for the main events", "I set off from Euston Station on a cold Friday evening", "short, finished actions, one after another"],
    ],
    vocab: [
      ["set off", "start a journey"],
      ["platform", "where you get on a train"],
      ["delayed", "later than planned"],
      ["crowded", "full of people"],
      ["luggage", "the bags you take on a journey"],
      ["traffic jam", "a long line of traffic that cannot move"],
    ],
    phrases: ["a ticket for the sleeper train", "set off from", "delayed by two hours", "helped him with his luggage", "got a flat tyre", "a terrible traffic jam", "seven hours late", "a long, tiring journey"],
    sentences: ["The train was delayed by two hours.", "I was brushing my teeth when the train suddenly stopped.", "It was a long, tiring journey, but I will never forget it."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "We [[were]] waiting at the bus stop when it started to rain.",
        "While I [[was]] cooking dinner, the phone rang.",
        "The flight was [[delayed]] by three hours because of the storm.",
        "I [[saw|met]] an old friend while I was waiting for the train.",
        "We set [[off]] at five in the morning to miss the traffic.",
        "I'm sorry I'm late. There was a terrible traffic [[jam]] on the bridge.",
      ],
    },
  ],

  vnTip: "Kể lại một chuyến đi của bạn bằng 5 câu: 1 câu bối cảnh với was / were + V-ing, 3 câu sự việc chính với quá khứ đơn, 1 câu kết. Ghi âm lại và nghe xem bạn đã nhấn đúng các từ quan trọng chưa.",
};
