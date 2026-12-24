/** B1 Unit 2, "Food and memory". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_02: CourseUnit = {
  level: "B1",
  no: 2,
  code: "B1-02",
  title: "Food and memory",
  theme: "Food and culture",
  topic: "food",
  ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 story",
  goals: [
    "read an article about food and childhood memories and complete sentences with words from the text",
    "use used to and would to talk about past habits and past states",
    "understand an interview with a street-food cook about how her work has changed",
    "say used to naturally as /ˈjuːstə/",
    "describe a photograph about food for about one minute (B1 Preliminary Speaking Part 2)",
    "write a B1 Preliminary email about a food tradition and a story",
  ],

  warmup: {
    intro: "Work with a partner. Think about the food you ate when you were a small child.",
    questions: [
      "What was your favourite food when you were a child? Who made it?",
      "Is there a dish that always makes you think of a person or a place?",
      "Which food traditions does your family still follow today?",
    ],
  },

  reading: {
    title: "The taste of home",
    lead: "Chef Chloe Wilson cooks her grandmother's village dishes for customers on the other side of the world, in Australia. She told us how a smell can bring back a whole childhood.",
    paras: [
      "When Chloe Wilson was a child, she used to spend every summer at her grandmother's house in a village near Leicester. Her parents worked long hours in London, so every June they would put her on a bus. \"I used to cry for the first hour of the journey,\" Chloe remembers, \"and then I would fall asleep and wake up in the village.\"",
      "Her grandmother's kitchen was small and dark, and it used to smell of wood smoke and fresh bread. There was only a tiny fridge, so her grandmother would go to the market every morning. Chloe would sit on a low stool and watch her clean vegetables, cut meat and taste the soup again and again. \"She never used a recipe,\" says Chloe. \"She cooked by smell and by taste. If I asked 'How much salt?', she would just say 'Enough.'\"",
      "The most important time of the year was Christmas. A few weeks before Christmas, the whole family would gather in the yard to make Christmas puddings, the dark, rich puddings full of dried fruit that British families eat on Christmas Day. The adults would weigh the flour and prepare the fruit, nuts and spices, and the children would help to stir the mixture with a wooden spoon. Then the puddings boiled in a huge pot over a fire for ten hours or more. \"We used to stay up all night to watch the fire,\" Chloe says. \"It was cold, but it was the happiest night of the year.\"",
      "At twenty-two, Chloe moved to Melbourne to study cooking, and she missed home more than she expected. One evening, she walked past a small bakery and smelled cinnamon and fresh bread. \"Suddenly I was nine years old again, sitting in my grandmother's kitchen,\" she says. Scientists say that this is not unusual. Our sense of smell is closely connected to the parts of the brain that deal with memory and emotion, so a smell can bring back a moment from many years ago.",
      "Five years ago, Chloe opened her own restaurant and called it Gran's Kitchen, after her grandmother. The menu is short, and every dish is one that her grandmother used to cook: fish pie, beef cooked slowly in a clay pot and, at Christmas, her grandmother's pudding. She still doesn't use exact recipes. \"I taste everything, just like she did,\" she says.",
      "Many of her customers are British students who are far from home for the first time. Others are Australians who have never visited Britain. \"Food is a way to share a memory,\" Chloe says. \"When people eat here, they don't just taste my grandmother's cooking. They meet her a little bit too.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "How did Chloe feel about the journey to the village?", options: ["She enjoyed every minute of it.", "She was sad at first, but then she slept.", "She was afraid of travelling alone.", "She was excited to see her parents."], answer: 1 },
          { q: "How did Chloe's grandmother cook?", options: ["from an old recipe book", "by smell and by taste", "with exact amounts of everything", "with help from the market sellers"], answer: 1 },
          { q: "What does the writer say about making the Christmas puddings?", options: ["Only the adults were allowed to help.", "The puddings were cooked in the kitchen oven.", "The family stayed up all night while they cooked.", "They made the puddings on Christmas Day."], answer: 2 },
          { q: "What happened when Chloe walked past the bakery in Melbourne?", options: ["She decided to become a baker.", "A smell reminded her of her childhood.", "She met someone from her village.", "She bought bread for her grandmother."], answer: 1 },
          { q: "What is the main idea of the last paragraph?", options: ["The restaurant is too expensive for students.", "Only British people eat at the restaurant.", "Food helps people to share memories.", "Chloe wants to open a second restaurant."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "Reading skills: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Chloe enjoyed the whole bus journey to the village.", answer: "FALSE" },
          { q: "Chloe's grandmother went shopping for food every day.", answer: "TRUE" },
          { q: "The family made Christmas puddings outside the house.", answer: "TRUE" },
          { q: "Chloe studied cooking in Melbourne for three years.", answer: "NOT GIVEN" },
          { q: "Chloe uses exact recipes in her restaurant.", answer: "FALSE" },
        ],
      },
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "Choose the correct heading for paragraphs C, D and F from the list of headings. There are more headings than paragraphs.",
        headings: [
          "A night by the fire",
          "Sharing a memory with strangers",
          "Learning to cook in a big hotel",
          "A smell that opened the past",
          "Why village food is healthier",
          "Cooking lessons for children",
        ],
        items: [
          { para: "Paragraph C", answer: 0 },
          { para: "Paragraph D", answer: 3 },
          { para: "Paragraph F", answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction:
          "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer. Tip: read the sentence first, find the part of the text it comes from, then copy the words exactly.",
        items: [
          "Every summer, Chloe travelled to her grandmother's village by [[bus]].",
          "The grandmother's kitchen smelled of fresh bread and [[wood smoke]].",
          "The children helped to stir the mixture with a [[wooden spoon]].",
          "The cakes boiled in a huge pot for [[ten hours|10 hours]] or more.",
          "Chloe moved to Melbourne when she was [[twenty-two|22]].",
          "Our sense of smell is connected to the parts of the brain that deal with memory and [[emotion]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["recipe", "noun", "instructions that tell you how to cook a dish", "Can you send me the recipe for this soup?"],
      ["taste", "verb", "try a little food to see if it is good", "Taste the sauce before you add more salt."],
      ["dried fruit", "noun", "fruit such as raisins or currants with the water taken out", "A Christmas pudding is full of dried fruit and spices."],
      ["gather", "verb", "come together in one place", "On Sundays, the whole family gathers for lunch."],
      ["boil", "verb", "cook something in very hot water", "Boil the eggs for eight minutes."],
      ["stay up", "phrasal verb", "not go to bed", "I stayed up late to finish my project."],
      ["bring back", "phrasal verb", "make you remember something", "This song brings back my school days."],
      ["ingredient", "noun", "one of the foods you use to make a dish", "You only need three ingredients for this cake."],
      ["dish", "noun", "food cooked in a particular way, as part of a meal", "Fish and chips is a famous British dish."],
      ["tradition", "noun", "something people in a family or a country have done for a long time", "Putting a coin in the Christmas pudding is an old tradition."],
      ["fresh", "adj", "recently picked, caught or made; not old or frozen", "My mother buys fresh fish at the market every morning."],
      ["exact", "adj", "completely correct in every detail", "I don't know the exact time the train leaves."],
    ],
    vn: "\"recipe\" (công thức nấu ăn) đọc là /ˈresəpi/, ba âm tiết, không đọc \"ri-xíp\". \"dish\" vừa là \"cái đĩa\" vừa là \"món ăn\": \"a Vietnamese dish\" = một món ăn Việt Nam.",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "My mother never measures anything. She doesn't need a [[recipe]].",
          "Please [[taste]] the soup and tell me if it needs more salt.",
          "We [[stayed up]] until two in the morning to watch the match.",
          "This old photo [[brings back]] happy memories of my first school.",
          "At Christmas, the whole family [[gathers]] at my grandparents' house.",
          "Flour, butter and sugar are the main [[ingredients]] of many British cakes.",
        ],
      },
    ],
  },

  grammar: {
    title: "used to and would for past habits",
    notice:
      "Find these sentences in the text. Which ones talk about something that happened many times in the past? Which one talks about a past state (a situation, not an action)? Chloe would sit on a low stool and watch her clean vegetables. / We used to stay up all night to watch the fire. / Her grandmother's kitchen was small and dark, and it used to smell of wood smoke and fresh bread. / Five years ago, Chloe opened her own restaurant.",
    rules: [
      ["used to + infinitive: past habits", "she used to spend every summer at her grandmother's house", "Something that happened again and again in the past but does not happen now."],
      ["used to + infinitive: past states", "it used to smell of wood smoke and fresh bread", "A situation that was true for a long time in the past (be, have, live, like, know, smell). Would is NOT possible here."],
      ["would + infinitive: past habits (actions only)", "the whole family would gather in the yard to make Christmas puddings", "Repeated actions in the past, common in stories and memories. We usually set the time first: When I was a child, … / Every summer, …"],
      ["Negatives and questions", "We didn't use to have a stall. / Did you use to cook?", "After did and didn't, write use to, without -d."],
      ["Past simple: one finished event", "Five years ago, Chloe opened her own restaurant", "One action at one time. Do not use used to or would for this."],
    ],
    signals: {
      head: ["", "used to", "would"],
      rows: [
        ["past habits (repeated actions)", "yes: I used to swim every day.", "yes: I would swim every day."],
        ["past states (be, have, live, like)", "yes: I used to live in York.", "not possible"],
        ["one action at one time", "not possible", "not possible: use the past simple"],
      ],
    },
    vn: "\"Used to\" giống \"ngày xưa thường…\", nên chỉ dùng cho việc bây giờ không còn nữa. Người học hay viết \"I use to…\" khi nói về quá khứ: câu khẳng định phải có -d (\"I used to…\"), nhưng sau did / didn't thì viết \"use to\". Đừng nhầm với \"be used to + V-ing\" (quen với việc gì).",
    trap: [
      { wrong: "I would live in Liverpool when I was a child.", right: "I used to live in Liverpool when I was a child.", why: "live is a state, not a repeated action, so use used to, not would." },
      { wrong: "My grandmother use to make spring rolls every Sunday.", right: "My grandmother used to make spring rolls every Sunday.", why: "In positive sentences, write used to with -d." },
      { wrong: "Did you used to eat breakfast at home?", right: "Did you use to eat breakfast at home?", why: "After did and didn't, write use to, without -d." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "When I was small, we ___ in a flat near the Serpentine.", options: ["would live", "used to live"], answer: 1 },
          { q: "Every Sunday, my dad ___ us to the park and buy us ice cream.", options: ["would take", "would took"], answer: 0 },
          { q: "I ___ like vegetables, but now I love them.", options: ["didn't use to", "didn't used to"], answer: 0 },
          { q: "Last Saturday, we ___ a new restaurant in Richmond.", options: ["used to try", "tried"], answer: 1 },
          { q: "My grandfather ___ a big moustache when he was young.", options: ["would have", "used to have"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the correct form of used to",
        instruction: "Use used to and the verb in brackets. Make negatives and questions where needed.",
        items: [
          "My mother (cook) [[used to cook]] for twenty people every Christmas.",
          "There (be) [[used to be]] a cinema on this street, but it closed in 2010.",
          "When you were small, (you / walk) [[did you use to walk]] to school?",
          "We (not / have) [[didn't use to have|did not use to have]] a fridge, so we bought food every day.",
          "I (love) [[used to love]] sweets, but now I hardly eat them.",
        ],
      },
      {
        kind: "gaps",
        title: "C. would or used to?",
        instruction: "Write would if it is possible. If would is not possible, write used to.",
        items: [
          "In the 1990s, my uncle [[used to]] own a small noodle shop.",
          "Every evening, he [[would]] open the shop at six o'clock.",
          "My grandmother [[used to]] be a primary school teacher.",
          "After dinner, we [[would]] sit outside and tell stories.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I would have long hair when I was at school.", answer: "I used to have long hair when I was at school." },
          { q: "We use to eat dinner together every evening.", answer: "We used to eat dinner together every evening." },
          { q: "Did your family used to celebrate Christmas in the countryside?", answer: "Did your family use to celebrate Christmas in the countryside?" },
        ],
      },
    ],
  },

  listening: {
    title: "Kitchen Stories: forty years of Cornish pasties",
    context: "You will hear part of a food podcast. The presenter talks to Mrs Nolan, who sells Cornish pasties at a food stall in London.",
    speakers: {
      Presenter: "female, British, food podcast presenter, warm and curious",
      "Mrs Nolan": "female, older street-food cook, speaks clearly and kindly",
    },
    script: [
      ["Presenter", "Hello, and welcome back to Kitchen Stories. Today I'm at a small food stall in Borough Market in London, and I'm talking to Mrs Nolan, who has made Cornish pasties here for forty years. Mrs Nolan, thanks for talking to us."],
      ["Mrs Nolan", "You're welcome. Sit down, sit down."],
      ["Presenter", "So, what exactly is a Cornish pasty?"],
      ["Mrs Nolan", "It's a pastry case with a hot filling. We fill it with beef and potatoes, a little onion and some swede, then we fold it and bake it in the oven. You eat it with your hands."],
      ["Presenter", "And how did you start?"],
      ["Mrs Nolan", "Well, my mother used to sell pasties. When I was a girl, she would get up at three o'clock every morning to make the pastry. I would help her, and then I'd go to school. I used to hate getting up so early!"],
      ["Presenter", "Did you have a stall like this one?"],
      ["Mrs Nolan", "No, no. In those days, we didn't use to have a stall. My mother would carry everything in two big baskets, and she'd walk from street to street."],
      ["Presenter", "That sounds like very hard work."],
      ["Mrs Nolan", "It was. Her shoulders used to hurt all the time. I opened this stall in 1985, so I've never had to carry the baskets myself."],
      ["Presenter", "Has the recipe changed since then?"],
      ["Mrs Nolan", "Not much. The most important ingredients are the same: flour, butter and salt. But we used to mix the pastry by hand, in a big bowl. Now I use an electric machine. It's much faster."],
      ["Presenter", "And your customers? Have they changed?"],
      ["Mrs Nolan", "Oh yes. In the past, most of my customers were neighbours. I knew all their names. Now about half of them are tourists. Yesterday, a family from Brazil came back three times!"],
      ["Presenter", "Do you think young people still care about traditional food?"],
      ["Mrs Nolan", "Some do. My granddaughter is twenty, and she's learning to make the pastry. She takes photos of every plate and puts them online. She says that's how you keep a tradition alive these days."],
      ["Presenter", "Well, they look delicious. Mrs Nolan, thank you."],
      ["Mrs Nolan", "Thank you. Now, eat while it's hot!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Listening Part 4: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Where does the interview take place?", options: ["in a radio studio", "at a food stall in a market", "in Mrs Nolan's home"], answer: 1 },
          { q: "How did Mrs Nolan feel about getting up early as a girl?", options: ["She hated it.", "She didn't mind it.", "She enjoyed it."], answer: 0 },
          { q: "What did Mrs Nolan's mother use to do?", options: ["carry her food in baskets from street to street", "run a large restaurant", "teach cooking at a school"], answer: 0 },
          { q: "What has changed about the way Mrs Nolan makes the pastry?", options: ["She uses different ingredients.", "She uses a machine to mix it.", "She buys it from a shop."], answer: 1 },
          { q: "What does Mrs Nolan say about her customers today?", options: ["She knows all their names.", "Many of them come from other countries.", "Most of them are her neighbours."], answer: 1 },
          { q: "What does Mrs Nolan say about her granddaughter?", options: ["She wants to open a café.", "She doesn't like traditional food.", "She is helping to keep the tradition alive."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B1 Preliminary Listening Part 3: Gap fill",
        instruction: "For each question, write the correct answer in the gap. Write one or two words or a number or a date or a time.",
        items: [
          "Mrs Nolan has made Cornish pasties for [[40|forty]] years.",
          "Filling: beef and [[potatoes|potato]]",
          "Her mother used to get up at [[3|three]] o'clock every morning.",
          "Mrs Nolan opened her stall in [[1985]].",
          "Main ingredients: flour, butter and [[salt]]",
          "Today, about half of her customers are [[tourists]].",
        ],
      },
    ],
  },

  pron: {
    title: "used to /ˈjuːstə/",
    explain: [
      "In used to, the d is not pronounced and the s sounds like /s/, not /z/. Say it as one quick chunk: /ˈjuːstə/, like 'YOOS-tuh'. The to is weak: /tə/.",
      "The verb use (= do something with a thing) is different: it has /z/. I use a rice cooker /juːz/. We used chopsticks /juːzd/.",
      "In questions and negatives, use to sounds the same as used to: Did you use to …? /ˈjuːstə/.",
    ],
    drill: [
      "I used to live in York.",
      "We used to stay up all night.",
      "She used to cook without a recipe.",
      "Did you use to walk to school?",
      "I didn't use to like fish.",
      "I use a rice cooker now, but my grandmother used to cook on a fire.",
    ],
    vn: "Đừng đọc \"used to\" thành ba tiếng \"du-sờ-tu\". Hãy nói liền thành một cụm \"yús-tờ\", với \"to\" đọc thật nhẹ. Còn động từ \"use\" (sử dụng) thì kết thúc bằng âm /z/.",
    practice: [
      {
        kind: "choice",
        title: "/s/ or /z/?",
        instruction: "Say each sentence aloud. Is the s in use / used pronounced /s/ or /z/?",
        items: [
          { q: "I used to play badminton.", options: ["/s/", "/z/"], answer: 0 },
          { q: "We used a lot of salt.", options: ["/s/", "/z/"], answer: 1 },
          { q: "Can I use your phone?", options: ["/s/", "/z/"], answer: 1 },
          { q: "She didn't use to drink coffee.", options: ["/s/", "/z/"], answer: 0 },
          { q: "They used chopsticks.", options: ["/s/", "/z/"], answer: 1 },
          { q: "My dad used to ride a cyclo.", options: ["/s/", "/z/"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "B1 Preliminary",
    part1: [
      "What's your name? Where do you live?",
      "What kind of food do you like to eat?",
      "Did you use to eat different food when you were a child?",
      "Who usually cooks in your family?",
      "Do you think it is important to learn how to cook? Why?",
    ],
    pictures: [
      "A family of three generations are sitting round a big kitchen table at Christmas. A grandmother is carrying a large pudding to the table, and the children are clapping.",
      "Two young people are cooking together in a small student kitchen. One is reading a recipe on a phone, and the other is stirring a pot. There are vegetables everywhere.",
    ],
    longTurn: {
      task: "Now, I'd like each of you to talk on your own about something. I'm going to give each of you a photograph and I'd like you to talk about it.",
      question: "Tell us what you can see in your photograph.",
      partner: "",
    },
    collab: {
      task: "A school wants students to learn more about food and cooking. Here are some ideas.",
      question: "Talk together about how interesting each idea would be for the students.",
      prompts: [
        "a cooking class every week",
        "a visit to a local farm",
        "a food festival with dishes from different countries",
        "a school vegetable garden",
        "a talk by a famous chef",
      ],
      decide: "Which idea would students enjoy most?",
    },
    model: {
      band: "B1 Preliminary: a strong answer (Grade A)",
      text: "In my photograph, there's a big family at Christmas. I think there are three generations: the grandparents, the parents and some children. They're sitting round a large table in a kitchen, and there are lots of plates and glasses on it.\n\nOn the left, I can see an older woman. She's carrying a big pudding to the table. Maybe she made it herself. The children look really excited, and they're clapping.\n\nEveryone looks happy and relaxed. It reminds me of my family's celebrations, because we always eat together and the meal takes hours.",
    },
    part4: [
      "Why do some traditional dishes become less popular?",
      "Is fast food changing the way families eat together?",
      "How can young people learn about their food traditions?",
      "Do you think people cook less at home than in the past? Why?",
    ],
    phrases: [
      "In my photograph, there's …",
      "On the left / right, I can see …",
      "They look …",
      "Maybe she …",
      "It reminds me of …",
      "When I was a child, I used to …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B1 Preliminary Part 1 (email)",
        task: 2,
        prompt: "Read this email from your English-speaking friend Olivia and the notes you have made.\n\nFrom: Olivia\n\nHi! I'm doing a school project about food traditions around the world. (1)\n\nIs there a special food tradition in your family? (2)\n\nWhat did you use to do when you were younger? (3)\n\nAnd why is it important to you? (4)\n\nThanks!\nOlivia",
        notes: ["Sounds interesting!", "Describe", "Explain", "Say why"],
        instruction: "Write your email to Olivia using all the notes.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Opening",
            idea: "React to the project (note 1)",
            develop: ["Your project sounds really interesting!"],
          },
          {
            role: "Note 2",
            idea: "What the tradition is, when and where",
            develop: ["Every year, my family …"],
          },
          {
            role: "Note 3",
            idea: "What you used to do as a child",
            develop: ["When I was younger, I used to …", "My grandmother would …"],
          },
          {
            role: "Note 4 and close",
            idea: "Why it matters; sign off",
            develop: ["It's special because …", "Good luck with your project!"],
          },
        ],
        model: "Hi Olivia,\n\nYour project sounds really interesting!\n\nEvery December, my whole family meets at my grandparents' house to make Christmas puddings. We mix flour, dried fruit, nuts and spices in a huge bowl, and then the puddings cook for hours.\n\nWhen I was younger, I used to help my grandmother stir the mixture, and she would always let me make a wish. I didn't use to like the taste of the pudding, but I loved making it!\n\nThis tradition is important to me because everyone is busy during the year, but on that day we all cook, talk and laugh together.\n\nGood luck with your project!\n\nLove,\nSarah",
        trap: "Use used to / would for repeated past actions: \"I used to help\", \"she would let me\". Not \"I was used to help\".",
      },
      {
        label: "Writing 2 · B1 Preliminary Part 2 (story)",
        task: 2,
        prompt: "Your English teacher has asked you to write a story.\n\nYour story must begin with this sentence:\n\nAs soon as I opened the door, I knew that something smelled wonderful.\n\nWrite your story.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Beginning",
            idea: "Use the first sentence; say where you were",
            develop: ["… I had just come home from school."],
          },
          {
            role: "Middle",
            idea: "What happened next",
            develop: ["My grandfather was in the kitchen …", "He used to …"],
          },
          {
            role: "End",
            idea: "How it finished and how you felt",
            develop: ["It was the best … I have ever eaten."],
          },
        ],
        model: "As soon as I opened the door, I knew that something smelled wonderful. I had just come home from school, tired and hungry, and I followed the smell into the kitchen.\n\nThere was my grandfather, wearing my mum's apron. He was making his famous apple pie, the one he used to bake every Sunday when I was little. \"Your mum is working late,\" he said, \"so I'm cooking tonight.\"\n\nWe ate the pie together while it was still warm, and he told me stories about his own childhood. It was the best evening I had had for months.",
      },
    ],
  },

  study: {
    grammar: [
      ["used to: a past habit", "she used to spend every summer at her grandmother's house", "something that happened many times but does not happen now"],
      ["used to: a past state", "it used to smell of wood smoke and fresh bread", "a situation, not an action; would is not possible"],
      ["would: a repeated past action", "the whole family would gather in the yard to make Christmas puddings", "common in memories and stories"],
      ["didn't use to: negative", "In those days, we didn't use to have a stall", "after didn't, write use to (no -d)"],
    ],
    vocab: [
      ["recipe", "instructions for cooking a dish"],
      ["gather", "come together in one place"],
      ["stay up", "not go to bed"],
      ["bring back", "make you remember something"],
      ["ingredient", "one of the foods you use to make a dish"],
    ],
    phrases: ["cook by smell and by taste", "stay up all night", "fresh bread", "a traditional dish", "bring back a memory", "keep a tradition alive", "the main ingredients", "share a memory"],
    sentences: ["Food is a way to share a memory.", "She cooked by smell and by taste.", "We used to stay up all night to watch the fire."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "My grandmother [[used]] to make her own bread.",
        "When we were children, we [[would|used to]] play in the rain every summer.",
        "Did you [[use]] to eat breakfast at home?",
        "Pork, mushrooms and rice are the main [[ingredients]] of this dish.",
        "This song always brings [[back]] memories of my first year at university.",
        "Can you give me the [[recipe]] for your chicken soup?",
      ],
    },
  ],

  vnTip: "Hỏi ông bà hoặc bố mẹ về một món ăn ngày xưa, rồi kể lại bằng tiếng Anh với 3 câu \"used to\" và 2 câu \"would\". Ghi âm và nghe lại xem bạn đã nói \"used to\" liền thành /ˈjuːstə/ chưa.",
};
