/** A2 Unit 10, "Wild world". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_10: CourseUnit = {
  level: "A2",
  no: 10,
  code: "A2-10",
  title: "Wild world",
  theme: "Animals and nature",
  topic: "nature",
  ielts: "Reading starter: True / False / Not Given",
  goals: [
    "read a leaflet for a nature park and find key information",
    "answer True / False / Not Given questions for the first time",
    "give advice with should and shouldn't",
    "use too and enough to talk about problems",
    "understand a park ranger's talk before a walk, and say /l/ and /n/ clearly at the end of words",
    "talk about a place in nature, and write an email with advice and a short description of an animal",
  ],

  warmup: {
    intro: "Work with a partner. Think about animals and the countryside.",
    questions: [
      "What wild animals live in Vietnam?",
      "When did you last go to the countryside or a park? What did you see?",
      "What should people NOT do in a forest?",
    ],
  },

  reading: {
    title: "Welcome to Mây Trắng Nature Park",
    lead: "A leaflet for visitors to a forest park in the hills of Ninh Bình.",
    paras: [
      "Mây Trắng Nature Park is a large forest in the hills, two hours from Hà Nội. More than 300 kinds of birds live here, and you can also see monkeys, deer, butterflies and many rare plants. The oldest tree in the park is about 800 years old.",
      "There are four walking paths. The Lake Path is short and flat, so it is good for families with young children. The Cave Path is 12 kilometres long and very steep. It is too difficult for small children, and it is not safe enough after rain. You should start it before nine o'clock in the morning.",
      "Please help us to protect the animals. You shouldn't feed the monkeys, because our food can make them ill. You should walk quietly and stay on the paths. Don't pick the flowers, and take all your rubbish home with you. There aren't enough bins in the forest, and plastic is dangerous for wild animals.",
      "When should you visit? The best months are March, April, October and November. In summer, it is often too hot for long walks. In January, it is sometimes not warm enough for butterflies, so you won't see many. But every April, thousands of them fly through the valley.",
      "Tickets cost 60,000 dong for adults and 30,000 dong for children. You can stay the night in a small wooden house near the lake, but you should book early. For more information, visit our office at the main gate.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Who is the leaflet for?", options: ["people who work in the park", "visitors to the park", "children at school"], answer: 1 },
          { q: "Why shouldn't visitors feed the monkeys?", options: ["The food can make the monkeys ill.", "The monkeys are dangerous.", "The food is too expensive."], answer: 0 },
          { q: "When is the best time to visit?", options: ["in summer", "in January", "in spring or autumn"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading starter: True / False / Not Given",
        instruction:
          "Do these sentences agree with the leaflet? Write TRUE if the sentence agrees with the text, FALSE if the text says the opposite, or NOT GIVEN if the text does not say.",
        items: [
          { q: "The park is two hours from Hà Nội.", answer: "TRUE" },
          { q: "The Cave Path is a good walk for young children.", answer: "FALSE" },
          { q: "The monkeys in the park sometimes take food from visitors' bags.", answer: "NOT GIVEN" },
          { q: "There are a lot of bins along the paths.", answer: "FALSE" },
          { q: "The wooden houses near the lake are expensive.", answer: "NOT GIVEN" },
          { q: "In April, you can see thousands of butterflies.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Find the facts",
        instruction: "Complete the sentences. Use NO MORE THAN TWO WORDS AND/OR A NUMBER from the text.",
        items: [
          "More than [[300]] kinds of birds live in the park.",
          "The Cave Path is [[12|twelve]] kilometres long.",
          "A child's ticket costs [[30,000|30000]] dong.",
          "Visitors can stay the night in a small [[wooden house]] near the lake.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["forest", "noun", "a large area with a lot of trees", "We got lost in the forest, but a farmer helped us."],
      ["hill", "noun", "high land, smaller than a mountain", "Our village is at the bottom of a green hill."],
      ["path", "noun", "a narrow way for people to walk on", "Follow the path to the river."],
      ["steep", "adj", "going up or down very quickly, so it is hard to climb", "The road to the temple is very steep."],
      ["rare", "adj", "not common; there are not many of them", "This bird is very rare. There are only a few left."],
      ["protect", "verb", "keep someone or something safe", "Sun cream protects your skin."],
      ["feed", "verb (fed, fed)", "give food to a person or an animal", "My grandmother feeds the chickens every morning."],
      ["wild", "adj", "living in nature, not with people", "Wild elephants still live in some parts of Đắk Lắk."],
      ["rubbish", "noun (uncountable)", "things you throw away because you don't need them", "Please put your rubbish in the bin."],
      ["valley", "noun", "low land between hills or mountains", "There are rice fields all along the valley."],
    ],
    vn: "\"feed\" (cho ăn) khác \"food\" (thức ăn); quá khứ của \"feed\" là \"fed\". \"rubbish\" là danh từ không đếm được: nói \"a lot of rubbish\", không nói \"rubbishes\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "Monkeys, deer and other [[wild]] animals live in this forest.",
          "Please don't [[feed]] the fish in the lake.",
          "There was a lot of [[rubbish]] on the beach after the festival.",
          "Some [[rare]] plants grow only in this forest.",
          "We must [[protect]] the animals that live near the river.",
          "We walked along a narrow [[path]] through the trees.",
        ],
      },
    ],
  },

  grammar: {
    title: "should / shouldn't; too and enough",
    notice: "Find these in the leaflet: You should start it before nine o'clock. / You shouldn't feed the monkeys. / It is too difficult for small children. / It is not safe enough after rain. / There aren't enough bins in the forest. Which sentences give advice? Which sentences talk about a problem?",
    rules: [
      ["should + verb (no to)", "You should walk quietly and stay on the paths", "Advice: it is a good idea."],
      ["shouldn't + verb", "You shouldn't feed the monkeys", "Advice: it is a bad idea."],
      ["too + adjective (+ for someone)", "It is too difficult for small children", "More than is OK. This is a problem."],
      ["(not) + adjective + enough", "it is not safe enough after rain", "enough comes AFTER an adjective."],
      ["enough + noun", "There aren't enough bins in the forest", "enough comes BEFORE a noun."],
    ],
    vn: "Tiếng Việt dùng \"quá\" cho cả \"too\" và \"very\", nên người học hay nói \"The park is too beautiful\" khi muốn khen. \"too\" luôn có nghĩa là có vấn đề; khen thì dùng \"very\" hoặc \"really\". \"enough\" đứng SAU tính từ: \"old enough\", không nói \"enough old\".",
    trap: [
      { wrong: "You should to wear good shoes.", right: "You should wear good shoes.", why: "After should, use the verb without to." },
      { wrong: "The water is enough warm for swimming.", right: "The water is warm enough for swimming.", why: "enough goes after an adjective." },
      { wrong: "This forest is too beautiful!", right: "This forest is very beautiful!", why: "too means more than we want, so it shows a problem. For a good thing, use very or really." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "It's going to rain. You ___ take an umbrella.", options: ["should", "shouldn't", "should to"], answer: 0 },
          { q: "You ___ swim in this lake. The water is very deep.", options: ["should", "shouldn't", "enough"], answer: 1 },
          { q: "My brother is only five. He isn't ___ to climb this hill.", options: ["enough old", "too old", "old enough"], answer: 2 },
          { q: "This bag is ___ heavy. I can't carry it.", options: ["too", "enough", "very enough"], answer: 0 },
          { q: "We haven't got ___ water for a long walk.", options: ["too", "enough", "very"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. too or enough?",
        instruction: "Complete the sentences with too or enough and the word in brackets.",
        items: [
          "The tea is (hot) [[too hot]] to drink. Wait a minute.",
          "Is the river (clean) [[clean enough]] to swim in?",
          "There aren't (chairs) [[enough chairs]] for everyone.",
          "This path is (steep) [[too steep]] for my grandmother.",
          "He can't reach the top shelf. He isn't (tall) [[tall enough]].",
        ],
      },
      {
        kind: "gaps",
        title: "C. should or shouldn't?",
        instruction: "Write should or shouldn't.",
        items: [
          "You [[shouldn't|should not]] leave rubbish in the forest.",
          "Visitors [[should]] bring warm clothes in winter.",
          "We [[shouldn't|should not]] make loud noises near the birds.",
          "You [[should]] check the weather before a long walk.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "You should to stay on the path.", answer: "You should stay on the path." },
          { q: "The water isn't enough clean to drink.", answer: "The water isn't clean enough to drink." },
          { q: "The view from the hill is too beautiful. I love it!", answer: "The view from the hill is very beautiful. I love it!" },
        ],
      },
    ],
  },

  listening: {
    title: "Before the walk",
    context: "You will hear a park ranger at Mây Trắng Nature Park. He talks to two students, Lily and Leo, before a school walk.",
    speakers: {
      Ranger: "male, Vietnamese accent, park ranger, friendly and clear",
      Lily: "female, Vietnamese teenager, curious",
      "Leo": "male, Vietnamese teenager, a bit nervous",
    },
    script: [
      ["Ranger", "Good morning, everyone! My name's Kevin, and I'm a ranger here. Welcome to the park."],
      ["Lily", "Good morning! What does a ranger do?"],
      ["Ranger", "Well, I look after the forest and the animals, and I help visitors. Today we're going to walk the Lake Path. It's about three kilometres, so it isn't too long."],
      ["Leo", "Will we see any animals?"],
      ["Ranger", "I hope so! Early in the morning, you can often see deer near the lake. They come down from the hill to drink. But they're very shy, so you should be quiet."],
      ["Lily", "What about monkeys?"],
      ["Ranger", "The monkeys usually stay high in the trees, so look up, not down! And if you see a snake, don't touch it. Just walk away slowly."],
      ["Leo", "A snake? Are they dangerous?"],
      ["Ranger", "Most of them aren't, but you shouldn't go near them. Now, has everyone got enough water?"],
      ["Lily", "I've only got a small bottle."],
      ["Ranger", "That's OK. There's a tap at the visitor centre, next to the main gate. You can fill your bottle there."],
      ["Leo", "How long is the walk?"],
      ["Ranger", "About two hours. We'll stop at the lake for lunch at half past eleven. Oh, and one more thing. Please don't leave anything in the forest, not even a banana skin. Wild animals shouldn't eat our food."],
      ["Lily", "OK!"],
      ["Ranger", "Right. Let's go!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "What is Kevin's job?", options: ["teacher", "park ranger", "bus driver"], answer: 1 },
          { q: "Why should the students be quiet?", options: ["The monkeys are sleeping.", "Other visitors are reading.", "The deer are shy."], answer: 2 },
          { q: "What should you do if you see a snake?", options: ["walk away slowly", "take a photo", "touch it gently"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Today's walk: the [[Lake]] Path",
          "Length: about [[three|3]] kilometres",
          "Best time to see deer: early in the [[morning]]",
          "Monkeys: usually high in the [[trees]]",
          "Water tap: at the visitor centre, next to the main [[gate]]",
          "Lunch at the lake: [[half past eleven|11.30|11:30]]",
        ],
      },
    ],
  },

  pron: {
    title: "/l/ and /n/ at the end of words",
    explain: [
      "Many English words end in /l/ or /n/: hill, animal, careful / green, rain, mountain. If you change or drop the last sound, the word can change: fill and fin, file and fine, well and when.",
      "For /n/, the tip of your tongue touches the top of your mouth just behind your teeth, and the air goes out through your nose.",
      "For /l/ at the end of a word, the tip of your tongue touches the same place, but the air goes out at the sides of your tongue. Hold the tongue there for a moment.",
    ],
    drill: [
      "hill, wall, animal, careful",
      "green, rain, garden, mountain",
      "fill / fin, file / fine, well / when, bell / Ben",
      "Be careful on the hill.",
      "It's a fine day for a walk in the green hills.",
      "Fill your bottle at the main gate.",
      "The wild animals feel safe in the forest.",
    ],
    vn: "Người Việt hay đọc /l/ cuối thành /n/ hoặc bỏ hẳn (\"hill\" nghe như \"hin\"). Với /l/ cuối, đầu lưỡi chạm lợi trên và giữ lại một chút; với /n/, hơi đi ra đằng mũi.",
    practice: [
      {
        kind: "choice",
        title: "/l/ or /n/?",
        instruction: "Choose the word that makes sense. Then say the sentence aloud with a clear /l/ or /n/ at the end.",
        items: [
          { q: "Please ___ the bottle with water.", options: ["fill", "fin"], answer: 0 },
          { q: "A fish uses its ___ to swim.", options: ["fill", "fin"], answer: 1 },
          { q: "I'm ___, thanks. I'm not ill.", options: ["fine", "file"], answer: 0 },
          { q: "Save the ___ on your computer.", options: ["fine", "file"], answer: 1 },
          { q: "___ are you going to the park?", options: ["When", "Well"], answer: 0 },
          { q: "She plays the piano very ___.", options: ["when", "well"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you like animals? Why or why not?",
      "Do you have a pet?",
      "Do you like spending time in the countryside?",
      "What is the most beautiful place in nature that you know?",
    ],
    card: {
      cue: "Describe a place in nature that you visited.",
      points: ["where it is", "when you went there and who you went with", "what you saw and did there"],
      explain: "and explain how you felt there.",
    },
    notes: ["Ba Bể Lake, Bắc Kạn", "last summer, my class, 2 days", "boat trip, big cave, birds, small fish", "noon: too hot to walk, sat under trees", "felt calm + happy; want to go back"],
    model: {
      band: "around Band 4",
      text:
        "I want to talk about Ba Bể Lake. It is in Bắc Kạn province, in the north of Vietnam. I went there last summer with my class, and we stayed for two days.\n\nOn the first day, we took a boat on the lake and we went into a big cave. It was dark and a little bit scary, but very interesting. We saw many birds and some small fish in the water. At lunchtime it was too hot to walk, so we sat under the trees and talked.\n\nI felt very calm and happy there, because it was quiet and the air was clean. I think everyone should visit this place. I want to go back with my family.",
    },
    part3: [
      "Should children learn about animals at school? Why?",
      "What can people do to protect nature?",
      "Do you think it is a good idea to keep wild animals in a zoo?",
    ],
    phrases: [
      "I want to talk about …",
      "It is in … province, in the … of Vietnam.",
      "I went there … with …",
      "It was too … to …, so we …",
      "I felt … because …",
      "I think everyone should …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email",
        task: 2,
        prompt:
          "Last weekend you visited a nature park. Write an email to your friend Rosie. Tell Rosie where you went and what you saw, and give one or two pieces of advice for a visit.",
        target: "60–80 words",
        plan: [
          { role: "Opening", idea: "Where you went and who with", develop: ["Last weekend I went to …", "It was amazing!"] },
          { role: "What you saw", idea: "Two things", develop: ["We walked … and saw …"] },
          { role: "Advice", idea: "Two pieces of advice with reasons", develop: ["You should … because …", "too hot / not enough …"] },
          { role: "Close", idea: "Friendly ending", develop: ["See you soon,"] },
        ],
        model:
          "Hi Rosie,\n\nLast weekend I went to Mây Trắng Nature Park with my family. It was amazing! We walked the Lake Path and saw two deer and lots of colourful butterflies.\n\nYou should go there in spring, because in summer it's too hot for long walks. You should also take enough water, because there aren't any shops in the forest. And don't forget good shoes!\n\nSee you soon,\nTara",
        trap: "Don't write \"should to\". Write \"You should go\", \"You shouldn't forget\".",
      },
      {
        label: "Writing 2 · Description",
        task: 2,
        prompt:
          "Your class is making a nature book. Write a description of an animal that you like. Say what it looks like, where it lives and what it eats, and give one piece of advice to people.",
        target: "60–80 words",
        plan: [
          { role: "Opening", idea: "Name the animal", develop: ["My favourite animal is …"] },
          { role: "Looks", idea: "Size, colour, special parts", develop: ["big and strong, grey skin, long horns"] },
          { role: "Life", idea: "Where it lives and what it eats", develop: ["in the countryside, near rice fields", "grass and other plants"] },
          { role: "Advice", idea: "One piece of advice", develop: ["you shouldn't …"] },
        ],
        model:
          "My favourite animal is the water buffalo. It is big and strong, with grey skin and long, curved horns. Buffaloes live in the countryside, near rice fields and rivers. They eat grass and other plants. When the weather is too hot, they lie in the water for hours. Farmers in Vietnam work with buffaloes, and children often ride on their backs. Buffaloes are usually calm, but you shouldn't stand too close behind them!",
        trap: "Use too only for a problem. \"The buffalo is too beautiful\" is wrong. Write \"very beautiful\".",
      },
    ],
  },

  study: {
    grammar: [
      ["should + verb", "You should start it before nine o'clock in the morning", "advice: a good idea"],
      ["shouldn't + verb", "You shouldn't feed the monkeys", "advice: a bad idea"],
      ["too + adjective", "It is too difficult for small children", "more than is OK: a problem"],
      ["not enough + noun", "There aren't enough bins in the forest", "enough comes before a noun"],
    ],
    vocab: [
      ["forest", "a large area with a lot of trees"],
      ["steep", "very hard to walk up"],
      ["rare", "not common"],
      ["protect", "keep safe"],
      ["feed", "give food to a person or an animal"],
      ["rubbish", "things you throw away"],
    ],
    phrases: ["rare plants", "protect the animals", "walk quietly", "stay on the paths", "take all your rubbish home", "stay the night", "book early", "look after the forest"],
    sentences: [
      "Please help us to protect the animals.",
      "You should walk quietly and stay on the paths.",
      "Wild animals shouldn't eat our food.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "You [[should]] wear a hat. The sun is very strong today.",
        "This coffee is [[too]] sweet. I can't drink it.",
        "Is your sister old [[enough]] to walk the Cave Path?",
        "Please don't leave [[rubbish]] on the beach.",
        "We must [[protect]] rare animals and plants.",
        "The path up the hill is very [[steep]], so walk slowly.",
      ],
    },
  ],

  vnTip: "Khi làm bài True / False / Not Given: FALSE là bài đọc nói NGƯỢC lại; NOT GIVEN là bài đọc KHÔNG nhắc đến. Đừng dùng hiểu biết riêng của bạn. Gạch chân từ khoá trong câu hỏi, rồi tìm từ giống hoặc cùng nghĩa trong bài.",
};
