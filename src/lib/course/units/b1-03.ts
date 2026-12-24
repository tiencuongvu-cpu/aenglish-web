/** Sample unit (Stage 1): B1 Unit 3, "Same street, new life". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_03: CourseUnit = {
  level: "B1",
  no: 3,
  code: "B1-03",
  title: "Same street, new life",
  theme: "Cities and change",
  topic: "places",
  ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 article",
  goals: [
    "read an article about a changing neighbourhood and find specific information",
    "use the present perfect and the past simple correctly, with for and since",
    "understand a radio interview about moving to the city",
    "say contractions (I've, she's) and -ed endings clearly",
    "describe a photograph and discuss ideas with a partner (B1 Preliminary Speaking Parts 2–3)",
    "write a B1 Preliminary email about changes in your town and an article",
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
      "Mrs Riley is seventy-two, and she has lived on the same street in London for more than fifty years. She moved there in 1974, when she got married. \"Back then, the street was quiet,\" she remembers. \"There were only bicycles, a few vans and one small market at the corner. Children played football in the road until it got dark.\"",
      "A lot has changed since then. Most of the small houses have become tall, narrow buildings with shops on the ground floor and families on the floors above. The bicycles have almost disappeared, and cars have taken their place. \"In the morning, I can hardly hear the birds,\" Mrs Riley laughs. \"I hear engines and horns instead.\"",
      "Not all the changes are bad, she says. Every home on the street has had central heating for many years now, and her grandchildren have grown up with the internet. They have never waited in a queue to make a phone call, as she did when she was young. \"Life is easier,\" she admits. \"When I was ill last winter, my granddaughter ordered my medicine on her phone, and it arrived in thirty minutes.\"",
      "However, there are some things she misses deeply. The old market closed in 2015, and a supermarket opened in the same building a year later. \"The supermarket is clean and it never runs out of anything,\" she says, \"but nobody there knows my name.\" Many of her old neighbours have moved to new apartments on the edge of the city, where the air is cleaner and the flats are bigger. Young people from the countryside have moved in to work in the shops and cafés.",
      "City planners say that old streets like hers face a difficult choice. Old neighbourhoods attract tourists and give a city its character, but the people who live there also want modern homes and less traffic. In recent years, some streets in the city centre have become walking streets at the weekend. \"That has been a good idea,\" says Mrs Riley. \"Last Saturday, I walked to the park with my grandson, and for once we didn't breathe in any traffic fumes.\"",
      "So has her street become a better place to live? Mrs Riley thinks for a moment. \"It has become a different place,\" she says. \"I have watched it grow, like one of my children. You don't love your children less when they change.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What was the street like in the 1970s?", options: ["busy and noisy", "quiet, with few vehicles", "full of tourists", "dangerous for children"], answer: 1 },
          { q: "What does Mrs Riley hear in the morning now?", options: ["birds", "children playing football", "engines and horns", "music from the shops"], answer: 2 },
          { q: "Which change does Mrs Riley think has made life easier?", options: ["the new supermarket", "modern technology such as the internet", "the tall new buildings", "the cars on the street"], answer: 1 },
          { q: "Why have many of Mrs Riley's old neighbours left the street?", options: ["They wanted bigger flats and cleaner air.", "The old market closed.", "They found jobs in the countryside.", "The tourists made too much noise."], answer: 0 },
          { q: "How does Mrs Riley feel about her street today?", options: ["She thinks it is worse in every way.", "She accepts that it is different and still loves it.", "She wants to move to a new apartment.", "She thinks the planners have ruined it."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "Reading skills: True / False / Not Given",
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
        title: "Reading skills: Matching headings",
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
        title: "Reading skills: Sentence completion",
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
      ["central heating", "noun", "a system that heats every room of a building", "Every home has had central heating for years."],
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
          { q: "___ you ever ___ on a double-decker bus?", options: ["Did … ride", "Have … ridden"], answer: 1 },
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
          "I (never / see) [[have never seen|'ve never seen]] the park so quiet!",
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
        title: "B1 Preliminary Listening Part 4: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why did Tony move to London?", options: ["to find a job", "to study", "to live with his family"], answer: 1 },
          { q: "How did Tony feel when he first arrived?", options: ["excited", "scared", "bored"], answer: 1 },
          { q: "What does Tony say about his flat?", options: ["It is bigger than his family's kitchen.", "Climbing the stairs has made him fit.", "He lives there alone."], answer: 1 },
          { q: "What does Tony like most about living in London?", options: ["the opportunities", "the food", "the quiet streets"], answer: 0 },
          { q: "What does Tony miss about his village?", options: ["his old school friends", "the space and his mum's cooking", "the sound of the building work"], answer: 1 },
          { q: "What does Tony plan to do in the future?", options: ["stay in London for the rest of his life", "work abroad", "return to his home town after a few years"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B1 Preliminary Listening Part 3: Gap fill",
        instruction: "For each question, write the correct answer in the gap. Write one or two words or a number or a date or a time.",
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
      "We walked to the park and visited the market.",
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
    exam: "B1 Preliminary",
    part1: [
      "What's your name? Where do you live?",
      "Where is your hometown?",
      "How has your hometown changed in the last ten years?",
      "What do you like most about the place where you live now?",
      "Is there anything you would like to change about it?",
    ],
    pictures: [
      "A busy city street in the evening. There are tall buildings with bright shop signs, lots of cars and buses, and people walking quickly on the pavement with shopping bags.",
      "A quiet village street on a sunny morning. There are small stone houses with flowers in front of them, an old man is walking his dog, and a woman is cycling past a little shop.",
    ],
    longTurn: {
      task: "Now, I'd like each of you to talk on your own about something. I'm going to give each of you a photograph and I'd like you to talk about it.",
      question: "Tell us what you can see in your photograph.",
      partner: "",
    },
    collab: {
      task: "A town wants to make its centre a better place for the people who live there. Here are some ideas.",
      question: "Talk together about how each idea would help the people in the town.",
      prompts: ["more trees and parks", "a car-free street at weekends", "new cycle paths", "a weekly outdoor market", "cheaper buses"],
      decide: "Which idea would help the people most?",
    },
    model: {
      band: "B1 Preliminary: a strong answer (Grade A)",
      text: "In my photograph, I can see a busy street in a city. It's evening, because the sky is dark and all the shop signs are on. There are lots of tall buildings on both sides of the street.\n\nThe road is full of cars and buses, so I think it's rush hour. On the pavement, many people are walking quickly. Some of them are carrying shopping bags, so maybe they've just finished work and they're going home.\n\nIt looks noisy and exciting, but also a bit stressful. Personally, I prefer quieter places.",
    },
    part4: [
      "Why do so many young people move from the countryside to big cities?",
      "Is it better for children to grow up in a city or in the countryside?",
      "How can a city keep its old buildings and still become modern?",
      "What would make your town a better place to live?",
    ],
    phrases: [
      "In my photograph, I can see …",
      "It's evening / morning, because …",
      "There are lots of …",
      "so I think …",
      "It looks …",
      "Personally, I prefer …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B1 Preliminary Part 1 (email)",
        task: 2,
        prompt: "Read this email from your English-speaking friend Mia and the notes you have made.\n\nFrom: Mia\n\nGuess what? I'm coming back to your town next month! (1)\n\nI haven't been there for five years. What has changed? (2)\n\nIs there anything that's still the same? (3)\n\nWhere should we go together? (4)\n\nMia",
        notes: ["Brilliant!", "Tell Mia", "Yes, explain", "Suggest"],
        instruction: "Write your email to Mia using all the notes.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Opening",
            idea: "React to the news (note 1)",
            develop: ["That's brilliant news!"],
          },
          {
            role: "Note 2",
            idea: "Two changes, with the present perfect",
            develop: ["The town has become …", "… has closed / opened"],
          },
          {
            role: "Note 3",
            idea: "Something that is the same",
            develop: ["But … is still there."],
          },
          {
            role: "Note 4 and close",
            idea: "Suggest a place; sign off",
            develop: ["Let's go to …", "See you soon,"],
          },
        ],
        model: "Hi Mia,\n\nThat's brilliant news! I can't wait to see you.\n\nThe town has changed a lot. Lots of new hotels have opened near the station, and there's much more traffic, especially at the weekend. Do you remember the little bookshop where we used to meet? Sadly, it closed last year, and now it's a coffee shop.\n\nBut some things are still the same. The flower market is still there every Saturday, and the old cinema hasn't changed at all.\n\nI've found a great new café with a view of the river, so let's go there together.\n\nSee you soon,\nLaura",
        trap: "Use the present perfect for changes up to now: \"It has closed\", \"Lots of hotels have opened\". Use the past simple with a time: \"It closed last year\".",
      },
      {
        label: "Writing 2 · B1 Preliminary Part 2 (article)",
        task: 2,
        prompt: "You see this announcement on an English-language website for young people.\n\nArticles wanted!\n\nHow has your town changed?\n\nTell us about one change you like and one change you don't like. Would you like to live in your town in the future?\n\nThe best articles will appear on our website.\n\nWrite your article.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Title",
            idea: "A short title",
            develop: ["My town, then and now"],
          },
          {
            role: "A good change",
            idea: "One change you like, and why",
            develop: ["The best change is …, because …"],
          },
          {
            role: "A bad change",
            idea: "One change you don't like",
            develop: ["However, I don't like …"],
          },
          {
            role: "The future",
            idea: "Answer the last question",
            develop: ["In the future, I'd like to …"],
          },
        ],
        model: "My town, then and now\n\nMy town has changed a lot in the last ten years. The best change is the new park by the river. It used to be an old car park, but now it's full of trees, and families have picnics there every weekend.\n\nHowever, I don't like the traffic. More and more people have bought cars, so the roads are always busy and the air isn't as clean as before.\n\nWould I like to live here in the future? Yes, I think so. My family and friends are here, and if the town builds more cycle paths, it will be a great place to live.",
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
    phrases: ["on the ground floor", "central heating", "wait in a queue", "on the edge of the city", "attract tourists", "heavy traffic", "grow up with the internet", "breathe in traffic fumes"],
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
