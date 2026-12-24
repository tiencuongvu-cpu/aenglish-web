/** Sample unit (Stage 1): B1 Unit 3, "Same street, new life". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_03: CourseUnit = {
  level: "B1",
  no: 3,
  code: "B1-03",
  title: "Same street, new life",
  theme: "Cities and change",
  topic: "places",
  ielts: "Describing change: Speaking Part 2 and an introduction to Writing Task 1 tables",
  goals: [
    "read an article about a changing neighbourhood and find specific information",
    "use the present perfect and the past simple correctly, with for and since",
    "understand a radio interview about moving to the city",
    "say contractions (I've, she's) and -ed endings clearly",
    "talk about how your hometown has changed for one to two minutes",
    "write an email about changes and a short report on a table of data",
  ],

  warmup: {
    intro: "Work with a partner. Look at your own street or neighbourhood in your mind.",
    questions: [
      "What was your street like when you were a small child?",
      "Name three things that are different now.",
      "Is your street a better place to live today? Why or why not?",
    ],
  },

  reading: {
    title: "Same street, new life",
    lead: "Mrs Riley has watched her street in London change for half a century. We asked her what has been lost, and what has been gained.",
    paras: [
      "Mrs Riley is seventy-two, and she has lived on the same street in London for more than fifty years. She moved there in 1974, when she got married. \"Back then, the street was quiet,\" she remembers. \"There were only bicycles, a few cyclos and one small market at the corner. Children played football in the road until it got dark.\"",
      "A lot has changed since then. Most of the small houses have become tall, narrow buildings with shops on the ground floor and families on the floors above. The bicycles have almost disappeared, and cars have taken their place. \"In the morning, I can hardly hear the birds,\" Mrs Riley laughs. \"I hear engines and horns instead.\"",
      "Not all the changes are bad, she says. Every home on the street has had running water for many years now, and her grandchildren have grown up with the internet. They have never waited in a queue to make a phone call, as she did when she was young. \"Life is easier,\" she admits. \"When I was ill last winter, my granddaughter ordered my medicine on her phone, and it arrived in thirty minutes.\"",
      "However, there are some things she misses deeply. The old market closed in 2015, and a supermarket opened in the same building a year later. \"The supermarket is clean and it never runs out of anything,\" she says, \"but nobody there knows my name.\" Many of her old neighbours have moved to new apartments on the edge of the city, where the air is cleaner and the flats are bigger. Young people from the countryside have moved in to work in the shops and cafés.",
      "City planners say that old streets like hers face a difficult choice. Old neighbourhoods attract tourists and give a city its character, but the people who live there also want modern homes and less traffic. In recent years, some streets in the city centre have become walking streets at the weekend. \"That has been a good idea,\" says Mrs Riley. \"Last Saturday, I walked to the lake with my grandson, and for once we didn't breathe in any smoke.\"",
      "So has her street become a better place to live? Mrs Riley thinks for a moment. \"It has become a different place,\" she says. \"I have watched it grow, like one of my children. You don't love your children less when they change.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "What was the street like in the 1970s?", options: ["busy and noisy", "quiet, with few vehicles", "full of tourists"], answer: 1 },
          { q: "What does Mrs Riley hear in the morning now?", options: ["birds", "children playing football", "engines and horns"], answer: 2 },
          { q: "How does Mrs Riley feel about her street today?", options: ["She thinks it is worse in every way.", "She accepts that it is different and still loves it.", "She wants to move to a new apartment."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Mrs Riley moved to the street when she got married.", answer: "TRUE" },
          { q: "In the 1970s, there was heavy traffic on the street.", answer: "FALSE" },
          { q: "Mrs Riley's grandchildren use the internet every day.", answer: "NOT GIVEN" },
          { q: "The supermarket opened before the old market closed.", answer: "FALSE" },
          { q: "Mrs Riley thinks the walking streets are a good idea.", answer: "TRUE" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction: "Choose the correct heading for paragraphs B, D and E from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Missing the old ways",
          "Taller buildings, louder streets",
          "Plans to build a new road",
          "A choice between old and new",
          "Too many tourists",
          "Easier daily life",
        ],
        items: [
          { para: "Paragraph B", answer: 1 },
          { para: "Paragraph D", answer: 0 },
          { para: "Paragraph E", answer: 3 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Mrs Riley has lived on her street for more than [[fifty years|50 years]].",
          "Most homes on the street now have shops on the [[ground floor]].",
          "The old market closed in [[2015]].",
          "Many old neighbours now live in new apartments on the [[edge]] of the city.",
          "At the weekend, some streets in the city centre become [[walking streets]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["narrow", "adj", "not wide", "tall, narrow buildings"],
      ["take the place of", "phrase", "be used instead of something", "Motorbikes have taken the place of bicycles."],
      ["hardly", "adv", "almost not", "I can hardly hear the birds."],
      ["running water", "noun", "water that comes from a tap in the home", "Every home has had running water for years."],
      ["queue", "noun", "a line of people waiting for something", "They have never waited in a queue to make a call."],
      ["admit", "verb", "agree that something is true, often when you don't want to", "\"Life is easier,\" she admits."],
      ["miss", "verb", "feel sad because something is not there any more", "She misses the old market."],
      ["run out of", "phrasal verb", "have no more of something", "The supermarket never runs out of anything."],
      ["edge", "noun", "the outside part of an area", "new apartments on the edge of the city"],
      ["attract", "verb", "make people want to come", "Old neighbourhoods attract tourists."],
      ["character", "noun", "the special qualities that make a place different", "Old streets give a city its character."],
      ["traffic", "noun (uncountable)", "the cars, lorries and buses on a road", "People want less traffic."],
    ],
    vn: "\"hardly\" nghĩa là \"hầu như không\", không phải \"chăm chỉ\" (hard). \"traffic\" là danh từ không đếm được: nói \"a lot of traffic\", không nói \"a lot of traffics\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "There is always heavy [[traffic]] on this road at eight in the morning.",
          "We have [[run out of]] rice, so I need to go to the shop.",
          "The street is so [[narrow]] that two cars cannot pass each other.",
          "Our old town [[attracts]] thousands of visitors every summer.",
          "I could [[hardly]] sleep because of the building work next door.",
          "She moved to Brighton last year, and she really [[misses]] her friends in York.",
        ],
      },
    ],
  },

  grammar: {
    title: "Present perfect or past simple?",
    notice: "Find these sentences in the text. Which ones tell us WHEN something happened? Which ones connect the past and NOW? She moved there in 1974. / She has lived on the same street for more than fifty years. / A lot has changed since then. / The old market closed in 2015.",
    rules: [
      ["Past simple: a finished time", "She moved there in 1974.", "We say or know WHEN it happened, and that time is over: in 1974, last winter, two years ago, when I was young."],
      ["Present perfect: past until now", "She has lived on the same street for more than fifty years.", "It started in the past and is still true now. Form: have / has + past participle."],
      ["Present perfect: a result now", "The bicycles have almost disappeared.", "The change happened in the past; we care about the situation now, not the exact time."],
      ["Present perfect: experience", "They have never waited in a queue to make a phone call.", "In their life up to now. Often with ever, never, before."],
      ["for + a length of time", "for more than fifty years", "for ten minutes, for three years, for a long time"],
      ["since + a point in time", "A lot has changed since then.", "since 1974, since last week, since she got married"],
    ],
    signals: {
      head: ["Past simple", "Present perfect"],
      rows: [
        ["yesterday, last week, last year", "ever, never, before"],
        ["in 2015, in the 1990s", "for…, since…"],
        ["two years ago", "just, already, yet"],
        ["when I was a child", "recently, in recent years, so far"],
      ],
    },
    vn: "Tiếng Việt dùng \"đã\" cho cả hai thì, nên người học hay viết \"I have moved there in 1974\". Mẹo: có mốc thời gian đã kết thúc (in 1974, last year, ago) thì dùng quá khứ đơn. Câu nói về một việc vẫn còn đến bây giờ thì dùng hiện tại hoàn thành.",
    trap: [
      { wrong: "I live here since 2018.", right: "I have lived here since 2018.", why: "With since or for, a situation that continues to now needs the present perfect." },
      { wrong: "She has moved here last year.", right: "She moved here last year.", why: "last year is a finished time, so use the past simple." },
      { wrong: "How long are you living in London?", right: "How long have you lived in London?", why: "\"How long…?\" about a situation up to now takes the present perfect." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "My family ___ to Brighton in 2019.", options: ["moved", "has moved"], answer: 0 },
          { q: "I ___ in this flat for six years, and I still love it.", options: ["lived", "have lived"], answer: 1 },
          { q: "___ you ever ___ in a cyclo?", options: ["Did … ride", "Have … ridden"], answer: 1 },
          { q: "The new bridge ___ last month.", options: ["has opened", "opened"], answer: 1 },
          { q: "Look! They ___ the old cinema. It's a car park now.", options: ["have knocked down", "knocked down"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. for or since?",
        instruction: "Write for or since.",
        items: [
          "She has worked in that café [[since]] March.",
          "They have known each other [[for]] ten years.",
          "It hasn't rained [[since]] last weekend.",
          "We have waited here [[for]] almost an hour.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Write the verb in the correct form",
        instruction: "Use the present perfect or the past simple of the verb in brackets.",
        items: [
          "My grandfather (live) [[has lived|'s lived]] in the same village all his life.",
          "When I (be) [[was]] a child, there were no supermarkets near my house.",
          "Two years ago, the city (build) [[built]] a new metro line.",
          "Since the metro opened, traffic on this road (become) [[has become|'s become]] lighter.",
          "I (never / see) [[have never seen|'ve never seen]] the lake so quiet!",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I know my best friend since primary school.", answer: "I have known my best friend since primary school." },
          { q: "We have visited York two years ago.", answer: "We visited York two years ago." },
          { q: "The city has changed a lot since I have been a child.", answer: "The city has changed a lot since I was a child." },
        ],
      },
    ],
  },

  listening: {
    title: "City Voices: moving to the city",
    context: "You will hear a radio interview. The presenter talks to Tony, a student who moved from a village to London.",
    speakers: {
      Presenter: "radio presenter, woman, warm and clear",
      "Tony": "university student, young man, friendly",
    },
    script: [
      ["Presenter", "Good morning, and welcome to City Voices. Every week we talk to someone who has moved to the city. Today my guest is Tony. Tony, welcome."],
      ["Tony", "Thanks for having me."],
      ["Presenter", "So, where are you from originally?"],
      ["Tony", "I grew up in a small village in Yorkshire, in the north of England. I moved to London three years ago to study engineering."],
      ["Presenter", "And how did you feel when you first arrived?"],
      ["Tony", "To be honest, I was a bit scared. On my first day, I tried to cross a road near the train station, and I waited for about ten minutes! There were buses and taxis everywhere."],
      ["Presenter", "I think everybody has had that experience. Where do you live now?"],
      ["Tony", "I share a small flat with two friends. It's on the fifth floor, and there's no lift, so I've become very fit!"],
      ["Presenter", "What has been the hardest thing about city life?"],
      ["Tony", "The noise, definitely. In my village, I woke up to the sound of chickens. Here, it's the sound of building work. They've built three new apartment blocks on my street since I moved in."],
      ["Presenter", "And the best thing?"],
      ["Tony", "The opportunities. I've met people from all over the country, and I've found a part-time job in a café. Last summer, I also did an internship at an engineering company. I couldn't do that at home."],
      ["Presenter", "Do you miss anything about the village?"],
      ["Tony", "Of course. I miss my mum's cooking, and I miss the space. At home, our house has a big garden. Here, my whole flat is smaller than our kitchen!"],
      ["Presenter", "Have you ever thought about going back?"],
      ["Tony", "I have, yes. After I graduate, I'd like to work here for a few years and save some money. But in the end, I want to go back and help my home town build better roads and bridges."],
      ["Presenter", "That's a wonderful plan. Tony, thank you."],
      ["Tony", "Thank you."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why did Tony move to London?", options: ["to find a job", "to study", "to live with his family"], answer: 1 },
          { q: "How did Tony feel when he first arrived?", options: ["excited", "scared", "bored"], answer: 1 },
          { q: "What does Tony plan to do in the future?", options: ["stay in London for the rest of his life", "work abroad", "return to his home town after a few years"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Moved to London: [[3|three]] years ago",
          "First day: waited about [[10|ten]] minutes to cross a road",
          "Flat: on the fifth floor, with no [[lift]]",
          "Hardest thing about city life: the [[noise]]",
          "Part-time job: in a [[café|cafe]]",
          "Last summer: did an [[internship]] at an engineering company",
        ],
      },
    ],
  },

  pron: {
    title: "Contractions and -ed endings",
    explain: [
      "In speech, have and has are usually short: I've, you've, she's, it's, they've. Here 's means has, not is: She's lived here for years = She has lived here for years.",
      "The -ed ending has three sounds. /d/ after most voiced sounds: moved, lived, changed. /t/ after p, k, s, sh, ch, f: walked, stopped, missed. /ɪd/ after t and d: visited, attracted, needed. Only /ɪd/ adds a syllable.",
    ],
    drill: [
      "I've lived here for ten years.",
      "She's moved to a new flat.",
      "It's changed a lot since then.",
      "They've built three new blocks.",
      "We walked to the lake and visited the market.",
    ],
    vn: "Người Việt hay bỏ âm cuối, nên \"I've lived\" dễ nghe thành \"I lie\". Hãy nói chậm, giữ rõ /v/ và /d/ ở cuối, rồi mới nói nhanh dần.",
    practice: [
      {
        kind: "choice",
        title: "Which sound is the -ed ending?",
        instruction: "Say each word aloud. Choose the sound of the ending.",
        items: [
          { q: "changed", options: ["/t/", "/d/", "/ɪd/"], answer: 1 },
          { q: "stopped", options: ["/t/", "/d/", "/ɪd/"], answer: 0 },
          { q: "attracted", options: ["/t/", "/d/", "/ɪd/"], answer: 2 },
          { q: "opened", options: ["/t/", "/d/", "/ɪd/"], answer: 1 },
          { q: "missed", options: ["/t/", "/d/", "/ɪd/"], answer: 0 },
          { q: "wanted", options: ["/t/", "/d/", "/ɪd/"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Where is your hometown?",
      "How has your hometown changed in the last ten years?",
      "What do you like most about the place where you live now?",
      "Is there anything you would like to change about it?",
    ],
    card: {
      cue: "Describe a place in your town or city that has changed.",
      points: ["where it is", "what it was like before", "how it has changed"],
      explain: "and explain how you feel about the change.",
    },
    notes: ["park near my old school", "before: dirty pond, no lights", "2021: city cleaned it, trees, path", "now: runners, families, cleaner air", "feel: proud, but missed the quiet"],
    model: {
      band: "around Band 6",
      text:
        "I'd like to talk about a small park near my old secondary school in Croydon. I've known this place since I was about eleven, so I've seen it change a lot.\n\nWhen I was at school, it wasn't really a park at all. There was a dirty pond in the middle, and there were no lights, so nobody wanted to go there after dark. My friends and I only walked past it quickly on the way home.\n\nThen, in 2021, the city cleaned the pond and planted a lot of trees. They also built a path around the water and put in some benches and lights. Since then, it has become one of the busiest places in the area. Every evening, people go running there, and families bring their children to play.\n\nTo be honest, I feel quite proud of my neighbourhood, because the air is cleaner and people have somewhere to relax. The only thing I miss is the quiet. It's much noisier now, but I think the change has been good for everyone.",
    },
    part3: [
      "Why do so many young people move from the countryside to big cities?",
      "Is it better for children to grow up in a city or in the countryside?",
      "How can a city keep its old buildings and still become modern?",
    ],
    phrases: [
      "It used to be …, but now …",
      "Since then, it has …",
      "In the last few years, …",
      "I've known this place since …",
      "To be honest, …",
      "The only thing I miss is …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email",
        task: 2,
        prompt:
          "Your friend Mia is coming back to your hometown next month. She hasn't been there for five years. Write an email to Mia. In your email, tell her what has changed, say what has stayed the same, and suggest a place to visit together.",
        target: "100–120 words",
        plan: [
          { role: "Opening", idea: "Say you are happy she is coming", develop: ["Mention how long she has been away"] },
          { role: "Changes", idea: "Two or three changes", develop: ["Use the present perfect: has become, have opened", "Use the past simple for a finished time: closed last year"] },
          { role: "No change", idea: "One thing that is the same", develop: ["is still there / as … as ever"] },
          { role: "Close", idea: "Suggest a place; sign off", develop: ["let's go there together", "See you soon,"] },
        ],
        model:
          "Hi Mia,\n\nI'm so happy you're coming back to Harrogate next month! You haven't been here for five years, so you'll see a lot of changes.\n\nFirst, the town has become much busier. Lots of new hotels have opened near the lake, and there is more traffic, especially at the weekend. Do you remember the little bookshop where we used to meet? Sadly, it closed last year, and now it's a bubble tea shop!\n\nBut not everything has changed. The flower market is still there, and the weather is as cool as ever. I've found a great new café with a view of the hills, so let's go there together.\n\nSee you soon,\nLaura",
      },
      {
        label: "Writing 2 · IELTS Task 1 (short version)",
        task: 1,
        prompt:
          "The table below shows how workers in Riverton, a medium-sized city, travelled to work in 2005 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
        table: {
          caption: "Main way of travelling to work, Riverton (% of workers)",
          head: ["Way of travelling", "2005", "2025"],
          rows: [
            ["Motorbike", "60", "45"],
            ["Bicycle", "20", "8"],
            ["Bus", "10", "12"],
            ["Car", "5", "20"],
            ["Walking", "5", "5"],
            ["Metro", "0", "10"],
          ],
        },
        target: "100–130 words at B1 (the real test asks for at least 150 words)",
        plan: [
          { role: "Intro", idea: "Say what the table shows, in your own words", develop: ["shows → how workers … travelled to work in 2005 and 2025"] },
          { role: "Overview", idea: "The two biggest changes", develop: ["motorbike: still most popular, but fell", "car and the new metro: rose"] },
          { role: "Body 1", idea: "What fell or stayed the same", develop: ["motorbike 60 → 45, bicycle 20 → 8", "walking: stayed at 5%"] },
          { role: "Body 2", idea: "What rose", develop: ["car 5 → 20, bus 10 → 12", "metro: 0 → 10"] },
        ],
        model:
          "The table shows how workers in Riverton travelled to work in 2005 and 2025.\n\nOverall, the motorbike was the most popular way to get to work in both years, but it became less common. Cars and the new metro became much more popular.\n\nIn 2005, 60% of workers went to work by motorbike, but this figure fell to 45% in 2025. Cycling also dropped sharply, from 20% to only 8%. The share of people who walked stayed the same, at 5%.\n\nIn contrast, the percentage of people who drove a car rose from 5% to 20%. The bus became slightly more popular, rising from 10% to 12%. The metro did not exist in 2005, but by 2025 it carried 10% of workers.",
        trap: "The years 2005 and 2025 are finished times, so a Task 1 report about them uses the past simple: \"fell\", \"rose\", \"stayed\". Do not write \"has fallen from 60% in 2005\".",
      },
    ],
  },

  study: {
    grammar: [
      ["present perfect + for", "she has lived on the same street in London for more than fifty years", "a situation that started in the past and continues now"],
      ["present perfect + since", "A lot has changed since then.", "since + the starting point"],
      ["past simple + finished time", "The old market closed in 2015", "the time is over, so no present perfect"],
      ["never + present perfect", "They have never waited in a queue to make a phone call", "experience in someone's life up to now"],
    ],
    vocab: [
      ["narrow", "not wide"],
      ["hardly", "almost not"],
      ["admit", "agree that something is true"],
      ["run out of", "have no more of something"],
      ["character", "the special qualities of a place"],
    ],
    phrases: ["on the ground floor", "running water", "wait in a queue", "on the edge of the city", "attract tourists", "heavy traffic", "grow up with the internet", "breathe in smoke"],
    sentences: ["A lot has changed since then.", "It has become a different place.", "Not all the changes are bad."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "I have lived in this neighbourhood [[since]] 2016.",
        "Old buildings give a city its [[character]].",
        "The shop has run [[out]] of bread, so come back tomorrow.",
        "My parents [[got]] married in 1998.",
        "There is so much [[traffic]] that the bus is always late.",
        "[[Have]] you ever been to Bath?",
      ],
    },
  ],

  vnTip: "Mỗi ngày viết 3 câu thật về cuộc sống của bạn: 1 câu với \"since\", 1 câu với \"for\", 1 câu với mốc thời gian quá khứ (last…, … ago). Đọc to cả 3 câu, nhớ rõ âm cuối.",
};
