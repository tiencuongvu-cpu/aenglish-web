/** Academic IELTS Band 5–7, Unit 6, "Living with technology". Original material. The people, the surveys, the studies and all data are invented. */
import type { CourseUnit } from "../types";

export const I5_06: CourseUnit = {
  level: "I5",
  no: 6,
  code: "I5-06",
  title: "Living with technology",
  theme: "Technology",
  topic: "science",
  ielts: "Reading matching information · Listening Part 3 · Task 2 advantages and disadvantages · Speaking Part 1",
  goals: [
    "find specific details in a passage for Reading matching information questions",
    "use defining and non-defining relative clauses to add information and build longer, accurate sentences",
    "follow a Listening Part 3 discussion between two students and a tutor and match tools to comments",
    "pause in the right places around non-defining relative clauses",
    "extend Part 1 answers with a detail or a reason, and give a Part 2 talk about a useful device",
    "write a Task 2 advantages and disadvantages essay and a Task 1 report on a bar chart",
  ],

  warmup: {
    intro: "Work in pairs. Compare your answers, then tell the class one habit you and your partner share.",
    questions: [
      "How many hours a day do you think you spend looking at a screen?",
      "Which app would you find it hardest to live without? Why?",
      "Has an older relative ever asked you for help with technology? What happened?",
    ],
  },

  reading: {
    title: "A quiet revolution",
    lead: "In little more than a decade, smartphones and the internet have changed how people in Vietnam buy, sell, work and learn. Who has gained, and what has the change cost?",
    paras: [
      "At a busy covered market in Đống Đa district, Mrs Lê Thị Hoa has sold fruit from the same stall for almost twenty years. Until quite recently, every sale ended in the same way: a customer handed over a note, and she searched in a plastic box for the change. Today, a small card with a printed QR code hangs above her mangoes, and most customers simply scan it with their phones. Mrs Hoa, who had never used a bank account before 2019, now receives about 70% of her income this way. \"At first I was afraid I would lose money,\" she says. \"Now I'm afraid of having too much cash.\"",
      "Stories like hers show how quietly technology has entered everyday life in Vietnam. Devices that were once expensive luxuries have become ordinary tools, and the change has happened in little more than a decade. In a survey of 2,000 adults carried out by a university research team in Hà Nội, nine out of ten respondents owned a smartphone, and most said they could not imagine a day without one. When the researchers asked participants to record their habits for a week, they found that the average person checked their phone 96 times a day, or roughly once every ten minutes while awake.",
      "For people who live far from big cities, the benefits can be considerable. Mr Phan Văn Lực grows oranges in a hilly part of Nghệ An, where the nearest wholesale market is three hours away by road. A few years ago, he had to accept whatever price the traders who visited his village offered him. Now he uses an app which sends him weather warnings and market prices, and he sells part of his harvest directly to customers in Hà Nội through an online group. Since a reliable internet connection reached his village in 2020, he says, his income has risen by almost a third.",
      "Technology is not only something that Vietnam imports; it is increasingly something that it invents. A team of engineering students in Đà Nẵng, supported by a small grant from their university, has developed a sensor which floats in fish ponds and measures the amount of oxygen in the water. When the level falls too low, it sends a message to the farmer's phone, so that pumps can be switched on before the fish die. The whole device costs less than a tenth of the price of imported equipment. Experts call this kind of thinking frugal innovation: designing simple, affordable products for people whose needs large companies often ignore.",
      "Yet the same devices that make life easier also bring new problems. Distraction is perhaps the most obvious. In a study of 600 secondary school students, those who kept their phones in their bedrooms at night slept, on average, 40 minutes less than those who left them in another room. Teachers who took part in the study said that students found it harder to read a long text without checking a screen, and several schools have since asked students to hand in their phones at the start of the day.",
      "Older people face a different risk. Many of them came to the internet late, and some remain unfamiliar with the warning signs of fraud. Scam messages, which often pretend to come from a bank or a delivery company, ask users to click a link or share a code, and older users are more likely to follow these instructions. This is one side of what researchers call the digital divide: the gap between those who can use technology confidently and those who cannot. To narrow it, some public libraries now run free classes where older residents learn to download apps, make video calls and recognise scams.",
      "None of this means that technology is good or bad in itself. The same phone can connect a farmer to a market or keep a teenager awake until two in the morning. Perhaps the real question is how products are designed and how people choose to use them. Companies have a responsibility to make their apps safe and user-friendly, but users, families and schools also need to decide where technology belongs in their lives, and where it does not.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Matching information",
        instruction:
          "Which paragraph, A–G, contains the following information? You may use any letter more than once. The information is usually a small detail inside a paragraph, not its main idea, so do not match by topic alone. Underline the key idea in each statement (a figure, a reason, an example), then scan the passage for the same meaning in different words.",
        items: [
          { q: "an example of a device designed to be much cheaper than foreign equipment", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 3 },
          { q: "a figure showing how often people look at their phones", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 1 },
          { q: "a reason why some older people may lose money online", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 5 },
          { q: "a description of how a small trader now receives payments", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 0 },
          { q: "a reference to a negative effect of phones on sleep", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 4 },
          { q: "an example of someone selling directly to customers in another city", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction: "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Most of Mrs Hoa's income now comes from payments made by phone.", answer: "TRUE" },
          { q: "In the survey, older adults were less likely to own a smartphone than younger adults.", answer: "NOT GIVEN" },
          { q: "The students' sensor costs about the same as imported equipment.", answer: "FALSE" },
          { q: "Students who kept their phones in their bedrooms at night got less sleep than those who did not.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "Mr Lực's app sends him weather warnings and [[market prices]].",
          "The students' sensor measures how much [[oxygen]] there is in the water.",
          "Some public [[libraries]] offer free classes to help older people use technology safely.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["device", "noun", "a small machine or tool made for a particular purpose, such as a phone or tablet", "Please switch off all electronic devices during the exam."],
      ["scan", "verb", "pass a light or a camera over something to read it", "You can scan this code to pay for your ticket."],
      ["reliable", "adj", "that you can trust to work well every time", "We need a reliable internet connection for online classes."],
      ["sensor", "noun", "a device that notices and measures changes in heat, light, movement and so on", "The lights in the corridor have a sensor, so they switch on when someone walks past."],
      ["innovation", "noun", "a new idea, method or product", "The school is known for its innovation in teaching science."],
      ["affordable", "adj", "cheap enough for most people to buy", "Smartphones have become affordable for most students."],
      ["distraction", "noun", "something that takes your attention away from what you are doing", "Social media is a big distraction when I am revising."],
      ["scam", "noun", "a dishonest plan to get money from people", "My uncle nearly lost his savings in an online scam."],
      ["unfamiliar with", "adj phrase", "not knowing something well because you have little experience of it", "Many first-year students are unfamiliar with the university's online system."],
      ["fraud", "noun", "the crime of getting money by tricking people", "The bank warns customers about fraud by text message every month."],
      ["digital divide", "noun", "the gap between people who can use technology easily and people who cannot", "Free Wi-Fi in rural schools helps to close the digital divide."],
      ["download", "verb", "copy an app or a file from the internet onto your device", "You need to download the app before the class starts."],
      ["user-friendly", "adj", "easy for ordinary people to use", "The new banking app is much more user-friendly than the old one."],
      ["concentration", "noun", "the ability to keep your attention on one thing", "Long hours online can affect your concentration."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Most shops in the city now let you [[scan]] a code to pay.",
          "My grandmother's new phone is very [[user-friendly]]: the buttons are large and clear.",
          "The library offers free classes to help close the [[digital divide]].",
          "I turn off notifications when I study because they are a big [[distraction]].",
          "This sensor is cheap and [[reliable]], so many farmers use it.",
          "Never share a bank code by text message: it is almost certainly a [[scam]].",
          "Older users are often [[unfamiliar]] with the warning signs of fraud.",
          "Tablets have become more [[affordable]] in the last five years.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "Vietnam is becoming a centre of technological ___.", options: ["innovate", "innovation", "innovative"], answer: 1 },
          { q: "Checking messages every few minutes can affect your ___.", options: ["concentrate", "concentrated", "concentration"], answer: 2 },
          { q: "You can ___ the app free of charge.", options: ["download", "unload", "upload"], answer: 0 },
          { q: "The police are investigating a case of online ___.", options: ["fraudulent", "fraud", "fraudster"], answer: 1 },
          { q: "Smart ___ such as watches and speakers are now common in Vietnamese homes.", options: ["devices", "devises", "advices"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Defining and non-defining relative clauses",
    notice:
      "Find these sentences in the passage. In which ones could you remove the relative clause and still know exactly who or what the writer means? Which ones have commas? Mrs Hoa, who had never used a bank account before 2019, now receives about 70% of her income this way. / He uses an app which sends him weather warnings and market prices. / Scam messages, which often pretend to come from a bank or a delivery company, ask users to click a link. / Those who kept their phones in their bedrooms at night slept, on average, 40 minutes less.",
    rules: [
      ["defining: noun + who / that (people), no commas", "those who kept their phones in their bedrooms at night slept, on average, 40 minutes less", "Tells us WHICH people. Without it the sentence does not make sense. Useful in Task 2: People who work from home …"],
      ["defining: noun + which / that (things), no commas", "he uses an app which sends him weather warnings and market prices", "Tells us WHICH thing. If the relative pronoun is the object, you can leave it out: the app (that) I use most."],
      ["non-defining: , who / which … , (commas)", "Mrs Hoa, who had never used a bank account before 2019, now receives about 70% of her income this way.", "Extra information about someone or something already clear. Use commas, and never use that."],
      ["whose (possession) and where (place)", "for people whose needs large companies often ignore", "whose = his / her / their; where = in which. A village where the internet is slow; a farmer whose income has risen."],
      ["sentence + , which … (comment on the whole idea)", "which saves a lot of time when they're revising", "which refers to the whole previous idea. Very useful in Speaking to add a comment: I read on the bus, which helps me relax."],
    ],
    vn: "Lỗi rất hay gặp là giữ lại đại từ sau mệnh đề quan hệ, vì tiếng Việt nói \"cái app mà tôi dùng nó hằng ngày\". Tiếng Anh không lặp lại: viết \"the app which I use every day\", không viết \"the app which I use it every day\". Ngoài ra, mệnh đề có dấu phẩy (thông tin thêm) không bao giờ dùng \"that\".",
    trap: [
      { wrong: "The app which I use it every day is completely free.", right: "The app which I use every day is completely free.", why: "which already stands for the app, so do not add it or them again." },
      { wrong: "My grandmother, that is 78, makes video calls every day.", right: "My grandmother, who is 78, makes video calls every day.", why: "that cannot begin a non-defining clause (with commas). Use who for people and which for things." },
      { wrong: "Đà Nẵng which has many tech start-ups is a good place to study engineering.", right: "Đà Nẵng, which has many tech start-ups, is a good place to study engineering.", why: "There is only one Đà Nẵng, so the clause is extra information and needs two commas." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct relative word",
        instruction: "Choose the best answer. Sometimes more than one form is possible in English, but only one option here is correct.",
        items: [
          { q: "Students ___ use their phones late at night often sleep badly.", options: ["which", "who", "whose"], answer: 1 },
          { q: "My laptop, ___ I bought in 2021, is still very fast.", options: ["that", "who", "which"], answer: 2 },
          { q: "I know a farmer ___ income has doubled since he started selling online.", options: ["whose", "who", "which"], answer: 0 },
          { q: "This is the library ___ older people learn to use video calls.", options: ["which", "where", "whose"], answer: 1 },
          { q: "I left my phone in another room, ___ helped me to concentrate.", options: ["that", "what", "which"], answer: 2 },
          { q: "The sensor ___ the students developed costs very little.", options: ["(no word)", "who", "where"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Join the sentences",
        instruction: "Complete the second sentence so that it means the same as the first two. Use who, which, whose or where, and add commas only where they are needed.",
        items: [
          "Mrs Hoa sells fruit at a market. She now accepts QR payments. → Mrs Hoa, [[who]] sells fruit at a market, now accepts QR payments.",
          "I use an app. It teaches me ten new words a day. → I use an app [[which|that]] teaches me ten new words a day.",
          "My cousin is an engineer. His sensor won a national prize. → My cousin is an engineer [[whose]] sensor won a national prize.",
          "We visited a village. The internet arrived there only in 2020. → We visited a village [[where]] the internet arrived only in 2020.",
          "The class was very useful. My grandfather took it last year. → The class [[which|that]] my grandfather took last year was very useful.",
          "I turn off notifications. This helps me to focus. → I turn off notifications, [[which]] helps me to focus.",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from students' essays and Speaking answers. Each has one mistake with a relative clause. Write the correct sentence.",
        items: [
          { q: "People who they spend too much time online may feel lonely.", answer: "People who spend too much time online may feel lonely." },
          { q: "My father, that works in a bank, never uses social media.", answer: "My father, who works in a bank, never uses social media." },
          { q: "Hà Nội which is the capital of Vietnam has many technology companies.", answer: "Hà Nội, which is the capital of Vietnam, has many technology companies." },
          { q: "Children which use tablets every day may have problems with their eyes.", answer: "Children who (or that) use tablets every day may have problems with their eyes." },
          { q: "I live in a small town which the internet is still quite slow.", answer: "I live in a small town where the internet is still quite slow." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 3: a survey on technology and study",
    context: "You will hear two university students, Linh and Tom, talking to their tutor, Dr Carter, about a survey they have carried out for a project on technology and study. First, read the questions.",
    speakers: {
      "Dr Carter": "female, Australian, university tutor in her fifties, calm and encouraging",
      Linh: "female, Vietnamese student with a light British accent, about 20",
      Tom: "male, British, university student, about 20",
    },
    script: [
      ["Dr Carter", "Come in, both of you. So, you wanted to talk about your project on technology and study. How's the survey going?"],
      ["Linh", "Quite well, thanks. We sent the questionnaire to all the first-year students in our faculty, and we've had 214 replies so far. We were hoping for about 150, so we're really pleased."],
      ["Dr Carter", "That's a good response. How did you send it out?"],
      ["Tom", "We thought about putting posters up around the campus, but in the end we just posted the link in the faculty's group chat. Most people saw it within a day."],
      ["Dr Carter", "Did you offer anything to encourage people to reply?"],
      ["Linh", "Only to share the results with everyone. I think people were curious to see how their own habits compared with their friends'. A few even wrote to ask when the results would be ready."],
      ["Dr Carter", "Sensible. So what have you found?"],
      ["Linh", "Well, the first thing is that almost everyone uses their phone for study more than their laptop. We didn't expect that. We thought the laptop would be the main device, especially for assignments."],
      ["Tom", "Although, to be fair, people still write long assignments on a laptop. It's for reading and checking things that they use their phones."],
      ["Dr Carter", "Right. And did you ask about particular tools?"],
      ["Linh", "Yes, five of them. Online dictionaries came top: ninety-two per cent of students use one every week, and nobody really had any complaints about them."],
      ["Tom", "Video lectures were interesting. Students like being able to pause and replay them, which saves a lot of time when they're revising. But quite a few people admitted that they open other tabs while they're watching, so they lose concentration."],
      ["Dr Carter", "That's a common problem. What about group chat apps?"],
      ["Linh", "Those were a bit of a surprise. We expected people to say they were great for group projects, and some did, but the most common comment was that they never stop. People get messages late at night, and several students said it affects their sleep."],
      ["Dr Carter", "Hmm, that's worth including. And AI writing tools? I imagine that was a sensitive question."],
      ["Tom", "It was. Fewer students said they use them than we'd expected, only about a third. And most of those said they only use them for checking grammar, not for writing whole paragraphs. Mind you, people might not be completely honest about that."],
      ["Dr Carter", "Fair point. You should mention that as a limitation of the survey. And the last one?"],
      ["Linh", "E-books. Hardly anyone uses them, mainly because the library only has a few titles in electronic form, and the ones you have to buy are too expensive for most students."],
      ["Dr Carter", "OK. So, for the presentation, how are you going to organise all this?"],
      ["Tom", "We were going to go through the five tools one by one."],
      ["Dr Carter", "That's fine, but it might be a bit predictable. Why not organise it around the main themes instead, say convenience, distraction and cost? Then the tools become your examples."],
      ["Linh", "Oh, that's a good idea. It would make the conclusion easier to write, too."],
      ["Dr Carter", "Exactly. And what about charts?"],
      ["Tom", "We've made a bar chart for every question, so there are about twelve."],
      ["Dr Carter", "That's far too many for a ten-minute presentation. Choose the three that tell the main story and put the rest in an appendix."],
      ["Linh", "OK. Then I think we should keep the one about devices, the one about dictionaries and the one about sleep."],
      ["Dr Carter", "Good. When's the deadline again?"],
      ["Tom", "The written report is due on the 20th, and the presentation is the week after."],
      ["Dr Carter", "Then aim to send me a draft of the report by the 13th, and I'll give you feedback before you write the final version."],
      ["Linh", "The 13th is fine. We'll have a full draft by then."],
      ["Tom", "And we'll try the presentation on a few friends first, to check the timing."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction: "Choose the correct letter, A, B or C. In Part 3, the first idea a speaker mentions is often rejected or corrected, so wait for the decision.",
        items: [
          { q: "How many replies to the questionnaire have the students received?", options: ["about 150", "214", "more than 300"], answer: 1 },
          { q: "What surprised the students about the devices that students use?", options: ["Most students do not own a laptop.", "Laptops are used mainly for reading.", "Phones are used for study more than laptops."], answer: 2 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Matching",
        instruction:
          "What do the students say about each tool? Choose the correct comment for each one. There are more comments than tools, so one comment is not used. The tools come in the order of the recording; the comments do not.",
        items: [
          { q: "online dictionaries", options: ["used by fewer students than expected", "disturbs some students at night", "the most widely used tool", "too few are available free of charge", "helps students to make new friends", "saves time but can reduce concentration"], answer: 2 },
          { q: "video lectures", options: ["used by fewer students than expected", "disturbs some students at night", "the most widely used tool", "too few are available free of charge", "helps students to make new friends", "saves time but can reduce concentration"], answer: 5 },
          { q: "group chat apps", options: ["used by fewer students than expected", "disturbs some students at night", "the most widely used tool", "too few are available free of charge", "helps students to make new friends", "saves time but can reduce concentration"], answer: 1 },
          { q: "AI writing tools", options: ["used by fewer students than expected", "disturbs some students at night", "the most widely used tool", "too few are available free of charge", "helps students to make new friends", "saves time but can reduce concentration"], answer: 0 },
          { q: "e-books", options: ["used by fewer students than expected", "disturbs some students at night", "the most widely used tool", "too few are available free of charge", "helps students to make new friends", "saves time but can reduce concentration"], answer: 3 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction: "Choose the correct letter, A, B or C. In Part 3, the first idea a speaker mentions is often rejected or corrected, so wait for the decision.",
        items: [
          { q: "How does the tutor suggest organising the presentation?", options: ["around a few main themes", "one tool at a time", "starting with the conclusion"], answer: 0 },
          { q: "What does the tutor say about the charts?", options: ["The students should make more of them.", "Most of them should go in an appendix.", "They should all be shown in the presentation."], answer: 1 },
          { q: "When should the students send the tutor a draft of the report?", options: ["by the 13th", "by the 20th", "the week after the presentation"], answer: 0 },
        ],
      },
    ],
    pause: 18,
  },

  pron: {
    title: "Pausing around relative clauses",
    explain: [
      "A non-defining clause (with commas) is extra information. In speech, pause briefly before and after it, and say it a little lower and faster, like a side comment: My grandmother | who is 78 | makes video calls every day.",
      "A defining clause (no commas) tells us which person or thing, so it belongs to the noun. Do not pause: The app that I use most is a dictionary.",
      "The pause can change the meaning. My cousin who lives in Đà Nẵng is an engineer (I have several cousins; this one) / My cousin | who lives in Đà Nẵng | is an engineer (I have one cousin; extra information). Clear pausing helps the examiner follow long sentences and supports your Fluency and Pronunciation scores.",
    ],
    drill: [
      "My grandmother | who is 78 | makes video calls every day.",
      "Hà Nội | which has more than eight million people | is full of motorbikes.",
      "I read on the bus | which helps me to relax.",
      "The app that I use most is a dictionary.",
      "Students who sleep with their phones nearby sleep less.",
      "My e-reader | which I bought with my first salary | is my favourite device.",
      "People who are unfamiliar with technology can easily lose money.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Pause or no pause?",
        instruction: "Say each sentence aloud. Choose the correct answer.",
        items: [
          { q: "My sister, who works in Singapore, is coming home next week. What does this mean?", options: ["I have only one sister.", "I have more than one sister."], answer: 0 },
          { q: "The students who used the app improved quickly. What does this mean?", options: ["All the students used the app.", "Only some students used the app, and they improved."], answer: 1 },
          { q: "Where should you pause? Đà Lạt which is in the Central Highlands is cool all year.", options: ["after Đà Lạt and after Highlands", "after which only", "nowhere"], answer: 0 },
          { q: "Where should you pause? The phone that I bought last month has stopped working.", options: ["after phone and after month", "after bought", "nowhere"], answer: 2 },
          { q: "Where should you pause? I left my phone in the kitchen which helped me to sleep.", options: ["after left", "after kitchen", "after helped"], answer: 1 },
          { q: "How should you say the part between the pauses in a non-defining clause?", options: ["louder and slower", "a little lower and faster", "on a very high note"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How often do you use a computer, and what for?",
      "What do you mostly use your phone for?",
      "Do you think you spend too much time online? Why or why not?",
      "Was there any piece of technology you really wanted when you were a child?",
    ],
    card: {
      cue: "Describe a piece of technology (not a phone) that you find useful.",
      points: ["what it is", "when and how you got it", "how often you use it and what for"],
      explain:
        "and explain why you find it useful. In your minute, write two or three key words for each point and decide on your best reason for the last part. Plan one or two relative clauses to add detail without starting a new sentence (a device which …, a friend who …). This unit's main focus is Part 1: there, answer directly, then add one detail or reason, often with which or who, and stop after two or three sentences.",
    },
    notes: [
      "e-reader, two years ago, first salary",
      "paper books expensive; shelf full; friend in publishing",
      "bus 40 minutes; half an hour before sleep",
      "built-in dictionary; easy on the eyes; battery",
      "does one thing → no notifications",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about my e-reader, which is a small device that I use for reading books. It's not as exciting as a laptop, but apart from my phone, I probably use it more than anything else I own.\n\nI bought it about two years ago with part of my first salary. Before that, I mainly read paper books, but they're quite expensive here, especially books in English, and my bookshelf was already full. A friend who works in publishing told me that e-books are often much cheaper, so I decided to give it a try.\n\nI use it almost every day. I read on the bus on my way to work, which takes about forty minutes, and I usually read for half an hour before I go to sleep. One thing that I really like is the built-in dictionary. When I find a word that I don't know, I just touch it and the meaning appears, so I've picked up a lot of vocabulary without really trying. Also, the screen doesn't hurt my eyes the way a phone screen does, and the battery lasts for weeks.\n\nI think the main reason it's so useful is that it only does one thing. On my phone, I always get distracted by messages and notifications, but on the e-reader there's nothing to do except read. So, in a way, it's a piece of technology that helps me spend less time on technology, which I find quite funny.",
    },
    part3: [
      "How has technology changed the way people shop in your country?",
      "Why do some older people find new technology difficult to use?",
      "Should children be allowed to have smartphones? At what age?",
      "Do you think technology makes people more or less sociable?",
    ],
    phrases: [
      "Mostly for …, which …",
      "I'd say quite a lot, actually, because …",
      "Not really. I tend to …",
      "I'd like to talk about my …, which is …",
      "A friend who … told me that …",
      "One thing that I really like is …",
      "The main reason it's so useful is that …",
      "So, in a way, it's …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Advantages and disadvantages",
        task: 2,
        prompt:
          "In many schools, students now use tablets or laptops in class instead of printed textbooks. What are the advantages and disadvantages of this development? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the question and say that the essay will cover both sides", develop: ["tablets or laptops instead of a bag full of printed books", "clear benefits, but also problems schools must take seriously"] },
          { role: "Body 1", idea: "Advantage 1: richer, up-to-date materials", develop: ["videos, interactive diagrams, current data", "updated instantly; lighter bags for younger children"] },
          { role: "Body 2", idea: "Advantage 2: faster feedback and different tasks", develop: ["homework marked and returned the same day", "extra practice for students who need it"] },
          { role: "Body 3", idea: "Disadvantages: distraction, cost, memory", develop: ["games and social media; teacher cannot watch every screen", "not every family can afford a device", "some research: we remember less from screens"] },
          { role: "Conclusion", idea: "Summarise both sides; a short recommendation", develop: ["more flexible and engaging, but more distraction and a wider gap", "introduce devices carefully, with rules and support"] },
        ],
        model:
          "In many schools today, students carry tablets or laptops instead of a bag full of printed textbooks. This development has clear benefits, but it also brings some problems that schools need to take seriously.\n\nThe main advantage is that digital devices give students access to far more information than a textbook can. A science lesson can include short videos, interactive diagrams and up-to-date data, which help students to understand difficult ideas. In addition, digital materials can be updated instantly, so students do not have to wait years for a new edition, and their bags are much lighter, which matters for younger children who walk to school.\n\nA further benefit is that technology allows teachers to give feedback more quickly. When students submit homework online, teachers can mark it, comment on it and return it the same day, and students who need extra practice can be given different tasks from the rest of the class.\n\nOn the other hand, there are significant disadvantages. The most serious is distraction. A student who is supposed to be reading a chapter can easily switch to a game or a social media site, and a teacher cannot watch every screen at the same time. There is also the question of cost. Not every family can afford a device, and if schools do not provide them, poorer students may fall behind. Finally, some research suggests that people remember less when they read on a screen than when they read on paper.\n\nIn conclusion, replacing textbooks with tablets and laptops makes learning more flexible and engaging, but it also increases distraction and may widen the gap between rich and poor students. Schools should therefore introduce devices carefully, with clear rules and support for families who need it.",
        trap:
          "The question asks for advantages AND disadvantages, so give both sides real development: a paragraph that lists five advantages and one weak disadvantage is unbalanced. You do not have to give an opinion, but if you do, make it short and clear. Avoid starting every sentence with Firstly, Secondly, Thirdly; relative clauses (which help students …, students who need …) link ideas more naturally.",
      },
      {
        label: "Writing Task 1 · Bar chart",
        task: 1,
        prompt:
          "The bar chart shows the percentage of adults in three age groups in one city who used four online services during one month (practice data). The figures are given in the table below. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Adults who used each online service in one month (%)",
          head: ["Service", "18–34", "35–54", "55 and over"],
          rows: [
            ["Online banking", "88", "71", "34"],
            ["Video calls", "76", "69", "58"],
            ["Online shopping", "82", "60", "21"],
            ["Ride-hailing apps", "64", "41", "12"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; use falls with age for every service; video calls most even, ride-hailing lowest", develop: ["youngest group highest in all four", "no figures in the overview"] },
          { role: "Body 1", idea: "Banking and shopping: the biggest age gaps", develop: ["88% and 82% → 71% and 60% → 34% and 21%"] },
          { role: "Body 2", idea: "Video calls (smallest gap) and ride-hailing (lowest)", develop: ["76%, 69%, 58%: top service for over-55s", "64% → 41% → 12%"] },
        ],
        model:
          "The bar chart compares the proportion of adults in three age groups who used four different online services in one month.\n\nOverall, the youngest group, aged 18 to 34, used every service more than the other two groups, and the use of all four services declined with age. However, the gap between the age groups was much wider for some services than for others.\n\nOnline banking was the most popular service among 18- to 34-year-olds, at 88%, followed by online shopping at 82%. For people aged 35 to 54, the figures were 71% and 60% respectively. Among the over-55s, however, only around a third (34%) banked online, and just 21% shopped online.\n\nVideo calls showed the smallest difference between the groups. They were used by 76% of the youngest adults, 69% of the middle group and 58% of the oldest, which made them the most common service for people over 55. By contrast, ride-hailing apps were the least used service in every age group, falling from 64% among young adults to 41% in the middle group and only 12% among the over-55s.",
      },
    ],
  },

  study: {
    grammar: [
      ["defining clause with who (no commas)", "those who kept their phones in their bedrooms at night slept, on average, 40 minutes less", "tells us which people; no commas"],
      ["non-defining clause with who (commas)", "Mrs Hoa, who had never used a bank account before 2019, now receives about 70% of her income this way.", "extra information; never use that"],
      ["whose for possession", "people whose needs large companies often ignore", "whose = their"],
      [", which … to comment on a whole idea", "I read on the bus on my way to work, which takes about forty minutes", "adds a comment in speech and writing"],
    ],
    vocab: [
      ["reliable", "that you can trust to work well"],
      ["affordable", "cheap enough for most people"],
      ["distraction", "something that takes your attention away"],
      ["unfamiliar with", "not knowing something well"],
      ["digital divide", "the gap between people who can and cannot use technology"],
      ["user-friendly", "easy for ordinary people to use"],
      ["concentration", "the ability to keep your attention on one thing"],
    ],
    phrases: [
      "expensive luxuries have become ordinary tools",
      "a reliable internet connection",
      "frugal innovation",
      "the warning signs of fraud",
      "make their apps safe and user-friendly",
      "lose concentration",
      "give it a try",
      "fall behind",
    ],
    sentences: [
      "The same phone can connect a farmer to a market or keep a teenager awake until two in the morning.",
      "So, in a way, it's a piece of technology that helps me spend less time on technology, which I find quite funny.",
      "Overall, the youngest group, aged 18 to 34, used every service more than the other two groups, and the use of all four services declined with age.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "Mrs Hoa, [[who]] sells fruit, now accepts QR payments.",
        "Farmers [[whose]] ponds have a sensor lose fewer fish.",
        "This is the library [[where]] older people learn to use video calls.",
        "I switch off my phone at night, [[which]] helps me sleep.",
        "Never click a link in a message that asks for a bank code: it may be a [[scam]].",
        "Many older people are [[unfamiliar]] with online banking.",
        "The new app is cheap and very [[user-friendly]].",
        "Free classes help to close the digital [[divide]].",
        "Notifications are the biggest [[distraction]] when I study.",
        "Video lectures save time, but some students lose [[concentration]].",
      ],
    },
  ],

  vnTip:
    "Dạng Matching information hỏi một chi tiết nhỏ trong đoạn (một con số, một lý do, một ví dụ), không phải ý chính của đoạn, nên đừng làm như dạng Headings. Gạch chân từ khóa trong câu hỏi, đoán cách bài đọc diễn đạt lại, rồi quét từng đoạn. Một đoạn có thể được dùng hai lần hoặc không dùng lần nào. Ở Speaking Part 1, thêm một mệnh đề \"which …\" hoặc \"who …\" là cách tự nhiên để câu trả lời dài hơn mà không cần học thuộc.",
};
