/** Academic IELTS Band 5–7, Unit 7, "Families across generations". Original material. The writer, the people, the project and all data are invented. */
import type { CourseUnit } from "../types";

export const I5_07: CourseUnit = {
  level: "I5",
  no: 7,
  code: "I5-07",
  title: "Families across generations",
  theme: "Family and ageing",
  topic: "society",
  ielts: "Reading Yes, No, Not Given · Listening Part 1 · Task 1 pie charts · Speaking Part 2",
  goals: [
    "answer Yes / No / Not Given questions by finding the writer's opinion, not just the facts",
    "use used to, would and the past simple to talk and write about past habits and states",
    "complete a Listening Part 1 form and notice when a speaker corrects an answer",
    "pronounce used to /juːstə/ and the weak forms of would and to",
    "give a Part 2 talk about an older person you admire, with past habits and clear reasons",
    "write a Task 1 report comparing two pie charts and a Task 2 essay on whether a trend is positive or negative",
  ],

  warmup: {
    intro: "Work in pairs. Compare your families, then tell the class one thing that surprised you.",
    questions: [
      "How many people lived in your home when you were a child? Who were they?",
      "What did your grandparents use to do every day when you were small?",
      "Do you think families today are closer or less close than in the past?",
    ],
  },

  reading: {
    title: "Under one roof",
    lead: "Fewer Vietnamese families now live with three generations under one roof. A writer who grew up in such a home asks what has been lost, and what has not.",
    paras: [
      "When I was a child, I lived in a narrow house in Nam Định with my parents, my sister and my grandparents. My grandmother used to get up at five every morning, long before anyone else. She would light the stove, boil water for tea and sweep the courtyard, and by the time the rest of us woke up, the rice was already cooking. In the evenings, my grandfather would sit by the door and tell stories about his youth in the countryside, which my sister and I had heard many times but never tired of. It was a crowded, noisy upbringing, and I did not have a room of my own until I left for university.",
      "That house now belongs to another family, and households like ours are becoming rare. In one northern province, the proportion of homes in which three generations live together fell from 38% in 1999 to 17% in 2024. The reasons are not hard to find. Young people leave their villages to study or to work in factories and offices in the cities, and many never return. Those who earn a good salary prefer a flat of their own, and the flats that cities are building are designed for small families, not for extended families of grandparents, parents and children. Rising land prices make matters worse: a house large enough for three generations is now far beyond the reach of most young workers.",
      "Some commentators, nostalgic for the past, describe these changes as the end of the Vietnamese family. I do not share their alarm. It is easy to remember the warmth of the old three-generation home and forget everything else. In my grandmother's house, there was very little privacy, arguments between my mother and my grandmother were frequent, and almost all of the cooking, cleaning and caring was done by women, often without thanks. People who miss that world rarely miss those parts of it.",
      "Nor has the family simply disappeared; in many cases, it has changed its shape. Thousands of grandparents now move from the countryside to the city for several years to look after their grandchildren while both parents work. Without them, many young parents could not afford to keep their jobs. In my view, this contribution is seriously undervalued. Grandparents who spend their seventies carrying toddlers up and down the stairs of city apartments are doing essential work, yet they are rarely mentioned when economists explain the country's growth.",
      "The real challenge lies elsewhere. The population is ageing quickly, and the number of people over 65 is expected to double within the next twenty years. Many of them will live in villages that the young have left; in some communes, more than a third of residents are already over sixty. The danger, as I see it, is not that older people live in smaller households; plenty of them enjoy their independence. It is that they become isolated, with no one to notice when they are ill or simply to talk to at the end of the day. Loneliness is harder to measure than poverty, but it can be just as damaging to health.",
      "There are encouraging signs. Video calls allow grandparents to watch their grandchildren grow up from hundreds of kilometres away, and some community centres have started programmes that bring the generations together. In one district of Hà Nội, university students visit older residents once a week, help them with their phones and record their life stories for a local archive. The students say they learn as much as they teach, and several of the residents now teach them traditional recipes and songs in return. Of course, a screen cannot hold your hand or bring you a bowl of soup, and no app will ever replace a visit. But these small schemes show that connection does not depend on living under one roof.",
      "The house in Nam Định is gone, and I have no wish to bring it back. What I would like to keep from it is something simpler: the habit of making time for the oldest members of the family, and the belief that they still have something to give. That habit can survive in a two-room flat as well as in a large family home, provided that we choose to keep it.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the writer's views, NO if it contradicts them, or NOT GIVEN if it is impossible to say what the writer thinks. These questions test opinions, so look for the writer's own voice: I do not share, In my view, as I see it, Of course.",
        items: [
          { q: "The writer's childhood home was free from family disagreements.", answer: "NO" },
          { q: "People who feel nostalgic about the old family home tend to forget its disadvantages.", answer: "YES" },
          { q: "Grandparents who care for their grandchildren should receive payment from the government.", answer: "NOT GIVEN" },
          { q: "For many older people, isolation is a bigger danger than living in a small household.", answer: "YES" },
          { q: "Video calls can completely replace visits to older relatives.", answer: "NO" },
          { q: "The student visiting scheme should be introduced across the whole country.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "Every morning, the writer's grandmother got up at [[five]], before the rest of the family.",
          "According to the writer, the flats being built in cities are designed for [[small families]].",
          "The writer says that loneliness is more difficult to measure than [[poverty]].",
          "In one Hà Nội district, students record older residents' [[life stories]] for a local archive.",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "What does the writer say about young people who move to the cities?", options: ["Most of them return home after a few years.", "Many of them never go back to their villages.", "They usually live with relatives in the city."], answer: 1 },
          { q: "Why does the writer mention economists in paragraph D?", options: ["to show that grandparents' work is not recognised", "to explain why grandparents move to the cities", "to argue that the economy is growing too fast"], answer: 0 },
          { q: "What is the writer's main point in the final paragraph?", options: ["The old family home should be brought back.", "Small flats are better for families than large houses.", "Making time for older relatives matters more than the type of home."], answer: 2 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["generation", "noun", "all the people in a family or society born at about the same time", "Three generations of my family celebrate Tết together every year."],
      ["household", "noun", "all the people who live together in one home", "The average household in my city now has fewer than four people."],
      ["upbringing", "noun", "the way a child is cared for and taught while growing up", "She had a strict upbringing, but a very happy one."],
      ["extended family", "noun", "a family that includes grandparents, aunts, uncles and cousins, not only parents and children", "On holidays, my whole extended family meets at my grandparents' house."],
      ["nostalgic", "adj", "feeling happy and a little sad when you think about the past", "Old photographs always make my father feel nostalgic."],
      ["privacy", "noun", "being able to be alone, without other people seeing or hearing you", "Teenagers often want more privacy than their parents expect."],
      ["look after", "phrasal verb", "take care of someone", "My aunt looks after her grandchildren every afternoon."],
      ["undervalued", "adj", "not given the importance or respect that it deserves", "The work of family carers is often undervalued."],
      ["toddler", "noun", "a very young child who is learning to walk", "Our neighbour's toddler loves chasing the cat."],
      ["ageing", "adj / noun", "becoming older; the process of growing old", "An ageing population needs more doctors and nurses."],
      ["isolated", "adj", "alone and without much contact with other people", "Older people in remote villages can feel very isolated."],
      ["loneliness", "noun", "the unhappy feeling of being alone", "Regular visits can reduce loneliness among older people."],
      ["independence", "noun", "the freedom to live and make decisions without help from others", "My grandmother values her independence and refuses to move in with us."],
      ["retire", "verb", "stop working, usually because you have reached a certain age", "My father plans to retire at sixty and open a small café."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "My grandparents [[look after]] my little brother while my parents are at work.",
          "In a big family, it is hard to find any [[privacy]].",
          "Since my grandfather [[retired]], he has started growing vegetables.",
          "Many older people who live alone suffer from [[loneliness]].",
          "Listening to old songs makes my mother feel [[nostalgic]].",
          "The village has become very [[isolated]] since the bus service stopped.",
          "My cousin is a [[toddler]], so he cannot go up the stairs alone yet.",
          "She values her [[independence]] and still does her own shopping at 85.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "Vietnam has a rapidly ___ population.", options: ["aged", "ageing", "age"], answer: 1 },
          { q: "Most young people today live in small ___, not with their extended family.", options: ["households", "housewives", "housings"], answer: 0 },
          { q: "The work that grandparents do is seriously ___.", options: ["undervalue", "valueless", "undervalued"], answer: 2 },
          { q: "I had a very happy ___ in a small fishing village.", options: ["upbringing", "bringing up", "growing"], answer: 0 },
          { q: "This photo shows four ___ of my family together.", options: ["generals", "generations", "generators"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Used to, would and the past simple for past habits",
    notice:
      "Look at paragraph A. Find the verbs that describe what the writer's grandparents did again and again. Which ones use used to, and which use would? Then find a verb that describes a state (not an action) in the past. Why does the writer not use would with it?",
    rules: [
      ["used to + infinitive: past habits AND past states", "My grandmother used to get up at five every morning", "Something that was true or happened regularly in the past but is not true now. Works with actions (get up, visit) and states (live, have, be)."],
      ["would + infinitive: repeated past actions only", "She would light the stove, boil water for tea and sweep the courtyard", "Used after the habit has been introduced, often with used to first. Very natural in a Part 2 story. NOT for states: not I would live in Nam Định."],
      ["past simple: single events and habits with a time phrase", "I did not have a room of my own until I left for university.", "Use it for one finished event, or for a habit when you say how long or how often: I visited them every summer for ten years."],
      ["negative and question: didn't use to / Did … use to …?", "Did your grandparents use to live with you?", "After did and didn't, write use to (no -d)."],
      ["be / get used to + -ing (a different meaning)", "He's used to living alone now.", "be used to = be familiar with, not find strange. Do not mix it with used to + infinitive."],
    ],
    vn: "Tiếng Việt dùng \"hồi đó … thường\" cho mọi thói quen trong quá khứ, nên người học hay dùng would cho cả trạng thái: \"I would have long hair\" là sai. Với trạng thái (live, have, be, like) chỉ dùng used to hoặc quá khứ đơn. Ngoài ra, sau did và didn't phải viết \"use to\", không có -d.",
    trap: [
      { wrong: "When I was small, I would live with my grandparents in Nam Định.", right: "When I was small, I used to live with my grandparents in Nam Định.", why: "live is a state, not a repeated action, so would is not possible. Use used to or the past simple." },
      { wrong: "I didn't used to like vegetables, but now I love them.", right: "I didn't use to like vegetables, but now I love them.", why: "After did or didn't, use the base form use to." },
      { wrong: "My grandmother is used to cook for ten people every day.", right: "My grandmother used to cook for ten people every day.", why: "A past habit is used to + infinitive. is used to + -ing means 'is familiar with': She is used to cooking for ten people." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer. In some sentences, two forms are possible in English, but only one option here is correct.",
        items: [
          { q: "My grandfather ___ a bicycle to work every day.", options: ["would ride", "is used to ride", "use to ride"], answer: 0 },
          { q: "We ___ in a small house near the river when I was a child.", options: ["would live", "used to live", "were used to live"], answer: 1 },
          { q: "___ your family use to celebrate Tết in the countryside?", options: ["Were", "Used", "Did"], answer: 2 },
          { q: "My parents moved to Hà Nội in 2005, and I ___ there.", options: ["was born", "used to be born", "would be born"], answer: 0 },
          { q: "After forty years in the city, my aunt ___ the noise.", options: ["used to", "is used to", "would"], answer: 1 },
          { q: "I ___ have a lot of friends at primary school, but I do now.", options: ["wouldn't", "didn't used to", "didn't use to"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. used to, would or the past simple?",
        instruction: "Complete the story with the correct form of the verb in brackets. Use used to, would or the past simple. Where more than one form is possible, either answer is accepted.",
        items: [
          "As a child, I [[used to live|lived]] in a small village near Huế. (live)",
          "Every summer, my cousins [[would come|used to come|came]] to stay for a month. (come)",
          "We [[would swim|used to swim|swam]] in the river every afternoon. (swim)",
          "My grandmother [[used to have|had]] a garden full of fruit trees. (have)",
          "In 2010, my family [[moved]] to the city. (move)",
          "I [[didn't use to|did not use to]] like the city, but now I love it. (not / like)",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from students' Part 2 answers and essays. Each has one mistake with used to or would. Write the correct sentence.",
        items: [
          { q: "When I was young, I would have very long hair.", answer: "When I was young, I used to have (or had) very long hair." },
          { q: "My grandfather use to tell us stories every night.", answer: "My grandfather used to tell us stories every night." },
          { q: "In the past, people are used to live with their parents after marriage.", answer: "In the past, people used to live with their parents after marriage." },
          { q: "Did you used to visit your grandparents often?", answer: "Did you use to visit your grandparents often?" },
          { q: "I used to go to Đà Lạt last year with my family.", answer: "I went to Đà Lạt last year with my family." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 1: a family memory project",
    context: "You will hear a university student phoning a local museum to arrange an interview for her grandfather, who will share his memories of the past. First, look at the form and the questions.",
    speakers: {
      Daniel: "male, British, friendly project assistant at a local museum",
      Emily: "female, university student with a light Australian accent, about 20",
    },
    script: [
      ["Daniel", "Good morning, Old Town Memory Project, Daniel speaking."],
      ["Emily", "Hi. I'm calling because I heard that you're looking for older people to interview about life in this city in the past. I'd like to put my grandfather's name forward, if that's possible."],
      ["Daniel", "That's wonderful. Yes, we're recording interviews until the end of March. Can I take a few details?"],
      ["Emily", "Sure."],
      ["Daniel", "What's your grandfather's full name?"],
      ["Emily", "It's Albert Mercer. The family name is Mercer, M-E-R-C-E-R."],
      ["Daniel", "M-E-R-C-E-R. Thanks. And how old is he?"],
      ["Emily", "He's 85. Oh, no, sorry, he'll be 85 next month. He's 84 now."],
      ["Daniel", "84. And what did he do for a living?"],
      ["Emily", "Well, he trained as a teacher, but he only taught for a couple of years. For most of his life he was a tailor. He had a little shop near the old market, and people used to come from all over the city to have clothes made for Christmas. He retired about twenty years ago."],
      ["Daniel", "A tailor. Lovely. We're especially interested in everyday life, so that's perfect. Is there anything in particular he'd like to talk about?"],
      ["Emily", "He talks about the tram a lot. He used to ride it to his shop every morning, and he still remembers the sound of the bell. That's his favourite topic, really."],
      ["Daniel", "That's a popular one. Quite a few people have talked about the tram, and it's fascinating how differently each of them remembers it."],
      ["Daniel", "Great, I'll put down the tram. Now, the interviews usually take about an hour and a half. Which day of the week would suit him best?"],
      ["Emily", "Mornings are best, because he gets tired in the afternoon. Monday would be ideal. Oh, actually, no, he goes to the clinic on Monday mornings. Could it be Wednesday?"],
      ["Daniel", "Wednesday morning's fine. We can do the interview here at the museum, in our recording room, or one of our team can come to you."],
      ["Emily", "Your recording room is on the second floor, isn't it? He finds stairs quite difficult these days, so could someone come to his home?"],
      ["Daniel", "Of course. The interviewer will ring you to arrange that. One more thing: could he look out some old photographs before the interview? They often help people remember details, and with his permission we can copy them for our exhibition."],
      ["Emily", "He's got boxes of them. I'll help him choose a few."],
      ["Daniel", "If you can, write on the back of each one roughly when and where it was taken. Even just the year is a great help to us."],
      ["Emily", "I'll ask him. He usually remembers exactly, even the names of everyone in the picture."],
      ["Daniel", "Perfect. And can I ask how you heard about the project? Was it one of our posters?"],
      ["Emily", "No, my lecturer mentioned it in class. I'm studying history at university, and she said you were looking for student volunteers, too."],
      ["Daniel", "We are, so you're very welcome to join us. Will someone from the family be with him during the interview?"],
      ["Emily", "I'd like to be there, if that's all right."],
      ["Daniel", "Absolutely. In fact, we encourage it. Older people often relax more when a grandchild is in the room. And afterwards, every family receives a copy of the recording on a USB stick and a printed booklet with the main stories from the interview."],
      ["Emily", "Oh, he'll love that. He always says that nobody wants to hear old people's stories any more."],
      ["Daniel", "Well, we certainly do. Right, I think that's everything for now. You'll get a call from the interviewer later this week."],
      ["Emily", "Thank you so much. I'll tell him tonight. He'll be really pleased."],
      ["Daniel", "And do think about volunteering yourself. We're training new interviewers on the first Saturday of next month, and we'd love to have a history student on the team."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 1: Form completion",
        instruction:
          "Complete the form. Write ONE WORD AND/OR A NUMBER for each answer. Speakers in Part 1 often change their minds or correct themselves (no, sorry; actually), so write the final answer, not the first one you hear.",
        items: [
          "Name of person to interview: Mr Albert [[Mercer]]",
          "Age: [[84]]",
          "Main job before retiring: [[tailor]]",
          "Favourite topic: the [[tram]]",
          "Day for interview: [[Wednesday]] morning",
          "Place of interview: at his [[home]]",
          "Please bring: old [[photographs]]",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 1: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "How did Emily hear about the project?", options: ["from a poster", "from her lecturer", "from her grandfather"], answer: 1 },
          { q: "Who will be with Emily's grandfather during the interview?", options: ["a doctor from the clinic", "Emily herself", "a student volunteer"], answer: 1 },
          { q: "What will the family receive after the interview?", options: ["a video and a certificate", "copies of the exhibition photographs", "a recording and a printed booklet"], answer: 2 },
        ],
      },
    ],
    pause: 21,
  },

  pron: {
    title: "used to /juːstə/ and weak forms",
    explain: [
      "used to for past habits sounds like one word, /ˈjuːstə/: one /s/, one /t/ and a weak /ə/ at the end. Do not say /juːzd tuː/. The same sound is used in be used to (familiar with): I'm used to it /ˈjuːstə/.",
      "When used is a passive verb (= was used by someone), it has a /z/ sound: /juːzd/. This room is used /juːzd/ for meetings.",
      "In fast speech, would is weak, /wəd/, or becomes 'd after a pronoun: He'd sit by the door. Weak forms like these make a Part 2 story sound fluent and natural, which helps both Fluency and Pronunciation.",
    ],
    drill: [
      "used to /ˈjuːstə/ · I used to · we used to · she used to",
      "My grandmother used to get up at five.",
      "We used to visit them every summer.",
      "He'd sit by the door and tell stories.",
      "She'd light the stove and boil water for tea.",
      "I'm used to living in a small flat now.",
      "This room is used /juːzd/ for family photos.",
    ],
    practice: [
      {
        kind: "choice",
        title: "/juːst/ or /juːzd/?",
        instruction: "Say each sentence aloud. How is used pronounced?",
        items: [
          { q: "I used to walk to school with my cousins.", options: ["/juːst/", "/juːzd/"], answer: 0 },
          { q: "These old tools were used by my grandfather.", options: ["/juːst/", "/juːzd/"], answer: 1 },
          { q: "She's used to getting up early.", options: ["/juːst/", "/juːzd/"], answer: 0 },
          { q: "The money was used to repair the roof.", options: ["/juːst/", "/juːzd/"], answer: 1 },
          { q: "We used to have a dog called Mực.", options: ["/juːst/", "/juːzd/"], answer: 0 },
          { q: "In fast speech, how is would usually pronounced in 'He would sit by the door'?", options: ["/wʊd/ with full stress", "/wəd/ or 'd", "/wəʊld/"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you have a large or a small family?",
      "How often do you see your grandparents or other older relatives?",
      "What did you use to do with your family at weekends when you were a child?",
      "Do you think you will live near your parents in the future?",
    ],
    card: {
      cue: "Describe an older person you admire.",
      points: ["who this person is", "how you know him or her", "what this person used to do or still does"],
      explain:
        "and explain why you admire this person. In your minute, write two or three key words for each point and one small story that shows the person's character. Use used to and would for the past habits, and keep two or three clear reasons for the last part (First, … Second, … And finally, …), because examiners listen for a talk that is organised as well as fluent.",
    },
    notes: [
      "Mr Thanh, next door, nearly 80",
      "engineer at a power station → retired",
      "radios, fans: free repairs; I'd watch",
      "chess on the pavement every summer evening",
      "patient; never stops learning (tablet); generous",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about Mr Thanh, who used to live next door to us when I was growing up in Hà Nội. He must be nearly eighty now, and he still lives in the same narrow house at the end of our lane.\n\nHe used to be an engineer at a power station, but by the time I knew him, he had already retired. What I remember most is that his front room was always full of broken things. Neighbours would bring him radios, fans and rice cookers, and he would repair them for free, or sometimes for a bag of fruit. When I was about ten, I used to sit on a little plastic stool and watch him work, and he would explain what each part did, even though I didn't understand half of it.\n\nHe also taught me to play chess. On summer evenings, he would set up a board on the pavement, and any child who wanted to play could sit down opposite him. He never let us win, but he always showed us where we had gone wrong.\n\nI admire him for a few reasons. First, he's incredibly patient. I've never heard him raise his voice. Second, he believes that you should never stop learning. A few years ago, he taught himself to use a tablet so that he could read engineering magazines online. And finally, he's always given his time to other people without expecting anything back. I think if I'm half as generous as he is when I'm old, I'll be quite happy.",
    },
    part3: [
      "What can young people learn from older people?",
      "How has family life in your country changed over the last thirty years?",
      "Should adult children be responsible for looking after their ageing parents?",
      "What can governments do to help older people who live alone?",
    ],
    phrases: [
      "I'd like to talk about …, who used to …",
      "By the time I knew him, he had already …",
      "What I remember most is that …",
      "Neighbours would bring him …",
      "When I was about ten, I used to …",
      "I admire him for a few reasons.",
      "And finally, …",
      "If I'm half as … as he is when I'm old, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Pie charts",
        task: 1,
        prompt:
          "The two pie charts show the types of household in a northern province of Vietnam in 1999 and 2024 (practice data). The figures are given in the table below. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Types of household, 1999 and 2024 (% of all households)",
          head: ["Type of household", "1999", "2024"],
          rows: [
            ["Three generations together", "38", "17"],
            ["Couple with children", "41", "44"],
            ["Couple without children", "9", "16"],
            ["One person living alone", "5", "13"],
            ["Other", "7", "10"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the prompt", develop: ["show → compare", "types of household → how households were made up"] },
          { role: "Overview", idea: "The two or three biggest features, no figures", develop: ["three-generation homes fell sharply; smaller households more common", "couples with children the largest group in both years"] },
          { role: "Body 1", idea: "The two biggest groups in 1999 and how they changed", develop: ["couples with children 41% → 44%", "three generations 38% → 17% (more than halved)"] },
          { role: "Body 2", idea: "The three smaller groups, which all grew", develop: ["couples without children 9% → 16%", "one person 5% → 13%: fastest relative growth", "other 7% → 10%"] },
        ],
        model:
          "The pie charts compare the types of household in a northern province of Vietnam in 1999 and 2024.\n\nOverall, the proportion of three-generation households fell sharply over the period, while smaller households became more common. Couples living with their children made up the largest group in both years.\n\nIn 1999, couples with children accounted for 41% of all households, closely followed by three-generation families at 38%. By 2024, however, the share of three-generation households had more than halved to 17%, whereas the figure for couples with children rose slightly to 44%. As a result, the gap between these two groups widened from just three percentage points to twenty-seven.\n\nThe other three categories all grew. The proportion of couples living without children increased from 9% to 16%. Single-person households saw the most dramatic relative growth, rising from just 5% to 13%, and other types of household went up from 7% to 10%.\n\nIn short, by 2024 three-generation households were only slightly more common than couples without children, and homes in the province had become noticeably smaller.",
        trap:
          "Pie charts show proportions, not numbers of people, so write the proportion of / the share of / accounted for, never the number of households increased. Compare the two years for each category instead of describing one whole chart and then the other, and keep every figure exactly as it is in the chart.",
      },
      {
        label: "Writing Task 2 · Positive or negative development",
        task: 2,
        prompt:
          "Many young adults now live far away from their parents and grandparents. Is this a positive or negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro + Body 1", idea: "Position: mainly positive for the young, with a cost for older people; benefit 1: opportunities and independence", develop: ["higher salary, experience in a growing industry", "managing money and solving problems alone"] },
          { role: "Body 2 + 3", idea: "Distance need not weaken families; the downside for older relatives", develop: ["video calls, holidays at home, money sent home", "parents left alone in the countryside → loneliness"] },
          { role: "Conclusion", idea: "Positive overall, but older relatives must not be left isolated", develop: ["restate the position", "families and communities must act"] },
        ],
        model:
          "In many countries, including Vietnam, it is increasingly common for young adults to live hundreds of kilometres away from their parents and grandparents, usually because of study or work. In my opinion, this trend is largely positive for young people themselves, but it has some negative effects on older family members that should not be ignored.\n\nOn the positive side, moving away gives young adults opportunities that they could not find at home. A graduate from a small town who takes a job in Hà Nội or Hồ Chí Minh City can earn a much higher salary and gain experience in a growing industry. Living independently also forces young people to manage their own money and solve problems without their parents' help, which makes them more mature and confident.\n\nMoreover, distance does not necessarily weaken family relationships. Cheap transport and video calls mean that many young people speak to their parents every day and return home for Tết and other holidays. Some even send part of their salary home, which improves the living standards of the whole family.\n\nHowever, the trend has a clear downside for older people. When all the children in a family leave, their parents and grandparents may be left alone in the countryside, with no one to help them when they are ill. Over time, this can lead to loneliness and poorer health, especially for those who live in remote areas.\n\nIn conclusion, I believe that young adults living far from their families is a positive development overall, because it widens their opportunities and helps them to grow up. Nevertheless, families and local communities need to make sure that older relatives are not left isolated.",
      },
    ],
  },

  study: {
    grammar: [
      ["used to + infinitive for a past habit", "My grandmother used to get up at five every morning", "a habit that is no longer true"],
      ["would + infinitive for repeated past actions", "She would light the stove, boil water for tea and sweep the courtyard", "only for actions, not states; natural in stories"],
      ["used to for a past state", "He used to be an engineer at a power station", "would is not possible with be, live, have"],
      ["past simple for a single finished event", "I did not have a room of my own until I left for university", "one event at a finished time; not used to or would"],
    ],
    vocab: [
      ["upbringing", "the way a child is cared for while growing up"],
      ["extended families", "families with grandparents, aunts, uncles and cousins"],
      ["nostalgic", "feeling happy and sad about the past"],
      ["privacy", "being able to be alone"],
      ["undervalued", "not given the respect it deserves"],
      ["isolated", "alone and without much contact"],
      ["loneliness", "the feeling of being alone"],
      ["independence", "the freedom to live without help"],
    ],
    phrases: [
      "three generations live together",
      "a room of my own",
      "I do not share their alarm",
      "look after their grandchildren",
      "seriously undervalued",
      "as I see it",
      "living under one roof",
      "accounted for 41% of all households",
    ],
    sentences: [
      "Loneliness is harder to measure than poverty, but it can be just as damaging to health.",
      "But these small schemes show that connection does not depend on living under one roof.",
      "Overall, the proportion of three-generation households fell sharply over the period, while smaller households became more common.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "My grandmother [[used to]] get up at five every morning.",
        "In the evenings, my grandfather [[would]] sit by the door and tell stories.",
        "[[Did]] your family use to live in the countryside?",
        "I didn't [[use]] to like the city, but now I love it.",
        "My aunt is used to [[living]] alone now.",
        "In a crowded house, there was very little [[privacy]].",
        "Many grandparents move to the city to [[look after]] their grandchildren.",
        "Older people in remote villages can easily become [[isolated]].",
        "Regular visits can help to reduce [[loneliness]].",
      ],
    },
  ],

  vnTip:
    "Với Yes / No / Not Given, câu hỏi hỏi về quan điểm của tác giả, không chỉ về sự kiện. Hãy tìm những cụm như \"In my view\", \"as I see it\", \"I do not share\". Nếu tác giả nói điều ngược lại thì là NO; nếu tác giả không bày tỏ ý kiến về điều đó thì là NOT GIVEN, dù bạn đoán được tác giả có thể nghĩ gì. Ở Task 1 dạng biểu đồ tròn, luôn viết \"the proportion of\" hoặc \"the share of\", không viết \"the number of\".",
};
