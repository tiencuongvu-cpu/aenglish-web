/** Grade 10 Entrance English: end-of-course test (Units 1–12), a full paper in the Hà Nội exam format. Original material. */
import type { CourseCheck } from "../types";

export const G9_TEST: CourseCheck = {
  level: "G9",
  kind: "test",
  code: "G9-T",
  title: "End-of-course test",
  covers: "Units 1–12",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. It checks the grammar, vocabulary and question types of Units 1–12, from local community and city life to Planet Earth, electronic devices and career choices: its texts are about English around the world, a community centre, family life then and now, a first snorkelling trip, a wetland nature reserve and a day shadowing a vet. Work on your own, keep to the time, and mark one answer (A, B, C or D) for every question.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "One Language, Many Voices",
        paras: [
          "English is spoken by about 1.5 billion people, but only around 380 million of them learnt it as their first language. The rest speak it as a second or foreign language, often alongside one or two others. In countries such as India, Nigeria and Singapore, English is an official language, which is used in schools, offices and courts, yet it sounds quite different in each place.",
          "These local forms of English are known as 'World Englishes'. Each one has developed its own accent, its own expressions and even some of its own grammar. A visitor to Sydney might be invited to a 'barbie', a barbecue, while in Singapore people often add 'lah' to the end of a sentence to sound friendly. Such differences are not mistakes. They grew naturally as English mixed with the languages that people already spoke.",
          "Along the way, English has also borrowed thousands of words from other languages. 'Shampoo' and 'bungalow' came from India, 'tsunami' and 'karaoke' were taken from Japanese, and 'chocolate' reached English through Spanish. Many speakers use these words every day without realising where they first came from.",
          "For learners, all this variety can feel confusing at first. Which English should they learn? Language experts say there is no single 'correct' version. What matters most is speaking clearly and being willing to listen carefully to people whose English is different from your own. As one teacher in Edinburgh puts it, \"Your accent is part of who you are. You don't need to lose it to be understood.\"",
        ],
      },
      items: [
        {
          q: "The word 'confusing' in paragraph 4 is OPPOSITE in meaning to ______.",
          options: ["easy to understand", "hard to follow", "exciting to learn", "boring to study"],
          answer: 0,
          why: "Something 'confusing' is hard to understand, so the opposite is 'easy to understand'. 'Hard to follow' has the same meaning.",
        },
        {
          q: "The word 'them' in paragraph 1 refers to ______.",
          options: [
            "the countries where English is official",
            "the people who speak English",
            "the languages people speak",
            "the schools and offices",
          ],
          answer: 1,
          why: "'English is spoken by about 1.5 billion people, but only around 380 million of them learnt it as their first language': 'them' means those English speakers.",
        },
        {
          q: "The word 'borrowed' in paragraph 3 is CLOSEST in meaning to ______.",
          options: ["lent", "lost", "translated", "taken and used"],
          answer: 3,
          why: "When a language 'borrows' a word, it takes the word from another language and uses it, like 'tsunami' from Japanese. 'Lent' is the opposite direction.",
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Most people who speak English learnt it as their first language.",
            "Adding 'lah' to a sentence is seen as a mistake in Singapore.",
            "The word 'tsunami' came into English from Japanese.",
            "Experts say that learners should copy one correct kind of English.",
          ],
          answer: 2,
          why: "Paragraph 3 says 'tsunami' and 'karaoke' were taken from Japanese. Only 380 million of 1.5 billion are first-language speakers, the differences are 'not mistakes', and experts say there is no single correct version.",
        },
        {
          q: "According to the passage, why do World Englishes sound different from one another?",
          options: [
            "Because English mixed with the languages that people already spoke",
            "Because speakers in those countries make many grammar mistakes",
            "Because schools in each country use different textbooks",
            "Because only first-language speakers use them",
          ],
          answer: 0,
          why: "Paragraph 2: the differences 'grew naturally as English mixed with the languages that people already spoke'. The passage says they are not mistakes.",
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "How learners can lose their accent",
            "The history of the Spanish language",
            "Why English is the hardest language to learn",
            "The many different forms of English around the world",
          ],
          answer: 3,
          why: "The text describes how English is spoken, changed and enriched in different countries, and what this means for learners.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "TOUR BOAT: \"Life jackets must be worn on the open deck at all times.\"",
          options: [
            "Life jackets are on sale on the open deck.",
            "You must wear a life jacket whenever you are on the open deck.",
            "You may take off your life jacket on the open deck.",
            "Only children need life jackets on this boat.",
          ],
          answer: 1,
          why: "'Must be worn … at all times' means it is a rule: everyone on the open deck wears a life jacket all the time.",
        },
        {
          q: "LIBRARY: \"Devices may be charged at the desks by the window only.\"",
          options: [
            "You can charge your phone or laptop only at the desks by the window.",
            "Phones and laptops are not allowed anywhere in the library.",
            "The library sells chargers at the desks by the window.",
            "You must sit by the window if you bring a device.",
          ],
          answer: 0,
          why: "'May be charged … only' means charging is allowed in one place and nowhere else. It does not ban devices or say where you must sit.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "\"Don't go too close to the edge of the waterfall,\" the guide told us.",
          options: [
            "The guide told us to not going too close to the edge of the waterfall.",
            "The guide asked us if we went too close to the edge of the waterfall.",
            "The guide told us not to go too close to the edge of the waterfall.",
            "The guide told us don't go too close to the edge of the waterfall.",
          ],
          answer: 2,
          why: "A negative command is reported with 'tell someone not to do something'. 'To not going' and 'told us don't go' are wrong forms, and 'asked us if' turns it into a question.",
        },
        {
          q: "No other city in the region is as liveable as Westbrook.",
          options: [
            "Westbrook is less liveable than other cities in the region.",
            "Westbrook is the most liveable city in the region.",
            "Other cities in the region are more liveable than Westbrook.",
            "Westbrook is as liveable as some other cities in the region.",
          ],
          answer: 1,
          why: "If no other city is as liveable as Westbrook, Westbrook is the most liveable: 'no other … as … as' becomes a superlative.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "MILLBROOK COMMUNITY CENTRE REOPENS!",
        paras: [
          "After six months of building work, Millbrook Community Centre will reopen (11) ______ Saturday 6 June. Everyone is invited to come and look (12) ______ our new rooms between 10 a.m. and 4 p.m.",
          "• Visit the new pottery studio, where local artisans will show you how to make a simple bowl.",
          "• Try (13) ______ the new climbing wall in the sports hall (free for under-16s).",
          "• Find out about the clubs that have been set up by volunteers this year.",
          "(14) ______ first fifty visitors will receive a free bag made in our sewing workshop.",
        ],
      },
      items: [
        {
          q: "",
          options: ["in", "at", "on", "by"],
          answer: 2,
          why: "We use 'on' with days and dates: on Saturday 6 June.",
        },
        {
          q: "",
          options: ["after", "for", "into", "around"],
          answer: 3,
          why: "'Look around a place' means walk through it and see what is there. 'Look after' means take care of, 'look for' means try to find, and 'look into' means investigate.",
        },
        {
          q: "",
          options: ["on", "out", "up", "off"],
          answer: 1,
          why: "'Try out' something new means use it to see what it is like. 'Try on' is used for clothes and shoes.",
        },
        {
          q: "",
          options: ["A", "An", "The", "Some"],
          answer: 2,
          why: "'First' is an ordinal number, and 'the first fifty visitors' are a particular group, so we need 'the'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "When my grandfather was a boy, he lived in an extended family: his parents, his grandparents, two aunts and five cousins all shared one big house. ______ Today, by contrast, he lives in a small flat on his own, and our nuclear family of four sees him only at weekends. He often says that he misses the noise of those busy family meals.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Because the house was so crowded, nobody ever ate together.",
            "Nowadays, many young people prefer to live alone in the city.",
            "However, his parents moved to a flat of their own when he was born.",
            "Every evening, the whole household sat down to dinner at one long table.",
          ],
          answer: 3,
          why: "The gap must describe life in the big house and prepare for 'those busy family meals'. A and C contradict the text, and B talks about today before 'Today, by contrast'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Last summer, Leo went snorkelling for the first time on an eco-tour to a coral reef.",
          "a. Once he put his face in the water, however, he forgot his fears completely.",
          "b. Before the trip, he was worried because he was not a strong swimmer.",
          "c. He saw bright fish, a sea turtle and corals of every colour, and he now calls it the most unforgettable day of his life.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["a – c – b", "b – a – c", "b – c – a", "c – b – a"],
          answer: 1,
          why: "Sentence b gives his worry before the trip, a ('however … his fears') shows the change, and c describes what he saw and how he feels now.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "A Wetland Comes Back to Life",
        paras: [
          "Twenty years ago, Lake Arden was dying. Pesticides from nearby farms had polluted the water, the reeds along the shore had died, and many of the birds (17) ______ lived there had disappeared. Today, the lake is a nature reserve, (18) ______ attracts thousands of visitors every spring.",
          "The change started when local farmers agreed to stop (19) ______ chemicals near the water. Volunteers then planted new reeds along the shore to give fish and insects a safe (20) ______. It took almost ten years, but slowly the food chain recovered: small fish returned first, then the frogs and water birds that feed on them.",
          "The reserve is still home to several (21) ______ species, such as the bittern, a shy brown bird that is now rarely seen. Rangers say that the lake will stay healthy only if visitors keep to the paths and take their rubbish home. (22) ______ people respect these simple rules, the birds may leave again.",
        ],
      },
      items: [
        {
          q: "",
          options: ["who", "that", "whose", "where"],
          answer: 1,
          why: "The relative pronoun for animals or things as the subject of the clause is 'that' (or 'which'). 'Where' cannot be the subject of 'lived'.",
        },
        {
          q: "",
          options: ["which", "that", "where", "what"],
          answer: 0,
          why: "After a comma we need a non-defining relative clause, and 'that' cannot be used there. 'Where' would need a subject (where people …).",
        },
        {
          q: "",
          options: ["use", "to use", "using", "used"],
          answer: 2,
          why: "'Stop + -ing' means no longer do something. 'Stop to use' means stop one action in order to use something, which is the wrong meaning.",
        },
        {
          q: "",
          options: ["habitat", "habit", "inhabit", "inhabitant"],
          answer: 0,
          why: "After 'a safe' we need a noun meaning a home for plants or animals: habitat. A 'habit' is something you do often, and 'inhabit' is a verb.",
        },
        {
          q: "",
          options: ["endanger", "endangered", "danger", "dangerously"],
          answer: 1,
          why: "An adjective is needed before 'species': endangered (at risk of disappearing).",
        },
        {
          q: "",
          options: ["Because", "If", "Although", "Unless"],
          answer: 3,
          why: "'Unless' means 'if … not': if people do not respect the rules, the birds may leave. 'If' gives the opposite meaning.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "We were new in town, so we asked a police officer ______ the nearest library.",
          options: ["where finding", "what to find", "where to find", "where find"],
          answer: 2,
          why: "A question word + to-infinitive follows verbs such as ask, know and explain: where to find. 'What to find' does not fit because 'the library' is already the object.",
        },
        {
          q: "The city centre is getting ______ every year, so it now takes me forty minutes to drive to school.",
          options: ["more and more congested", "the most congested", "as congested", "more congested and more"],
          answer: 0,
          why: "'More and more + adjective' shows that something keeps changing: more and more congested.",
        },
        {
          q: "If you feel stressed before an exam, ______ a short walk and breathe deeply.",
          options: ["will take", "took", "take", "taking"],
          answer: 2,
          why: "A first conditional can give advice with an imperative in the main clause: If you feel stressed, take a walk.",
        },
        {
          q: "While we ______ around the old castle, it started to rain.",
          options: ["walked", "were walking", "have walked", "had walked"],
          answer: 1,
          why: "The past continuous shows a longer action in progress (were walking) when a shorter past action (it started) happened.",
        },
        {
          q: "______ with colourful fish is the best experience I have ever had.",
          options: ["Snorkel", "To snorkelling", "Snorkelled", "Snorkelling"],
          answer: 3,
          why: "An -ing form can be the subject of a sentence: Snorkelling with colourful fish is … .",
        },
        {
          q: "The shop assistant suggested that I ______ the wireless headphones before buying them.",
          options: ["try", "trying", "to try", "will try"],
          answer: 0,
          why: "'Suggest that + subject + (should) + infinitive': suggested that I (should) try. We do not use -ing, to-infinitive or 'will' after 'suggest that I'.",
        },
        {
          q: "______ his parents wanted him to study law, Sam decided to pursue his dream of becoming a chef.",
          options: ["Despite", "Because", "So", "Although"],
          answer: 3,
          why: "The two ideas contrast and a full clause follows, so we need 'Although'. 'Despite' is followed by a noun or an -ing form.",
        },
        {
          q: "Tourist: \"Could you recommend a good place to stay in the old town?\" – Receptionist: \"______\"",
          options: [
            "Yes, I could.",
            "You're welcome.",
            "No, thanks. I'm staying here.",
            "Sure. The Harbour Inn is small but very comfortable.",
          ],
          answer: 3,
          why: "The tourist asks for a recommendation, so a helpful reply names a place. 'Yes, I could' does not help, 'You're welcome' answers thanks, and 'No, thanks' refuses an offer.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "The artisan / whose / pottery / sell / all over the world / live / in / our village.",
          options: [
            "The artisan who pottery is sold all over the world lives in our village.",
            "The artisan whose pottery is sold all over the world lives in our village.",
            "The artisan whose pottery is sold all over the world live in our village.",
            "The artisan whose pottery is sold all over the world is living on our village.",
          ],
          answer: 1,
          why: "'Whose' shows possession (his or her pottery), the pottery is sold by someone (passive), 'the artisan' takes 'lives', and we say 'in our village'.",
        },
        {
          q: "Unless / you / charge / your phone / tonight, / it / not / work / tomorrow.",
          options: [
            "Unless you charge your phone tonight, it won't work tomorrow.",
            "Unless you don't charge your phone tonight, it won't work tomorrow.",
            "Unless you will charge your phone tonight, it won't work tomorrow.",
            "Unless you charged your phone tonight, it won't work tomorrow.",
          ],
          answer: 0,
          why: "'Unless' already means 'if … not', so the verb after it is positive, and in a first conditional it is in the present simple: Unless you charge …, it won't work.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 33–34: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["rain^^ed^^", "help^^ed^^", "mix^^ed^^", "kiss^^ed^^"],
          answer: 0,
          why: "'Rained' ends in /d/ because 'rain' ends in a voiced sound. 'Helped', 'mixed' and 'kissed' end in /t/ after the voiceless sounds /p/, /ks/ and /s/.",
        },
        {
          q: "",
          options: ["^^k^^nee", "^^k^^nife", "^^k^^ind", "^^k^^nock"],
          answer: 2,
          why: "In 'kind' the 'k' is pronounced /k/. In 'knee', 'knife' and 'knock', a 'k' before 'n' is silent.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 35–36: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["technology", "biology", "photographer", "education"],
          answer: 3,
          why: "'Education' is stressed on the third syllable (ed-u-CA-tion). The others are stressed on the second: tech-NOL-o-gy, bi-OL-o-gy, pho-TOG-ra-pher.",
        },
        {
          q: "",
          options: ["engineer", "volunteer", "Japanese", "musician"],
          answer: 3,
          why: "'Musician' is stressed on the second syllable (mu-SI-cian). Words ending in -eer and -ese take the stress on that ending: en-gi-NEER, vol-un-TEER, Ja-pa-NESE.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "A Day at the Animal Clinic",
        paras: [
          "Last spring, Grace Harper spent a day shadowing a vet at Riverside Animal Clinic as part of her school's careers week. She had loved animals since she was small, (37) ______. The day, she hoped, would help her decide.",
          "Her day began at eight with a meeting about the animals that needed care. Dr Collins, the vet, (38) ______, let Grace watch while she checked a puppy's heart and cleaned a cat's injured paw. Grace was surprised by how much of the job involved talking to worried owners and explaining each treatment in simple words.",
          "In the afternoon, a dog with a broken leg was brought in after a road accident. Grace was allowed to watch the operation through a glass window, and although she felt a little sick at first, (39) ______. The operation lasted almost two hours, and the dog went home three days later.",
          "At the end of the day, Grace was exhausted but happy. Despite the long hours and the difficult moments, (40) ______. She now plans to choose biology and chemistry next year so that she can pursue her dream, and Dr Collins has invited her back for a week in the summer.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "but she was not sure whether she could cope with such a demanding job",
            "so she had already decided never to work with animals",
            "because the clinic was closed for the whole week",
            "which made her afraid of all kinds of pets",
          ],
          answer: 0,
          why: "'The day … would help her decide' shows she still had a doubt, so we need 'but' and a clause about that doubt. The other options do not fit a student who loves animals and visits the clinic.",
        },
        {
          q: "",
          options: [
            "that has worked at the clinic for twenty years",
            "who has worked at the clinic for twenty years",
            "working at the clinic since twenty years",
            "whose clinic she had never worked at",
          ],
          answer: 1,
          why: "Between commas we need a non-defining clause with 'who', not 'that'. 'Since twenty years' is wrong (for + a period), and D makes no sense.",
        },
        {
          q: "",
          options: [
            "she left the clinic and never came back",
            "becoming fascinated by the vet's calm, careful work",
            "she soon became fascinated by the vet's calm, careful work",
            "but she soon became fascinated by the vet's calm, careful work",
          ],
          answer: 2,
          why: "After an 'although' clause we need a main clause without 'but'. 'Becoming' is not a clause, and leaving for good does not fit her happy end of the day.",
        },
        {
          q: "",
          options: [
            "she decided that working with animals was not for her",
            "although she felt sure that this career was right for her",
            "so she wanted a job in an office instead",
            "she felt sure that becoming a vet was the right career path for her",
          ],
          answer: 3,
          why: "'Despite …' is followed by a main clause, and the next sentence says she will pursue her dream. B adds 'although' after 'despite', and A and C contradict the plan.",
        },
      ],
    },
  ],
  speaking: [],
  writing: {
    prompt: "",
    target: "",
    model: "",
  },
  vnTip: "Ngày thi: làm theo thứ tự đề nhưng không sa lầy, mỗi câu khó chỉ dừng tối đa 1 phút rồi đánh dấu để quay lại. Bài đọc câu 1–6 và đoạn văn câu 37–40 hãy đọc lướt cả bài trước khi chọn; ở câu 37–40 nhớ: đã có although/despite thì không dùng thêm but. Tô đáp án vào phiếu ngay sau mỗi phần, để dành 5 phút cuối kiểm tra phiếu và không bỏ trống câu nào vì sai không bị trừ điểm.",
};
