/** Academic IELTS Band 7–8, Unit 6, "Languages and identity". Original material. The study, the researcher, the students' project, the people and all data are invented (practice data). */
import type { CourseUnit } from "../types";

export const I7_06: CourseUnit = {
  level: "I7",
  no: 6,
  code: "I7-06",
  title: "Languages and identity",
  theme: "Language and culture",
  topic: "language",
  ielts: "Reading multiple choice and inference · Listening Part 3 · Task 2 opinion · Speaking Part 2",
  goals: [
    "answer multiple-choice questions that test inference and the writer's purpose, not just facts",
    "tell the writer's own views apart from the views of the people in a passage (Yes / No / Not Given)",
    "use it-clefts and wh-clefts to focus attention on the point that matters",
    "follow a Part 3 tutorial discussion and match reasons to examples",
    "stress the focus of a cleft sentence so the listener hears the contrast",
    "speak at length about a skill you learned, and write a qualified Task 2 opinion essay and a Task 1 bar chart report",
  ],

  warmup: {
    intro: "Work in small groups. Discuss the questions, then report the most interesting answer to the class.",
    questions: [
      "Do you speak a regional accent or dialect at home that you do not use at work or school?",
      "Do you know anyone who grew up abroad and speaks Vietnamese only at home? How well do they speak it?",
      "Does the language you speak say something about who you are? In what way?",
    ],
  },

  reading: {
    title: "The language we inherit",
    lead: "Millions of children grow up hearing one language at home and another everywhere else. A long-term study of Vietnamese families abroad asks what happens to the first language, and what its loss means.",
    paras: [
      "Ask a ten-year-old girl in Leeds whose parents grew up in Huế what language she speaks, and the answer may take longer than you expect. At home she understands almost everything her grandmother says in Vietnamese, but she replies in English. At school she is simply English. On a visit to Huế last summer, relatives praised her Vietnamese and then laughed, kindly enough, at her accent. Linguists would call her a heritage speaker: someone who grew up hearing a family language that is not the main language of the society around them. Her situation is so common that it is easy to forget how complicated it is.",
      "For much of the twentieth century, the received wisdom among teachers, and even many doctors, was that children of migrant families should leave the family language behind as quickly as possible. Two languages, it was feared, would confuse a young mind and hold back progress at school. That belief has not survived the evidence. Study after study has found that children can grow up with two languages without any lasting disadvantage, and some research suggests that managing two systems may even sharpen the ability to switch attention between tasks. Yet the old advice lingers in many homes, often passed on by people who were themselves told to stop speaking their parents' language.",
      "A ten-year project led by the sociolinguist Dr Trần Minh Khoa has followed 300 families of Vietnamese origin in three English-speaking cities, recording how language use changes as children grow up. The pattern it describes is strikingly consistent. Most children start school able to hold a simple conversation in Vietnamese. By the age of twelve, fewer than a third still use it with their brothers and sisters, even though most continue to understand their parents. Linguists call this gradual loss attrition, but the word suggests something more sudden than what the families described. The language does not vanish so much as retreat: from the playground to the dinner table, and from the dinner table to the occasional phone call with grandparents.",
      "Dr Khoa is wary of blaming parents for this decline. In his view, the decisive factor is not how often parents speak Vietnamese but whether children have a reason to use it with anyone other than their parents. Families who belonged to a community in which children regularly met others of the same background, through a weekend school, a dance group or a football club, kept the language far longer than families in areas with few other Vietnamese speakers, however determined the parents were. 'A language that is only spoken to adults,' he says, 'becomes the language of being told what to do. Children need to own it, not just obey it.'",
      "What the study reveals most clearly, however, is that the loss of a language is rarely experienced as a simple loss of skill. When the researchers interviewed the children again as young adults, many described an uncomfortable sense of being 'too Vietnamese' in one place and 'not Vietnamese enough' in the other. It was not their grammar that embarrassed them most, but their accent and their limited vocabulary, which made them sound, as one participant put it, 'like a child pretending to be an adult'. Several admitted that they had avoided speaking Vietnamese to relatives precisely because they were afraid of being corrected.",
      "Interestingly, a substantial minority reversed the decline in their twenties. Some enrolled in evening classes; others spent a year working in Vietnam; one group in the study set up an online club in which members practised by cooking family recipes together over video calls. What these young adults had in common was not talent or opportunity but motivation of a particular kind. Very few said they wanted Vietnamese for their careers. Almost all spoke of wanting to talk properly with a grandparent, or to understand stories about their family's past before it was too late.",
      "It would be easy to read the study as a story of decline, but I think that would be a mistake. A heritage language does not have to be spoken perfectly to matter. A young woman who can follow a family argument, laugh at her grandmother's jokes and order breakfast in Huế without switching to English has kept something of real value, even if her written Vietnamese is shaky. Judging heritage speakers by the standards of someone who never left is not only unfair; it is the very attitude that persuades many of them to give up.",
      "If anything, the research suggests that schools and communities, rather than parents alone, hold the key. Offering heritage languages as school subjects, recognising them in examinations and simply treating them as an asset rather than a private family matter could change the message that children receive. Whether governments will pay for such measures is another question, and the study does not attempt to answer it. But the cost of doing nothing is easy to underestimate. Once a family language has gone, getting it back takes years of effort, and some of the people who could have helped will no longer be there.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice (inference)",
        instruction:
          "Choose the correct letter, A, B or C. Some questions ask what the writer suggests or what can be inferred: the answer is not stated in the same words, but it must be clearly supported by the passage. Reject any option that goes further than the text, even if it sounds sensible.",
        items: [
          { q: "What does the writer suggest about the girl in paragraph A?", options: ["She does not realise how limited her Vietnamese is.", "Her relationship with Vietnamese cannot be described by a simple label.", "Her relatives disapprove of the way she speaks."], answer: 1 },
          { q: "What does the writer say about the old advice to abandon the family language?", options: ["It was based on research carried out in schools.", "It has been shown to help children's progress.", "It is still followed in some families."], answer: 2 },
          { q: "What can be inferred from Dr Khoa's comment in paragraph D?", options: ["Children keep a language longer when they use it for their own purposes.", "Parents should insist more firmly that children speak Vietnamese.", "Children respond well to strict rules about language at home."], answer: 0 },
          { q: "Why did several young adults avoid speaking Vietnamese with relatives?", options: ["They had forgotten most of the grammar.", "They did not want their mistakes to be pointed out.", "Their relatives preferred to speak English with them."], answer: 1 },
          { q: "What motivated the young adults who improved their Vietnamese in their twenties?", options: ["better career prospects", "the chance to work in Vietnam for a year", "a wish to connect with relatives and their family history"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN. Only the writer's own views count: a view reported from Dr Khoa or a participant is not automatically the writer's.",
        items: [
          { q: "It is wrong to see the study's findings as entirely negative.", answer: "YES" },
          { q: "Heritage speakers should aim to reach the level of people who grew up in Vietnam.", answer: "NO" },
          { q: "Weekend language schools are better funded in some cities than in others.", answer: "NOT GIVEN" },
          { q: "Governments are unlikely to pay for heritage language programmes.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "As children grow older, Vietnamese moves from the playground to the [[dinner table]].",
          "Children kept the language longer when they met others of the same background, for example at a [[weekend school]].",
          "As young adults, many were embarrassed by their [[accent]] and limited vocabulary.",
          "One online club practised by cooking [[family recipes]] together over video calls.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["heritage speaker", "noun", "someone who grew up hearing a family language that is not the main language of the country they live in", "As a heritage speaker, Linh understands Vietnamese well but finds reading it slow."],
      ["received wisdom", "noun", "an idea that most people accept as true, often without checking it", "The received wisdom was that you need a degree to work in finance, but that is changing."],
      ["hold back", "phrasal verb", "stop someone or something from making progress", "Poor internet access is holding back online learning in rural areas."],
      ["linger", "verb", "continue to exist for longer than expected", "The smell of the fire lingered for days."],
      ["strikingly", "adv", "in a way that is very noticeable", "The two cities have strikingly different attitudes to public transport."],
      ["attrition", "noun", "the gradual loss or weakening of something over time (in language, of a language you once knew)", "Without practice, language attrition can begin within a few years."],
      ["retreat", "verb", "move back into a smaller space or a weaker position", "As the city grew, the rice fields retreated to the edge of the district."],
      ["wary of", "adj + prep", "careful because you think something may cause problems", "Many parents are wary of giving young children their own phones."],
      ["decisive", "adj", "having the biggest effect on the result", "Teacher quality was the decisive factor in the students' progress."],
      ["substantial minority", "noun phrase", "a group that is less than half but still large and important", "A substantial minority of the class preferred online lessons."],
      ["reverse", "verb", "change a trend or process so that it goes in the opposite direction", "The new policy reversed a ten-year fall in visitor numbers."],
      ["shaky", "adj", "not strong, reliable or confident", "My French grammar is still a bit shaky."],
      ["asset", "noun", "a quality, skill or thing that is useful and valuable", "Speaking a second language is a real asset in the hotel industry."],
      ["underestimate", "verb", "think that something is smaller, easier or less important than it really is", "Don't underestimate how long Task 2 takes to plan."],
      ["code-switching", "noun", "moving between two languages, or two ways of speaking, within one conversation", "Code-switching is common among bilingual friends."],
      ["assimilation", "noun", "the process of becoming part of a group and adopting its customs, often losing your own", "Some families feared that assimilation meant losing their traditions."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The [[received wisdom]] used to be that two languages would confuse young children.",
          "Old ideas often [[linger]] long after the evidence has changed.",
          "Without regular use, a family language may suffer from [[attrition]].",
          "Most parents are understandably [[wary]] of being blamed for the decline.",
          "Community contact was the [[decisive]] factor, not the parents' effort.",
          "A [[substantial minority]] of participants took up Vietnamese again in their twenties.",
          "Her written Vietnamese is [[shaky]], but she follows every family conversation.",
          "Schools could treat heritage languages as an [[asset]] rather than a problem.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "Two languages do not ___ back a child's progress at school.", options: ["keep", "hold", "pull"], answer: 1 },
          { q: "The results were ___ consistent across all three cities.", options: ["strikingly", "striking", "struck"], answer: 0 },
          { q: "Some young adults managed to ___ the decline.", options: ["return", "revert", "reverse"], answer: 2 },
          { q: "It is easy to ___ the cost of doing nothing.", options: ["underestimate", "undervalue", "underline"], answer: 0 },
          { q: "Older relatives sometimes see mixing languages as a sign of ___.", options: ["assimilate", "assimilation", "assimilated"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Cleft sentences for emphasis",
    notice:
      "Find these sentences in the passage and the listening. Which part is the writer or speaker pointing at? What would the plain sentence be? What the study reveals most clearly, however, is that … / It was not their grammar that embarrassed them most, but their accent … / What these young adults had in common was not talent or opportunity but motivation of a particular kind.",
    rules: [
      ["It + be + FOCUS + that / who + rest of clause", "It was not their grammar that embarrassed them most, but their accent", "Puts one element in the spotlight, often to correct or contrast. It is always singular: It was the teachers who …"],
      ["What + clause + be + FOCUS", "What the study reveals most clearly, however, is that the loss of a language is rarely experienced as a simple loss of skill", "Builds up to the new information at the end. Excellent for Task 2 topic sentences and Part 3 answers."],
      ["What … had in common / What matters is …", "What these young adults had in common was not talent or opportunity but motivation of a particular kind", "Combine with not X but Y to correct a likely assumption."],
      ["The reason (why) … is that / The thing that … is", "The reason I kept going was that my teacher made me learn one piece", "Use is that, never is because, after The reason."],
      ["It was only when / It wasn't until … that …", "It was only when I played it for her, about two years in, that I understood why it mattered", "Focuses on the moment something changed. Very useful in Part 2 stories."],
    ],
    trap: [
      { wrong: "What surprised me it was the accent.", right: "What surprised me was the accent.", why: "Do not add it before was. Vietnamese says 'Điều làm tôi ngạc nhiên đó là …', but English has no extra subject in a wh-cleft." },
      { wrong: "It is the community what keeps the language alive.", right: "It is the community that keeps the language alive.", why: "An it-cleft uses that (or who for people), never what." },
      { wrong: "The reason why children stop speaking it is because they have nobody to talk to.", right: "The reason why children stop speaking it is that they have nobody to talk to.", why: "The reason … is because repeats the idea of reason. Examiners treat it as an error at Band 7+." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct cleft",
        instruction: "Choose the correct sentence.",
        items: [
          { q: "Focus on the accent:", options: ["It was the accent what worried them.", "It was the accent that worried them.", "It was the accent worried them that."], answer: 1 },
          { q: "Focus on the community:", options: ["What keeps a language alive is a community of speakers.", "What keeps a language alive it is a community of speakers.", "What it keeps a language alive is a community of speakers."], answer: 0 },
          { q: "Focus on the time:", options: ["It was only when I moved abroad I realised that.", "Only when I moved abroad that I realised it.", "It was only when I moved abroad that I realised it."], answer: 2 },
          { q: "Focus on the reason:", options: ["The reason I study Vietnamese is that I want to talk to my grandmother.", "The reason I study Vietnamese is because of I want to talk to my grandmother.", "The reason why is that I study Vietnamese to talk to my grandmother."], answer: 0 },
          { q: "Focus on the people:", options: ["It were the grandparents who taught them most.", "It was the grandparents which taught them most.", "It was the grandparents who taught them most."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the cleft sentence",
        instruction: "Write ONE word in each gap.",
        items: [
          "It is schools and communities, not parents alone, [[that|which]] hold the key.",
          "[[What]] the participants wanted was to talk properly with their grandparents.",
          "The reason most children stop is [[that]] they have nobody of their own age to speak to.",
          "It wasn't [[until]] I was twenty that I took up the language again.",
          "All I [[wanted|needed]] was to order breakfast without switching to English.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite for emphasis",
        instruction: "Rewrite each sentence as a cleft sentence that focuses on the words in CAPITALS.",
        items: [
          { q: "Their ACCENT embarrassed them, not their grammar.", answer: "It was their accent that embarrassed them, not their grammar." },
          { q: "Children need A REASON TO USE THE LANGUAGE.", answer: "What children need is a reason to use the language." },
          { q: "I understood why it mattered ONLY WHEN I PLAYED FOR MY GRANDMOTHER.", answer: "It was only when I played for my grandmother that I understood why it mattered." },
          { q: "Many give up BECAUSE THEY ARE AFRAID OF BEING CORRECTED.", answer: "The reason many give up is that they are afraid of being corrected." },
        ],
      },
      {
        kind: "open",
        title: "D. Correct the candidate's mistakes",
        instruction: "These sentences come from Band 6.5–7 essays and Speaking answers. Each has one mistake in the cleft structure. Write the correct sentence.",
        items: [
          { q: "What I want to emphasise it is the role of schools.", answer: "What I want to emphasise is the role of schools." },
          { q: "It is the parents who is responsible for this.", answer: "It is the parents who are responsible for this." },
          { q: "The reason I chose this topic is because I grew up bilingual.", answer: "The reason I chose this topic is that I grew up bilingual." },
          { q: "It was in 2015 when the school started teaching Vietnamese.", answer: "It was in 2015 that the school started teaching Vietnamese." },
          { q: "What made me surprised was the number of English words.", answer: "What surprised me was the number of English words." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 3: a tutorial on code-switching",
    context: "You will hear two students, Jenny and Tom, discussing the draft of their research project on mixing English and Vietnamese with their tutor, Dr Hughes. First you have some time to look at questions 1–10.",
    speakers: {
      "Dr Hughes": "male, British, university tutor in his fifties, calm and encouraging",
      Jenny: "female, bilingual student in her early twenties, fluent English with a light British accent",
      Tom: "male, Australian exchange student in his early twenties",
    },
    script: [
      ["Dr Hughes", "Come in, both of you. So, I've read the draft of your project on language mixing, and there's a lot to like. Before we get into the details, remind me how you came to this topic."],
      ["Jenny", "Well, it started at a family dinner, actually. My aunt told me off for using English words in every sentence. I said 'deadline' and 'stress' about five times in one story, and she said I sounded as if I'd forgotten my own language."],
      ["Tom", "And when Jenny told me about it, I realised I'd been hearing it all the time from our Vietnamese friends without really noticing. I'd assumed it was just slang, but it seemed far more systematic than that."],
      ["Dr Hughes", "Right. And you didn't go with my suggestion of looking at advertising."],
      ["Jenny", "No. We thought about it, but adverts are carefully planned. We wanted to look at how people actually talk."],
      ["Dr Hughes", "Fair enough. So, your survey. A hundred and twenty students, wasn't it?"],
      ["Tom", "A hundred and twenty-six in the end. What really struck us was the gap between attitudes and behaviour. Around two-thirds said mixing languages was a bad habit, but almost all of them admitted doing it themselves."],
      ["Jenny", "We'd expected the opposite, to be honest. We thought people would be quite proud of it."],
      ["Dr Hughes", "That's a nice finding. Make more of it. Now, the recordings. You recorded twelve conversations between friends, in cafés?"],
      ["Tom", "That's right, with their permission, of course."],
      ["Dr Hughes", "My only concern is that people who know they're being recorded don't talk entirely naturally. They may have mixed less, or more, because they knew what you were studying."],
      ["Jenny", "We did wonder about that. Perhaps we should just leave the recordings out."],
      ["Dr Hughes", "No, I wouldn't drop them. They're your richest data. Just acknowledge the limitation in your method section, and say whether participants knew exactly what you were listening for."],
      ["Tom", "They didn't, actually. We only told them it was a study of conversation."],
      ["Dr Hughes", "Good, then say so. Now, terminology. You use 'code-switching' in some places and 'mixing' in others."],
      ["Jenny", "We weren't sure whether code-switching was too technical."],
      ["Dr Hughes", "It's the standard term, so use it, but define it clearly in the introduction and then stick to it. Now, the interviews. That's the most interesting part, I think. Talk me through the reasons people gave."],
      ["Tom", "So, with technology words, things like 'app' or 'update', the main reason was simply that there isn't a Vietnamese word that everyone actually uses. There are official translations, but nobody says them."],
      ["Jenny", "With words for feelings, like 'stress', it was different. People said the Vietnamese words felt too heavy, too serious. Saying you're a bit stressed in English feels less direct, so it's easier to say to your parents."],
      ["Dr Hughes", "Interesting. And the academic words?"],
      ["Jenny", "Words like 'assignment' or 'presentation' were mostly a matter of habit. A lot of our participants study in English, so those are the words they learned the ideas in."],
      ["Tom", "We'd expected people to say that English sounds more modern, or more educated, but hardly anyone said that, which surprised us."],
      ["Dr Hughes", "And the very short words? 'OK', 'sorry'?"],
      ["Tom", "Mostly speed. They're just quicker to say than the Vietnamese."],
      ["Jenny", "Whereas the gaming slang was the opposite of quick, really. Some of those phrases are longer than the Vietnamese. People used them to show they were part of a group, that they were gamers."],
      ["Dr Hughes", "Good. Finally, the conclusion. At the moment it reads rather like advice to schools to discourage mixing."],
      ["Jenny", "I think that came from my aunt!"],
      ["Tom", "Some older relatives do see it as a sign of assimilation, of losing your identity, but our participants didn't see it that way at all."],
      ["Dr Hughes", "Then I'd steer away from saying whether it's good or bad. Your data tells us why people do it, not whether they should. Describe, explain, and let the reader judge."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction:
          "Choose the correct letter, A, B or C. In Part 3 the speakers often mention all three options; listen for who agrees, what they decide and what they had expected but did not find.",
        items: [
          { q: "How did the students first become interested in the topic?", options: ["The tutor suggested studying advertising.", "A relative criticised the way Jenny spoke.", "Tom was taking a course on Vietnamese slang."], answer: 1 },
          { q: "Why did the students decide not to study advertising?", options: ["Adverts use language that is carefully planned.", "The tutor said it had been studied too often.", "They could not get permission to use adverts."], answer: 0 },
          { q: "What surprised the students about the survey?", options: ["Most students who disapproved of mixing still did it.", "Older students mixed languages more than younger ones.", "Most students were proud of mixing languages."], answer: 0 },
          { q: "What does the tutor advise about the recorded conversations?", options: ["Record more conversations in other places.", "Remove them from the project.", "Keep them but explain their weakness."], answer: 2 },
          { q: "What do they decide about the term code-switching?", options: ["Replace it with a simpler word.", "Define it and then use it consistently.", "Use it only in the method section."], answer: 1 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Matching",
        instruction:
          "What reason did the participants give for using English words of each type? Choose the correct letter, A–F. There is one extra reason that you do not need: it is mentioned, but nobody gave it.",
        items: [
          { q: "technology words such as app and update", options: ["there is no Vietnamese word in common use", "it sounds more modern", "it feels less direct", "it is quicker to say", "it is a habit from studying", "it shows you belong to a group"], answer: 0 },
          { q: "words for feelings such as stress", options: ["there is no Vietnamese word in common use", "it sounds more modern", "it feels less direct", "it is quicker to say", "it is a habit from studying", "it shows you belong to a group"], answer: 2 },
          { q: "academic words such as assignment", options: ["there is no Vietnamese word in common use", "it sounds more modern", "it feels less direct", "it is quicker to say", "it is a habit from studying", "it shows you belong to a group"], answer: 4 },
          { q: "short words such as OK and sorry", options: ["there is no Vietnamese word in common use", "it sounds more modern", "it feels less direct", "it is quicker to say", "it is a habit from studying", "it shows you belong to a group"], answer: 3 },
          { q: "slang from online games", options: ["there is no Vietnamese word in common use", "it sounds more modern", "it feels less direct", "it is quicker to say", "it is a habit from studying", "it shows you belong to a group"], answer: 5 },
        ],
      },
    ],
    pause: 17,
  },

  pron: {
    title: "Emphasis in cleft sentences",
    explain: [
      "In an it-cleft, the strongest stress falls on the focus, the words between It is / It was and that: It was the ACcent that embarrassed them.",
      "In a wh-cleft, the voice rises a little at the end of the What-clause, there is a short pause, and the strongest stress comes on the new information: What I NOticed | was the VOcabulary.",
      "When a cleft corrects someone, stress both things you are contrasting: It wasn't the GRAMmar, it was the ACcent. Flat stress makes a cleft sound like a memorised pattern, which examiners notice.",
    ],
    drill: [
      "It was the ACcent that embarrassed them.",
      "It wasn't the GRAMmar, it was the ACcent.",
      "What I NOticed | was the VOcabulary.",
      "What they WANTed | was to talk to their GRANDparents.",
      "It was only when I PLAYED for her | that I understood.",
      "The reason I kept GOing | was my TEACHer.",
      "It's SCHOOLS and COMmunities that hold the key, not PARents alone.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which word carries the main stress?",
        instruction: "Read each sentence aloud. Choose the word that carries the strongest stress.",
        items: [
          { q: "A: Was it the grammar that worried you? B: No, it was the accent that worried me.", options: ["it", "accent", "worried"], answer: 1 },
          { q: "What children need is a reason to use the language.", options: ["children", "need", "reason"], answer: 2 },
          { q: "A: Did your parents teach you? B: It was my grandmother who taught me.", options: ["grandmother", "taught", "me"], answer: 0 },
          { q: "A: So you started at school? B: No, it was only when I moved abroad that I started.", options: ["only", "abroad", "started"], answer: 1 },
          { q: "What surprised us was the attitude, not the behaviour.", options: ["surprised", "us", "attitude"], answer: 2 },
          { q: "A: Was it the cost that mattered? B: No, it was the time that mattered.", options: ["it", "time", "mattered"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How many languages can you speak, and how well?",
      "Do you ever mix English words into Vietnamese? When?",
      "Is there a language you would like to learn in the future? Why?",
      "Do people in your hometown speak with a particular accent?",
    ],
    card: {
      cue: "Describe a skill that took you a long time to learn.",
      points: ["what the skill is", "when and how you learned it", "what difficulties you had"],
      explain:
        "and explain how you felt when you finally mastered it. A skill story needs a turning point, so in your minute note the moment things changed and plan one cleft sentence for it (It was only when … that …; What made it hard was …). Clefts show grammatical range naturally, but use two or three, not one in every sentence.",
    },
    notes: [
      "đàn tranh, 16 strings, about four years",
      "age 12; grandmother's old instrument; Sunday lessons at a cultural centre",
      "right hand: metal picks, thin scratchy sound; nearly gave up",
      "turning point: played grandmother's piece, she sang along",
      "end-of-year concert, no mistakes: relief and pride; 'coming home'",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'm going to talk about learning to play the đàn tranh, which is a traditional Vietnamese zither with sixteen strings. It's an instrument that looks deceptively simple, but it took me the best part of four years to play it with any real confidence.\n\nI started when I was about twelve, mainly because my grandmother had played it when she was young and her old instrument was still sitting in a corner of our living room. She couldn't teach me herself because of her eyesight, so my parents found me a teacher at a cultural centre nearby, and I had a lesson every Sunday morning.\n\nWhat made it so hard at first wasn't the left hand, which you use to press and bend the strings, but the right. You wear little metal picks on your fingers, and for months everything I played sounded thin and scratchy. I nearly gave up more than once, especially when my friends were taking up the guitar, which seemed far more fashionable.\n\nThe reason I kept going was that my teacher made me learn one piece that my grandmother used to play. It was only when I played it for her, about two years in, that I understood why it mattered. She didn't say very much, but she sang along under her breath, and I realised the instrument was a kind of link between us.\n\nWhen I finally got through a whole performance at the centre's end-of-year concert without a single slip, I felt an enormous sense of relief and, I suppose, pride. I don't play as often as I'd like these days, but whenever I pick it up, it feels like coming home.",
    },
    part3: [
      "Why do some young people stop using the language their family speaks?",
      "Should schools teach local dialects or minority languages? Why or why not?",
      "Can a country have a strong national identity if people speak many different languages?",
      "Do you think English will make other languages less important in the future?",
    ],
    phrases: [
      "It's … that looks deceptively …",
      "It took me the best part of …",
      "What made it so hard at first wasn't …, but …",
      "I nearly gave up more than once",
      "The reason I kept going was that …",
      "It was only when … that I understood …",
      "… was a kind of link between …",
      "it feels like coming home",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Opinion",
        task: 2,
        prompt:
          "Every year, a number of the world's languages disappear as their last speakers die. Some people believe that governments should spend public money to keep minority languages alive. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–320 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the situation; a clear but qualified position", develop: ["many languages spoken by a handful of elderly people", "position: largely agree, but only where communities want to keep their language"] },
          { role: "Body 1", idea: "Main reason: what is lost with a language", develop: ["history, local knowledge, ways of seeing the world", "cannot be rebuilt like a building: loss is permanent"] },
          { role: "Body 2", idea: "Second reason: fairness", develop: ["many languages declined because speakers were discouraged", "funding for teaching and broadcasting corrects the imbalance"] },
          { role: "Body 3", idea: "Concession and answer", develop: ["critics: money is limited, hospitals and roads more urgent", "answer: costs are small (recording, teachers, children's books)", "the condition: funding follows local demand"] },
          { role: "Conclusion", idea: "Restate the qualified position", develop: ["permanent loss vs modest cost"] },
        ],
        model:
          "Many of the world's languages are now spoken by only a handful of elderly people and are likely to vanish within a generation. Some argue that governments have a duty to fund efforts to keep these languages alive. I largely agree, although I believe such spending is justified only when it supports communities that genuinely wish to preserve their language.\n\nThe strongest argument for public support is that a language is far more than a means of communication. It carries a community's history, its knowledge of the local environment and its particular way of seeing the world, much of which cannot be fully translated. What is lost when a language disappears, therefore, is not only a private heritage but part of the shared knowledge of humanity, and unlike a damaged building, it cannot be rebuilt from plans.\n\nThere is also a question of fairness. In many countries, minority languages declined not by chance but because their speakers were discouraged from using them, sometimes in the very schools that the state ran. Public funding for teaching and broadcasting in these languages can be seen as a modest way of correcting that imbalance.\n\nCritics reasonably point out that public money is limited and that hospitals or roads may seem more urgent. However, the sums involved are relatively small: recording elderly speakers, training teachers and publishing children's books cost a tiny fraction of a national budget. It is equally true that no government can make a community speak a language it has chosen to abandon. For this reason, funding should follow local demand rather than be imposed from above.\n\nIn conclusion, I believe governments should help to keep minority languages alive, provided that the communities concerned want this help. Without such support the loss is permanent, whereas the cost of providing it is modest.",
        trap:
          "To what extent needs a position the examiner can find in the introduction, in every body paragraph and in the conclusion. At Band 8 the position is usually QUALIFIED (largely agree, provided that …), and the qualification must be explained, not just stated. A concession paragraph is welcome, but answer it: if you list the other side and move on, the essay starts to read like a discussion of both views, which is a different task.",
      },
      {
        label: "Writing Task 1 · Bar chart",
        task: 1,
        prompt:
          "The bar chart shows the percentage of young people of Vietnamese origin, aged 18–25, in three cities who said they could speak, read and write Vietnamese well (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Young people of Vietnamese origin (18–25) who said they could use Vietnamese well, by skill (%, practice data)",
          head: ["City", "Speak", "Read", "Write"],
          rows: [
            ["Leeds", "46", "21", "11"],
            ["Toronto", "58", "30", "17"],
            ["Sydney", "63", "38", "24"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; speaking highest and writing lowest everywhere; Sydney highest and Leeds lowest on every skill", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "Speaking and reading by city", develop: ["speak: 63% Sydney, 58% Toronto, 46% Leeds", "read: 38% to 21%, Toronto 30%"] },
          { role: "Body 2", idea: "Writing and the gap between skills", develop: ["write: 24%, 17%, 11%", "writing well under half of speaking everywhere; in Leeds less than a quarter"] },
        ],
        model:
          "The bar chart compares the proportion of young people of Vietnamese origin, aged 18 to 25, in three cities who reported that they could speak, read and write Vietnamese well.\n\nOverall, speaking was by far the most widely reported skill in every city, while writing was the least common. Of the three cities, Sydney had the highest figures for all three skills and Leeds the lowest.\n\nIn Sydney, 63% of respondents said they could speak Vietnamese well, compared with 58% in Toronto and 46% in Leeds. Reading ability was considerably lower everywhere, ranging from 38% in Sydney to just 21% in Leeds, with Toronto in between at 30%.\n\nWriting was the weakest skill across the board. Only 24% of young people in Sydney felt confident writing in Vietnamese, and the figures for Toronto and Leeds were lower still, at 17% and 11% respectively. In other words, the share who could write well was well under half the share who could speak well in each city, and in Leeds it was less than a quarter.",
      },
    ],
  },

  study: {
    grammar: [
      ["wh-cleft: What + clause + be + focus", "What the study reveals most clearly, however, is that the loss of a language is rarely experienced as a simple loss of skill", "builds up to the key point at the end of the sentence"],
      ["it-cleft with not … but", "It was not their grammar that embarrassed them most, but their accent and their limited vocabulary", "corrects what the reader might expect"],
      ["The reason … is that", "The reason I kept going was that my teacher made me learn one piece that my grandmother used to play", "is that, never is because"],
      ["It was only when … that", "It was only when I played it for her, about two years in, that I understood why it mattered", "spotlights the turning point in a story"],
    ],
    vocab: [
      ["heritage speaker", "someone who grew up with a family language that is not the country's main language"],
      ["received wisdom", "an idea most people accept without checking"],
      ["linger", "continue to exist longer than expected"],
      ["attrition", "gradual loss of a language you once knew"],
      ["wary of", "careful because something may cause problems"],
      ["substantial minority", "a large group that is still less than half"],
      ["asset", "something useful and valuable"],
      ["code-switching", "moving between two languages in one conversation"],
    ],
    phrases: [
      "the received wisdom",
      "hold back progress",
      "Study after study has found",
      "does not vanish so much as retreat",
      "wary of blaming",
      "a substantial minority",
      "reversed the decline",
      "an asset rather than a private family matter",
    ],
    sentences: [
      "Children need to own it, not just obey it.",
      "A heritage language does not have to be spoken perfectly to matter.",
      "Your data tells us why people do it, not whether they should.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "[[What]] the study shows most clearly is that loss of a language is not just loss of a skill.",
        "It was their accent [[that|which]] embarrassed them, not their grammar.",
        "The reason many stop speaking is [[that]] they have nobody of their own age to talk to.",
        "It wasn't [[until]] my twenties that I started taking Vietnamese seriously.",
        "The [[received wisdom]] was that two languages would confuse children.",
        "The old advice still [[lingers]] in many homes.",
        "Dr Khoa is [[wary]] of blaming parents.",
        "A [[substantial minority]] reversed the decline in their twenties.",
        "Her written Vietnamese is [[shaky]], but she understands everything.",
        "A heritage language should be treated as an [[asset]], not a problem.",
      ],
    },
  ],

  vnTip:
    "Câu chẻ (cleft) giúp tăng điểm Grammatical Range, nhưng thí sinh Band 7 hay dịch thẳng \"Điều làm tôi ngạc nhiên đó là …\" thành \"What surprised me it was …\": bỏ \"it\" đi. Sau \"The reason … is\" dùng \"that\", không dùng \"because\". Với câu hỏi suy luận (inference) ở Reading, đáp án đúng không nói thẳng trong bài nhưng phải có bằng chứng rõ ràng; loại ngay phương án đi xa hơn bài viết, dù nghe có vẻ hợp lý. Ở dạng Yes / No / Not Given, chỉ xét quan điểm của chính tác giả, không phải của người được trích dẫn.",
};
