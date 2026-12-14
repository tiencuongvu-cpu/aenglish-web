/** B2 Unit 11, "Generations". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_11: CourseUnit = {
  level: "B2",
  no: 11,
  code: "B2-11",
  title: "Generations",
  theme: "Family and ageing",
  topic: "society",
  ielts: "Speaking Part 2: fluency strategies for the long turn; Reading: matching information",
  goals: [
    "read a feature article about three generations of a family and find which paragraph contains specific information",
    "use verbs such as remember, forget, stop, try, mean and regret with -ing or a to-infinitive, and explain the change in meaning",
    "follow a speaking lesson and note down strategies for speaking fluently",
    "use natural fillers and pause in the right places when you speak",
    "speak for two minutes about an older person without stopping, using fluency strategies",
    "write a report on a line graph with projections and an essay on a positive or negative development",
  ],

  warmup: {
    intro: "Work in small groups. Think about the oldest and the youngest people in your family.",
    questions: [
      "How many generations of your family can you name? Who is the oldest person you know in your family?",
      "What is one thing you have learnt from a grandparent or another older relative?",
      "What is one thing younger people can teach older people?",
    ],
  },

  reading: {
    title: "Three generations, one roof",
    lead: "In a narrow house in Hải Phòng, a grandmother, her son's family and two teenagers share their lives. What happens when the generations live together, and when they don't?",
    paras: [
      "Every morning at half past five, 78-year-old Mrs Phan Thị Lan climbs the stairs to the roof of her family's narrow house in Hải Phòng to water her vegetables. By the time she comes down, her son has left for work and her two grandchildren are eating the breakfast she made the night before. \"I remember carrying water from the well for my own grandmother, because there were no taps in our village then,\" she says. \"Now the water comes out of a tap, but the job is the same: you look after the people you live with.\"",
      "For centuries, households like hers were normal in Vietnam. Three generations shared one roof, grandparents helped to raise the youngest children while the parents worked, and the old were cared for by the young in return. Researchers say that this pattern is slowly changing. As more young adults move to big cities for work, and as new homes get smaller, fewer older people live with their children, and a growing number live alone or only with a husband or wife.",
      "Dr Trịnh Thu Trang, a sociologist who studies family life, warns against seeing this simply as a loss. \"Many older people tell me they prefer living independently, as long as their children are nearby,\" she explains. \"What they regret losing is not the shared house but the shared time.\" In her interviews, she found that grandparents who saw their grandchildren at least once a week felt less lonely, whether or not they lived under the same roof. Those who saw them less often were far more likely to describe their days as long and empty.",
      "Living together brings its own pressures. Mrs Lan's daughter-in-law, Hằng, admits that the first year was hard. \"We disagreed about everything: how much to feed the children, when to stop giving them sweets, whether they should sleep with the light on. At first I tried to change her habits, and that only made things worse.\" Slowly, they found a way of living together. \"She remembers to ask me now before she buys the children anything, and I've stopped worrying about small things. These days we hardly argue at all.\"",
      "Ageing also changes what grandparents can do. Mrs Lan's knees are not what they were, and last year she forgot to take her blood-pressure tablets for several days in a row, which led to a short stay in hospital. Since then, her granddaughter Mai, who is fifteen, has set up reminders on her phone. \"At first I meant to do it just for a week,\" Mai says, \"but now it's part of my routine. It means checking her tablets every evening, but I honestly don't mind.\"",
      "Outside the home, some communities are trying to bring the generations back together. In one district of Hà Nội, a public library runs a weekly session in which retired teachers help primary-school children with their reading, and in return the children show them how to make video calls and send voice messages. The librarian who started the scheme says that she tried putting up posters first, but hardly anyone came. \"Then I tried asking the children to invite their own grandparents, and within a month we had a waiting list.\"",
      "Dr Trang believes that projects like this matter more than they seem. \"Children who spend time with older people tend to be more patient and less afraid of getting old,\" she says. \"And older people who go on learning new things stay sharper for longer.\" For Mrs Lan, the lesson is simpler. \"I'll never forget holding my first grandchild,\" she says, smiling. \"I didn't know then that one day she would teach me to use a smartphone.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Matching information",
        instruction: "Which paragraph, A–G, contains the following information? Choose the correct letter.",
        items: [
          { q: "1. a description of an attempt that failed to attract people", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 5 },
          { q: "2. reasons why fewer older people live with their children", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 1 },
          { q: "3. a health problem caused by a mistake", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 4 },
          { q: "4. examples of disagreements about bringing up children", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 3 },
          { q: "5. a claim that regular contact matters more than where people live", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "When Mrs Lan was young, her grandmother's house had running water.", answer: "FALSE" },
          { q: "According to Dr Trang, many older people are happy to live apart from their children if they live close by.", answer: "TRUE" },
          { q: "Hằng and her mother-in-law still argue most days.", answer: "FALSE" },
          { q: "Mai's parents asked her to set up the reminders on her phone.", answer: "NOT GIVEN" },
          { q: "Dr Trang says that older people who keep learning stay mentally sharp for longer.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary of paragraph F. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "A library in Hà Nội holds a [[weekly]] session for two generations.",
          "In the session, [[retired teachers]] help young children with their reading.",
          "The children teach the older people to make video calls and send [[voice messages]].",
          "Posters did not work, but when children invited their grandparents, the scheme soon had a [[waiting list]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["household", "noun", "all the people who live together in one home", "In our household, everyone helps with the cooking at Tết."],
      ["generation", "noun", "all the people in a family or society born at about the same time", "My grandparents' generation grew up without television."],
      ["raise", "verb", "to look after a child until they are an adult", "She was raised by her aunt in a small village near Huế."],
      ["look after", "phrasal verb", "to take care of someone or something", "Could you look after my cat while I'm away?"],
      ["independently", "adv", "without needing help or control from other people", "At eighty-five, my grandfather still lives independently."],
      ["regret", "verb", "to feel sorry about something you did or did not do", "I regret not asking my grandmother more about her childhood."],
      ["lonely", "adj", "unhappy because you are alone or have no one to talk to", "Moving to a new city can be lonely at first."],
      ["daughter-in-law", "noun", "the wife of your son", "Her daughter-in-law makes the best spring rolls in the family."],
      ["routine", "noun", "the things you do regularly, usually in the same order", "Walking by the lake is part of his morning routine."],
      ["retired", "adj", "no longer working because of age", "My retired uncle now volunteers at the local school."],
      ["ageing", "noun", "the process of getting older", "Regular exercise can slow down some effects of ageing."],
      ["patient", "adj", "able to wait or accept problems calmly", "Be patient: learning a language takes time."],
      ["sharp", "adj", "quick to notice and understand things", "My great-aunt is ninety, but her memory is still very sharp."],
      ["elderly", "adj", "old (a polite word)", "The bus has special seats for elderly passengers."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "My parents both worked, so I was mostly [[raised]] by my grandparents.",
          "Since my aunt [[retired]], she has taken up painting.",
          "There are five people in our [[household]]: my parents, my brother, my grandmother and me.",
          "Teachers of young children need to be very [[patient]].",
          "Many students feel [[lonely]] in their first few weeks away from home.",
          "He doesn't [[regret]] leaving his job to look after his father.",
        ],
      },
    ],
  },

  grammar: {
    title: "Verb + -ing or to-infinitive: a change in meaning",
    notice:
      "Find these pairs in the text. Do the verbs in each pair mean the same thing? I remember carrying water from the well. / She remembers to ask me now. • At first I tried to change her habits. / I tried asking the children to invite their own grandparents. • At first I meant to do it just for a week. / It means checking her tablets every evening.",
    rules: [
      ["remember / forget + -ing", "I remember carrying water from the well for my own grandmother", "A memory of something you did earlier. The action came first, the remembering later."],
      ["remember / forget + to-infinitive", "she forgot to take her blood-pressure tablets for several days in a row", "An action you need to do. The remembering (or forgetting) comes first, then the action (or not)."],
      ["stop + -ing / stop + to-infinitive", "I've stopped worrying about small things", "stop + -ing = end an activity. stop + to = stop one activity in order to do another: Don't stop to correct every small mistake."],
      ["try + to-infinitive / try + -ing", "At first I tried to change her habits", "try to = make an effort to do something difficult. try + -ing = do something as an experiment to see what happens: I tried asking the children…"],
      ["mean + to-infinitive / mean + -ing", "At first I meant to do it just for a week", "mean to = intend. mean + -ing = involve, have as a result: It means checking her tablets every evening."],
    ],
    signals: {
      head: ["Verb", "+ -ing", "+ to-infinitive"],
      rows: [
        ["remember / forget", "a memory of the past", "a duty or task"],
        ["stop", "end an activity", "in order to do something else"],
        ["try", "an experiment", "a difficult effort"],
        ["regret", "sorry about the past", "sorry to give bad news (formal)"],
        ["go on", "continue the same thing", "move on to something new"],
        ["mean", "involve", "intend"],
      ],
    },
    vn: "Tiếng Việt dùng cùng một từ \"nhớ\" cho cả hai nghĩa, nên người học hay nói \"I remember to visit Huế when I was six\" (sai). Mẹo: việc ĐÃ xảy ra rồi mới nhớ lại → V-ing (remember visiting). Việc CẦN làm, nhớ trước rồi mới làm → to V (remember to visit).",
    trap: [
      { wrong: "I remember to visit my grandparents' village when I was six.", right: "I remember visiting my grandparents' village when I was six.", why: "This is a memory of a past action, so use -ing." },
      { wrong: "My grandfather stopped to drive when he was eighty.", right: "My grandfather stopped driving when he was eighty.", why: "He ended the activity, so use stop + -ing. stop to drive would mean he stopped something else in order to drive." },
      { wrong: "Don't forget locking the door when you leave.", right: "Don't forget to lock the door when you leave.", why: "This is a task to do in the future, so use forget + to-infinitive." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the correct answer.",
        items: [
          { q: "Please remember ___ your grandmother on her birthday.", options: ["calling", "to call"], answer: 1 },
          { q: "I'll never forget ___ the sea for the first time.", options: ["seeing", "to see"], answer: 0 },
          { q: "We stopped ___ some fruit on the way to the hospital.", options: ["buying", "to buy"], answer: 1 },
          { q: "If the baby won't sleep, try ___ her a song.", options: ["singing", "to sing"], answer: 0 },
          { q: "Moving to Đà Nẵng would mean ___ our friends behind.", options: ["to leave", "leaving"], answer: 1 },
          { q: "My uncle went on ___ for the same company until he retired.", options: ["working", "to work"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete with the correct form",
        instruction: "Write the verb in brackets as -ing or to-infinitive.",
        items: [
          "I meant (phone) [[to phone]] you yesterday, but I forgot.",
          "My grandfather regrets (not / study) [[not studying]] English when he was young.",
          "I tried (lift) [[to lift]] the box, but it was far too heavy.",
          "Have you stopped (eat) [[eating]] meat completely?",
          "After the long walk, she went on (cook) [[to cook]] dinner for twelve people.",
        ],
      },
      {
        kind: "open",
        title: "C. Explain the difference",
        instruction: "Explain the difference in meaning between the two sentences in each pair.",
        items: [
          { q: "a) He stopped talking to his neighbour. b) He stopped to talk to his neighbour.", answer: "a) He no longer talks to his neighbour (the activity ended). b) He was doing something else, for example walking, and stopped so that he could talk to his neighbour." },
          { q: "a) I remember locking the door. b) I remembered to lock the door.", answer: "a) I have a memory of locking it earlier. b) I did not forget the task: I locked it." },
          { q: "a) Try opening the window. b) I tried to open the window.", answer: "a) A suggestion: open it and see if that helps (an experiment). b) I made an effort to open it, probably without success." },
        ],
      },
    ],
  },

  listening: {
    title: "Speaking class: keeping going in Part 2",
    context:
      "You will hear an IELTS teacher, Ms Harper, with two students, Huy and Thảo. Huy practises a Part 2 long turn, and Ms Harper gives advice on fluency. (IELTS Listening Section 3 style)",
    speakers: {
      "Ms Harper": "female, British, experienced IELTS teacher, warm and direct",
      Huy: "male, Vietnamese, student, nervous at first",
      "Thảo": "female, Vietnamese, student, curious",
    },
    script: [
      ["Ms Harper", "Right, Huy, you've had your minute to prepare. The topic is \"Describe an older person you admire.\" Off you go."],
      ["Huy", "OK. Er, I want to talk about my grandfather. He was a teacher of, um, the subject about, er... sorry. Sorry, can I start again?"],
      ["Ms Harper", "Let's stop there for a moment. Don't worry, it happens to everyone. What went wrong, do you think?"],
      ["Huy", "I couldn't remember the name of the subject he taught, and then my mind just went blank."],
      ["Ms Harper", "Right. So, first tip: if you forget a word, don't stop. Describe it instead. You could say \"the subject about maps and countries\". The examiner wants to hear you keep going. And don't stop to correct every small mistake, either."],
      ["Thảo", "Can I ask something? Is it OK to use fillers like \"um\" and \"well\"?"],
      ["Ms Harper", "A few are fine, and natural ones like \"well\", \"let me think\" or \"you know\" are much better than silence. But if you say \"um\" every three words, it sounds like hesitation. Try to pause at the end of an idea, not in the middle of a phrase."],
      ["Huy", "And what about the notes? I wrote full sentences, and then I couldn't find my place."],
      ["Ms Harper", "That's very common. Write keywords only, five or six, one for each part of the card. Then glance down when you finish a point and go on to talk about the next one."],
      ["Thảo", "How long should we talk for?"],
      ["Ms Harper", "Keep going until the examiner stops you, and that'll be at two minutes. If you run out of ideas, add an example or a short story. Stories are great for fluency, because you already know the order of events."],
      ["Huy", "OK. Can I try again?"],
      ["Ms Harper", "Go ahead."],
      ["Huy", "Well, I'd like to talk about my grandfather, who's eighty-one now. He taught geography for nearly forty years in a village school in Thái Bình. What I admire most is his patience. When I was little, he'd spend hours answering my questions, and he never once got annoyed. He's quite elderly now and he can't walk very far, but he still reads the newspaper every morning, and he loves passing on stories about the old days. Actually, I remember sitting with him in the yard one summer while he told me about his own childhood, and I think that's when I started to love history."],
      ["Ms Harper", "Much better! You didn't stop once, and that story at the end was lovely. One thing for next time: try to slow down a little at the start. Nerves make people rush."],
      ["Huy", "Thanks. That felt much easier."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Questions 1–4. Choose the correct letter, A, B or C.",
        items: [
          { q: "1. Why did Huy stop during his first attempt?", options: ["He did not understand the topic.", "He could not remember a word.", "He had run out of time."], answer: 1 },
          { q: "2. What does Ms Harper say about fillers?", options: ["Candidates should avoid them completely.", "They always sound like hesitation.", "A few natural ones are better than silence."], answer: 2 },
          { q: "3. Why does Ms Harper recommend adding a short story?", options: ["The speaker already knows the order of events.", "Examiners give extra marks for stories.", "It makes the talk shorter and simpler."], answer: 0 },
          { q: "4. What does Ms Harper tell Huy to do next time?", options: ["speak more quickly", "slow down a little at the start", "use fewer examples"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Questions 5–10. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Forgotten word: don't stop; [[describe]] it instead",
          "Fillers: pause at the end of an [[idea]], not in the middle of a phrase",
          "Notes: write five or six [[keywords]], one for each part of the card",
          "Keep talking until the examiner stops you, at [[2|two]] minutes",
          "Huy's grandfather taught geography for nearly [[40|forty]] years",
          "What Huy admires most about his grandfather: his [[patience]]",
        ],
      },
    ],
  },

  pron: {
    title: "Fillers and natural pausing",
    explain: [
      "Fluent speakers pause too, but they pause in the right places: at the end of a thought group (a phrase or a clause), not in the middle of one. \"When I was little / he'd spend hours answering my questions\" sounds natural; \"When I was / little he'd spend\" does not.",
      "When you need time to think, use a short, natural filler instead of silence or a long \"ummm\": well, let me think, you know, I mean, actually, the thing is. Say it lightly and quickly, then continue.",
      "Don't fill every pause. Two or three fillers in a two-minute talk sound natural; one in every sentence sounds like hesitation.",
    ],
    drill: [
      "Well, / I'd like to talk about my grandmother, / who's seventy-six now.",
      "When I was about ten, / I used to spend every summer / at her house.",
      "Let me think. / I suppose the main reason / is her patience.",
      "Actually, / that's probably why / I remember it so well.",
      "I mean, / she never really gave lessons. / She just let me watch.",
      "The thing is, / some things simply take time.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the most natural pause?",
        instruction: "Read each sentence aloud. Choose the most natural place for a short pause (/).",
        items: [
          { q: "My grandfather taught geography for nearly forty years.", options: ["My grandfather / taught geography for nearly forty years.", "My / grandfather taught geography for nearly forty years.", "My grandfather taught geography for / nearly forty years."], answer: 0 },
          { q: "When I was little he'd spend hours answering my questions.", options: ["When I / was little he'd spend hours answering my questions.", "When I was little he'd spend / hours answering my questions.", "When I was little / he'd spend hours answering my questions."], answer: 2 },
          { q: "She's quite elderly now but she still reads the newspaper.", options: ["She's quite / elderly now but she still reads the newspaper.", "She's quite elderly now / but she still reads the newspaper.", "She's quite elderly now but she still / reads the newspaper."], answer: 1 },
          { q: "Which filler is best when you need a moment to find an idea?", options: ["Let me think.", "Ummmmmm.", "Sorry, sorry, I start again."], answer: 0 },
          { q: "Which filler is best before you add a surprising detail?", options: ["Er, er, er…", "Finally,", "Actually,"], answer: 2 },
          { q: "Which filler is best before you explain what you meant?", options: ["In conclusion,", "I mean,", "Firstly,"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you live with your family at the moment?",
      "How often do you see your grandparents or other older relatives?",
      "What do you usually do together as a family?",
      "Do you think families spend enough time together these days?",
    ],
    card: {
      cue: "Describe an older person in your family who taught you something important.",
      points: ["who the person is", "what they taught you", "how they taught it"],
      explain: "and explain why it was important to you.",
    },
    notes: [
      "grandmother (mother's side), 76, Nam Định",
      "taught: cooking → really patience",
      "summers aged 10; clay stove; burnt the rice",
      "no lessons: watch, mistakes, try again",
      "now: remember her before exams; I cook for her",
    ],
    model: {
      band: "around Band 7",
      text:
        "OK, so I'd like to talk about my grandmother on my mother's side, who's seventy-six now and lives in Nam Định. She's the person who taught me how to cook, and, well, more importantly, how to be patient.\n\nWhen I was about ten, I used to spend every summer holiday at her house. She had a small kitchen with, um, what do you call it, a clay stove that burns wood, and every morning she let me help her make breakfast. At first, I just wanted to finish quickly so I could go out and play. I remember trying to make the fire bigger so the rice would cook faster, and of course I burnt the whole pot. I thought she'd be angry, but she just laughed and said, \"Good food doesn't like to be rushed.\"\n\nSo how did she teach me? I mean, she never really gave lessons. She just let me watch, make mistakes and try again. Actually, that's probably why I remember it so well, because I learnt everything by doing it myself.\n\nWhy was it important? Well, let me think. I'm quite an impatient person by nature, and to be honest I still am sometimes. But whenever I'm stressed, for example before an exam, I remember standing next to her in that hot little kitchen, waiting for the rice. It reminds me that some things simply take time. She's quite elderly now and can't cook much any more, so these days I cook for her when I visit, and I like to think she's proud of me.",
    },
    part3: [
      "What can young people learn from older people?",
      "Is it better for older people to live with their families or independently?",
      "How has the role of grandparents changed in your country?",
    ],
    phrases: [
      "Well, more importantly, …",
      "what do you call it, …",
      "I remember … -ing …",
      "I mean, …",
      "Well, let me think.",
      "Actually, that's probably why …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (line graph with projections)",
        task: 1,
        prompt:
          "The graph below shows the percentage of the population aged 65 and over in three countries in 1990 and 2010, with projections for 2030 and 2050 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Population aged 65 and over (% of total population)",
          head: ["Year", "Eastland", "Northia", "Southmere"],
          rows: [
            ["1990", "6", "12", "4"],
            ["2010", "8", "16", "5"],
            ["2030 (projected)", "14", "22", "7"],
            ["2050 (projected)", "22", "27", "10"],
          ],
        },
        target: "160–190 words",
        plan: [
          { role: "Intro", idea: "Paraphrase; mention the projections", develop: ["percentage of the population aged 65 and over → proportion of people aged 65 or older"] },
          { role: "Overview", idea: "All rise; Northia oldest, Southmere youngest; Eastland fastest", develop: ["is expected to / is projected to for the future"] },
          { role: "Body 1", idea: "The past: 1990 and 2010", develop: ["Northia 12 → 16 (twice Eastland, three times Southmere in 1990)", "Eastland 6 → 8, Southmere 4 → 5"] },
          { role: "Body 2", idea: "The projections: 2030 and 2050", develop: ["Eastland 14 → 22 (almost triple from 2010)", "gap with Northia: 8 points → 5 points", "Southmere doubles to 10"] },
        ],
        model:
          "The graph shows the proportion of people aged 65 or older in Eastland, Northia and Southmere in 1990 and 2010, together with projections for 2030 and 2050.\n\nOverall, the share of older people rose in all three countries and is expected to keep rising. Northia had the oldest population throughout the period, while Southmere had the youngest, but the fastest growth is predicted for Eastland.\n\nIn 1990, 12% of Northia's population were aged 65 or over, twice the figure for Eastland (6%) and three times that for Southmere (4%). By 2010, these figures had increased to 16%, 8% and 5% respectively.\n\nThe projections suggest much sharper growth in the following decades. Eastland's figure is expected to reach 14% by 2030 and 22% by 2050, almost three times its 2010 level. As a result, the gap between Eastland and Northia, which is predicted to reach 27%, will narrow from eight percentage points to just five. Southmere is likely to remain the youngest of the three, although its proportion of older people is projected to double, from 5% to 10%.",
        trap: "Past figures need past tenses (rose, had increased by 2010). Projections need future forms: is expected to, is predicted to, is likely to, will. Do not describe a projection as if it has already happened.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (positive or negative development)",
        task: 2,
        prompt:
          "In many countries, more and more older people live alone rather than with their children or other relatives. Is this a positive or a negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–300 words",
        plan: [
          { role: "Introduction", idea: "Paraphrase; clear answer", develop: ["some benefits, but mainly negative unless families stay connected"] },
          { role: "Body 1", idea: "Positive side", develop: ["independence; less tension at home", "a sign of better pensions and healthcare"] },
          { role: "Body 2", idea: "Negative side (stronger)", develop: ["loneliness → poorer health; nobody notices a fall", "children miss grandparents' stories and patience"] },
          { role: "Body 3", idea: "What really matters", develop: ["regular contact: same neighbourhood, weekly visits, daily calls"] },
          { role: "Conclusion", idea: "Repeat the answer", develop: ["largely negative because of isolation; families should stay close"] },
        ],
        model:
          "In many countries, it is becoming increasingly common for older people to live on their own instead of with their children. In my view, this trend has some clear benefits, but overall it is a negative development unless families make an effort to stay connected.\n\nThere are certainly positive aspects. Many older people value their independence and prefer to organise their days in their own way, without having to fit in with a busy family. Living separately can also reduce the tension that arises when three generations share a small home. Moreover, the fact that older people can afford to live alone often reflects better pensions and healthcare, which is a sign of progress.\n\nHowever, the disadvantages seem more serious to me. The greatest risk is loneliness, which is linked to poorer physical and mental health. An older person who lives alone may go for days without a proper conversation, and if they fall or become ill, nobody may notice for some time. The younger generation also loses out. Children who grow up without regular contact with their grandparents miss the chance to hear family stories and to learn patience from people with a lifetime of experience.\n\nThis does not mean that every family must live under one roof. What matters is regular contact. Living in the same neighbourhood, visiting every weekend or simply making a daily phone call can give older people many of the benefits of a shared home while protecting their independence.\n\nIn conclusion, although living alone gives older people more freedom, I believe it is largely a negative development, because it too often leads to isolation. Families should therefore try to stay close, even if they do not share a house.",
        trap: "\"Is this positive or negative?\" asks for your judgement. You may mention both sides, but make it clear which side is stronger for you, and keep the same answer from the introduction to the conclusion.",
      },
    ],
  },

  study: {
    grammar: [
      ["remember + -ing (a memory)", "I remember carrying water from the well for my own grandmother", "the action happened first; now you remember it"],
      ["forget + to-infinitive (a task)", "she forgot to take her blood-pressure tablets for several days in a row", "she did not do something she needed to do"],
      ["try + -ing (an experiment)", "Then I tried asking the children to invite their own grandparents", "do something to see if it works"],
      ["mean + -ing (involve)", "It means checking her tablets every evening", "mean + -ing = involve; mean to = intend"],
    ],
    vocab: [
      ["households", "people who live together in one home"],
      ["independently", "without help from other people"],
      ["regret", "feel sorry about something"],
      ["lonely", "unhappy because you are alone"],
      ["routine", "things you do regularly"],
      ["sharper", "quicker to notice and understand"],
    ],
    phrases: [
      "three generations shared one roof",
      "look after the people you live with",
      "living independently",
      "under the same roof",
      "part of my routine",
      "bring the generations back together",
      "a waiting list",
      "my mind just went blank",
    ],
    sentences: [
      "What they regret losing is not the shared house but the shared time.",
      "Children who spend time with older people tend to be more patient and less afraid of getting old.",
      "It reminds me that some things simply take time.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "I'll never forget [[meeting|seeing|holding]] my baby cousin for the first time.",
        "Please remember [[to buy]] some medicine for Grandma on your way home.",
        "My grandparents [[raised]] me while my parents worked in Hà Nội.",
        "Since he [[retired]], my grandfather has gone on learning English online.",
        "If you can't sleep, try [[drinking]] a glass of warm milk.",
        "Many older people prefer to live [[independently]], as long as their family is nearby.",
      ],
    },
  ],

  vnTip:
    "Luyện Part 2 mỗi ngày: bấm giờ 1 phút để ghi 5–6 từ khoá, rồi nói liền 2 phút và ghi âm lại. Khi nghe lại, đánh dấu những chỗ bạn im lặng quá lâu hoặc nói \"ờ\" giữa cụm từ. Lần sau, thay bằng \"Well,\" hoặc \"Let me think,\" và dừng ở cuối ý, không dừng giữa ý.",
};
