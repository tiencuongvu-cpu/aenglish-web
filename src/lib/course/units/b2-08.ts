/** B2 Unit 8, "A smaller world". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_08: CourseUnit = {
  level: "B2",
  no: 8,
  code: "B2-08",
  title: "A smaller world",
  theme: "Globalisation and culture",
  topic: "culture",
  ielts: "B2 First Writing: essay and article; B2 First Speaking: long turn and collaborative task",
  goals: [
    "read an article with several points of view on globalisation and match opinions to people",
    "use wish and if only to talk about present situations, past regrets and things you want others to change",
    "follow a debate and note the main arguments on each side",
    "use stress and falling intonation to sound sincere when you express regret",
    "compare photographs of food culture, and discuss with a partner how traditions can be kept alive (B2 First Speaking)",
    "write a B2 First essay on globalisation and an article about a tradition worth keeping",
  ],

  warmup: {
    intro: "Work in pairs. Look at what you are wearing, eating and listening to this week.",
    questions: [
      "Which of these things come from other countries?",
      "Which traditions from your family or your hometown do you still follow?",
      "Is there a tradition you wish you knew more about?",
    ],
  },

  reading: {
    title: "One street, many worlds",
    lead: "Global brands, foreign food and online entertainment have reached every corner of Britain. Are local traditions disappearing, or simply changing?",
    paras: [
      "On a single block in London's Richmond district, you can eat Korean barbecue, Italian pizza and Japanese ramen, then finish with bubble tea from Taiwan. Squeezed between them is a small fish and chip shop with a queue on the pavement, which the Smith family has run since 1985. For many visitors, the block is a perfect picture of a smaller world: one in which films, food, music and fashion cross borders faster than ever before.",
      "Max Smith, the founder's grandson, sees globalisation as an opportunity. After studying hospitality in Melbourne, he came home in 2019 and added a website, a gluten-free menu and a vegetarian version of the family recipe. About forty per cent of his customers are now tourists or people from Britain's many ethnic groups who live nearby. \"My grandmother thought nobody outside Britain would understand our fish and chips,\" he says. \"I wish she could see the queue on a Sunday morning.\" For Max, contact with other cultures has made him more proud of his own, not less.",
      "Not everyone shares his optimism. In Bath, Kate Morris has made glass lanterns by hand for thirty-five years. Today, many of the lanterns sold in the old town's tourist shops are made in factories, some of them abroad, and cost a third of the price of hers. Neither of her children wanted to learn the craft; both now work for international companies in Glasgow. \"I wish my children were interested, but they grew up with phones and foreign films,\" she says. \"If only I had taught them when they were small. Now they have no time.\"",
      "Researchers point out that this kind of worry is not new. \"Culture has never stood still,\" says Dr Alex Parker, who studies popular culture at a university in London. \"Many things we now call traditional were once new, and some were even foreign. Musical instruments, styles of clothing and favourite dishes have travelled along trade routes for centuries. What is different today is the speed. Changes that once took a hundred years now happen in ten.\"",
      "Language is one area where that speed is clearly visible. Young people in British cities mix American slang and words from other languages into their conversation without thinking, and global platforms mean that a teenager in Peterborough may follow the same singers as one in Seoul or São Paulo. Dr Parker is less worried about English, which has hundreds of millions of speakers, than about some of Britain's smaller languages, such as Scottish Gaelic, a few of which are now spoken mainly by older people. \"I wish we had recorded more of these languages fifty years ago,\" he says. \"Every time one disappears, a whole way of seeing the world goes with it.\"",
      "Yet globalisation can also carry local culture outwards. In recent years, several young Scottish and Irish musicians have mixed traditional folk singing with electronic beats, and their songs have reached millions of listeners abroad. Dr Parker calls this \"the local becoming global\". Some of these musicians admit that they had never listened to folk music seriously until foreign fans started asking about it online.",
      "Back in Bath, Mrs Morris has found an unexpected way forward. Last year, a travel company asked her to run lantern-making workshops for visitors, and the classes are now fully booked most weekends. Some of her students are young people from the big cities. \"They tell me they wish they had more time for things like this,\" she says. \"I tell them they don't need more time. They just need to start.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "match",
        title: "B2 First Reading Part 7: Multiple matching",
        instruction: "For questions 1–6, choose from the paragraphs (A–G). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        items: [
          {
            q: "In which paragraph does the writer describe someone changing a family business for foreign customers?",
            answer: 1,
          },
          {
            q: "mention cheaper copies of a handmade product?",
            answer: 2,
          },
          {
            q: "report an expert's view that cultures have always borrowed from each other?",
            answer: 3,
          },
          {
            q: "say which languages an expert is most concerned about?",
            answer: 4,
          },
          {
            q: "describe local traditions becoming popular in other countries?",
            answer: 5,
          },
          {
            q: "describe a craftswoman finding a new way to pass on her skills?",
            answer: 6,
          },
        ],
      },
      {
        kind: "choice",
        title: "Reading skills: Matching opinions to people",
        instruction: "Who expresses each opinion? Choose the correct person. You may choose a person more than once.",
        items: [
          { q: "Meeting other cultures can make people value their own culture more.", options: ["Max Smith", "Kate Morris", "Dr Alex Parker"], answer: 0 },
          { q: "Cultural change happens much faster now than in the past.", options: ["Max Smith", "Kate Morris", "Dr Alex Parker"], answer: 2 },
          { q: "People do not need extra time to learn a traditional skill; they need to begin.", options: ["Max Smith", "Kate Morris", "Dr Alex Parker"], answer: 1 },
          { q: "When a language is lost, a way of understanding the world is lost too.", options: ["Max Smith", "Kate Morris", "Dr Alex Parker"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary of paragraphs F and G. Choose NO MORE THAN TWO WORDS from the reading for each answer.",
        items: [
          "Some young musicians have combined folk singing with [[electronic beats]].",
          "Some of them only started to take folk music seriously when [[foreign fans]] asked about it online.",
          "Mrs Morris now runs lantern-making workshops for a [[travel company]].",
          "Her classes are [[fully booked]] most weekends.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["cross borders", "phrase", "move from one country to another", "Online games easily cross borders: players in ten countries can play together."],
      ["globalisation", "noun", "the process by which countries, businesses and cultures become more connected", "Globalisation has made it easier to buy products from anywhere."],
      ["optimism", "noun", "the feeling that good things will happen", "Despite the bad news, she spoke with real optimism."],
      ["by hand", "phrase", "made by a person, not a machine", "These baskets are woven by hand in a village near York."],
      ["craft", "noun", "a traditional skill of making things with your hands", "Pottery is one of the oldest crafts in Stoke-on-Trent."],
      ["stand still", "phrase", "stay the same, not change or develop", "Technology never stands still; there is always a new phone."],
      ["trade route", "noun", "a road or sea path used by merchants to carry goods", "Bath grew rich because it was on an important trade route."],
      ["visible", "adjective", "easy to see or notice", "The effects of tourism are clearly visible in the old town."],
      ["ethnic group", "noun", "a group of people who share a culture, language or history", "Britain is home to people from hundreds of ethnic groups."],
      ["platform", "noun", "a website or app where people share content", "The video was shared on several platforms within hours."],
      ["pass down", "phrasal verb", "teach or give something to younger people in the family", "The recipe has been passed down for four generations."],
      ["compete with", "verb", "try to be more successful than someone or something", "Small shops find it hard to compete with online sellers."],
      ["under pressure", "phrase", "facing difficulties or forces that may cause change or harm", "Many small farms are under pressure from rising costs."],
      ["fully booked", "adjective", "with no places or seats left", "The hotel is fully booked for the Christmas holiday."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "My grandmother [[passed down]] her love of folk songs to all her grandchildren.",
          "Small local cinemas cannot [[compete with]] big international chains.",
          "These scarves are made [[by hand]], so each one is slightly different.",
          "The cooking class was [[fully booked]], so we joined the one on Sunday.",
          "Traditional craft villages are [[under pressure]] from cheap factory goods.",
          "Music and fashion now [[cross borders]] in a matter of hours.",
        ],
      },
    ],
  },

  grammar: {
    title: "wish and if only",
    notice: "Find these sentences in the reading. Which ones are about the present and which are about the past? What tense comes after wish? I wish she could see the queue on a Sunday morning. / I wish my children were interested. / If only I had taught them when they were small. / I wish we had recorded more of these languages fifty years ago.",
    rules: [
      ["wish + past simple (present situation)", "I wish my children were interested", "You want the present to be different. The past form does not mean past time. Use were for all persons in careful English."],
      ["wish + could (ability or possibility)", "I wish she could see the queue on a Sunday morning.", "You would like someone to be able to do something, but they can't."],
      ["wish + past perfect (past regret)", "I wish we had recorded more of these languages fifty years ago", "You are sorry about something that happened, or didn't happen, in the past."],
      ["wish + would (wanting others to change)", "I wish people would stop saying that young people don't care about tradition.", "You are annoyed and want another person (or the world) to change. Not used about yourself: I wish I would… ✗"],
      ["if only (a stronger wish)", "If only I had taught them when they were small.", "The same forms as wish, but with stronger feeling. Often said alone, with an exclamation mark in writing."],
    ],
    signals: {
      head: ["Feeling", "Form", "Example"],
      rows: [
        ["I'm not happy about the present", "wish / if only + past simple", "I wish I lived closer."],
        ["I can't do it", "wish + could", "I wish I could make a proper roast dinner."],
        ["I regret the past", "wish / if only + past perfect", "I wish I'd listened."],
        ["I want you / them to change", "wish + would", "I wish they'd turn the music down."],
      ],
    },
    vn: "\"Ước gì\" trong tiếng Việt không đổi thì, nên người học hay viết \"I wish I have more time\" hoặc \"I wish I didn't go\". Nhớ lùi một thì: hiện tại → quá khứ đơn (I wish I had more time), quá khứ → quá khứ hoàn thành (I wish I hadn't gone).",
    trap: [
      { wrong: "I wish I have more free time.", right: "I wish I had more free time.", why: "For a present situation, use the past simple after wish." },
      { wrong: "I wish I didn't eat so much last night.", right: "I wish I hadn't eaten so much last night.", why: "For a past regret, use the past perfect after wish." },
      { wrong: "I wish I would speak Japanese.", right: "I wish I could speak Japanese.", why: "Do not use would about yourself. For ability, use could." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "I wish I ___ how to make lanterns like my grandmother.", options: ["know", "knew", "had known"], answer: 1 },
          { q: "If only we ___ the tickets earlier. Now the show is fully booked.", options: ["had bought", "bought", "would buy"], answer: 0 },
          { q: "I wish my neighbours ___ playing loud music at midnight.", options: ["stopped", "had stopped", "would stop"], answer: 2 },
          { q: "She wishes she ___ speak Korean, so she could understand the dramas.", options: ["can", "could", "would"], answer: 1 },
          { q: "I wish I ___ so rude to him yesterday.", options: ["hadn't been", "wasn't", "wouldn't be"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the verbs in the correct form",
        instruction: "Use the verbs in brackets after wish or if only.",
        items: [
          "I wish I (live) [[lived]] nearer to my grandparents.",
          "If only I (listen) [[had listened|'d listened]] to my teacher's advice before the exam.",
          "My brother wishes he (can) [[could]] travel abroad more often.",
          "I wish it (be) [[were|was]] not so expensive to fly to Europe.",
          "Mrs Morris wishes her children (learn) [[had learnt|had learned|'d learnt|'d learned]] the craft when they were young.",
        ],
      },
      {
        kind: "open",
        title: "C. Make a wish",
        instruction: "Write a sentence with wish or if only for each situation.",
        items: [
          { q: "You can't play a traditional instrument.", answer: "I wish I could play a traditional instrument." },
          { q: "You didn't take any photos of your grandparents' old house before it was sold.", answer: "I wish I had taken some photos of my grandparents' old house. / If only I had taken some photos…" },
          { q: "Your friend always checks her phone while you are talking.", answer: "I wish she would stop checking her phone while I'm talking." },
          { q: "You don't have enough money to visit Japan.", answer: "I wish I had enough money to visit Japan." },
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I wish I would be taller.", answer: "I wish I were / was taller." },
          { q: "If only I have studied harder last year.", answer: "If only I had studied harder last year." },
          { q: "I wish you will visit us more often.", answer: "I wish you would visit us more often." },
        ],
      },
    ],
  },

  listening: {
    title: "The debate: is global culture destroying local traditions?",
    context: "You will hear the opening speeches in a university debate. The chair introduces the topic, then one student speaks for the motion and one speaks against it.",
    speakers: {
      "Jane": "female, student chairing the debate, clear and formal",
      "Kevin": "male, student debater, serious and passionate",
      Sophie: "female, Australian, exchange student, relaxed and confident",
    },
    script: [
      ["Jane", "Good evening, and welcome to the final of the university debating competition. Tonight's motion is: this house believes that global culture is destroying local traditions. Speaking for the motion is Kevin, from the Faculty of Economics, and speaking against it is Sophie, an exchange student from Australia who's studying history here. Each speaker has three minutes. Kevin, please begin."],
      ["Kevin", "Thank you. Let me start with a simple question. How many people here could sing a traditional lullaby from their own county? Hands up. Yes, I thought so. Very few. My grandmother knew dozens of songs, and I wish I'd asked her to teach me when she was younger."],
      ["Kevin", "Now, global culture isn't evil, but it's enormous. A small local festival simply can't compete with a streaming platform that spends billions on advertising. In my home town in Leicester, the old market used to sell handmade baskets and cloth. Today, about seventy per cent of the stalls sell cheap imported goods. When young people only see global products, local skills stop being passed down. If only our schools taught more local history and crafts, things might be different. I'm not asking us to close our doors to the world. I'm asking us to notice what we're losing before it's gone."],
      ["Jane", "Thank you, Kevin. Sophie, your reply, please."],
      ["Sophie", "Thanks. Well, I agree with Kevin that some traditions are under pressure, but I don't think destroying is the right word. Traditions have always changed. When I first came to Britain two years ago, I expected everything to be either very traditional or very Western. What I actually found was a mixture: a café playing folk songs over electronic music, a fashion designer using hand-woven fabric from the Scottish islands in modern jackets. That's not destruction. That's creativity."],
      ["Sophie", "And honestly, I wish people would stop saying that young people don't care about tradition. My British classmates spend hours online learning about their own history, and they share what they find with millions of people. Global platforms gave them that audience. Twenty years ago, a village festival might have been seen by two hundred people. Today, a short video of it can be watched by two million."],
      ["Sophie", "So my argument is this. Global culture is a tool. It can wash away local traditions, or it can carry them further than ever before. It depends on how we use it."],
      ["Jane", "Thank you both. We now have time for one question from the audience before the second round."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B2 First Listening Part 4: Multiple choice",
        instruction: "For each question, choose the best answer (A, B or C).",
        items: [
          { q: "Why does Kevin mention his grandmother?", options: ["to describe her job at the market", "to show how traditional knowledge is being lost", "to explain why he moved to London"], answer: 1 },
          { q: "What surprised Sophie when she first came to Britain?", options: ["how traditional everything was", "how Western the cities were", "how old and new were mixed together"], answer: 2 },
          { q: "What is Sophie's main argument?", options: ["Global culture can either harm or help traditions.", "Young people are not interested in traditions.", "Every local festival should be filmed and shared online."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B2 First Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence. Write ONE WORD AND/OR A NUMBER, or a short phrase, as you hear it.",
        items: [
          "Sophie is an exchange student from [[Australia]].",
          "Each speaker has [[three minutes|3 minutes]] for the opening speech.",
          "Kevin's home town is in [[Leicester]].",
          "About [[seventy|70]] per cent of the stalls in the market now sell imported goods.",
          "Kevin wishes schools taught more local [[history]] and crafts.",
          "A fashion designer uses [[hand-woven fabric]] in modern jackets.",
          "Today, a short video of a village festival can be watched by [[two million|2 million]] people.",
        ],
      },
    ],
  },

  pron: {
    title: "Intonation for regret",
    explain: [
      "When we express regret, we usually speak a little more slowly and lower. We stress wish or only and the main content word, and the voice falls slowly at the end: I WISH I'd LISTENED. / If ONly I'd KNOWN.",
      "A flat or rising voice can sound as if you don't really mean it. A clear, slow fall sounds sincere.",
      "I'd is usually short and unstressed: /aɪd/. Do not drop the /d/, or I'd listened sounds like I listened, which is a different tense.",
    ],
    drill: [
      "I WISH I'd LISTENED to her.",
      "If ONly I'd KNOWN.",
      "I WISH I could SPEAK it.",
      "If ONly we LIVED closer.",
      "I WISH I hadn't SAID that.",
      "I WISH we'd RECORDED more songs.",
      "If ONly I'd ASKED her sooner.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Find the stressed words",
        instruction: "Say each sentence aloud as a sincere regret. Which two words carry the strongest stress?",
        items: [
          { q: "I wish I'd listened to my grandmother.", options: ["I + to", "wish + grandmother", "I'd + my"], answer: 1 },
          { q: "If only I'd known.", options: ["only + known", "If + I'd", "I'd + known"], answer: 0 },
          { q: "I wish I could speak Spanish better.", options: ["I + could", "could + better", "wish + Spanish"], answer: 2 },
          { q: "If only we lived closer.", options: ["If + we", "only + closer", "we + lived"], answer: 1 },
          { q: "I wish I hadn't sold it.", options: ["wish + sold", "I + it", "I + hadn't"], answer: 0 },
          { q: "I wish we'd recorded her songs.", options: ["we'd + her", "I + we'd", "wish + songs"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    exam: "B2 First",
    part1: [
      "What is your favourite traditional festival? Why?",
      "Do you prefer food from your own country or food from other countries?",
      "Do you listen to music in other languages?",
      "Would you like to live in another country one day?",
    ],
    pictures: [
      "A grandmother is teaching her granddaughter to make traditional rice cakes in a kitchen. The girl is concentrating hard.",
      "A group of young people are queuing outside a new international fast-food restaurant on opening day, taking photos with their phones.",
    ],
    longTurn: {
      task: "Your photographs show people enjoying different kinds of food culture. Compare the photographs, and say why the people might be enjoying these experiences.",
      question: "Why might the people be enjoying these experiences?",
      partner: "Do you prefer traditional food or international food? Why?",
    },
    collab: {
      task: "Here are some ways of keeping traditions alive, and a question for you to discuss.",
      question: "How well might these things help to keep traditions alive?",
      prompts: ["teaching them at school", "festivals and celebrations", "videos on social media", "museums", "families passing them down"],
      decide: "Which way would be most effective for young people?",
    },
    model: {
      band: "B2 First: a strong answer (Grade A)",
      text:
        "Both photographs are about food, but they show two very different kinds of experience. In the first, a grandmother is teaching her granddaughter to make rice cakes, while the second shows young people queuing outside a new fast-food restaurant.\n\nThe girl is probably enjoying learning a skill that's been passed down in her family for generations. It's also a special moment with her grandmother. I imagine one day she'll wish she had more time with her, so these moments really matter.\n\nThe young people in the second picture are enjoying something new and exciting. Opening day is a kind of event, and they're taking photos to share online, so being part of it is probably more important to them than the food itself.\n\nPersonally, I think the first experience is more meaningful. If only more young people learnt these recipes before they disappeared!",
    },
    part4: [
      "Why do you think young people are often more interested in international culture than local culture?",
      "Should governments spend money on protecting traditional crafts and festivals?",
      "Do you think the world will have one global culture in the future?",
    ],
    phrases: [
      "a skill that's been passed down for generations",
      "one day she'll wish she had …",
      "being part of it is more important than …",
      "If only more young people …",
      "I wish we had …",
      "That's a fair point.",
      "Shall we think about … next?",
      "So, which one shall we choose?",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B2 First Part 1 (essay)",
        task: 2,
        prompt:
          "In your English class you have been talking about globalisation. Now, your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and giving reasons for your point of view.\n\nIs international culture causing local traditions to disappear?\n\nNotes. Write about:",
        notes: ["films, music and food from abroad", "how young people spend their free time", "your own idea"],
        target: "Write your essay in 140–190 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Some traditions are under pressure, but not disappearing", develop: [] },
          { role: "Note 1", idea: "Films, music, food from abroad", develop: ["Korean dramas, burgers, pop music everywhere"] },
          { role: "Note 2", idea: "Young people's free time", develop: ["games and phones instead of folk games and crafts"] },
          { role: "Own idea", idea: "Social media can also spread traditions", develop: ["young creators share recipes and music"] },
          { role: "Conclusion", idea: "Traditions change; they need effort to survive", develop: [] },
        ],
        model:
          "Today, people all over the world watch the same films and eat the same fast food. While some traditions are certainly under pressure, I do not believe they are disappearing.\n\nIt is true that international culture is everywhere. In my city, teenagers listen to Korean pop music and queue for burgers, and many of them know more about Hollywood films than about our own history.\n\nFree time has also changed. Young people now spend hours on their phones instead of playing traditional games or learning crafts from their grandparents. I sometimes wish I had learnt more of these skills myself.\n\nHowever, the same technology that spreads international culture can protect local traditions. Young video makers are sharing traditional recipes and folk songs online, and some of these videos are watched by millions of people, including foreigners.\n\nIn conclusion, traditions are not disappearing, but they are changing. If we want to keep them, families and schools need to make the effort to pass them on.",
        trap: "Do not list everything you know about globalisation. Each paragraph answers the question with one idea and one example.",
      },
      {
        label: "Writing 2 · B2 First Part 2 (article)",
        task: 2,
        prompt:
          "You see this announcement in an international student magazine.\n\nArticles wanted: A tradition worth keeping\nTell us about a tradition from your country that you think young people should keep. What is it, why does it matter, and what could be done to keep it alive?\n\nWrite your article.",
        target: "Write your answer in 140–190 words in an appropriate style.",
        plan: [
          { role: "Title", idea: "Short and lively", develop: ["Why we still need Christmas dinner"] },
          { role: "Opening", idea: "Question to the reader", develop: [] },
          { role: "The tradition", idea: "What it is", develop: ["a long family dinner on Christmas Day"] },
          { role: "Why it matters", idea: "Family ties, wish", develop: ["I wish I had listened more to my grandfather's stories"] },
          { role: "How to keep it", idea: "Ideas", develop: ["phones away; record stories"] },
        ],
        model:
          "Why we still need Christmas dinner\n\nWhat do you do on Christmas Day? In Britain, the answer used to be simple: the whole family sat round one table for a long dinner, followed by far too many mince pies and cups of tea.\n\nThese days, many young people would rather stay in their rooms or go travelling. I understand why. The day can be tiring, and older relatives always ask the same questions about exams and marriage!\n\nHowever, I believe this tradition is worth keeping. It is often the only time in the year when the whole family is together, and it is when the older generation tells the family stories. My grandfather died two years ago, and I wish I had listened more carefully to his stories while I had the chance.\n\nSo how can we keep the tradition alive? Put your phone away for a few hours, ask your grandparents about their childhood, and perhaps record their answers. If only I had done that, I would still have his voice today.",
      },
    ],
  },

  study: {
    grammar: [
      ["wish + past simple: a present situation", "I wish my children were interested", "were for all persons in careful English"],
      ["wish + past perfect: a past regret", "I wish we had recorded more of these languages fifty years ago", "you can't change it now"],
      ["if only + past perfect: a strong regret", "If only I had taught them when they were small.", "if only = wish, with stronger feeling"],
      ["wish + would: wanting others to change", "I wish people would stop saying that young people don't care about tradition.", "never about yourself"],
    ],
    vocab: [
      ["cross borders", "move from one country to another"],
      ["optimism", "the feeling that good things will happen"],
      ["craft", "a traditional skill of making things by hand"],
      ["stand still", "stay the same and not change"],
      ["pass down", "teach or give something to younger people"],
      ["under pressure", "facing forces that may cause change or harm"],
    ],
    phrases: ["a perfect picture of a smaller world", "cross borders faster than ever before", "sees globalisation as an opportunity", "made glass lanterns by hand", "travelled along trade routes for centuries", "clearly visible", "fully booked most weekends", "close our doors to the world"],
    sentences: [
      "Culture has never stood still.",
      "Every time one disappears, a whole way of seeing the world goes with it.",
      "I'm asking us to notice what we're losing before it's gone.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "I wish I [[knew|had]] more about my family's history.",
        "If only I [[had]] asked my grandmother to teach me.",
        "I wish my brother [[would]] stop playing games all night.",
        "This recipe has been passed [[down]] from mother to daughter.",
        "Small shops find it hard to compete [[with]] global brands.",
        "The workshops are fully [[booked]] until the end of the month.",
      ],
    },
  ],

  vnTip: "Trong bài \"Discuss both views\", hãy viết đủ hai đoạn thân bài, mỗi đoạn cho một quan điểm, và nêu ý kiến riêng ngay từ mở bài. Khi nói về tiếc nuối, luyện câu \"I wish I'd…\" và \"If only…\" với giọng chậm, hạ dần ở cuối để nghe chân thành.",
};
