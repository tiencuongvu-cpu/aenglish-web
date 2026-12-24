/** C2 Unit 3, "Living language". Original material, written to the CEFR. All research, people and data are invented. */
import type { CourseUnit } from "../types";

export const C2_03: CourseUnit = {
  level: "C2",
  no: 3,
  code: "C2-03",
  title: "Living language",
  theme: "Language change",
  topic: "language",
  ielts: "C2 Proficiency Writing: essay and letter; C2 Proficiency Speaking: long turn and collaborative task",
  goals: [
    "read an essay on language change and follow the writer's views and figurative language",
    "understand and use idioms, metaphors and figurative verbs accurately and in the right register",
    "follow a radio discussion about online language and note precise details",
    "say idioms as single chunks, with linking, weak forms and the right stress",
    "discuss how language is changing with a partner, then speak for two minutes on a question card, using idiomatic English naturally (C2 Proficiency Speaking)",
    "write a C2 Proficiency essay that evaluates two texts on language change and a letter to a newspaper about English words in everyday speech",
  ],

  warmup: {
    intro: "Work in small groups. Think about the way you and your friends talk and write to each other.",
    questions: [
      "Which words or expressions do you use that your parents or grandparents don't understand?",
      "Which foreign words does almost everyone in your country use now?",
      "Is it a problem if a language changes quickly? Why or why not?",
    ],
  },

  reading: {
    title: "Nobody owns a language",
    lead: "Every generation believes its language is in decline. An essay on why that fear is as old as language itself, and what it misses.",
    paras: [
      "Every generation, it seems, is convinced that it is witnessing the decline of its language. Parents wince at their children's slang; teachers lament the vanishing apostrophe; letters to newspapers warn that standards are slipping through our fingers. Yet if we could listen in on the grandparents of those letter-writers, we would almost certainly hear the very same complaints, aimed at expressions their grandchildren now regard as perfectly respectable. The sense that a language is falling apart is one of the few things about it that never changes.",
      "The reason is simple, though it is easy to lose sight of: a living language is not a monument but a river. It is constantly fed by new streams and constantly wearing away its own banks. Words drift in meaning over the centuries, often in directions nobody could have predicted. 'Nice' once meant foolish; 'silly' once meant happy or fortunate; a 'girl', in medieval English, could be a young person of either sex. None of these changes was planned, and each was presumably resisted by someone at the time. What looks like decay from inside a single lifetime looks, from a distance, like ordinary growth.",
      "English offers vivid examples of how a language absorbs what it meets. Words such as 'café', 'garage' and 'ballet' arrived from French and settled in so comfortably that many speakers no longer hear them as foreign at all. More recently, Japanese has supplied a steady stream of borrowings, from 'karaoke' to 'emoji', some of which bend to English sound patterns while others keep their Japanese shape. Borrowing on this scale is sometimes described as a threat, yet languages have always grown fat on their neighbours' vocabulary. Languages also carve up the world differently: what one names with a single word, another describes with a phrase, and borrowing often fills exactly those gaps. English is, in large part, a patchwork of Norse, French and Latin stitched onto a Germanic frame.",
      "Linguists draw a useful distinction between two attitudes. A prescriptive approach lays down rules about how people ought to speak and write; a descriptive approach records how they actually do. The two are often caricatured as enemies, but they serve different purposes. A style guide for a newspaper or a university is right to insist on consistency, because readers need to know what to expect. Where prescription goes wrong is when it mistakes a convention for a law of nature, and treats every departure from it as a sign of ignorance or even of moral failure.",
      "Much of the anxiety about 'bad' language is, on closer inspection, anxiety about register. The same person might send a friend a message full of abbreviations and emojis in the morning and write a carefully argued report in the afternoon, switching between styles as easily as changing clothes. A three-year study of secondary-school writing in Brighton found little sign that the first habit damages the second; if anything, students who moved comfortably between registers had a sharper sense of what each one required. The real difficulty arises when someone has command of only one register and is suddenly called on to use another, as when a student who has only ever chatted online is asked to write a formal application.",
      "Figurative language is perhaps the clearest window onto how a language lives. Idioms begin as fresh, vivid images and gradually harden into fixed phrases whose original meaning has been forgotten. Few English speakers who 'let the cat out of the bag' are picturing an actual cat, and few who are 'on the same page' are thinking of a book. Over time, some idioms fade entirely, while others are reshaped by speakers who no longer understand them: a phrase that once made literal sense is bent into a new form that makes a different kind of sense. These 'mistakes', repeated often enough, simply become the language.",
      "Digital communication has undoubtedly sped up the process. A coinage that might once have taken decades to spread from one city to another can now travel round the world in a week, and fade almost as fast. Most of these new words are mayflies: they burst into life, enjoy a brief moment in the sun and vanish without trace. A handful survive, usually because they name something that genuinely needed a name. Predicting which will last is a mug's game; even dictionary editors, who watch these trends for a living, admit that they are regularly caught off guard.",
      "None of this is to say that nothing is ever lost. Around the world, smaller languages are disappearing as their speakers shift to larger ones, usually for understandable economic reasons, and with each one goes a unique way of carving up experience. This is a genuine loss, and it deserves to be taken seriously. But it is a very different matter from the changes that so trouble the letter-writers. A language that is changing is, by definition, a language that is still being used. It is the languages that stop changing that should concern us, because they are usually the ones that nobody speaks any more.",
      "If there is a lesson here for learners, it is a reassuring one. There is no single, frozen version of English, or of any other language, waiting to be mastered once and for all. There are many varieties, each appropriate to its own setting, and fluency consists largely in knowing which one the moment calls for. Nobody owns a language; everybody who speaks it is, in a small way, helping to write its next chapter.",
    ],
    words: 0,
    tasks: [
      {
        kind: "match",
        title: "C2 Proficiency Reading Part 7: Multiple matching",
        instruction: "For questions 1–9, choose from the paragraphs (A–I). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H", "Paragraph I"],
        items: [
          {
            q: "In which paragraph does the writer mention complaints that every generation makes about its language?",
            answer: 0,
          },
          {
            q: "compare a living language to a river?",
            answer: 1,
          },
          {
            q: "give examples of words borrowed from another language?",
            answer: 2,
          },
          {
            q: "contrast two attitudes to how people should use language?",
            answer: 3,
          },
          {
            q: "suggest that worries about language are often really about register?",
            answer: 4,
          },
          {
            q: "describe how vivid images become fixed phrases over time?",
            answer: 5,
          },
          {
            q: "say that new words now spread and disappear more quickly?",
            answer: 6,
          },
          {
            q: "acknowledge that some real losses do occur?",
            answer: 7,
          },
          {
            q: "offer reassurance to people learning a language?",
            answer: 8,
          },
        ],
      },
      {
        kind: "choice",
        title: "C2 Proficiency Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          {
            q: "In paragraph B, the writer compares a living language to a river in order to show that it",
            options: ["is impossible to control or study.", "is always gaining and losing elements.", "flows from older generations to younger ones.", "becomes clearer the longer it is used."],
            answer: 1,
          },
          {
            q: "According to paragraph D, prescription goes wrong when it",
            options: ["treats a convention as if it were a law of nature.", "insists on consistency in newspapers.", "records how people actually speak.", "is taught to children too early."],
            answer: 0,
          },
          {
            q: "What does the writer mean by calling most new words 'mayflies' in paragraph G?",
            options: ["They are created mainly by young people.", "They spread fastest in spring and summer.", "They are popular for only a short time.", "They are borrowed from other languages."],
            answer: 2,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary of paragraphs F, G and I. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Idioms start life as fresh, vivid [[images]].",
          "Over time, they harden into [[fixed phrases]] whose original meaning is forgotten.",
          "Online, a new coinage can travel round the world in [[a week|one week]].",
          "Fluency consists largely in knowing which variety the [[moment]] calls for.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["wince", "verb", "make a small face that shows pain or embarrassment", "She winced when she heard her own voice on the recording."],
      ["lament", "verb", "express sadness or disappointment about something", "Older fans often lament the way the sport has changed."],
      ["slang", "noun (uncountable)", "very informal words used by a particular group", "Students' slang changes so fast that teachers can rarely keep up."],
      ["lose sight of", "phrase", "forget something important because you are concentrating on other things", "In the rush to finish, the team lost sight of what the client actually wanted."],
      ["drift", "verb", "change slowly, without a clear plan or direction", "Over the years, the meaning of the term has drifted."],
      ["borrowing", "noun", "a word taken from another language", "'Karaoke' is a borrowing from Japanese."],
      ["patchwork", "noun", "something made of many different parts", "The city's old quarter is a patchwork of Tudor and Georgian styles."],
      ["prescriptive", "adj", "saying how something should be done, rather than describing how it is done", "Older grammar books were often highly prescriptive."],
      ["caricature", "verb", "describe someone in an exaggerated, unfair way", "Scientists are often caricatured as cold and humourless."],
      ["register", "noun", "the level and style of language used in a particular situation", "A job interview calls for a more formal register than a chat with friends."],
      ["coinage", "noun", "a newly invented word or phrase", "The word started as a journalist's coinage and is now in every dictionary."],
      ["mug's game", "idiom (informal)", "an activity that is foolish because it is unlikely to succeed", "Trying to guess the exam questions is a mug's game; just revise everything."],
      ["be caught off guard", "idiom", "be surprised because you were not prepared", "The speaker was caught off guard by a very simple question."],
      ["carve up", "phrasal verb", "divide something into parts", "Different languages carve up the colour spectrum in different ways."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "'Selfie' began as an informal [[coinage]] and is now used all over the world.",
          "My grandmother always [[laments|lamented]] that nobody writes letters any more.",
          "A thank-you note to your teacher needs a more polite [[register]] than a message to your sister.",
          "English has many [[borrowings]] from French, such as 'café'.",
          "The interviewer's last question [[caught]] her off guard.",
          "Don't [[lose sight of]] the main question when you plan your essay.",
        ],
      },
    ],
  },

  grammar: {
    title: "Idiomatic and figurative language",
    notice:
      "Find these expressions in the text. Which are fixed idioms, which are metaphors the writer has created, and which are ordinary words used figuratively? slipping through our fingers / not a monument but a river / grown fat on their neighbours' vocabulary / let the cat out of the bag / mayflies / a mug's game",
    rules: [
      ["Fixed idioms: the words cannot change", "Few English speakers who 'let the cat out of the bag' are picturing an actual cat", "Use the idiom exactly as it is: not let a cat out of the bag. Many idioms also sound odd in the passive."],
      ["Metaphor: X is not A but B", "a living language is not a monument but a river", "A fresh comparison that carries an argument. Choose an image that fits the point you are making."],
      ["Extended metaphor", "It is constantly fed by new streams and constantly wearing away its own banks.", "Keep the same image across two or three sentences (river → streams → banks). Never mix it with an unrelated image."],
      ["Figurative verbs", "languages have always grown fat on their neighbours' vocabulary", "Everyday verbs used non-literally (harden, drift, fade, stitch) make formal writing vivid without making it informal."],
      ["Register of idioms", "Predicting which will last is a mug's game", "Many idioms are informal. In essays, use them rarely and for effect. In speaking, one or two natural idioms help; forced or misquoted ones hurt."],
    ],
    trap: [
      {
        wrong: "We need to nip this problem in the root.",
        right: "We need to nip this problem in the bud.",
        why: "Idioms are fixed. Translating a Vietnamese image (\"diệt tận gốc\") into an English idiom produces a mixture that is neither.",
      },
      {
        wrong: "The cat was let out of the bag by my brother.",
        right: "My brother let the cat out of the bag.",
        why: "Most idioms are used in the active only. The passive breaks the fixed phrase and sounds like a joke.",
      },
      {
        wrong: "It's raining cats and dogs, so I'm under the weather but over the moon to stay home.",
        right: "It's pouring today, and I'm feeling a bit under the weather, so I'm staying in.",
        why: "Piling up idioms sounds memorised, not fluent. At C2 level, an idiom appears only when it is the most natural way to say something.",
      },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. The exact form",
        instruction: "Choose the correct form of the idiom.",
        items: [
          { q: "My sister ___ about the surprise party, so it wasn't a surprise any more.", options: ["let the cat out of the bag", "let the cat out of a bag", "let a cat out from the bag"], answer: 0 },
          { q: "The irregular verbs were hard at first, but now they're ___.", options: ["a piece of the cake", "a piece of cake", "piece of a cake"], answer: 1 },
          { q: "Before we write the report, let's make sure we're ___.", options: ["in the same page", "at the same paper", "on the same page"], answer: 2 },
          { q: "Guessing which slang words will last is ___.", options: ["a mug's game", "a mugs' game", "the mug game"], answer: 0 },
          { q: "I've got exams next week, so I really need to ___.", options: ["beat the books", "hit the books", "hit the book"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the idiom",
        instruction: "Write ONE word to complete each idiom.",
        items: [
          "Many people feel that standards are slipping through their [[fingers]].",
          "Most new words enjoy a brief moment in the [[sun]] and then vanish.",
          "I'm feeling a bit under the [[weather]], so I'll stay at home tonight.",
          "The lecture was so technical that I was completely out of my [[depth]].",
          "After years abroad, she had to brush [[up]] on her Spanish grammar.",
        ],
      },
      {
        kind: "open",
        title: "C. Make it natural",
        instruction: "Each sentence misuses figurative language: a wrong word, a passive idiom, a mixed metaphor or too many idioms. Rewrite it.",
        items: [
          { q: "We need to nip this problem in the root.", answer: "We need to nip this problem in the bud." },
          { q: "The beans were spilled by my cousin before the party.", answer: "My cousin spilled the beans before the party." },
          { q: "This new law is a river that will build a bridge to the future.", answer: "This new law will build a bridge to the future. (Keep one image: a bridge, not a river.)" },
          { q: "My hometown is the apple of my eye and the icing on the cake, and I'm over the moon living there.", answer: "I'm really fond of my hometown, and I love living there." },
        ],
      },
    ],
  },

  listening: {
    title: "Word of Mouth: is texting ruining language?",
    context:
      "You will hear a radio discussion. The host talks to Dr Lucy Bramwell, a linguist, and Harry Taylor, who edits a Spanish-English dictionary, about online language and idioms.",
    speakers: {
      Host: "female, British, radio host, lively",
      "Dr Bramwell": "female, British, linguist, relaxed and witty",
      "Mr Taylor": "male, dictionary editor and former teacher, thoughtful",
    },
    script: [
      ["Host", "Hello and welcome to Word of Mouth, the programme about the languages we speak. Today we're asking whether the way we write online is changing language for better or worse. With me are Dr Lucy Bramwell, a linguist, and Harry Taylor, who edits a Spanish-English dictionary. Lucy, let's start with the big question: is texting ruining English?"],
      ["Dr Bramwell", "In a word, no. I know that's not a very exciting answer, but people have been predicting the death of English for at least three hundred years, and it's still going strong. What texting has done is create a new register, a kind of written conversation, and that's actually quite a remarkable thing. For most of history, writing was slow and formal. Now we've got something in between."],
      ["Host", "Harry, do you agree?"],
      ["Mr Taylor", "Up to a point. I don't think texting is ruining anything, but I'd take issue with the idea that nothing has changed. In my work I see new words arriving faster than ever. Ten years ago, we'd add perhaps a few hundred new entries in an edition. In the last edition it was well over a thousand, and a good number of those started life online."],
      ["Dr Bramwell", "But that's a sign of health, surely. A language that's taking in new words is a language that's being used."],
      ["Mr Taylor", "Oh, absolutely, I'm not wringing my hands about it. My concern is more practical. A lot of these words come and go in the blink of an eye. If we put them in the dictionary too early, we end up with entries nobody understands five years later. So we've had to become much more patient. Our rule of thumb now is that a word has to be in steady use for at least three years before it goes in."],
      ["Host", "What about students? Teachers often tell me that informal habits creep into exam essays."],
      ["Dr Bramwell", "They do, sometimes, and I wouldn't want to sweep that under the carpet. But the problem isn't that students know informal English. It's that nobody has taught them explicitly when to switch it off. Switching registers is a skill, and like any skill it has to be practised. I'd much rather teachers spent time on that than on banning abbreviations."],
      ["Mr Taylor", "I'd go along with that. When I taught in a secondary school, I used to give students the same message in three versions: a text to a friend, an email to a teacher and a formal letter. They found it great fun, and the penny dropped very quickly. They could see that each version was right for its own reader."],
      ["Host", "Let's talk about idioms. Learners of English are often told that idioms will boost their scores. Is that good advice?"],
      ["Dr Bramwell", "It's a double-edged sword. Idioms used naturally make you sound fluent, there's no doubt about that. But idioms used to show off make you sound like a textbook from the nineteen-fifties. Nobody under eighty says it's raining cats and dogs. My advice would be: learn idioms from real conversations, not from lists, and use one only when it's genuinely the best way to say something."],
      ["Mr Taylor", "And get the words exactly right. Idioms are fixed. If you say 'it's a piece of the cake', the listener knows immediately that you've learned it rather than lived it."],
      ["Host", "Learned it rather than lived it. That's a nice way of putting it. Final thoughts?"],
      ["Mr Taylor", "Just that change isn't the enemy. Carelessness is."],
      ["Dr Bramwell", "I'll second that."],
      ["Host", "Lucy Bramwell and Harry Taylor, thank you both."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          {
            q: "What is Dr Bramwell's view of texting?",
            options: ["It has created a new register between speech and formal writing.", "It is slowly damaging formal English.", "It has made writing more formal than before.", "It is used mainly by people who write badly."],
            answer: 0,
          },
          {
            q: "Why has Mr Taylor's dictionary become 'much more patient'?",
            options: ["Editors have less time to research each word.", "Many new words disappear quickly.", "Readers complained about informal entries.", "The dictionary is now published only online."],
            answer: 1,
          },
          {
            q: "According to Dr Bramwell, the real problem with informal language in exam essays is that",
            options: ["students use too many abbreviations.", "teachers ban informal English completely.", "students have not been taught when to switch registers.", "examiners disagree about what is informal."],
            answer: 2,
          },
          {
            q: "What do both speakers say about idioms?",
            options: ["Learners should avoid them entirely.", "They should be used naturally and accurately.", "They are the fastest way to a higher score.", "They are too difficult for most learners."],
            answer: 1,
          },
        ],
      },
      {
        kind: "gaps",
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "People have predicted the death of English for at least [[three hundred years|300 years]].",
          "The last edition of the dictionary had well over a [[thousand|1,000|1000]] new entries.",
          "As a rule of thumb, a word must be in steady use for at least [[three years|3 years]].",
          "In Harry's classroom task, students write the same message in [[three versions|3 versions]].",
          "Dr Bramwell describes idioms as a [[double-edged sword]].",
          "A misquoted idiom shows that you have learned English rather than [[lived]] it.",
        ],
      },
    ],
  },

  pron: {
    title: "Idioms in connected speech",
    explain: [
      "An idiom works like one long word: say it as a single chunk, with no pause inside it.",
      "The main stress usually falls on the last content word: let the cat out of the BAG, under the WEATHER, a rule of THUMB.",
      "Small words inside an idiom are weak and linked to their neighbours: a piece of cake /əpiːsəˈkeɪk/, out of my depth /aʊtəvmaɪˈdepθ/, in the blink of an eye /ɪnðəblɪŋkəvənˈaɪ/.",
    ],
    drill: [
      "Honestly, it was a piece of CAKE.",
      "I felt completely out of my DEPTH.",
      "They come and go in the blink of an EYE.",
      "My sister let the cat out of the BAG.",
      "As a rule of THUMB, wait three YEARS.",
      "I wouldn't want to sweep it under the CARPET.",
      "I'm feeling a bit under the WEATHER.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Idioms in fluent speech",
        instruction: "Say each idiom aloud. Then choose the best answer.",
        items: [
          { q: "In fluent speech, of in 'a piece of cake' sounds like", options: ["/ɒv/", "/əv/ or /ə/", "/ɒf/"], answer: 1 },
          { q: "Where is the main stress in 'let the cat out of the bag'?", options: ["cat", "out", "bag"], answer: 2 },
          { q: "In 'out of my depth', which two words link with no gap (consonant to vowel)?", options: ["out + of", "my + depth", "of + my"], answer: 0 },
          { q: "In 'in the blink of an eye', the words 'of an eye' sound like", options: ["/ɒv æn aɪ/", "/əvənaɪ/", "/ɒf ən iː/"], answer: 1 },
          { q: "Where is the main stress in 'under the weather'?", options: ["under", "the", "weather"], answer: 2 },
          { q: "Should you pause inside an idiom such as 'rule of thumb'?", options: ["Yes, after rule.", "No, say it as one chunk.", "Yes, before thumb."], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C2 Proficiency",
    part1: [
      "Do you enjoy learning new words? Why or why not?",
      "How many languages can you speak, even a little?",
      "Do you talk differently to your friends and to your teachers?",
      "Is there an English expression you particularly like?",
    ],
    pictures: [
      "Three teenagers are laughing at messages on their phones, full of abbreviations and emojis.",
      "An elderly man is teaching his grandson a traditional folk song from a handwritten notebook.",
      "A newsreader is presenting the evening news in a television studio.",
      "A teacher is correcting an essay with a red pen, circling a phrase in the margin.",
      "Tourists are using a translation app to ask a street vendor for directions.",
    ],
    collab: {
      first: "What does each picture suggest about how language is passed on?",
      task: "Now look at all the pictures. Imagine that a radio station is planning a series of programmes called “The language we live in”, and these pictures show possible topics.",
      question: "Talk together about what each topic could reveal about the way language is changing.",
      decide: "decide which topic would make the most interesting first programme.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "Should we try to protect a language from change?",
      ideas: ["new technology", "words from other languages", "the language of young people"],
      partner: "Are there any changes in your own language that you dislike?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "On the face of it, protecting a language sounds like a perfectly reasonable aim, but I'd argue that trying to stop it changing is rather like trying to stop the tide coming in. Languages have always shifted, and the versions we now regard as correct were once considered sloppy innovations themselves.\n\nNew technology is a good example. Every generation of technology brings a wave of new vocabulary, and people complain about it, but most of those words either become completely ordinary or quietly disappear. Nobody today thinks twice about words like “email”, even though they once sounded jarring.\n\nWords borrowed from other languages are a slightly different matter. Borrowing is entirely natural, and English, like most languages, is a patchwork of words from many sources. Where I think concern is justified is when a borrowed term pushes out a perfectly good local word simply because the foreign one sounds more fashionable. That's not so much change as a kind of quiet loss.\n\nAs for the language of young people, I think it gets a lot of unfair criticism. Teenagers have always had their own slang, partly to mark themselves off from adults, and most of them are perfectly capable of switching to a more formal register when they need to. The real issue isn't whether they use slang, but whether schools give them enough practice in the formal language they'll need later.\n\nSo, to my mind, the answer isn't to protect a language from change, but to make sure people command its full range, from the playful to the precise.",
    },
    part4: [
      "Why do languages change over time?",
      "Is it important to protect a language from foreign words, or is borrowing natural?",
      "Do young people and older people in your country speak differently? Is that a problem?",
    ],
    phrases: [
      "On the face of it, …",
      "rather like trying to stop the tide coming in",
      "Nobody today thinks twice about …",
      "… is a slightly different matter.",
      "That's not so much … as …",
      "a patchwork of words from many sources",
      "I'm with you up to a point, but …",
      "Doesn't that depend on …?",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C2 Proficiency Part 1 (essay)",
        task: 2,
        prompt: "Read the two texts below on language change.",
        texts: [
          {
            title: "A language in decline?",
            text: "Anyone who reads what young people write online will notice that punctuation has become optional, spelling a matter of taste and vocabulary strikingly narrow. Habits formed on a phone do not stay there; teachers report that they increasingly appear in exam essays. A language is a shared resource, and like any shared resource it can be degraded through neglect. Schools have a responsibility to insist on correct usage, not out of snobbery but because clear, accurate writing remains essential for anyone who wants to be taken seriously.",
          },
          {
            title: "Nothing new under the sun",
            text: "Complaints that young people are ruining the language are as old as writing itself. What looks like decline is usually change, and change is how languages stay alive. Online writing is not failed formal writing; it is a different register with its own conventions, much as conversation differs from a legal document. Research suggests that most young people move between registers with considerable skill. The task for schools is not to stamp out informal language but to make students aware of when each style is appropriate.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "Same evidence, different interpretation", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["online habits spreading to exams; language as a shared resource", "a real concern, but anecdotal"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["old complaint; register, not error; teach awareness", "better supported, maybe too relaxed"] },
          { role: "Own view", idea: "Both; teach range", develop: ["explicit teaching of formal writing"] },
        ],
        model:
          "The two texts interpret the same phenomenon, the informal language young people use online, in strikingly different ways: as evidence of decline, or as a natural stage in the life of a language.\n\nThe first writer is clearly alarmed. Drawing on teachers' observations, the text claims that careless habits developed on phones are now spilling over into formal writing, and likens language to a common resource that can deteriorate if neglected. It concludes that schools must enforce correct usage, since accuracy in writing remains a prerequisite for being taken seriously. The concern is legitimate, but the evidence offered is largely anecdotal, and the text does not distinguish between students who cannot write formally and those who simply choose not to online.\n\nThe second writer takes a far more relaxed view, pointing out that such complaints have accompanied every generation. Rather than seeing online writing as a failed attempt at standard English, it treats it as a separate register, and cites research suggesting that young people switch between styles skilfully. Its recommendation is that schools should teach awareness of register rather than suppress informality. This argument is more persuasive and better supported, though it risks underestimating the students who genuinely struggle.\n\nIn my opinion, the truth lies somewhere between the two. Informal language is not a threat in itself, but the ability to write formally does not develop by accident; it requires explicit teaching and sustained practice. If schools provide that, students can enjoy the creativity of online language without being limited by it.",
        trap: "Evaluate as you summarise: words like \"likens\", \"claims\", \"cites\" and \"risks underestimating\" show your view of each argument without saying \"I think\" every time.",
      },
      {
        label: "Writing 2 · C2 Proficiency Part 2 (letter)",
        task: 2,
        prompt:
          "A national newspaper recently published an article claiming that the growing use of foreign words in everyday conversation is damaging your country's language. You disagree with some of the points made but agree with others. Write a letter to the editor, responding to the article and giving your own views on how the national language can best be looked after.\n\nWrite your letter.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Opening", idea: "Dear Editor; refer to the article", develop: [] },
          { role: "Agree", idea: "Where the writer is right", develop: ["American words replacing good British ones in advertising"] },
          { role: "Disagree", idea: "Where the writer goes too far", develop: ["borrowing is ancient; English absorbed French and Latin"] },
          { role: "Own proposal", idea: "Positive steps", develop: ["reading, media, reference resources"] },
          { role: "Close", idea: "Yours faithfully", develop: [] },
        ],
        model:
          "Dear Editor,\n\nI read with interest last Saturday's article, “Speaking American in Britain”, which argued that the increasing use of American words in everyday conversation is damaging our language. While I share some of the writer's concerns, I believe the article overstated the danger and overlooked what can actually be done.\n\nThe writer is right to point out that some of these borrowings are unnecessary. When advertisements describe a café as having “a chill vibe” or a shop as launching its “fall collection”, the American words are not filling a gap; they are displacing perfectly good British expressions simply because they sound more fashionable. If this continues unchecked, younger speakers may come to feel that their own way of speaking is somehow less modern, which would be a genuine loss.\n\nHowever, the article went too far in presenting borrowing itself as a threat. English has absorbed words from other languages for centuries. A large proportion of our vocabulary comes from French and Latin, and words such as “bungalow” and “shampoo” were adopted from Indian languages without anyone today regarding them as foreign. Far from weakening the language, this capacity to absorb and adapt has been one of its great strengths.\n\nRather than criticising young people for the words they use, I would suggest that we concentrate on making our own varieties of English attractive and rich. Schools could do more to encourage wide reading, including contemporary writers whose language is inventive and current. Television and online media, which have enormous influence, could make a point of celebrating regional words and expressions rather than smoothing them away. And a well-designed, freely available online dictionary of new words would help both journalists and the public find natural alternatives to imported terms.\n\nA language is not protected by building walls around it, but by giving its speakers reasons to be proud of using it.\n\nYours faithfully,\nCarl Smith",
      },
    ],
  },

  study: {
    grammar: [
      ["metaphor: X is not A but B", "a living language is not a monument but a river", "a fresh image that carries the argument"],
      ["extended metaphor", "It is constantly fed by new streams and constantly wearing away its own banks", "keep developing the same image"],
      ["figurative verb", "languages have always grown fat on their neighbours' vocabulary", "vivid but still formal"],
      ["informal idiom used for effect", "Predicting which will last is a mug's game", "one well-chosen idiom, not a list of them"],
    ],
    vocab: [
      ["lament", "express sadness about something"],
      ["drift", "change slowly without a plan"],
      ["coinage", "a newly invented word"],
      ["patchwork", "something made of many different parts"],
      ["register", "the level and style of language for a situation"],
      ["caricature", "describe in an exaggerated, unfair way"],
    ],
    phrases: [
      "slip through our fingers",
      "lose sight of",
      "on closer inspection",
      "a window onto",
      "a brief moment in the sun",
      "vanish without trace",
      "a skill in its own right",
      "once and for all",
    ],
    idioms: [
      ["let the cat out of the bag", "reveal a secret by accident"],
      ["in the blink of an eye", "extremely quickly"],
      ["a rule of thumb", "a practical, rough guide rather than an exact rule"],
      ["sweep something under the carpet", "hide a problem instead of dealing with it"],
      ["the penny dropped", "someone finally understood"],
      ["a double-edged sword", "something with both good and bad effects"],
    ],
    sentences: [
      "The sense that a language is falling apart is one of the few things about it that never changes.",
      "What looks like decay from inside a single lifetime looks, from a distance, like ordinary growth.",
      "Nobody owns a language; everybody who speaks it is, in a small way, helping to write its next chapter.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use ONE word in each gap.",
      items: [
        "My brother let the cat out of the [[bag]] about my birthday present.",
        "New words can spread round the world in the blink of an [[eye]].",
        "Every generation [[laments]] the way young people speak.",
        "Choosing the right [[register]] matters as much as choosing the right word.",
        "As a rule of [[thumb]], use formal language when you write to someone you don't know.",
        "Over the centuries, the meaning of many words has [[drifted|changed|shifted]].",
      ],
    },
  ],

  vnTip:
    "Đừng học thành ngữ theo danh sách rồi cố đưa vào bài nói: giám khảo nhận ra ngay. Hãy học thành ngữ qua ngữ cảnh thật (phim, podcast), chép lại nguyên câu và giữ đúng từng từ: \"a piece of cake\", không phải \"a piece of the cake\". Một hai thành ngữ dùng tự nhiên tốt hơn mười thành ngữ gượng ép, và đừng dịch thành ngữ tiếng Việt sang tiếng Anh từng chữ.",
};
