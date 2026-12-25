/** Grade 10 Entrance English: Review 2 (Units 7–12). Original material. */
import type { CourseCheck } from "../types";

export const G9_R2: CourseCheck = {
  level: "G9",
  kind: "review",
  code: "G9-R2",
  title: "Review 2: Units 7–12",
  covers: "Units 7–12",
  intro:
    "This review brings together the grammar, vocabulary and exam question types of Units 7–12: natural wonders of the world, tourism, World Englishes, Planet Earth, electronic devices and career choices. Read the passage and do the three language exercises. Then try the exam section in about 25 minutes: it has questions from all 12 parts of the paper, in the same order, so check your answers with the explanations.",

  reading: {
    title: "A Summer Underground",
    paras: [
      "Last summer, seventeen-year-old Daniel Brooks got a job that many teenagers would love: he worked as an assistant guide at the Glenmoor Caves, a natural wonder which attracts more than 200,000 visitors a year. The caves, whose walls shine with blue and green minerals, were formed by an underground river over millions of years.",
      "Daniel's first task was to learn the rules. \"On my first day, the head guide, Ms Harper, told me that the caves were extremely fragile,\" he says. \"She reminded me to stop visitors from touching the walls, because the oil on our hands can damage the minerals.\" Only twenty people are allowed into each cave at a time, and tickets must be booked online.",
      "Most of the visitors came from abroad, so Daniel used English all day. \"I met people from Brazil, Japan, Kenya and India, and each group had its own accent,\" he explains. \"At first, I found some accents hard to follow, but I soon realised that English is spoken in many different ways, and none of them is wrong.\"",
      "The park also uses technology to protect the caves. Sensors which measure the temperature and the air send data to the guides' tablets every few minutes. If the air became too warm, the guides would close the cave for an hour. \"Some people suggested building a lift to the deepest cave,\" Daniel says, \"but the scientists recommended that the park should keep the old paths, which do less harm.\"",
      "Although the job was demanding, Daniel enjoyed it so much that he has decided to study geology at university. \"I used to think a career in science meant working in a laboratory,\" he says. \"Now I know it can also mean protecting something that took millions of years to make.\"",
    ],
    tasks: [
      {
        kind: "choice",
        title: "A. Reading comprehension",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "The word \"fragile\" in paragraph 2 is OPPOSITE in meaning to ______.",
            options: ["delicate", "strong", "ancient", "beautiful"],
            answer: 1,
            why: "Something fragile is easily damaged, so the opposite is 'strong'. 'Delicate' is close in meaning, not opposite.",
          },
          {
            q: "The word \"its\" in paragraph 3 refers to ______.",
            options: ["English", "Daniel", "the cave", "each group"],
            answer: 3,
            why: "'Each group had its own accent': 'its' refers back to 'each group'.",
          },
          {
            q: "Which of the following is TRUE according to the passage?",
            options: [
              "Visitors can buy tickets at the entrance to the caves.",
              "A lift has been built to the deepest cave.",
              "Sensors send information to the guides' tablets.",
              "Daniel found every accent easy to understand.",
            ],
            answer: 2,
            why: "Paragraph 4: sensors 'send data to the guides' tablets every few minutes'. Tickets are booked online, the lift was only suggested and some accents were hard at first.",
          },
          {
            q: "What is the passage mainly about?",
            options: [
              "a teenager's summer job at a natural wonder and what he learnt",
              "how caves are formed by underground rivers",
              "why English accents are difficult to understand",
              "the rules for visiting national parks around the world",
            ],
            answer: 0,
            why: "The passage follows Daniel's job at the caves: the rules, the visitors, the technology and his career plans. The other options are only small parts of it.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "B. True or false?",
        instruction: "Read the passage again. Are these sentences TRUE or FALSE?",
        items: [
          { q: "The Glenmoor Caves were formed by an underground river.", answer: "TRUE" },
          { q: "Visitors are allowed to touch the walls of the caves.", answer: "FALSE" },
          { q: "Most of the visitors Daniel met came from other countries.", answer: "TRUE" },
          { q: "Daniel has decided to study tourism at university.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "C. Complete the sentences",
        instruction: "Complete the sentences with ONE word or a number from the passage.",
        items: [
          "The walls of the caves shine with blue and green [[minerals]].",
          "Only [[twenty]] people are allowed into each cave at a time.",
          "If the air became too warm, the guides would close the cave for an [[hour]].",
          "Daniel has decided to study [[geology]] at university.",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "1. Reported speech, relative pronouns, articles and the passive (Units 7–9)",
      instruction: "Choose the best answer.",
      items: [
        {
          q: "The guide asked us ______ we had ever seen a glacier before.",
          options: ["that", "if", "what", "did"],
          answer: 1,
          why: "A reported yes/no question uses 'if' or 'whether' and normal word order.",
        },
        {
          q: "Ms Harper reminded us ______ our tickets at the gate.",
          options: ["show", "showing", "to show", "that show"],
          answer: 2,
          why: "The pattern is 'remind someone to do something'.",
        },
        {
          q: "Emma asked me where ______.",
          options: ["I lived", "did I live", "do I live", "I live there"],
          answer: 0,
          why: "A reported wh-question uses statement word order (no 'did') and moves the tense back: where I lived.",
        },
        {
          q: "The tour guide ______ we met in Kyoto spoke four languages.",
          options: ["whose", "which", "where", "whom"],
          answer: 3,
          why: "'Whom' refers to a person who is the object of the verb (we met the guide). 'Which' is for things and 'whose' shows possession.",
        },
        {
          q: "That's the hotel ______ rooms all have a view of the sea.",
          options: ["which", "whose", "who", "where"],
          answer: 1,
          why: "'Whose' shows possession: the hotel's rooms. It is followed directly by a noun.",
        },
        {
          q: "______ Andes are the longest mountain range in the world.",
          options: ["A", "An", "The", "Some"],
          answer: 2,
          why: "We use 'the' with the names of mountain ranges: the Andes, the Alps.",
        },
        {
          q: "English ______ as an official language in more than fifty countries.",
          options: ["is used", "uses", "is using", "has used"],
          answer: 0,
          why: "English does not use anything; people use it. We need the present simple passive: is used.",
        },
        {
          q: "Many English words ______ from other languages hundreds of years ago.",
          options: ["borrowed", "have borrowed", "are borrowing", "were borrowed"],
          answer: 3,
          why: "'Hundreds of years ago' needs the past, and the words receive the action, so we use the past simple passive: were borrowed.",
        },
      ],
    },
    {
      kind: "gaps",
      title: "2. Word formation, relative clauses, devices and conditionals (Units 10–11)",
      instruction: "Complete the sentences. Use the correct form of the word in brackets. If there is no word in brackets, write one word.",
      items: [
        "Tigers are an (danger) [[endangered]] species, so they need our protection.",
        "The (destroy) [[destruction]] of rainforests affects the whole planet.",
        "It is (responsible) [[irresponsible]] to leave rubbish in a nature reserve.",
        "Mount Selby, [[which]] is the highest mountain in the region, is covered in snow all year.",
        "My cousin, [[whose]] father is a pilot, has visited thirty countries.",
        "My teacher recommended (read) [[reading]] long novels on an e-reader.",
        "If I (have) [[had]] a smartwatch, I would track how much I sleep.",
        "You won't get a good signal [[unless]] you stand near the window.",
      ],
    },
    {
      kind: "open",
      title: "3. Say it another way (Units 7–12)",
      instruction: "Rewrite the sentence so it means the same. Use the word or words in brackets.",
      items: [
        { q: "\"Please turn off your phones,\" the guide said to us. (asked)", answer: "The guide asked us to turn off our phones." },
        { q: "\"Have you visited the caves?\" Emma asked me. (if)", answer: "Emma asked me if I had visited the caves." },
        { q: "People speak English in many countries. (is)", answer: "English is spoken in many countries." },
        { q: "The Amazon is the largest rainforest in the world. It is home to millions of species. (which)", answer: "The Amazon, which is the largest rainforest in the world, is home to millions of species." },
        { q: "I don't have a laptop, so I can't do my project at home. (If)", answer: "If I had a laptop, I could do my project at home." },
        { q: "The phone was so expensive that I couldn't buy it. (such)", answer: "It was such an expensive phone that I couldn't buy it." },
      ],
    },
    {
      kind: "choice",
      title: "Exam section A: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "From Hobby to Career",
        paras: [
          "When Chloe Bennett was fourteen, she was given a small drone for her birthday. She spent every weekend filming the hills and lakes near her home, and she taught herself to edit the videos on her laptop. Her parents thought it was just a hobby, but Chloe had other ideas.",
          "Today, at twenty-three, she works for an environmental group which protects forests in the north of the country. Her drones take photos of areas that are difficult to reach on foot, so scientists can see where trees are being cut down illegally. \"The job is demanding,\" she says. \"I often travel for days, and the weather can be terrible. But I love knowing that my work helps the planet.\"",
          "Chloe's advice to students is simple: \"Don't ignore the things you enjoy. If you pursue a hobby seriously, it can open doors you never expected.\"",
        ],
      },
      items: [
        {
          q: "The word \"demanding\" in paragraph 2 is CLOSEST in meaning to ______.",
          options: ["boring", "needing a lot of effort", "relaxing", "badly paid"],
          answer: 1,
          why: "A demanding job needs a lot of time, energy and skill, as Chloe shows: long trips and terrible weather.",
        },
        {
          q: "The word \"which\" in paragraph 2 refers to ______.",
          options: ["a forest", "her drones", "the north of the country", "an environmental group"],
          answer: 3,
          why: "'An environmental group which protects forests': 'which' refers to the noun just before it, the group.",
        },
        {
          q: "Why do scientists use Chloe's photos?",
          options: [
            "to make films for television",
            "to see where trees are being cut down illegally",
            "to find the best places for hiking",
            "to check the weather before her trips",
          ],
          answer: 1,
          why: "Paragraph 2: the photos help scientists 'see where trees are being cut down illegally'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section B: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NATIONAL PARK: DRONES MAY ONLY BE FLOWN WITH A PERMIT FROM THE VISITOR CENTRE",
          options: [
            "Drones are not allowed in the park at all.",
            "You can buy a drone at the visitor centre.",
            "You need permission from the visitor centre before you fly a drone.",
            "Only staff at the visitor centre can fly drones.",
          ],
          answer: 2,
          why: "A permit is official permission, so you may fly a drone only after the visitor centre allows it.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "\"I'll send you the itinerary tomorrow,\" Mr Collins said to me.",
          options: [
            "Mr Collins told me that he would send me the itinerary the following day.",
            "Mr Collins told me that I would send him the itinerary the following day.",
            "Mr Collins said me that he will send me the itinerary tomorrow.",
            "Mr Collins asked me to send him the itinerary the following day.",
          ],
          answer: 0,
          why: "In reported speech 'will' becomes 'would', 'I' becomes 'he', 'you' becomes 'me' and 'tomorrow' becomes 'the following day'. We say 'told me', not 'said me'.",
        },
        {
          q: "Although the phone is quite old, it still works perfectly.",
          options: [
            "Because the phone is quite old, it still works perfectly.",
            "Despite the phone is quite old, it still works perfectly.",
            "The phone is quite old, so it still works perfectly.",
            "Despite its age, the phone still works perfectly.",
          ],
          answer: 3,
          why: "'Despite' + a noun phrase (its age) shows the same contrast as 'although' + a clause. 'Despite' cannot take a clause, and 'because' and 'so' give a reason, not a contrast.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section D: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "GLENMOOR VISITOR CENTRE: GUIDED CAVE TOURS",
        paras: [
          "Tours leave from the main entrance every hour between 9 a.m. and 4 p.m. Please arrive (29) ______ least fifteen minutes before your tour starts. Each tour lasts about (30) ______ hour and is led by a trained guide. Warm clothes and strong shoes are recommended.",
        ],
      },
      items: [
        {
          q: "",
          options: ["at", "in", "on", "for"],
          answer: 0,
          why: "The fixed phrase is 'at least' (not less than).",
        },
        {
          q: "",
          options: ["a", "an", "the", "one of"],
          answer: 1,
          why: "'Hour' begins with a vowel sound because the h is silent, so we use 'an'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section E: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "Smartwatches are becoming more and more popular among teenagers. ______ For example, they can count your steps, check your heart rate and remind you to drink water. However, doctors warn that wearing one all the time can make some people worry too much about their health.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Many of them can help their users to stay healthy.",
            "Most teenagers have never seen a smartwatch.",
            "Unfortunately, their batteries never need charging.",
            "They are much cheaper than ordinary watches.",
          ],
          answer: 0,
          why: "The examples after the gap (counting steps, checking your heart rate) are ways of staying healthy, so the gap must introduce that idea.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section F: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Leo's family moved from Edinburgh to Singapore when he was twelve.",
          "a. After a few months, however, he started to pick up local expressions from his classmates.",
          "b. On his first day at his new school, he found it hard to follow his classmates, even though they were all speaking English.",
          "c. Now he can switch between the two kinds of English without even thinking about it.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["a – c – b", "b – c – a", "c – b – a", "b – a – c"],
          answer: 3,
          why: "His first day comes first (b), 'After a few months, however' shows the change (a), and 'Now' gives the result today (c).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section G: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Saving the wetlands",
        paras: [
          "The Lake Arden wetlands are home to more than 200 kinds of birds, some of which are (33) ______. In the past, farmers used large amounts of pesticides near the lake. (34) ______ these chemicals got into the water, many fish and birds died. Today the area is a nature reserve, and the number of birds is slowly rising again.",
        ],
      },
      items: [
        {
          q: "",
          options: ["danger", "dangerous", "endangered", "dangerously"],
          answer: 2,
          why: "An adjective is needed after 'are', and the meaning is 'at risk of disappearing': endangered. 'Dangerous' means able to hurt others.",
        },
        {
          q: "",
          options: ["Although", "Unless", "Despite", "When"],
          answer: 3,
          why: "'When' introduces the time of the event that caused the deaths. 'Although' and 'unless' give the wrong meaning, and 'despite' cannot be followed by a clause.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section H: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Our teacher suggested ______ a video call with our partner school in Kenya.",
          options: ["to have", "having", "have", "had"],
          answer: 1,
          why: "'Suggest' is followed by an -ing form (suggest having) or by 'that … should', never by a to-infinitive.",
        },
        {
          q: "It was ______ a beautiful view that nobody wanted to leave the mountain top.",
          options: ["so", "too", "such", "very"],
          answer: 2,
          why: "'Such + a/an + adjective + noun + that' shows a result. 'So' goes with an adjective alone: so beautiful that.",
        },
        {
          q: "Mia: \"Why don't we take the cable car to the top of the mountain?\" – Noah: \"______\"",
          options: [
            "Yes, I took it last year.",
            "Because it's too expensive.",
            "No, I never take cable cars.",
            "That's a great idea. Let's buy the tickets.",
          ],
          answer: 3,
          why: "'Why don't we …?' is a suggestion, not a real question about a reason, so the best reply accepts it.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section I: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "The woman / who / teach / us / English / come / from / Canada.",
          options: [
            "The woman who teach us English comes from Canada.",
            "The woman which teaches us English comes from Canada.",
            "The woman who teaches us English comes from Canada.",
            "The woman who teaches us English is coming from Canada.",
          ],
          answer: 2,
          why: "'Who' refers to a person, both verbs agree with 'the woman' (teaches, comes), and 'come from' a country is a fact, so we use the present simple.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section J: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["tour^^s^^", "guide^^s^^", "map^^s^^", "hill^^s^^"],
          answer: 2,
          why: "The -s in 'maps' is /s/ after the voiceless sound /p/. In 'tours', 'guides' and 'hills' it is /z/ after a voiced sound.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section K: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["information", "biology", "environment", "photography"],
          answer: 0,
          why: "'Information' is stressed on the third syllable (in-for-MA-tion). 'Biology', 'environment' and 'photography' are stressed on the second.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section L: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "Will a robot take my job?",
        paras: [
          "Many teenagers worry that machines will make their future jobs obsolete. It is true that robots now do some tasks (41) ______. However, (42) ______. Nurses, teachers and engineers, for example, need creativity, care and the ability to collaborate with others, which machines cannot easily copy. Experts recommend that students should build these skills while they are still at school.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "which people used to do by hand",
            "who people used to do",
            "that are impossible for machines",
            "because nobody wants to work",
          ],
          answer: 0,
          why: "A relative clause with 'which' describes the tasks: robots do tasks that people used to do. 'Who' is for people, and the other options do not make sense.",
        },
        {
          q: "",
          options: [
            "machines will soon do every job",
            "many jobs still depend on human skills",
            "robots are cheaper than workers",
            "so most factories have closed down",
          ],
          answer: 1,
          why: "'However' brings a contrast, and the next sentence gives examples of human skills, so the gap must say that many jobs still need people.",
        },
      ],
    },
  ],

  speaking: [
    "Which natural wonder of the world would you most like to visit? Why?",
    "Do you prefer a package holiday or planning a trip yourself? Why?",
    "Why do so many people around the world learn English?",
    "Which electronic device do you use most, and how does it help you?",
    "Talk for one minute about the job you would like to do in the future: what it is, what skills it needs and why you would enjoy it.",
  ],

  writing: {
    prompt:
      "Your school magazine is asking students: \"What job would you like to do in the future, and why?\" Write a paragraph for the magazine. Say which job you would choose, what skills it needs and how technology might change it.",
    target: "100–130 words",
    model:
      "In the future, I would like to become an environmental engineer, because I want to protect the planet. Engineers who work in this field design clean water systems and find ways to reduce pollution. It is a demanding job which needs good maths, creativity and the ability to collaborate with a team. Although technology is changing many careers, I don't think this job will become obsolete. In fact, drones and sensors will help engineers collect data faster, so they will have more time to solve real problems. If I studied hard and improved my English, I could also work on projects abroad. My teacher has suggested joining the school science club next year, and I am going to take her advice.",
  },

  vnTip:
    "Ôn Unit 7–12: câu tường thuật nhớ lùi thì, đổi đại từ và trạng từ (tomorrow → the next day), câu hỏi Yes/No dùng if/whether và không đảo trợ động từ. Who chỉ người, which chỉ vật, whose + danh từ chỉ sở hữu, whom làm tân ngữ; mệnh đề không xác định có dấu phẩy và không dùng that. Suggest + V-ing (không dùng to V); although + mệnh đề, despite + danh từ/V-ing; such + a/an + tính từ + danh từ + that.",
};
