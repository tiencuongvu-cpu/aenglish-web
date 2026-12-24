/** B1 Unit 2, "Food and memory". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_02: CourseUnit = {
  level: "B1",
  no: 2,
  code: "B1-02",
  title: "Food and memory",
  theme: "Food and culture",
  topic: "food",
  ielts: "Reading: sentence completion (finding the exact words in the text)",
  goals: [
    "read an article about food and childhood memories and complete sentences with words from the text",
    "use used to and would to talk about past habits and past states",
    "understand an interview with a street-food cook about how her work has changed",
    "say used to naturally as /ˈjuːstə/",
    "describe a family food tradition for one to two minutes",
    "write an email about a food tradition and a short paragraph giving reasons",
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
    lead: "Chef Chloe Wilson cooks her grandmother's village dishes for customers on the other side of the world. She told us how a smell can bring back a whole childhood.",
    paras: [
      "When Chloe Wilson was a child, she used to spend every summer at her grandmother's house in a village near Nam Định. Her parents worked long hours in Hà Nội, so every June they would put her on a bus. \"I used to cry for the first hour of the journey,\" Chloe remembers, \"and then I would fall asleep and wake up in the village.\"",
      "Her grandmother's kitchen was small and dark, and it used to smell of wood smoke and fish sauce. There was no fridge, so her grandmother would go to the market every morning. Chloe would sit on a low stool and watch her clean vegetables, cut meat and taste the soup again and again. \"She never used a recipe,\" says Chloe. \"She cooked by smell and by taste. If I asked 'How much salt?', she would just say 'Enough.'\"",
      "The most important time of the year was Tết. A few days before the New Year, the whole family would gather in the yard to make bánh chưng, the square cakes of sticky rice that Vietnamese families eat at New Year. The adults would wash the leaves and prepare the rice, green beans and pork, and the children would help to shape the cakes in a wooden mould. Then the cakes boiled in a huge pot for ten hours or more. \"We used to stay up all night to watch the fire,\" Chloe says. \"It was cold, but it was the happiest night of the year.\"",
      "At twenty-two, Chloe moved to Melbourne to study cooking, and she missed home more than she expected. One evening, she walked past an Asian supermarket and smelled fresh coriander and lime. \"Suddenly I was nine years old again, sitting in my grandmother's kitchen,\" she says. Scientists say that this is not unusual. Our sense of smell is closely connected to the parts of the brain that deal with memory and emotion, so a smell can bring back a moment from many years ago.",
      "Five years ago, Chloe opened her own restaurant and called it Bếp Bà, which means \"Grandma's Kitchen\". The menu is short, and every dish is one that her grandmother used to cook: sour fish soup, pork cooked in a clay pot and, at New Year, bánh chưng. She still doesn't use exact recipes. \"I taste everything, just like she did,\" she says.",
      "Many of her customers are Vietnamese students who are far from home for the first time. Others are Australians who have never visited Vietnam. \"Food is a way to share a memory,\" Chloe says. \"When people eat here, they don't just taste my grandmother's cooking. They meet her a little bit too.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Why did Chloe spend her summers in the village?", options: ["Her parents worked long hours in the city.", "Her school in Hà Nội was closed.", "Her grandmother was ill."], answer: 0 },
          { q: "How did Chloe's grandmother cook?", options: ["from an old recipe book", "by smell and by taste", "with exact amounts of everything"], answer: 1 },
          { q: "What is the main idea of the last paragraph?", options: ["The restaurant is too expensive for students.", "Only Vietnamese people eat at the restaurant.", "Food helps people to share memories."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Chloe enjoyed the whole bus journey to the village.", answer: "FALSE" },
          { q: "Chloe's grandmother went shopping for food every day.", answer: "TRUE" },
          { q: "The family made bánh chưng outside the house.", answer: "TRUE" },
          { q: "Chloe studied cooking in Melbourne for three years.", answer: "NOT GIVEN" },
          { q: "Chloe uses exact recipes in her restaurant.", answer: "FALSE" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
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
        title: "IELTS Reading: Sentence completion",
        instruction:
          "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer. Tip: read the sentence first, find the part of the text it comes from, then copy the words exactly.",
        items: [
          "Every summer, Chloe travelled to her grandmother's village by [[bus]].",
          "The grandmother's kitchen smelled of fish sauce and [[wood smoke]].",
          "The children helped to shape the bánh chưng in a [[wooden mould]].",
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
      ["sticky rice", "noun", "a kind of rice that becomes soft and sticks together when it is cooked", "We often have sticky rice with peanuts for breakfast."],
      ["gather", "verb", "come together in one place", "On Sundays, the whole family gathers for lunch."],
      ["boil", "verb", "cook something in very hot water", "Boil the eggs for eight minutes."],
      ["stay up", "phrasal verb", "not go to bed", "I stayed up late to finish my project."],
      ["bring back", "phrasal verb", "make you remember something", "This song brings back my school days."],
      ["ingredient", "noun", "one of the foods you use to make a dish", "You only need three ingredients for this cake."],
      ["dish", "noun", "food cooked in a particular way, as part of a meal", "Bún chả is a famous Hà Nội dish."],
      ["tradition", "noun", "something people in a family or a country have done for a long time", "Giving lucky money at Tết is an old tradition."],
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
          "At Tết, the whole family [[gathers]] at my grandparents' house.",
          "Rice, fish sauce and fresh herbs are the main [[ingredients]] of many Vietnamese dishes.",
        ],
      },
    ],
  },

  grammar: {
    title: "used to and would for past habits",
    notice:
      "Find these sentences in the text. Which ones talk about something that happened many times in the past? Which one talks about a past state (a situation, not an action)? Chloe would sit on a low stool and watch her clean vegetables. / We used to stay up all night to watch the fire. / Her grandmother's kitchen was small and dark, and it used to smell of wood smoke and fish sauce. / Five years ago, Chloe opened her own restaurant.",
    rules: [
      ["used to + infinitive: past habits", "she used to spend every summer at her grandmother's house", "Something that happened again and again in the past but does not happen now."],
      ["used to + infinitive: past states", "it used to smell of wood smoke and fish sauce", "A situation that was true for a long time in the past (be, have, live, like, know, smell). Would is NOT possible here."],
      ["would + infinitive: past habits (actions only)", "the whole family would gather in the yard to make bánh chưng", "Repeated actions in the past, common in stories and memories. We usually set the time first: When I was a child, … / Every summer, …"],
      ["Negatives and questions", "We didn't use to have a stall. / Did you use to cook?", "After did and didn't, write use to, without -d."],
      ["Past simple: one finished event", "Five years ago, Chloe opened her own restaurant", "One action at one time. Do not use used to or would for this."],
    ],
    signals: {
      head: ["", "used to", "would"],
      rows: [
        ["past habits (repeated actions)", "yes: I used to swim every day.", "yes: I would swim every day."],
        ["past states (be, have, live, like)", "yes: I used to live in Huế.", "not possible"],
        ["one action at one time", "not possible", "not possible: use the past simple"],
      ],
    },
    vn: "\"Used to\" giống \"ngày xưa thường…\", nên chỉ dùng cho việc bây giờ không còn nữa. Người học hay viết \"I use to…\" khi nói về quá khứ: câu khẳng định phải có -d (\"I used to…\"), nhưng sau did / didn't thì viết \"use to\". Đừng nhầm với \"be used to + V-ing\" (quen với việc gì).",
    trap: [
      { wrong: "I would live in Hải Phòng when I was a child.", right: "I used to live in Hải Phòng when I was a child.", why: "live is a state, not a repeated action, so use used to, not would." },
      { wrong: "My grandmother use to make spring rolls every Sunday.", right: "My grandmother used to make spring rolls every Sunday.", why: "In positive sentences, write used to with -d." },
      { wrong: "Did you used to eat breakfast at home?", right: "Did you use to eat breakfast at home?", why: "After did and didn't, write use to, without -d." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "When I was small, we ___ in a flat near Hoàn Kiếm Lake.", options: ["would live", "used to live"], answer: 1 },
          { q: "Every Sunday, my dad ___ us to the park and buy us ice cream.", options: ["would take", "would took"], answer: 0 },
          { q: "I ___ like vegetables, but now I love them.", options: ["didn't use to", "didn't used to"], answer: 0 },
          { q: "Last Saturday, we ___ a new restaurant in Tây Hồ.", options: ["used to try", "tried"], answer: 1 },
          { q: "My grandfather ___ a big moustache when he was young.", options: ["would have", "used to have"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the correct form of used to",
        instruction: "Use used to and the verb in brackets. Make negatives and questions where needed.",
        items: [
          "My mother (cook) [[used to cook]] for twenty people every Tết.",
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
          { q: "Did your family used to celebrate Tết in the countryside?", answer: "Did your family use to celebrate Tết in the countryside?" },
        ],
      },
    ],
  },

  listening: {
    title: "Kitchen Stories: forty years of bánh cuốn",
    context: "You will hear part of a food podcast. The presenter talks to Mrs Nolan, who sells bánh cuốn (steamed rice rolls) at a food stall in Hà Nội.",
    speakers: {
      Presenter: "female, British, food podcast presenter, warm and curious",
      "Mrs Nolan": "female, Vietnamese, older street-food cook, speaks clearly and kindly",
    },
    script: [
      ["Presenter", "Hello, and welcome back to Kitchen Stories. Today I'm at a small food stall in the Old Quarter of Hà Nội, and I'm talking to Mrs Nolan, who has made bánh cuốn here for forty years. Mrs Nolan, thanks for talking to us."],
      ["Mrs Nolan", "You're welcome. Sit down, sit down."],
      ["Presenter", "So, what exactly is bánh cuốn?"],
      ["Mrs Nolan", "It's a very thin rice pancake. We steam it over a pot of boiling water, then we fill it with pork and mushrooms and roll it up. You eat it with fish sauce and fried shallots."],
      ["Presenter", "And how did you start?"],
      ["Mrs Nolan", "Well, my mother used to sell bánh cuốn. When I was a girl, she would get up at three o'clock every morning to make the rice batter. I would help her, and then I'd go to school. I used to hate getting up so early!"],
      ["Presenter", "Did you have a stall like this one?"],
      ["Mrs Nolan", "No, no. In those days, we didn't use to have a stall. My mother would carry everything in two baskets on a bamboo pole, and she'd walk from street to street."],
      ["Presenter", "That sounds like very hard work."],
      ["Mrs Nolan", "It was. Her shoulders used to hurt all the time. I opened this stall in 1985, so I've never had to carry the baskets myself."],
      ["Presenter", "Has the recipe changed since then?"],
      ["Mrs Nolan", "Not much. The most important ingredients are the same: rice, water and salt. But we used to grind the rice by hand, with a stone. Now I use an electric machine. It's much faster."],
      ["Presenter", "And your customers? Have they changed?"],
      ["Mrs Nolan", "Oh yes. In the past, most of my customers were neighbours. I knew all their names. Now about half of them are tourists. Yesterday, a family from Brazil came back three times!"],
      ["Presenter", "Do you think young people still care about traditional food?"],
      ["Mrs Nolan", "Some do. My granddaughter is twenty, and she's learning to make the batter. She takes photos of every plate and puts them online. She says that's how you keep a tradition alive these days."],
      ["Presenter", "Well, they look delicious. Mrs Nolan, thank you."],
      ["Mrs Nolan", "Thank you. Now, eat while it's hot!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Where does the interview take place?", options: ["in a radio studio", "at a food stall in the Old Quarter", "in Mrs Nolan's home"], answer: 1 },
          { q: "What did Mrs Nolan's mother use to do?", options: ["carry her food in baskets from street to street", "run a large restaurant", "teach cooking at a school"], answer: 0 },
          { q: "What does Mrs Nolan say about her granddaughter?", options: ["She wants to open a café.", "She doesn't like traditional food.", "She is helping to keep the tradition alive."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Mrs Nolan has made bánh cuốn for [[40|forty]] years.",
          "Filling: pork and [[mushrooms]]",
          "Her mother used to get up at [[3|three]] o'clock every morning.",
          "Mrs Nolan opened her stall in [[1985]].",
          "Main ingredients: rice, water and [[salt]]",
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
      "I used to live in Huế.",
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
    part1: [
      "What kind of food do you like to eat?",
      "Did you use to eat different food when you were a child?",
      "Who usually cooks in your family?",
      "Do you think it is important to learn how to cook?",
    ],
    card: {
      cue: "Describe a family tradition that involves food.",
      points: ["what the tradition is", "when and where it happens", "what you used to do as a child"],
      explain: "and explain why this tradition is important to you.",
    },
    notes: ["Mid-Autumn Festival, grandparents' house, Bắc Ninh", "fruit tray + mooncakes, under the full moon", "as a child: grandad would make a star lantern; walk round the village", "now: still go; younger cousins carry lanterns", "important: whole family together; grandad's stories"],
    model: {
      band: "around Band 6",
      text:
        "I'm going to talk about a tradition in my family, which is how we celebrate the Mid-Autumn Festival. Every year, on the night of the full moon, we go to my grandparents' house in Bắc Ninh.\n\nMy grandmother always prepares a big tray of fruit, and there are lots of mooncakes, some with green bean and some with mixed nuts. When the moon comes up, we sit in the yard, eat the cakes and drink tea together.\n\nWhen I was a child, it used to be the most exciting night of the year. My grandfather would make a star lantern for me with bamboo and red paper, and I would walk around the village with the other children, singing songs. I used to keep my lantern under my bed for weeks!\n\nNow I'm older, so I don't carry a lantern any more, but I still go every year, and my younger cousins do it instead. I think this tradition is important because it brings the whole family together, and I love listening to my grandfather's stories about the old days.",
    },
    part3: [
      "Why do some traditional dishes become less popular?",
      "Is fast food changing the way families eat together?",
      "How can young people learn about their food traditions?",
    ],
    phrases: [
      "When I was a child, I used to …",
      "Every year, we would …",
      "It used to be …, but now …",
      "I'm going to talk about …",
      "It brings the whole family together.",
      "What I remember most is …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email",
        task: 2,
        prompt:
          "Your English friend Olivia is doing a school project about food traditions around the world. She has asked you about a food tradition in your family. Write an email to Olivia. In your email, describe the tradition, say what you used to do when you were younger, and explain why it is special to you.",
        target: "100–150 words",
        plan: [
          { role: "Opening", idea: "Reply to Olivia's email", develop: ["Your project sounds really interesting!"] },
          { role: "The tradition", idea: "What, when, where, who", develop: ["Present simple for what still happens: Every Sunday, we …"] },
          { role: "The past", idea: "Two or three memories", develop: ["used to for states and habits", "would for repeated actions"] },
          { role: "Why special and close", idea: "One clear reason; sign off", develop: ["This tradition is special to me because …", "Good luck with your project!"] },
        ],
        model:
          "Hi Olivia,\n\nThanks for your email. Your project sounds really interesting! I'd love to tell you about a food tradition in my family.\n\nEvery Sunday morning, my grandfather takes the whole family out for phở at a small shop near our house. The owner has known us for twenty years, so he always keeps a big table for us.\n\nWhen I was younger, I used to sit next to my grandfather, and he would blow on my soup to make it cool. I didn't use to like the fresh herbs, so I would always give them to my brother!\n\nThis tradition is special to me because everyone is busy during the week, but on Sunday mornings we always eat together and talk.\n\nGood luck with your project!\n\nLove,\nSarah",
      },
      {
        label: "Writing 2 · IELTS Task 2 starter: one paragraph",
        task: 2,
        prompt:
          "Some people say that young people today do not learn to cook traditional food. Why do you think this is happening? Write ONE paragraph (not a full essay) that gives two reasons, with an example for at least one of them.",
        target: "90–120 words (a full IELTS essay is at least 250 words)",
        plan: [
          { role: "Topic sentence", idea: "Say there are two main reasons", develop: ["There are two main reasons why …"] },
          { role: "Reason 1", idea: "Young people are busier", develop: ["Firstly, …", "extra classes in the evening"] },
          { role: "Reason 2 + example", idea: "Cooked food is easy to buy", develop: ["Secondly, …", "For example, in Hà Nội …"] },
          { role: "Close", idea: "Compare with the past", develop: ["In the past, families would …, but today …"] },
        ],
        model:
          "There are two main reasons why many young people do not learn to cook traditional dishes. Firstly, they are busier than young people used to be. Students in big cities often have extra classes in the evening, so they do not have time to stand in the kitchen with their parents. Secondly, it is now very easy to buy cooked food. For example, in Hà Nội you can order almost any traditional dish on your phone, and it arrives in twenty minutes. In the past, families would make dishes like bánh chưng at home, but today many people simply buy them at the market.",
        trap: "Do not use would for states in the past. Write \"people used to have more time\", not \"people would have more time\".",
      },
    ],
  },

  study: {
    grammar: [
      ["used to: a past habit", "she used to spend every summer at her grandmother's house", "something that happened many times but does not happen now"],
      ["used to: a past state", "it used to smell of wood smoke and fish sauce", "a situation, not an action; would is not possible"],
      ["would: a repeated past action", "the whole family would gather in the yard to make bánh chưng", "common in memories and stories"],
      ["didn't use to: negative", "In those days, we didn't use to have a stall", "after didn't, write use to (no -d)"],
    ],
    vocab: [
      ["recipe", "instructions for cooking a dish"],
      ["gather", "come together in one place"],
      ["stay up", "not go to bed"],
      ["bring back", "make you remember something"],
      ["ingredient", "one of the foods you use to make a dish"],
    ],
    phrases: ["cook by smell and by taste", "stay up all night", "fresh coriander", "a traditional dish", "bring back a memory", "keep a tradition alive", "the main ingredients", "share a memory"],
    sentences: ["Food is a way to share a memory.", "She cooked by smell and by taste.", "We used to stay up all night to watch the fire."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "My grandmother [[used]] to make her own fish sauce.",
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
