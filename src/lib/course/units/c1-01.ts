/** C1 Unit 1, "Language and thought". Original material, written to the CEFR. All research described is invented. */
import type { CourseUnit } from "../types";

export const C1_01: CourseUnit = {
  level: "C1",
  no: 1,
  code: "C1-01",
  title: "Language and thought",
  theme: "Language and the mind",
  topic: "language",
  ielts: "Reading: Yes / No / Not Given (writer's views)",
  goals: [
    "follow the argument of a long academic article and identify the writer's views",
    "use tense and aspect to show stance and distance (it had been assumed, we were wondering)",
    "understand a seminar in which a tutor gives feedback on a research plan",
    "place the nuclear stress on the word that carries new or contrasting information",
    "talk for two minutes about a word that is hard to translate, at around Band 8",
    "write a Task 1 report on a table and a Task 2 essay that discusses two views",
  ],

  warmup: {
    intro: "Work in small groups. Think about the languages you know, even a little.",
    questions: [
      "Do you feel like a slightly different person when you speak English? In what way?",
      "Which language do you use when you count, swear under your breath or talk to yourself? Why?",
      "Can you think of a Vietnamese word that has no exact English translation? How would you explain it?",
    ],
  },

  reading: {
    title: "Does language shape the mind?",
    lead: "For a century, scholars have argued about whether the language we speak changes the way we think. The debate, this writer argues, has become more interesting than either side expected.",
    paras: [
      "Ask a speaker of Vietnamese to say \"I\" to a stranger, and they will often hesitate before they speak. Should they call themselves em, anh, chị, cháu or tôi? The choice depends on the listener's age, sex and social position, and on how close the two speakers are. English offers a single, neutral word for the same job. It is tempting to conclude from this that Vietnamese speakers must think about relationships more than English speakers do, and for much of the twentieth century conclusions of this kind were drawn with remarkable confidence. Languages, it was believed, were not merely tools for expressing thought; they were the moulds in which thought was cast.",
      "That confident version of the idea did not survive. By the 1970s, it had been largely abandoned, and for good reason. Its supporters had relied on anecdotes and on translation, and they had rarely tested whether speakers of different languages actually behaved differently. Critics pointed out that if a language lacked a word for something, its speakers could still notice it, describe it with a longer phrase or borrow a word from a neighbouring language. Nobody, they argued, is a prisoner of their grammar. Speakers of languages that do not mark the past on the verb still remember perfectly well what they did yesterday.",
      "What has replaced the old debate is a set of smaller, more careful questions. Researchers are no longer asking whether language determines thought, but whether it nudges attention in particular directions, and under what conditions. In my view, this shift has been highly productive. Rather than comparing whole world views, recent experiments measure things that can actually be measured: how quickly people sort pictures, what they remember from a short film, and which details they mention when they describe an event to someone else.",
      "In one such study, a research group in Đà Nẵng showed short video clips to three groups of adults: people who spoke only Vietnamese, people who spoke only English, and people who used both languages every day. In each clip, two people of visibly different ages met in a street and exchanged an object. Afterwards, the participants were asked questions they had not been expecting about what they had seen. Those who spoke only Vietnamese were noticeably better at recalling which of the two people was older; on other details, such as the colour of the object, the three groups performed almost identically. The bilingual group fell between the other two and, intriguingly, their results shifted depending on which language the instructions had been given in.",
      "The researchers were careful not to overstate their findings, and they were right to be. The effect was real but modest. It suggests that a grammar which forces its speakers to encode a particular piece of information every time they open their mouths may train them to keep that information in mind, much as a cashier who handles coins all day becomes quick at counting change. It does not suggest that English speakers are blind to age, or that Vietnamese speakers think about nothing else. The difference is one of habit, not of limitation.",
      "This, I believe, is where the most useful version of the idea lies. Language is less a prison than a well-worn path across a field. We can always step off the path, but most of the time we do not, simply because the path is there and it is easier to follow. The influence of language on thought is therefore likely to be strongest in fast, routine tasks, when we have little time to reflect, and weakest when we slow down and think deliberately. A follow-up experiment by the same group points in this direction: when participants had to repeat a string of numbers aloud while they watched the clips, the Vietnamese speakers' advantage in recalling age almost disappeared. The effect, it seems, depends on people quietly putting what they see into words.",
      "The finding about bilingual speakers deserves more attention than it usually receives. Many learners of English in Việt Nam report that they feel slightly different when they switch languages: more direct in English, perhaps, or more aware of hierarchy in Vietnamese. It has often been assumed that such feelings are imaginary, or simply a matter of confidence. The evidence now emerging suggests that they may have a real basis. If each language trains attention in its own way, then a person who moves between two languages has, in a modest sense, two sets of habits to draw on.",
      "None of this brings back the bold claims of a century ago, and I see no reason to regret their loss. The more careful picture is, if anything, more encouraging for teachers and learners. It implies that learning a language is not simply a matter of acquiring new labels for familiar things. It is also a slow retraining of what we notice. That is a harder task than memorising vocabulary lists, but it is, I would argue, a far more rewarding one.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "The early, confident version of the theory deserved to be rejected.", answer: "YES" },
          { q: "The questions researchers ask today are less useful than the questions they asked in the past.", answer: "NO" },
          { q: "People who grow up with two languages find it easier to learn a third.", answer: "NOT GIVEN" },
          { q: "Language probably has its greatest effect on thinking when people have to act quickly.", answer: "YES" },
          { q: "It is a pity that the bold claims of the early theory are no longer accepted.", answer: "NO" },
          { q: "Vietnamese is more difficult for adult learners to master than English.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction: "The text has eight paragraphs, A–H. Choose the correct heading for paragraphs B, D, F and G from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Why some languages have more words than others",
          "A path rather than a prison",
          "A theory that could not stand up to testing",
          "The difficulty of translating pronouns",
          "How bilingual minds may switch between habits",
          "A careful experiment with an unexpected test",
          "Teachers who reject the new findings",
        ],
        items: [
          { para: "Paragraph B", answer: 2 },
          { para: "Paragraph D", answer: 5 },
          { para: "Paragraph F", answer: 1 },
          { para: "Paragraph G", answer: 4 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Critics of the early theory said that nobody is a [[prisoner]] of their grammar.",
          "Recent experiments measure, for example, how quickly people [[sort pictures]].",
          "The bilingual group's results changed according to the language of the [[instructions]].",
          "The writer compares the effect of grammar to a [[cashier]] who becomes quick at counting change.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["hesitate", "verb", "pause before you speak or act because you are not sure", "She hesitated for a moment before answering the examiner's question."],
      ["anecdote", "noun", "a short personal story, used as evidence that is not scientific", "His argument rests on anecdotes rather than data."],
      ["abandon", "verb", "stop believing in or using an idea or plan completely", "The team abandoned the project when the funding ended."],
      ["nudge", "verb", "push someone or something gently in a particular direction", "Small changes to a menu can nudge people towards healthier choices."],
      ["productive", "adj", "giving useful results", "We had a productive meeting and agreed on a plan."],
      ["recall", "verb", "remember a fact or event, often with effort", "Can you recall the name of your first English teacher?"],
      ["intriguingly", "adv", "in a way that is interesting because it is unexpected", "Intriguingly, the youngest children scored highest on the test."],
      ["overstate", "verb", "say that something is bigger or more important than it really is", "It would be easy to overstate the benefits of the new app."],
      ["modest", "adj", "not large; limited in size or amount", "The survey showed a modest rise in reading for pleasure."],
      ["encode", "verb", "put information into a particular form or system", "Every language encodes time in a slightly different way."],
      ["deliberately", "adv", "slowly and carefully, after thinking; on purpose", "She spoke deliberately so that the whole class could follow."],
      ["hierarchy", "noun", "a system in which people are ranked from high to low", "In many offices there is a clear hierarchy of managers and staff."],
      ["emerging", "adj", "starting to appear or become known", "Emerging research points to the value of sleep for memory."],
      ["cognitive", "adj", "connected with thinking, learning and remembering", "Learning a second language may bring some cognitive benefits."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "The headteacher did not [[hesitate]] when the reporter asked about the new school timetable.",
          "Most experts think the original plan should be [[abandoned]], as it is far too expensive.",
          "Please don't [[overstate]] the problem; only two students complained.",
          "Although the improvement was [[modest]], it was the first rise in five years.",
          "The company has a strict [[hierarchy]], so junior staff rarely speak to the director.",
          "Good teachers [[nudge]] shy students to take part without forcing them.",
        ],
      },
    ],
  },

  grammar: {
    title: "Tense and aspect for stance and distance",
    notice: "Find these sentences in the text and the seminar. Which ones report a view that is no longer held? Which one describes a change that is happening now? Which one makes a question sound less direct? By the 1970s, it had been largely abandoned. / It has often been assumed that such feelings are imaginary. / Researchers are no longer asking whether language determines thought. / We were wondering whether it's a matter of speed or of accuracy.",
    rules: [
      ["Past or past perfect passive: a view now abandoned", "By the 1970s, it had been largely abandoned", "Moving a view into the past shows that the writer does not share it: it was believed, it had been assumed, it was once thought."],
      ["Present perfect: a view that is still current", "It has often been assumed that such feelings are imaginary.", "The view has lasted up to now and is still relevant, often with long, often, widely. The writer can then challenge it."],
      ["Present continuous: a trend in progress", "Researchers are no longer asking whether language determines thought", "Shows that a field of study is changing now: are questioning, is now emerging, are beginning to."],
      ["Past continuous: polite distance", "We were wondering whether it's a matter of speed or of accuracy.", "The past form and the continuous aspect both make a question or request sound softer and less direct: I was hoping, we were wondering."],
      ["Present simple: the writer's own position", "This, I believe, is where the most useful version of the idea lies.", "A plain present tense states the writer's claim as true now, in contrast with the distanced views above."],
    ],
    signals: {
      head: ["Distance from a view", "Closeness to a view"],
      rows: [
        ["it was once believed that", "I would argue that"],
        ["it had long been assumed that", "the evidence now suggests that"],
        ["supporters had claimed that", "this, I believe, is"],
        ["I was wondering whether", "I think / I'm sure that"],
      ],
    },
    trap: [
      { wrong: "It is believed in the past that language controlled thought.", right: "It was once believed that language controlled thought.", why: "A view from a finished period in the past needs a past form; the present tense makes it sound like today's view." },
      { wrong: "I want to ask you check my essay.", right: "I was wondering if you could check my essay.", why: "When you ask a teacher or manager for a favour, the past continuous with if … could creates polite distance." },
      { wrong: "Many researchers have been abandoned this idea.", right: "Many researchers have abandoned this idea.", why: "Do not mix the active and the passive. Active: have abandoned. Passive: this idea has been abandoned." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the form that fits the writer's stance",
        instruction: "Choose the best answer.",
        items: [
          { q: "For centuries, it ___ that the Earth was the centre of the universe. (The writer rejects this view.)", options: ["is believed", "was believed", "has been believed"], answer: 1 },
          { q: "A growing number of scientists ___ the value of these tests. (This is happening now.)", options: ["questioned", "had questioned", "are questioning"], answer: 2 },
          { q: "I ___ if you could give me a little more time for the assignment.", options: ["was wondering", "wonder", "have wondered"], answer: 0 },
          { q: "It ___ widely assumed that children learn languages more easily than adults, but the evidence is mixed.", options: ["had", "has been", "was being"], answer: 1 },
          { q: "Until the new data appeared, the theory ___ largely ignored.", options: ["had been", "has been", "is"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the verb in the correct form",
        instruction: "Use the verb in brackets. Think about the writer's stance.",
        items: [
          "It (once / think) [[was once thought]] that bilingual children became confused, but this idea has not survived.",
          "We (hope) [[were hoping|'re hoping|are hoping]] you might be able to join our panel next month.",
          "Since the 1990s, researchers (study) [[have studied|have been studying]] how bilinguals switch between languages.",
          "By the time the larger study was published, the original claim (already / abandon) [[had already been abandoned]].",
          "The evidence (now / emerge) [[is now emerging]] that sleep helps us to remember new words.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite with more distance",
        instruction: "Rewrite each sentence so that it sounds less direct or shows that the writer does not share the view. Use the words in brackets.",
        items: [
          { q: "I want you to send me the reading list. (wondering)", answer: "I was wondering if you could send me the reading list." },
          { q: "People believed that left-handed children were less intelligent. (it / once)", answer: "It was once believed that left-handed children were less intelligent." },
          { q: "Do you have time to look at my results? (hoping)", answer: "I was hoping you might have time to look at my results." },
          { q: "Everyone has assumed for a long time that this method works. (it / long)", answer: "It has long been assumed that this method works." },
        ],
      },
    ],
  },

  listening: {
    title: "Seminar: planning a research project",
    context: "You will hear a tutor discussing a research plan with two students, Linh and Marco, on a cognitive science course.",
    speakers: {
      Tutor: "female, British, university tutor, calm and precise",
      Linh: "female, Vietnamese, postgraduate student, clear and confident",
      Marco: "male, Italian accent, postgraduate student, friendly",
    },
    script: [
      ["Tutor", "Right, let's get started. Linh, Marco, you emailed me about your project for the cognitive science module. Where have you got to?"],
      ["Linh", "Well, we were hoping to look at mental arithmetic in bilingual speakers. We've both noticed that people who learn English as adults usually go back to their first language when they count."],
      ["Tutor", "That's a well-known observation, yes. So what's your actual research question?"],
      ["Marco", "We were wondering whether it's a matter of speed or of accuracy. In other words, do people switch to their first language because it's faster, or because they make fewer mistakes in it?"],
      ["Tutor", "Interesting. And how are you planning to measure that?"],
      ["Linh", "We've designed a short test. Participants hear two numbers and have to add them up as quickly as they can. Half the problems are in Vietnamese and half are in English, and the order is mixed."],
      ["Tutor", "How many participants are you thinking of?"],
      ["Marco", "We'd originally thought about sixty, but realistically we can probably recruit about forty, mostly second-year students from the language centre."],
      ["Tutor", "Forty is fine for a pilot study. I'd just be careful about one thing. Were you going to record their level of English?"],
      ["Linh", "Er, we hadn't really thought about that, to be honest."],
      ["Tutor", "I'd suggest you do. Otherwise you can't tell whether a slow answer is about the language itself or about the person's proficiency. Something simple would be enough."],
      ["Marco", "OK, that makes sense. We could use the placement test the centre already gives to new students."],
      ["Tutor", "Good. Now, what about the numbers themselves? Numbers work quite differently in the two languages, don't they?"],
      ["Linh", "Yes, that's actually what got me interested. In Vietnamese, we say numbers in a very regular way. Eleven is literally 'ten one'. English has these irregular words, eleven and twelve, and then the teens are sort of back to front: you say the small number first."],
      ["Tutor", "So you'd predict that the irregular numbers cause more difficulty in English."],
      ["Linh", "That's our hypothesis. We're expecting the biggest difference with numbers between eleven and nineteen."],
      ["Tutor", "And what's your plan for analysing the results?"],
      ["Marco", "We were going to compare the average response times first, and then look at the error rate separately."],
      ["Tutor", "That's sensible, but remember that response time isn't the whole story. Someone might answer very quickly in English and simply be guessing. I'd plot speed against accuracy for each person, so you can see both at once."],
      ["Marco", "Right. That's a really good point."],
      ["Tutor", "One more thing. Have you thought about the ethics form? Anything with human participants needs approval, even a simple test like this."],
      ["Linh", "We've started filling it in. We were hoping to submit it by Friday."],
      ["Tutor", "Good. And you'll need a consent sheet that explains the test in plain language, in both Vietnamese and English, so nobody signs something they don't fully understand."],
      ["Linh", "Of course. We'll translate it ourselves and then ask one of the lecturers to check it."],
      ["Tutor", "Fine. Friday is OK for the form, but the committee only meets once a month, so please don't leave it any later. And when's your literature review due?"],
      ["Marco", "The twelfth of March."],
      ["Tutor", "OK. Let's meet again once you've had the ethics decision. Good work, both of you. It's a tidy little project, and the question is a genuinely useful one."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "What is the main question of the students' project?", options: ["whether adults can learn to count in a second language", "whether people use their first language for speed or for accuracy", "whether bilingual people are better at mental arithmetic"], answer: 1 },
          { q: "Why does the tutor suggest recording the participants' level of English?", options: ["to separate the effect of language from the effect of proficiency", "to choose which students can take part", "to give each participant a score at the end"], answer: 0 },
          { q: "Which numbers do the students expect to cause the most difficulty in English?", options: ["numbers above one hundred", "numbers that end in zero", "numbers between eleven and nineteen"], answer: 2 },
          { q: "What does the tutor say about response time?", options: ["It is the best single measure for this study.", "It should be looked at together with accuracy.", "It should only be measured for wrong answers."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        items: [
          "Module: [[cognitive science]]",
          "Realistic number of participants: about [[forty|40]]",
          "Participants: mostly second-year students from the [[language centre]]",
          "Level of English: use the centre's [[placement test]]",
          "Ethics form: hoping to submit by [[Friday]]",
          "Literature review due: the [[twelfth of March|12th of March|12 March]]",
        ],
      },
    ],
  },

  pron: {
    title: "Nuclear stress",
    explain: [
      "In each spoken chunk, one word carries the strongest stress. This is the nuclear stress. In a neutral sentence it falls on the last content word: We were hoping to look at mental aRITHmetic.",
      "When we contrast or correct something, the nuclear stress moves to the word that carries the new or contrasting information: It's not about SPEED, it's about ACCURACY. Words that repeat old information lose their stress.",
      "Moving the stress changes the meaning, so a listener can tell what you are contrasting without any extra words.",
    ],
    drill: [
      "We were hoping to look at mental aRITHmetic.",
      "Is it a matter of SPEED, or of ACCURACY?",
      "Forty is fine for a PILot study.",
      "I didn't say the effect was LARGE. I said it was REAL.",
      "Language is less a PRISon than a PATH.",
      "Not the ENGlish speakers. The VietnaMESE speakers.",
      "Response time isn't the WHOLE story.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the nuclear stress?",
        instruction: "Read the short exchange. Choose the word in B's answer that carries the nuclear stress.",
        items: [
          { q: "A: Did the English speakers remember the colour? B: No, the bilingual speakers remembered it. Which word is stressed?", options: ["bilingual", "speakers", "remembered"], answer: 0 },
          { q: "A: Is the review due on the tenth? B: No, it's due on the twelfth. Which word is stressed?", options: ["due", "twelfth", "it's"], answer: 1 },
          { q: "A: Was the tutor happy with the plan? B: Yes, but not with the timetable. Which word is stressed?", options: ["yes", "not", "timetable"], answer: 2 },
          { q: "A: Did the study find a big effect? B: It found a modest effect. Which word is stressed?", options: ["found", "modest", "effect"], answer: 1 },
          { q: "A: Do you count in English? B: I count in Vietnamese, but I read in English. Which word is stressed in the first part?", options: ["count", "I", "Vietnamese"], answer: 2 },
          { q: "A: Have you finished the ethics form? B: We've started it. Which word is stressed?", options: ["started", "we've", "it"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How many languages do you use in a typical week, and what for?",
      "Did you enjoy learning languages at school? Why or why not?",
      "Do you ever talk to yourself? Which language do you use?",
      "Would you like to learn another language in the future? Which one?",
    ],
    card: {
      cue: "Describe a word or expression in your language that is difficult to translate into English.",
      points: ["what the word or expression is", "when and how people use it", "why it is difficult to translate"],
      explain: "and explain what it shows about your culture.",
    },
    notes: [
      "thương: love + pity + care",
      "grandmother → grandchildren; a friend in trouble",
      "English: love too romantic, pity too negative",
      "sense of duty, looking after someone",
      "shows: care through actions, not words",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'd like to talk about the Vietnamese word thương, which I've always found surprisingly hard to explain to foreign friends.\n\nOn the surface, it simply means love, but it's quite a lot broader than that. It mixes love with a sense of tenderness, and sometimes even pity. People use it constantly in families: a grandmother might say she thương her grandchildren, and what she means is that she loves them, worries about them and would do almost anything to protect them, all at once. You can also use it about a friend who's going through a difficult time.\n\nThe reason it's so tricky to translate is that every English option seems to miss something. If you say love, it can sound a bit too romantic or too dramatic, depending on the context. If you say pity, it sounds rather negative, almost as if you're looking down on the person, which isn't the idea at all. I was trying to explain it to an Australian classmate last year, and in the end I had to tell a story about my mother staying up all night with me when I was ill, because no single word really captured it.\n\nWhat I think it shows about Vietnamese culture is that affection is often expressed through actions rather than words. My parents have hardly ever said \"I love you\" in a direct way, but they show thương all the time, by cooking for me, or by quietly paying for something I need. So the word carries a sense of duty and care, not just a feeling. Honestly, I think that's why it's one of my favourite words in the language.",
    },
    part3: [
      "Why do some words exist in one language but not in another?",
      "Do you think the language people speak affects the way they see the world? Why or why not?",
      "As English spreads around the world, what might happen to smaller languages?",
    ],
    phrases: [
      "On the surface, it simply means …, but …",
      "The reason it's so tricky to translate is that …",
      "Every English option seems to miss something.",
      "It can sound a bit too … depending on the context.",
      "What I think it shows about … is that …",
      "No single word really captured it.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows which language 500 bilingual university students in Hà Nội said they mainly use for five everyday activities (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Language mainly used by bilingual students for five activities (% of students)",
          head: ["Activity", "Vietnamese", "English", "Both equally"],
          rows: [
            ["Talking with family", "90", "2", "8"],
            ["Counting and mental arithmetic", "82", "6", "12"],
            ["Using social media", "35", "25", "40"],
            ["Taking notes in class", "30", "45", "25"],
            ["Reading for study", "20", "55", "25"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the prompt", develop: ["shows → illustrates / gives a breakdown of", "500 bilingual students, five activities"] },
          { role: "Overview", idea: "Two main contrasts", develop: ["Vietnamese dominates personal, automatic activities", "English leads only in academic work; social media is the most mixed"] },
          { role: "Body 1", idea: "Where Vietnamese dominates", develop: ["family 90%, counting 82%", "English tiny: 2% and 6%"] },
          { role: "Body 2", idea: "Study and social media", develop: ["reading 55% English, notes 45%", "social media: 'both' highest at 40%, Vietnamese 35%, English 25%"] },
        ],
        model:
          "The table illustrates which language 500 bilingual students in Hà Nội reported using most for five everyday activities.\n\nOverall, Vietnamese was clearly dominant in personal and automatic activities, whereas English was the main choice only for academic work. Social media stood out as the activity in which students were most likely to mix the two languages.\n\nTalking with family was almost entirely conducted in Vietnamese, at 90%, with a mere 2% of students choosing English and 8% using both. Counting and mental arithmetic followed a similar pattern: 82% of respondents relied on Vietnamese, compared with only 6% for English and 12% for both.\n\nThe picture was reversed for study. More than half of the students (55%) read mainly in English, while just 20% read in Vietnamese and a quarter used both languages. Note-taking showed a less pronounced preference, with 45% writing in English, 30% in Vietnamese and 25% in both. On social media, by contrast, no single language prevailed: the largest group (40%) used both equally, followed by Vietnamese at 35% and English at 25%.",
        trap: "Do not describe every number in the order of the table. Group the activities (personal, academic, mixed) and make sure every figure you quote matches the table exactly.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (discuss both views)",
        task: 2,
        prompt:
          "Some people believe that the language we speak shapes the way we think, so learning a foreign language can change a person's outlook. Others argue that a language is simply a tool for communication. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "270–320 words",
        plan: [
          { role: "Intro", idea: "Present the debate; state a balanced view", develop: ["it has long been argued …", "my view: language influences habits of attention, not the limits of thought"] },
          { role: "Body 1", idea: "Language as a tool", develop: ["speakers can express any idea with enough words", "old strong claims abandoned"] },
          { role: "Body 2", idea: "Language shapes habits", develop: ["pronouns, politeness, what we notice", "learners feel different in English"] },
          { role: "Conclusion", idea: "Both partly right; a modest but real effect", develop: ["learning a language retrains attention"] },
        ],
        model:
          "It has long been argued that the language a person speaks influences the way they see the world, and that learning another language can therefore broaden their outlook. Others insist that language is merely a vehicle for ideas that exist independently of it. In my view, both positions contain some truth, but the influence of language is real, if modest.\n\nThose who regard language as a tool make a persuasive point. Any idea can, in principle, be expressed in any language, even if it takes a longer phrase or a borrowed word. A speaker whose language has no single word for a particular feeling is still perfectly capable of experiencing it. Indeed, the more extreme claims that were once made, that people could not think beyond the limits of their grammar, have largely been abandoned by researchers.\n\nNevertheless, it does not follow that language has no effect at all. Every language forces its speakers to pay attention to certain details. Vietnamese speakers, for example, must consider a listener's age and status before they can even say \"I\" or \"you\", and it seems reasonable to expect this habit to make them more alert to social relationships. Many learners also report that they feel more direct, or more relaxed, when they switch to English. Such experiences suggest that a new language brings not only new vocabulary but also new habits of attention.\n\nIn conclusion, while language does not imprison our thinking, it does appear to guide it along familiar paths. For this reason, I believe that learning a foreign language can genuinely change a person's outlook, not by replacing their original way of seeing the world, but by giving them a second one to draw on.",
        trap: "In a \"discuss both views\" essay, give each view a full paragraph with a reason and an example before you give your own opinion. Your opinion must appear in the introduction and the conclusion, and they must agree.",
      },
    ],
  },

  study: {
    grammar: [
      ["past perfect passive for an abandoned view", "By the 1970s, it had been largely abandoned", "places a view in the past, so the writer can show it is no longer accepted"],
      ["present perfect for a current view", "It has often been assumed that such feelings are imaginary.", "introduces a widely held view that the writer is about to challenge"],
      ["present continuous for a trend", "Researchers are no longer asking whether language determines thought", "shows that a field of research is changing now"],
      ["past continuous for polite distance", "We were wondering whether it's a matter of speed or of accuracy.", "makes a question or request less direct"],
    ],
    vocab: [
      ["anecdote", "a personal story used as evidence"],
      ["nudge", "push gently in a direction"],
      ["overstate", "make something sound bigger than it is"],
      ["encode", "put information into a system"],
      ["hierarchy", "a system of high and low ranks"],
      ["emerging", "starting to appear"],
    ],
    phrases: [
      "for good reason",
      "under what conditions",
      "the effect was real but modest",
      "one of habit, not of limitation",
      "deserves more attention than it usually receives",
      "the evidence now emerging suggests",
      "a far more rewarding one",
    ],
    sentences: [
      "Nobody, they argued, is a prisoner of their grammar.",
      "Language is less a prison than a well-worn path across a field.",
      "It is also a slow retraining of what we notice.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "It [[was]] once believed that learning two languages confused young children.",
        "We were [[wondering]] whether you could speak at our seminar next week.",
        "The researchers were careful not to [[overstate]] the importance of their results.",
        "By 1980, the old theory [[had]] been abandoned by most linguists.",
        "His evidence was weak because it was based on [[anecdotes]] rather than experiments.",
        "A growing number of teachers [[are]] now questioning the value of long vocabulary lists.",
      ],
    },
  ],

  vnTip: "Khi viết học thuật, thì của động từ cho thấy thái độ của bạn. \"It was once believed\" nghĩa là bạn không còn đồng ý; \"It has long been argued\" nghĩa là quan điểm này vẫn còn và bạn sắp bàn luận. Mỗi lần đọc một bài báo tiếng Anh, hãy gạch chân 3 câu như vậy và tự hỏi: người viết đồng ý hay không?",
};
