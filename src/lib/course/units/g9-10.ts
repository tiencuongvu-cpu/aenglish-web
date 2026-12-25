/** Grade 10 Entrance English, Unit 10, "Planet Earth". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_10: CourseUnit = {
  level: "G9",
  no: 10,
  code: "G9-10",
  title: "Planet Earth",
  theme: "Planet Earth and wildlife",
  topic: "environment",
  ielts: "Cloze passage: word forms and linking words · Passage completion · Word stress",
  goals: [
    "read a report on a threatened habitat and answer questions on the main idea, reference words and words OPPOSITE in meaning",
    "add extra information with non-defining relative clauses (who, which, whose, where, when) and put the commas in the right place",
    "build nouns, adjectives, adverbs and verbs with suffixes, and opposites with un-, im-, ir-, il- and dis-",
    "understand students planning a school Green Week and note the key details",
    "put the main stress in the right place in words ending in -tion, -sion, -ic, -ity and -ian",
    "present a wildlife problem for one minute, and write an email and a paragraph about protecting the planet",
  ],

  warmup: {
    intro: "Work with a partner. Think about the wild animals and the natural places near your home and your school.",
    questions: [
      "What kinds of wild birds, insects or animals can you see near your home?",
      "Is there a lake, a river, a park or a forest near you? Is it cleaner or dirtier than it was a few years ago?",
      "Which problem for our planet worries you most: plastic, climate change or the loss of forests? Why?",
    ],
  },

  reading: {
    title: "Saving the Lake Arden Wetlands",
    lead: "A report by the Westfield Nature Club on a habitat in danger and the people who are trying to save it.",
    paras: [
      "The Lake Arden Wetlands, which lie just north of Westfield, are one of the richest habitats in the region. The shallow water, reeds and wet meadows are home to otters, frogs, dragonflies and more than a hundred kinds of birds. In winter, the lake is also an important stop for ducks and swans, which fly south from colder countries to find food.",
      "However, our survey shows that the wetlands are in serious trouble. Over the last twenty years, the number of frogs has fallen by almost half, and the bittern, a shy brown bird that lives among the reeds, is now endangered. Scientists give three main reasons. First, pesticides from nearby farms wash into the lake after heavy rain. They kill insects, which are the main food of frogs and many birds. When one part of the food chain disappears, the animals above it go hungry too.",
      "Second, climate change is making summers hotter and drier. In 2025, parts of the lake completely dried up for the first time in living memory. Third, the town is growing, and new roads and houses have taken over land that was once wet meadow. Litter and pollution from the roads make the problem worse.",
      "The good news is that the situation is not hopeless. Last year, the council agreed to turn the wetlands into a nature reserve, which means that building on the land is now illegal. Several farmers have also stopped using pesticides, and some have planted wild flowers along their fields for bees.",
      "Our club, which has forty members aged twelve to sixteen, now visits the reserve every month to count birds and frogs and to pick up litter. \"Some people think it is impossible for teenagers to make a difference,\" says Grace Turner, 15, our club leader. \"But every frog we count tells scientists something useful.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "What is the passage mainly about?",
            options: [
              "the different birds that visit Lake Arden in winter",
              "how teenagers can join a nature club",
              "the problems facing a wetland habitat and the steps taken to protect it",
              "why farmers need pesticides to grow food",
            ],
            answer: 2,
            why: "Paragraphs 2–3 describe the dangers to the wetlands and paragraphs 4–5 describe what people are doing. The other options are small details or not in the text.",
          },
          {
            q: "The word \"They\" in paragraph 2 refers to ______.",
            options: ["frogs", "pesticides", "insects", "farms"],
            answer: 1,
            why: "\"Pesticides from nearby farms wash into the lake … They kill insects\": it is the pesticides that kill the insects.",
          },
          {
            q: "The word \"hopeless\" in paragraph 4 is OPPOSITE in meaning to ______.",
            options: ["promising", "useless", "worrying", "impossible"],
            answer: 0,
            why: "\"Hopeless\" means with no chance of getting better. \"Promising\" means showing signs that it will be successful, so it is the opposite.",
          },
          {
            q: "Which of the following is TRUE according to the passage?",
            options: [
              "The number of frogs has doubled in the last twenty years.",
              "All the farmers near the lake have stopped using pesticides.",
              "Grace Turner is a scientist who works at the reserve.",
              "Building on the wetlands is now against the law.",
            ],
            answer: 3,
            why: "Paragraph 4 says building on the land \"is now illegal\". The frogs have fallen by half, only several farmers stopped, and Grace is the club leader, aged 15.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the passage again. Write TRUE if the statement agrees with the passage, or FALSE if it does not.",
        items: [
          { q: "Ducks and swans come to Lake Arden in summer.", answer: "FALSE" },
          { q: "The bittern lives among the reeds.", answer: "TRUE" },
          { q: "Parts of the lake dried up in 2025.", answer: "TRUE" },
          { q: "The nature club has more than fifty members.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the passage. Copy them exactly.",
        items: [
          "Pesticides from nearby farms wash into the lake after [[heavy rain]].",
          "When one part of the [[food chain]] disappears, the animals above it go hungry too.",
          "Some farmers have planted [[wild flowers]] along their fields for bees.",
          "The club visits the reserve every [[month]] to count birds and frogs.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["habitat", "noun", "the natural home of an animal or plant", "Cutting down forests destroys the habitat of many birds."],
      ["wetland", "noun", "an area of land covered with shallow water, such as a marsh", "Herons and frogs live in the wetland behind the village."],
      ["endangered", "adj", "(of an animal or plant) in danger of disappearing for ever", "The snow leopard is an endangered animal."],
      ["pesticide", "noun", "a chemical used to kill insects that damage crops", "Organic farmers grow vegetables without pesticides."],
      ["food chain", "noun", "a series of living things in which each one is eaten by the next", "Plants are at the bottom of the food chain."],
      ["climate change", "noun", "changes in the Earth's weather, especially higher temperatures, caused by human activity", "Climate change is making heatwaves more common."],
      ["nature reserve", "noun", "an area of land where wild animals and plants are protected", "You must not pick flowers in a nature reserve."],
      ["survey", "noun", "a study in which you count, measure or ask questions to find out about something", "Our class did a survey of the birds in the park."],
      ["pollution", "noun", "dirt or harmful substances in the air, water or land", "Traffic is the main cause of air pollution in big cities."],
      ["litter", "noun", "rubbish that people leave on the ground in public places", "There was litter everywhere after the concert."],
      ["disappear", "verb", "stop existing, or stop being seen", "If we do nothing, these frogs may disappear completely."],
      ["harmful", "adj", "causing damage or injury", "Too much sun is harmful to your skin."],
      ["illegal", "adj", "not allowed by law", "In many countries it is illegal to sell ivory."],
      ["sustainable", "adj", "able to continue for a long time without damaging the environment", "Cycling is a sustainable way to travel."],
    ],
    vn: "\"Endangered\" (có nguy cơ tuyệt chủng) khác \"dangerous\" (nguy hiểm): \"an endangered animal\" là con vật đang gặp nguy, không phải con vật nguy hiểm. \"Food chain\" = chuỗi thức ăn; \"nature reserve\" = khu bảo tồn thiên nhiên; \"litter\" là rác vứt bừa bãi nơi công cộng.",
    practice: [
      {
        kind: "gaps",
        title: "A. Word forms",
        instruction: "Write the correct form of the word in brackets.",
        items: [
          "Pesticides are very [[harmful]] to bees and butterflies. (harm)",
          "The [[pollution]] in the river has killed many fish. (pollute)",
          "Green Week is about the [[protection]] of wildlife. (protect)",
          "Please bring [[reusable]] cups to the canteen. (use)",
          "Without trees, many birds will [[disappear]] from the area. (appear)",
          "The bittern is an [[endangered]] bird. (danger)",
          "Throwing litter into the lake is [[irresponsible]]. (responsible)",
          "Our club counts the frogs [[regularly]]. (regular)",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocations",
        instruction: "Choose the best word to complete each sentence.",
        items: [
          { q: "Please ______ off the lights when you leave the classroom.", options: ["switch", "close", "break", "put"], answer: 0 },
          { q: "Our eco-club ______ a clean-up at the lake every month.", options: ["makes", "holds", "takes", "plays"], answer: 1 },
          { q: "Pesticides can ______ serious harm to bees.", options: ["make", "take", "cause", "get"], answer: 2 },
          { q: "We should all ______ an effort to use less plastic.", options: ["do", "take", "have", "make"], answer: 3 },
          { q: "New roads are ______ the habitat of the otters.", options: ["destroying", "breaking", "losing", "spending"], answer: 0 },
          { q: "Every small action helps in the fight ______ climate change.", options: ["for", "against", "with", "of"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Non-defining relative clauses; word formation",
    notice:
      "Find four clauses in the report that give extra information between commas, for example \"The Lake Arden Wetlands, which lie just north of Westfield, are …\". Which word begins each clause? Is the sentence still complete without it? Then find pollution, completely, hopeless, illegal and impossible: which are nouns, adjectives and adverbs?",
    rules: [
      [
        "noun + , who / which + verb … , + rest of the sentence",
        "Our club, which has forty members aged twelve to sixteen, now visits the reserve every month",
        "A non-defining clause adds extra information about a noun that is already clear (a name, my mother, our club). Put commas around it, or a comma before it and a full stop at the end. who = people; which = animals and things.",
      ],
      [
        "whose / where / when in non-defining clauses",
        "We went to Kyoto in April, when the cherry trees were in flower.",
        "whose = possession (Leo's father, whose fields are next to the lake, …); where = a place; when = a time.",
      ],
      [
        "never that; never leave out the pronoun",
        "The lake, which we visit every month, is now a nature reserve.",
        "After a comma you cannot use that, and you cannot leave out who or which, even when it is the object. A defining clause (no commas) tells us which one; a non-defining clause only adds information.",
      ],
      [
        "word formation: suffixes",
        "Litter and pollution from the roads make the problem worse",
        "Nouns: -tion, -sion, -ment, -ness, -ity (pollute → pollution, improve → improvement). Adjectives: -ful, -less, -al, -ous, -ive, -able (hope → hopeless, nature → natural). Adverbs: -ly (complete → completely). Verbs: -ise, -en, en- (modern → modernise, wide → widen, danger → endanger).",
      ],
      [
        "negative prefixes: un-, in-, im-, ir-, il-, dis-",
        "building on the land is now illegal",
        "They give the opposite meaning: possible → impossible, legal → illegal, responsible → irresponsible, usual → unusual, appear → disappear. im- comes before m and p, ir- before r and il- before l.",
      ],
    ],
    signals: {
      head: ["", "Defining clause", "Non-defining clause"],
      rows: [
        ["What it does", "tells us which person or thing", "adds extra information"],
        ["Commas", "no", "yes"],
        ["that", "possible", "never"],
        ["Leave out an object pronoun", "possible (the frogs we counted)", "never"],
        ["Example", "The students who joined the club count birds.", "Grace, who leads the club, counts birds."],
      ],
    },
    vn: "Mệnh đề quan hệ không xác định (có dấu phẩy) chỉ bổ sung thông tin; bỏ đi câu vẫn đủ nghĩa. Thường dùng sau danh từ riêng (Lake Arden, Grace) hoặc danh từ đã rõ (my mother, our club). Không dùng \"that\" sau dấu phẩy và không được lược bỏ who/which. Với câu hỏi word form, nhìn vị trí chỗ trống: sau a/an/the cần danh từ; sau be/become cần tính từ; bổ nghĩa cho động từ cần trạng từ đuôi -ly.",
    trap: [
      { wrong: "The red panda, that lives in the Himalayas, eats bamboo.", right: "The red panda, which lives in the Himalayas, eats bamboo.", why: "Never use 'that' after a comma. Use 'which' for animals and things." },
      { wrong: "My mother who works at the nature reserve loves birds.", right: "My mother, who works at the nature reserve, loves birds.", why: "You have only one mother, so the clause is extra information and needs commas." },
      { wrong: "It is unpossible to save every animal.", right: "It is impossible to save every animal.", why: "Before p and m, the negative prefix is im-, not un-." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct word",
        instruction: "Choose the best answer.",
        items: [
          { q: "Lake Arden, ______ is only five kilometres from our school, is full of birds.", options: ["who", "that", "which", "where"], answer: 2 },
          { q: "Mr Collins, ______ teaches biology, leads the nature club.", options: ["who", "which", "whose", "whom"], answer: 0 },
          { q: "The bittern, ______ feathers are brown and gold, hides among the reeds.", options: ["which", "whose", "who", "that"], answer: 1 },
          { q: "Last summer we visited the Andes, ______ we saw condors flying over the mountains.", options: ["which", "that", "when", "where"], answer: 3 },
          { q: "Grace, ______ we met at the reserve, has counted frogs for two years.", options: ["that", "whom", "whose", "which"], answer: 1 },
          { q: "The frogs began to disappear in 2025, ______ the lake dried up.", options: ["when", "which", "where", "who"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Make new words",
        instruction: "Write the correct form of the word in brackets.",
        items: [
          "The council has [[widened]] the river path for cyclists. (wide)",
          "Smoke from factories makes the air [[unhealthy]]. (health)",
          "There has been a big [[improvement]] in the quality of the water. (improve)",
          "The children listened [[carefully]] to the ranger. (care)",
          "Otters are shy, [[peaceful]] animals. (peace)",
          "Many people [[disagree]] with the plan to build a hotel by the lake. (agree)",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentences so they mean the same. Use the word in brackets, and use commas where you need them.",
        items: [
          { q: "Ms Harper is our biology teacher. She started the nature club. (who)", answer: "Ms Harper, who is our biology teacher, started the nature club." },
          { q: "The red panda eats mainly bamboo. It lives in the Himalayas. (which)", answer: "The red panda, which lives in the Himalayas, eats mainly bamboo." },
          { q: "Leo's father is a farmer. His fields are next to the lake. (whose)", answer: "Leo's father, whose fields are next to the lake, is a farmer." },
          { q: "We went to Kyoto in April. The cherry trees were in flower then. (when)", answer: "We went to Kyoto in April, when the cherry trees were in flower." },
          { q: "The lake clean-up was a great success. (successful)", answer: "The lake clean-up was very successful." },
        ],
      },
    ],
  },

  listening: {
    title: "Planning Green Week",
    context: "You will hear Mr Collins, a science teacher, talking to two students, Jack and Mia, from the eco-club at Riverside High School. They are planning the school's Green Week.",
    speakers: {
      "Mr Collins": "male, British, science teacher and eco-club leader, calm and clear",
      Jack: "male, British, Year 10 student, organised",
      Mia: "female, Australian, Year 9 student, lively",
    },
    script: [
      ["Mr Collins", "Right, everyone, Green Week starts in two weeks, so let's finish the programme today. Jack, what have you planned for Monday?"],
      ["Jack", "Monday is No Plastic Day. Everyone brings lunch in a reusable box, and the canteen, which usually sells drinks in plastic bottles, has agreed to sell only cans and cartons all week."],
      ["Mr Collins", "Excellent. And Tuesday?"],
      ["Mia", "On Tuesday, Dr Chloe Bennett, who works as a ranger at Lake Arden Nature Reserve, is giving a talk about endangered animals. She's going to explain how pesticides damage the food chain in the wetlands."],
      ["Mr Collins", "Good. Where will the talk be?"],
      ["Mia", "In the main hall, at two o'clock. All the Year 9 classes are going."],
      ["Jack", "Then on Wednesday, we're planting trees along the river path. The town council is giving us fifty young trees, and they're lending us the tools as well."],
      ["Mr Collins", "What about litter? Last year the river path was a mess."],
      ["Jack", "We've thought about that. On Thursday, every class will collect litter around the school for thirty minutes. The class that collects the most wins a prize."],
      ["Mia", "And on Friday, we're collecting old batteries and phones. People often throw them away with normal rubbish, but they're really harmful to the soil. A company in Westfield, which specialises in electronic waste, will recycle them safely."],
      ["Mr Collins", "That's a great programme. Have you made the posters yet?"],
      ["Mia", "Not yet. We're making them on recycled paper this weekend. Oh, and I think we should ask everyone to walk or cycle to school all week. It's a small, sustainable change, and it helps in the fight against climate change."],
      ["Mr Collins", "I agree. Put it on the posters. Well done, both of you. Our planet needs more people like you."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "What will happen on Monday?", options: ["Students will bring lunch in reusable boxes.", "Students will plant trees by the river.", "A ranger will visit the school."], answer: 0 },
          { q: "Why is the Friday collection important?", options: ["Old phones can be sold to raise money.", "Batteries and phones are harmful in normal rubbish.", "The canteen needs the old batteries."], answer: 1 },
          { q: "What does Mia want to add to the posters?", options: ["a picture of an otter", "the time of the talk", "walking or cycling to school all week"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE, TWO OR THREE WORDS OR A NUMBER from the conversation.",
        items: [
          "Monday: the canteen will sell only [[cans and cartons]]",
          "Tuesday: a talk by a ranger from Lake Arden [[Nature Reserve]]",
          "The talk: in the main hall at [[two o'clock|2 o'clock]]",
          "Wednesday: the town council gives [[fifty|50]] young trees",
          "Thursday: each class collects litter for [[thirty|30]] minutes",
        ],
      },
    ],
  },

  pron: {
    title: "Word stress with -tion, -sion, -ic, -ity and -ian",
    explain: [
      "In words with these endings, the main stress usually falls on the syllable just before the ending: polLUtion, deCIsion, scienTIFic, acTIVity, muSIcian.",
      "So the stress often moves when you add the ending: HIStory → hisTORic, SCIence → scienTIFic, eLECtric → elecTRICity and elecTRIcian.",
      "Watch out for TElevision, which is an exception: its main stress is on the first syllable in British English.",
    ],
    drill: [
      "pollute → polLUtion; protect → proTECtion; educate → eduCAtion",
      "decide → deCIsion; conclude → conCLUsion; extend → exTENsion",
      "history → hisTORic; science → scienTIFic; energy → enerGETic",
      "active → acTIVity; electric → elecTRICity; able → aBIlity",
      "music → muSIcian; library → liBRARian; electric → elecTRIcian",
      "The pollution in the lake needs a quick solution.",
      "Scientific information helps us to protect biodiversity.",
      "The electrician and the musician made the same decision.",
    ],
    vn: "Với đuôi -tion, -sion, -ic, -ity, -ian, trọng âm rơi vào âm tiết ngay trước đuôi. Khi thêm đuôi, trọng âm thường dịch chuyển: ˈhistory → hisˈtoric, ˈscience → scienˈtific. Ngoại lệ hay gặp trong đề: ˈtelevision (trọng âm ở âm tiết thứ nhất).",
    practice: [
      {
        kind: "choice",
        title: "A. Exam style: word stress",
        instruction: "Choose the word that has its main stress on a different syllable from the other three.",
        items: [
          { q: "", options: ["protection", "pesticide", "dangerous", "wilderness"], answer: 0, why: "'Protection' is stressed on the second syllable (before -tion); the others on the first." },
          { q: "", options: ["electric", "scientific", "historic", "volcanic"], answer: 1, why: "'Scientific' is stressed on the third syllable; the others on the second." },
          { q: "", options: ["ability", "community", "electricity", "activity"], answer: 2, why: "'Electricity' is stressed on the third syllable; the others on the second." },
          { q: "", options: ["musician", "magician", "physician", "electrician"], answer: 3, why: "'Electrician' is stressed on the third syllable; the others on the second." },
          { q: "", options: ["decision", "television", "conclusion", "division"], answer: 1, why: "'Television' is stressed on the first syllable; the others on the second." },
        ],
      },
      {
        kind: "gaps",
        title: "B. Add the ending and move the stress",
        instruction: "Write the word with the ending in brackets. Then say it aloud with the stress on the syllable before the ending.",
        items: [
          "pollute (-tion) → [[pollution]]",
          "decide (-sion) → [[decision]]",
          "electric (-ity) → [[electricity]]",
          "music (-ian) → [[musician]]",
          "history (-ic) → [[historic]]",
          "active (-ity) → [[activity]]",
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Is there a park, a lake or a forest near your home? What lives there?",
      "What do you and your family do to use less plastic?",
      "Have you ever taken part in a clean-up or planted a tree?",
      "Which wild animal would you most like to see in nature?",
    ],
    card: {
      cue: "Talk for one minute about a wild animal or a habitat that is in danger.",
      points: ["what it is and where it is", "what problem it faces", "what people can do to help"],
      explain: "and explain why you think it is important to protect it.",
    },
    notes: [
      "red panda: red fur, long striped tail; mountain forests, Himalayas; eats bamboo",
      "endangered: forests cut down → habitat destroyed",
      "new roads through the forests: dangerous",
      "help: more nature reserves; support groups that plant trees",
      "why: unique animal; forests useful for everyone",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about the red panda, which is a small animal with red fur and a long, striped tail. It lives in the mountain forests of the Himalayas, where it eats mainly bamboo.\n\nSadly, the red panda is now endangered. Its biggest problem is the destruction of its habitat: people cut down the forests for wood and farmland, so the pandas have fewer places to live. New roads, which cut through the forests, are also dangerous for them.\n\nI think people can help in several ways. Governments can create more nature reserves, and we can support groups that plant trees.\n\nIn my opinion, protecting the red panda is important because it is a unique animal, and the forests where it lives are useful for everyone, including us.",
    },
    part3: [
      "Should schools teach more about the environment? Why?",
      "Who is more responsible for protecting nature: governments or ordinary people?",
      "How do you think climate change will affect wildlife in the future?",
    ],
    phrases: [
      "I'd like to talk about …, which is …",
      "It lives in …, where …",
      "Its biggest problem is the destruction of …",
      "As a result, …",
      "People can help by + -ing …",
      "In my opinion, protecting … is important because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: inviting classmates to a Green Week event",
        task: 2,
        prompt:
          "Your school's eco-club is organising a clean-up of the river path during Green Week. Write an email to the students in your year. Invite them to join, say when and where it is, say what they should bring, and explain why it matters.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Greet the group and say why you are writing", develop: ["Hi everyone,", "I'm writing to invite you to …"] },
          { role: "Details", idea: "When, where and what you will do", develop: ["on + day and date; from … to … (time)", "the river path, which is …", "We will collect litter and sort it into …"] },
          { role: "What to bring", idea: "Two or three things", develop: ["Please bring … and a reusable …", "We will provide …"] },
          { role: "Why it matters and close", idea: "One reason; ask them to reply", develop: ["Plastic rubbish is harmful to …", "Please reply by …"] },
        ],
        model:
          "Hi everyone,\n\nI'm writing to invite you to the eco-club's river clean-up during Green Week. It will take place on Thursday 15 May, from 3.30 to 5 p.m. We will meet at the school gate and walk together to the river path, which is only ten minutes away.\n\nWe will collect litter along the path and sort it into plastic, paper and glass, so that most of it can be recycled. Please bring an old pair of gloves, a hat and a reusable water bottle. We will provide the bags.\n\nWhy does it matter? Plastic rubbish is harmful to the ducks and fish that live in the river, and a cleaner path is more pleasant for everyone.\n\nPlease reply by Monday if you can come.\n\nBest wishes,\nJack",
        trap: "Use 'on' for days and dates (on Thursday 15 May) and 'from … to' for clock times. Write 'join the clean-up' or 'take part in the clean-up', not 'join with the clean-up'.",
      },
      {
        label: "Writing B · Paragraph: protecting the planet",
        task: 2,
        prompt:
          "Write a paragraph to answer this question: What can young people do to protect the planet? Give two or three ideas with examples, and finish with your opinion.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Give your main opinion", develop: ["Many people think that …, but I believe …"] },
          { role: "Idea 1", idea: "Daily habits, with an example", develop: ["First, we can …", "For example, my friend …, who …, now …"] },
          { role: "Idea 2", idea: "Wildlife near home", develop: ["Second, we can …", "Our nature club, which …, …"] },
          { role: "Idea 3 and conclusion", idea: "Sharing ideas; a final sentence", develop: ["Finally, we can …", "Small actions may seem … on their own, but …"] },
        ],
        model:
          "Many people think that protecting the planet is a job for governments, but I believe young people can make a real difference. First, we can change our daily habits. For example, my friend Sam, who used to come to school by car, now cycles every day, which is cheaper, healthier and better for the air. We can also carry reusable bottles and say no to unnecessary plastic. Second, we can protect wildlife near our homes. Our nature club, which meets every Saturday, picks up litter at Lake Arden and plants wild flowers for bees. Finally, we can share what we learn with our families. Small actions may seem useless on their own, but when millions of people take them, the results are impressive.",
        trap: "When the noun is already clear (my friend Sam, our nature club), put the extra information between commas and use who or which, never that. Check your word forms too: 'unnecessary plastic' (adjective + noun), not 'unnecessarily plastic'.",
      },
    ],
  },

  study: {
    grammar: [
      ["non-defining which, with commas", "The Lake Arden Wetlands, which lie just north of Westfield, are one of the richest habitats in the region", "extra information about a named place; never that"],
      ["non-defining who", "Dr Chloe Bennett, who works as a ranger at Lake Arden Nature Reserve, is giving a talk about endangered animals", "extra information about a named person; commas before and after"],
      ["which for a whole idea", "the council agreed to turn the wetlands into a nature reserve, which means that building on the land is now illegal", "'which' after a comma can refer to the whole first part of the sentence"],
      ["word formation: -less and il-", "The good news is that the situation is not hopeless", "hope (noun) + -less = adjective after be; legal → illegal, possible → impossible"],
    ],
    vocab: [
      ["habitat", "the natural home of an animal or plant"],
      ["endangered", "in danger of disappearing for ever"],
      ["pesticide", "a chemical that kills insects on farms"],
      ["food chain", "living things, each eaten by the next"],
      ["nature reserve", "a protected area for wildlife"],
      ["sustainable", "does not damage the environment over time"],
    ],
    phrases: [
      "one of the richest habitats in the region",
      "in serious trouble",
      "wash into the lake",
      "for the first time in living memory",
      "turn the wetlands into a nature reserve",
      "make a difference",
      "a small, sustainable change",
      "the fight against climate change",
    ],
    sentences: [
      "When one part of the food chain disappears, the animals above it go hungry too.",
      "But every frog we count tells scientists something useful.",
      "Our planet needs more people like you.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["habitat", "pollution", "pesticide", "energy"],
          answer: 1,
          why: "'Pollution' is stressed on the second syllable, just before -tion. 'Habitat', 'pesticide' and 'energy' are stressed on the first.",
        },
        {
          q: "",
          options: ["energetic", "scientific", "majestic", "economic"],
          answer: 2,
          why: "'Majestic' is stressed on the second syllable (ma-JES-tic). The others are stressed on the third, the syllable before -ic.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "The red panda, ______ lives in the mountain forests of the Himalayas, eats mainly bamboo.",
          options: ["which", "that", "it", "whose"],
          answer: 0,
          why: "The clause between commas gives extra information about an animal, so we use 'which'. 'That' is never used after a comma, and 'it' would make two sentences without a link.",
        },
        {
          q: "Ms Harper, ______ class won the litter-picking prize, thanked every student.",
          options: ["who", "whom", "that", "whose"],
          answer: 3,
          why: "'Whose' shows possession: it is Ms Harper's class. 'Who' and 'whom' cannot go before a noun like this.",
        },
        {
          q: "The ______ of forests is one of the main reasons why so many animals are endangered.",
          options: ["destroy", "destructive", "destruction", "destroyed"],
          answer: 2,
          why: "After 'the' and before 'of' we need a noun: destruction. 'Destroy' is a verb and 'destructive' is an adjective.",
        },
        {
          q: "Mia: \"Our class has raised £200 for the nature reserve!\" – Leo: \"______\"",
          options: ["That's fantastic news. Well done!", "Never mind. Better luck next time.", "No, thanks. I'm fine.", "It doesn't matter at all."],
          answer: 0,
          why: "Mia shares good news, so Leo should congratulate her. 'Never mind' is for bad news, and the other replies do not answer good news.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "The hedgehogs of Millbrook",
        paras: [
          "Hedgehogs, which are small brown animals covered in sharp spines, were once a common sight in the gardens of Millbrook. Today, however, they are becoming rare. Scientists say the main reason is the (7) ______ of their habitat, as hedges and wild corners are replaced by fences, car parks and neat lawns.",
          "Hedgehogs eat beetles, worms and slugs, (8) ______ they are an important part of the food chain. When gardeners use pesticides, the insects disappear and the hedgehogs go hungry. Many people do not realise that slug pellets are also (9) ______ for the hedgehogs themselves.",
          "The good news is that small changes can help. Many families have cut small holes in their fences (10) ______ hedgehogs can travel from garden to garden. Others leave a corner of their garden (11) ______, with piles of leaves and wood where the animals can sleep. (12) ______ these efforts, the number of hedgehogs seen in the town rose by twenty per cent last year.",
        ],
      },
      items: [
        {
          q: "",
          options: ["lose", "loss", "lost", "losing"],
          answer: 1,
          why: "After 'the' and before 'of' we need a noun: 'the loss of their habitat'. 'Lose' is a verb and 'lost' is a past form.",
        },
        {
          q: "",
          options: ["but", "although", "unless", "so"],
          answer: 3,
          why: "Eating beetles, worms and slugs is the reason they are part of the food chain, so the second clause is a result: 'so'.",
        },
        {
          q: "",
          options: ["dangerous", "danger", "dangerously", "endanger"],
          answer: 0,
          why: "After 'are (also)' we need an adjective: dangerous. 'Danger' is a noun, 'endanger' is a verb and 'dangerously' is an adverb.",
        },
        {
          q: "",
          options: ["because of", "although", "so that", "in spite of"],
          answer: 2,
          why: "The holes have a purpose: to let hedgehogs travel. 'So that' + clause shows purpose. 'Because of' and 'in spite of' must be followed by a noun.",
        },
        {
          q: "",
          options: ["nature", "natural", "naturally", "naturalist"],
          answer: 1,
          why: "'Leave something + adjective' describes the state it is left in: leave a corner natural. 'Naturally' is an adverb and 'naturalist' is a person.",
        },
        {
          q: "",
          options: ["Because", "Although", "Instead of", "Thanks to"],
          answer: 3,
          why: "The efforts caused the good result, and the gap is followed by a noun phrase: 'Thanks to these efforts'. 'Because' needs 'of' before a noun, and 'although' needs a clause.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "The Blackwater Marshes",
        paras: [
          "The Blackwater Marshes, which cover about thirty square kilometres along the coast, are home to more than two hundred kinds of birds. Every autumn, thousands of geese arrive from the far north (13) ______. For them, the marshes are a safe place to rest and feed after a long journey.",
          "However, the marshes are in danger. As sea levels rise because of climate change, salt water floods the fields (14) ______. At the same time, pesticides from nearby farms wash into the water and kill the tiny insects that many birds feed on.",
          "In 2020, the marshes became a nature reserve, (15) ______. Rangers now control the number of visitors, and farmers are paid to use fewer chemicals.",
          "The work is far from finished. Nevertheless, (16) ______, and last spring the number of nesting birds rose for the first time in twenty years.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "to spend the winter in their mild, wet fields",
            "which they spend the winter",
            "because they are hunted there",
            "although the weather is too cold for them",
          ],
          answer: 0,
          why: "The geese come for a purpose, and the next sentence calls the marshes a safe place, so 'to spend the winter' fits. 'Hunted there' contradicts 'safe', and 'which they spend the winter' is not grammatical.",
        },
        {
          q: "",
          options: [
            "which makes the water cleaner and safer",
            "so the birds are safer than ever",
            "who have lived near the coast for years",
            "where many birds build their nests",
          ],
          answer: 3,
          why: "The paragraph begins 'the marshes are in danger', so the flooding must harm the birds: it reaches the fields where they nest. 'Who' is for people, and the other two options say the change is good.",
        },
        {
          q: "",
          options: [
            "that nobody is allowed to visit",
            "which means that they are now protected by law",
            "although they were not protected by law",
            "who control the number of visitors",
          ],
          answer: 1,
          why: "After a comma we need 'which', and becoming a nature reserve means being protected. 'That' cannot follow a comma, and the next sentence says visitors can still come.",
        },
        {
          q: "",
          options: [
            "farmers have started to use more pesticides",
            "the reserve will close next year",
            "the water is slowly becoming cleaner",
            "which the rangers count every morning",
          ],
          answer: 2,
          why: "'Nevertheless' introduces something positive after 'far from finished', and it must match the good news about the birds: the water is getting cleaner.",
        },
      ],
    },
  ],

  vnTip:
    "Với bài cloze, trước hết xác định chỗ trống cần loại từ gì (danh từ, tính từ, trạng từ, động từ) hay từ nối, rồi loại các phương án sai loại từ. Với từ nối, nhớ: because of, despite, thanks to + danh từ; because, although, so that + mệnh đề. Với bài điền mệnh đề (passage completion), đọc cả câu trước và sau chỗ trống, chú ý dấu phẩy (sau dấu phẩy không dùng \"that\") và các từ như However, Nevertheless để biết ý tiếp theo là thuận hay ngược.",
};
