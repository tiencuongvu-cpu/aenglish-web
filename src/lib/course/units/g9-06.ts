/** Grade 10 Entrance English, Unit 6, "Lifestyles then and now". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_06: CourseUnit = {
  level: "G9",
  no: 6,
  code: "G9-06",
  title: "Lifestyles then and now",
  theme: "Family life and changing lifestyles",
  topic: "society",
  ielts: "Cloze passage: verb patterns · Sentence order · Pronunciation",
  goals: [
    "read an article about how family life has changed and answer exam-style questions",
    "use verb patterns correctly: decide to do, enjoy doing, allow someone to do, let someone do",
    "tell the difference between stop, remember and try + -ing and + to-infinitive",
    "understand an interview about life in the past and note the details",
    "say th as /θ/ or /ð/ and ch as /tʃ/, /k/ or /ʃ/",
    "complete a cloze passage with verb patterns and put sentences in a logical order",
  ],

  warmup: {
    intro: "Work with a partner. Think about the people you live with and how your grandparents lived when they were your age.",
    questions: [
      "How many people live in your home? Who are they?",
      "Which jobs at home did your grandparents have to do when they were teenagers?",
      "Would you like to live with your grandparents, aunts and cousins in one big house? Why or why not?",
    ],
  },

  reading: {
    title: "Under one roof",
    lead: "Family life has changed a great deal in the last sixty years. But has it changed for the better?",
    paras: [
      "When Ms Harper's grandmother was a girl in the 1960s, she lived in a farmhouse near Lake Arden with eleven other people. Her parents, grandparents, an aunt and five cousins all shared one household. This kind of extended family was common at the time. The adults worked on the farm together, and the older children were expected to look after the younger ones. Nobody had a room of their own, so there was very little privacy.",
      "Today, life looks very different in many countries. Most young couples decide to move into a home of their own, and the nuclear family, with just parents and children, has become the usual pattern. People change jobs and cities more often, so many grandparents now live far away. Homes are smaller, but most teenagers enjoy having a bedroom of their own.",
      "Daily routines have changed too. In the past, families ate together every evening, and parents rarely allowed children to leave the table early. Now busy timetables mean that many families have stopped eating together on weekdays. Each person grabs a meal when they can, often in front of a screen. Some experts warn that this makes the generation gap wider, because parents and teenagers spend less time talking.",
      "However, not every change is negative. Fathers today share the cooking and other chores far more than their own fathers did, and children are encouraged to give their opinions. Technology also helps relatives to stay in touch. \"I still remember waiting a whole month for a letter from my uncle,\" says Mr Collins, 68, from Millbrook. \"Now my granddaughter in Edinburgh sends me a video every morning.\"",
      "So are we less family-oriented than our grandparents were? Not necessarily. Many families now try to keep one evening a week free for a shared meal or a board game. As Grace, 15, puts it, \"We don't spend every hour together, but when we do, we really talk.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          { q: "What is the passage mainly about?", options: ["why extended families are better than nuclear families", "how family life has changed and what still matters to families", "how technology has damaged family life", "why young couples move to big cities"], answer: 1 },
          { q: "The word 'ones' in paragraph 1 refers to ______.", options: ["the adults", "the farms", "the children", "the grandparents"], answer: 2 },
          { q: "The word 'negative' in paragraph 4 is OPPOSITE in meaning to ______.", options: ["positive", "bad", "common", "modern"], answer: 0 },
          { q: "Which of the following is TRUE according to the passage?", options: ["Ms Harper's grandmother had her own bedroom as a child.", "Most families today eat together every weekday evening.", "Fathers today do fewer chores than fathers in the past.", "Mr Collins gets a video from his granddaughter every morning."], answer: 3 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the article again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "In the 1960s, extended families were unusual.", answer: "FALSE" },
          { q: "Many grandparents today live far away from their families.", answer: "TRUE" },
          { q: "Some experts think that eating separately makes the generation gap wider.", answer: "TRUE" },
          { q: "Grace says her family spends every hour together.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the article. Copy them exactly.",
        items: [
          "Ms Harper's grandmother lived in a farmhouse near [[Lake Arden]] with eleven other people.",
          "The older children were expected to [[look after]] the younger ones.",
          "Many families have stopped eating together on [[weekdays]].",
          "Mr Collins once waited a whole [[month]] for a letter from his uncle.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["extended family", "noun", "a family that includes grandparents, aunts, uncles and cousins, often living together", "In an extended family, there is always someone to talk to."],
      ["nuclear family", "noun", "a family of just parents and their children", "Most of my classmates live in nuclear families."],
      ["household", "noun", "all the people who live together in one home", "There are five people in our household, including my grandma."],
      ["privacy", "noun", "being alone, without other people watching or listening", "My sister closes her door because she wants some privacy."],
      ["generation gap", "noun", "the difference in ideas and habits between older and younger people", "Music is often where you notice the generation gap most."],
      ["family-oriented", "adj", "thinking family is very important and spending a lot of time with it", "Leo's parents are very family-oriented: they never miss Sunday lunch together."],
      ["look after", "phrasal verb", "take care of someone or something", "Can you look after my cat while I'm away?"],
      ["chore", "noun", "a small job you do regularly at home, such as cleaning or washing up", "My least favourite chore is ironing."],
      ["routine", "noun", "the usual things you do, in the usual order", "My morning routine starts with a glass of water."],
      ["stay in touch", "phrase", "keep talking or writing to someone who does not live near you", "I stay in touch with my old classmates online."],
      ["relative", "noun", "a member of your family", "We invited all our relatives to the party."],
      ["independent", "adj", "able to do things and make decisions without help from others", "Taking the bus to school alone made him more independent."],
      ["rely on", "phrasal verb", "need someone or something and trust them to help you", "Young children rely on their parents for almost everything."],
      ["lifestyle", "noun", "the way a person or a group of people lives", "Cycling to work is part of a healthy lifestyle."],
    ],
    vn: "\"Household\" là hộ gia đình (mọi người sống chung một nhà), \"relative\" là họ hàng, người thân. \"Extended family\" là gia đình nhiều thế hệ, \"nuclear family\" là gia đình hạt nhân (chỉ bố mẹ và con). Nhớ giới từ: rely on, look after, stay in touch with someone.",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list. Change the form if you need to.",
        items: [
          "My grandparents [[look after]] my little brother while my parents are at work.",
          "Washing the dishes is the [[chore]] I hate most.",
          "Teenagers usually want more [[privacy]] as they get older.",
          "Since my cousin moved to Kyoto, we [[stay in touch]] by video call every week.",
          "Ben lives in an [[extended family]] with his grandparents, aunt and two cousins.",
          "Many old people [[rely on]] their children to help them with technology.",
        ],
      },
      {
        kind: "choice",
        title: "B. Word forms",
        instruction: "Choose the correct form of the word.",
        items: [
          { q: "My older sister wants to live alone because she values her ______.", options: ["private", "privacy", "privately", "privatise"], answer: 1 },
          { q: "Learning to cook made me more ______.", options: ["independence", "depend", "independent", "independently"], answer: 2 },
          { q: "Most of our ______ live in Riverside, so we see them often.", options: ["relatives", "relate", "relationship", "relative"], answer: 0 },
          { q: "Moving to a smaller flat changed our whole way of ______.", options: ["live", "lively", "lived", "living"], answer: 3 },
          { q: "My grandmother speaks very ______ about her childhood on the farm.", options: ["warm", "warmly", "warmth", "warmer"], answer: 1 },
          { q: "There are big ______ between my life and my parents' lives at my age.", options: ["different", "differently", "differences", "differ"], answer: 2 },
        ],
      },
    ],
  },

  grammar: {
    title: "Verb patterns: verb + to-infinitive or -ing",
    notice:
      "Find these phrases in the article. What comes after the first verb in each one: to + verb, -ing, or an object + to + verb? decide to move / enjoy having / allowed children to leave / have stopped eating / remember waiting / try to keep",
    rules: [
      ["verb + to-infinitive: decide, agree, hope, plan, want, refuse, manage, learn", "Most young couples decide to move into a home of their own", "After these verbs, use to + the base form."],
      ["verb + -ing: enjoy, mind, avoid, finish, keep, practise, imagine, give up", "most teenagers enjoy having a bedroom of their own", "After these verbs, and after a preposition (go back to, instead of), use the -ing form."],
      ["verb + object + to-infinitive: allow, encourage, ask, tell, expect, advise, want", "parents rarely allowed children to leave the table early", "The object comes between the two verbs. In the passive: children are encouraged to give their opinions."],
      ["make / let + object + base form (no to)", "My father never let us stay out after dark.", "After make and let, the second verb has no to."],
      ["stop / remember / try: two patterns, two meanings", "many families have stopped eating together on weekdays", "stop doing = not do it any more; stop to do = stop in order to do something else. remember doing = have a memory of the past; remember to do = not forget a job. try to do = make an effort; try doing = do it as an experiment."],
    ],
    signals: {
      head: ["+ to-infinitive", "+ -ing", "+ object + to-infinitive", "+ object + base form"],
      rows: [
        ["decide, agree, hope, plan, refuse", "enjoy, mind, avoid, keep, imagine", "allow, encourage, ask, tell, expect", "make, let"],
        ["We decided to move.", "I enjoy cooking.", "They allowed us to stay.", "Let me help you."],
      ],
    },
    vn: "stop doing (thôi, ngừng hẳn) ≠ stop to do (dừng lại để làm việc khác); remember doing (nhớ là đã làm) ≠ remember to do (nhớ phải làm, việc chưa làm); try to do (cố gắng) ≠ try doing (thử làm xem sao). Sau make và let + tân ngữ là động từ nguyên mẫu không \"to\".",
    trap: [
      { wrong: "My parents let me to stay up late at weekends.", right: "My parents let me stay up late at weekends.", why: "Let and make are followed by an object and the base form, without to." },
      { wrong: "I enjoy to spend time with my grandparents.", right: "I enjoy spending time with my grandparents.", why: "Enjoy is always followed by the -ing form." },
      { wrong: "Remember locking the door when you go out.", right: "Remember to lock the door when you go out.", why: "For a job you must not forget in the future, use remember + to-infinitive." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the word or phrase that best completes each sentence.",
        items: [
          { q: "Most teenagers want ______ their own decisions.", options: ["make", "making", "to make", "made"], answer: 2 },
          { q: "My grandmother can't imagine ______ without a washing machine now.", options: ["live", "living", "to live", "lived"], answer: 1 },
          { q: "Our parents encourage us ______ with the housework.", options: ["help", "helping", "helped", "to help"], answer: 3 },
          { q: "I'll never forget ______ my baby cousin for the first time.", options: ["meeting", "to meet", "meet", "met"], answer: 0 },
          { q: "Grandad has stopped ______ to the shops. He walks there every day now.", options: ["drive", "to drive", "driving", "drove"], answer: 2 },
          { q: "Mum made me ______ my room before I went out.", options: ["tidy", "to tidy", "tidying", "tidied"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. -ing or to-infinitive?",
        instruction: "Write the verb in brackets in the correct form.",
        items: [
          "We hope (visit) [[to visit]] our relatives in Edinburgh this summer.",
          "Would you mind (turn) [[turning]] the music down? Grandpa is asleep.",
          "On the way home, we stopped (buy) [[to buy]] some flowers for Grandma.",
          "If you can't sleep, try (read) [[reading]] a book instead of looking at your phone.",
          "My uncle refused (move) [[to move]] to the city because he loves village life.",
          "I remember (play) [[playing]] in Grandad's garden when I was five.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same as the first one. Use the word in brackets.",
        items: [
          { q: "My parents said I could stay at Mia's house on Saturday. (allowed)", answer: "My parents allowed me to stay at Mia's house on Saturday." },
          { q: "We used to eat in front of the TV, but we don't now. (stopped)", answer: "We have stopped eating in front of the TV." },
          { q: "Don't forget to call Grandma on her birthday. (remember)", answer: "Remember to call Grandma on her birthday." },
          { q: "\"You should spend more time with your families,\" the teacher told us. (advised)", answer: "The teacher advised us to spend more time with our families." },
          { q: "Cooking with my dad is fun for me. (enjoy)", answer: "I enjoy cooking with my dad." },
        ],
      },
    ],
  },

  listening: {
    title: "Grandma's Saturdays",
    context: "You will hear Olivia interviewing her grandmother for a school project about lifestyles then and now.",
    speakers: {
      Olivia: "female, British, Year 10 student, curious and cheerful",
      Grandma: "female, British (northern English), retired, warm and speaks slowly",
    },
    script: [
      ["Olivia", "Thanks for doing this interview, Grandma. Our class is comparing lifestyles then and now. What was your household like when you were fourteen?"],
      ["Grandma", "Busy! There were seven of us in a small house in Westfield: my parents, my grandad, my three brothers and me. I didn't have a bedroom of my own until I was twenty."],
      ["Olivia", "Did you have to do a lot of chores?"],
      ["Grandma", "Oh yes. I remember scrubbing the kitchen floor every Saturday before breakfast. My mother made us finish our jobs before we could play. And there was no washing machine, so we had to rely on a big metal tub and a lot of hard work."],
      ["Olivia", "That sounds tiring. Were you allowed to go out with your friends?"],
      ["Grandma", "Only after my chores, and I had to be home by six. My father never let us stay out after dark. Teenagers today are much more independent. You take the bus to school alone, and you choose your own clothes."],
      ["Olivia", "Is there anything you miss about the old lifestyle?"],
      ["Grandma", "I miss the long evenings. After dinner, we all stopped to listen to the radio together, and nobody wanted to leave the room. Today everyone has their own screen."],
      ["Olivia", "Mum tried turning off the wifi at dinner last month. It worked for about a week!"],
      ["Grandma", "Well, keep trying. And remember to visit me on Sundays. I'd love you to show me how to send those funny video messages."],
      ["Olivia", "It's a deal, Grandma."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "How many people lived in Grandma's house when she was fourteen?", options: ["five", "seven", "nine"], answer: 1 },
          { q: "What did Grandma's family do together after dinner?", options: ["listened to the radio", "played board games", "watched television"], answer: 0 },
          { q: "What does Grandma ask Olivia to do?", options: ["turn off the wifi at dinner", "help her clean the kitchen", "show her how to send video messages"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes with words from the conversation.",
        items: [
          "Grandma didn't have a bedroom of her own until she was [[twenty|20]].",
          "Every Saturday she scrubbed the [[kitchen floor]] before breakfast.",
          "To wash clothes, the family relied on a big metal [[tub]].",
          "After her chores, she had to be home by [[six|6]].",
          "Olivia's mum tried turning off the [[wifi]] at dinner.",
        ],
      },
    ],
  },

  pron: {
    title: "th: /θ/ and /ð/; ch: /tʃ/, /k/ and /ʃ/",
    explain: [
      "th has two sounds. /θ/ is voiceless: think, three, healthy, birthday, month. /ð/ is voiced: the, they, those, mother, together, weather.",
      "Put the tip of your tongue lightly between your teeth and push air out. For /ð/, add your voice. Do not say /t/, /d/ or /s/ instead.",
      "ch is usually /tʃ/ (chore, child, kitchen, much). In many words from Greek it is /k/ (character, chemistry, school, stomach, technology), and in some words from French it is /ʃ/ (machine, chef, brochure).",
    ],
    drill: [
      "/θ/: think, three, thank, healthy, birthday",
      "/ð/: they, those, mother, father, together",
      "/tʃ/: chore, child, kitchen, cheap, much",
      "/k/: character, chemistry, school, stomach, technology",
      "/ʃ/: machine, chef, brochure",
      "My mother and father think these three chores are worth sharing.",
      "The children helped the chef in the school kitchen.",
    ],
    vn: "Người Việt hay đọc \"th\" thành /t/ hoặc /d/ (think nghe như \"tinh\", they nghe như \"đây\"). Hãy đặt đầu lưỡi giữa hai hàm răng. Trong đề thi, nhóm \"ch\" đọc /k/ hay gặp nhất: school, chemistry, character, stomach, technology, headache; nhóm /ʃ/: machine, chef, brochure.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: th and ch",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["^^th^^ink", "^^th^^ree", "^^th^^ey", "^^th^^ank"], answer: 2 },
          { q: "", options: ["^^ch^^ore", "^^ch^^aracter", "kit^^ch^^en", "^^ch^^eap"], answer: 1 },
          { q: "", options: ["^^ch^^ild", "ma^^ch^^ine", "^^ch^^ef", "bro^^ch^^ure"], answer: 0 },
          { q: "", options: ["mo^^th^^er", "toge^^th^^er", "heal^^th^^y", "fa^^th^^er"], answer: 2 },
          { q: "", options: ["s^^ch^^ool", "^^ch^^emistry", "te^^ch^^nology", "^^ch^^ange"], answer: 3 },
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
          "stomach → [[/k/|k]]",
          "chef → [[/ʃ/|ʃ]]",
          "kitchen → [[/tʃ/|tʃ]]",
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Who lives in your household?",
      "Which chores do you do at home?",
      "How often does your whole family eat together?",
      "Do you think teenagers today are more independent than their parents were?",
    ],
    card: {
      cue: "Talk for one minute about how your family's life today is different from your grandparents' life when they were young.",
      points: ["where and how your grandparents lived", "two things that have changed", "one thing that has stayed the same"],
      explain: "and say which lifestyle you prefer and why.",
    },
    notes: [
      "then: Grandma in a big extended family in a village; shared a bedroom with three cousins",
      "now: nuclear family, just parents, my brother and me",
      "change 1: privacy, I have my own room",
      "change 2: chores, Dad and my brother cook now",
      "same: we still eat together every Sunday; prefer today, keep Sunday lunch",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about how my family's life is different from my grandparents' life. When my grandmother was young, she lived in a big extended family in a village, and she remembers sharing a bedroom with three cousins. Today we are a nuclear family: just my parents, my brother and me. The first big change is privacy. I really enjoy having my own room. The second change is chores. My great-grandmother never allowed boys to cook, but now my dad and my brother do most of the cooking. One thing hasn't changed, though. We still try to eat together every Sunday. On balance, I prefer today's lifestyle, but I'd love to keep that Sunday lunch forever.",
    },
    part3: [
      "Why do fewer people live in extended families today?",
      "Is it important for teenagers to have privacy? Why?",
      "How can busy families spend more time together?",
    ],
    phrases: [
      "When my grandparents were young, they used to …",
      "Today, most families …",
      "The biggest change is …",
      "One thing that hasn't changed is …",
      "On balance, I prefer … because …",
      "I'd love to keep …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email about family weekends",
        task: 2,
        prompt:
          "Your English pen friend Daniel has asked how your family spends the weekend. Write an email to Daniel. Describe your family's weekend, say how it is different from your parents' weekends when they were young, and ask about his family.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank him; answer his question", develop: ["Thanks for your email.", "You asked how my family spends the weekend …"] },
          { role: "Our weekend", idea: "Chores, free time and a family meal", develop: ["we all share the chores", "my parents let us go out", "enjoy eating a big lunch together"] },
          { role: "Then", idea: "Your parent's weekends at your age", develop: ["Her parents expected her to help …", "she rarely had time to …"] },
          { role: "Question and close", idea: "Ask about his family; sign off", develop: ["What about your family?", "Best wishes,"] },
        ],
        model:
          "Hi Daniel,\n\nThanks for your email. You asked how my family spends the weekend, so here's a quick answer.\n\nOn Saturday mornings, we all share the chores. My dad likes cooking, so he makes lunch, while my sister and I clean the house. In the afternoon, my parents let us go out with our friends. On Sundays, we visit my grandparents and enjoy eating a big lunch together.\n\nMy mum says her weekends were very different when she was young. Her parents expected her to help in the family shop all day, so she rarely had time to see her friends.\n\nWhat about your family? Do you spend your weekends together?\n\nBest wishes,\nMia",
        trap: "Check the verb patterns: let us go (no to), expected her to help (object + to), enjoy eating (-ing).",
      },
      {
        label: "Writing B · Opinion paragraph: were families happier in the past?",
        task: 2,
        prompt:
          "Some people say that families were happier in the past, when several generations lived together. Do you agree? Write a paragraph giving your opinion and reasons.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Give your opinion clearly", develop: ["Some people believe …, but I only partly agree."] },
          { role: "Advantages of the past", idea: "Grandparents, company, skills", develop: ["children rarely feel lonely", "grandparents can look after them", "learning to cook and sew"] },
          { role: "Disadvantages and today", idea: "Privacy and freedom; fairer chores", develop: ["little privacy", "rarely allowed to make their own decisions", "share the chores more fairly"] },
          { role: "Conclusion", idea: "What really matters", develop: ["In my opinion, happiness does not depend on …", "keep talking and try to spend time together"] },
        ],
        model:
          "Some people believe families were happier when several generations lived under one roof, but I only partly agree. In an extended family, children rarely feel lonely, and grandparents can look after them while their parents work. My grandmother remembers learning to cook and sew from her own grandmother, and she still treasures those skills. However, big households also had disadvantages. There was little privacy, and young people were rarely allowed to make their own decisions. Today, most teenagers enjoy having more freedom, and parents share the chores more fairly. In my opinion, happiness does not depend on the size of a family. What matters most is that family members keep talking and try to spend time together, even if they live far apart.",
        trap: "After a preposition, use -ing: depend on having, not depend on to have. After keep, use -ing: keep talking.",
      },
    ],
  },

  study: {
    grammar: [
      ["decide + to-infinitive", "Most young couples decide to move into a home of their own", "decide, agree, hope, refuse + to do"],
      ["enjoy + -ing", "most teenagers enjoy having a bedroom of their own", "enjoy, mind, keep, imagine + doing"],
      ["allow + object + to-infinitive", "parents rarely allowed children to leave the table early", "allow, encourage, expect + someone + to do"],
      ["remember + -ing", "I still remember waiting a whole month for a letter from my uncle", "remember doing = a memory of the past"],
    ],
    vocab: [
      ["extended family", "grandparents, parents, children and other relatives, often living together"],
      ["nuclear family", "just parents and their children"],
      ["household", "all the people who live in one home"],
      ["privacy", "being alone, without others watching or listening"],
      ["generation gap", "the difference between older and younger people"],
      ["family-oriented", "putting family first"],
    ],
    phrases: ["look after the younger ones", "a room of their own", "share the chores", "stay in touch", "the generation gap", "daily routines", "be home by six", "under one roof"],
    sentences: ["Daily routines have changed too.", "My father never let us stay out after dark.", "We don't spend every hour together, but when we do, we really talk."],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        { q: "", options: ["^^th^^ought", "^^th^^ough", "^^th^^umb", "^^th^^irsty"], answer: 1, why: "'Though' starts with the voiced sound /ð/. 'Thought', 'thumb' and 'thirsty' start with the voiceless sound /θ/." },
        { q: "", options: ["stoma^^ch^^", "e^^ch^^o", "^^ch^^ores", "ar^^ch^^itect"], answer: 2, why: "In 'chores', ch is /tʃ/. In 'stomach', 'echo' and 'architect', ch is /k/." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        { q: "My parents have agreed ______ me go to the music camp at Lake Arden.", options: ["to let", "letting", "let", "to letting"], answer: 0, why: "Agree is followed by a to-infinitive, and let + object takes the base form: agreed to let me go." },
        { q: "When we were small, Grandma didn't allow us ______ sweets before dinner.", options: ["eat", "eating", "ate", "to eat"], answer: 3, why: "The pattern is allow + someone + to-infinitive: allow us to eat." },
        { q: "I'll never forget that holiday. I still remember ______ in the lake with my cousins every morning.", options: ["to swim", "swim", "swimming", "swam"], answer: 2, why: "This is a memory of the past, so use remember + -ing. 'Remember to do' is about a job you must not forget." },
        { q: "Ben lives in ______ family: his grandparents, parents, aunt and two cousins all share one house.", options: ["a nuclear", "an extended", "a small", "an only"], answer: 1, why: "A family with grandparents, aunts and cousins in one home is an extended family. A nuclear family is just parents and children." },
        { q: "Noah: \"Would you mind if I used your laptop to call my grandparents?\" – Emma: \"______\"", options: ["Not at all. Go ahead.", "Yes, I'd love to.", "That's a good idea.", "You're welcome."], answer: 0, why: "'Would you mind if …?' asks for permission. 'Not at all' means 'I don't mind', so it gives permission. 'You're welcome' answers thanks." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "Don't forget to phone your grandmother on Sunday.",
          options: ["Remember phoning your grandmother on Sunday.", "Don't remember to phone your grandmother on Sunday.", "Try phoning your grandmother on Sunday.", "Remember to phone your grandmother on Sunday."],
          answer: 3,
          why: "'Don't forget to do' means 'remember to do': a job in the future. 'Remember doing' is a memory of the past, and 'try doing' means do it as an experiment.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "The family that switched off",
        paras: [
          "Last spring, the Bennett family from Riverside decided (9) ______ an experiment. For one month, they agreed to switch off all screens at dinner time. \"At first, the children kept (10) ______ about it,\" says Mrs Bennett. \"They couldn't imagine eating without their phones.\"",
          "But the parents didn't (11) ______ up. Instead, they encouraged everyone (12) ______ a story about their day. Soon the meals became longer and noisier. \"I really enjoyed (13) ______ to my dad's stories about his childhood,\" says Chloe, 14. \"I learnt things about him that I never knew.\"",
          "When the month ended, the Bennetts did not go back to (14) ______ phones at the table. \"We still have phone-free dinners four nights a week,\" says Mr Bennett. \"It's the best decision we have made as a family.\"",
        ],
      },
      items: [
        { q: "", options: ["trying", "to try", "try", "tried"], answer: 1, why: "Decide is followed by a to-infinitive: decided to try." },
        { q: "", options: ["complain", "to complain", "complaining", "complained"], answer: 2, why: "Keep (= continue) is followed by the -ing form: kept complaining." },
        { q: "", options: ["give", "take", "make", "set"], answer: 0, why: "'Give up' means stop trying. 'Take up' means start a hobby, 'make up' means invent and 'set up' means start a business." },
        { q: "", options: ["share", "sharing", "shared", "to share"], answer: 3, why: "Encourage + someone + to-infinitive: encouraged everyone to share." },
        { q: "", options: ["listening", "to listen", "listen", "listened"], answer: 0, why: "Enjoy is followed by the -ing form: enjoyed listening." },
        { q: "", options: ["use", "to use", "using", "used"], answer: 2, why: "In 'go back to', 'to' is a preposition, so the next verb takes -ing: go back to using." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "In my great-grandmother's time, washing the family's clothes took most of a day.",
          "a. Then she hung everything outside and hoped that it would not rain.",
          "b. First, she had to heat water on the stove and scrub every shirt by hand.",
          "c. Today, a machine does the same job in an hour while we do something else.",
        ],
      },
      items: [
        { q: "Choose the best order of the sentences a–c.", options: ["a – c – b", "c – b – a", "b – c – a", "b – a – c"], answer: 3, why: "'First' begins the steps (b), 'Then' gives the next step (a), and 'Today' contrasts the past with the present, so it comes last (c)." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice F: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Many teenagers today want more privacy than their parents had at the same age.",
          "a. However, spending too much time alone can make it harder to talk about problems.",
          "b. This is natural, because young people need space to become more independent.",
          "c. To find a balance between these two needs, some families agree on a simple rule: bedrooms are private, but dinner is shared.",
        ],
      },
      items: [
        { q: "Choose the best order of the sentences a–c.", options: ["a – b – c", "b – a – c", "c – a – b", "b – c – a"], answer: 1, why: "'This' in b refers to wanting privacy. 'However' in a gives the other side. 'These two needs' in c means space and talking, so c must come after both b and a." },
      ],
    },
  ],

  vnTip:
    "Với bài điền từ (cloze), nhìn ngay động từ đứng trước chỗ trống: decide, agree, refuse, hope → to V; enjoy, keep, mind, imagine → V-ing; allow, encourage, expect + tân ngữ → to V; let, make + tân ngữ → V nguyên mẫu; sau giới từ (go back to, instead of) → V-ing. Với dạng sắp xếp câu, tìm từ nối (First, Then, However, Today) và đại từ (this, these, it) để biết câu nào phải đứng sau câu nào.",
};
