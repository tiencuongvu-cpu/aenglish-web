/** Grade 10 Entrance English, Unit 10, "Protecting our planet". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_10: CourseUnit = {
  level: "G9",
  no: 10,
  code: "G9-10",
  title: "Protecting our planet",
  theme: "Planet Earth and wildlife",
  topic: "environment",
  ielts: "Cloze passage: word forms and collocations · Notice completion · Pronunciation",
  goals: [
    "read a report on a wildlife problem and answer questions on the main idea, reference words and words in context",
    "build nouns, adjectives, adverbs and verbs with suffixes, and opposites with un-, im-, ir-, il- and dis-",
    "understand students planning a school Green Week and note the key details",
    "say the letters o and u correctly as /ʌ/, /əʊ/, /uː/ and /ʊ/",
    "talk for one minute about an animal or a place in nature that needs protection",
    "write an email about a Green Week event and a paragraph about a wildlife problem",
  ],

  warmup: {
    intro: "Work with a partner. Think about the nature around your home and your school.",
    questions: [
      "What kinds of wild animals or birds can you see near your home?",
      "What do you and your family do with plastic bottles and bags after you use them?",
      "Which environmental problem worries you most, and why?",
    ],
  },

  reading: {
    title: "A second chance for the turtles of Sandy Point",
    lead: "A team of young volunteers is helping an endangered animal on a beach that was once covered in rubbish.",
    paras: [
      "Five years ago, the beach at Sandy Point was an unpleasant place. Plastic bottles, fishing nets and food packaging covered the sand, and the water near the rocks was dark with pollution. Every spring, green sea turtles still came to lay their eggs there, but fewer and fewer baby turtles survived. Scientists warned that the turtles could disappear from the area completely.",
      "The rubbish was not the only problem. Turtles often mistake plastic bags for jellyfish, which are part of their natural food. When they swallow the plastic, they feel full, so they stop eating and slowly become weak. Bright lights from new hotels were also harmful. Baby turtles find the sea by following the light of the moon, but the hotel lights confused them, and many walked the wrong way.",
      "In 2022, a group of students from Westfield High School decided to act. With help from their biology teacher, Ms Harper, they organised a beach clean-up every Saturday morning. At first, only twelve volunteers came. \"People thought it was useless,\" says Olivia Grant, 15, who started the group. \"But we kept going, and slowly more people joined us.\"",
      "The students also asked local hotels to switch off unnecessary lights during the nesting season, and most of them agreed. They put up signs that explain how to behave responsibly near the nests, and they visited primary schools to teach children about plastic. Last year, a café stopped using plastic straws after a class of eight-year-olds wrote it a letter.",
      "The results have been impressive. This year, volunteers counted more than four hundred baby turtles on their way to the sea, nearly three times as many as in 2021. \"Protecting nature isn't impossible,\" says Olivia. \"It just needs patience and a lot of people who care.\"",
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
              "why tourists like the hotels at Sandy Point",
              "how young volunteers helped the turtles of Sandy Point",
              "how sea turtles find food in the ocean",
              "why every café should stop using plastic straws",
            ],
            answer: 1,
            why: "Every paragraph is about the turtles' problems and what the students did to help. The other options are small details or not in the text.",
          },
          {
            q: "The word \"them\" in paragraph B refers to ______.",
            options: ["the new hotels", "the bright lights", "the baby turtles", "the plastic bags"],
            answer: 2,
            why: "\"Baby turtles find the sea … but the hotel lights confused them\": the lights confused the baby turtles.",
          },
          {
            q: "The word \"impressive\" in paragraph E is closest in meaning to ______.",
            options: ["very good and worth admiring", "surprising and worrying", "difficult to believe", "slow and disappointing"],
            answer: 0,
            why: "Nearly three times as many turtles is a very good result, so \"impressive\" means very good, worth admiring.",
          },
          {
            q: "Which of the following is TRUE according to the passage?",
            options: [
              "All the hotels agreed to switch off their lights.",
              "Turtles eat plastic because they like its taste.",
              "Olivia Grant is the students' biology teacher.",
              "Only twelve volunteers came at first.",
            ],
            answer: 3,
            why: "Paragraph C says \"At first, only twelve volunteers came.\" Most hotels (not all) agreed, and Ms Harper is the teacher.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the passage again. Write TRUE if the statement agrees with the passage, or FALSE if it does not.",
        items: [
          { q: "Turtles stopped coming to Sandy Point to lay their eggs.", answer: "FALSE" },
          { q: "Baby turtles use the light of the moon to find the sea.", answer: "TRUE" },
          { q: "Ms Harper started the volunteer group.", answer: "FALSE" },
          { q: "A café stopped using plastic straws after it received a letter from children.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the passage. Copy them exactly.",
        items: [
          "Turtles often mistake plastic bags for [[jellyfish]].",
          "The students organised a beach clean-up every [[Saturday]] morning.",
          "They asked hotels to switch off unnecessary lights during the [[nesting season]].",
          "This year, volunteers counted more than [[four hundred|400]] baby turtles.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["pollution", "noun", "dirt or harmful substances in the air, water or land", "Traffic is the main cause of air pollution in big cities."],
      ["endangered", "adj", "(of an animal or plant) in danger of disappearing for ever", "The snow leopard is an endangered animal."],
      ["habitat", "noun", "the natural home of an animal or plant", "Cutting down forests destroys the habitat of many birds."],
      ["wildlife", "noun", "wild animals, birds and plants", "The national park is full of wildlife."],
      ["disappear", "verb", "stop existing, or stop being seen", "If we do nothing, these frogs may disappear completely."],
      ["harmful", "adj", "causing damage or injury", "Too much sun is harmful to your skin."],
      ["swallow", "verb", "make food or drink go down your throat", "The puppy swallowed a small toy and had to see a vet."],
      ["litter", "noun", "rubbish that people leave on the ground in public places", "There was litter everywhere after the concert."],
      ["clean-up", "noun", "an event where people clean a place together", "Our class joined a clean-up of the local park."],
      ["volunteer", "noun", "a person who works without pay to help others", "The festival needs fifty volunteers to help visitors."],
      ["reusable", "adj", "can be used again and again", "I always take a reusable bag to the supermarket."],
      ["recycle", "verb", "treat used things so that they can be used again", "Our school recycles paper and cans."],
      ["sustainable", "adj", "able to continue for a long time without damaging the environment", "Cycling is a sustainable way to travel."],
      ["protect", "verb", "keep someone or something safe from harm", "Sunglasses protect your eyes from strong light."],
    ],
    vn: "Phân biệt \"litter\" (rác vứt bừa bãi nơi công cộng) với \"rubbish\" (rác nói chung). \"Endangered\" (có nguy cơ tuyệt chủng) khác \"dangerous\" (nguy hiểm): \"an endangered animal\" là con vật đang gặp nguy, không phải con vật nguy hiểm.",
    practice: [
      {
        kind: "gaps",
        title: "A. Word forms",
        instruction: "Write the correct form of the word in brackets.",
        items: [
          "Plastic bags are very [[harmful]] to sea turtles. (harm)",
          "The [[pollution]] in the river has killed many fish. (pollute)",
          "Green Week is about the [[protection]] of wildlife. (protect)",
          "Please bring [[reusable]] cups to the canteen. (use)",
          "Without trees, many birds will [[disappear]] from the area. (appear)",
          "The snow leopard is an [[endangered]] animal. (danger)",
          "Throwing litter into the river is [[irresponsible]]. (responsible)",
          "Our school recycles paper [[regularly]]. (regular)",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocations",
        instruction: "Choose the best word to complete each sentence.",
        items: [
          { q: "Most hotels agreed to ______ off unnecessary lights at night.", options: ["switch", "close", "break", "put"], answer: 0 },
          { q: "Our eco-club ______ a beach clean-up every month.", options: ["makes", "holds", "takes", "plays"], answer: 1 },
          { q: "Turtles often ______ plastic bags for jellyfish.", options: ["miss", "error", "mistake", "wrong"], answer: 2 },
          { q: "We should all ______ an effort to use less plastic.", options: ["do", "take", "have", "make"], answer: 3 },
          { q: "Pollution is ______ the habitat of the otters.", options: ["destroying", "breaking", "losing", "spending"], answer: 0 },
          { q: "Plastic waste can ______ serious harm to sea animals.", options: ["make", "cause", "take", "get"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Word formation: suffixes and negative prefixes",
    notice:
      "Find these words in the report: pollution, natural, harmful, useless, completely, responsibly, unpleasant, impossible. Which are nouns, which are adjectives and which are adverbs? Which part of each word tells you?",
    rules: [
      [
        "Nouns: verb + -tion / -sion / -ment / -er / -or; adjective + -ness / -ity",
        "the water near the rocks was dark with pollution",
        "After a / an / the, an adjective or a possessive (my, their), and as the subject or object of a verb. pollute → pollution, protect → protection, improve → improvement, kind → kindness.",
      ],
      [
        "Adjectives: noun or verb + -ful / -less / -al / -ous / -ive / -able",
        "Bright lights from new hotels were also harmful",
        "Before a noun, or after be, become, seem and feel. harm → harmful / harmless, nature → natural, danger → dangerous, impress → impressive, reuse → reusable.",
      ],
      [
        "Adverbs: adjective + -ly",
        "explain how to behave responsibly near the nests",
        "To describe a verb (how?). complete → completely, careful → carefully, responsible → responsibly. Careful: good → well; fast and hard do not change.",
      ],
      [
        "Verbs: noun or adjective + -ise / -en; en- + noun or adjective",
        "they organised a beach clean-up every Saturday morning",
        "After to, after can / must / should, and as the main verb. modern → modernise, wide → widen, short → shorten, courage → encourage, danger → endanger.",
      ],
      [
        "Negative prefixes: un-, in-, im- (before m and p), ir- (before r), il- (before l), dis-",
        "Protecting nature isn't impossible",
        "They give the opposite meaning: pleasant → unpleasant, possible → impossible, responsible → irresponsible, legal → illegal, appear → disappear.",
      ],
    ],
    signals: {
      head: ["Where is the gap?", "Word class you need", "Example"],
      rows: [
        ["a / an / the / my + ___ + verb", "noun", "The pollution is getting worse."],
        ["a / the + ___ + noun", "adjective", "a harmful chemical"],
        ["be / become / seem + ___", "adjective", "The beach became unpleasant."],
        ["verb (+ object) + ___", "adverb", "They cleaned the beach carefully."],
        ["to / can / must + ___", "verb", "We must widen the path."],
      ],
    },
    vn: "Trong câu hỏi word form, đừng chỉ dịch nghĩa: hãy nhìn vị trí chỗ trống. Sau a/an/the cần danh từ (hoặc tính từ + danh từ); sau be/become/seem cần tính từ; bổ nghĩa cho động từ thường cần trạng từ đuôi -ly. Tiền tố phủ định: im- trước m, p (impossible); ir- trước r (irresponsible); il- trước l (illegal).",
    trap: [
      { wrong: "The pollute of the river is getting worse.", right: "The pollution of the river is getting worse.", why: "After 'the' and before 'of', you need a noun: pollution." },
      { wrong: "Please behave responsible near the nests.", right: "Please behave responsibly near the nests.", why: "'Behave' is a verb, so it needs an adverb ending in -ly." },
      { wrong: "Saving the turtles is not unpossible.", right: "Saving the turtles is not impossible.", why: "Before p and m, the negative prefix is im-, not un-." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct word form",
        instruction: "Choose the best answer.",
        items: [
          { q: "Scientists are worried about the ______ of the rainforest.", options: ["destroy", "destructive", "destruction", "destructively"], answer: 2 },
          { q: "The volunteers worked ______ all morning and filled forty bags.", options: ["hard", "hardly", "hardness", "harden"], answer: 0 },
          { q: "Visitors can be fined because it is ______ to feed wild animals in the park.", options: ["legal", "illegal", "unlegal", "inlegal"], answer: 1 },
          { q: "Posters can ______ people to use public transport.", options: ["courage", "courageous", "encourage", "encouragement"], answer: 2 },
          { q: "Thanks to the ______ of local people, the beach is clean again.", options: ["kind", "kindly", "unkind", "kindness"], answer: 3 },
          { q: "This broken plastic chair is completely ______: nobody can sit on it.", options: ["useful", "useless", "use", "usefully"], answer: 1 },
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
          "The children listened [[carefully]] to the guide. (care)",
          "Sea turtles are quiet, [[peaceful]] animals. (peace)",
          "Many people [[disagree]] with the plan to build a hotel on the beach. (agree)",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same. Use the word in brackets.",
        items: [
          { q: "The clean-up was a great success. (successful)", answer: "The clean-up was very successful." },
          { q: "It is not possible to save every animal. (impossible)", answer: "It is impossible to save every animal." },
          { q: "She answered the questions in a careful way. (carefully)", answer: "She answered the questions carefully." },
          { q: "People who are not responsible throw litter into the river. (irresponsible)", answer: "Irresponsible people throw litter into the river." },
          { q: "The lights from the hotels harm baby turtles. (harmful)", answer: "The lights from the hotels are harmful to baby turtles." },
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
      ["Jack", "Monday is No Plastic Day. We're asking everyone to bring lunch in a reusable box and to drink from their own bottles. And the canteen has agreed to stop selling drinks in plastic bottles for the whole week."],
      ["Mr Collins", "Excellent. And Tuesday?"],
      ["Mia", "On Tuesday, a speaker from the Lake Arden Nature Centre is coming to give a talk about endangered animals. She's going to explain how pollution is destroying the habitat of the otters in our river."],
      ["Mr Collins", "Good. Where will the talk be?"],
      ["Mia", "In the main hall, at two o'clock. All the Year 9 classes are going."],
      ["Jack", "Then on Wednesday, we're planting trees along the river path. The town council is giving us fifty young trees, and they're lending us the tools as well."],
      ["Mr Collins", "What about litter? Last year the river path was a mess."],
      ["Jack", "We've thought about that. On Thursday, every class will collect litter around the school for thirty minutes. The class that collects the most wins a prize."],
      ["Mia", "And on Friday, we're collecting old batteries and phones. People often throw them away with normal rubbish, but they're really harmful. A company in Westfield will recycle them safely."],
      ["Mr Collins", "That's a great programme. Have you made the posters yet?"],
      ["Mia", "Not yet. We're making them on recycled paper this weekend. Oh, and I think we should ask everyone to walk or cycle to school all week. It's a small, sustainable change, and it's easy to do."],
      ["Mr Collins", "I agree. Put it on the posters. Well done, both of you. Our local wildlife needs more people like you."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "What will happen on Monday?", options: ["Students will bring lunch in reusable boxes.", "Students will plant trees by the river.", "A speaker will visit the school."], answer: 0 },
          { q: "Why is the Friday collection important?", options: ["Old phones can be sold to raise money.", "Batteries and phones are harmful in normal rubbish.", "The canteen needs the old batteries."], answer: 1 },
          { q: "What does Mia want to add to the posters?", options: ["a picture of the otters", "the time of the talk", "walking or cycling to school all week"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE OR TWO WORDS OR A NUMBER from the conversation.",
        items: [
          "Monday: the canteen stops selling drinks in [[plastic bottles]]",
          "Tuesday: a speaker from the Lake Arden [[Nature Centre]]",
          "The talk: in the main hall at [[two o'clock|2 o'clock]]",
          "Wednesday: the town council gives [[fifty|50]] young trees",
          "Thursday: each class collects litter for [[thirty|30]] minutes",
        ],
      },
    ],
  },

  pron: {
    title: "The letters o and u: /ʌ/, /əʊ/, /uː/ and /ʊ/",
    explain: [
      "The letters o and u can make four different vowel sounds: /ʌ/ as in sun, come and money; /əʊ/ as in go, home and those; /uː/ as in do, move and rule; /ʊ/ as in put, push and woman.",
      "Some patterns help. o + consonant + e often gives /əʊ/ (home, hope, close), but come, some, love, done and move are exceptions. u + consonant + e often gives /uː/ (rule, June, flute).",
      "When you are not sure, check the symbol in your dictionary. The exam often mixes a common pattern with an exception, such as home and come.",
    ],
    drill: [
      "/ʌ/: Some of the money comes from my mother.",
      "/ʌ/: We picked up rubbish in the sun on Monday.",
      "/əʊ/: Don't throw those old phones away.",
      "/əʊ/: Most people go home by bus.",
      "/uː/: Who can prove that the rule is true?",
      "/ʊ/: Put the full bags by the bushes.",
      "/ʌ/ and /əʊ/: come home, some hope, love the coast.",
    ],
    vn: "Người Việt hay đọc mọi chữ o thành \"ô\" /əʊ/, nên \"come\", \"love\", \"money\" bị đọc sai. Hãy nhớ nhóm ngoại lệ: come, some, love, done, money, mother, Monday, son, front đều có âm /ʌ/ (gần giống \"ă\").",
    practice: [
      {
        kind: "choice",
        title: "A. Exam style: pronunciation",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["m^^o^^ney", "cl^^o^^se", "l^^o^^ve", "c^^o^^me"], answer: 1, why: "'Close' has /əʊ/; the others have /ʌ/." },
          { q: "", options: ["p^^u^^t", "p^^u^^sh", "c^^u^^t", "f^^u^^ll"], answer: 2, why: "'Cut' has /ʌ/; the others have /ʊ/." },
          { q: "", options: ["h^^o^^me", "b^^o^^th", "c^^o^^ld", "m^^o^^ve"], answer: 3, why: "'Move' has /uː/; the others have /əʊ/." },
          { q: "", options: ["r^^u^^le", "r^^u^^bbish", "h^^u^^nt", "j^^u^^ngle"], answer: 0, why: "'Rule' has /uː/; the others have /ʌ/." },
          { q: "", options: ["pr^^o^^ve", "h^^o^^pe", "l^^o^^se", "wh^^o^^"], answer: 1, why: "'Hope' has /əʊ/; the others have /uː/." },
        ],
      },
      {
        kind: "choice",
        title: "B. Which sound?",
        instruction: "Say the word. Choose the sound of the underlined letters.",
        items: [
          { q: "n^^o^^thing", options: ["/ʌ/ as in sun", "/əʊ/ as in go", "/uː/ as in do", "/ʊ/ as in put"], answer: 0 },
          { q: "w^^o^^man", options: ["/ʌ/ as in sun", "/əʊ/ as in go", "/uː/ as in do", "/ʊ/ as in put"], answer: 3 },
          { q: "J^^u^^ne", options: ["/ʌ/ as in sun", "/əʊ/ as in go", "/uː/ as in do", "/ʊ/ as in put"], answer: 2 },
          { q: "ph^^o^^ne", options: ["/ʌ/ as in sun", "/əʊ/ as in go", "/uː/ as in do", "/ʊ/ as in put"], answer: 1 },
          { q: "s^^u^^gar", options: ["/ʌ/ as in sun", "/əʊ/ as in go", "/uː/ as in do", "/ʊ/ as in put"], answer: 3 },
          { q: "c^^o^^ver", options: ["/ʌ/ as in sun", "/əʊ/ as in go", "/uː/ as in do", "/ʊ/ as in put"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Is your town clean? Why or why not?",
      "What do you and your family do to use less plastic?",
      "Have you ever taken part in a clean-up or planted a tree?",
      "Which wild animal would you most like to see in nature?",
    ],
    card: {
      cue: "Talk for one minute about a wild animal or a place in nature that needs protection.",
      points: ["what it is and where it is", "what problem it faces", "what people can do to help"],
      explain: "and explain why you think it is important to protect it.",
    },
    notes: [
      "red panda: mountain forests of the Himalayas, eats bamboo",
      "problem: forests cut down → habitat smaller",
      "also: new roads dangerous",
      "help: protect forests, support nature parks, plant trees",
      "why: unique animal; forests useful for everyone",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about the red panda, a small animal with red fur and a long tail. It lives in the mountain forests of the Himalayas and eats mainly bamboo.\n\nSadly, the red panda is endangered. Its biggest problem is the destruction of its habitat: people cut down the forests for wood and farmland, so the pandas have fewer places to live. New roads are also dangerous for them.\n\nI think people can help in several ways. Governments should protect the forests, and we can support nature parks and plant more trees.\n\nIn my opinion, protecting the red panda is important because it is a unique animal, and the forests where it lives are useful for everyone, including us.",
    },
    part3: [
      "Should schools teach more about the environment? Why?",
      "Who is more responsible for protecting nature: governments or ordinary people?",
      "Do you think people will use less plastic in the future?",
    ],
    phrases: [
      "I'd like to talk about …",
      "It lives in …",
      "Its biggest problem is …",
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
          { role: "Details", idea: "When, where and what you will do", develop: ["on + day and date; from … to … (time)", "We will collect litter and sort it into …"] },
          { role: "What to bring", idea: "Two or three things", develop: ["Please bring … and a reusable …", "We will provide …"] },
          { role: "Why it matters and close", idea: "One reason; ask them to reply", develop: ["Plastic rubbish is harmful to …", "Please reply by …"] },
        ],
        model:
          "Hi everyone,\n\nI'm writing to invite you to the eco-club's river clean-up during Green Week. It will take place on Thursday 15 May, from 3.30 to 5 p.m. We will meet at the school gate and walk together to the river path.\n\nWe will collect litter along the path and sort it into plastic, paper and glass, so that most of it can be recycled. Please bring an old pair of gloves, a hat and a reusable water bottle. We will provide the bags.\n\nWhy does it matter? Plastic rubbish is harmful to the ducks and fish that live in the river, and a cleaner path is more pleasant for everyone.\n\nPlease reply by Monday if you can come.\n\nBest wishes,\nJack",
        trap: "Use 'on' for days and dates (on Thursday 15 May) and 'at' or 'from … to' for clock times. Write 'join the clean-up' or 'take part in the clean-up', not 'join with the clean-up'.",
      },
      {
        label: "Writing B · Paragraph: a wildlife problem",
        task: 2,
        prompt:
          "Write a paragraph about a wildlife problem in the world or near where you live. Describe the problem, explain its causes and suggest two ways to solve it.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Name the problem", develop: ["One serious wildlife problem is …"] },
          { role: "Why it matters", idea: "Why the animal or plant is important", develop: ["… are small, but they are extremely important, because …"] },
          { role: "Causes", idea: "Two causes, with careful word forms", develop: ["One cause is the use of harmful …", "Another cause is the disappearance of …"] },
          { role: "Solutions", idea: "Two suggestions and a final sentence", develop: ["First, … should …", "Second, ordinary people can …", "If we act now, …"] },
        ],
        model:
          "One serious wildlife problem is the loss of bees. Bees are small, but they are extremely important, because they help flowers, fruit and vegetables to grow. Unfortunately, their numbers are falling in many countries. One cause is the use of harmful chemicals on farms, which kill bees as well as the insects that damage crops. Another cause is the disappearance of wild flowers, as fields and gardens are replaced by roads and buildings. However, the situation is not hopeless. First, farmers should use natural methods to protect their crops instead of chemicals. Second, ordinary people can plant flowers on balconies and in school gardens. If we act now, we can make our towns safer and more colourful for bees.",
        trap: "Check the word class of every word you build: 'the use of harmful chemicals' (noun + adjective), not 'the using of harm chemicals'.",
      },
    ],
  },

  study: {
    grammar: [
      ["noun with -tion", "the water near the rocks was dark with pollution", "pollute (verb) → pollution (noun) after 'with'"],
      ["adjective with -ful", "Bright lights from new hotels were also harmful", "after 'be', use an adjective"],
      ["adverb with -ly", "explain how to behave responsibly near the nests", "'behave' is a verb, so use an adverb"],
      ["negative prefix im-", "Protecting nature isn't impossible", "im- comes before p and m"],
    ],
    vocab: [
      ["endangered", "in danger of disappearing for ever"],
      ["habitat", "the natural home of an animal or plant"],
      ["harmful", "causing damage"],
      ["litter", "rubbish left in public places"],
      ["reusable", "can be used again and again"],
      ["sustainable", "does not damage the environment over time"],
    ],
    phrases: [
      "a beach clean-up",
      "switch off unnecessary lights",
      "mistake plastic bags for jellyfish",
      "the nesting season",
      "a talk about endangered animals",
      "destroy the habitat",
      "collect litter",
      "a small, sustainable change",
    ],
    sentences: [
      "Protecting nature isn't impossible.",
      "It just needs patience and a lot of people who care.",
      "Our local wildlife needs more people like you.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["fr^^o^^nt", "ph^^o^^ne", "d^^o^^ne", "s^^o^^n"],
          answer: 1,
          why: "'Phone' has /əʊ/. 'Front', 'done' and 'son' have /ʌ/, like 'sun'.",
        },
        {
          q: "",
          options: ["b^^u^^sh", "p^^u^^ll", "s^^u^^gar", "h^^u^^nt"],
          answer: 3,
          why: "'Hunt' has /ʌ/. 'Bush', 'pull' and 'sugar' have the short /ʊ/ of 'put'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Cycling to school is a cheap and ______ way to travel.",
          options: ["sustain", "sustainably", "sustainable", "sustainability"],
          answer: 2,
          why: "Before the noun 'way', and joined to the adjective 'cheap', you need an adjective: sustainable.",
        },
        {
          q: "The guide asked us to walk ______ so that we did not frighten the birds.",
          options: ["quietly", "quiet", "quietness", "quieten"],
          answer: 0,
          why: "The word describes how we walk (a verb), so it must be an adverb: quietly.",
        },
        {
          q: "Throwing batteries away with normal rubbish is ______ because they can poison the soil.",
          options: ["responsible", "responsibility", "unresponsible", "irresponsible"],
          answer: 3,
          why: "The meaning is 'not responsible', and before r the negative prefix is ir-: irresponsible.",
        },
        {
          q: "Jack: \"Why don't we cycle to school during Green Week?\" – Mia: \"______\"",
          options: ["Yes, we cycled yesterday.", "That's a great idea. Count me in!", "No, I don't know why.", "You're welcome."],
          answer: 1,
          why: "'Why don't we …?' is a suggestion, so the best reply agrees with it. It is not a real question about a reason.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Plastic-free July in Millbrook",
        paras: [
          "Last July, the town of Millbrook tried something new: a whole month without single-use plastic. Shops gave customers paper bags, and cafés asked people to bring their own cups. The idea came from a group of teenagers who were (7) ______ about the amount of rubbish in the local river.",
          "At first, some shop owners were (8) ______ to change, because they said paper bags were too expensive. But the teenagers did not give (9) ______. They visited every shop in the high street and explained the harmful (10) ______ of plastic on fish and birds. Little by little, more shops joined in.",
          "The results were better than anyone expected. By the end of the month, the town had (11) ______ its plastic waste by almost half. Now many families have promised to (12) ______ an effort to use less plastic all year round.",
        ],
      },
      items: [
        {
          q: "",
          options: ["concerning", "concern", "concerned", "concerns"],
          answer: 2,
          why: "After 'were', we need an adjective that describes how people feel: 'concerned about' means worried about.",
        },
        {
          q: "",
          options: ["unwilling", "willingly", "willingness", "unwillingly"],
          answer: 0,
          why: "After 'were' we need an adjective, and 'they said paper bags were too expensive' shows they did not want to change: unwilling.",
        },
        {
          q: "",
          options: ["out", "off", "away", "up"],
          answer: 3,
          why: "'Give up' means stop trying. The teenagers kept trying, so they 'did not give up'.",
        },
        {
          q: "",
          options: ["affect", "effects", "effective", "effectively"],
          answer: 1,
          why: "After the adjective 'harmful' we need a noun: 'effects'. 'Affect' is a verb.",
        },
        {
          q: "",
          options: ["reduced", "reduction", "reducing", "reduce"],
          answer: 0,
          why: "'Had' + past participle makes the past perfect: had reduced.",
        },
        {
          q: "",
          options: ["do", "take", "make", "have"],
          answer: 2,
          why: "The fixed collocation is 'make an effort'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Notice completion",
      instruction: "Read the notice and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "GREEN WEEK at Riverside High School",
        paras: [
          "Green Week begins (13) ______ Monday 12 May. This year's theme is \"Less plastic, more life\".",
          "Every class will take (14) ______ in a clean-up of the river path on Thursday afternoon. Please bring (15) ______ old pair of gloves and a reusable water bottle.",
          "During the week, please remember to turn (16) ______ the lights and fans when you leave a classroom.",
          "Questions? Ask Ms Harper in Room 12.",
        ],
      },
      items: [
        {
          q: "",
          options: ["in", "at", "by", "on"],
          answer: 3,
          why: "Use 'on' with days and dates: on Monday 12 May.",
        },
        {
          q: "",
          options: ["part", "place", "action", "care"],
          answer: 0,
          why: "'Take part in' means join an activity. 'Take place' means happen, and it is not followed by 'in an activity' like this.",
        },
        {
          q: "",
          options: ["a", "an", "the", "some"],
          answer: 1,
          why: "'Old' begins with a vowel sound, so we use 'an'. 'Some' is not used with a singular noun like 'pair' here.",
        },
        {
          q: "",
          options: ["on", "up", "off", "in"],
          answer: 2,
          why: "To save energy you 'turn off' the lights and fans when you leave.",
        },
      ],
    },
  ],

  vnTip:
    "Với bài cloze về word form, hãy làm 2 bước: (1) xác định chỗ trống cần loại từ gì (danh từ, tính từ, trạng từ hay động từ) dựa vào từ đứng trước và sau; (2) loại các phương án sai loại từ, rồi mới chọn theo nghĩa, ví dụ có cần tiền tố phủ định un-, im-, ir- hay không.",
};
