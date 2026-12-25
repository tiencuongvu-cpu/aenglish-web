/** Grade 10 Entrance English, Unit 5, "Our experiences". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_05: CourseUnit = {
  level: "G9",
  no: 5,
  code: "G9-05",
  title: "Our experiences",
  theme: "Experiences and achievements",
  topic: "society",
  ielts: "Sentence completion: tenses and -ing subjects · Responses · Paragraph completion",
  goals: [
    "read a blog about a first experience and answer exam-style questions on the main idea, reference and word meaning",
    "choose between the present perfect and the past simple, with ever, never, already, yet, just, since and for",
    "use an -ing form as the subject of a sentence (Snorkelling is fun; Trying something new is frightening)",
    "talk about trips and challenges with words such as explore, confidence, eco-tour, coral reef, unforgettable and campus",
    "hear and say /ɪ/ and /iː/, and know how the letters ea and ee are pronounced",
    "ask and answer questions about experiences, talk for one minute about an unforgettable day, and write an email and a paragraph about something you have done",
  ],

  warmup: {
    intro: "Work with a partner. Think about new things you have tried and places you have been to.",
    questions: [
      "Have you ever travelled anywhere without your family? Where did you go?",
      "What is the most exciting thing you have done this year?",
      "Is there anything you have never tried but would like to try one day?",
    ],
  },

  reading: {
    title: "Under the water for the first time",
    lead: "Olivia Grant, 15, writes on her travel blog about a school eco-tour and what it taught her.",
    paras: [
      "Have you ever done something that scared you and changed you at the same time? I have. It happened last July, when my school offered a five-day eco-tour to Coral Bay, a small island famous for its coral reef. It was my first trip without my family, and I couldn't swim well in the sea. I was so nervous that I almost stayed at home.",
      "On the first morning, our guide, Ms Harper, explained the rules. \"Touching the coral is not allowed,\" she said, \"because even one hand can damage it.\" Then she handed out masks and fins. While the others jumped straight into the water, I stood on the beach. A girl called Chloe, who had come all the way from Edinburgh, waited with me. \"Snorkelling is easier than it looks,\" she said. \"Let's try it together.\"",
      "She was right. Once I put my face in the water, I forgot my fear. Below me, hundreds of tiny fish were darting between the corals. They moved together like one big silver cloud. Exploring the reef with Chloe was the most unforgettable hour of my life. By the end of the week, I was swimming every day, and I helped the guides count turtles for a research project.",
      "Since that trip, I have grown in confidence. I have joined the swimming club at school, and I have already given a talk about protecting coral reefs to my class. I haven't been back to Coral Bay yet, but Chloe and I have kept in touch, and we have just started saving for another eco-tour next summer.",
      "So here is my advice: say yes to new experiences. Trying something new is frightening at first, but it is often the best way to discover what you can do. I didn't become a different person in five days. I just learned that my fear was much smaller than I thought.",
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
              "how to protect coral reefs from tourists",
              "how a first experience in the sea helped the writer grow in confidence",
              "why students should not travel without their families",
              "how to choose a good eco-tour",
            ],
            answer: 1,
            why: "The blog tells the story of the writer's fear, her first time snorkelling and how it changed her. The reef rules and the eco-tour are only details.",
          },
          {
            q: "The word \"nervous\" in paragraph 1 is OPPOSITE in meaning to ______.",
            options: ["worried", "frightened", "tired", "calm"],
            answer: 3,
            why: "Nervous means worried or a little afraid; the opposite is calm. Worried and frightened are close in meaning, not opposite.",
          },
          {
            q: "The word \"They\" in paragraph 3 refers to ______.",
            options: ["the tiny fish", "the corals", "the guides", "the masks"],
            answer: 0,
            why: "\"Hundreds of tiny fish were darting between the corals. They moved together like one big silver cloud\": only the fish can move together like a cloud.",
          },
          {
            q: "Which of the following is TRUE according to the passage?",
            options: [
              "The writer jumped into the water before everyone else.",
              "Ms Harper allowed the students to touch the coral.",
              "The writer has given a talk about coral reefs at school.",
              "The writer has already visited Coral Bay again.",
            ],
            answer: 2,
            why: "Paragraph 4: \"I have already given a talk about protecting coral reefs to my class.\" She waited on the beach, touching the coral was not allowed, and she hasn't been back yet.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the passage again. Write TRUE if the statement agrees with the passage, or FALSE if it does not.",
        items: [
          { q: "The eco-tour lasted five days.", answer: "TRUE" },
          { q: "Chloe lived near Coral Bay.", answer: "FALSE" },
          { q: "The writer helped the guides count turtles.", answer: "TRUE" },
          { q: "The writer and Chloe have lost contact since the trip.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with a word or words from the passage. Copy them exactly.",
        items: [
          "Ms Harper said that touching the [[coral]] is not allowed.",
          "Chloe had come all the way from [[Edinburgh]].",
          "Since the trip, the writer has joined the [[swimming club]] at school.",
          "The writer learned that her fear was much [[smaller]] than she thought.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["experience", "noun", "something that happens to you and affects how you think or feel", "Staying with a host family abroad was a wonderful experience."],
      ["explore", "verb", "travel around a place to find out what it is like", "We spent the afternoon exploring the old streets of Kyoto."],
      ["confidence", "noun", "the feeling that you can do things well", "Speaking in front of the class has given Noah more confidence."],
      ["eco-tour", "noun", "a trip to a natural place that tries not to harm the environment", "Our eco-tour group stayed in tents and used no plastic bottles."],
      ["coral reef", "noun", "a line of hard coral under warm, shallow sea water, where many fish live", "Warmer seas are a serious danger to coral reefs."],
      ["unforgettable", "adj", "so special that you will always remember it", "Seeing the mountains of the Andes at sunrise was unforgettable."],
      ["campus", "noun", "the buildings and land of a university or college", "The summer school students lived in a hall on the campus."],
      ["snorkelling", "noun", "swimming with a mask and a tube so that you can breathe and look under the water", "We went snorkelling near the rocks on our last day."],
      ["nervous", "adj", "worried or a little afraid about something that is going to happen", "Leo always feels nervous before a swimming race."],
      ["challenge", "noun", "something new and difficult that tests your ability", "Cooking dinner for twelve people was a real challenge."],
      ["achievement", "noun", "something good that you have done with effort", "Passing the piano exam was a big achievement for Mia."],
      ["keep in touch", "phrase", "continue to talk or write to someone who lives far away", "Grace moved to Westfield, but we keep in touch by video call."],
      ["discover", "verb", "find or learn something for the first time", "On the trip, I discovered that I love drawing animals."],
      ["volunteer", "verb", "offer to do useful work without being paid", "Emma volunteers at the town library every Saturday."],
    ],
    vn: "\"experience\" đếm được khi là một trải nghiệm cụ thể (an unforgettable experience), không đếm được khi là kinh nghiệm nói chung (She has a lot of experience). Nói \"keep in touch with someone\" (giữ liên lạc), không nói \"keep touch\". \"discover\" là khám phá ra điều chưa biết; \"explore\" là đi khắp một nơi để tìm hiểu.",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list. Change the form if you need to.",
        items: [
          "Before the trip, our guide told us never to touch the [[coral reef]].",
          "Winning the regional chess final was Daniel's biggest [[achievement]] this year.",
          "My cousin and I live far apart, but we [[keep in touch]] online.",
          "The first week at a new school can be a [[challenge]] for anyone.",
          "We hired bikes and spent a whole day [[exploring]] the island.",
          "Giving a talk to the whole school has given Sam a lot more [[confidence]].",
          "Our family holiday in Edinburgh was [[unforgettable]]. I still think about it every day.",
        ],
      },
      {
        kind: "choice",
        title: "B. Word forms and collocations",
        instruction: "Choose the best answer.",
        items: [
          { q: "Chloe is a very ______ swimmer. She isn't afraid of deep water at all.", options: ["confidence", "confident", "confidently", "confide"], answer: 1 },
          { q: "Last summer, my brother ______ part in a beach clean-up for the first time.", options: ["made", "did", "took", "had"], answer: 2 },
          { q: "Scientists have made an amazing ______ about the turtles on the island.", options: ["discover", "discovered", "discovering", "discovery"], answer: 3 },
          { q: "Working at the summer camp helped Grace ______ a lot of useful experience.", options: ["gain", "win", "earn", "do"], answer: 0 },
          { q: "The summer school was a great ______ experience for everyone.", options: ["learn", "learning", "learned", "learner"], answer: 1 },
          { q: "Noah has always wanted to ______ his dream of sailing around the world.", options: ["make", "take", "do", "follow"], answer: 3 },
        ],
      },
    ],
  },

  grammar: {
    title: "Present perfect and past simple; -ing forms as subjects",
    notice:
      "Find these sentences in the blog. Which ones talk about a finished time in the past? Which ones connect the past and now? Which ones begin with an -ing form? It happened last July. / Since that trip, I have grown in confidence. / I haven't been back to Coral Bay yet. / Trying something new is frightening at first.",
    rules: [
      [
        "Present perfect: have / has + past participle (ever, never, before)",
        "Have you ever done something that scared you and changed you at the same time?",
        "Experiences in your life up to now, with no time given. Ever is for questions; never is for negatives: I have never been to Kyoto.",
      ],
      [
        "Past simple: verb + -ed or irregular past form",
        "It happened last July.",
        "A finished action at a finished time: yesterday, last July, two years ago, in 2024, when I was ten. Ask with When …? and answer in the past simple.",
      ],
      [
        "already, just, yet with the present perfect",
        "I haven't been back to Coral Bay yet.",
        "Already (sooner than expected) and just (a very short time ago) go between have and the participle. Yet goes at the end of questions and negatives.",
      ],
      [
        "since + a point in time; for + a period of time",
        "Since that trip, I have grown in confidence.",
        "From the past until now: since July, since that trip, since I was twelve; for two weeks, for three years, for a long time.",
      ],
      [
        "-ing form (gerund) as the subject + singular verb",
        "Trying something new is frightening at first.",
        "An -ing form can be the subject of a sentence, like a noun. The verb after it is singular: Snorkelling is fun; Visiting new places has made me braver.",
      ],
    ],
    signals: {
      head: ["Present perfect", "Past simple"],
      rows: [
        ["ever, never, before, so far", "yesterday, last week, last July"],
        ["already, just, yet, recently", "two days ago, in 2023"],
        ["since …, for …, this year (not finished)", "when I was ten, on the first morning"],
      ],
    },
    vn: "Thấy mốc thời gian đã kết thúc (yesterday, last July, ago, in 2024) thì dùng quá khứ đơn, KHÔNG dùng hiện tại hoàn thành. Danh động từ (V-ing) làm chủ ngữ được xem là số ít: \"Snorkelling is fun\", \"Visiting new places has made me braver\". Không dùng động từ nguyên mẫu làm chủ ngữ: nói \"Swimming in the sea is fun\", không nói \"Swim in the sea is fun\".",
    trap: [
      { wrong: "I have visited Edinburgh last year.", right: "I visited Edinburgh last year.", why: "Last year is a finished time, so use the past simple, not the present perfect." },
      { wrong: "Have you ever went snorkelling?", right: "Have you ever been snorkelling?", why: "After have / has, use the past participle (been, gone, seen), not the past simple form." },
      { wrong: "Swim in the sea are my favourite holiday activity.", right: "Swimming in the sea is my favourite holiday activity.", why: "The subject must be an -ing form, and it takes a singular verb (is), not are." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "______ you ever stayed in a homestay?", options: ["Did", "Have", "Were", "Do"], answer: 1 },
          { q: "We ______ to the Lake Arden campsite two summers ago.", options: ["have gone", "go", "went", "have been"], answer: 2 },
          { q: "Daniel has ______ come back from Kyoto. His suitcase is still in the hall.", options: ["just", "yet", "ever", "since"], answer: 0 },
          { q: "______ new words every day helps you remember them.", options: ["Learn", "Learned", "To learning", "Learning"], answer: 3 },
          { q: "Mia has volunteered at the animal shelter ______ March.", options: ["for", "since", "ago", "during"], answer: 1 },
          { q: "Climbing mountains ______ Leo's favourite hobby since he was twelve.", options: ["has been", "have been", "is", "were"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Present perfect or past simple?",
        instruction: "Write the correct form of the verb in brackets: present perfect or past simple.",
        items: [
          "I (never / see) [[have never seen|'ve never seen]] a turtle in the wild.",
          "Olivia (go) [[went]] on an eco-tour last July.",
          "(you / ever / try) [[Have you ever tried]] Japanese food?",
          "We (not / finish) [[haven't finished|have not finished]] our project yet.",
          "When (you / start) [[did you start]] learning the guitar?",
          "Grace (already / book) [[has already booked|'s already booked]] her tickets for the summer camp.",
          "Two years ago, my family (move) [[moved]] to Riverside.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same. Begin with the words given or use the word in brackets.",
        items: [
          { q: "This is the first time I have been on a plane. → I have never …", answer: "I have never been on a plane before." },
          { q: "Noah started learning to swim three months ago. (for)", answer: "Noah has learnt (learned) to swim for three months. / Noah has been learning to swim for three months." },
          { q: "The last time I saw Chloe was in August. (since)", answer: "I haven't seen Chloe since August." },
          { q: "It is exciting to explore a new city. → Exploring …", answer: "Exploring a new city is exciting." },
          { q: "It isn't easy to make friends at a new school. → Making …", answer: "Making friends at a new school isn't easy." },
        ],
      },
    ],
  },

  listening: {
    title: "Have you ever …? on school radio",
    context: "You will hear Sam presenting a school radio programme. He talks to two students, Daniel and Mia, about the best experiences they have had.",
    speakers: {
      Sam: "male, British, Year 10 student, presenter of the school radio programme",
      Daniel: "male, Canadian, Year 10 student, enthusiastic and quick",
      Mia: "female, Irish, Year 9 student, warm and talkative",
    },
    script: [
      ["Sam", "Good morning and welcome to Riverside Radio. This week's question is: what's the best experience you've ever had? I'm here with Daniel and Mia. Daniel, you've just come back from a summer school, haven't you?"],
      ["Daniel", "That's right. I spent two weeks at a science summer school on a university campus in Kyoto. It was my first time in Japan, so everything was new: the food, the trains, even the vending machines."],
      ["Sam", "What was the biggest challenge?"],
      ["Daniel", "Sharing a room with someone I'd never met. But my roommate, Leo, was really friendly, and we got on well from the first day. We've kept in touch since then, and we chat online every Sunday."],
      ["Sam", "And did you learn much science?"],
      ["Daniel", "Loads. We built a small robot in teams, and ours won second prize. Winning that prize is my biggest achievement so far."],
      ["Sam", "Congratulations! Mia, what about you?"],
      ["Mia", "Mine is very different. Since March, I've volunteered at an animal shelter near my house every Saturday morning. I've cleaned cages, walked dogs and fed about forty cats!"],
      ["Sam", "Have you ever wanted to give up?"],
      ["Mia", "Yes, on the first day. A big dog jumped on me, and I fell into a puddle. But I went back the next week, and now that dog is my favourite. Working with animals has taught me to be patient."],
      ["Sam", "Daniel, have you ever done any volunteering?"],
      ["Daniel", "Not yet, but hearing Mia's story makes me want to try."],
      ["Sam", "Any advice for our listeners?"],
      ["Mia", "Don't wait until you feel ready. You'll never feel completely ready."],
      ["Daniel", "And when you go somewhere new, keep in touch with the people you meet. They're the best part of any trip."],
      ["Sam", "Great advice. Thanks, both of you. That's all for this week."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "What was the biggest challenge for Daniel at the summer school?", options: ["understanding the science lessons", "sharing a room with someone new", "finding his way on the trains"], answer: 1 },
          { q: "What happened on Mia's first day at the shelter?", options: ["A dog jumped on her and she fell into a puddle.", "She lost one of the cats.", "She arrived too late to help."], answer: 0 },
          { q: "What is Mia's advice for listeners?", options: ["Always travel with a friend.", "Start volunteering at an animal shelter.", "Don't wait until you feel ready."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE OR TWO WORDS OR A NUMBER from the programme.",
        items: [
          "Daniel spent [[two weeks|2 weeks]] at a science summer school.",
          "Daniel and Leo chat online every [[Sunday]].",
          "Daniel's team built a small [[robot]].",
          "At the shelter, Mia has fed about [[forty|40]] cats.",
          "Working with animals has taught Mia to be [[patient]].",
        ],
      },
    ],
  },

  pron: {
    title: "/ɪ/ and /iː/; the letters ea and ee",
    explain: [
      "/ɪ/ is short and relaxed: trip, fish, swim, visit. /iː/ is long, with your lips spread as if you are smiling: sea, reef, beach, eco-tour.",
      "The letters ee are nearly always /iː/: reef, free, need, sleep, between, keep.",
      "The letters ea are usually /iː/ (sea, beach, team, reach), but in some common words they are /e/ (head, heavy, breath, ready, breakfast), and in a few /eɪ/ (break, great). The paper often tests these words, so learn the /e/ and /eɪ/ groups by heart.",
    ],
    drill: [
      "ship – sheep",
      "fill – feel",
      "live – leave",
      "fit – feet",
      "We swam near the reef in the deep green sea.",
      "Tim visited a big city in the spring.",
      "Keep in touch, and see you next week!",
      "I had a great breakfast on the beach.",
    ],
    vn: "Học sinh hay đọc \"live\" và \"leave\", \"ship\" và \"sheep\" giống nhau. /iː/ phải kéo dài và căng môi như đang cười; /ɪ/ ngắn và thả lỏng. Chữ \"ea\" có nhiều cách đọc (head, breath /e/; great, break /eɪ/), nên hãy chép riêng nhóm từ ngoại lệ vào sổ từ.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam style: pronunciation",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["b^^ea^^ch", "h^^ea^^d", "s^^ea^^", "t^^ea^^m"], answer: 1, why: "head has /e/; beach, sea and team have /iː/." },
          { q: "", options: ["sw^^i^^m", "v^^i^^sit", "tr^^i^^p", "n^^i^^ce"], answer: 3, why: "nice has /aɪ/; swim, visit and trip have /ɪ/." },
          { q: "", options: ["br^^ea^^k", "r^^ea^^ch", "m^^ea^^n", "cl^^ea^^n"], answer: 0, why: "break has /eɪ/; reach, mean and clean have /iː/." },
          { q: "", options: ["r^^ee^^f", "k^^ee^^p", "f^^i^^sh", "fr^^ee^^"], answer: 2, why: "fish has /ɪ/; reef, keep and free have /iː/." },
          { q: "", options: ["r^^ea^^dy", "br^^ea^^th", "h^^ea^^vy", "l^^ea^^ve"], answer: 3, why: "leave has /iː/; ready, breath and heavy have /e/." },
        ],
      },
      {
        kind: "choice",
        title: "B. Same sound",
        instruction: "Choose the word that has the same vowel sound as the word in capitals.",
        items: [
          { q: "REEF", options: ["rich", "leaf", "left"], answer: 1 },
          { q: "TRIP", options: ["tree", "type", "lift"], answer: 2 },
          { q: "HEAVY", options: ["seven", "heat", "hill"], answer: 0 },
          { q: "GREAT", options: ["green", "grid", "plate"], answer: 2 },
          { q: "SEA", options: ["see", "sit", "say"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Have you ever been on a school trip? Where did you go?",
      "What is something you have never done but would like to do?",
      "Do you prefer trying new things or doing things you already know?",
      "How do you keep in touch with friends who live far away?",
    ],
    card: {
      cue: "Talk for one minute about an experience you will never forget.",
      points: ["what happened and when", "who you were with", "how you felt"],
      explain: "and explain why you will never forget it.",
    },
    notes: [
      "lost in Westfield Forest, two years ago, Year 7",
      "with friend Sam; left the path to explore",
      "me: so frightened, couldn't think; Sam: calm",
      "plan: follow a stream → a road; home three hours late",
      "why: learned to stay calm; since then: map + charged phone",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about the day I got lost in Westfield Forest. It happened two years ago, when I was in Year 7. My friend Sam and I went for a walk, but we left the path to explore, and soon we had no idea where we were.\n\nI was so frightened that I couldn't think clearly, but Sam stayed calm. He came up with a plan: we followed a stream until we found a road. We got home three hours late!\n\nI will never forget that day because it taught me to stay calm in difficult situations. Since then, I have always taken a map and a fully charged phone when I go walking.",
    },
    part3: [
      "Why do some people enjoy trying new experiences more than others?",
      "Is it better to travel with a school group or with your family? Why?",
      "What can young people learn from a difficult experience?",
    ],
    phrases: [
      "Have you ever …?",
      "I'd like to talk about the day …",
      "It happened … ago, when …",
      "I was so … that …",
      "I will never forget it because …",
      "Since then, I have …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: something new I have tried",
        task: 2,
        prompt:
          "Your English-speaking friend Jack has written: \"Have you tried anything new this year?\" Write an email to Jack. Tell him what you tried and when, describe what happened and how you felt, and say what you have done since then.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank him and give your news", develop: ["Thanks for your email.", "Well, I have: I went … for the first time last …!"] },
          { role: "What happened", idea: "Past simple: where, who with, a problem", develop: ["My cousin took me to …", "I fell twice and almost gave up."] },
          { role: "Since then", idea: "Present perfect: what you have done since", develop: ["Since then, I've been back twice.", "I've already joined …"] },
          { role: "Close", idea: "An -ing subject sentence and a question back", develop: ["Climbing is hard work, but …", "Have you ever tried it?"] },
        ],
        model:
          "Hi Jack,\n\nThanks for your email. You asked if I've tried anything new this year. Well, I have: I went rock climbing for the first time last Saturday!\n\nMy cousin Leo took me to an indoor climbing centre in Westfield. The wall looked so high that my hands started shaking. I fell twice in the first ten minutes, and I almost gave up. Then the instructor gave me a great tip: look only at the next hold, not at the top. On my third try, I reached the top!\n\nSince then, I've been back twice, and I've already joined the centre's teen club. Climbing is hard work, but it's brilliant fun. Have you ever tried it?\n\nBest wishes,\nEmma",
        trap: "Use the past simple with a finished time (I went last Saturday), not the present perfect (I have gone last Saturday). Use the present perfect for 'since then'.",
      },
      {
        label: "Writing B · Paragraph: something I am proud of",
        task: 2,
        prompt:
          "Write a paragraph about something you have done that you are proud of. Say what it was, describe how you did it and what was difficult, and explain how it has changed you.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "What you are proud of", develop: ["One thing I am proud of is …"] },
          { role: "How it started", idea: "Past simple with a time", develop: ["Two years ago, …", "At first, … was difficult because …"] },
          { role: "The achievement", idea: "What you did in the end", develop: ["Last month, I …", "I have never felt so …, but …"] },
          { role: "How it has changed you", idea: "Present perfect and an -ing subject", develop: ["Playing in public has given me …", "I have just …"] },
        ],
        model:
          "One thing I am proud of is learning to play the guitar. I have always loved music, but for years I was too shy to try an instrument. Two years ago, my grandfather gave me his old guitar for my birthday, and I decided to take lessons. At first, practising was painful, because my fingers hurt and I made a lot of mistakes. However, I practised for twenty minutes every evening, and slowly I improved. Last month, I played two songs at our school concert in front of three hundred people. I have never felt so nervous, but I didn't give up. Playing in public has given me much more confidence, and I have just joined the school band.",
        trap: "An -ing subject takes a singular verb: 'Playing in public has given me confidence', not 'Playing in public have given me confidence'.",
      },
    ],
  },

  study: {
    grammar: [
      ["present perfect: life experience", "Have you ever done something that scared you and changed you at the same time?", "ever in questions about your whole life up to now"],
      ["past simple: finished time", "It happened last July", "a finished time word (last July) needs the past simple"],
      ["present perfect + yet", "I haven't been back to Coral Bay yet", "yet at the end of a negative; the action may still happen"],
      ["-ing form as subject", "Trying something new is frightening at first", "the -ing form works like a noun and takes a singular verb"],
    ],
    vocab: [
      ["explore", "travel around a place to find out what it is like"],
      ["confidence", "the feeling that you can do things well"],
      ["unforgettable", "so special that you will always remember it"],
      ["keep in touch", "continue to talk or write to someone far away"],
      ["achievement", "something good that you have done with effort"],
      ["challenge", "something new and difficult that tests your ability"],
    ],
    phrases: [
      "grow in confidence",
      "say yes to new experiences",
      "the biggest challenge",
      "my biggest achievement so far",
      "keep in touch with the people you meet",
      "the most unforgettable hour of my life",
      "for the first time",
      "almost give up",
    ],
    sentences: [
      "Snorkelling is easier than it looks.",
      "Working with animals has taught me to be patient.",
      "Since then, I have always taken a map and a fully charged phone when I go walking.",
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
          options: ["ch^^ea^^p", "h^^ea^^vy", "b^^ea^^ch", "r^^ea^^ch"],
          answer: 1,
          why: "In heavy, ea is /e/; in cheap, beach and reach it is /iː/.",
        },
        {
          q: "",
          options: ["c^^i^^ty", "tr^^i^^p", "cl^^i^^mb", "sw^^i^^m"],
          answer: 2,
          why: "In climb, i is /aɪ/ (and the b is silent); in city, trip and swim it is /ɪ/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "So far on this eco-tour, we ______ three different coral reefs.",
          options: ["have visited", "visited", "visit", "are visiting"],
          answer: 0,
          why: "'So far' means from the start until now, so we use the present perfect: have visited.",
        },
        {
          q: "Leo ______ his first long-distance race in Edinburgh two years ago.",
          options: ["has run", "runs", "ran", "has been running"],
          answer: 2,
          why: "'Two years ago' is a finished time, so we use the past simple: ran.",
        },
        {
          q: "______ along the beach at sunrise is one of my favourite holiday activities.",
          options: ["Walk", "Walked", "To walking", "Walking"],
          answer: 3,
          why: "The subject of the sentence is an activity, so we use the -ing form: Walking … is.",
        },
        {
          q: "We have known our tour guide, Ms Harper, ______ three years.",
          options: ["since", "for", "ago", "during"],
          answer: 1,
          why: "'Three years' is a period of time, so we use for. Since needs a starting point, such as since 2023.",
        },
        {
          q: "Daniel hasn't replied to my message ______, so I'll call him tonight.",
          options: ["already", "just", "ever", "yet"],
          answer: 3,
          why: "Yet goes at the end of a negative sentence in the present perfect: hasn't replied … yet.",
        },
        {
          q: "Visiting new places ______ me much more confident over the past year.",
          options: ["has made", "have made", "make", "were making"],
          answer: 0,
          why: "An -ing subject takes a singular verb (has), and 'over the past year' (up to now) needs the present perfect.",
        },
        {
          q: "Our trip to the Andes was ______. I will remember it for the rest of my life.",
          options: ["forgettable", "unforgettable", "unforgettably", "forgotten"],
          answer: 1,
          why: "After 'was' we need an adjective, and the meaning 'I will always remember it' needs unforgettable.",
        },
        {
          q: "Grace: \"Have you ever tried rock climbing?\" – Noah: \"______\"",
          options: ["Yes, I try it every day.", "No, I didn't go.", "No, I haven't, but I'd love to.", "Yes, I'm trying."],
          answer: 2,
          why: "A present perfect question (Have you ever …?) is answered with the same tense: No, I haven't / Yes, I have.",
        },
        {
          q: "Mia: \"I've just won first prize in the photography competition!\" – Sam: \"______\"",
          options: ["Congratulations! You really deserve it.", "Never mind. Better luck next time.", "That's all right.", "Yes, please. I'd like that."],
          answer: 0,
          why: "We answer good news with Congratulations. 'Never mind' answers bad news, 'That's all right' answers thanks or an apology, and 'Yes, please' answers an offer.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "This is the first time I have stayed in a homestay.",
          options: [
            "I have stayed in a homestay many times.",
            "I stayed in a homestay for the first time last year.",
            "I will never stay in a homestay again.",
            "I have never stayed in a homestay before.",
          ],
          answer: 3,
          why: "'This is the first time I have …' = 'I have never … before'.",
        },
        {
          q: "It is great fun to explore the old campus with a guide.",
          options: [
            "Explored the old campus with a guide was great fun.",
            "Exploring the old campus with a guide is great fun.",
            "The guide has great fun exploring the old campus.",
            "To explore the old campus, the guide has great fun.",
          ],
          answer: 1,
          why: "'It is fun to do something' = 'Doing something is fun': the -ing form becomes the subject. The other options are wrong in form or change who has fun.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        title: "My first camping dinner",
        paras: [
          "Last summer, our class spent two days camping at Lake Arden. On the first evening, we had to cook our own dinner, and none of us had done it before. Our rice was half burnt and half raw, and everyone laughed. ______ Since then, I have cooked dinner for my family every Sunday.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Camping is not allowed at Lake Arden in the summer.",
            "I have never cooked anything in my life, and I never will.",
            "Then Mr Collins showed us how to cook it properly, and I really enjoyed learning.",
            "The weather forecast for the next week was sunny and warm.",
          ],
          answer: 2,
          why: "The missing sentence must link the burnt rice to 'Since then, I have cooked dinner …'. Only learning to cook properly explains why the writer now cooks every Sunday.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        title: "One hour a week",
        paras: [
          "Have you ever thought about volunteering? Many students believe they are too young or too busy to help. However, volunteering does not have to take much time. Spending one hour a week at a library, an animal shelter or a park clean-up can make a real difference. ______",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "In other words, small actions can help your community and teach you new skills at the same time.",
            "So it is impossible for busy students to find time to volunteer.",
            "That is why most libraries have closed down in recent years.",
            "For example, animal shelters were built a long time ago.",
          ],
          answer: 0,
          why: "The last sentence should sum up the text: a little time can make a difference. The second option says the opposite, and the others do not follow from the text.",
        },
      ],
    },
  ],

  vnTip: "Câu hoàn thành đoạn văn (Paragraph completion): đọc kỹ câu ngay trước và ngay sau chỗ trống, chú ý từ nối (However, Since then, In other words) và đại từ (it, they, this). Câu đúng phải nối ý trước với ý sau; loại câu nói ngược ý, lạc đề hoặc sai thì dù ngữ pháp đúng.",
};
