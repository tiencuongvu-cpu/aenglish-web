/** Academic IELTS Band 7–8, Unit 9, "Who can you trust?". Original material. The research centre, its study, its people and all data are invented. */
import type { CourseUnit } from "../types";

export const I7_09: CourseUnit = {
  level: "I7",
  no: 9,
  code: "I7-09",
  title: "Who can you trust?",
  theme: "Media and information",
  topic: "society",
  ielts: "Reading paraphrase, TFNG and headings · Listening Part 3 · Task 2 two-part · Speaking Part 2",
  goals: [
    "recognise an exact paraphrase and reject options that change the strength, the agent or the cause in a sentence",
    "answer True / False / Not Given and matching headings questions on a Passage 2–3 text without being caught by shared words",
    "use that-clauses, wh-clauses and whether-clauses accurately, with statement word order",
    "follow a Listening Part 3 tutorial and match a tutor's comments to the parts of a project",
    "use the right intonation in indirect questions and ask the examiner to clarify politely",
    "tell a Part 2 story with a clear turning point, and write a two-part Task 2 essay and a Task 1 report on a bar chart",
  ],

  warmup: {
    intro: "Work in pairs. Think about the last news story you read or watched, then discuss these questions.",
    questions: [
      "Where did the story reach you first: a news site, a social media feed or a message from someone you know?",
      "Did you do anything to check whether it was accurate? Why, or why not?",
      "Which sources of information do you trust most, and what exactly makes them trustworthy?",
    ],
  },

  reading: {
    title: "Reading sideways",
    lead: "Most people believe they can spot an unreliable website. A three-year study of how students, professionals and fact-checkers judge sources suggests that the habits we rely on are often the wrong ones.",
    paras: [
      "Ask a group of university students whether they can tell a reliable website from an unreliable one, and almost all of them will say yes. Ask them how, and their answers are remarkably consistent: they check whether the page looks professionally designed, whether it quotes statistics, whether the author has a title such as 'Doctor' and whether the address ends in .org rather than .com. These signals feel sensible. According to a three-year project led by Dr Lâm Bảo Ngọc at the Centre for Information Studies in Hà Nội, however, they are precisely the signals that the producers of misleading content have learned to imitate.",
      "The project compared three groups of readers: 120 undergraduates, 60 professionals who read widely for their work, such as teachers and civil servants, and 18 experienced fact-checkers employed by news organisations. Each participant was shown eight websites and asked to decide, in no more than ten minutes per site, how far it could be trusted. Some of the sites were run by genuine research bodies; others belonged to campaign groups that presented themselves as neutral, or to companies promoting their own products. Participants were asked to think aloud as they worked, and their screens were recorded, so that the researchers could see not only what they concluded but how they reached their conclusions.",
      "The differences between the groups were striking. The fact-checkers correctly identified who was behind a site in 89% of cases, often within two minutes. The professionals managed 54%, and the students only 41%, even though many students used the full ten minutes on every site. The problem was not effort but direction. Students and professionals tended to read vertically: they stayed on the page, scrolled down, studied the 'About us' section and judged the content on its own terms. The more carefully they read, the more persuaded they often became, because a well-built site is designed to reward exactly this kind of attention.",
      "The fact-checkers did something that looked, at first, almost careless. Within seconds of opening a site, they left it. They opened new tabs and searched for the name of the organisation, asking what other, independent sources said about who funded it and what it stood for. Ngọc's team calls this 'reading sideways'. A site's description of itself, they point out, is the one account that is guaranteed to be favourable; what matters is its reputation among people who have no reason to flatter it. Only after they had established who was behind a page did the fact-checkers return to examine its claims in any detail.",
      "The study also sheds light on why misleading material spreads so easily. Participants in all three groups rated statements as more accurate when they had seen them before, even when the earlier exposure had come with a warning that the statement was disputed. Psychologists have long known that familiarity can be mistaken for truth: a claim that is easy to process simply feels right. For the same reason, statements printed in a clear typeface, or placed next to a photograph that had no real connection to them, were judged more believable. None of the participants mentioned these factors when explaining their decisions, which suggests that their influence operates largely below awareness.",
      "Correcting false information turns out to be harder than spreading it. In a follow-up experiment, participants who had read an invented report about a contaminated water supply were later shown a correction from the city authorities. Almost all of them accepted the correction when asked about it directly, yet when they answered questions about the incident a week later, nearly a third still relied on details from the original report. The researchers found that corrections worked best when they did not merely deny the false claim but replaced it with an alternative explanation, giving readers a coherent account to remember in place of the gap that the denial left behind.",
      "Whether these habits can be taught is the question that matters most for schools. In 2024 the centre ran a six-week course for 300 secondary students in three provinces, built around short practical tasks rather than lectures on media theory. By the end, students who had taken the course were twice as likely as a comparison group to look up the organisation behind a website before judging it. Whether the change lasts is less clear: a check six months later found that some of the improvement had faded, particularly among students whose teachers had not continued to practise the skill in ordinary lessons.",
      "Ngọc is careful not to blame ordinary readers. 'The habits we teach children, to read slowly and closely, are excellent for a novel or a textbook,' she says. 'The internet requires a different skill, which is knowing when not to read closely at all.' Her point is not that people should trust nothing. Constant suspicion, she argues, is as unhelpful as easy belief, because it leaves readers unable to distinguish between sources that have earned trust and those that have not. The goal is a more efficient scepticism: spending a few minutes finding out who is speaking before deciding how much attention their words deserve.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Paraphrase precisely",
        instruction:
          "Choose the sentence, A, B or C, that is closest in meaning to the sentence from the passage. The real test almost never repeats the passage's words, so you must judge meaning. Reject any option that changes the strength of a claim (all / most, always / often), who does what, or the cause and the result.",
        items: [
          { q: "'The problem was not effort but direction.' (paragraph C)", options: ["The students worked hard but focused their attention in the wrong place.", "The students did not spend enough time on each website.", "The students tried hard but could not find the information they needed."], answer: 0 },
          { q: "'A site's description of itself is the one account that is guaranteed to be favourable.' (paragraph D)", options: ["An organisation's own website should never be believed.", "Only a site's account of itself is certain to present it in a positive light.", "A site's 'About us' page is the best place to check its reputation."], answer: 1 },
          { q: "'Constant suspicion is as unhelpful as easy belief.' (paragraph H)", options: ["Readers who doubt everything are less helpful than readers who believe everything.", "It is better to believe sources too easily than to doubt them all.", "Doubting every source is no more useful than trusting sources too readily."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this. Find the sentence that the statement paraphrases and compare it word by word: FALSE needs a clear contradiction; if the passage is silent on the exact point, the answer is NOT GIVEN.",
        items: [
          { q: "The fact-checkers generally needed more time than the students to reach a decision about a site.", answer: "FALSE" },
          { q: "Some of the websites used in the study had been built by the research team.", answer: "NOT GIVEN" },
          { q: "Participants tended to believe a statement they had met before, even if it had been labelled as questionable.", answer: "TRUE" },
          { q: "Several participants said that the typeface of a statement had influenced their judgement.", answer: "FALSE" },
          { q: "The six-week course produced better results in some provinces than in others.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction:
          "Choose the correct heading for paragraphs B–F from the list. There are more headings than paragraphs. Decide what the whole paragraph is mainly about before you look at the list: a heading that matches one striking word (a photograph, the authorities) but not the main idea is a trap.",
        headings: [
          "Why a familiar claim feels true",
          "Leaving the page in order to judge it",
          "How the comparison was set up",
          "Filling the gap that a denial leaves",
          "Careful reading that leads readers astray",
          "Why fact-checkers distrust photographs",
          "A course that changed habits, for a time",
          "Official sources lose public trust",
        ],
        items: [
          { para: "Paragraph B", answer: 2 },
          { para: "Paragraph C", answer: 4 },
          { para: "Paragraph D", answer: 1 },
          { para: "Paragraph E", answer: 0 },
          { para: "Paragraph F", answer: 3 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["imitate", "verb", "copy the appearance or behaviour of something, often to deceive", "Cheap phone cases often imitate the design of expensive brands."],
      ["genuine", "adj", "real; exactly what it appears or claims to be", "The museum confirmed that the letter was genuine."],
      ["neutral", "adj", "not supporting either side in an argument", "A good chairperson stays neutral during the debate."],
      ["flatter", "verb", "praise someone more than is true, usually to please them or gain something", "The reviews on the company's own page flatter its products."],
      ["shed light on", "phrase", "help to explain something that was unclear", "The new survey sheds light on why young people stop reading newspapers."],
      ["exposure", "noun", "the experience of seeing or hearing something, especially repeatedly", "Repeated exposure to an advert makes the brand feel familiar."],
      ["disputed", "adj", "said by some people to be false or wrong", "The figure is disputed, so cite it with care."],
      ["contaminated", "adj", "made dirty or harmful by something added to it", "After the flood, the wells were contaminated and families had to buy bottled water."],
      ["coherent", "adj", "clear and logical, with parts that fit together", "Her essay presents a coherent argument from start to finish."],
      ["scepticism", "noun", "an attitude of doubting claims until there is good evidence", "Healthy scepticism is useful when you read health advice online."],
      ["distinguish between", "verb", "recognise the difference between two things", "Readers need to distinguish between news reports and paid content."],
      ["misleading", "adj", "giving a false idea, even if not completely untrue", "The headline was misleading: the study involved only twenty people."],
      ["credibility", "noun", "the quality of being believed and trusted", "One careless error can damage a reporter's credibility for years."],
      ["verify", "verb", "check that something is true or correct", "Always verify a quotation before you use it in an essay."],
      ["amplify", "verb", "make something stronger or reach more people", "Celebrity accounts can amplify a small rumour within hours."],
      ["fabricated", "adj", "invented in order to deceive", "The interview turned out to be fabricated; the expert did not exist."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Before you quote a statistic in an essay, [[verify]] it against the original report.",
          "The quotation was completely [[fabricated]]; the minister never said it.",
          "Algorithms can [[amplify]] emotional content until it reaches millions of users.",
          "The website claims to be [[neutral]], but it is funded by a campaign group.",
          "Young children often find it hard to [[distinguish]] between adverts and ordinary videos.",
          "His argument was not [[coherent]]: the conclusion contradicted the first paragraph.",
          "A single fake photograph destroyed the [[credibility]] of the whole report.",
          "This study [[sheds|shed]] light on how rumours move through family chat groups.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "The headline gave a highly ___ impression of the research.", options: ["mislead", "misleading", "misled"], answer: 1 },
          { q: "Repeated ___ to a false claim makes it feel more familiar.", options: ["exposure", "exposing", "expose"], answer: 0 },
          { q: "Most experts treated the company's figures with ___ scepticism.", options: ["heavy", "strong", "healthy"], answer: 2 },
          { q: "The accuracy of the survey is hotly ___ by other researchers.", options: ["disputed", "argued", "discussed"], answer: 0 },
          { q: "The fake site was designed to ___ the look of a government page.", options: ["flatter", "imitate", "verify"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "That-clauses, wh-clauses and whether",
    notice:
      "Find these sentences in the passage and underline the clause that acts as a noun (the subject or object of a verb). Which clauses report a fact, which report a question with a wh-word, and which report a yes/no question? Ask a group of university students whether they can tell a reliable website from an unreliable one. / The researchers could see not only what they concluded but how they reached their conclusions. / The researchers found that corrections worked best when … / Whether the change lasts is less clear.",
    rules: [
      ["verb or noun + that-clause", "The researchers found that corrections worked best when they did not merely deny the false claim.", "Reports a fact, a claim or a belief. Common in Task 2: evidence suggests that …, the belief that …, the fact that … After nouns (the fact, the claim, the idea) do not leave out that."],
      ["wh-word + subject + verb (statement order)", "… not only what they concluded but how they reached their conclusions.", "An indirect question with what, who, where, why or how. No question order and no do / does / did: what they concluded, NOT what did they conclude."],
      ["whether + clause (+ or not)", "Ask a group of university students whether they can tell a reliable website from an unreliable one.", "An indirect yes/no question. if is possible after verbs such as ask and wonder, but only whether is correct after a preposition (the question of whether), before or not, and before to + verb (decide whether to share it)."],
      ["clause as the subject", "Whether the change lasts is less clear.", "A formal way to begin a sentence with the real topic. What matters is … and Whether … is unclear are useful in Task 2. Do not add it after the clause."],
      ["it + be + adjective + that / whether", "It is unclear whether the effect lasts.", "The same idea with a short subject first. Good for hedging in Task 2 and in Speaking Part 3."],
    ],
    trap: [
      { wrong: "Many people do not know where does their news come from.", right: "Many people do not know where their news comes from.", why: "Inside an indirect question, use statement word order and no do / does / did." },
      { wrong: "There is a debate about if governments should control social media.", right: "There is a debate about whether governments should control social media.", why: "After a preposition (about, of, on), only whether is possible." },
      { wrong: "The reason is because people trust their friends more than journalists.", right: "The reason is that people trust their friends more than journalists.", why: "After the reason is, use a that-clause. Because repeats the idea of reason and is marked as an error." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "Researchers still do not know ___ the effect lasts more than a year.", options: ["whether", "that", "what"], answer: 0 },
          { q: "Nobody could explain ___ the photograph had come from.", options: ["whether", "where", "that"], answer: 1 },
          { q: "There is growing evidence ___ repetition makes a claim more believable.", options: ["what", "whether", "that"], answer: 2 },
          { q: "The debate about ___ platforms should be regulated is far from over.", options: ["if", "whether", "that"], answer: 1 },
          { q: "___ the story was false did not stop people sharing it.", options: ["The fact that", "That the fact", "The fact"], answer: 0 },
          { q: "I asked the fact-checker ___.", options: ["how long had she worked there", "how long she had worked there", "how long did she work there"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. that, what, who, whether, why or how?",
        instruction: "Complete each sentence with one word.",
        items: [
          "Fact-checkers first ask [[who]] is behind a website.",
          "It is unclear [[whether]] the course has a lasting effect.",
          "The study shows [[that]] familiarity can be mistaken for truth.",
          "[[What]] matters is the site's reputation among independent sources.",
          "The question is [[whether]] or not schools have time to teach these skills.",
          "The researchers wanted to see [[how]] participants reached their conclusions, not only what they concluded.",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from Band 7 essays and Speaking answers. Each has one mistake with a noun clause. Write the correct sentence.",
        items: [
          { q: "I wonder that this story is really true.", answer: "I wonder whether (if) this story is really true." },
          { q: "Nobody knows how many people did see the rumour.", answer: "Nobody knows how many people saw the rumour. (No did in an indirect question.)" },
          { q: "The fact people share false news shows that they rarely check it.", answer: "The fact that people share false news shows that they rarely check it." },
          { q: "Could you tell me what does 'reliable source' mean?", answer: "Could you tell me what 'reliable source' means?" },
          { q: "What makes a source trustworthy, it is its independence.", answer: "What makes a source trustworthy is its independence." },
          { q: "Many readers cannot decide if to believe a story or not.", answer: "Many readers cannot decide whether to believe a story or not. (Only whether can come before to + verb.)" },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 3: a tutorial on a misinformation project",
    context: "You will hear two postgraduate students, Minh Anh and Tom, discussing their presentation on a false rumour with their tutor, Dr Marsh. First you have some time to look at questions 1 to 10.",
    speakers: {
      "Dr Marsh": "female, British, university tutor in her fifties, calm and direct",
      "Minh Anh": "female, British accent, Vietnamese postgraduate student",
      Tom: "male, Australian, postgraduate student",
    },
    script: [
      ["Dr Marsh", "Come in, both of you. So, the presentation's on Friday. Remind me which case you ended up choosing."],
      ["Minh Anh", "We went with the rumour from last spring, the one claiming that the city's tap water had been contaminated after a chemical leak at a factory upstream."],
      ["Tom", "Which turned out to be completely fabricated. There was no leak at all, and the photo that went round with it, the glass of brown water, had been taken in another country about five years earlier."],
      ["Dr Marsh", "Good choice; there's plenty to say about it. So what's your central argument?"],
      ["Minh Anh", "Well, that's actually changed. At the start, we were going to argue that the platforms were mainly to blame, because their algorithms amplify anything emotional, and fear is about as emotional as it gets."],
      ["Tom", "But when we looked at how the story actually travelled, most of it went through private messaging groups. Family groups, neighbourhood groups, that kind of thing. There's no algorithm choosing what you see in those; it's just whoever posted last."],
      ["Dr Marsh", "So the algorithm argument didn't hold up."],
      ["Minh Anh", "Not really. So now we're arguing that people pass things on because of who sent them rather than what the message says. The credibility comes from the sender, not the content."],
      ["Dr Marsh", "That's a more interesting claim, but it's also harder to prove. What's your evidence?"],
      ["Tom", "We ran a short online survey. We were hoping for about two hundred responses, but we ended up with a hundred and forty."],
      ["Dr Marsh", "That's perfectly acceptable for a project like this, as long as you're upfront about what it can and can't show. Just don't present it as if it represents the whole city."],
      ["Minh Anh", "OK, we'll add a slide on limitations. The thing that surprised us was the age pattern. We'd assumed older people would be the ones forwarding it, but age made hardly any difference. People under twenty-five were just as likely to have passed it on."],
      ["Dr Marsh", "Interesting. And what about the official response? Did the water company say anything?"],
      ["Tom", "They did, and quite quickly, actually. Within about six hours, so you can't really say they were slow. They even explained where the photo had come from, which was the right thing to do."],
      ["Minh Anh", "The problem was where they put it. It went on their website and their official page, and hardly anyone in those family groups follows either. By our estimate, the denial reached maybe a tenth of the people who'd seen the rumour."],
      ["Dr Marsh", "Right. Now, let's go through your slides. The opening, where you define misinformation and disinformation, is fine; that distinction's clear. But then you've got five slides on the timeline."],
      ["Tom", "Is that too many?"],
      ["Dr Marsh", "For a fifteen-minute talk, yes. Pick the three or four key moments and put them on a single slide. Now, the comparison between the viral photo and the original image: honestly, that's what will make your audience sit up, and at the moment it's buried near the end. I'd open with it."],
      ["Minh Anh", "Right at the start? OK."],
      ["Dr Marsh", "The interview with the woman who runs the neighbourhood group is the best thing you've got. It supports your argument directly, so leave it exactly as it is."],
      ["Tom", "That's good to hear. She was really open with us."],
      ["Dr Marsh", "Then there's the slide with the figure for messaging app users. Seventy million. Where does that number come from?"],
      ["Minh Anh", "Erm, I think it was in a news article."],
      ["Dr Marsh", "Which one? Either find the original report and cite it properly, or don't use the number. It's a presentation about how to verify sources, after all."],
      ["Tom", "Fair point."],
      ["Dr Marsh", "And finally, the section on algorithms. Since that's no longer your argument, I'm not sure what it adds. You could drop it altogether and use the time for questions."],
      ["Minh Anh", "That makes sense. We'll cut it."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice (questions 1–5)",
        instruction:
          "Choose the correct letter, A, B or C. In Part 3 the speakers often mention every option, so listen for the one they finally agree on: a plan that changes, an idea one speaker rejects, or a word like 'actually' that corrects what came before.",
        items: [
          { q: "1. Why did the students change their main argument?", options: ["Their tutor thought it would be too difficult to prove.", "Most of the sharing happened where no algorithm selects content.", "The platforms had already removed the story."], answer: 1 },
          { q: "2. What is the students' argument now?", options: ["People judge a message mainly by the person who sends it.", "Messages that cause fear are shared more than other messages.", "Private groups spread rumours faster than public pages."], answer: 0 },
          { q: "3. What does Dr Marsh say about the survey?", options: ["It needs more responses before Friday.", "It reflects the views of the whole city.", "It is adequate if its limits are made clear."], answer: 2 },
          { q: "4. What surprised the students about who shared the rumour?", options: ["Older people shared it even more than they had expected.", "Younger people shared it as often as older people.", "Few people under twenty-five belonged to the groups."], answer: 1 },
          { q: "5. What was the main weakness of the water company's response?", options: ["It was published too late.", "It did not explain where the photo had come from.", "It appeared where few group members would see it."], answer: 2 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Matching (questions 6–10)",
        instruction:
          "What does Dr Marsh say about each part of the presentation? Choose the correct letter, A–F. There is one letter you do not need. The parts are discussed in the order of the questions.",
        items: [
          { q: "6. the timeline of the rumour", options: ["A It should be moved to the beginning.", "B It should be reduced.", "C It needs a properly cited source.", "D It can be removed.", "E It should not be changed.", "F It needs a clearer definition."], answer: 1 },
          { q: "7. the comparison of the two photos", options: ["A It should be moved to the beginning.", "B It should be reduced.", "C It needs a properly cited source.", "D It can be removed.", "E It should not be changed.", "F It needs a clearer definition."], answer: 0 },
          { q: "8. the interview with the group organiser", options: ["A It should be moved to the beginning.", "B It should be reduced.", "C It needs a properly cited source.", "D It can be removed.", "E It should not be changed.", "F It needs a clearer definition."], answer: 4 },
          { q: "9. the figure for messaging app users", options: ["A It should be moved to the beginning.", "B It should be reduced.", "C It needs a properly cited source.", "D It can be removed.", "E It should not be changed.", "F It needs a clearer definition."], answer: 2 },
          { q: "10. the section on algorithms", options: ["A It should be moved to the beginning.", "B It should be reduced.", "C It needs a properly cited source.", "D It can be removed.", "E It should not be changed.", "F It needs a clearer definition."], answer: 3 },
        ],
      },
    ],
  },

  pron: {
    title: "Intonation in indirect questions",
    explain: [
      "An indirect question has statement word order, and its intonation follows the frame around it. After a statement frame (I wonder whether …, I'm not sure what …, The question is whether …), the voice falls at the end, just as in a statement.",
      "After a yes/no frame (Do you know …?, Could you tell me …?, Would you say …?), the voice usually rises at the end, because the whole sentence is a yes/no question. In the Speaking test, these frames are a natural, polite way to ask the examiner to clarify a Part 3 question: Could you tell me what you mean by 'reliable'?",
      "With whether … or …, the voice rises on the first choice and falls on the last: I can't remember whether it was last spring (rise) or last summer (fall).",
    ],
    drill: [
      "I wonder whether it was true. (fall)",
      "I'm not sure where the photo came from. (fall)",
      "Do you know who sent it? (rise)",
      "Could you tell me what you mean by 'reliable'? (rise)",
      "The question is whether people check at all. (fall)",
      "I can't remember whether it was last spring (rise) or last summer. (fall)",
      "Would you say that most people trust the news? (rise)",
    ],
    practice: [
      {
        kind: "choice",
        title: "Rise or fall?",
        instruction: "Say each sentence aloud. Does the voice rise or fall at the end?",
        items: [
          { q: "I've no idea why they shared it.", options: ["rises", "falls"], answer: 1 },
          { q: "Do you happen to know where it was taken?", options: ["rises", "falls"], answer: 0 },
          { q: "The real question is who benefits.", options: ["rises", "falls"], answer: 1 },
          { q: "Could you explain what 'reading sideways' means?", options: ["rises", "falls"], answer: 0 },
          { q: "I'm not sure whether it's reliable.", options: ["rises", "falls"], answer: 1 },
          { q: "Would you mind telling me how you found out?", options: ["rises", "falls"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How do you usually find out what is happening in the news?",
      "Do you read the news in English, or mainly in Vietnamese?",
      "Have your news habits changed since you were a teenager?",
      "Do you often share news stories with friends? Why, or why not?",
    ],
    card: {
      cue: "Describe a time when you found out that something you had read or heard was not true.",
      points: ["what the information was", "where you came across it", "how you found out that it was not true"],
      explain:
        "and explain how you felt about it. Band 8 long turns are built around one story with a clear turning point: plan the minute as setting, turning point, reflection, and write a key word for each, not sentences. Noun clauses make the turning point precise: what made me stop was …, I started to wonder whether …, it turned out that … End with what the experience taught you; that reflection is where the examiner hears your most flexible language.",
    },
    notes: [
      "alumni group: Old Quarter bookshop 'closing for good'",
      "photo: shutters down; dozens of sad comments",
      "I suggested a farewell visit",
      "red decorations → Tết? → shop's own page: moving two streets away",
      "embarrassed; trust in the sender → check before sharing",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'd like to talk about something that happened last year, when I very nearly organised a farewell trip to a bookshop that wasn't actually closing.\n\nThe information came through my old school's alumni group. Someone posted a photo of the shop, a small second-hand bookshop in the Old Quarter that a lot of us used to go to after class, with its shutters down and a message saying it was closing for good at the end of the month. Within an hour there were dozens of sad comments, and people were sharing memories of the books they'd bought there. I was genuinely upset, so I suggested we all go together one last time.\n\nWhat made me stop and check was a fairly small detail. I noticed that the photo showed red decorations above the door, and it occurred to me that it might have been taken during Tết, when a lot of shops close for several days. So I looked up the shop's own page, and it turned out that it wasn't closing at all. It was moving to a bigger space two streets away, and the owner had actually posted about it a fortnight earlier.\n\nHow did I feel? A bit embarrassed, to be honest, because I'd been one of the people forwarding the message. But mostly I was struck by how quickly everyone, including me, had believed it, simply because it came from people we knew and trusted.\n\nWhat it taught me was that it's worth spending thirty seconds checking before I hit 'share'. These days I'm much more likely to ask myself who's behind a story and whether there's another explanation, and I think that's made me a more careful reader in general.",
    },
    part3: [
      "Why do you think false information spreads so quickly online?",
      "Whose responsibility is it to stop the spread of misinformation: the platforms, governments or individual users?",
      "Should schools teach students how to judge whether information is reliable? How could they do it?",
      "Do people trust newspapers and television more or less than they did in the past? Why?",
    ],
    phrases: [
      "What made me stop and check was …",
      "It occurred to me that …",
      "It turned out that …",
      "I was struck by how quickly …",
      "What it taught me was that …",
      "I'm not entirely sure whether …, but …",
      "The question is not so much whether … as how …",
      "It's hard to say how far …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Two-part question",
        task: 2,
        prompt:
          "In many countries, a growing number of people now get most of their news from social media rather than from newspapers, television or radio. Why is this happening? Is it a positive or a negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–320 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the trend and answer BOTH questions in brief", develop: ["social media feeds overtaking papers and bulletins, especially among younger adults", "reasons: convenience and personalisation", "position: on balance negative, because news loses its link to accountability"] },
          { role: "Body 1", idea: "Question 1: why it is happening (three linked reasons)", develop: ["free, constant, already on the phone", "personalised feed feels more relevant than a front page", "trust in the person who shares it"] },
          { role: "Body 2", idea: "Question 2: concession, then the main reason it is negative", develop: ["benefit: wider access, citizens report floods and accidents fast", "cost: publishers can be held responsible; a forwarded post has no editor", "result: claims spread before anyone checks; feeds narrow the range of views"] },
          { role: "Conclusion", idea: "Restate both answers in new words", develop: ["cheaper, quicker, more personal", "largely harmful: separates news from accountability"] },
        ],
        model:
          "Social media feeds have now overtaken newspapers and broadcast bulletins as the main source of news for a large share of the population, particularly among younger adults. In my view, this shift is driven chiefly by convenience and personalisation, and, on balance, it is a negative development, because it weakens the link between the news and anyone accountable for it.\n\nThe reasons for the change are not difficult to identify. Most obviously, news on social media is free, constant and already on the device that people carry everywhere, whereas a newspaper must be bought and a bulletin watched at a fixed time. Equally important is personalisation: platforms select stories according to what each user has clicked on before, so a feed feels more relevant than a front page edited for everyone. Finally, many people trust a story more when it reaches them through someone they know, which gives shared news a credibility that an anonymous publication struggles to match.\n\nWhether this trend is positive, however, is a different question. It is true that social media has widened access to information and allowed ordinary citizens to report events such as floods or traffic accidents faster than any newsroom. Yet these benefits come at a cost. A traditional publisher can be held responsible for what it prints and is expected to correct its mistakes, whereas a post that is forwarded thousands of times has no editor and, often, no identifiable author. As a result, misleading claims can spread widely before anyone has checked whether they are true. Moreover, a feed designed to show people what they already like narrows the range of views they encounter.\n\nIn conclusion, people have turned to social media for news because it is cheaper, quicker and more personal than traditional sources. Nevertheless, I believe the development is largely harmful, since it separates the news that people read from anyone who answers for its accuracy.",
        trap:
          "A two-part question is marked on BOTH parts. Many Band 7 essays spend three paragraphs on the reasons and one sentence on 'positive or negative', or answer the second question with 'it has both sides' and no position. Answer both questions briefly in the introduction, give each question its own body paragraph, and make the second answer a clear judgement (here: on balance negative), not a list of pros and cons.",
      },
      {
        label: "Writing Task 1 · Bar chart",
        task: 1,
        prompt:
          "The chart below shows the percentage of adults in four age groups in one Vietnamese city who said they checked a news story with a second source before sharing it, in 2018 and 2024, and the percentage in each group who had shared a story that was later found to be false (practice data; the figures from the chart are given in the table). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Checking and sharing news, by age group (% of adults)",
          head: ["Age group", "Checked before sharing, 2018", "Checked before sharing, 2024", "Have shared a false story (2024)"],
          rows: [
            ["18–24", "22", "41", "38"],
            ["25–39", "27", "39", "31"],
            ["40–59", "24", "30", "27"],
            ["60 and over", "15", "18", "34"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro + overview", idea: "Checking rose in every group, most among the young; over-60s lowest; youngest most likely to have shared a false story", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "Checking, 2018 to 2024", develop: ["2018: under-60s 22–27%, over-60s 15%", "18–24 almost doubled to 41%, overtaking 25–39 (39%)", "40–59: 24% → 30%; over-60s +3 points to 18%"] },
          { role: "Body 2", idea: "Sharing false stories", develop: ["youngest 38%, oldest 34%", "middle groups lower: 31% and 27%"] },
        ],
        model:
          "The chart compares the proportion of adults in four age groups in one Vietnamese city who, in 2018 and 2024, said they checked a news story against a second source before sharing it. It also shows how many in each group had shared a story later found to be false.\n\nOverall, checking became more common in every group, but the improvement was far greater among younger adults. The over-60s were the least likely to check in both years, yet the youngest group was the most likely to have shared a false story.\n\nIn 2018, the three groups under 60 were broadly similar, at between 22% and 27%, while only 15% of the over-60s checked. By 2024, the proportion of 18–24-year-olds who checked had almost doubled to 41%, overtaking the 25–39 group, which rose to 39%. The increases among the older groups were much smaller: from 24% to 30% for those aged 40–59, and only three percentage points, to 18%, for the over-60s.\n\nAs for sharing false stories, 38% of the youngest adults admitted doing so, compared with 34% of the oldest group. Rates in the two middle groups were lower, at 31% and 27% respectively.",
      },
    ],
  },

  study: {
    grammar: [
      ["whether + clause (indirect yes/no question)", "Ask a group of university students whether they can tell a reliable website from an unreliable one", "a yes/no question inside a sentence, with statement word order"],
      ["wh-clauses as objects", "not only what they concluded but how they reached their conclusions", "statement order after what and how: no do / did"],
      ["a whether-clause as the subject", "Whether the change lasts is less clear", "a formal way to put the real topic first"],
      ["verb + that-clause", "The researchers found that corrections worked best when they did not merely deny the false claim", "reports a finding; useful for evidence in Task 2"],
    ],
    vocab: [
      ["imitate", "copy something, often to deceive"],
      ["genuine", "real; what it claims to be"],
      ["shed light on", "help to explain"],
      ["exposure", "the experience of meeting something, often repeatedly"],
      ["coherent", "clear and logical"],
      ["scepticism", "doubting claims until there is good evidence"],
      ["credibility", "the quality of being trusted"],
      ["amplify", "make stronger or reach more people"],
    ],
    phrases: [
      "tell a reliable website from an unreliable one",
      "judge the content on its own terms",
      "have no reason to flatter it",
      "familiarity can be mistaken for truth",
      "a coherent account",
      "distinguish between sources that have earned trust and those that have not",
      "be held responsible for",
      "narrow the range of views",
    ],
    sentences: [
      "A site's description of itself, they point out, is the one account that is guaranteed to be favourable; what matters is its reputation among people who have no reason to flatter it.",
      "What it taught me was that it's worth spending thirty seconds checking before I hit 'share'.",
      "As a result, misleading claims can spread widely before anyone has checked whether they are true.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "Nobody could say [[whether]] the correction had reached the people who saw the rumour.",
        "[[What]] matters is who funds the site, not how professional it looks.",
        "I asked her where the photo had [[come]] from.",
        "There is strong evidence [[that]] repetition makes a claim feel true.",
        "Fact-checkers [[verify]] a claim by looking at what independent sources say.",
        "The site presents itself as [[neutral]], but it is run by a campaign group.",
        "The story was entirely [[fabricated]]: the leak never happened.",
        "Healthy [[scepticism]] is not the same as trusting nothing.",
        "Readers need to [[distinguish]] between sources that have earned trust and those that have not.",
      ],
    },
  ],

  vnTip:
    "Câu hỏi gián tiếp giữ trật tự câu kể: viết \"I wonder what the reason is\", không viết \"I wonder what is the reason\", và không thêm do/does/did (\"where their news comes from\"). Thí sinh Band 7 vẫn hay mắc lỗi này khi nói nhanh ở Speaking. Sau giới từ (about, of, on) chỉ dùng whether, không dùng if. Với Task 2 có hai câu hỏi, hãy trả lời ngắn cả hai câu ngay ở mở bài và dành cho mỗi câu một đoạn thân bài riêng: bỏ sót hoặc trả lời qua loa một câu thì điểm Task Response khó vượt Band 6.",
};
