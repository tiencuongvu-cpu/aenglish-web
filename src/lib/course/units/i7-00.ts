/** Academic IELTS Band 7–8, Starter unit (week 1), "The language toolkit". Original material. The project, the institute's data and all people are invented. */
import type { CourseUnit } from "../types";
import { GRAMMAR_MAP_PRACTICE, GRAMMAR_MAP_RULES, GRAMMAR_MAP_SIGNALS, GRAMMAR_MAP_TRAPS, STARTER_CHECK } from "../starter-toolkit";

export const I7_00: CourseUnit = {
  level: "I7",
  no: 0,
  code: "I7-00",
  title: "The language toolkit",
  theme: "How words and sentences work",
  topic: "language",
  ielts: "Grammar and Vocabulary books · Reading headings and YNNG · Listening Part 4 · Task 2 discuss both views · Speaking Part 2",
  goals: [
    "use the whole grammar map, from word classes to cohesion, to analyse and build long academic sentences",
    "find the head noun and the main verb in dense sentences, so that Passage 2 and 3 become faster to read",
    "remove the errors that keep a strong Band 7 from Band 8: comma splices, faulty agreement and unclear reference",
    "use the Academic IELTS Grammar and Vocabulary books on your own, one chapter of each a week",
    "record words with their family, collocations and register, and review them with spacing and retrieval",
    "write a Band 8 discuss-both-views essay and a Task 1 report with precise, varied sentences",
  ],

  warmup: {
    intro: "Work in pairs. Compare how you deal with difficult texts and new words, then report one difference to the class.",
    questions: [
      "When a sentence in a reading passage is hard to understand, is it usually the words or the structure?",
      "Which do you notice first in a Band 8 essay: the vocabulary or the sentences?",
      "How do you check that a word you want to use in an essay really fits?",
    ],
  },

  reading: {
    title: "Reading the sentence, not the word",
    lead: "Why do some readers lose the thread of an academic text even when they know every word? Research on eye movements, and a project in Shanghai, point to structure.",
    paras: [
      "When readers struggle with an academic text, they usually blame the vocabulary. A difficult article, they assume, is one full of words they do not know, and the solution is therefore a longer word list. Teachers often reinforce the assumption by handing out lists of academic words before a reading lesson begins. Research on how people actually read suggests that this explanation is incomplete. Skilled readers do not move through a text word by word; they build structures, grouping words into phrases and phrases into clauses almost as quickly as their eyes can move. When that process breaks down, comprehension suffers even if every word is familiar.",
      "Evidence for this comes from eye-tracking studies, which record where and for how long a reader's eyes rest on a page. Experienced readers fixate on most content words but skip many short grammatical words, such as articles and prepositions, because they can predict them from the surrounding structure. Less experienced readers, by contrast, tend to look at almost every word. They also make far more backward movements, known as regressions, which slow them down considerably. A regression usually signals that the reader has misjudged the structure of a sentence and has had to go back to rebuild it.",
      "Some sentences are designed, deliberately or accidentally, to cause exactly this kind of misjudgement. Linguists call them garden-path sentences, because they lead the reader down the wrong path. In 'The old man the boats', most readers first take old man as a noun phrase and are confused when no verb follows; only on a second reading do they see that the old is the subject and man is the verb. Academic prose rarely contains such extreme examples, but long noun phrases and reduced relative clauses can produce a milder version of the same effect.",
      "Academic writing makes particular demands because so much of its information is packed into noun phrases. A sentence such as 'The rapid expansion of private tutoring in urban areas has raised concerns about educational inequality' contains only one verb, has raised, yet expresses an idea that conversation would need several clauses to express. This process, known as nominalisation, allows writers to treat actions and processes as things that can be counted, compared and evaluated. It also means that a reader who cannot find the head noun of a long phrase may lose the thread of the argument entirely. For learners whose first language prefers verbs to nouns, as Chinese generally does, such sentences can be particularly hard to unpack.",
      "A three-year project at a language institute in Shanghai examined whether this kind of structural awareness could be taught. Researchers compared two groups of upper-intermediate learners preparing for university study abroad. Both groups attended the same main course, took the same tests at the start and were taught by teachers with similar experience. The first group, however, received regular training in what the researchers called sentence mapping: for each difficult sentence in their reading, they marked the main verb, bracketed the subject and object noun phrases and identified any dependent clauses. The second group spent the same time on vocabulary building, learning around 30 academic words a week.",
      "After one year, the two groups knew a similar number of academic words, which was not entirely surprising, since the sentence-mapping group had also met many new words in their reading. However, on reading tests built around long academic passages, the sentence-mapping group answered significantly more questions correctly and finished an average of six minutes sooner. The difference was greatest for questions that required readers to locate a specific claim and judge whether a statement matched it, which is exactly the skill tested by True, False, Not Given and Yes, No, Not Given items.",
      "The writing of the two groups also changed in different ways. Learners in the vocabulary group used more advanced words, but their sentences often became harder rather than easier to follow, because the new words were placed in structures they could not yet control. The sentence-mapping group used slightly simpler vocabulary, yet examiners rated their writing as clearer and more precise. Several learners in this group said that, once they could see the structure of a sentence, they found it easier to notice which words naturally went together.",
      "The researchers do not argue that vocabulary is unimportant; on the contrary, they suggest that words and structures should be learned together. A word is only useful to a writer who knows which phrase it can head, which verbs it combines with and where it can sit in a clause. Grammar and vocabulary, in this view, are not separate subjects but two ways of looking at the same knowledge. For learners aiming at Band 7.5 or 8, this is perhaps the main lesson: the move from a good score to an excellent one depends less on rare words than on precise control of how familiar words are put together.",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction:
          "The passage has eight paragraphs, A–H. Choose the correct heading for paragraphs B–F from the list of headings below. Read the whole paragraph before you choose: a heading matches the main idea, not one detail or a word that appears in it. There are more headings than paragraphs, so you will not use them all.",
        headings: [
          "A study of two ways to prepare readers",
          "What the movement of the eyes reveals",
          "Sentences that send readers in the wrong direction",
          "Ideas packed into nouns",
          "Changes that went beyond the reading tests",
          "Faster and more accurate answers",
          "Why most readers prefer short texts",
          "A new list of academic words",
        ],
        items: [
          { para: "B", answer: 1 },
          { para: "C", answer: 2 },
          { para: "D", answer: 3 },
          { para: "E", answer: 0 },
          { para: "F", answer: 5 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if it contradicts them, or NOT GIVEN if it is impossible to say what the writer thinks. These questions test opinions and claims, so look for words that show the writer's attitude.",
        items: [
          { q: "Unknown words are not the only reason why readers find academic texts difficult.", answer: "YES" },
          { q: "Garden-path sentences are a common feature of academic writing.", answer: "NO" },
          { q: "Teachers should stop giving students lists of academic words.", answer: "NOT GIVEN" },
          { q: "Rare words are the main difference between a good score and an excellent one.", answer: "NO" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
        items: [
          "Backward eye movements while reading are known as [[regressions]].",
          "In the Shanghai project, the vocabulary group learned around [[30]] academic words a week.",
          "On long reading tests, the sentence-mapping group finished an average of [[six minutes]] sooner.",
          "Examiners rated the sentence-mapping group's writing as clearer and more [[precise]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["assumption", "noun", "something you believe is true without proof", "The essay rests on the assumption that all students have a computer at home."],
      ["comprehension", "noun", "the ability to understand something, especially a text", "Speed matters, but comprehension matters more."],
      ["fixate on", "phrasal verb", "(of the eyes) stop and look at one point", "Good readers fixate on the key words and skip the rest."],
      ["predict", "verb", "say what will happen or come next", "You can often predict the type of answer before you listen."],
      ["misjudge", "verb", "form a wrong opinion or understanding of something", "I misjudged the time and left Passage 3 unfinished."],
      ["deliberately", "adv", "on purpose, not by accident", "Test writers deliberately use synonyms in the questions."],
      ["prose", "noun", "ordinary written language, not poetry", "Academic prose uses more nouns than everyday speech."],
      ["nominalisation", "noun", "turning a verb or adjective into a noun, such as grow into growth", "Nominalisation makes writing more formal and more compact."],
      ["unpack", "verb", "separate a complicated idea into its parts so that it is easier to understand", "Let's unpack this sentence one phrase at a time."],
      ["structural", "adj", "connected with the way the parts of something are arranged", "Most of her errors were structural, not lexical."],
      ["significantly", "adv", "by a large or important amount", "His Reading score improved significantly after a month of timed practice."],
      ["locate", "verb", "find the exact position of something", "Locate the paragraph first, then read it closely."],
      ["retrieval", "noun", "the act of bringing information back from memory", "Testing yourself is a form of retrieval practice."],
      ["misleading", "adj", "giving the wrong idea", "A feeling of familiarity can be misleading."],
      ["appropriate", "adj", "suitable for a particular situation", "Is this phrase appropriate in a formal essay?"],
      ["register", "noun", "the level of formality of a word or text", "Check the register of a phrasal verb before you use it in Task 2."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "Turning increase into an increase is an example of [[nominalisation]].",
          "Many candidates [[misjudge]] the structure of a long sentence and choose the wrong answer.",
          "Re-reading a word list can give you a [[misleading]] sense of progress.",
          "Before you answer, [[locate]] the part of the passage the question refers to.",
          "Her [[comprehension]] improved once she learned to find the main verb.",
          "In Task 2, check that every phrase is [[appropriate]] to a formal essay.",
          "The examiner noticed that the errors were [[structural]], not caused by vocabulary.",
          "Covering the meaning and trying to recall it is a simple [[retrieval]] exercise.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that completes each phrase naturally and correctly.",
        items: [
          { q: "The study ___ concerns about inequality.", options: ["raised", "rose", "arose"], answer: 0 },
          { q: "It is hard to follow an argument if you lose the ___.", options: ["line", "thread", "rope"], answer: 1 },
          { q: "The new evidence ___ doubt on the earlier findings.", options: ["throws", "casts", "puts"], answer: 1 },
          { q: "Results improved ___ after the training.", options: ["significant", "significance", "significantly"], answer: 2 },
          { q: "This approach makes ___ demands on the reader.", options: ["particular", "particularly", "particularity"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "The grammar map: words, phrases, clauses, sentences and punctuation",
    notice:
      "Look at the sentence in paragraph D: 'The rapid expansion of private tutoring in urban areas has raised concerns about educational inequality.' Find the head noun of the subject, the only main verb and the object. Then turn the noun phrase back into a clause (Private tutoring has expanded rapidly …) and compare the two versions. Finally, find a reduced relative clause in paragraph B.",
    rules: GRAMMAR_MAP_RULES,
    signals: GRAMMAR_MAP_SIGNALS,
    trap: GRAMMAR_MAP_TRAPS,
    practice: GRAMMAR_MAP_PRACTICE,
  },

  listening: {
    title: "IELTS Listening Part 4: how the mind stores words",
    context: "You will hear a lecture on how words are stored in the mind and what this means for learners. First you have some time to look at questions 1 to 10.",
    speakers: {
      Lecturer: "male, British, university lecturer, clear academic delivery",
    },
    script: [
      ["Lecturer", "Good morning. Today I want to look at a question that matters to anyone learning a language at an advanced level: how are words actually stored in the mind? Psychologists call this store the mental lexicon, and it's very different from a dictionary."],
      ["Lecturer", "Estimates vary, but an educated adult native speaker probably knows somewhere between twenty and thirty thousand word families, and can find the right one in a fraction of a second while speaking. That speed tells us that the store must be very well organised. The question is how, and the answer turns out to have very practical consequences for learners."],
      ["Lecturer", "A dictionary is organised alphabetically, but nobody's memory works like that. If I ask you to think of a word beginning with S, you'll probably take a moment. If I ask you to think of a word connected with hospitals, you'll answer immediately: doctor, nurse, patient. That's because the lexicon is organised by meaning and by use, in networks of connected words."],
      ["Lecturer", "One of the clearest pieces of evidence comes from slips of the tongue. When people choose the wrong word by mistake, the wrong word is nearly always from the same word class as the right one. People say pass me the fork when they mean knife, a noun for a noun, but they very rarely replace a noun with a verb. This tells us that word class is part of how words are stored, not just a label that grammar books add later."],
      ["Lecturer", "A second kind of connection is the word family. Experiments that measure how quickly people recognise words show that seeing a word such as decision makes it faster to recognise decide a moment later. Related forms seem to share a single entry, with the endings stored separately. For learners, this suggests a practical approach: when you learn a new word, learn the whole family at the same time, and note which members are common. Economy and economic are very frequent in academic writing; economise is much less so."],
      ["Lecturer", "The third connection, and perhaps the most important for advanced learners, is collocation. Native speakers don't just know that heavy and traffic are words; they know that they belong together. In one study, advanced learners and native speakers were asked to fill gaps in sentences, and the learners' grammar was almost as accurate as the native speakers'. The real difference was in collocation. The learners produced combinations that were grammatically correct but unusual, like strong rain or make a research. Examiners notice this immediately, and it's one of the main things that separates Band 7 from Band 8 in Lexical Resource."],
      ["Lecturer", "So how should you build these networks? Research on memory gives us two clear principles. The first is spacing. Reviewing a word several times, with increasing gaps between the reviews, is far more effective than studying it many times in one session. A review after one day, then after three days, then after a week is a good pattern to start with."],
      ["Lecturer", "The second principle is retrieval. Simply re-reading a word list produces a feeling of familiarity, but that feeling is misleading. You remember far more if you test yourself, by covering the meaning and trying to recall it, or better still, by trying to use the word in a sentence of your own. Each successful retrieval makes the next one easier."],
      ["Lecturer", "Finally, a word about register. Every word in your lexicon also carries information about where it's appropriate. Advanced learners sometimes know a word's meaning perfectly but use it in the wrong context, putting a very informal phrasal verb into an academic essay, for instance. So when you record a word, record its register too. Next week, we'll look at how these ideas apply to paraphrasing in Writing Task 2."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD ONLY for each answer. Part 4 is a single talk with no break, so read all ten notes before it starts and use the headings to follow the lecturer's plan.",
        items: [
          "The mental lexicon: not organised [[alphabetically]], but by meaning and use.",
          "Slips of the tongue: the wrong word usually has the same word [[class]].",
          "Word families: related forms seem to share a single [[entry]].",
          "Advice: learn the whole word [[family]] at the same time.",
          "Study: advanced learners' [[grammar]] was almost as accurate as native speakers'.",
          "The real difference: [[collocation]], e.g. strong rain.",
          "Memory principle 1: [[spacing]], with increasing gaps between reviews.",
          "A pattern to start with: after one day, three days, then a [[week]].",
          "Memory principle 2: [[retrieval]], e.g. use the word in your own sentence.",
          "When recording a word, also note its [[register]].",
        ],
      },
    ],
  },

  pron: {
    title: "Stress in word families and long noun phrases",
    explain: [
      "Suffixes move the stress in predictable ways. The stress falls on the syllable just before -ion, -ic, -ical and -ity: deCIDE, deCIsion; ECONomy, ecoNOMic; ACtive, acTIVity. Learn the stress with each member of the family.",
      "In a long noun phrase, every content word has some stress, but the strongest stress usually falls on the last one: the rapid exPANsion of private TUtoring in URban AREas. This helps the listener hear where the phrase ends.",
      "Advanced speakers use this pattern to make long, dense sentences easy to follow in Part 3, without speaking more slowly.",
    ],
    drill: [
      "deCIDE · deCIsion · deCIsive",
      "ECONomy · ecoNOMic · eCONomist",
      "ACtive · acTIVity · ACtively",
      "PREdict · preDICtion · preDICtable",
      "the rapid exPANsion of private TUtoring",
      "a sharp rise in the NUMber of overseas STUdents",
      "The rapid expansion of private tutoring has raised concerns about educational inEQUALity.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the main stress?",
        instruction: "Say each word aloud. Choose the version with the main stress in the right place.",
        items: [
          { q: "nominalisation", options: ["NO-mi-na-li-sa-tion", "no-mi-na-li-SA-tion", "no-MI-na-li-sa-tion"], answer: 1 },
          { q: "comprehension", options: ["com-pre-HEN-sion", "COM-pre-hen-sion", "com-PRE-hen-sion"], answer: 0 },
          { q: "structural", options: ["struc-TU-ral", "STRUC-tu-ral", "struc-tu-RAL"], answer: 1 },
          { q: "significantly", options: ["SIG-ni-fi-cant-ly", "sig-ni-FI-cant-ly", "sig-NI-fi-cant-ly"], answer: 2 },
          { q: "appropriate (adjective)", options: ["AP-pro-pri-ate", "ap-PRO-pri-ate", "ap-pro-PRI-ate"], answer: 1 },
          { q: "In 'a sharp rise in the number of overseas students', which word has the strongest stress?", options: ["sharp", "number", "students"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How often do you read in English, and what do you read?",
      "Do you find it easier to learn new words by reading or by listening? Why?",
      "Have you ever used a language-learning app? What did you think of it?",
      "Do you think grammar is the most difficult part of learning English?",
    ],
    card: {
      cue: "Describe a piece of advice about learning that you found useful.",
      points: ["who gave you the advice", "when you received it", "what the advice was"],
      explain:
        "and explain why it was useful to you. At Band 8 the examiner listens for range and control, so plan two or three structures as well as ideas: a past perfect for what you had been doing before, a noun phrase or a cleft sentence to make the key point stand out (What changed everything was …), and a precise word for the result.",
    },
    notes: [
      "Ms Nga, Writing teacher, second year of university",
      "before: lists of rare words, essays full of them",
      "advice: learn words in the company they keep",
      "notebook: collocations + whole sentences",
      "Lexical Resource 6.5 → 7.5; I still do it",
    ],
    model: {
      band: "around Band 8",
      text:
        "The piece of advice I'd like to talk about came from Ms Nga, who taught me Writing in my second year at university. I'd been studying for IELTS on my own for a while by then, and I'd convinced myself that the way to a higher score was to learn as many unusual words as possible. So I had these long lists of rare vocabulary, and I was cramming them into every essay I wrote, whether they fitted or not.\n\nAfter reading one of my essays, Ms Nga told me, quite kindly but very directly, that I was learning words without the company they keep. What she meant was that a word on its own is almost useless: you need to know which other words it goes with and what kind of sentence it belongs in. She showed me that I'd written things like 'a big amount of problems' and 'make a research', which sound strange to a native speaker even if the meaning is clear.\n\nWhat changed everything was the way I kept my notebook. Instead of a word and a translation, I started recording collocations and whole sentences, so not just 'impact' but 'have a significant impact on'. It felt slower at first, but within a couple of months my writing sounded far more natural, and my Lexical Resource score went from 6.5 to 7.5.\n\nI think the advice was so useful because it changed how I saw vocabulary altogether. I'd thought of it as a collection of individual words, whereas now I see it as a set of patterns. I still keep that kind of notebook today, and I pass the same advice on to my younger cousin whenever she asks me how to improve her English.",
    },
    part3: [
      "Why do many learners believe that rare words lead to higher scores?",
      "How important is it for adults to understand grammar terms such as clause or phrase?",
      "In what ways can technology help people to learn vocabulary more effectively?",
      "Do you think people learn languages differently as they get older?",
    ],
    phrases: [
      "The piece of advice I'd like to talk about came from …",
      "I'd convinced myself that …",
      "What she meant was that …",
      "What changed everything was …",
      "It felt slower at first, but within …",
      "I think it was so useful because …",
      "I'd thought of it as …, whereas now I see it as …",
      "That's arguably the most important point.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Discuss both views",
        task: 2,
        prompt:
          "Some people believe that, now that translation and grammar-checking software is widely available, studying the grammar of a foreign language is no longer necessary. Others argue that a sound knowledge of grammar remains essential. Discuss both these views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–320 words",
        plan: [
          { role: "Intro", idea: "Paraphrase both views; opinion: software helps, but grammar knowledge is still essential", develop: ["software is now a normal part of writing", "opinion stated precisely, not 'both are right'"] },
          { role: "Body 1", idea: "The case for relying on software", develop: ["tools correct routine errors instantly", "time can go to content and fluency instead"] },
          { role: "Body 2", idea: "Why grammar knowledge remains essential", develop: ["software cannot judge meaning or emphasis; it misses or creates errors", "speaking and exams happen without tools", "example: choosing between two corrections"] },
          { role: "Conclusion", idea: "Restate: use tools as a check, not a substitute", develop: ["a learner who understands grammar uses the tools well"] },
        ],
        model:
          "Software that translates text and corrects grammar has become a normal part of writing in a foreign language, and some people argue that learners no longer need to study grammar at all. Others maintain that a sound knowledge of grammar is as important as ever. In my view, although these tools are genuinely useful, they cannot replace an understanding of how the language works.\n\nThose who see grammar study as unnecessary have a point. Modern grammar checkers correct routine errors, such as a missing article or a verb that does not agree with its subject, instantly and usually accurately. Learners who rely on them can therefore spend their limited time on other aspects of language, such as building vocabulary or developing fluency in conversation, which may seem a more efficient use of their effort.\n\nHowever, this argument overlooks what software cannot do. A grammar checker can tell a writer that a sentence is incorrect, but it cannot tell them what they mean, and it often offers several corrections that change the meaning in different ways. Choosing between 'the government should have acted' and 'the government should act' requires an understanding of time and modality that no tool can supply. Moreover, much of the language people use every day, from job interviews to university seminars, happens in real time, where no software is available. In these situations, only knowledge that has become automatic through study and practice will help.\n\nIn conclusion, while translation and grammar-checking software can save learners time and catch careless mistakes, it is best treated as a final check rather than a substitute for learning. Ironically, it is the learners who understand grammar best who are able to use these tools most effectively.",
        trap: "At Band 8, both views must be developed fully and fairly, and your own position must be precise: 'these tools are useful, but cannot replace …' is a position; 'both sides have advantages' is not. Control matters more than length: check every long sentence on the grammar map (one main clause, clear reference for this and which, no comma splices).",
      },
      {
        label: "Writing Task 1 · Table",
        task: 1,
        prompt:
          "The table below shows the average results of two groups of learners on three reading tests taken at the start of a course, after six months and after one year (practice data). Group A trained in sentence mapping; Group B learned 30 academic words a week. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Average reading test results",
          head: ["Measure", "Group", "Start", "6 months", "1 year"],
          rows: [
            ["Correct answers (out of 40)", "A", "24", "29", "33"],
            ["Correct answers (out of 40)", "B", "24", "27", "28"],
            ["Time taken (minutes)", "A", "60", "57", "54"],
            ["Time taken (minutes)", "B", "60", "60", "60"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; both groups scored higher, A more and faster; B's time unchanged", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "Correct answers", develop: ["same start: 24 of 40", "A 29 then 33; B 27 then 28"] },
          { role: "Body 2", idea: "Time taken", develop: ["A 60 → 57 → 54", "B 60 throughout"] },
        ],
        model:
          "The table compares the average performance of two groups of learners on reading tests taken at the beginning of a course, six months later and after a year. Group A was trained in sentence mapping, whereas Group B focused on learning academic vocabulary.\n\nOverall, both groups answered more questions correctly as the course progressed, but Group A improved considerably more. Group A also became faster, while the time taken by Group B did not change at all.\n\nAt the start, the two groups were evenly matched, with an average of 24 correct answers out of 40. Group A's score rose steadily to 29 after six months and 33 after a year, a gain of nine marks. Group B's progress was more modest: it reached 27 at the six-month point but only 28 by the end of the year.\n\nThe figures for time show a similar contrast. Both groups needed the full 60 minutes at the beginning. Group A's time then fell to 57 minutes after six months and to 54 minutes after a year, six minutes faster than at the start, whereas Group B continued to use the full 60 minutes throughout.",
      },
    ],
  },

  study: {
    grammar: [
      ["a long noun phrase as subject (nominalisation)", "The rapid expansion of private tutoring in urban areas has raised concerns about educational inequality", "one main verb; the information is packed into the noun phrases"],
      ["a reduced relative clause", "They also make far more backward movements, known as regressions, which slow them down considerably", "known as = which are known as"],
      ["a cleft sentence for emphasis", "What changed everything was the way I kept my notebook", "What … was puts the key idea at the end, where it is heard"],
      ["a concession with although and a precise position", "In my view, although these tools are genuinely useful, they cannot replace an understanding of how the language works", "concede, then state the position in the main clause"],
    ],
    vocab: [
      ["assumption", "something believed without proof"],
      ["comprehension", "understanding of a text"],
      ["misjudge", "understand wrongly"],
      ["nominalisation", "turning a verb or adjective into a noun"],
      ["unpack", "separate an idea into its parts"],
      ["retrieval", "bringing information back from memory"],
      ["misleading", "giving the wrong idea"],
      ["register", "level of formality"],
    ],
    phrases: [
      "lose the thread of the argument",
      "raise concerns about",
      "packed into noun phrases",
      "the company they keep",
      "a sound knowledge of grammar",
      "a final check rather than a substitute",
      "precise control of",
      "evenly matched",
    ],
    sentences: [
      "When that process breaks down, comprehension suffers even if every word is familiar.",
      "Grammar and vocabulary, in this view, are not separate subjects but two ways of looking at the same knowledge.",
      "Ironically, it is the learners who understand grammar best who are able to use these tools most effectively.",
    ],
  },

  review: STARTER_CHECK,
  vnTip: "Ở Band 7–8, điểm Grammar và Lexical Resource thường mất vì câu dài thiếu kiểm soát và collocation không tự nhiên, không phải vì thiếu từ hiếm. Mỗi tuần, đọc chương Grammar và Vocabulary được giao, chép vào sổ năm collocation kèm một câu của chính bạn, rồi dùng chúng trong bài Writing của tuần.",
};
