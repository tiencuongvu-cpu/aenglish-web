/** B2 Unit 11, "Generations". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_11: CourseUnit = {
  level: "B2",
  no: 11,
  code: "B2-11",
  title: "Generations",
  theme: "Family and ageing",
  topic: "society",
  ielts: "B2 First Writing: essay and article; B2 First Speaking: long turn and collaborative task; B2 First Reading Part 7: multiple matching; B2 First Listening Parts 2 and 4",
  goals: [
    "read a feature article about three generations of a family and find which paragraph contains specific information",
    "use verbs such as remember, forget, stop, try, mean and regret with -ing or a to-infinitive, and explain the change in meaning",
    "follow a speaking lesson and note down strategies for speaking fluently",
    "use natural fillers and pause in the right places when you speak",
    "compare photographs of older people's lives without long pauses, using fluency strategies, and discuss with a partner what older people need (B2 First Speaking)",
    "write a B2 First essay on where older people should live and an article about the best advice you ever got",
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
    lead: "In a narrow house in Liverpool, a grandmother, her son's family and two teenagers share their lives. What happens when the generations live together, and when they don't?",
    paras: [
      "Every morning at half past five, 78-year-old Mrs Laura Parker climbs the stairs to the roof of her family's narrow house in Liverpool to water her vegetables. By the time she comes down, her son has left for work and her two grandchildren are eating the breakfast she made the night before. \"I remember carrying water from the well for my own grandmother, because there were no taps in our village then,\" she says. \"Now the water comes out of a tap, but the job is the same: you look after the people you live with.\"",
      "For centuries, households like hers were common in many parts of the world, including the north of England. Three generations shared one roof, grandparents helped to raise the youngest children while the parents worked, and the old were cared for by the young in return. Researchers say that this pattern is slowly changing. As more young adults move to big cities for work, and as new homes get smaller, fewer older people live with their children, and a growing number live alone or only with a husband or wife.",
      "Dr Rachel Edwards, a sociologist who studies family life, warns against seeing this simply as a loss. \"Many older people tell me they prefer living independently, as long as their children are nearby,\" she explains. \"What they regret losing is not the shared house but the shared time.\" In her interviews, she found that grandparents who saw their grandchildren at least once a week felt less lonely, whether or not they lived under the same roof. Those who saw them less often were far more likely to describe their days as long and empty.",
      "Living together brings its own pressures. Mrs Parker's daughter-in-law, Jane, admits that the first year was hard. \"We disagreed about everything: how much to feed the children, when to stop giving them sweets, whether they should sleep with the light on. At first I tried to change her habits, and that only made things worse.\" Slowly, they found a way of living together. \"She remembers to ask me now before she buys the children anything, and I've stopped worrying about small things. These days we hardly argue at all.\"",
      "Ageing also changes what grandparents can do. Mrs Parker's knees are not what they were, and last year she forgot to take her blood-pressure tablets for several days in a row, which led to a short stay in hospital. Since then, her granddaughter Mia, who is fifteen, has set up reminders on her phone. \"At first I meant to do it just for a week,\" Mia says, \"but now it's part of my routine. It means checking her tablets every evening, but I honestly don't mind.\"",
      "Outside the home, some communities are trying to bring the generations back together. In one district of London, a public library runs a weekly session in which retired teachers help primary-school children with their reading, and in return the children show them how to make video calls and send voice messages. The librarian who started the scheme says that she tried putting up posters first, but hardly anyone came. \"Then I tried asking the children to invite their own grandparents, and within a month we had a waiting list.\"",
      "Dr Bennett believes that projects like this matter more than they seem. \"Children who spend time with older people tend to be more patient and less afraid of getting old,\" she says. \"And older people who go on learning new things stay sharper for longer.\" For Mrs Laura, the lesson is simpler. \"I'll never forget holding my first grandchild,\" she says, smiling. \"I didn't know then that one day she would teach me to use a smartphone.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Reading skills: Matching information",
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
        kind: "match",
        title: "B2 First Reading Part 7: Multiple matching",
        instruction: "For questions 1–6, choose from the paragraphs (A–G). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        items: [
          {
            q: "In which paragraph does the writer describe the daily routine of an older woman?",
            answer: 0,
          },
          {
            q: "explain why fewer older people now live with their children?",
            answer: 1,
          },
          {
            q: "report that regular contact matters more than sharing a home?",
            answer: 2,
          },
          {
            q: "describe disagreements about how to bring up children?",
            answer: 3,
          },
          {
            q: "describe a young person helping an older relative with her health?",
            answer: 4,
          },
          {
            q: "describe a scheme in which two age groups teach each other?",
            answer: 5,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary of paragraph F. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "A library in London holds a [[weekly]] session for two generations.",
          "In the session, [[retired teachers]] help young children with their reading.",
          "The children teach the older people to make video calls and send [[voice messages]].",
          "Posters did not work, but when children invited their grandparents, the scheme soon had a [[waiting list]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["household", "noun", "all the people who live together in one home", "In our household, everyone helps with the cooking at Christmas."],
      ["generation", "noun", "all the people in a family or society born at about the same time", "My grandparents' generation grew up without television."],
      ["raise", "verb", "to look after a child until they are an adult", "She was raised by her aunt in a small village near York."],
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
          { q: "Moving to Brighton would mean ___ our friends behind.", options: ["to leave", "leaving"], answer: 1 },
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
      "You will hear an IELTS teacher, Ms Harper, with two students, Harry and Sarah. Harry practises a Part 2 long turn, and Ms Harper gives advice on fluency.",
    speakers: {
      "Ms Harper": "female, British, experienced IELTS teacher, warm and direct",
      Harry: "male, student, nervous at first",
      "Sarah": "female, student, curious",
    },
    script: [
      ["Ms Harper", "Right, Harry, you've had your minute to prepare. The topic is \"Describe an older person you admire.\" Off you go."],
      ["Harry", "OK. Er, I want to talk about my grandfather. He was a teacher of, um, the subject about, er... sorry. Sorry, can I start again?"],
      ["Ms Harper", "Let's stop there for a moment. Don't worry, it happens to everyone. What went wrong, do you think?"],
      ["Harry", "I couldn't remember the name of the subject he taught, and then my mind just went blank."],
      ["Ms Harper", "Right. So, first tip: if you forget a word, don't stop. Describe it instead. You could say \"the subject about maps and countries\". The examiner wants to hear you keep going. And don't stop to correct every small mistake, either."],
      ["Sarah", "Can I ask something? Is it OK to use fillers like \"um\" and \"well\"?"],
      ["Ms Harper", "A few are fine, and natural ones like \"well\", \"let me think\" or \"you know\" are much better than silence. But if you say \"um\" every three words, it sounds like hesitation. Try to pause at the end of an idea, not in the middle of a phrase."],
      ["Harry", "And what about the notes? I wrote full sentences, and then I couldn't find my place."],
      ["Ms Harper", "That's very common. Write keywords only, five or six, one for each part of the card. Then glance down when you finish a point and go on to talk about the next one."],
      ["Sarah", "How long should we talk for?"],
      ["Ms Harper", "Keep going until the examiner stops you, and that'll be at two minutes. If you run out of ideas, add an example or a short story. Stories are great for fluency, because you already know the order of events."],
      ["Harry", "OK. Can I try again?"],
      ["Ms Harper", "Go ahead."],
      ["Harry", "Well, I'd like to talk about my grandfather, who's eighty-one now. He taught geography for nearly forty years in a village school in Norfolk. What I admire most is his patience. When I was little, he'd spend hours answering my questions, and he never once got annoyed. He's quite elderly now and he can't walk very far, but he still reads the newspaper every morning, and he loves passing on stories about the old days. Actually, I remember sitting with him in the yard one summer while he told me about his own childhood, and I think that's when I started to love history."],
      ["Ms Harper", "Much better! You didn't stop once, and that story at the end was lovely. One thing for next time: try to slow down a little at the start. Nerves make people rush."],
      ["Harry", "Thanks. That felt much easier."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B2 First Listening Part 4: Multiple choice",
        instruction: "For each question, choose the best answer (A, B or C).",
        items: [
          { q: "1. Why did Harry stop during his first attempt?", options: ["He did not understand the topic.", "He could not remember a word.", "He had run out of time."], answer: 1 },
          { q: "2. What does Ms Harper say about fillers?", options: ["Candidates should avoid them completely.", "They always sound like hesitation.", "A few natural ones are better than silence."], answer: 2 },
          { q: "3. Why does Ms Harper recommend adding a short story?", options: ["The speaker already knows the order of events.", "Examiners give extra marks for stories.", "It makes the talk shorter and simpler."], answer: 0 },
          { q: "4. What does Ms Harper tell Harry to do next time?", options: ["speak more quickly", "slow down a little at the start", "use fewer examples"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B2 First Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence. Write ONE WORD AND/OR A NUMBER, or a short phrase, as you hear it.",
        items: [
          "If you forget a word, don't stop; [[describe]] it instead.",
          "Pause at the end of an [[idea]], not in the middle of a phrase.",
          "In your notes, write five or six [[keywords]], one for each part of the card.",
          "Keep talking until the examiner stops you at [[2|two]] minutes.",
          "Harry's grandfather taught geography for nearly [[40|forty]] years.",
          "What Harry admires most about his grandfather is his [[patience]].",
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
    exam: "B2 First",
    part1: [
      "Do you live with your family at the moment?",
      "How often do you see your grandparents or other older relatives?",
      "What do you usually do together as a family?",
      "Do you think families spend enough time together these days?",
    ],
    pictures: [
      "Three generations of a family are eating dinner together at a crowded table in a small flat.",
      "An elderly woman is living on her own. She is talking to her grandson on a video call on a tablet in her tidy living room.",
    ],
    longTurn: {
      task: "Your photographs show older people living in different situations. Compare the photographs, and say what might be good and difficult about each situation.",
      question: "What might be good and difficult about each situation?",
      partner: "Would you like to live with your grandparents? Why or why not?",
    },
    collab: {
      task: "Here are some things that can help older people to have a good life, and a question for you to discuss.",
      question: "How important are these things for older people to have a good life?",
      prompts: ["living near family", "staying active", "having friends of the same age", "learning new skills", "feeling useful"],
      decide: "Which one is the most important?",
    },
    model: {
      band: "B2 First: a strong answer (Grade A)",
      text:
        "In both photographs, we can see older people, but their situations are quite different. In the first, a grandfather is having dinner with his whole family, while in the second, an elderly woman who lives alone is talking to her grandson on a video call.\n\nThe good thing about the first situation is that the grandfather never feels lonely, and he can help with the children. On the other hand, the flat looks very crowded, so there's probably not much privacy for anyone.\n\nThe woman in the second picture seems happy and independent. Her home is tidy and calm, and she can still keep in touch with her family. The difficult part might come if she falls ill, because there's nobody there to help her. I'd also imagine that a video call isn't the same as a hug.\n\nI remember visiting my own grandmother every Sunday, and I think that regular visits matter more than where people live.",
    },
    part4: [
      "What can young people learn from older people?",
      "Is it better for older people to live with their families or independently?",
      "How has the role of grandparents changed in your country?",
    ],
    phrases: [
      "The good thing about … is that …",
      "there's probably not much privacy",
      "The difficult part might come if …",
      "I remember visiting …",
      "I'd never stop to think about …",
      "Don't forget that …",
      "I'd agree with you there.",
      "It's between … and …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B2 First Part 1 (essay)",
        task: 2,
        prompt:
          "In your English class you have been talking about families. Now, your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and giving reasons for your point of view.\n\nIs it better for older people to live with their children than on their own?\n\nNotes. Write about:",
        notes: ["loneliness and support", "independence and privacy", "your own idea"],
        target: "Write your essay in 140–190 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "It depends on health; living close by may be best", develop: [] },
          { role: "Note 1", idea: "Loneliness and support", develop: ["company, help if ill; grandchildren benefit"] },
          { role: "Note 2", idea: "Independence and privacy", develop: ["own routine; no arguments about small things"] },
          { role: "Own idea", idea: "Living close by", develop: ["the same street or building: both benefits"] },
          { role: "Conclusion", idea: "Living near, not necessarily together", develop: [] },
        ],
        model:
          "In my grandparents' generation, it was normal for older people to live with their children. Today, more and more of them live alone. In my view, neither option is always better; what matters most is being close.\n\nLiving with family has clear advantages. Older people are less likely to feel lonely, and if they become ill, someone is there to help them immediately. Grandchildren also benefit from their stories and experience.\n\nOn the other hand, many older people want to keep their independence. They have their own routine, and they may not enjoy sharing a kitchen or a television with three generations. Small arguments can easily become big ones in a crowded home.\n\nPerhaps the best solution is for families to live near each other, in the same street or even the same building. That way, older people can keep their privacy, but their children can still drop in every day.\n\nIn conclusion, I believe living close to family is better than living either together or far apart.",
        trap: "\"Neither option is always better\" is a real point of view, but only if you explain what you would choose instead. An essay that ends with \"it depends\" and nothing more has no conclusion.",
      },
      {
        label: "Writing 2 · B2 First Part 2 (article)",
        task: 2,
        prompt:
          "You see this announcement in an English-language magazine.\n\nArticles wanted: The best advice I ever got\nTell us about a piece of advice an older person gave you. Who gave it to you, what did they say, and how has it helped you?\n\nWrite your article.",
        target: "Write your answer in 140–190 words in an appropriate style.",
        plan: [
          { role: "Title", idea: "The advice itself", develop: ["\"Stop to look\""] },
          { role: "Who", idea: "Grandmother, the market", develop: [] },
          { role: "The advice", idea: "Verb + -ing / to-infinitive", develop: ["stop to look before you decide; try asking"] },
          { role: "How it helped", idea: "Choosing a university", develop: [] },
          { role: "Ending", idea: "Advice for the reader", develop: [] },
        ],
        model:
          "\"Stop to look\"\n\nMy grandmother never went to university, but she was the wisest person I have ever known. When I was ten, she used to take me to the market with her every Saturday, and that is where she gave me the best advice I have ever had.\n\nI remember watching her buy mangoes. While other customers grabbed the first ones they saw, she always stopped to look at every stall before she decided. \"If you stop to look,\" she told me, \"you will never regret what you choose.\"\n\nAt the time, I thought she was just talking about fruit. Years later, though, when I was trying to choose a university, I remembered her words. Instead of applying to the most famous one, I visited four, talked to students and compared the courses. I am now studying at the smallest of them, and I love it.\n\nSo, next time you have an important decision to make, try doing what she did. Stop to look.",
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
      "I remember watching her buy mangoes.",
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
        "My grandparents [[raised]] me while my parents worked in London.",
        "Since he [[retired]], my grandfather has gone on learning English online.",
        "If you can't sleep, try [[drinking]] a glass of warm milk.",
        "Many older people prefer to live [[independently]], as long as their family is nearby.",
      ],
    },
  ],

  vnTip:
    "Luyện Part 2 mỗi ngày: bấm giờ 1 phút để ghi 5–6 từ khoá, rồi nói liền 2 phút và ghi âm lại. Khi nghe lại, đánh dấu những chỗ bạn im lặng quá lâu hoặc nói \"ờ\" giữa cụm từ. Lần sau, thay bằng \"Well,\" hoặc \"Let me think,\" và dừng ở cuối ý, không dừng giữa ý.",
};
