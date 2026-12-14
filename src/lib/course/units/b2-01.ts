/** B2 Unit 1, "Who are you?". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_01: CourseUnit = {
  level: "B2",
  no: 1,
  code: "B2-01",
  title: "Who are you?",
  theme: "Identity",
  topic: "society",
  ielts: "Speaking Part 2: describe a person; narrative tenses in a personal story",
  goals: [
    "read a personal story and follow the order of past events",
    "use the past simple, past continuous and past perfect to tell a story clearly",
    "understand a podcast in which two people describe someone who shaped them",
    "say the weak form of had in fluent speech",
    "describe a person who influenced you for two minutes in IELTS Speaking Part 2",
    "write a Task 1 report on survey data and a Task 2 opinion essay about character",
  ],

  warmup: {
    intro: "Work with a partner. Think about the things that make you who you are.",
    questions: [
      "If you had to describe yourself in three words, which words would you choose?",
      "Who in your family are you most like? In what way?",
      "Has your personality changed since you were a child? How?",
    ],
  },

  reading: {
    title: "The violin in the cupboard",
    lead: "Thảo had always been 'the sensible one' in her family. Then, one wet afternoon in Nam Định, she found something that made her ask who she really was.",
    paras: [
      "I grew up believing that I knew exactly who I was. My parents were both accountants, my older brother was already studying finance by the time I started secondary school, and the conversation at our dinner table was mostly about numbers. I was quiet and careful, I always finished my homework early, and relatives liked to call me 'the sensible one'. I never questioned the label. In fact, I was rather proud of it. When I chose to study economics at university in Hà Nội, nobody was surprised, least of all me.",
      "The afternoon that changed things came in the summer of my second year. My grandmother had died the previous spring, and my mother had asked me to help her clear the old family house in Nam Định before it was sold. It was raining heavily, and we were sorting through a cupboard full of blankets when my hand touched something hard. Underneath the blankets, wrapped in a faded silk scarf, there was a violin case. I had visited that house almost every Tết for nineteen years, but I had never seen it before.",
      "Inside the case, along with the violin, there was a bundle of letters and a black-and-white photograph. In the photo, a young woman was standing on a stage, holding the same violin and smiling at someone outside the picture. It took me a moment to realise that the young woman was my grandmother. My mother sat down on the floor beside me. 'She played in a small orchestra before she got married,' she said quietly. 'She stopped when your grandfather's family needed her in the shop. She never liked talking about it.'",
      "I spent the next few weeks reading the letters. Most of them had been written by a friend from the orchestra, and they described rehearsals, concerts in small towns and long journeys on crowded trains. The grandmother I remembered had been a patient, practical woman who ran a shop and kept careful accounts. The woman in the letters was someone else: adventurous, funny and a little rebellious. Both, I slowly understood, had been real. She had simply put one part of herself away, like the violin in the cupboard.",
      "That discovery made me look at my own upbringing differently. I had always assumed that my personality was fixed, that I was careful by nature and that creative people were a different kind of person. Now I wondered how much of 'the sensible one' was really me, and how much was a role I had been given as a child and had accepted without thinking. Psychologists often say that families hand out roles in this way: the clever one, the funny one, the rebel. The roles are rarely chosen, but they can last a lifetime.",
      "I did not drop out of university to become a musician. I am still a careful person, and I still enjoy economics. But in October of that year I signed up for violin lessons at a small music centre near my flat. I was by far the oldest beginner in the class; most of the other students were about nine. For the first two months, the sounds I produced were terrible, and my flatmate bought earplugs. By the following summer, however, I had learned to play a simple folk song that my grandmother had mentioned in one of her letters.",
      "I played it for my mother on the anniversary of my grandmother's death. She cried a little, and then she laughed and told me a story about her own childhood that I had never heard. I realise now that identity is not one label that a family gives you. It is more like a house with several rooms, and some of them may stay closed for years. I am glad I opened one of mine while I was still young enough to enjoy it.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          {
            q: "In paragraph A, the writer says that as a child she",
            options: ["often argued with her family about her future.", "accepted the way her family described her.", "wanted to become an accountant like her parents."],
            answer: 1,
          },
          {
            q: "Why had the grandmother stopped playing the violin?",
            options: ["She had lost the violin on a train.", "Her friend from the orchestra had moved away.", "Her husband's family needed her in the shop."],
            answer: 2,
          },
          {
            q: "What is the writer's main point in paragraph G?",
            options: ["People should follow the career their family chooses.", "Parts of a person's identity can stay hidden for a long time.", "Music is the best way to remember someone who has died."],
            answer: 1,
          },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "The writer's family were surprised when she decided to study economics.", answer: "FALSE" },
          { q: "The writer had seen the violin case on an earlier visit to the house.", answer: "FALSE" },
          { q: "The writer's mother already knew that the grandmother had played in an orchestra.", answer: "TRUE" },
          { q: "The grandmother's friend from the orchestra later became a famous musician.", answer: "NOT GIVEN" },
          { q: "The writer's violin teacher was surprised by her age.", answer: "NOT GIVEN" },
          { q: "The writer could play a complete song less than a year after her first lesson.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "The violin case was wrapped in a faded [[silk scarf]].",
          "The letters described concerts in small towns and long journeys on [[crowded trains]].",
          "Psychologists say that families often hand out [[roles]] such as the clever one or the funny one.",
          "During the writer's first months of lessons, her flatmate bought [[earplugs]].",
          "The writer compares identity to a [[house]] with several rooms.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["sensible", "adj", "practical and careful; making good decisions", "It was sensible to leave early because of the rain."],
      ["label", "noun", "a word used to describe a person, often too simply", "Try not to put a label like 'lazy' on a child."],
      ["sort through", "phrasal verb", "look at a group of things to organise them or find something", "I sorted through my old school books and gave half of them away."],
      ["faded", "adj", "less bright than before because it is old", "He was wearing a faded blue T-shirt."],
      ["realise", "verb", "begin to understand something that you did not know before", "I didn't realise how late it was until I looked at my phone."],
      ["adventurous", "adj", "happy to try new and exciting things", "My aunt is very adventurous; she once travelled alone across Laos."],
      ["rebellious", "adj", "not willing to do what parents, teachers or rules say", "He was a rebellious teenager, but now he's a calm and patient teacher."],
      ["upbringing", "noun", "the way your parents care for you and teach you as a child", "She had a strict upbringing in a small town."],
      ["assume", "verb", "believe something is true without checking", "Don't assume that quiet people are unfriendly."],
      ["by nature", "phrase", "as part of a person's basic character", "My brother is generous by nature."],
      ["drop out of", "phrasal verb", "leave a school or course before it is finished", "He dropped out of the course after a month."],
      ["sign up for", "phrasal verb", "agree to join a course or activity", "I've signed up for a weekend cooking class."],
      ["anniversary", "noun", "the same date as an important event in an earlier year", "My parents celebrated their twentieth wedding anniversary in Đà Lạt."],
      ["identity", "noun", "who a person is; the qualities that make them different from others", "Language is an important part of our identity."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "My cousin is very [[adventurous]]: last year she went rock climbing in Hà Giang.",
          "I've [[signed up for]] an online photography course that starts next week.",
          "Don't [[assume]] that he's unfriendly; he's just shy with new people.",
          "She had a happy [[upbringing]] on a farm outside Thái Bình.",
          "It took me years to [[realise]] how much my parents had done for me.",
          "The old poster on the wall had [[faded]] in the sun.",
        ],
      },
    ],
  },

  grammar: {
    title: "Narrative tenses: past simple, past continuous and past perfect",
    notice:
      "Look at paragraph B. Which action was in progress when something else happened? Which action happened before the afternoon in the story? It was raining heavily, and we were sorting through a cupboard full of blankets when my hand touched something hard. / My grandmother had died the previous spring.",
    rules: [
      ["Past simple: the main events, in order", "in October of that year I signed up for violin lessons", "the main actions of the story, one after another"],
      ["Past continuous: was / were + -ing", "It was raining heavily", "an action in progress at a moment in the story; it sets the scene"],
      ["Past continuous + when + past simple", "we were sorting through a cupboard full of blankets when my hand touched something hard", "a longer action is interrupted by a shorter one"],
      ["Past perfect: had + past participle", "My grandmother had died the previous spring", "an action BEFORE the main time of the story; it takes the reader further back"],
      ["Past perfect with never, always, by", "I had never seen it before.", "an experience or situation up to a moment in the past; by + time = before that moment"],
    ],
    signals: {
      head: ["Past continuous", "Past perfect"],
      rows: [
        ["while, as, when", "before, after, by the time, already"],
        ["at that moment, all morning", "never before, just, by then"],
        ["It was raining. / People were waiting.", "the previous spring, earlier that day"],
      ],
    },
    vn: "Tiếng Việt không đổi dạng động từ theo thời gian, nên người học hay kể chuyện chỉ bằng quá khứ đơn: \"When I arrived, the film already started.\" Nếu việc xảy ra TRƯỚC một mốc trong quá khứ, dùng had + V3: \"the film had already started\".",
    trap: [
      { wrong: "When I arrived at the party, my friends already left.", right: "When I arrived at the party, my friends had already left.", why: "They left before I arrived, so the earlier action needs the past perfect." },
      { wrong: "I was knowing her for ten years when we started working together.", right: "I had known her for ten years when we started working together.", why: "know is a state verb (no -ing form), and a period up to a past moment needs the past perfect." },
      { wrong: "While I walked home, it started to rain.", right: "While I was walking home, it started to rain.", why: "The longer background action needs the past continuous." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "By the time we got to the station, the train ___.", options: ["left", "had left", "was leaving"], answer: 1 },
          { q: "I ___ a shower when the lights went out.", options: ["had", "was having", "had had"], answer: 1 },
          { q: "She was nervous because she ___ in front of an audience before.", options: ["never spoke", "was never speaking", "had never spoken"], answer: 2 },
          { q: "My parents ___ dinner when I got home, so the kitchen smelled wonderful.", options: ["were cooking", "cooked", "have cooked"], answer: 0 },
          { q: "He didn't recognise his old school. It ___ completely.", options: ["changed", "had changed", "was changing"], answer: 1 },
          { q: "We ___ along the beach in Quy Nhơn when we saw a group of dolphins.", options: ["were walking", "had walked", "walk"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the verbs in the correct form",
        instruction: "Use the past simple, past continuous or past perfect of the verbs in brackets.",
        items: [
          "When I (open) [[opened]] the door, I saw that someone (leave) [[had left|'d left]] a present on my desk.",
          "It (rain) [[was raining]] heavily in Sa Pa when we (arrive) [[arrived]], so we couldn't see the mountains.",
          "My grandfather (work) [[had worked|had been working|'d worked]] as a teacher for forty years before he retired.",
          "I (not / recognise) [[didn't recognise|did not recognise]] Minh at first because he (grow) [[had grown|'d grown]] a beard.",
          "While the teacher (explain) [[was explaining]] the exercise, my phone (ring) [[rang]].",
        ],
      },
      {
        kind: "open",
        title: "C. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "When I came home, my sister already went to bed.", answer: "When I came home, my sister had already gone to bed." },
          { q: "I was walking to school when I was seeing an old friend.", answer: "I was walking to school when I saw an old friend." },
          { q: "She had been born in Huế in 2001.", answer: "She was born in Huế in 2001." },
          { q: "Before that day, I never thought about my grandmother's life.", answer: "Before that day, I had never thought about my grandmother's life." },
        ],
      },
    ],
  },

  listening: {
    title: "The People Who Made Us: a podcast",
    context: "You will hear part of a podcast. The host, Ngọc Anh, talks to two guests, Daniel and Hiếu, about a person who shaped who they are.",
    speakers: {
      "Ngọc Anh": "female, Vietnamese, podcast host, lively and warm",
      Daniel: "male, British, English teacher living in Hà Nội, relaxed",
      "Hiếu": "male, Vietnamese, software engineer, calm and thoughtful",
    },
    script: [
      ["Ngọc Anh", "Hello and welcome back to The People Who Made Us, the podcast about the people behind who we are. I'm Ngọc Anh, and today I've got two guests in the studio. Daniel, you first. Who did you choose?"],
      ["Daniel", "Well, I chose my old drama teacher, Mrs Patel. I was about fourteen when I met her, and to be honest, I was a pretty difficult kid. I'd just moved schools for the third time because of my dad's job, and I'd decided it wasn't worth making friends."],
      ["Ngọc Anh", "Oh, that's hard. So what happened?"],
      ["Daniel", "She was choosing students for the school play, and she asked me to read for a part. I said no, obviously. But she kept asking, every single week, until I gave in. I ended up playing an old fisherman, and I had about forty lines."],
      ["Ngọc Anh", "Forty! And how did it go?"],
      ["Daniel", "On the first night, I forgot half of them. I was standing there in a fake beard while everyone was waiting, and I just froze. But she'd taught us a trick. If you forget your line, you say the other person's name and ask them a question. So I did that, and nobody noticed."],
      ["Ngọc Anh", "That's brilliant. What did you learn from her?"],
      ["Daniel", "Mainly that being shy and being quiet aren't the same thing. I'm still quiet, but I'm not scared any more. That's partly why I became a teacher, actually."],
      ["Ngọc Anh", "Lovely. Hiếu, what about you?"],
      ["Hiếu", "I chose my grandfather. He was a carpenter in Bắc Ninh, and I spent every summer with him until I was about twelve. My parents were working long hours in Hà Nội, so they sent me to the countryside."],
      ["Ngọc Anh", "What was he like?"],
      ["Hiếu", "Very calm. Very patient. He hardly ever raised his voice. I remember one summer I'd broken a chair that he'd spent a week making. I'd been jumping on it, of course. I expected him to shout, but he just handed me a tool and said, \"Now you'll learn how to fix it.\" It took us three days."],
      ["Ngọc Anh", "Three days! And did it work?"],
      ["Hiếu", "It did. The chair's still in my parents' living room. But the real lesson was about mistakes. In my job, I write software, and things break all the time. When something goes wrong, I don't panic. I just think, okay, how do we fix it? I'm sure that comes from him."],
      ["Ngọc Anh", "Do you think you're like him in other ways?"],
      ["Hiếu", "My wife says I've got his hands, and his habit of measuring everything twice. She finds that a bit annoying, actually!"],
      ["Ngọc Anh", "Ha! Well, that's all we've got time for. Next week, we'll be talking to two sisters who run a bakery together. Thanks for listening."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          { q: "Why did Daniel not want to make friends at his new school?", options: ["He had already changed schools several times.", "He preferred to spend his time on drama.", "The other students were older than him."], answer: 0 },
          { q: "What happened on the first night of the play?", options: ["Daniel's beard fell off.", "Daniel forgot some of his lines.", "Mrs Patel had to go on stage."], answer: 1 },
          { q: "Why did Hiếu spend his summers in Bắc Ninh?", options: ["His grandfather was ill.", "He wanted to learn carpentry.", "His parents were busy working in the city."], answer: 2 },
          { q: "What does Hiếu say he learned from his grandfather?", options: ["how to deal calmly with mistakes", "how to write software", "how to build furniture quickly"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Daniel's age when he met Mrs Patel: about [[14|fourteen]]",
          "His part in the school play: an old [[fisherman]]",
          "Number of lines: about [[40|forty]]",
          "Hiếu's grandfather's job: [[carpenter]]",
          "Time needed to repair the broken chair: [[3|three]] days",
          "Habit Hiếu shares with his grandfather: measuring everything [[twice]]",
        ],
      },
    ],
  },

  pron: {
    title: "Weak forms of had",
    explain: [
      "In the past perfect, had is usually weak: /həd/ or /əd/. After a pronoun it often becomes 'd /d/: I'd, she'd, we'd, they'd.",
      "Had keeps its strong form /hæd/ in short answers (Yes, I had.) and when it is the main verb (I had a violin). Main-verb had is not contracted: say I had lunch, not I'd lunch.",
      "'d can also mean would. Look at the next verb: 'd + past participle = had (she'd left); 'd + base form = would (she'd leave).",
    ],
    drill: [
      "I'd never seen it before.",
      "She'd already left when we arrived.",
      "We'd been there for an hour.",
      "My grandmother had died the previous spring.",
      "Most of them had been written by a friend.",
      "By the summer, I'd learned a simple song.",
      "Had you met her before? Yes, I had.",
    ],
    practice: [
      {
        kind: "choice",
        title: "had or would?",
        instruction: "Say each sentence aloud. Does 'd mean had or would?",
        items: [
          { q: "She'd finished her homework before dinner.", options: ["had", "would"], answer: 0 },
          { q: "I'd love to learn the violin.", options: ["had", "would"], answer: 1 },
          { q: "They'd never been to Hội An before that trip.", options: ["had", "would"], answer: 0 },
          { q: "He'd help you if you asked him.", options: ["had", "would"], answer: 1 },
          { q: "We'd already eaten when the guests arrived.", options: ["had", "would"], answer: 0 },
          { q: "If I were you, I'd call her tonight.", options: ["had", "would"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How would your friends describe you?",
      "Have you changed much since you were a teenager?",
      "Who do you spend most of your free time with?",
      "Do you prefer to spend time alone or with other people? Why?",
    ],
    card: {
      cue: "Describe a person who has had an important influence on your life.",
      points: ["who this person is", "how you know them", "what they did or said that influenced you"],
      explain: "and explain why this influence was important to you.",
    },
    notes: [
      "Ms Hạnh, Year 10 English teacher, Thái Bình",
      "very shy, froze in first speaking test, lowest mark",
      "10 minutes after class, 2 months, recorded me, listened back on Fridays",
      "debate competition: practised for weeks, came second in province",
      "why: changed how I saw myself, now want to teach",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about my English teacher in Year 10, Ms Hạnh, who taught at my high school in Thái Bình. To be honest, she's probably the main reason I'm sitting here doing this test.\n\nWhen I first met her, I was an extremely shy student. I could read and write English quite well, but I'd never really spoken it in front of anyone. In our first speaking test, I was so nervous that I just stopped in the middle of a sentence, and I got the lowest mark in the class. I remember thinking that maybe languages just weren't for me.\n\nWhat made the difference was that she didn't give up on me. For about two months, she asked me to stay after class for ten minutes every day, and we just chatted about anything, like films or food. She recorded me on her phone, and every Friday we listened back together, which was quite embarrassing at first, but it really helped me to notice my mistakes.\n\nThen, near the end of the year, she persuaded me to join a debate competition. We'd been practising for weeks, and although I was shaking on the day, our team came second in the province.\n\nThe reason her influence was so important is that she changed how I saw myself. I'd always thought of myself as a quiet person who couldn't speak in public, but she showed me that confidence is something you can build step by step. Actually, that's why I'm now thinking about becoming a teacher myself.",
    },
    part3: [
      "Do you think children are influenced more by their parents or by their friends?",
      "How has the internet changed the people young people look up to?",
      "Is it possible for an adult to change their personality? Why or why not?",
    ],
    phrases: [
      "I'd like to talk about …",
      "When I first met her, …",
      "I'd never really … before.",
      "What made the difference was that …",
      "The reason … was so important is that …",
      "She changed how I saw myself.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the results of a survey in which adults in three age groups were asked which one thing mattered most to their sense of identity (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "What matters most to my sense of identity? (% of each age group)",
          head: ["Answer", "Aged 18–30", "Aged 31–50", "Aged 51 and over"],
          rows: [
            ["Family", "30", "42", "51"],
            ["Work or studies", "28", "31", "14"],
            ["Hometown", "9", "12", "22"],
            ["Friends", "21", "9", "7"],
            ["Hobbies and interests", "12", "6", "6"],
          ],
        },
        target: "160–190 words (at least 150 in the test)",
        plan: [
          { role: "Intro", idea: "Say what the table shows, in your own words", develop: ["shows the results of a survey → adults were asked what mattered most"] },
          { role: "Overview", idea: "The two big patterns", develop: ["family: top answer in every group, grows with age", "friends and hobbies: far more important to young adults"] },
          { role: "Body 1", idea: "What rises with age", develop: ["family 30 → 42 → 51", "hometown 9 → 22"] },
          { role: "Body 2", idea: "What falls with age", develop: ["work or studies 28 and 31, then 14", "friends 21 → 7; hobbies 12 → 6"] },
        ],
        model:
          "The table shows the results of a survey in which adults from three age groups were asked what mattered most to their sense of identity.\n\nOverall, family was the most common answer in every age group, and its importance grew with age. By contrast, friends and hobbies were chosen far more often by young adults than by older people.\n\nFamily was named by 30% of those aged 18 to 30, and this figure rose to 42% among people aged 31 to 50 and to just over half (51%) of those aged 51 and over. A similar pattern can be seen for hometown, which was selected by only 9% of the youngest group but by 22% of the oldest.\n\nWork or studies was the second most popular answer in the two younger groups, at 28% and 31%, but it fell sharply to 14% among the over-50s. Friends were chosen by 21% of the youngest adults, three times the proportion of the oldest group (7%). Finally, hobbies and interests were the least important factor for adults over 30, at just 6%, compared with 12% of the youngest respondents.",
        trap: "Do not describe every number in order. Group the answers that rise with age and the answers that fall, and keep the past simple for a survey that has finished: \"was named\", \"rose\", \"fell\".",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion)",
        task: 2,
        prompt:
          "A person's character is mostly decided by the way they were brought up as a child. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–300 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Paraphrase the statement; give a clear position", develop: ["partly agree: upbringing is a strong starting point, but adult life also changes us"] },
          { role: "Body 1", idea: "Why upbringing matters", develop: ["children copy adults: honesty, hard work", "how a family deals with problems becomes our habit"] },
          { role: "Body 2", idea: "The limits: adult experience", develop: ["leaving home, work, another culture", "example: a shy friend who changed after working in a hotel"] },
          { role: "Conclusion", idea: "Repeat the position in new words", develop: ["upbringing = starting point; people can and do change"] },
        ],
        model:
          "It is often said that the kind of person we become is decided in childhood. While I accept that upbringing has a powerful effect on our character, I do not believe that it decides everything, because experiences in adult life can also change us in important ways.\n\nOn the one hand, the way we are raised clearly shapes many of our basic habits and values. Children learn by copying the adults around them, so a child whose parents are honest and hard-working is likely to see these qualities as normal. In the same way, the way a family deals with problems, whether calmly or angrily, often becomes the way the child deals with problems as an adult. These patterns are formed so early that many people are not even aware of them.\n\nOn the other hand, character is not fixed at the age of eighteen. Leaving home, starting a job or living in another culture can force people to develop qualities they did not need before. A friend of mine, for example, had always been extremely shy at school, partly because her parents had discouraged her from speaking up. However, after she had worked in a busy hotel for two years, she became one of the most confident people I know. Her upbringing had not prepared her for this, but her experience did. Difficult events, such as illness or losing a job, can have a similar effect by teaching people patience.\n\nIn conclusion, I only partly agree with the statement. Our upbringing gives us a starting point and influences our first reactions to the world, but adult experiences continue to shape who we are. For this reason, I believe that people can, and often do, change throughout their lives.",
        trap: "An example from your own life is useful, but start each body paragraph with a general point and then use the example to support it. A whole essay about one friend is a story, not an argument.",
      },
    ],
  },

  study: {
    grammar: [
      ["past continuous + when + past simple", "we were sorting through a cupboard full of blankets when my hand touched something hard", "a longer action interrupted by a shorter one"],
      ["past perfect for an earlier event", "My grandmother had died the previous spring", "takes the reader back to a time before the main story"],
      ["past perfect + never … before", "I had never seen it before", "an experience up to a moment in the past"],
      ["by + past time + past perfect", "By the following summer, however, I had learned to play a simple folk song", "completed before that point in the past"],
    ],
    vocab: [
      ["upbringing", "the way your parents raise you"],
      ["adventurous", "happy to try new and exciting things"],
      ["rebellious", "not willing to do what you are told"],
      ["assume", "believe something without checking"],
      ["realise", "begin to understand something"],
      ["sign up for", "agree to join a course or activity"],
    ],
    phrases: ["careful by nature", "accept a role without thinking", "by far the oldest", "drop out of university", "sign up for lessons", "have an influence on someone", "change how I saw myself", "step by step"],
    sentences: ["I never questioned the label.", "Both, I slowly understood, had been real.", "I realise now that identity is not one label that a family gives you."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "When I got to the cinema, the film [[had]] already started.",
        "I [[was]] cooking dinner when my brother called.",
        "He had a strict [[upbringing]], so he still goes to bed at ten every night.",
        "My sister is very [[adventurous]]; she has tried paragliding twice.",
        "I had never [[met|seen]] my cousin from Canada before last Tết.",
        "Don't [[assume]] that everyone in a family has the same personality.",
      ],
    },
  ],

  vnTip: "Khi kể chuyện (Speaking Part 2 hoặc bài viết), hãy vẽ một đường thời gian nhỏ: đánh dấu mốc chính của câu chuyện, rồi tự hỏi việc nào xảy ra TRƯỚC mốc đó (had + V3) và việc nào đang diễn ra lúc đó (was/were + V-ing). Mỗi ngày kể lại một kỷ niệm trong 2 phút và ghi âm để nghe lại.",
};
