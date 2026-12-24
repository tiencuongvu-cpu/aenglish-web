/** A1 Unit 10, "Weather and seasons". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_10: CourseUnit = {
  level: "A1",
  no: 10,
  code: "A1-10",
  title: "Weather and seasons",
  theme: "Weather",
  topic: "nature",
  ielts: "Speaking Part 1 starter: talk about the weather and your favourite season",
  goals: [
    "read two holiday postcards and find facts about the weather",
    "use the present continuous to say what is happening now",
    "understand a simple radio weather report",
    "say the -ing ending /ɪŋ/ clearly",
    "talk about your favourite season for about one minute",
    "write a holiday postcard",
  ],

  warmup: {
    intro: "Work with a partner. Look out of the window.",
    questions: [
      "What's the weather like today?",
      "Which month is it now? Which season is it?",
      "Do you like hot weather or cold weather?",
    ],
  },

  reading: {
    title: "Postcards from two seasons",
    lead: "In January, Mia is on holiday in the mountains in the north. In June, her friend Laura is on holiday at the beach in the centre of Vietnam. Read their postcards.",
    paras: [
      "Hi Laura! I'm in Sa Pa with my family. It's winter here, and it's very cold. Today it's only five degrees, and it's foggy. I'm wearing two jumpers and a big coat!",
      "Right now, I'm sitting in a small café. My dad is drinking hot tea, and my little brother is eating grilled corn. It isn't raining, but the mountains are grey. See you soon! Mia",
      "Hi Mia! I'm on holiday in Đà Nẵng with my family. It's June, and it's summer, so it's very hot and sunny. It's thirty-four degrees today!",
      "I'm sitting on the beach under a big umbrella. My sister is swimming in the sea, and my parents are walking on the sand. In the evening, it's a little cooler. Love, Laura",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Where is Mia?", options: ["at the beach", "in the mountains", "in Hồ Chí Minh City"], answer: 1 },
          { q: "What is Mia's little brother doing?", options: ["eating corn", "drinking tea", "swimming"], answer: 0 },
          { q: "What is the weather like in Đà Nẵng?", options: ["cold and foggy", "rainy and windy", "hot and sunny"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the postcards again. Write TRUE or FALSE.",
        items: [
          { q: "Mia is on holiday in winter.", answer: "TRUE" },
          { q: "It's raining in Sa Pa.", answer: "FALSE" },
          { q: "Mia is wearing a T-shirt.", answer: "FALSE" },
          { q: "Laura's sister is swimming in the sea.", answer: "TRUE" },
          { q: "In Đà Nẵng, it's hotter in the evening.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write ONE WORD OR A NUMBER from the text.",
        items: [
          "In Sa Pa, it's only [[five|5]] degrees today.",
          "Mia is sitting in a small [[café|cafe]].",
          "In Đà Nẵng, it's [[thirty-four|34]] degrees today.",
          "Laura is sitting under a big [[umbrella]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["season", "noun", "one of the four parts of the year: spring, summer, autumn and winter", "Spring is a beautiful season in Hà Nội."],
      ["winter", "noun", "the coldest season of the year", "We wear coats in winter."],
      ["summer", "noun", "the hottest season of the year", "In summer, we often go to the beach."],
      ["degree", "noun", "we measure how hot or cold it is in degrees (°C)", "It's twenty degrees today."],
      ["foggy", "adj", "with a thick white cloud near the ground, so you can't see far", "Drive slowly. It's foggy this morning."],
      ["sunny", "adj", "with a lot of sun", "It's sunny, so let's go to the park."],
      ["windy", "adj", "with a lot of wind", "It's windy today. Hold your hat!"],
      ["cool", "adj", "a little cold, in a nice way", "The mornings are cool in autumn."],
      ["jumper", "noun", "a warm piece of clothing for the top of your body, often made of wool", "My grandma makes jumpers for us."],
      ["umbrella", "noun", "a thing you hold over your head when it rains", "Take an umbrella. It's raining."],
    ],
    vn: "Miền Bắc Việt Nam có bốn mùa: spring, summer, autumn, winter. Miền Nam chủ yếu có hai mùa: the dry season (mùa khô) và the rainy season (mùa mưa). Tên tháng luôn viết hoa chữ cái đầu: January, June (không viết january).",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "In [[winter]], it's cold in Hà Nội, so I wear a coat.",
          "It's thirty-five [[degrees]] today. It's very hot!",
          "Take your [[umbrella]]. It's raining.",
          "I can't see the road. It's very [[foggy]].",
          "Autumn is my favourite [[season]]. It's cool and dry.",
          "Put on a [[jumper]]. It's cold outside.",
        ],
      },
    ],
  },

  grammar: {
    title: "The present continuous: now",
    notice: "Find these sentences in the postcards. Are they about every day, or about NOW? \"I'm wearing two jumpers and a big coat!\" / \"My dad is drinking hot tea.\" / \"My sister is swimming in the sea.\"",
    rules: [
      ["I am ('m) + verb-ing", "I'm wearing two jumpers and a big coat!", "Something is happening now, at the moment of speaking."],
      ["he / she / it is ('s) + verb-ing", "My dad is drinking hot tea", "One other person or thing."],
      ["you / we / they are ('re) + verb-ing", "my parents are walking on the sand", "Two or more people."],
      ["Negative: 'm not / isn't / aren't + verb-ing", "It isn't raining", "It is not happening now."],
      ["Question: Am / Is / Are + subject + verb-ing?", "Is it raining?", "Short answers: Yes, it is. / No, it isn't."],
    ],
    signals: {
      head: ["Spelling of -ing", "Examples"],
      rows: [
        ["most verbs: + ing", "wear → wearing, drink → drinking, rain → raining"],
        ["verb ends in -e: drop the e + ing", "make → making, ride → riding"],
        ["short verb, one vowel + one consonant: double it + ing", "swim → swimming, sit → sitting, run → running"],
      ],
    },
    vn: "Tiếng Việt chỉ cần thêm \"đang\" trước động từ. Tiếng Anh cần CẢ HAI phần: am / is / are + động từ-ing. Người học hay quên \"is\": \"She swimming\" là sai, phải nói \"She is swimming\".",
    trap: [
      { wrong: "She swimming in the sea.", right: "She is swimming in the sea.", why: "You need am / is / are before the -ing verb." },
      { wrong: "Look! It rains.", right: "Look! It's raining.", why: "Something happening now needs the present continuous." },
      { wrong: "They are siting in the park.", right: "They are sitting in the park.", why: "sit has one vowel + one consonant, so double the t: sitting." },
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. am, is or are?",
        instruction: "Write am, is or are.",
        items: [
          "I [[am]] wearing a coat.",
          "It [[is]] raining in Hà Nội.",
          "My friends [[are]] playing football in the park.",
          "We [[are]] sitting in a café.",
          "Mum [[is]] cooking dinner.",
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the present continuous",
        instruction: "Use the present continuous of the verb in brackets.",
        items: [
          "Look! The children (swim) [[are swimming|'re swimming]] in the river.",
          "My dad (drive) [[is driving|'s driving]] to work.",
          "I (read) [[am reading|'m reading]] a book about Đà Lạt.",
          "It (not / rain) [[isn't raining|is not raining|'s not raining]] now.",
          "They (sit) [[are sitting|'re sitting]] under a tree.",
        ],
      },
      {
        kind: "choice",
        title: "C. Now or every day?",
        instruction: "Choose the correct answer.",
        items: [
          { q: "Look! It ___ outside.", options: ["is raining", "rains"], answer: 0 },
          { q: "In Hà Nội, it ___ a lot in summer.", options: ["rains", "is raining"], answer: 0 },
          { q: "Be quiet! The baby ___.", options: ["sleeps", "is sleeping"], answer: 1 },
          { q: "My mum ___ tea every morning.", options: ["is drinking", "drinks"], answer: 1 },
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "He wearing a jumper.", answer: "He is wearing a jumper." },
          { q: "We are siting on the beach.", answer: "We are sitting on the beach." },
          { q: "Is raining now?", answer: "Is it raining now?" },
        ],
      },
    ],
  },

  listening: {
    title: "The weather today",
    context: "You will hear a weather report on a morning radio show in November. The presenter talks to Jade, the weather reporter.",
    speakers: {
      Presenter: "radio presenter, man, British accent, clear and slow",
      "Jade": "weather reporter, young woman, Vietnamese accent, cheerful",
    },
    script: [
      ["Presenter", "Good morning! It's eight o'clock on Monday morning, and here's Jade with the weather. Hi, Jade."],
      ["Jade", "Hi, David. Well, it's November, and autumn is my favourite season! In Hà Nội, it's cool and dry this morning. It's twenty-two degrees."],
      ["Presenter", "Is it sunny?"],
      ["Jade", "Yes, it is. The sun is shining, and lots of people are walking around Hoàn Kiếm Lake."],
      ["Presenter", "Lovely. What about the mountains in the north?"],
      ["Jade", "It's cold in Sa Pa. It's only twelve degrees, and it's foggy. So wear a jumper!"],
      ["Presenter", "And in the south?"],
      ["Jade", "In Hồ Chí Minh City, it's hot. It's thirty-one degrees. Right now, it isn't raining, but take an umbrella. It often rains in the afternoon."],
      ["Presenter", "And what about the centre?"],
      ["Jade", "It's windy in Huế today, and it's raining a lot. Be careful on the roads!"],
      ["Presenter", "Thanks, Jade."],
      ["Jade", "You're welcome. Have a good day, everyone!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "What is Jade's favourite season?", options: ["summer", "winter", "autumn"], answer: 2 },
          { q: "What are people doing at Hoàn Kiếm Lake?", options: ["walking", "swimming", "running"], answer: 0 },
          { q: "Where is it raining now?", options: ["in Hà Nội", "in Huế", "in Hồ Chí Minh City"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the weather notes",
        instruction: "Listen again. Complete the notes. Write ONE WORD OR A NUMBER for each answer.",
        items: [
          "Month: [[November]]",
          "Hà Nội: cool and dry, [[22|twenty-two]] degrees",
          "Sa Pa: cold and [[foggy]], 12 degrees",
          "Hồ Chí Minh City: hot, [[31|thirty-one]] degrees",
          "Hồ Chí Minh City: take an [[umbrella]]",
          "Huế: [[windy]] and raining",
        ],
      },
    ],
  },

  pron: {
    title: "The -ing ending /ɪŋ/",
    explain: [
      "The -ing ending is one sound, /ɪŋ/. Don't add a hard /g/ or /k/ at the end, and don't drop it: swimming /ˈswɪmɪŋ/.",
      "To say /ŋ/, the back of your tongue touches the top of your mouth, and the air goes out through your nose.",
      "-ing adds one syllable: rain → rain-ing, swim → swim-ming.",
    ],
    drill: [
      "raining, shining, swimming",
      "I'm wearing a jumper.",
      "It's raining in Huế.",
      "The sun is shining.",
      "She's swimming in the sea.",
      "They're walking on the sand.",
      "What are you doing now?",
    ],
    vn: "Tiếng Việt có âm \"ng\" ở cuối chữ (mang, sông), nên bạn đã biết âm /ŋ/! Đừng thêm âm /k/ sau nó (\"swimmink\"), và đừng đọc \"-ing\" thành \"-inh\".",
    practice: [
      {
        kind: "choice",
        title: "How many syllables?",
        instruction: "Say each word aloud. How many syllables does it have?",
        items: [
          { q: "rain", options: ["1", "2", "3"], answer: 0 },
          { q: "raining", options: ["1", "2", "3"], answer: 1 },
          { q: "travelling", options: ["1", "2", "3"], answer: 2 },
          { q: "walk", options: ["1", "2", "3"], answer: 0 },
          { q: "shining", options: ["1", "2", "3"], answer: 1 },
          { q: "studying", options: ["1", "2", "3"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What's the weather like today?",
      "What's your favourite season? Why?",
      "What do you wear when it's cold?",
      "Do you like rainy days?",
    ],
    card: {
      cue: "Describe your favourite season.",
      points: ["when it is", "what the weather is like", "what you do in this season"],
      explain: "and say why you like it.",
    },
    notes: ["favourite: autumn in Hà Nội", "September to November", "cool, dry, often sunny, about 25 degrees", "walk around the lake, eat cốm", "now: autumn, wearing a light jacket"],
    model: {
      band: "A1 model",
      text:
        "My favourite season is autumn in Hà Nội. It's from September to November. In autumn, the weather is cool and dry, and it's often sunny. It's about twenty-five degrees. I like walking around the lake with my friends, and we eat cốm. It's a green rice snack. It's autumn now, and I'm wearing a light jacket today. I love autumn because it isn't too hot and it isn't too cold.",
    },
    part3: [
      "What is the weather like in Vietnam in summer?",
      "Do you like hot weather or cold weather? Why?",
      "What do people in your town do on rainy days?",
    ],
    phrases: [
      "My favourite season is …",
      "In winter / summer, it's …",
      "It's about … degrees.",
      "Right now, it's …",
      "I'm wearing …",
      "I love … because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing · A holiday postcard",
        task: 2,
        prompt:
          "You are on holiday in a place in Vietnam. Write a postcard to a friend. Say where you are, what the weather is like, and what you and your family are doing now.",
        target: "30–50 words",
        plan: [
          { role: "Hello", idea: "Start the postcard and say where you are", develop: ["Hi …!", "I'm in … with …"] },
          { role: "Weather", idea: "Say what the weather is like", develop: ["It's hot / cold / sunny / rainy.", "It's … degrees."] },
          { role: "Now", idea: "Say what people are doing now", develop: ["Right now, I'm …-ing", "My … is …-ing"] },
          { role: "End", idea: "Sign off", develop: ["See you soon!", "your name"] },
        ],
        model:
          "Hi Tony!\n\nI'm in Hội An with my family. It's July, and it's hot and sunny. It's thirty-three degrees! Right now, I'm sitting in a café near the river. My mum is buying lanterns, and my dad is taking photos.\n\nSee you soon!\nHannah",
        trap: "Don't forget am / is / are: \"My dad is taking photos\", not \"My dad taking photos\". Months start with a capital letter: July, not july.",
      },
    ],
  },

  study: {
    grammar: [
      ["I'm + verb-ing", "I'm wearing two jumpers and a big coat!", "something happening now"],
      ["he / she / it is + verb-ing", "My dad is drinking hot tea", "one person or thing, now"],
      ["they are + verb-ing", "my parents are walking on the sand", "two or more people, now"],
      ["isn't + verb-ing", "It isn't raining", "something not happening now"],
    ],
    vocab: [
      ["season", "spring, summer, autumn or winter"],
      ["degree", "how we measure hot and cold"],
      ["foggy", "with a thick white cloud near the ground"],
      ["windy", "with a lot of wind"],
      ["cool", "a little cold, in a nice way"],
      ["jumper", "a warm top, often made of wool"],
    ],
    phrases: ["very cold", "only five degrees", "hot and sunny", "cool and dry", "under a big umbrella", "take an umbrella", "a little cooler", "See you soon!"],
    sentences: ["It's winter here, and it's very cold.", "The sun is shining.", "Right now, I'm sitting in a small café."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Write one word in each gap.",
      items: [
        "Look! It's [[raining]]. Take an umbrella.",
        "My brother [[is]] playing football in the park now.",
        "In [[winter]], it's very cold in Sa Pa.",
        "We are [[sitting]] on the beach under a big umbrella.",
        "Spring, summer, autumn and winter are the four [[seasons]].",
        "I can't see the mountains. It's [[foggy]].",
      ],
    },
  ],

  vnTip: "Mỗi sáng, nhìn ra cửa sổ và nói 2 câu: một câu về thời tiết (It's sunny and hot.) và một câu về việc ai đó đang làm (My mum is making breakfast.). Nhớ đọc rõ âm /ŋ/ ở cuối -ing.",
};
