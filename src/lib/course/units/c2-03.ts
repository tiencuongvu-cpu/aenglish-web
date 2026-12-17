/** C2 Unit 3, "Living language". Original material, written to the CEFR. All research, people and data are invented. */
import type { CourseUnit } from "../types";

export const C2_03: CourseUnit = {
  level: "C2",
  no: 3,
  code: "C2-03",
  title: "Living language",
  theme: "Language change",
  topic: "language",
  ielts: "Speaking at Band 8–9: using idiomatic language naturally and accurately",
  goals: [
    "read an essay on language change and follow the writer's views and figurative language",
    "understand and use idioms, metaphors and figurative verbs accurately and in the right register",
    "follow a radio discussion about online language and note precise details",
    "say idioms as single chunks, with linking, weak forms and the right stress",
    "talk for two minutes about an interesting word in your own language, using idiomatic English naturally",
    "write a Band 9 Task 1 report on dictionary data and a Task 2 essay that discusses both views on language change",
  ],

  warmup: {
    intro: "Work in small groups. Think about the way you and your friends talk and write to each other.",
    questions: [
      "Which words or expressions do you use that your parents or grandparents don't understand?",
      "Which English words does almost everyone in Vietnam use now?",
      "Is it a problem if a language changes quickly? Why or why not?",
    ],
  },

  reading: {
    title: "Nobody owns a language",
    lead: "Every generation believes its language is in decline. An essay on why that fear is as old as language itself, and what it misses.",
    paras: [
      "Every generation, it seems, is convinced that it is witnessing the decline of its language. Parents wince at their children's slang; teachers lament the vanishing apostrophe; letters to newspapers warn that standards are slipping through our fingers. Yet if we could listen in on the grandparents of those letter-writers, we would almost certainly hear the very same complaints, aimed at expressions their grandchildren now regard as perfectly respectable. The sense that a language is falling apart is one of the few things about it that never changes.",
      "The reason is simple, though it is easy to lose sight of: a living language is not a monument but a river. It is constantly fed by new streams and constantly wearing away its own banks. Words drift in meaning over the centuries, often in directions nobody could have predicted. 'Nice' once meant foolish; 'silly' once meant happy or fortunate; a 'girl', in medieval English, could be a young person of either sex. None of these changes was planned, and each was presumably resisted by someone at the time. What looks like decay from inside a single lifetime looks, from a distance, like ordinary growth.",
      "Vietnamese offers vivid examples of how a language absorbs what it meets. Words such as 'cà phê', 'ga' for a railway station and 'xà phòng' for soap arrived from French and settled in so comfortably that many speakers no longer hear them as foreign at all. More recently, English has supplied a steady stream of borrowings, from 'email' to 'livestream', some of which bend to Vietnamese sound patterns while others keep their English shape. Borrowing on this scale is sometimes described as a threat, yet languages have always grown fat on their neighbours' vocabulary. English itself is, in large part, a patchwork of Norse, French and Latin stitched onto a Germanic frame.",
      "Linguists draw a useful distinction between two attitudes. A prescriptive approach lays down rules about how people ought to speak and write; a descriptive approach records how they actually do. The two are often caricatured as enemies, but they serve different purposes. A style guide for a newspaper or a university is right to insist on consistency, because readers need to know what to expect. Where prescription goes wrong is when it mistakes a convention for a law of nature, and treats every departure from it as a sign of ignorance or even of moral failure.",
      "Much of the anxiety about 'bad' language is, on closer inspection, anxiety about register. The same person might send a friend a message full of abbreviations and emojis in the morning and write a carefully argued report in the afternoon, switching between styles as easily as changing clothes. A three-year study of secondary-school writing in Đà Nẵng found little sign that the first habit damages the second; if anything, students who moved comfortably between registers had a sharper sense of what each one required. The real difficulty arises when someone has command of only one register and is suddenly called on to use another, as when a student who has only ever chatted online is asked to write a formal application.",
      "Figurative language is perhaps the clearest window onto how a language lives. Idioms begin as fresh, vivid images and gradually harden into fixed phrases whose original meaning has been forgotten. Few English speakers who 'let the cat out of the bag' are picturing an actual cat, and few who are 'on the same page' are thinking of a book. Over time, some idioms fade entirely, while others are reshaped by speakers who no longer understand them: a phrase that once made literal sense is bent into a new form that makes a different kind of sense. These 'mistakes', repeated often enough, simply become the language.",
      "Digital communication has undoubtedly sped up the process. A coinage that might once have taken decades to spread from one city to another can now travel round the world in a week, and fade almost as fast. Most of these new words are mayflies: they burst into life, enjoy a brief moment in the sun and vanish without trace. A handful survive, usually because they name something that genuinely needed a name. Predicting which will last is a mug's game; even dictionary editors, who watch these trends for a living, admit that they are regularly caught off guard.",
      "None of this is to say that nothing is ever lost. Around the world, smaller languages are disappearing as their speakers shift to larger ones, usually for understandable economic reasons, and with each one goes a unique way of carving up experience. This is a genuine loss, and it deserves to be taken seriously. But it is a very different matter from the changes that so trouble the letter-writers. A language that is changing is, by definition, a language that is still being used. It is the languages that stop changing that should concern us, because they are usually the ones that nobody speaks any more.",
      "If there is a lesson here for learners, it is a reassuring one. There is no single, frozen version of English, or of Vietnamese, waiting to be mastered once and for all. There are many varieties, each appropriate to its own setting, and fluency consists largely in knowing which one the moment calls for. Nobody owns a language; everybody who speaks it is, in a small way, helping to write its next chapter.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "Complaints about the decline of a language are a fairly recent phenomenon.", answer: "NO" },
          { q: "Vietnamese speakers should replace French loanwords with native Vietnamese words.", answer: "NOT GIVEN" },
          { q: "Style guides are justified in requiring consistency.", answer: "YES" },
          { q: "Writing informal messages online damages people's ability to write formally.", answer: "NO" },
          { q: "The disappearance of smaller languages is a real loss.", answer: "YES" },
          { q: "Most new words that appear online are created by teenagers.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct answer.",
        items: [
          {
            q: "In paragraph B, the writer compares a living language to a river in order to show that it",
            options: ["is impossible to control or study.", "is always gaining and losing elements.", "flows from older generations to younger ones."],
            answer: 1,
          },
          {
            q: "According to paragraph D, prescription goes wrong when it",
            options: ["treats a convention as if it were a law of nature.", "insists on consistency in newspapers.", "records how people actually speak."],
            answer: 0,
          },
          {
            q: "What does the writer mean by calling most new words 'mayflies' in paragraph G?",
            options: ["They are created mainly by young people.", "They spread fastest in spring and summer.", "They are popular for only a short time."],
            answer: 2,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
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
      ["patchwork", "noun", "something made of many different parts", "The city's old quarter is a patchwork of French and Vietnamese styles."],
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
          "Vietnamese has many [[borrowings]] from French, such as 'cà phê'.",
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
        why: "Piling up idioms sounds memorised, not fluent. At Band 9, an idiom appears only when it is the most natural way to say something.",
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
          "After years abroad, she had to brush [[up]] on her Vietnamese grammar.",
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
      "You will hear a radio discussion. The host talks to Dr Lucy Bramwell, a linguist, and Trần Quang Huy, who edits a Vietnamese-English dictionary, about online language and idioms.",
    speakers: {
      Host: "female, British, radio host, lively",
      "Dr Bramwell": "female, British, linguist, relaxed and witty",
      "Mr Huy": "male, Vietnamese accent, dictionary editor and former teacher, thoughtful",
    },
    script: [
      ["Host", "Hello and welcome to Word of Mouth, the programme about the languages we speak. Today we're asking whether the way we write online is changing language for better or worse. With me are Dr Lucy Bramwell, a linguist, and Trần Quang Huy, who edits a Vietnamese-English dictionary. Lucy, let's start with the big question: is texting ruining English?"],
      ["Dr Bramwell", "In a word, no. I know that's not a very exciting answer, but people have been predicting the death of English for at least three hundred years, and it's still going strong. What texting has done is create a new register, a kind of written conversation, and that's actually quite a remarkable thing. For most of history, writing was slow and formal. Now we've got something in between."],
      ["Host", "Huy, do you agree?"],
      ["Mr Huy", "Up to a point. I don't think texting is ruining anything, but I'd take issue with the idea that nothing has changed. In my work I see new words arriving faster than ever. Ten years ago, we'd add perhaps a few hundred new entries in an edition. In the last edition it was well over a thousand, and a good number of those started life online."],
      ["Dr Bramwell", "But that's a sign of health, surely. A language that's taking in new words is a language that's being used."],
      ["Mr Huy", "Oh, absolutely, I'm not wringing my hands about it. My concern is more practical. A lot of these words come and go in the blink of an eye. If we put them in the dictionary too early, we end up with entries nobody understands five years later. So we've had to become much more patient. Our rule of thumb now is that a word has to be in steady use for at least three years before it goes in."],
      ["Host", "What about students? Teachers often tell me that informal habits creep into exam essays."],
      ["Dr Bramwell", "They do, sometimes, and I wouldn't want to sweep that under the carpet. But the problem isn't that students know informal English. It's that nobody has taught them explicitly when to switch it off. Switching registers is a skill, and like any skill it has to be practised. I'd much rather teachers spent time on that than on banning abbreviations."],
      ["Mr Huy", "I'd go along with that. When I taught in a secondary school, I used to give students the same message in three versions: a text to a friend, an email to a teacher and a formal letter. They found it great fun, and the penny dropped very quickly. They could see that each version was right for its own reader."],
      ["Host", "Let's talk about idioms. Learners of English are often told that idioms will boost their scores. Is that good advice?"],
      ["Dr Bramwell", "It's a double-edged sword. Idioms used naturally make you sound fluent, there's no doubt about that. But idioms used to show off make you sound like a textbook from the nineteen-fifties. Nobody under eighty says it's raining cats and dogs. My advice would be: learn idioms from real conversations, not from lists, and use one only when it's genuinely the best way to say something."],
      ["Mr Huy", "And get the words exactly right. Idioms are fixed. If you say 'it's a piece of the cake', the listener knows immediately that you've learned it rather than lived it."],
      ["Host", "Learned it rather than lived it. That's a nice way of putting it. Final thoughts?"],
      ["Mr Huy", "Just that change isn't the enemy. Carelessness is."],
      ["Dr Bramwell", "I'll second that."],
      ["Host", "Lucy Bramwell and Trần Quang Huy, thank you both."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct answer.",
        items: [
          {
            q: "What is Dr Bramwell's view of texting?",
            options: ["It has created a new register between speech and formal writing.", "It is slowly damaging formal English.", "It has made writing more formal than before."],
            answer: 0,
          },
          {
            q: "Why has Mr Huy's dictionary become 'much more patient'?",
            options: ["Editors have less time to research each word.", "Many new words disappear quickly.", "Readers complained about informal entries."],
            answer: 1,
          },
          {
            q: "According to Dr Bramwell, the real problem with informal language in exam essays is that",
            options: ["students use too many abbreviations.", "teachers ban informal English completely.", "students have not been taught when to switch registers."],
            answer: 2,
          },
          {
            q: "What do both speakers say about idioms?",
            options: ["Learners should avoid them entirely.", "They should be used naturally and accurately.", "They are the fastest way to a higher score."],
            answer: 1,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        items: [
          "Predictions of the death of English: for at least [[three hundred years|300 years]]",
          "New entries in the last edition: well over a [[thousand|1,000|1000]]",
          "Rule of thumb: a word must be in steady use for at least [[three years|3 years]]",
          "Huy's classroom task: the same message in [[three versions|3 versions]]",
          "Bramwell: idioms are a [[double-edged sword]]",
          "A misquoted idiom shows you have learned English rather than [[lived]] it",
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
    part1: [
      "Do you enjoy learning new words? Why or why not?",
      "How many languages can you speak, even a little?",
      "Do you talk differently to your friends and to your teachers?",
      "Is there an English expression you particularly like?",
    ],
    card: {
      cue: "Describe a word or expression in your own language that you find interesting.",
      points: ["what it is and what it means", "when people use it", "how easy it is to translate into English"],
      explain: "and explain why you find it interesting.",
    },
    notes: [
      "'ăn' = to eat; turns up everywhere",
      "ăn Tết, ăn ảnh, ăn ý (group projects!)",
      "English equivalents: photogenic, on the same wavelength",
      "lost in translation: the shared root",
      "food central to the culture; English 'see' does the same",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to talk about the Vietnamese verb 'ăn', which literally means 'to eat'. On the face of it, there's nothing remarkable about it, but once you start paying attention, you realise it turns up in all sorts of places that have nothing to do with food.\n\nFor example, we say 'ăn Tết', literally 'eat Tết', which really means to celebrate the New Year holiday. If someone looks good in photos, we say they 'ăn ảnh', they 'eat the photo'. And if two people work together really smoothly, they're 'ăn ý', literally something like 'eating ideas', which means they understand each other without having to explain. My friends and I use that one all the time when we're doing group projects, usually when things are going well, and rather sarcastically when they aren't.\n\nAs for translating it, that's where things get tricky. Each expression has a perfectly good English equivalent, so 'ăn ảnh' is simply 'photogenic', and 'ăn ý' is something like 'being on the same wavelength'. But what gets lost is the thread that ties them all together. In English they're completely unrelated words, whereas in Vietnamese you can feel that they all grow from the same root.\n\nI suppose the reason I find it so interesting is that it says something about what matters in a culture. Food is so central to Vietnamese life that the verb for eating has quietly stretched to cover celebrating, looking good and getting along with people. It struck me, when I was studying English, that the language does something similar with 'see': you 'see' what someone means, or you 'see' a friend for coffee. So perhaps every language has a handful of these hard-working verbs. Once you notice them, you can't stop seeing them everywhere, which, I have to say, makes learning a language a lot more fun.",
    },
    part3: [
      "Why do languages change over time?",
      "Is it important to protect a language from foreign words, or is borrowing natural?",
      "Do young people and older people in your country speak differently? Is that a problem?",
    ],
    phrases: [
      "On the face of it, …",
      "… turns up in all sorts of places",
      "That's where things get tricky.",
      "What gets lost is …",
      "It struck me that …",
      "Once you notice …, you can't stop …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the number of new entries added to an online English dictionary in 2005, 2015 and 2025, by area of language (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "New entries added to an online English dictionary, by area of language",
          head: ["Area of language", "2005", "2015", "2025"],
          rows: [
            ["Technology and the internet", "120", "310", "520"],
            ["Slang and informal speech", "140", "260", "430"],
            ["Borrowed from other languages", "85", "110", "180"],
            ["Science and medicine", "95", "105", "150"],
            ["Business and finance", "60", "75", "55"],
            ["Other", "100", "140", "165"],
            ["Total", "600", "1,000", "1,500"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the table", develop: ["the number of new entries … categorised by …"] },
          { role: "Overview", idea: "Total growth; the two leading areas; the one exception", develop: ["600 → 1,500", "technology and informal speech drive the growth", "business: the only category to end lower"] },
          { role: "Body 1", idea: "The two biggest categories", develop: ["slang leads in 2005 (140 v 120)", "technology takes the lead: 310, then 520 (over a third)", "slang roughly triples to 430"] },
          { role: "Body 2", idea: "The smaller categories, grouped", develop: ["borrowings 85 → 180; science 95 → 150; other 100 → 165", "business 60 → 75 → 55"] },
        ],
        model:
          "The table shows the number of new entries added to an online English dictionary in 2005, 2015 and 2025, categorised by the area of language they came from.\n\nOverall, the number of new entries rose steeply, from 600 to 1,500, with words related to technology and informal speech accounting for most of the growth. Business and finance was the only category that ended the period lower than it began.\n\nIn 2005, slang and informal speech provided the largest group of new words (140), narrowly ahead of technology and the internet (120). By 2015, however, technology had taken the lead with 310 entries, and by 2025 it had reached 520, more than four times its original figure and over a third of all additions. Slang also grew strongly, roughly tripling from 140 to 430.\n\nThe remaining categories increased more modestly. Borrowings from other languages rose from 85 to 180, while science and medicine climbed from 95 to 150 and other entries from 100 to 165. Business and finance, by contrast, edged up from 60 to 75 before falling back to 55 in 2025.",
        trap: "Use \"the number of\" with countable entries and \"the proportion of\" with percentages. Here the table gives numbers, so do not write \"technology rose to 520%\".",
      },
      {
        label: "Writing 2 · IELTS Task 2 (discuss both views)",
        task: 2,
        prompt:
          "Some people believe that the informal language young people use online is lowering standards of written English, and that schools should correct it strictly. Others believe that it is simply a natural part of language change. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–330 words",
        plan: [
          { role: "Introduction", idea: "Present both views; signal a balanced position", develop: ["both partly right, but answering different questions"] },
          { role: "Body 1", idea: "The case for strict correction", develop: ["formal English as gatekeeper to universities and jobs", "teachers protecting opportunities, not being pedantic"] },
          { role: "Body 2", idea: "The case for natural change", develop: ["every generation accuses the next", "texting = a different register, a skill in its own right"] },
          { role: "Body 3 and conclusion", idea: "Own view: teach register explicitly", develop: ["recognise and switch styles deliberately", "not to freeze the language but to give learners control over it"] },
        ],
        model:
          "Few topics provoke stronger feelings among teachers and parents than the informal language young people use online. Some argue that abbreviations, slang and casual grammar are eroding standards of written English and must be corrected firmly at school. Others see these features as the latest chapter in the long story of language change. In my view, both sides are partly right, but they are often answering different questions.\n\nThose who favour strict correction have a point. Formal written English remains the gatekeeper to universities and many careers, and students who cannot produce it are at a real disadvantage. If informal habits slip into exam essays and job applications, the consequences are not merely stylistic. Teachers who insist on accuracy are therefore not being pedantic; they are protecting their students' opportunities.\n\nThose who defend online language, however, are right about the bigger picture. Languages have always changed, and every generation has accused the next of ruining them. The informal style of text messages is not a corrupted version of formal English but a different register, suited to fast, friendly exchanges, and using it well is a skill in its own right. Treating it as a mistake to be stamped out risks teaching students that their everyday language is worthless, which is neither accurate nor motivating.\n\nThe solution, I believe, lies in teaching register explicitly rather than policing it. Students should learn to recognise which style each situation calls for, and to switch between them deliberately. A student who can write a lively message to a friend and a precise, formal application on the same afternoon has a far richer command of English than one who knows only a single style.\n\nIn short, schools should correct informal language where it does not belong, but they should not treat it as the enemy. The goal is not to freeze the language but to give learners control over it.",
        trap: "Figurative language helps an essay (gatekeeper, stamped out, the latest chapter), but conversational idioms do not: avoid phrases like \"a piece of cake\" or \"over the moon\" in Task 2.",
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
