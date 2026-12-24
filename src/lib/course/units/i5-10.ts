/** Academic IELTS Band 5–7, Unit 10, "News in our pockets". Original material. The survey, the researchers, the students, the restaurant and all data are invented. */
import type { CourseUnit } from "../types";

export const I5_10: CourseUnit = {
  level: "I5",
  no: 10,
  code: "I5-10",
  title: "News in our pockets",
  theme: "Media",
  topic: "society",
  ielts: "Reading TFNG and headings · Listening Part 3 · Task 2 two-part question · Speaking Part 1",
  goals: [
    "answer True / False / Not Given questions about a survey and choose paragraph headings by main idea",
    "report what people say and think with that-clauses and the right reporting verb (claim, admit, warn, suggest)",
    "follow a Listening Part 3 discussion about a survey and answer multiple-choice and matching questions",
    "use rising and falling intonation in questions, and ask the examiner to clarify naturally",
    "give relaxed, developed answers to Part 1 questions about the news",
    "write a Task 2 two-part essay and a Task 1 report on a survey table",
  ],

  warmup: {
    intro: "Work in small groups. Discuss these questions, then share one surprising answer with the class.",
    questions: [
      "How did you hear about the last big news story you remember?",
      "How many times a day do you check the news on your phone?",
      "Have you ever believed a story online that turned out to be false? What happened?",
    ],
  },

  reading: {
    title: "Who do young readers trust?",
    lead: "Young adults read more news than ever, almost all of it on a small screen. A new survey asks where they find it, whether they believe it and what they do with it.",
    paras: [
      "For most young people in Ireland, the day's news no longer arrives on the doorstep or at a fixed hour in the evening. It arrives in their pockets, as a notification, a short video or a friend's post, often before they have got out of bed. To find out how this has changed the way young adults understand the world, a team from the media department of a university in Dublin surveyed 1,800 people aged between 18 and 30 last year. The researchers say that the results are both encouraging and worrying.",
      "The first finding will surprise few readers. Eighty-four percent of those surveyed said that their phone was their main source of news, and most of them reported that they found stories through social media or video platforms rather than by visiting news websites directly. Many added that they rarely chose what to read; instead, an app chose for them, based on what they had clicked on before. Only 6% named television as their main source, although many respondents explained that they still watched the evening news with their parents or grandparents. Printed newspapers were chosen by fewer than 2%, almost all of whom worked in jobs where reading the paper was part of the daily routine.",
      "What surprised the team was the gap between where young people get their news and where they place their trust. When respondents were asked which sources they trusted most, social media came near the bottom of the list. Established news organisations and public broadcasters came top, even among people who rarely used them. \"Young people are not naive,\" says Dr Claire Walsh, who led the study. \"Most of them know that a post in their feed may not be accurate. The problem is that they read it anyway, because it is there.\"",
      "Knowing that a story may be false, however, is not the same as checking it. Only one respondent in four claimed to check a story regularly before sharing it, usually by searching for the same news on another site. More than half admitted that they had shared something which later turned out to be untrue. Asked why, most explained that they had only read the headline, or that they had wanted to warn friends and family as quickly as possible. The researchers point out that speed, not carelessness, is often the main reason: people share because they want to be helpful.",
      "A third finding concerns people who choose not to follow the news at all. Around a third of respondents said that they sometimes avoided the news deliberately, and the most common reason they gave was that it made them feel anxious or powerless. Dr Walsh warns that this should not be dismissed as laziness. \"When every story arrives with an alarm sound and a dramatic headline, it is understandable that some people switch off,\" she argues. She adds that news organisations could keep these readers if they explained solutions as well as problems.",
      "The study also suggests that the skills needed to judge information can be taught. A small group of respondents had taken part in a pilot course on media literacy at their secondary schools, where they had practised comparing sources, checking the date and author of a story, and spotting edited photos. In a short test that formed part of the survey, this group identified 78% of false headlines correctly, compared with 52% for those who had never received any such teaching. The course lasted only ten weeks, but its effects seemed to have lasted for years. Several of these respondents said that they still asked themselves who had written a story, and why, before they believed it.",
      "The researchers admit that their survey has limits. It relied on what people said about their own habits, and people tend to describe themselves as more careful than they really are. Nevertheless, the team believes that the findings send a clear message. Responsibility for the quality of news, they argue, is shared: platforms should make it easier to see where a story comes from, news organisations should earn trust by correcting their mistakes openly, and readers should pause for a few seconds before they press \"share\". The team plans to repeat the survey every two years to see whether these habits change.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this. In a passage about a survey, watch the small words that change the meaning: most, some, only, all, never. A statement with all or most is FALSE if the passage says some or only a quarter, and NOT GIVEN if the passage does not mention that group at all.",
        items: [
          { q: "The survey included young people from several different cities in Ireland.", answer: "NOT GIVEN" },
          { q: "Most respondents said that they usually went directly to news websites.", answer: "FALSE" },
          { q: "Very few respondents named printed newspapers as their main source of news.", answer: "TRUE" },
          { q: "Respondents trusted established news organisations more than social media.", answer: "TRUE" },
          { q: "Dr Walsh thinks that most young people believe everything they read on social media.", answer: "FALSE" },
          { q: "Most people who had shared a false story said that they had done it to deceive others.", answer: "FALSE" },
          { q: "The media literacy course is now taught in every secondary school in Dublin.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction:
          "Choose the correct heading for paragraphs B–G from the list. There are more headings than paragraphs. Read the first two sentences and the last sentence of each paragraph to find its main idea. A heading that repeats a word from one small detail (for example television in paragraph B) is often a trap.",
        headings: [
          "Platforms promise to remove false stories",
          "Trusting one source but using another",
          "A short course with lasting results",
          "The decline of television news",
          "Sharing quickly rather than carefully",
          "A shared duty, despite the study's weaknesses",
          "Avoiding the news on purpose",
          "Where young people really find the news",
          "Young people prefer entertainment to news",
        ],
        items: [
          { para: "Paragraph B", answer: 7 },
          { para: "Paragraph C", answer: 1 },
          { para: "Paragraph D", answer: 4 },
          { para: "Paragraph E", answer: 6 },
          { para: "Paragraph F", answer: 2 },
          { para: "Paragraph G", answer: 5 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["notification", "noun", "a short message on your phone that tells you something new has happened", "I turned off the notifications from the shopping app because there were too many."],
      ["source", "noun", "a person, book, website or organisation that gives you information", "Always say where your information comes from and use more than one source."],
      ["feed", "noun", "the list of posts and stories that a social media app shows you", "My feed is full of cooking videos because I watched a few last week."],
      ["headline", "noun", "the title of a news story, printed in large letters", "The headline was shocking, but the article itself was quite calm."],
      ["accurate", "adj", "correct and true in every detail", "Check that the figures in your report are accurate before you hand it in."],
      ["established", "adj", "having existed for a long time and being generally respected", "She works for an established publishing company in Hà Nội."],
      ["broadcaster", "noun", "an organisation that sends out television or radio programmes", "The national broadcaster showed the football final live."],
      ["naive", "adj", "too ready to believe what people say, because of a lack of experience", "It would be naive to think that every online review is genuine."],
      ["turn out", "phrasal verb", "be discovered to be true in the end", "The rumour about the school closing turned out to be false."],
      ["deliberately", "adv", "on purpose, not by accident", "He deliberately left his phone at home so that he could concentrate."],
      ["dismiss", "verb", "decide that something is not important or not worth thinking about", "Don't dismiss your teacher's comments just because they are short."],
      ["spot", "verb", "notice something that is difficult to see", "Can you spot the mistake in this sentence?"],
      ["biased", "adj", "unfairly supporting one side, person or product", "The review was biased because the writer worked for the company."],
      ["reliable", "adj", "able to be trusted to be correct", "The bus timetable on this app is not very reliable."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "I saw the story in a [[notification]] on my phone before breakfast.",
          "The [[headline]] said \"City under water\", but only two streets were flooded.",
          "The video that everyone shared [[turned]] out to be five years old.",
          "Teachers say it is [[naive]] to believe a story just because a friend posted it.",
          "The writer was paid by the company, so the review was clearly [[biased]].",
          "Look carefully and you will [[spot]] that the photo has been edited.",
          "Some people [[deliberately]] avoid the news because it makes them anxious.",
          "A good report uses information from more than one [[source|reliable source]].",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "Most young people get their news from social media, but they do not ___ their trust in it.", options: ["put", "do", "make"], answer: 0 },
          { q: "The figures in the article were not ___.", options: ["accuracy", "accurate", "accurately"], answer: 1 },
          { q: "Older viewers rely on the national ___ for their evening news.", options: ["broadcast", "broadcasting", "broadcaster"], answer: 2 },
          { q: "Is this website a ___ source of information?", options: ["reliable", "relied", "reliance"], answer: 0 },
          { q: "Her concerns were ___ as unimportant, which was a mistake.", options: ["missed", "dismissed", "removed"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "That-clauses and reporting verbs",
    notice:
      "Find these sentences in the passage. Underline the reporting verb in each one. Which verbs are followed by that, which by to + verb, and which tell us the writer's attitude? The researchers point out that speed, not carelessness, is often the main reason. / Only one respondent in four claimed to check a story regularly before sharing it. / More than half admitted that they had shared something which later turned out to be untrue. / Dr Walsh warns that this should not be dismissed as laziness.",
    rules: [
      ["reporting verb + that-clause: say, claim, argue, admit, warn, point out, find, suggest", "The researchers point out that speed, not carelessness, is often the main reason.", "Report what someone says or thinks. The verb shows attitude: claim (it may not be true), admit (something negative), argue (an opinion with reasons), point out (a fact the reader may not know). In Task 2, this lets you present other people's views fairly."],
      ["verb + person + that: tell, warn, remind, assure", "Nearly everyone told us that they get their news from social media.", "tell, warn and remind need a person after them: She told us that … But say and explain do not: She said that … / She explained to us that …"],
      ["verb + to-infinitive or -ing: claim / agree / refuse to do; admit / deny / suggest doing", "Only one respondent in four claimed to check a story regularly before sharing it.", "Some reporting verbs can take an infinitive or -ing instead of a that-clause. suggest + -ing, or suggest that someone (should) do. Never suggest someone to do."],
      ["It is + past participle + that-clause", "It is often claimed that this change has made young people better informed.", "Report a general view without saying who holds it: It is often argued that …, It is widely believed that … Good for introducing the opposite view in Task 2."],
      ["noun + that-clause: the fact that, the belief that, the idea that", "The fact that news is free means that anyone with a phone can access it.", "Turn a whole idea into the subject of a sentence. This builds the complex sentences that examiners look for at Band 7."],
    ],
    vn: "Tiếng Việt nói \"nói với tôi rằng\" và \"gợi ý ai làm gì\", nên người học hay viết \"She said me that …\" và \"The teacher suggested us to read …\". Đúng là: \"She told me that …\" hoặc \"She said that …\"; \"The teacher suggested that we (should) read …\" hoặc \"The teacher suggested reading …\". Với explain, phải có to: \"explain to me that …\".",
    trap: [
      { wrong: "The study suggests young people to check their sources.", right: "The study suggests that young people (should) check their sources.", why: "suggest is never followed by person + to-infinitive. Use suggest that + clause, or suggest + -ing." },
      { wrong: "Dr Walsh said us that the results were worrying.", right: "Dr Walsh told us that the results were worrying. (or: Dr Walsh said that the results were worrying.)", why: "tell needs a person after it; say does not take a person directly." },
      { wrong: "The researchers explained us the results.", right: "The researchers explained the results to us.", why: "explain + thing + to + person, or explain to + person + that-clause." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "The researchers ___ that most respondents used their phones for news.", options: ["told", "said", "explained us"], answer: 1 },
          { q: "Dr Walsh ___ the journalists that the survey had some limits.", options: ["said", "told", "explained"], answer: 1 },
          { q: "More than half of the respondents admitted ___ a false story.", options: ["to share", "share", "sharing"], answer: 2 },
          { q: "The team suggested ___ media literacy lessons in every school.", options: ["introducing", "to introduce", "introduce"], answer: 0 },
          { q: "___ is often claimed that young people ignore the news.", options: ["There", "It", "This"], answer: 1 },
          { q: "The editor refused ___ the name of her source.", options: ["revealing", "that she reveal", "to reveal"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Reporting verbs in sentences",
        instruction: "Complete each sentence with the correct form of the verb in brackets. Add to if it is needed.",
        items: [
          "Dr Walsh [[told]] the journalists that the survey had some limits. (tell)",
          "More than half of the respondents admitted [[sharing|having shared]] a story that was untrue. (share)",
          "Only a quarter claimed [[to check]] stories before sharing them. (check)",
          "The researchers suggested [[introducing]] media literacy lessons in every school. (introduce)",
          "It is often [[argued]] that social media has made people less patient. (argue)",
          "The editor refused [[to correct]] the headline. (correct)",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from students' essays and Speaking answers. Each has one mistake with a reporting verb or a that-clause. Write the correct sentence.",
        items: [
          { q: "My teacher suggested me to read the news in English every day.", answer: "My teacher suggested that I (should) read the news in English every day. (or: My teacher suggested reading the news in English every day.)" },
          { q: "My friend said me that the video was fake.", answer: "My friend told me that the video was fake. (or: My friend said that the video was fake.)" },
          { q: "It is believe that young people read less news than before.", answer: "It is believed that young people read less news than before." },
          { q: "The government explained citizens that the story was false.", answer: "The government explained to citizens that the story was false." },
          { q: "He denied to share the false story.", answer: "He denied sharing the false story." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 3: a media survey",
    context: "You will hear two students, Grace and Daniel, talking to their tutor about a survey they have done on how students get their news. First you have some time to look at the questions.",
    speakers: {
      "Dr Evans": "female, British, university tutor in her fifties, calm and precise",
      Grace: "female, British accent, student in her early twenties",
      Daniel: "male, Australian, student in his early twenties, relaxed",
    },
    script: [
      ["Dr Evans", "Come in, both of you. So, you've finished collecting the data for your media survey. How did it go?"],
      ["Grace", "Better than we expected, actually. We were hoping for about a hundred responses, but in the end we got a hundred and forty-two."],
      ["Daniel", "Although we had to remove eight of them, because people hadn't answered most of the questions. So it's a hundred and thirty-four that we can actually use."],
      ["Dr Evans", "Removing them was the right decision. Have you explained that in the method section?"],
      ["Grace", "Yes, in one sentence, with the number we removed and the reason. We also kept the incomplete ones in a separate file, in case you wanted to see them."],
      ["Dr Evans", "That's still a good number for a project of this size. How did you get people to take part?"],
      ["Daniel", "We started by putting posters up around the campus, but almost nobody responded to those. What really worked was asking lecturers to share the link at the end of their classes."],
      ["Grace", "Yes, most of our responses came in on the two days after that."],
      ["Dr Evans", "Good. Now, I've had a quick look at your draft. Tell me about the main findings first."],
      ["Grace", "Well, the biggest one was about trust. Nearly everyone told us that they get their news from social media, but when we asked them to rank sources, social media came last. The most trusted was the national broadcaster, and then newspapers' websites."],
      ["Daniel", "I was a bit surprised, to be honest. I'd assumed that people our age would trust influencers more, but they don't. A lot of people said that influencers were biased, because they're paid to promote products."],
      ["Dr Evans", "That's an interesting contrast. Make sure the report explains it, rather than just stating it. Now, let's go through the sections. The question about age, for example."],
      ["Grace", "We think that's fine as it is. It's short, and everyone answered it."],
      ["Dr Evans", "Agreed. What about the trust ranking?"],
      ["Daniel", "At the moment it's just a long paragraph full of numbers. We were going to put it in the appendix, but now I think we should add a chart, so the reader can see the order at a glance."],
      ["Grace", "Yes, a bar chart would be much clearer."],
      ["Dr Evans", "Good idea. And the open question, where people wrote comments?"],
      ["Grace", "There's so much there, and some of the comments are really long. We'll make that section shorter and just pick the most useful quotes."],
      ["Dr Evans", "Sensible. Then there are your interview notes."],
      ["Daniel", "They're useful as evidence, but they interrupt the flow of the report. We'll move them to the appendix."],
      ["Dr Evans", "Fine. And the part on news avoidance? I wasn't sure it fitted."],
      ["Grace", "We discussed that. Only nine people mentioned it, so we can't really say anything reliable about it. We'll take it out."],
      ["Dr Evans", "I think that's right. One more thing. Your conclusion claims that young people don't care about accuracy. Does your data really show that?"],
      ["Daniel", "Hmm, not exactly. They said they care, but most of them admitted that they don't check."],
      ["Dr Evans", "Then say that. Don't claim more than your evidence supports. I've told every group that this is the most common weakness in survey reports. And remember to verify your percentages. I noticed two that don't add up."],
      ["Daniel", "Do you remember which ones?"],
      ["Dr Evans", "One is in the table on how often people read the news. The figures add up to a hundred and four per cent. The other is in the summary at the start."],
      ["Grace", "Oh, we'll check them tonight. When do you need the final version?"],
      ["Dr Evans", "The deadline was Friday, but since the library's closed on Friday for repairs, you can hand it in on Monday morning."],
      ["Daniel", "Great. Thanks very much."],
      ["Dr Evans", "You're welcome. It's a good project. With those changes, I think it could be one of the strongest in the group."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction:
          "Choose the correct letter, A, B or C. In Part 3, speakers often mention all three options, so listen for the one they agree on in the end. Words like but, actually and in the end often come just before the right answer.",
        items: [
          { q: "How many responses could the students use?", options: ["100", "134", "142"], answer: 1 },
          { q: "What was the most successful way of finding people to take part?", options: ["putting up posters around the campus", "posting on social media", "asking lecturers to share the link"], answer: 2 },
          { q: "Which source did respondents trust most?", options: ["the national broadcaster", "newspapers' websites", "influencers"], answer: 0 },
          { q: "Why was Daniel surprised by the results?", options: ["He expected people his age to trust influencers more.", "He expected fewer people to use social media.", "He expected newspapers to come last."], answer: 0 },
          { q: "Why did many respondents distrust influencers?", options: ["They post too often.", "They are paid to promote products.", "They are too young to be experts."], answer: 1 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Matching",
        instruction:
          "What do the students decide to do with each part of their report? Choose the correct answer for each part. There are six choices, but you only need five. A first plan that is then changed is a common trap.",
        items: [
          { q: "the question about age", options: ["keep it as it is", "make it shorter", "add a chart", "move it to the appendix", "remove it", "ask more people"], answer: 0 },
          { q: "the trust ranking", options: ["keep it as it is", "make it shorter", "add a chart", "move it to the appendix", "remove it", "ask more people"], answer: 2 },
          { q: "the comments from the open question", options: ["keep it as it is", "make it shorter", "add a chart", "move it to the appendix", "remove it", "ask more people"], answer: 1 },
          { q: "the interview notes", options: ["keep it as it is", "make it shorter", "add a chart", "move it to the appendix", "remove it", "ask more people"], answer: 3 },
          { q: "the section on news avoidance", options: ["keep it as it is", "make it shorter", "add a chart", "move it to the appendix", "remove it", "ask more people"], answer: 4 },
        ],
      },
    ],
    pause: 11,
  },

  pron: {
    title: "Rising and falling intonation in questions",
    explain: [
      "Wh- questions (what, where, why, how) usually fall at the end: Where do you get your news ↘? Yes/no questions usually rise: Do you trust it ↗? A choice between two things rises on the first and falls on the last: TV ↗ or the internet ↘?",
      "When you do not understand the examiner in Part 1, check with a rising question: Sorry, do you mean news in English ↗? This is natural, it is allowed, and it sounds much better than silence or \"Repeat\".",
      "Question tags fall when you are sure and want agreement (It's fake, isn't it ↘?) and rise when you really are asking (It's fake, isn't it ↗?). Using the right tune makes you sound natural and helps your Pronunciation score.",
    ],
    drill: [
      "Where do you get your news ↘?",
      "Do you trust it ↗?",
      "How often do you check your feed ↘?",
      "Is it from a reliable source ↗?",
      "Would you prefer TV ↗ or the internet ↘?",
      "Sorry, do you mean news in English ↗?",
      "It's a fake photo, isn't it ↘? (I'm sure.)",
      "It's a fake photo, isn't it ↗? (I'm not sure.)",
    ],
    practice: [
      {
        kind: "choice",
        title: "Rise or fall?",
        instruction: "Say each question aloud. Then choose the best answer.",
        items: [
          { q: "\"What do you do?\" How does it usually end?", options: ["rising ↗, because it is a yes/no question", "falling ↘, because it is a wh- question", "flat, because it is short"], answer: 1 },
          { q: "\"Do you read the news every day?\" How does it usually end?", options: ["rising ↗", "falling ↘", "flat"], answer: 0 },
          { q: "\"Would you like the paper or the app?\" (only two choices)", options: ["paper ↘ … app ↗", "paper ↗ … app ↘", "paper ↗ … app ↗"], answer: 1 },
          { q: "You do not understand the examiner's question. What is the most natural thing to say?", options: ["Sorry, do you mean news on TV ↗?", "Repeat ↘.", "I don't know ↘."], answer: 0 },
          { q: "\"It's a reliable source, isn't it ↘?\" What does the speaker want?", options: ["new information", "an explanation", "agreement"], answer: 2 },
          { q: "Which question usually has a falling tone at the end?", options: ["Is it true?", "Why did you share it?", "Have you seen it?"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How do you usually find out what is happening in the world?",
      "Do you prefer reading the news or watching it? Why?",
      "Did your family read newspapers when you were a child?",
      "Do you think it is important to follow the news every day?",
    ],
    card: {
      cue: "Describe a piece of news that surprised you.",
      points: ["what the news was", "where and when you saw it", "who you talked to about it"],
      explain:
        "and explain why it surprised you. Plan the minute as a short story: one key word for each point, then one note for the ending. Part 1, this unit's focus, needs the same habit on a small scale: answer directly, give a reason, add a detail, and stop after two or three sentences. If you do not understand a Part 1 question, ask with a rising tone: Sorry, do you mean …?",
    },
    notes: [
      "October, scrolling feed: famous phở restaurant closing",
      "family went since childhood → shocked, shared in family group",
      "cousin (newspaper) called: closed 2 weeks, kitchen repairs",
      "surprised: how easily fooled + how fast it spread",
      "now check the source; back when it reopened",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about a piece of news that surprised me last year, although, as it turned out, it wasn't really news at all.\n\nOne evening in October, I was scrolling through my feed when I saw a post saying that a famous phở restaurant near the Old Quarter was going to close for good. My family has been going there since I was a child, so I was really shocked. The post had a dramatic headline, a sad photo of the owner and thousands of likes, so I didn't stop to think. I shared it straight away in our family group chat, and within minutes my aunts and cousins were sending sad faces and planning one last visit.\n\nThe next morning, though, my older cousin, who works for a newspaper, told us that she had called the restaurant. It turned out that it was only closing for two weeks to repair the kitchen. Someone had written the post as a joke, or maybe just to get attention, and lots of people like me had believed it.\n\nI think it surprised me for two reasons. First, I was surprised by how easily I'd been fooled, because I usually think of myself as quite a careful person. And second, I was amazed at how fast the story spread. By the time the restaurant posted the truth, the false version had been shared thousands of times.\n\nSince then, I've tried to check where a story comes from before I share anything. And of course, we did go back when it reopened, and the phở was as good as ever.",
    },
    part3: [
      "Why do some people trust news on social media more than news on television?",
      "Should schools teach students how to check information they find online?",
      "How do you think people will get their news in twenty years' time?",
      "Who should be mainly responsible for stopping false stories: technology companies or ordinary users?",
    ],
    phrases: [
      "Mostly on my phone, to be honest, …",
      "I'd say I prefer … because …",
      "Not really. When I was a child, …",
      "Sorry, do you mean …?",
      "It turned out that …",
      "I was surprised by how …",
      "By the time …, …",
      "Since then, I've tried to …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Two-part question",
        task: 2,
        prompt:
          "Nowadays, many young people get most of their news from social media rather than from newspapers or television. Why is this the case? Is this a positive or a negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro", idea: "Paraphrase and answer BOTH questions briefly", develop: ["social media has replaced papers and TV for many young people", "explain why + position: largely negative"] },
          { role: "Body 1", idea: "Question 1: why?", develop: ["convenience: phones, notifications, instant; papers and TV at fixed times", "feels personal: shared by friends, comments, conversation"] },
          { role: "Body 2", idea: "Question 2: positive or negative? (concession + main view)", develop: ["It is often claimed that … better informed: free, easy access", "but: dramatic headlines rewarded, false stories spread", "feeds show more of what users already like"] },
          { role: "Conclusion", idea: "One sentence for each question", develop: ["convenient and sociable", "negative overall unless readers question and check"] },
        ],
        model:
          "In recent years, social media has replaced newspapers and television as the main source of news for many young people. This essay will explain why this shift has happened and argue that, although it has some benefits, it is largely a negative development.\n\nThere are two main reasons for this trend. The first is convenience. Young people carry their phones everywhere, so news reaches them instantly through notifications, whereas a newspaper has to be bought and television news is shown only at fixed times. The second reason is that social media feels more personal. Stories are often shared by friends, and readers can comment on them, which makes the news feel like a conversation rather than a lecture.\n\nIt is often claimed that this change has made young people better informed, and to some extent this is true. Many students now follow events that they would never have read about in a newspaper, and the fact that news is free means that anyone with a phone can access it. However, I believe that the drawbacks are more serious. Because posts are designed to attract attention, dramatic headlines are rewarded more than careful reporting, and false stories can spread to thousands of people before anyone checks them. Furthermore, feeds tend to show users more of what they already like, so readers may rarely meet opinions that differ from their own.\n\nIn conclusion, young people turn to social media for news mainly because it is convenient and sociable. While it gives them easy access to information, I would argue that it is a negative development overall, unless readers learn to question what they see and check where it comes from.",
        trap: "A two-part question asks two different things, and each part needs its own paragraph and a direct answer. Many Band 5–6 essays explain why for two paragraphs and then add one sentence of opinion at the end, or give an opinion and forget the reasons. Answer both questions in the introduction, give each one a full body paragraph, and repeat both answers in the conclusion.",
      },
      {
        label: "Writing Task 1 · Table",
        task: 1,
        prompt:
          "The table below shows the results of a survey in which people from three age groups in one city were asked to name their main source of news (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Main source of news by age group (% of respondents)",
          head: ["Source", "18–30", "31–50", "Over 50"],
          rows: [
            ["Social media", "58", "31", "12"],
            ["News websites and apps", "22", "27", "15"],
            ["Television", "9", "28", "52"],
            ["Radio", "3", "6", "9"],
            ["Printed newspapers", "1", "4", "10"],
            ["Other", "7", "4", "2"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; young → social media, over 50 → TV; traditional sources rise with age", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "18–30 and 31–50", develop: ["58% social media, 22% websites, TV 9%, papers 1%", "31–50 more even: 27–31% for three sources"] },
          { role: "Body 2", idea: "Over 50 and the contrast", develop: ["TV 52%, newspapers 10%, radio 9%", "social media 12%, less than a quarter of the youngest group's figure"] },
        ],
        model:
          "The table shows the results of a survey in which people from three age groups in one city were asked to name their main source of news.\n\nOverall, the youngest group relied heavily on social media, whereas television was the most important source for people over 50. The use of every traditional source, including radio and printed newspapers, increased with age.\n\nAmong 18- to 30-year-olds, social media was by far the most common main source, named by 58% of respondents, followed by news websites and apps at 22%. Only 9% of this group chose television, and printed newspapers were mentioned by just 1%.\n\nThe 31–50 age group showed a much more even pattern. Social media, television and news websites were each chosen by between 27% and 31% of people, while radio and newspapers accounted for 6% and 4% respectively.\n\nIn contrast, more than half of those over 50 (52%) depended mainly on television, and newspapers and radio were named by 10% and 9%. Social media was the main source for only 12% of this group, which is less than a quarter of the figure for the youngest respondents.",
      },
    ],
  },

  study: {
    grammar: [
      ["point out + that-clause", "The researchers point out that speed, not carelessness, is often the main reason", "report a fact the reader may not know"],
      ["claim + to-infinitive", "Only one respondent in four claimed to check a story regularly before sharing it", "report something that may not be true"],
      ["tell + person + that-clause", "Nearly everyone told us that they get their news from social media", "tell always needs a person"],
      ["It is + past participle + that", "It is often claimed that this change has made young people better informed", "report a general view in Task 2"],
    ],
    vocab: [
      ["notification", "a short message on your phone about something new"],
      ["feed", "the list of posts an app shows you"],
      ["established", "long-existing and respected"],
      ["naive", "too ready to believe things"],
      ["deliberately", "on purpose"],
      ["biased", "unfairly supporting one side"],
      ["reliable", "able to be trusted"],
      ["spot", "notice something hard to see"],
    ],
    phrases: [
      "main source of news",
      "place their trust",
      "turned out to be untrue",
      "established news organisations",
      "correcting their mistakes openly",
      "at a glance",
      "claim more than your evidence supports",
      "spread to thousands of people",
    ],
    sentences: [
      "Knowing that a story may be false, however, is not the same as checking it.",
      "Don't claim more than your evidence supports.",
      "By the time the restaurant posted the truth, the false version had been shared thousands of times.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "My cousin [[told]] me that the story was fake.",
        "The researchers [[suggested]] that schools should teach media literacy.",
        "More than half of the respondents admitted [[sharing|having shared]] a false story.",
        "It is often [[claimed|argued|said]] that young people do not care about the news.",
        "The [[fact]] that news is free means that anyone can read it.",
        "The story turned [[out]] to be completely untrue.",
        "Influencers are often seen as [[biased]] because they are paid to promote products.",
        "A [[reliable]] source checks its facts before it publishes a story.",
        "Some people [[deliberately]] avoid the news because it makes them anxious.",
        "I saw the [[headline]] but didn't read the whole article.",
      ],
    },
  ],

  vnTip:
    "Bài TFNG về khảo sát thường bẫy ở các từ chỉ số lượng: most, some, only, all. Nếu bài nói \"only one in four\" mà câu hỏi nói \"most\" thì là FALSE. Với Matching headings, hãy đọc câu đầu và câu cuối của đoạn để tìm ý chính; tiêu đề chỉ lặp lại một từ trong một chi tiết nhỏ thường là bẫy. Ở Speaking Part 1, nếu không hiểu câu hỏi, cứ hỏi lại tự nhiên với giọng lên: \"Sorry, do you mean …?\"",
};
