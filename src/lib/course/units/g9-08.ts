/** Grade 10 Entrance English, Unit 8, "Traditions then and now". Original material. */
import type { CourseUnit } from "../types";

export const G9_08: CourseUnit = {
  level: "G9",
  no: 8,
  code: "G9-08",
  title: "Traditions then and now",
  theme: "Lifestyle and cultural heritage",
  topic: "culture",
  ielts: "Sentence order · Sentence insertion · Closest meaning: comparison",
  goals: [
    "read an article about keeping traditions alive and answer exam-style questions",
    "compare things and people with comparatives, superlatives, (not) as … as and the more … the more",
    "compare how people do things with adverbs (more slowly, better, harder)",
    "understand a conversation about life in the past and note the details",
    "say th as /θ/ or /ð/ and ch as /tʃ/, /k/ or /ʃ/",
    "put sentences in a logical order and choose sentences that fit gaps in a passage",
  ],

  warmup: {
    intro: "Work with a partner. Think about the special days your family celebrates and the games your grandparents played as children.",
    questions: [
      "What is the most important festival or celebration in your family?",
      "What did your grandparents do in their free time when they were your age?",
      "Which old tradition would you like to keep, and which one would you change?",
    ],
  },

  reading: {
    title: "Old customs, new fans",
    lead: "Many people fear that traditions are disappearing. But in some places, teenagers are bringing them back to life.",
    paras: [
      "Fifty years ago, life in most towns moved more slowly than it does today. Families ate together every evening, and local festivals were the biggest events of the year. Today, many people believe that traditions are less important than they used to be. Teenagers spend more time on their phones than with their grandparents, and some old customs are disappearing.",
      "However, the picture is not as simple as it seems. In the Scottish town of Glenbrae, a group of students started a ceilidh club two years ago. A ceilidh is a traditional party with folk music and group dances. At first, only six people came. Now more than eighty young people dance every Friday. \"The more you practise, the easier the steps become,\" says Grace, 15. \"And it's much more fun than sitting at home.\"",
      "Technology is often blamed for the generation gap, but it can also help. In the Andes, women in mountain villages have woven colourful cloth for centuries, but fewer and fewer girls were learning the skill. Then a young weaver began posting videos of her grandmother at work. The videos became more popular than anyone expected, and orders for the cloth now come from all over the world.",
      "In Japan, a square of cloth called furoshiki has been used for wrapping and carrying things for hundreds of years. Plastic bags almost made it disappear. However, it has returned, because people see it as a greener choice than paper or plastic. Young designers print modern patterns on it, so it looks as stylish as any fashion bag.",
      "Experts say that a tradition survives when each generation finds its own meaning in it. Customs do not have to stay exactly the same as they were in the past. The most successful traditions are often the ones that change a little. As Grace puts it, \"We're not copying our grandparents. We're carrying their heritage forward in our own way.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          { q: "Which is the best title for the passage?", options: ["Why traditions never change", "Young people giving old traditions new life", "The dangers of technology for families", "How to learn folk dancing"], answer: 1 },
          { q: "In paragraph D, the word 'it' in 'it has returned' refers to ______.", options: ["a plastic bag", "a gift", "the furoshiki cloth", "a fashion bag"], answer: 2 },
          { q: "The word 'survives' in paragraph E is closest in meaning to ______.", options: ["becomes famous", "changes", "disappears", "continues to exist"], answer: 3 },
          { q: "According to the passage, why did people start buying the cloth from the Andes again?", options: ["Videos of a grandmother weaving were shared online.", "Schools started teaching weaving.", "The cloth became cheaper than before.", "More tourists visited the villages."], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the article again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "At first, only six people came to the ceilidh club.", answer: "TRUE" },
          { q: "The ceilidh club meets every Saturday.", answer: "FALSE" },
          { q: "Furoshiki became less common because of plastic bags.", answer: "TRUE" },
          { q: "Experts believe that traditions must never change.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the article. Copy them exactly.",
        items: [
          "A ceilidh is a traditional party with [[folk music]] and group dances.",
          "Now more than [[eighty|80]] young people dance every Friday.",
          "Orders for the cloth now come from [[all over the world]].",
          "Young designers print [[modern patterns]] on furoshiki.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["tradition", "noun", "a custom or belief that people have followed for a long time", "In our family, it's a tradition to have a picnic on the first day of summer."],
      ["custom", "noun", "a usual way of doing something in a society or a family", "Taking off your shoes at the door is a custom in many homes."],
      ["festival", "noun", "a special day or time when people celebrate something, often with music, food and events", "The town holds a flower festival every May."],
      ["heritage", "noun", "the traditions, buildings and skills that a group of people has had for a long time", "Old songs are an important part of our cultural heritage."],
      ["generation gap", "noun", "the difference in ideas and habits between older and younger people", "Music is often where you notice the generation gap most."],
      ["folk music", "noun", "the traditional music of a country or region", "My uncle plays folk music on the violin."],
      ["weave (wove, woven)", "verb", "make cloth by crossing threads over and under each other", "She weaves scarves from soft wool."],
      ["disappear", "verb", "stop existing; become impossible to see or find", "Many small bookshops have disappeared from our high street."],
      ["blame", "verb", "say that someone or something is the cause of a problem", "Don't blame the weather for being late!"],
      ["pass down", "phrasal verb", "teach or give something to the younger people in your family", "My mum passed down her soup recipe to me."],
      ["preserve", "verb", "keep something as it is and protect it from being lost", "The village works hard to preserve its old stone bridge."],
      ["old-fashioned", "adj", "not modern; typical of the past", "My dad's mobile phone looks really old-fashioned."],
      ["celebrate", "verb", "do something special and enjoyable for an important day or event", "We celebrated Grandma's eightieth birthday with a big lunch."],
      ["stylish", "adj", "attractive and fashionable", "She always wears stylish clothes to parties."],
    ],
    vn: "\"Custom\" là phong tục (cách làm quen thuộc của một cộng đồng), còn \"costume\" là trang phục. \"Heritage\" là di sản, thường đi với \"cultural heritage\". \"Pass down\" là truyền lại cho thế hệ sau: pass down a recipe / a skill.",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list. Change the form if you need to.",
        items: [
          "Every country should try to [[preserve]] its old buildings and crafts.",
          "My grandmother [[passed down|has passed down]] her sewing skills to my mum.",
          "Some teenagers think wearing traditional clothes is [[old-fashioned]], but I love it.",
          "Don't [[blame]] your phone for your bad marks. Study harder!",
          "The village has a summer [[festival]] with music, dancing and food stalls.",
          "In the past, women in the mountains [[wove]] all the cloth for their families.",
        ],
      },
      {
        kind: "choice",
        title: "B. Word forms",
        instruction: "Choose the correct form of the word.",
        items: [
          { q: "Folk dancing is very ______ in our town again.", options: ["popularity", "popular", "popularly", "popularise"], answer: 1 },
          { q: "The lantern parade is the most important ______ of the year.", options: ["celebrate", "celebrated", "celebration", "celebrating"], answer: 2 },
          { q: "This dance is part of our ______ heritage.", options: ["culture", "cultural", "culturally", "cultured"], answer: 1 },
          { q: "Many old customs are slowly ______.", options: ["disappear", "disappearance", "disappeared", "disappearing"], answer: 3 },
          { q: "Grandma's stories are full of ______ about the past.", options: ["information", "inform", "informative", "informed"], answer: 0 },
          { q: "The new designs make the old cloth look ______.", options: ["style", "styles", "stylish", "stylishly"], answer: 2 },
        ],
      },
    ],
  },

  grammar: {
    title: "Comparison: comparatives, superlatives, (not) as … as, the more … the more, comparing adverbs",
    notice:
      "Find these phrases in the article. Which one compares two things? Which one says two things are not equal? Which one shows that one change causes another? Which one compares how something happens? more popular than anyone expected / not as simple as it seems / The more you practise, the easier the steps become / moved more slowly than it does today",
    rules: [
      ["short adjective + -er than; more / less + long adjective + than", "people see it as a greener choice than paper or plastic", "Compare two things. One syllable: greener; -y → -ier: easier; two or more syllables: more popular, less important."],
      ["the + -est / the most + adjective", "The most successful traditions are often the ones that change a little", "Compare one thing with the whole group. Irregular: good → better → the best; bad → worse → the worst; far → further → the furthest."],
      ["(not) as + adjective / adverb + as", "the picture is not as simple as it seems", "as … as = equal; not as … as = less. Also: the same as."],
      ["the + comparative …, the + comparative …", "The more you practise, the easier the steps become", "When one thing changes, another thing changes too."],
      ["comparing adverbs: more / less + adverb + than; -er than with fast, hard, early, late; well → better", "life in most towns moved more slowly than it does today", "Compare how people do something. Use the adverb (slowly), not the adjective (slow)."],
    ],
    signals: {
      head: ["equal", "not equal", "changing together"],
      rows: [
        ["as … as, the same as", "-er than, more … than, less … than", "the more …, the more …"],
        ["just as, nearly as", "much, far, a lot + comparative", "more and more, fewer and fewer"],
      ],
    },
    vn: "Không dùng \"more\" cùng với đuôi \"-er\": nói \"easier\", không nói \"more easier\". Để nhấn mạnh, dùng \"much / far / a lot\" trước so sánh hơn (much better), không dùng \"very\". Sau động từ thường, so sánh trạng từ: drive more carefully, không phải more careful.",
    trap: [
      { wrong: "Life today is more busier than in the past.", right: "Life today is busier than in the past.", why: "Do not use more with an -er adjective." },
      { wrong: "This festival is very more popular than before.", right: "This festival is much more popular than before.", why: "Use much, far or a lot before a comparative, not very." },
      { wrong: "My grandmother speaks more slow than my mum.", right: "My grandmother speaks more slowly than my mum.", why: "To compare how someone does something, use the adverb: slowly." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "Our town's summer fair is ______ than the one in the next village.", options: ["big", "bigger", "biggest", "more big"], answer: 1 },
          { q: "This is ______ festival I have ever been to.", options: ["the most colourful", "more colourful", "most colourful", "the more colourful"], answer: 0 },
          { q: "Handmade cloth is not ______ cheap as cloth from a factory.", options: ["than", "more", "as", "the"], answer: 2 },
          { q: "The ______ you listen to folk music, the more you will enjoy it.", options: ["much", "more", "most", "many"], answer: 1 },
          { q: "My grandparents got up ______ than we do now.", options: ["early", "more early", "earlier", "earliest"], answer: 2 },
          { q: "Fewer and ______ young people learn traditional crafts these days.", options: ["less", "least", "few", "fewer"], answer: 3 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the correct form",
        instruction: "Write the correct form of the word in brackets. Add than, the or more if you need to.",
        items: [
          "Today's phones are much (small) [[smaller]] than the first mobile phones.",
          "For me, the lantern festival is (good) [[the best]] time of the year.",
          "Grandad tells stories (well) [[better]] than anyone else in our family.",
          "Letters took (long) [[longer]] to arrive than emails do today.",
          "Life in the village is (peaceful) [[more peaceful]] than life in the city.",
          "The (old) [[older]] my grandmother gets, the more she enjoys telling stories about her childhood.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same as the first one. Begin with the words in brackets.",
        items: [
          { q: "No dance at the festival is as difficult as the sword dance. (The sword dance is …)", answer: "The sword dance is the most difficult dance at the festival." },
          { q: "My brother cooks better than me. (I don't …)", answer: "I don't cook as well as my brother (does)." },
          { q: "Life in the past was not as fast as life today. (Life today …)", answer: "Life today is faster than life in the past (was)." },
          { q: "If you practise more, the steps get easier. (The more …)", answer: "The more you practise, the easier the steps get." },
          { q: "My grandmother walks more slowly than she used to. (My grandmother doesn't …)", answer: "My grandmother doesn't walk as quickly as she used to." },
        ],
      },
    ],
  },

  listening: {
    title: "Grandad's summer fair",
    context: "You will hear Olivia interviewing her grandfather for a school project about life in the past.",
    speakers: {
      Olivia: "female, British, Year 9 student, curious and cheerful",
      Grandad: "male, British (northern English), retired, warm and speaks slowly",
    },
    script: [
      ["Olivia", "Thanks for helping with my project, Grandad. Can you tell me how people celebrated special days when you were my age?"],
      ["Grandad", "Of course. When I was fourteen, the summer fair was the biggest event of the year in our village. Everyone helped. We decorated the streets ourselves, and my mother baked bread for the whole street. It was much smaller than festivals today, but people knew each other better."],
      ["Olivia", "Was life harder then?"],
      ["Grandad", "In some ways, yes. We didn't have as many things as you have. We had one radio, and there was no television in our house until I was twelve. But we played outside far more often than children do now. We made our own games."],
      ["Olivia", "Do you think the generation gap is bigger now?"],
      ["Grandad", "Perhaps. Technology changes faster than ever, so it's harder for old people like me to keep up! But I don't think young people care less about traditions. You just celebrate them differently."],
      ["Olivia", "What tradition would you most like to preserve?"],
      ["Grandad", "Family recipes, definitely. My grandmother passed down her apple cake recipe, and I've made it every autumn for sixty years. The more often a family cooks something together, the more it means to them."],
      ["Olivia", "That's lovely. Could you teach me?"],
      ["Grandad", "I'd be delighted. It isn't as difficult as it looks. Some people think baking at home is old-fashioned, but in my opinion, it's still the best way to celebrate a special day."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "What was the biggest event of the year in Grandad's village?", options: ["the summer fair", "a music festival", "a sports day"], answer: 0 },
          { q: "What does Grandad say about the generation gap?", options: ["Young people don't care about traditions.", "Technology changes so fast that it is hard for older people to keep up.", "It was bigger when he was young."], answer: 1 },
          { q: "What will Grandad probably do for Olivia?", options: ["buy her a recipe book", "take her to the summer fair", "teach her to make the apple cake"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes with words from the conversation.",
        items: [
          "Grandad's mother baked [[bread]] for the whole street.",
          "No television in the house until he was [[twelve|12]]",
          "Family recipe from his grandmother: [[apple cake]]",
          "He has made it every autumn for [[sixty years|60 years]].",
          "Some people think baking at home is [[old-fashioned]].",
        ],
      },
    ],
  },

  pron: {
    title: "th: /θ/ and /ð/; ch: /tʃ/, /k/ and /ʃ/",
    explain: [
      "th has two sounds. /θ/ is voiceless: think, three, healthy, birthday, month. /ð/ is voiced: the, they, those, mother, together, weather.",
      "Put the tip of your tongue lightly between your teeth and push air out. For /ð/, add your voice. Do not say /t/, /d/ or /s/ instead.",
      "ch is usually /tʃ/ (change, child, teacher, chess). In many words from Greek it is /k/ (character, chemistry, school, stomach, technology), and in some words from French it is /ʃ/ (machine, chef, brochure).",
    ],
    drill: [
      "/θ/: think, three, thank, healthy, birthday",
      "/ð/: they, those, mother, weather, together",
      "/tʃ/: change, child, teacher, cheap, chess",
      "/k/: character, chemistry, school, stomach, technology",
      "/ʃ/: machine, chef, brochure",
      "My mother thinks these three traditions are worth keeping.",
      "The chef at our school changed the menu for the festival.",
    ],
    vn: "Người Việt hay đọc \"th\" thành /t/ hoặc /d/ (think nghe như \"tinh\", they nghe như \"đây\"). Hãy đặt đầu lưỡi giữa hai hàm răng. Trong đề thi, nhóm \"ch\" đọc /k/ hay gặp nhất: school, chemistry, character, stomach, technology, headache.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: th and ch",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["^^th^^ink", "^^th^^ree", "^^th^^ey", "^^th^^ing"], answer: 2 },
          { q: "", options: ["^^ch^^ange", "^^ch^^aracter", "tea^^ch^^er", "^^ch^^eap"], answer: 1 },
          { q: "", options: ["^^ch^^ild", "ma^^ch^^ine", "^^ch^^ef", "bro^^ch^^ure"], answer: 0 },
          { q: "", options: ["wea^^th^^er", "toge^^th^^er", "heal^^th^^y", "fa^^th^^er"], answer: 2 },
          { q: "", options: ["s^^ch^^ool", "^^ch^^emistry", "te^^ch^^nology", "^^ch^^allenge"], answer: 3 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Which sound?",
        instruction: "Write /θ/ or /ð/ for th, and /tʃ/, /k/ or /ʃ/ for ch. Then say the words aloud.",
        items: [
          "birthday → [[/θ/|θ]]",
          "those → [[/ð/|ð]]",
          "month → [[/θ/|θ]]",
          "chemist → [[/k/|k]]",
          "chef → [[/ʃ/|ʃ]]",
          "kitchen → [[/tʃ/|tʃ]]",
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What is your favourite festival or special day? Why?",
      "How does your family usually celebrate birthdays?",
      "Do you know any traditional songs or games?",
      "Do you think life was easier for teenagers in the past?",
    ],
    card: {
      cue: "Talk for one minute about a family tradition that you would like to keep in the future.",
      points: ["what the tradition is and when it happens", "who takes part and what you do", "how it is different from the past"],
      explain: "and explain why this tradition is important to you.",
    },
    notes: [
      "tradition: big New Year meal at my grandparents' house",
      "who: about twenty relatives; everyone helps to cook",
      "do: make dumplings with cousins; grandparents tell stories",
      "then and now: bigger and longer in the past; cousins abroad join on video call",
      "why: the more we cook together, the closer we feel",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "A family tradition I'd like to keep is our big New Year meal at my grandparents' house. On the first day of the year, about twenty relatives get together, and everyone helps to cook. My favourite part is making dumplings with my cousins, because we always compete to see who can make the best ones. While we cook, my grandparents tell stories about their childhood. According to my grandmother, the meal used to be bigger and longer than it is now, but it is just as important. These days, some cousins who live abroad even join us on a video call. I think the more often we cook together, the closer we feel as a family. That's why I want to keep this tradition when I'm older.",
    },
    part3: [
      "Why are some traditions disappearing?",
      "Is it important for young people to learn about their heritage? Why?",
      "How can technology help to keep traditions alive?",
    ],
    phrases: [
      "It used to be … than it is now.",
      "It isn't as … as it was in the past.",
      "The more …, the more …",
      "My favourite part is … because …",
      "According to my grandparents, …",
      "That's why I want to keep this tradition.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email about a festival",
        task: 2,
        prompt:
          "Your English pen friend Daniel has asked you about a festival in your town. Write an email to Daniel. Describe the festival, say how it is different now from in the past, and invite him to come and see it.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank him; name the festival", develop: ["Thanks for your email!", "It's the most … night of the year."] },
          { role: "Description", idea: "When it happens and what people do", develop: ["On the night of …, children …"] },
          { role: "Then and now", idea: "Two differences with comparatives", develop: ["used to be much smaller and quieter than it is now", "brighter but not as special"] },
          { role: "Invitation and close", idea: "Invite him; sign off", develop: ["Why don't you come and visit in …?", "Best wishes,"] },
        ],
        model:
          "Hi Daniel,\n\nThanks for your email! You asked about festivals here, so let me tell you about our autumn lantern festival. It's the most colourful night of the year in our town.\n\nOn the night of the full moon, children carry lanterns through the streets, and there are lion dances in the park. According to my mum, the festival used to be much smaller and quieter than it is now. In the past, children made their own lanterns from paper and bamboo. Today most families buy plastic ones, which are brighter but not as special.\n\nThis year my friends and I are making our own lanterns again. Why don't you come and visit in September? I'm sure you'd love it!\n\nBest wishes,\nMia",
        trap: "Use a comparative with than when you compare two times: much smaller than it is now. Do not write \"more smaller\" or \"very smaller\".",
      },
      {
        label: "Writing B · Paragraph: free time then and now",
        task: 2,
        prompt:
          "Write a paragraph comparing how teenagers spent their free time fifty years ago and how they spend it today. Which do you think was better, and why?",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Free time has changed a lot", develop: ["Teenagers today spend their free time very differently from …"] },
          { role: "The past", idea: "Outside, home-made games, family", develop: ["played outside much more often than we do now"] },
          { role: "Today", idea: "Indoors and phones, but some advantages", develop: ["more time indoors", "learn things faster than our grandparents could"] },
          { role: "Opinion", idea: "Which was better and why", develop: ["not as convenient …, but healthier", "The more time we spend outside, the happier …"] },
        ],
        model:
          "Teenagers today spend their free time very differently from teenagers fifty years ago. In the past, young people played outside much more often than we do now. They made their own games, met friends in the street and helped their families at home. Today, most of us spend more time indoors, and our phones are often more important to us than sports or hobbies. On the other hand, we can learn things faster than our grandparents could, and we can talk to friends all over the world. In my opinion, life was not as convenient in the past, but it was healthier. The more time we spend outside, the happier and fitter we will be, so I try to put my phone away at weekends.",
        trap: "Choose the adjective or the adverb carefully: life was healthier (adjective after be), but they played more often (adverb after a verb).",
      },
    ],
  },

  study: {
    grammar: [
      ["comparative + than", "people see it as a greener choice than paper or plastic", "-er than for short adjectives, more … than for long ones"],
      ["not as … as", "the picture is not as simple as it seems", "not as … as = less … than"],
      ["the more …, the …", "The more you practise, the easier the steps become", "one change causes another"],
      ["superlative", "The most successful traditions are often the ones that change a little", "the most + long adjective"],
    ],
    vocab: [
      ["tradition", "a custom people have followed for a long time"],
      ["heritage", "traditions, buildings and skills from the past"],
      ["generation gap", "the difference between older and younger people"],
      ["pass down", "give or teach something to younger people in your family"],
      ["preserve", "keep and protect something"],
      ["old-fashioned", "not modern"],
    ],
    phrases: ["keep traditions alive", "folk music", "pass down a recipe", "the generation gap", "cultural heritage", "a greener choice", "fewer and fewer", "all over the world"],
    sentences: ["Customs do not have to stay exactly the same as they were in the past.", "We made our own games.", "It isn't as difficult as it looks."],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        { q: "", options: ["^^th^^ank", "^^th^^ose", "^^th^^ird", "^^th^^eatre"], answer: 1, why: "'Those' has the voiced sound /ð/. The other words start with the voiceless sound /θ/." },
        { q: "", options: ["^^ch^^orus", "^^ch^^emist", "stoma^^ch^^", "^^ch^^ess"], answer: 3, why: "In 'chess', ch is /tʃ/. In 'chorus', 'chemist' and 'stomach', ch is /k/." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        { q: "Life in the countryside was much ______ than it is now.", options: ["slow", "slower", "slowest", "more slowly"], answer: 1, why: "After 'was' we need an adjective, and 'than' shows a comparative: slower. 'More slowly' is an adverb." },
        { q: "The more you learn about your family's history, the ______ you understand your traditions.", options: ["best", "well", "better", "more good"], answer: 2, why: "The pattern is 'the + comparative …, the + comparative …'. The comparative of 'well' is 'better'." },
        { q: "Grandad drives ______ than my dad does.", options: ["carefully", "more careful", "more carefully", "most carefully"], answer: 2, why: "We compare how someone drives, so we need the comparative adverb: more carefully." },
        { q: "A country's old buildings, songs and crafts are part of its cultural ______.", options: ["heritage", "generation", "fashion", "festival"], answer: 0, why: "'Cultural heritage' is a collocation: the traditions and skills a group has had for a long time." },
        { q: "Leo: \"I think festivals were more fun in the past.\" – Mia: \"______\"", options: ["Yes, please.", "That's very kind of you.", "Congratulations!", "I'm not so sure. They're just different now."], answer: 3, why: "Leo gives an opinion, so Mia answers with her own opinion. The other answers reply to an offer, a kind act or good news." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "No festival in our town is as colourful as the lantern festival.",
          options: ["The lantern festival is the most colourful festival in our town.", "The lantern festival is less colourful than other festivals in our town.", "Other festivals in our town are more colourful than the lantern festival.", "The lantern festival is as colourful as other festivals in our town."],
          answer: 0,
          why: "'No … is as colourful as X' means X is more colourful than all the others, so X is the most colourful.",
        },
        {
          q: "My grandfather cooks better than my grandmother.",
          options: ["My grandmother cooks as well as my grandfather.", "My grandmother doesn't cook as well as my grandfather.", "My grandfather doesn't cook as well as my grandmother.", "My grandmother cooks better than my grandfather."],
          answer: 1,
          why: "If A cooks better than B, then B doesn't cook as well as A. 'Well' is the adverb; 'better' is its comparative.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the paragraph.",
      passage: {
        paras: [
          "In the village of Thornley, people still celebrate the end of the harvest with a festival that is more than two hundred years old.",
          "a. After the parade, everyone shares a big meal in the village square.",
          "b. First, the children decorate a cart with flowers and corn.",
          "c. Then they pull it through the streets while a band plays folk music.",
        ],
      },
      items: [
        { q: "Choose the best order of the sentences a–c.", options: ["a – b – c", "c – a – b", "b – c – a", "b – a – c"], answer: 2, why: "'First' starts the steps (b). 'It' in c refers to the cart in b, and pulling the cart through the streets is the parade that a mentions." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the paragraph.",
      passage: {
        paras: [
          "Many teenagers say they find it hard to talk to their grandparents.",
          "a. As a result, conversations often end quickly, and both sides feel misunderstood.",
          "b. One reason is that the two generations use very different words and technology.",
          "c. However, simple activities such as cooking or gardening together can close this gap.",
        ],
      },
      items: [
        { q: "Choose the best order of the sentences a–c.", options: ["b – a – c", "a – c – b", "c – b – a", "b – c – a"], answer: 0, why: "First the reason (b), then the result (a, 'As a result'), then a solution that contrasts with the problem (c, 'However')." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice F: Sentence insertion",
      instruction: "Read the passage and choose the sentence or phrase that best fits each numbered gap.",
      passage: {
        title: "A museum of childhood",
        paras: [
          "Last month, Millbrook Museum opened a new exhibition called \"Playtime Then and Now\". (12) ______ On one side of the hall, visitors can see wooden toys, marbles and skipping ropes from the 1950s. On the other side, there are game consoles, tablets and robot kits.",
          "Many older visitors stop for a long time in front of the old toys. (13) ______ \"We made most of our toys ourselves,\" says Mr Fletcher, 78, who visited with his grandson. \"They were simpler than today's games, but we played with them for hours.\"",
          "Younger visitors, on the other hand, are often surprised. (14) ______ Ten-year-old Sam tried a wooden spinning top for the first time. \"It's harder than it looks,\" he laughed, \"but it's more fun than I expected.\"",
          "The museum hopes the exhibition will bring different generations together. (15) ______ So far, more than three thousand families have visited, and the museum has decided to keep the exhibition open until the end of the year.",
        ],
      },
      items: [
        {
          q: "",
          options: ["The museum is closed on Mondays and public holidays.", "Most children today prefer to play outside rather than indoors.", "Unfortunately, none of the old toys has survived.", "It compares the toys children played with seventy years ago with the ones they use today."],
          answer: 3,
          why: "The next sentences describe old toys on one side and modern toys on the other, so the gap must introduce this comparison.",
        },
        {
          q: "",
          options: ["For them, the display brings back happy memories of their own childhood.", "For them, the new robot kits are the most interesting part.", "They usually leave quickly because the toys look boring.", "They often complain that the tickets are too expensive."],
          answer: 0,
          why: "Older visitors 'stop for a long time' at the old toys, and Mr Fletcher remembers his childhood, so the display brings back memories.",
        },
        {
          q: "",
          options: ["They already know how to play every traditional game.", "Some of them have never played a game that does not need a battery or a screen.", "Most of them visit the museum without their families.", "They think the old toys are more modern than their own."],
          answer: 1,
          why: "Children are 'surprised', and Sam tries a spinning top 'for the first time', so the gap explains that toys without screens are new to them.",
        },
        {
          q: "",
          options: ["Children under twelve are not allowed to enter the hall.", "The museum plans to sell all the old toys next month.", "In a special area, families can play together with copies of the old toys.", "However, very few people have shown any interest in it."],
          answer: 2,
          why: "Playing together explains how the exhibition brings generations together; the other options contradict 'families' and 'three thousand families have visited'.",
        },
      ],
    },
  ],

  vnTip: "Với dạng sắp xếp câu, hãy tìm từ nối và đại từ: câu có \"First\", \"Then\", \"As a result\", \"However\" cho biết thứ tự; câu có \"it / they / this\" phải đứng sau câu chứa danh từ mà nó thay thế. Với dạng điền câu vào đoạn văn, đọc cả câu trước và câu sau chỗ trống, rồi loại các phương án mâu thuẫn với nội dung.",
};
