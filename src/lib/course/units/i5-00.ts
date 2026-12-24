/** Academic IELTS Band 5–7, Starter unit (week 1), "The language toolkit". Original material. The study, the university's data and all people are invented. */
import type { CourseUnit } from "../types";
import { GRAMMAR_MAP_PRACTICE, GRAMMAR_MAP_RULES, GRAMMAR_MAP_SIGNALS, GRAMMAR_MAP_TRAPS, STARTER_CHECK } from "../starter-toolkit";

export const I5_00: CourseUnit = {
  level: "I5",
  no: 0,
  code: "I5-00",
  title: "The language toolkit",
  theme: "Learning grammar and vocabulary",
  topic: "language",
  ielts: "Grammar and Vocabulary books · Reading TFNG · Listening Part 3 · Task 2 discuss both views · Speaking Part 2",
  goals: [
    "name the parts of an English sentence: word classes, phrases, clauses and the four sentence types",
    "find the main clause in a long sentence, so that difficult Reading passages become easier to follow",
    "fix the errors that cost most marks at Band 5 and 6: fragments, run-ons, comma splices and wrong word classes",
    "use the Academic IELTS Grammar and Vocabulary books on your own, a chapter a week, for the rest of the course",
    "record a new word with its family, a collocation and your own example, and review it the way memory works best",
    "write a Task 2 discuss-both-views essay and a Task 1 table report with a range of accurate sentences",
  ],

  warmup: {
    intro: "Work in pairs. Talk about how you learn grammar and vocabulary now, then share one good habit with the class.",
    questions: [
      "When you learn a new English word, what do you write down?",
      "Which grammar mistakes do your teachers correct most often in your writing?",
      "Do you think you need to know grammar terms like clause and phrase to write well? Why, or why not?",
    ],
  },

  reading: {
    title: "Learning the rules without knowing it",
    lead: "Can adults pick up grammar simply by using a language, or do they need to study it? A long debate, and one recent study, suggest an answer.",
    paras: [
      "Ask any fluent speaker of English to explain why we say a university but an hour, and most will struggle. They know the rule perfectly well, because they never break it, yet they cannot put it into words. Linguists call this implicit knowledge: the kind of understanding that guides what we say and write without our noticing it. Explicit knowledge, by contrast, is knowledge we can state, such as the rule that an comes before a vowel sound. For more than half a century, language teachers have argued about which of the two matters more, and the debate is far from over.",
      "Children acquire the grammar of their first language without lessons. By the age of five, most can form questions, use past tenses and join ideas with words like because and when. This remarkable achievement led some researchers in the 1970s and 1980s to claim that adults could learn a second language in the same way, simply by meeting large amounts of language they could understand. In classrooms influenced by this idea, grammar explanations almost disappeared. Teachers concentrated on meaning, and errors were rarely corrected. After all, parents seldom explain grammar to their children, and young children ignore most of the corrections they do receive.",
      "The results were mixed. Learners in these classrooms often became confident and fluent speakers, but many of them continued to make the same basic errors for years. Studies of immersion programmes in Canada, where English-speaking children were taught almost entirely in French, found that after six or seven years the students understood French very well but still made frequent mistakes with verb endings and grammatical gender. They could follow lessons in history and science with ease and spoke without hesitation, yet their written French often looked like the work of much younger learners. Meaning alone, it seemed, was not enough to make learners notice every form.",
      "Since then, a more balanced view has become common. Most researchers now agree that adults benefit when their attention is drawn to grammar, as long as the explanation is connected to real communication. A short explanation of a form, followed by practice in which learners must use it to express their own ideas, appears to help explicit knowledge gradually become automatic. Grammar, in other words, is not an alternative to meaning but a tool for expressing it precisely.",
      "A recent study at a university in Valencia offers support for this view. Researchers followed 240 students preparing for the Academic IELTS test over one semester. Half of the students attended an extra weekly workshop in which they analysed the structure of sentences from their reading: they identified the noun phrases, marked the main clause and the dependent clauses, and discussed how punctuation separated the ideas. The other half spent the same amount of time reading additional texts. At the end of the semester, both groups had improved, but the workshop group's Writing scores had risen by an average of 0.8 of a band, compared with 0.4 for the reading group. The greatest difference was in Grammatical Range and Accuracy.",
      "Interestingly, the workshop group also improved more in Reading, although the other group had read almost twice as many texts. The researchers believe that analysing long sentences helped students to process difficult passages more quickly, because they could see which part of a sentence carried the main idea. Students in the workshop group reported that they felt less anxious when they met a sentence of forty or fifty words, since they now knew how to break it into parts. Vocabulary scores, on the other hand, were similar in both groups.",
      "None of this suggests that grammar should be learned as a list of rules. The workshop students did not memorise terminology for its own sake; they used it as a shared language for talking about how sentences work, in the same way that a mechanic needs names for the parts of an engine. Vocabulary, too, appears to grow faster when learners study words as families and in the combinations in which they naturally occur, rather than as single items. For candidates who want to move from Band 5 to Band 7, the lesson seems clear: learn the system once, and then notice it every time you read.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this. Find the sentence that matches the statement, then compare the meaning, not the words: FALSE means the passage says the opposite; NOT GIVEN means it does not say.",
        items: [
          { q: "Most fluent speakers of English can explain the rule for choosing between a and an.", answer: "FALSE" },
          { q: "By the time they are five, most children can ask questions in their first language.", answer: "TRUE" },
          { q: "In the 1970s, researchers tested their ideas on adult learners in Asia.", answer: "NOT GIVEN" },
          { q: "Students in the Canadian immersion programmes found spoken French difficult to understand.", answer: "FALSE" },
          { q: "Most researchers today think grammar teaching should be linked to real communication.", answer: "TRUE" },
          { q: "The workshops in the Valencia study were taught by native speakers of English.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary of paragraphs E and F. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
        items: [
          "In the Valencia study, half of the 240 students attended a weekly [[workshop]] on sentence structure.",
          "They marked the main clause and the [[dependent clauses]] in sentences from their reading.",
          "After one [[semester]], the Writing scores of this group had risen more than those of the reading group.",
          "The two groups had similar results for [[vocabulary]], however.",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "Why did grammar explanations almost disappear from some classrooms?", options: ["Students found them boring and difficult.", "Some researchers believed adults could learn as children do.", "Exams had stopped testing grammar."], answer: 1 },
          { q: "According to the researchers, why did the workshop group improve more in Reading?", options: ["They could see which part of a long sentence carried the main idea.", "They read more texts than the other group.", "They learned more new words than the other group."], answer: 0 },
          { q: "What does the writer compare grammar terms to?", options: ["a list of rules to memorise", "a map of a new city", "the names for the parts of an engine"], answer: 2 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["implicit", "adj", "known or understood without being stated directly", "Native speakers have an implicit knowledge of word order."],
      ["explicit", "adj", "stated clearly and in detail", "The teacher gave us an explicit rule for using articles."],
      ["acquire", "verb", "gain knowledge or a skill, often gradually", "Most children acquire a second language quickly if they live abroad."],
      ["remarkable", "adj", "unusual or surprising in a way that deserves attention", "She made remarkable progress in only three months."],
      ["immersion", "noun", "learning a language by living or studying only in that language", "A summer of immersion in Sydney did more for my listening than a year of classes."],
      ["frequent", "adj", "happening often", "Frequent short reviews work better than one long session."],
      ["gradually", "adv", "slowly, over a period of time", "My essays gradually became clearer and more accurate."],
      ["precisely", "adv", "exactly and accurately", "Choose the word that expresses your idea precisely."],
      ["analyse", "verb", "examine something in detail to understand it", "We analysed three model essays to see how each paragraph was built."],
      ["identify", "verb", "recognise and name something", "Can you identify the main clause in this sentence?"],
      ["anxious", "adj", "worried and nervous", "I used to feel anxious before every speaking test."],
      ["terminology", "noun", "the special words used in a subject", "You need some basic terminology to talk about grammar."],
      ["collocation", "noun", "words that are often used together, such as make progress", "Heavy traffic is a common collocation; strong traffic is not."],
      ["word family", "noun", "a group of words from the same root, such as economy, economic and economist", "Learn the whole word family, not just the noun."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "Children [[acquire]] their first language without any grammar lessons.",
          "Long sentences make some candidates [[anxious]], but they are easier when you can break them into parts.",
          "A teacher can make a rule [[explicit]] by writing it on the board with examples.",
          "First, [[identify]] the main clause; then look at the phrases around it.",
          "Her vocabulary grew [[gradually]], about twenty words a week.",
          "Do not learn [[terminology]] for its own sake; use it to talk about how sentences work.",
          "Make progress, heavy traffic and pay attention are all common [[collocations]].",
          "Short, [[frequent]] reviews help new words to stay in your memory.",
        ],
      },
      {
        kind: "choice",
        title: "B. Word families and collocation",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "The study shows a ___ difference between the two groups.", options: ["remark", "remarkable", "remarkably"], answer: 1 },
          { q: "We spent the class ___ the structure of a long sentence.", options: ["analysis", "analyst", "analysing"], answer: 2 },
          { q: "Learners need to pay ___ to the form of words, not only their meaning.", options: ["attention", "notice", "care"], answer: 0 },
          { q: "Express your ideas as ___ as you can.", options: ["precise", "precision", "precisely"], answer: 2 },
          { q: "In my first year abroad, I ___ a lot of mistakes with articles.", options: ["did", "made", "had"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "The grammar map: words, phrases, clauses, sentences and punctuation",
    notice:
      "Look at this sentence from paragraph E: 'Half of the students attended an extra weekly workshop in which they analysed the structure of sentences from their reading.' Underline the main clause (subject + verb). Put brackets round the noun phrase an extra weekly workshop and the relative clause that begins in which. Then find one complex sentence and one compound sentence in paragraph B.",
    rules: GRAMMAR_MAP_RULES,
    signals: GRAMMAR_MAP_SIGNALS,
    vn: "Từ tuần này, mỗi tuần bạn đọc một chương sách Grammar theo bài được giao. Khi viết, luôn hỏi ba câu: câu này đã có chủ ngữ và động từ chính chưa? Từ này là danh từ, động từ hay tính từ? Hai mệnh đề chính đã được nối bằng liên từ hoặc dấu chấm phẩy chưa? Ba lỗi này chiếm phần lớn số lỗi ngữ pháp của học viên Band 5–6.",
    trap: GRAMMAR_MAP_TRAPS,
    practice: GRAMMAR_MAP_PRACTICE,
  },

  listening: {
    title: "IELTS Listening Part 3: a plan for learning vocabulary",
    context: "You will hear two students, Katie and Tom, talking to their tutor, Dr Carter, about how to use the Academic IELTS Vocabulary book during their course. First you have some time to look at questions 1 to 5.",
    speakers: {
      Carter: "female, British, university tutor, calm and clear",
      Katie: "female, British accent, student in her twenties",
      Tom: "male, British, student in his twenties",
    },
    script: [
      ["Carter", "Come in, both of you. So, you wanted to talk about your vocabulary plan for the course?"],
      ["Katie", "Yes. We've both got the Vocabulary book, but honestly, we're not sure where to start. It's quite big."],
      ["Carter", "Don't worry, almost everyone feels like that at first. Sit down, both of you, and we'll make a plan that you can actually keep to."],
      ["Carter", "It is. The first thing to say is that it isn't meant to be read from cover to cover. Tom, what have you been doing with it so far?"],
      ["Tom", "Well, I started at chapter one and tried to learn every word in order. I got to about page thirty and gave up."],
      ["Carter", "That's very common. A better approach is to read Part A properly, the first four chapters, because they explain how words work: families, collocation, register and paraphrase. After that, you use the topic chapters alongside the course, one chapter a week."],
      ["Katie", "So the topic chapters follow the units?"],
      ["Carter", "Not in the same order, but each unit tells you which chapter goes with it, and your teacher sets it as homework."],
      ["Tom", "And what should we actually write down? I used to copy a translation in my own language next to each word, and that was it."],
      ["Carter", "A translation is a start, but it isn't enough for writing. For each new word, I'd like you to note three things. First, the word family, so for economy you'd also write economic, economical and economist. Second, at least one collocation, the words it naturally goes with."],
      ["Katie", "Like make progress, not do progress?"],
      ["Carter", "Exactly. And third, an example sentence of your own, ideally on a topic you might write about in the test."],
      ["Tom", "That sounds like a lot of work for every word."],
      ["Carter", "It is, which is why you shouldn't try to learn fifty words a week. Twenty words, learned properly, are worth far more. Research suggests you need to meet a new word around ten times before you can use it with confidence."],
      ["Katie", "Ten times? I didn't realise it was that many."],
      ["Carter", "Now, the second thing I wanted to cover is how to review. Katie, how do you review at the moment?"],
      ["Katie", "I read my notebook on Sunday evenings, usually for about an hour."],
      ["Carter", "An hour once a week is less effective than ten minutes every day. Little and often, that's the rule. Some students use flashcards on their phones, which is fine, but make sure the card shows the collocation, not just the single word."],
      ["Tom", "What about formal and informal words? I'm never sure whether a word is too informal for an essay."],
      ["Carter", "The book gives a register label for every informal word, so check the label before you use it in Writing. A phrasal verb like cut down on is fine in Speaking, but in Task 2 reduce usually sounds better."],
      ["Katie", "And for paraphrasing, should we use the lists of synonyms?"],
      ["Carter", "Carefully. Synonyms are rarely exact. The book shows the differences, so read the notes, not just the list. In the introduction to an essay, changing the word class is often safer than finding a synonym. For instance, the population has grown can become the growth of the population."],
      ["Tom", "That's the noun phrase idea from the grammar class."],
      ["Carter", "Exactly. Grammar and vocabulary work together. Finally, I'd like each of you to keep a list of your own frequent errors, the ones your teacher marks on your essays, and check it before you hand in every piece of writing."],
      ["Katie", "OK. So, Part A first, twenty words a week and ten minutes a day."],
      ["Tom", "And a list of errors. Got it."],
      ["Carter", "Good. Try it for a month, and then come and tell me how it's going. If something isn't working for you, we can change it. And bring your notebooks next time, so I can see how you're recording the words."],
      ["Katie", "We will. Thanks, Dr Carter."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction: "Choose the correct letter, A, B or C. In Part 3, listen for the speaker's final view: speakers often reject an idea before giving the answer.",
        items: [
          { q: "What did Tom do when he first used the Vocabulary book?", options: ["He read only the topic chapters.", "He tried to learn every word in order.", "He copied the example sentences."], answer: 1 },
          { q: "Dr Carter says students should read Part A first because it", options: ["explains how words work.", "contains the most common words.", "follows the order of the course units."], answer: 0 },
          { q: "What does Dr Carter say about translations?", options: ["They should be avoided completely.", "They are only useful in Speaking.", "They are not enough for writing."], answer: 2 },
          { q: "How many new words does Dr Carter recommend learning each week?", options: ["ten", "twenty", "fifty"], answer: 1 },
          { q: "What surprises Katie?", options: ["how many times you need to meet a new word", "how long Part A of the book is", "how few words the test requires"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening Part 3: Note completion",
        instruction: "Complete the notes. Write ONE WORD ONLY for each answer.",
        items: [
          "Review: ten minutes every [[day]] works better than an hour once a week.",
          "Flashcards: show the [[collocation]], not only the single word.",
          "Writing: check the [[register]] label before using a word.",
          "Paraphrasing: in an introduction, change the word [[class]] rather than look for a synonym.",
          "Keep a list of your own frequent [[errors]] and check it before handing in.",
        ],
      },
    ],
    pause: 15,
  },

  pron: {
    title: "Word stress and word class",
    explain: [
      "In word families, the stress often moves: eCONomy, ecoNOMic, eCONomist; PHOtograph, phoTOGraphy, photoGRAPHic. If you learn the family, learn the stress of each member too.",
      "Some two-syllable words change stress with their class: a noun or adjective is stressed on the first syllable, a verb on the second. an INcrease / to inCREASE, a REcord / to reCORD, PROgress / to proGRESS.",
      "In a sentence, content words (nouns, main verbs, adjectives, adverbs) are stressed; grammar words (a, the, of, to, and, can) are usually weak. Knowing the word class tells you what to stress.",
    ],
    drill: [
      "eCONomy · ecoNOMic · eCONomist",
      "anALysis · ANalyse · anaLYTical",
      "an INcrease · to inCREASE",
      "a REcord · to reCORD",
      "PROgress · to proGRESS",
      "There was a sharp INcrease in prices.",
      "Prices are likely to inCREASE again next year.",
      "We need to RECord our PROgress every WEEK.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the main stress?",
        instruction: "Say each sentence aloud. Choose where the main stress falls on the word in capitals.",
        items: [
          { q: "The government plans to REDUCE taxes.", options: ["RE-duce", "re-DUCE"], answer: 1 },
          { q: "There has been a DECREASE in crime.", options: ["DE-crease", "de-CREASE"], answer: 0 },
          { q: "Students PRESENT their projects in week 15.", options: ["PRE-sent", "pre-SENT"], answer: 1 },
          { q: "ECONOMICS is my favourite subject.", options: ["e-co-NO-mics", "e-CO-no-mics", "E-co-no-mics"], answer: 0 },
          { q: "The figures show a clear CONTRAST.", options: ["CON-trast", "con-TRAST"], answer: 0 },
          { q: "These two charts CONTRAST sharply.", options: ["CON-trast", "con-TRAST"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you enjoy learning languages? Why, or why not?",
      "How did you learn English grammar at school?",
      "Do you use a dictionary or an app to learn new words?",
      "Is there another language you would like to learn in the future?",
    ],
    card: {
      cue: "Describe a book that helped you learn something important.",
      points: ["what the book was", "when you read it", "what you learned from it"],
      explain:
        "and explain why it was useful to you. In your minute, write one or two key words for each point. Then plan your grammar too: the past simple for the story (I found, I read), the present perfect for the result now (it has changed the way I …), and one complex sentence with because or which.",
    },
    notes: [
      "grammar book, first year of university, a gift from my aunt",
      "Hà Nội, preparing for my first IELTS test",
      "chapter on sentence types: simple, compound, complex",
      "essays: long, unclear sentences → shorter, clearer",
      "now: notice structure when I read; Writing 5.0 → 6.0",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about a grammar book my aunt gave me when I was in my first year at university in Hà Nội. At the time I was preparing for my first IELTS test, and to be honest I didn't expect a grammar book to be very exciting.\n\nWhat surprised me was one chapter about sentence types. It explained the difference between simple, compound and complex sentences, and it showed how one long sentence can be built from a few short ideas. Before I read it, my essays were full of very long sentences that went on and on, and my teacher kept writing 'unclear' in the margin. I honestly didn't understand why.\n\nAfter that chapter, I started to look at my own sentences in a different way. I checked that every sentence had a main clause, and I tried to use because and which to connect ideas instead of just using commas. It took a few weeks, but my essays became much clearer. My Writing score went up from 5.0 to 6.0 in my second test, which was a big moment for me.\n\nI think the book was useful mainly because it gave me a way to see my mistakes myself. Now, when I read an article in English, I notice how the sentences are built, and that has made reading easier as well. So it wasn't just a book about rules; it has changed the way I read and write.",
    },
    part3: [
      "Why do some people find grammar difficult to learn?",
      "Is it better to learn grammar from a teacher or from reading and listening?",
      "How has technology changed the way people learn new words?",
      "Do you think people will still need to study grammar if translation apps keep improving?",
    ],
    phrases: [
      "I'd like to talk about …, which …",
      "At the time, I was …",
      "What surprised me was …",
      "Before I read it, … ; after that, …",
      "It took a few weeks, but …",
      "I think it was useful mainly because …",
      "It has changed the way I …",
      "So it wasn't just …; it …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Discuss both views",
        task: 2,
        prompt:
          "Some people think that adults learning a foreign language should study its grammar rules directly. Others believe that grammar is best learned naturally, through reading and listening. Discuss both these views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro", idea: "Paraphrase both views and give your opinion", develop: ["grammar rules directly ↔ naturally, through reading and listening", "opinion: both are needed, but rules should come first for adults"] },
          { role: "Body 1", idea: "Why some prefer natural learning", develop: ["children learn without rules", "reading gives real examples and builds fluency"] },
          { role: "Body 2", idea: "Why others prefer studying rules", develop: ["adults keep the same errors without help", "rules help learners notice forms and check their own work"] },
          { role: "Conclusion", idea: "Restate the opinion", develop: ["a short rule, then plenty of reading and use"] },
        ],
        model:
          "People who learn a foreign language as adults often wonder whether they should study its grammar rules or simply absorb the language through reading and listening. Both approaches have their supporters, but in my opinion adults learn most effectively when they combine a clear understanding of the rules with a great deal of real input.\n\nThose who favour natural learning point out that children acquire their first language without ever studying grammar. They argue that adults can do the same if they read and listen widely, because they meet each structure many times in a meaningful context. This approach also builds fluency, since learners become used to understanding and using language quickly, without stopping to think about rules.\n\nHowever, adults are not in the same position as young children. They rarely have thousands of hours to spend surrounded by a new language, and without any explanation they often repeat the same mistakes for years. A short, clear rule helps them to notice a form when they meet it in a text and to check their own writing. For example, a learner who understands that every English clause needs a verb is far more likely to correct a sentence such as 'Many people very busy' than one who has only read a large number of articles.\n\nIn conclusion, although reading and listening are essential for fluency, I believe that adults benefit from studying grammar directly as well. The best approach is to learn a rule briefly and then to see it, hear it and use it as often as possible.",
        trap: "Discuss both views and give your opinion has three jobs: explain view 1, explain view 2, and say what you think. Give your opinion in the introduction and the conclusion, and do not let one body paragraph become a list of reasons for your own side only. Use your grammar map: one complex sentence in every paragraph, and no comma splices.",
      },
      {
        label: "Writing Task 1 · Table",
        task: 1,
        prompt:
          "The table below shows the average IELTS Writing scores, for each of the four marking criteria, of two groups of students at a university at the start and the end of one semester (practice data). Group A attended a weekly grammar workshop; Group B read additional texts. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Average Writing scores by criterion (band)",
          head: ["Criterion", "Group A start", "Group A end", "Group B start", "Group B end"],
          rows: [
            ["Task Response", "5.5", "6.0", "5.5", "6.0"],
            ["Coherence and Cohesion", "5.5", "6.5", "5.5", "6.0"],
            ["Lexical Resource", "5.5", "6.0", "5.5", "6.0"],
            ["Grammatical Range and Accuracy", "5.0", "6.5", "5.0", "5.5"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; both groups improved, Group A more, the biggest gap in grammar", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "The start and the criteria that changed equally", develop: ["same scores at the start: 5.5, grammar 5.0", "Task Response and Lexical Resource 5.5 → 6.0 for both"] },
          { role: "Body 2", idea: "The two criteria where the groups differed", develop: ["Coherence: A 6.5, B 6.0", "Grammar: A 5.0 → 6.5, B 5.0 → 5.5"] },
        ],
        model:
          "The table compares the average Writing scores of two groups of university students, for each of the four IELTS marking criteria, at the beginning and the end of a semester. Group A took a weekly grammar workshop, while Group B read extra texts.\n\nOverall, both groups improved on every criterion, but Group A made greater progress. The largest difference between the groups was in Grammatical Range and Accuracy.\n\nAt the start of the semester, the two groups had identical scores. Both averaged 5.5 on three criteria and 5.0 for grammar, their weakest area. By the end of the semester, Task Response and Lexical Resource had risen by half a band, to 6.0, in both groups.\n\nThe groups differed on the other two criteria. For Coherence and Cohesion, Group A reached 6.5, compared with 6.0 for Group B. The gap was widest for Grammatical Range and Accuracy: Group A's score rose by a band and a half, from 5.0 to 6.5, whereas Group B's increased by only half a band, to 5.5. Grammar therefore became one of Group A's strongest criteria.",
      },
    ],
  },

  study: {
    grammar: [
      ["a complex sentence: main clause + dependent clause", "They know the rule perfectly well, because they never break it, yet they cannot put it into words", "the because-clause gives the reason; yet adds a contrast"],
      ["a relative clause after a noun phrase", "Half of the students attended an extra weekly workshop in which they analysed the structure of sentences from their reading", "in which adds information about the workshop"],
      ["a noun phrase as subject", "The greatest difference was in Grammatical Range and Accuracy", "a short subject that carries the key idea"],
      ["a noun clause after a reporting verb", "The researchers believe that analysing long sentences helped students to process difficult passages more quickly", "that + clause reports a view"],
    ],
    vocab: [
      ["implicit", "known without being stated"],
      ["explicit", "stated clearly"],
      ["acquire", "gain a skill or knowledge"],
      ["gradually", "slowly, over time"],
      ["analyse", "examine in detail"],
      ["identify", "recognise and name"],
      ["collocation", "words that go together"],
      ["word family", "words from the same root"],
    ],
    phrases: [
      "put it into words",
      "the debate is far from over",
      "their attention is drawn to grammar",
      "a tool for expressing it precisely",
      "offer support for this view",
      "break it into parts",
      "for its own sake",
      "learned properly",
    ],
    sentences: [
      "Grammar, in other words, is not an alternative to meaning but a tool for expressing it precisely.",
      "Twenty words, learned properly, are worth far more.",
      "The best approach is to learn a rule briefly and then to see it, hear it and use it as often as possible.",
    ],
  },

  review: STARTER_CHECK,
  vnTip: "Mỗi tuần, hãy đọc chương sách Grammar và Vocabulary được giao trong mục bài về nhà, làm bài tập trong chương, rồi dùng ít nhất hai cấu trúc và năm cụm từ mới đó trong bài Writing của tuần. Giáo viên sẽ kiểm tra đúng những điểm này khi chấm bài.",
};
