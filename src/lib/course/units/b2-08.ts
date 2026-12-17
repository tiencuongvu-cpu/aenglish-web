/** B2 Unit 8, "A smaller world". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_08: CourseUnit = {
  level: "B2",
  no: 8,
  code: "B2-08",
  title: "A smaller world",
  theme: "Globalisation and culture",
  topic: "culture",
  ielts: "Writing Task 2: discuss both views and give your own opinion",
  goals: [
    "read an article with several points of view on globalisation and match opinions to people",
    "use wish and if only to talk about present situations, past regrets and things you want others to change",
    "follow a debate and note the main arguments on each side",
    "use stress and falling intonation to sound sincere when you express regret",
    "talk about a tradition that fewer people practise today",
    "write a report on a table and a discussion essay that presents both views",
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
    lead: "Global brands, foreign food and online entertainment have reached every corner of Vietnam. Are local traditions disappearing, or simply changing?",
    paras: [
      "On a single block in Hà Nội's Tây Hồ district, you can eat Korean barbecue, Italian pizza and Japanese ramen, then finish with bubble tea from Taiwan. Squeezed between them is a small phở shop with plastic stools on the pavement, which the Nguyễn family has run since 1985. For many visitors, the block is a perfect picture of a smaller world: one in which films, food, music and fashion cross borders faster than ever before.",
      "Nguyễn Đức Minh, the founder's grandson, sees globalisation as an opportunity. After studying hospitality in Melbourne, he came home in 2019 and added an English menu, a website and a vegetarian version of the family recipe. About forty per cent of his customers are now foreign residents or tourists. \"My grandmother thought nobody outside Vietnam would understand our phở,\" he says. \"I wish she could see the queue on a Sunday morning.\" For Minh, contact with other cultures has made him more proud of his own, not less.",
      "Not everyone shares his optimism. In Hội An, Trương Thị Thu has made silk lanterns by hand for thirty-five years. Today, many of the lanterns sold in the old town's tourist shops are made in factories, some of them abroad, and cost a third of the price of hers. Neither of her children wanted to learn the craft; both now work for international companies in Hồ Chí Minh City. \"I wish my children were interested, but they grew up with phones and foreign films,\" she says. \"If only I had taught them when they were small. Now they have no time.\"",
      "Researchers point out that this kind of worry is not new. \"Culture has never stood still,\" says Dr Phan Minh Tâm, who studies popular culture at a university in Hà Nội. \"Many things we now call traditional were once new, and some were even foreign. Musical instruments, styles of clothing and favourite dishes have travelled along trade routes for centuries. What is different today is the speed. Changes that once took a hundred years now happen in ten.\"",
      "Language is one area where that speed is clearly visible. Young people in Vietnamese cities mix English words into their conversation without thinking, and global platforms mean that a teenager in Cần Thơ may follow the same singers as one in Seoul or São Paulo. Dr Tâm is less worried about Vietnamese, which has around a hundred million speakers, than about the languages of some smaller ethnic groups in the mountains, a few of which are now spoken mainly by older people. \"I wish we had recorded more of these languages fifty years ago,\" he says. \"Every time one disappears, a whole way of seeing the world goes with it.\"",
      "Yet globalisation can also carry local culture outwards. In recent years, several young Vietnamese musicians have mixed traditional folk singing with electronic beats, and their songs have reached millions of listeners abroad. Dr Tâm calls this \"the local becoming global\". Some of these musicians admit that they had never listened to folk music seriously until foreign fans started asking about it online.",
      "Back in Hội An, Mrs Thu has found an unexpected way forward. Last year, a travel company asked her to run lantern-making workshops for visitors, and the classes are now fully booked most weekends. Some of her students are young Vietnamese from the big cities. \"They tell me they wish they had more time for things like this,\" she says. \"I tell them they don't need more time. They just need to start.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the reading? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "The Nguyễn family's phở shop opened before the foreign restaurants on the same block.", answer: "NOT GIVEN" },
          { q: "Minh studied in Australia before returning to Vietnam.", answer: "TRUE" },
          { q: "Factory-made lanterns cost more than Mrs Thu's lanterns.", answer: "FALSE" },
          { q: "Both of Mrs Thu's children work for international companies.", answer: "TRUE" },
          { q: "Dr Tâm thinks Vietnamese is in danger of disappearing.", answer: "FALSE" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Matching opinions to people",
        instruction: "Who expresses each opinion? Choose the correct person. You may choose a person more than once.",
        items: [
          { q: "Meeting other cultures can make people value their own culture more.", options: ["Nguyễn Đức Minh", "Trương Thị Thu", "Dr Phan Minh Tâm"], answer: 0 },
          { q: "Cultural change happens much faster now than in the past.", options: ["Nguyễn Đức Minh", "Trương Thị Thu", "Dr Phan Minh Tâm"], answer: 2 },
          { q: "People do not need extra time to learn a traditional skill; they need to begin.", options: ["Nguyễn Đức Minh", "Trương Thị Thu", "Dr Phan Minh Tâm"], answer: 1 },
          { q: "When a language is lost, a way of understanding the world is lost too.", options: ["Nguyễn Đức Minh", "Trương Thị Thu", "Dr Phan Minh Tâm"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary of paragraphs F and G. Choose NO MORE THAN TWO WORDS from the reading for each answer.",
        items: [
          "Some young musicians have combined folk singing with [[electronic beats]].",
          "Some of them only started to take folk music seriously when [[foreign fans]] asked about it online.",
          "Mrs Thu now runs lantern-making workshops for a [[travel company]].",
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
      ["by hand", "phrase", "made by a person, not a machine", "These baskets are woven by hand in a village near Huế."],
      ["craft", "noun", "a traditional skill of making things with your hands", "Pottery is one of the oldest crafts in Bát Tràng."],
      ["stand still", "phrase", "stay the same, not change or develop", "Technology never stands still; there is always a new phone."],
      ["trade route", "noun", "a road or sea path used by merchants to carry goods", "Hội An grew rich because it was on an important trade route."],
      ["visible", "adjective", "easy to see or notice", "The effects of tourism are clearly visible in the old town."],
      ["ethnic group", "noun", "a group of people who share a culture, language or history", "Vietnam officially recognises fifty-four ethnic groups."],
      ["platform", "noun", "a website or app where people share content", "The video was shared on several platforms within hours."],
      ["pass down", "phrasal verb", "teach or give something to younger people in the family", "The recipe has been passed down for four generations."],
      ["compete with", "verb", "try to be more successful than someone or something", "Small shops find it hard to compete with online sellers."],
      ["under pressure", "phrase", "facing difficulties or forces that may cause change or harm", "Many small farms are under pressure from rising costs."],
      ["fully booked", "adjective", "with no places or seats left", "The hotel is fully booked for the Tết holiday."],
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
        ["I can't do it", "wish + could", "I wish I could cook phở."],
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
          "Mrs Thu wishes her children (learn) [[had learnt|had learned|'d learnt|'d learned]] the craft when they were young.",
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
      "Hằng": "female, Vietnamese, student chairing the debate, clear and formal",
      "Khánh": "male, Vietnamese, student debater, serious and passionate",
      Sophie: "female, Australian, exchange student, relaxed and confident",
    },
    script: [
      ["Hằng", "Good evening, and welcome to the final of the university debating competition. Tonight's motion is: this house believes that global culture is destroying local traditions. Speaking for the motion is Khánh, from the Faculty of Economics, and speaking against it is Sophie, an exchange student from Australia who's studying Vietnamese here. Each speaker has three minutes. Khánh, please begin."],
      ["Khánh", "Thank you. Let me start with a simple question. How many people here could sing a traditional lullaby from their own province? Hands up. Yes, I thought so. Very few. My grandmother knew dozens of songs, and I wish I'd asked her to teach me when she was younger."],
      ["Khánh", "Now, global culture isn't evil, but it's enormous. A small local festival simply can't compete with a streaming platform that spends billions on advertising. In my home town in Nam Định, the old market used to sell handmade baskets and cloth. Today, about seventy per cent of the stalls sell cheap imported goods. When young people only see global products, local skills stop being passed down. If only our schools taught more local history and crafts, things might be different. I'm not asking us to close our doors to the world. I'm asking us to notice what we're losing before it's gone."],
      ["Hằng", "Thank you, Khánh. Sophie, your reply, please."],
      ["Sophie", "Thanks. Well, I agree with Khánh that some traditions are under pressure, but I don't think destroying is the right word. Traditions have always changed. When I first came to Vietnam two years ago, I expected everything to be either very traditional or very Western. What I actually found was a mixture: a café playing folk songs over electronic music, a fashion designer using hand-woven fabric from the north-west in modern jackets. That's not destruction. That's creativity."],
      ["Sophie", "And honestly, I wish people would stop saying that young people don't care about tradition. My Vietnamese classmates spend hours online learning about their own history, and they share what they find with millions of people. Global platforms gave them that audience. Twenty years ago, a village festival might have been seen by two hundred people. Today, a short video of it can be watched by two million."],
      ["Sophie", "So my argument is this. Global culture is a tool. It can wash away local traditions, or it can carry them further than ever before. It depends on how we use it."],
      ["Hằng", "Thank you both. We now have time for one question from the audience before the second round."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Listen once. Choose the correct answer, A, B or C.",
        items: [
          { q: "Why does Khánh mention his grandmother?", options: ["to describe her job at the market", "to show how traditional knowledge is being lost", "to explain why he moved to Hà Nội"], answer: 1 },
          { q: "What surprised Sophie when she first came to Vietnam?", options: ["how traditional everything was", "how Western the cities were", "how old and new were mixed together"], answer: 2 },
          { q: "What is Sophie's main argument?", options: ["Global culture can either harm or help traditions.", "Young people are not interested in traditions.", "Every local festival should be filmed and shared online."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Sentence completion",
        instruction: "Listen again. Complete the sentences. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        items: [
          "Sophie is an exchange student from [[Australia]].",
          "Each speaker has [[three minutes|3 minutes]] for the opening speech.",
          "Khánh's home town is in [[Nam Định]].",
          "About [[seventy|70]] per cent of the stalls in the market now sell imported goods.",
          "Khánh wishes schools taught more local [[history]] and crafts.",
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
          { q: "I wish I could speak Vietnamese better.", options: ["I + could", "could + better", "wish + Vietnamese"], answer: 2 },
          { q: "If only we lived closer.", options: ["If + we", "only + closer", "we + lived"], answer: 1 },
          { q: "I wish I hadn't sold it.", options: ["wish + sold", "I + it", "I + hadn't"], answer: 0 },
          { q: "I wish we'd recorded her songs.", options: ["we'd + her", "I + we'd", "wish + songs"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What is your favourite traditional festival? Why?",
      "Do you prefer Vietnamese food or food from other countries?",
      "Do you listen to music in other languages?",
      "Would you like to live in another country one day?",
    ],
    card: {
      cue: "Describe a traditional skill or custom in your country that fewer people practise today.",
      points: ["what it is", "who used to practise it and how", "why fewer people practise it now"],
      explain: "and explain how you feel about this.",
    },
    notes: [
      "wrapping bánh chưng before Tết",
      "grandparents' house in Thái Bình; dong leaves, 10 hours on a wood fire",
      "now: busy people, small flats, supermarkets",
      "my family stopped 5 years ago",
      "sad; wish I'd paid attention; ask grandmother to teach me",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about wrapping bánh chưng, the square sticky rice cakes that Vietnamese families make before Tết, the Lunar New Year.\n\nWhen I was small, my whole extended family used to gather at my grandparents' house in Thái Bình about a week before Tết. The adults soaked the rice and the green beans overnight, and the next day everyone sat on a big mat on the floor, wrapping the cakes in dong leaves and tying them with bamboo string. Then the cakes were boiled in a huge pot over a wood fire for about ten hours, and the children were allowed to stay up late to watch it.\n\nThese days, fewer families do this, especially in big cities like Hà Nội. People are busy, flats are small, and honestly, you can buy very good bánh chưng in any supermarket. My own family stopped making them about five years ago, after my grandparents moved in with my uncle.\n\nI have to say, I feel quite sad about it. I wish I had paid more attention when my grandmother was showing us how to fold the leaves, because now I'm not sure I could do it on my own. If only we lived closer to each other, we could still do it together every year. And sometimes I wish people wouldn't think of it as just food, because for me it was really about the family being together.\n\nSo this year, I'm actually planning to ask my grandmother to teach me properly, and maybe start the tradition again with my cousins.",
    },
    part3: [
      "Why do you think young people are often more interested in international culture than local culture?",
      "Should governments spend money on protecting traditional crafts and festivals?",
      "Do you think the world will have one global culture in the future?",
    ],
    phrases: [
      "When I was small, my family used to …",
      "These days, fewer families …",
      "I have to say, I feel quite sad about it.",
      "I wish I had …",
      "If only we …, we could …",
      "So this year, I'm actually planning to …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the percentage of people in four age groups in the city of Northport who did three activities at least once a week in 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "People who did each activity at least once a week, Northport, 2025 (% of each age group)",
          head: ["Age group", "Watched foreign films or series", "Listened to foreign music", "Ate at an international restaurant"],
          rows: [
            ["15–24", "82", "88", "45"],
            ["25–39", "70", "64", "52"],
            ["40–59", "48", "35", "30"],
            ["60 and over", "22", "12", "10"],
          ],
        },
        target: "at least 150 words (model: about 185)",
        plan: [
          { role: "Intro", idea: "Say what the table shows, in your own words", develop: ["the percentage of people who did … → the proportion of people who …"] },
          { role: "Overview", idea: "Two main features", develop: ["younger groups much more likely; figures fall with age (one exception)", "restaurants: least common in every group"] },
          { role: "Body 1", idea: "The two younger groups", develop: ["15–24: music 88%, films 82%, restaurants 45%", "25–39: films 70%, music 64%, restaurants 52% (highest)"] },
          { role: "Body 2", idea: "The two older groups", develop: ["40–59: 48%, 35%, 30%", "60+: 22%, 12%, 10% (lowest)"] },
        ],
        model:
          "The table shows the proportion of people in four age groups in Northport who watched foreign films or series, listened to foreign music and ate at international restaurants at least once a week in 2025.\n\nOverall, younger people were far more likely to take part in all three activities, and the figures generally fell with age. Of the three activities, eating at international restaurants was the least common in every age group.\n\nAmong 15- to 24-year-olds, foreign music was the most popular activity, at 88%, followed closely by foreign films or series, at 82%. In the 25–39 group, films and series came first (70%), while music fell to 64%. Interestingly, this group had the highest rate of eating at international restaurants, at 52%, compared with 45% of the youngest group.\n\nFor people aged 40 to 59, the figures were considerably lower: 48% for films, 35% for music and 30% for restaurants. The oldest group recorded the lowest figures of all, with only 22% watching foreign films, 12% listening to foreign music and just 10% eating at international restaurants.",
        trap: "With a table of twelve numbers, do not list every figure in order. Group the information (younger / older groups), point out the exception (restaurants: 25–39 higher than 15–24), and compare.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (discuss both views)",
        task: 2,
        prompt:
          "Some people believe that the spread of international culture brings people from different countries closer together. Others think that it is causing local traditions to disappear. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "at least 250 words (model: about 285)",
        plan: [
          { role: "Introduction", idea: "Paraphrase both views; say where you stand", develop: ["both have some truth; benefits outweigh the risks if communities protect their heritage"] },
          { role: "Body 1", idea: "View A: traditions are disappearing", develop: ["huge advertising budgets", "craft villages without young apprentices", "lost knowledge is hard to recover"] },
          { role: "Body 2", idea: "View B: people come closer together", develop: ["curiosity, less suspicion", "culture travels both ways: folk + modern music"] },
          { role: "Body 3 + Conclusion", idea: "Your opinion; restate", develop: ["the enemy is neglect, not global culture", "schools and governments", "traditions can find new audiences"] },
        ],
        model:
          "Thanks to the internet, cheap travel and international trade, people almost everywhere now watch the same films and follow the same brands. Some see this shared culture as a force that brings nations together, while others fear that it is wiping out local traditions. Both views contain some truth, but I believe the benefits outweigh the risks, as long as communities actively protect their own heritage.\n\nOn the one hand, there are good reasons to worry. Global entertainment companies have enormous advertising budgets, and local festivals, crafts and music cannot easily compete with them. When young people spend most of their free time on international platforms, they may lose interest in the songs and skills of their grandparents. In Vietnam, for example, many craft villages struggle to find young apprentices, and once such knowledge is lost, it is almost impossible to recover.\n\nOn the other hand, shared culture can create real understanding between people. A teenager in Hà Nội who loves Korean dramas, or a student in London who learns to cook phở, is likely to feel more curious and less suspicious about other countries. Moreover, culture does not only travel in one direction. Vietnamese musicians who mix folk melodies with modern styles can now reach listeners all over the world, which gives young people at home a new reason to value their own traditions.\n\nIn my opinion, global culture is not the enemy of local culture; neglect is. If schools teach local history and crafts, and if governments support traditional artists, people can enjoy international films and food while still knowing who they are.\n\nIn conclusion, the spread of international culture brings both opportunities and threats, but with the right support, local traditions can not only survive but also find new audiences.",
        trap: "\"Discuss both views\" means a full paragraph for EACH view, and your own opinion as well. Say where you stand in the introduction, and make sure the conclusion says the same thing.",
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
    phrases: ["a perfect picture of a smaller world", "cross borders faster than ever before", "sees globalisation as an opportunity", "made silk lanterns by hand", "travelled along trade routes for centuries", "clearly visible", "fully booked most weekends", "close our doors to the world"],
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
