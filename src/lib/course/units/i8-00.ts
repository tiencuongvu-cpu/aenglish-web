/** Academic IELTS Band 8+, Starter unit (week 1), "The language toolkit". Original material. The studies, the centre's data and all people are invented. */
import type { CourseUnit } from "../types";
import { GRAMMAR_MAP_PRACTICE, GRAMMAR_MAP_RULES, GRAMMAR_MAP_SIGNALS, GRAMMAR_MAP_TRAPS, STARTER_CHECK } from "../starter-toolkit";

export const I8_00: CourseUnit = {
  level: "I8",
  no: 0,
  code: "I8-00",
  title: "The language toolkit",
  theme: "Precision, accuracy and editing",
  topic: "language",
  ielts: "Grammar and Vocabulary books · Reading inference and YNNG · Listening Part 3 · Task 2 discuss both views · Speaking Part 2",
  goals: [
    "use the whole grammar map as an editor does, checking structure, agreement, reference and punctuation sentence by sentence",
    "answer inference and Yes / No / Not Given questions on a dense Passage 3 text",
    "build a personal error profile and edit with targeted searches in the last minutes of the Writing paper",
    "use the Academic IELTS Grammar and Vocabulary books on your own, one chapter of each a week, at Band 9 level",
    "check collocation and register against real usage, not a list of synonyms",
    "write a Band 9 discuss-both-views essay and a Task 1 report with no slips that an examiner would notice",
  ],

  warmup: {
    intro: "Work in pairs. Compare how you check your own writing, then agree on the one habit that would help you most.",
    questions: [
      "When you check an essay, what do you actually look for?",
      "Why do you think people find other people's mistakes more easily than their own?",
      "What separates a Band 8 essay from a Band 9 one, in your experience?",
    ],
  },

  reading: {
    title: "The editor's eye",
    lead: "Why are writers so poor at seeing their own mistakes, and what do professional editors do about it? Research on reading suggests the answer lies in how fluent readers predict.",
    paras: [
      "Almost every writer has had the experience of reading a piece of their own work several times, finding nothing wrong, and then receiving it back from a reader with an obvious error circled in red. The mistake was not hidden; it was, in a sense, invisible to the one person who knew the text best. Far from being a sign of carelessness, this blindness turns out to be a consequence of how skilled reading works, and understanding it has practical implications for anyone whose writing is judged on accuracy.",
      "Reading is not a passive process of taking in the letters on a page. Fluent readers constantly predict what is coming next, using their knowledge of grammar, of the topic and of the writer's likely intentions. Most of the time these predictions are confirmed, which is why fluent reading feels effortless, and why we can read a sentence with jumbled letters inside its words with surprising ease. When we read our own writing, however, our predictions are unusually strong, because we already know what we meant to say. The brain checks the text against the intended meaning rather than against the words actually written, and a missing article or a wrong verb ending simply passes unnoticed.",
      "Psychologists have demonstrated this effect in controlled experiments. In one study, participants wrote short essays and were then asked, either immediately or a week later, to find errors that had been deliberately inserted into them. Those who searched straight away found barely half of the inserted errors, while those who waited a week found almost three quarters. Participants who searched a stranger's essay performed best of all. The researchers also found that the type of essay made little difference: the pattern was the same whether participants had written a narrative or an argument. Time, it appears, weakens the memory of what we intended, allowing the text on the page to be seen more as it really is.",
      "Not all errors are equally difficult to detect. The same research found that errors which broke a rule of word order or created an impossible structure were spotted quickly, whereas errors of agreement, article use and prepositions were frequently missed. These are precisely the small, rule-governed features that native speakers acquire early and rarely think about, and in the essays of advanced learners, the researchers estimate, they account for roughly two thirds of all remaining errors. They are also the features that separate a Band 8 script from a Band 9 one. An examiner reading quickly may forgive one slip, but a pattern of them signals that control is less than complete.",
      "Professional editors have developed a set of techniques to counter the problem, and several have been tested with language learners. Reading aloud forces the eye to slow down and gives the ear a chance to catch what the eye has missed. Reading backwards, sentence by sentence from the end, breaks the flow of meaning so that each sentence is examined as a structure rather than as part of an argument. Some editors also change the font or the layout of a text before checking it, so that it looks unfamiliar and the eye treats it as new. Perhaps most effective is the targeted search: rather than reading for everything at once, the writer reads once for each of a small number of known weaknesses, checking every verb on one pass and every noun phrase on the next.",
      "This last technique depends on writers knowing which errors they personally tend to make. In a study at a university language centre in Hồ Chí Minh City, advanced learners kept an error profile, a running record of every mistake marked by their teachers, organised by grammatical category. After eight weeks, most found that four or five categories accounted for the majority of their errors. Interestingly, the categories differed considerably from one learner to another, even among students who shared the same first language, which suggests that generic checklists are of limited value. Learners who then edited their essays by searching specifically for their own categories reduced their error rate by around 40 per cent, compared with 15 per cent for a group who simply re-read their work carefully.",
      "Vocabulary presents a subtler challenge, since a word choice is rarely wrong in the way that a verb ending can be. Instead, it may be imprecise, slightly unnatural or out of keeping with the register of the text. Here the most useful resource is not a list of synonyms but a dictionary or collocation guide built from large collections of real texts, which shows how a word is actually used. Expert writers routinely check whether a combination they have produced, such as a heavy debate, is attested in real texts, and replace it with the established form, in this case a heated debate, when it is not. Learners can apply the same principle by checking any combination they are unsure of against the examples in a good learner's dictionary before using it in a high-stakes piece of writing.",
      "None of these techniques is a substitute for knowledge. A writer cannot identify an error in article use without understanding the article system, and cannot choose between effect and impact without knowing how each behaves. Indeed, the learners in the Hồ Chí Minh City study who made the greatest gains were those who reviewed the relevant grammar each time a category appeared in their profile. What editing adds is a way of applying knowledge deliberately at the point where it matters, rather than hoping it will appear automatically under the pressure of the exam.",
      "For candidates already writing at Band 8, the implication is straightforward, if not easy. The final band is rarely gained by learning more; it is gained by checking what one already knows against what is actually on the page, with the same detachment one would bring to someone else's work. It is a skill that can be practised every week, on every piece of writing, long before the day of the test.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction:
          "Choose the correct letter, A, B, C or D. At this level the answer is often an inference: it is not stated in one sentence, so check every word of the option against the paragraph and reject options that are true but do not answer the question.",
        items: [
          { q: "According to paragraph B, writers miss errors in their own work mainly because they", options: ["read too quickly to notice small details.", "compare the text with what they meant to say.", "have forgotten the rules they once learned.", "are tired by the time they finish writing."], answer: 1 },
          { q: "In the experiment described in paragraph C, who found the most errors?", options: ["writers who checked their essay immediately", "writers who checked their essay a week later", "participants checking a stranger's essay", "participants who wrote narratives rather than arguments"], answer: 2 },
          { q: "What does the writer suggest about errors of agreement, articles and prepositions?", options: ["They are rarely made by advanced learners.", "Examiners usually ignore them.", "They tend to break rules of word order.", "They are what usually stands between Band 8 and Band 9."], answer: 3 },
          { q: "What point does the writer make about vocabulary in paragraph G?", options: ["Word choice is often a question of what is natural, not of right and wrong.", "Vocabulary errors are easier to find than grammar errors.", "A good list of synonyms solves most problems of word choice.", "Expert writers rarely need to check their word combinations."], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the claims of the writer? Write YES if the statement agrees with the claims of the writer, NO if it contradicts them, or NOT GIVEN if it is impossible to say what the writer thinks. Watch for qualifying words such as perhaps, rarely and most: a statement that is stronger or weaker than the writer's claim is not a match.",
        items: [
          { q: "Failing to notice errors in your own writing is usually a sign of carelessness.", answer: "NO" },
          { q: "Reading a text backwards is the most effective of the editors' techniques.", answer: "NO" },
          { q: "General lists of common errors are of limited use to individual learners.", answer: "YES" },
          { q: "Grammar-checking software finds more errors than professional editors do.", answer: "NOT GIVEN" },
          { q: "Editing techniques cannot make up for a lack of grammatical knowledge.", answer: "YES" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary of the study in Hồ Chí Minh City. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
        items: [
          "Advanced learners kept an [[error profile]] of every mistake their teachers marked.",
          "After [[eight weeks]], most of them found that four or five categories caused the majority of their errors.",
          "Searching for their own categories reduced their error rate by around [[40 per cent|40%|40]].",
          "A group who simply [[re-read]] their work carefully reduced their errors by only 15 per cent.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["consequence", "noun", "a result of something, often one that was not intended", "Losing marks for spelling is a direct consequence of rushing the last questions."],
      ["implication", "noun", "a possible effect or result that follows from something", "The findings have clear implications for how we teach writing."],
      ["demonstrate", "verb", "show clearly that something is true", "The data demonstrate that short daily reviews are more effective."],
      ["insert", "verb", "put something into something else", "The teacher inserted five errors into the model and asked us to find them."],
      ["detect", "verb", "notice or discover something that is not easy to see", "Small errors of agreement are hard to detect in your own work."],
      ["account for", "phrasal verb", "form a particular part or amount of something", "Article errors account for a third of her mistakes."],
      ["counter", "verb", "act against something to reduce its effect", "A targeted search is one way to counter careless slips."],
      ["targeted", "adj", "aimed at one particular thing or group", "Targeted practice on your weakest question type pays off fastest."],
      ["subtle", "adj", "small and not obvious, but important", "There is a subtle difference between effect and impact."],
      ["imprecise", "adj", "not exact or accurate", "Thing and stuff are too imprecise for an academic essay."],
      ["out of keeping with", "phrase", "not suitable for the style or situation", "A slang expression is out of keeping with a formal report."],
      ["attested", "adj", "shown to exist or be used, for example in real texts", "Check that a collocation is attested before you use it."],
      ["routinely", "adv", "regularly, as a normal part of a process", "Good editors routinely read a text more than once."],
      ["detachment", "noun", "the ability to judge something without personal feelings getting in the way", "Try to read your essay with the detachment of an examiner."],
      ["ambitious", "adj", "(of language) trying to use difficult or impressive forms", "Your vocabulary was ambitious without being forced."],
      ["cautious", "adj", "careful to avoid risks or mistakes", "Be cautious about words you have found only in a thesaurus."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Errors of agreement and articles [[account for]] most of the slips in advanced essays.",
          "Changing the layout of a text is one way to [[counter]] the effect of familiarity.",
          "A thesaurus can suggest words that are [[out of keeping with]] the register of an essay.",
          "Editors [[routinely]] check unusual word combinations against real texts.",
          "The experiment [[demonstrated]] that time makes errors easier to see.",
          "It is hard to [[detect]] a missing article when you know what you meant to say.",
          "The difference between the two words is [[subtle]], but an examiner will notice it.",
          "Read your work with the same [[detachment]] you would bring to someone else's.",
        ],
      },
      {
        kind: "choice",
        title: "B. Precise collocation",
        instruction: "Choose the combination that is natural and attested in formal English.",
        items: [
          { q: "a ___ debate", options: ["heavy", "heated", "hot"], answer: 1 },
          { q: "to ___ a conclusion", options: ["reach", "arrive", "get"], answer: 0 },
          { q: "a ___ majority of candidates", options: ["large", "great", "vast"], answer: 2 },
          { q: "to ___ a significant impact on", options: ["do", "have", "give"], answer: 1 },
          { q: "___ evidence", options: ["compelling", "pushing", "forcing"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "The grammar map: words, phrases, clauses, sentences and punctuation",
    notice:
      "Read paragraph D as an editor. Find the two clauses joined by whereas, the relative clause that begins which broke, and the comment clause the researchers estimate placed in the middle of a sentence. Then check one sentence of your own last essay in the same way: main clause, agreement, articles, reference and punctuation.",
    rules: GRAMMAR_MAP_RULES,
    signals: GRAMMAR_MAP_SIGNALS,
    trap: GRAMMAR_MAP_TRAPS,
    practice: GRAMMAR_MAP_PRACTICE,
  },

  listening: {
    title: "IELTS Listening Part 3: editing an essay",
    context: "You will hear two students, Minh and Hannah, talking to their tutor, Professor Ellis, about how to check their Task 2 essays. First you have some time to look at questions 1 to 5.",
    speakers: {
      Ellis: "female, British, university professor, warm and precise",
      Minh: "male, British accent, Vietnamese postgraduate student",
      Hannah: "female, Australian, postgraduate student",
    },
    script: [
      ["Ellis", "Right, Minh, Hannah, thanks for coming. You both wanted to talk about editing your Task 2 essays. Minh, shall we start with you?"],
      ["Minh", "Sure. My last essay came back with 7.5, and I'd been hoping for 8 or more. I thought the problem might be time, because I only just finished, but your comments were mostly about small things."],
      ["Ellis", "That's right. Your ideas were well developed, and your vocabulary was ambitious without being forced. What pulled the score down was a pattern of small slips: three errors of subject–verb agreement and several missing articles. None of them is serious on its own, but at this level an examiner notices the pattern."],
      ["Minh", "The annoying thing is that I know those rules perfectly well."],
      ["Ellis", "Which is exactly why you didn't see them. Hannah, what's your experience?"],
      ["Hannah", "Mine's similar, actually. I always read the essay through the moment I finish it, and I almost never find anything. Then I get it back covered in corrections."],
      ["Ellis", "Reading it straight away is the problem. You still remember what you meant to write, so your brain reads the meaning rather than the words. If you could leave an essay for a week, you'd find far more."],
      ["Hannah", "But we can't leave it for a week in the exam."],
      ["Ellis", "No, so you need a different strategy there. What I'd suggest is keeping the last five minutes for what's called a targeted search. Instead of reading everything again, you read once looking only at verbs, once only at articles and nouns, and so on."],
      ["Minh", "How many of those searches would you do? I've got about five types of mistake I make regularly."],
      ["Ellis", "Five would be too many in five minutes. In the exam, I'd limit it to three, the three that cost you most. The others you can deal with when you're writing at home."],
      ["Minh", "So I need to know which three those are. I was going to rewrite my last essay this weekend, but maybe I should start with a list of my errors first."],
      ["Ellis", "I think that would be a much better use of your time. Go through your last six essays and record every error I've marked, by category. That's your error profile."],
      ["Ellis", "Now, you also asked about resources. Hannah, I know you use grammar-checking software."],
      ["Hannah", "I do, all the time at home. It catches a lot."],
      ["Ellis", "It does, and it's fine as a first step. But be careful: because it catches the obvious errors, people tend to assume the essay is now correct. It can make you feel far more confident than you should."],
      ["Hannah", "That's true. It never complains about my word choices."],
      ["Ellis", "And for word choice, a collocation dictionary is much more useful. It's built from real texts, so you can see whether writers actually say a heated debate or a heavy debate."],
      ["Minh", "What about a thesaurus? I use one quite a lot."],
      ["Ellis", "That's where I'd be most cautious. A thesaurus lists words with related meanings, but it doesn't tell you which one suits the sentence you're writing. I suspect several of the odd words in your essays came straight from one, Minh."],
      ["Minh", "Guilty. And reading aloud? I've heard that helps."],
      ["Ellis", "It does help, especially for missing words, because your ear notices gaps that your eye skips. It's worth doing at home, but obviously you can't do it in the exam hall, so don't rely on it."],
      ["Hannah", "So, at home: read aloud, check collocations and use the software last. In the exam: three targeted searches in the last five minutes."],
      ["Ellis", "Exactly. And your error profile tells you what those three searches should be."],
      ["Minh", "Then I'll start on my error profile tonight."],
      ["Hannah", "Me too. And I'll stop trusting the software quite so much."],
      ["Ellis", "Good. Bring your profiles next week, and we'll compare them. I suspect you'll find you share at least one category."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction: "Choose the correct letter, A, B or C. The first idea a speaker mentions is often rejected: wait for the final decision.",
        items: [
          { q: "Why did Minh's last essay get a lower score than he had hoped?", options: ["He did not have enough time to finish it.", "It contained a pattern of small grammatical errors.", "His vocabulary was too ambitious."], answer: 1 },
          { q: "According to Professor Ellis, why does Hannah rarely find her own errors?", options: ["She checks too soon after writing.", "She reads too quickly.", "She is not sure of the grammar rules."], answer: 0 },
          { q: "What does Professor Ellis recommend for the exam?", options: ["writing a shorter essay to save time", "checking only the introduction and conclusion", "a targeted search in the last five minutes"], answer: 2 },
          { q: "How many types of error does Professor Ellis suggest checking in the exam?", options: ["two", "three", "five"], answer: 1 },
          { q: "What does Minh decide to do first?", options: ["make a list of his errors", "rewrite his last essay", "write six new essays"], answer: 0 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Matching",
        instruction:
          "What does Professor Ellis say about each resource or technique? Choose the correct letter, A–E, for questions 6–10. A: it cannot be used in the exam room. B: it shows how words are actually used. C: it shows which errors to look for. D: it suggests words that may not fit the sentence. E: it can make you too confident.",
        items: [
          { q: "grammar-checking software", options: ["A", "B", "C", "D", "E"], answer: 4 },
          { q: "a collocation dictionary", options: ["A", "B", "C", "D", "E"], answer: 1 },
          { q: "a thesaurus", options: ["A", "B", "C", "D", "E"], answer: 3 },
          { q: "reading aloud", options: ["A", "B", "C", "D", "E"], answer: 0 },
          { q: "an error profile", options: ["A", "B", "C", "D", "E"], answer: 2 },
        ],
      },
    ],
    pause: 13,
  },

  pron: {
    title: "Focus and contrast in long sentences",
    explain: [
      "In a long sentence, each chunk of meaning (a tone unit) has one main stress, usually on the last important word: what PULLED the score DOWN | was a pattern of small SLIPS.",
      "When you correct or contrast, the stress moves to the contrasting word, even if it is a small one: not a HEAVY debate, a HEATed debate; it's not WHAT you write, it's HOW you check it.",
      "Band 9 speakers use these patterns to signal which information is new and important, so a long answer stays easy to follow without being slow.",
    ],
    drill: [
      "What pulled the score DOWN | was a pattern of small SLIPS.",
      "Not a HEAVY debate, | a HEATed debate.",
      "It isn't WHAT you know | that matters most, | it's HOW you check it.",
      "I'd been hoping for EIGHT, | not seven point FIVE.",
      "The final band is rarely gained by learning MORE; | it's gained by CHECKing.",
      "Read it ALOUD at home, | but not in the EXam.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which word carries the main stress?",
        instruction: "Read each line aloud. Choose the word that carries the strongest stress in the part in capitals.",
        items: [
          { q: "It's not the IDEAS that need work, it's the GRAMMAR. (second part)", options: ["it's", "the", "grammar"], answer: 2 },
          { q: "I said a heated debate, NOT A HEAVY ONE.", options: ["not", "heavy", "one"], answer: 1 },
          { q: "She didn't check it at home; she checked it IN THE EXAM.", options: ["in", "the", "exam"], answer: 2 },
          { q: "I make THREE types of error, not five.", options: ["I", "three", "error"], answer: 1 },
          { q: "What matters most IS THE PATTERN.", options: ["is", "the", "pattern"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you enjoy writing, in English or in your own language?",
      "How do you usually check something important before you send it?",
      "Do you prefer to get feedback from a teacher or from software? Why?",
      "Has your attitude to making mistakes changed since you were a child?",
    ],
    card: {
      cue: "Describe a time when you noticed a mistake that other people had missed.",
      points: ["what the mistake was", "where you noticed it", "what you did about it"],
      explain:
        "and explain how you felt about it. At Band 9 the examiner hears a natural, precise speaker, not a prepared speech: plan the story in three or four notes, then let the grammar do the work, with a past perfect for the background, a cleft or a fronted phrase to highlight the turning point, and a precise word rather than a rare one.",
    },
    notes: [
      "internship, marketing agency, Hà Nội",
      "brochure for a hotel: 'complimentary' printed as 'complementary'",
      "proofread three times by others; 5,000 copies about to print",
      "told my manager quietly; reprint of one page",
      "felt uneasy, then pleased; now read backwards",
    ],
    model: {
      band: "Band 9",
      text:
        "This was a couple of years ago, when I was doing an internship at a small marketing agency in Hà Nội. One of our clients was a hotel that was about to open, and we'd designed a glossy brochure for them, in English, aimed at international guests. By the time it reached my desk, it had already been proofread by at least three people, and I'd been asked only to check that the phone numbers were right.\n\nWhat caught my eye wasn't the phone numbers at all. On the page about breakfast, the brochure promised guests a 'complementary' breakfast, spelt with an e rather than an i. It's a tiny thing, but the meaning is completely different: complimentary means free, whereas complementary means something that goes well with something else. So, strictly speaking, the hotel was promising a breakfast that matched the room, rather than one that came at no extra cost.\n\nI have to admit I hesitated. I was the most junior person in the office, and the brochure was due to go to the printer that afternoon, with five thousand copies ordered. In the end, I mentioned it quietly to my manager, half expecting to be told I was being pedantic. To her credit, she checked it, laughed, and phoned the printer straight away, and they were able to reprint the one page before the whole run went out.\n\nAs for how I felt, it was a mixture, really. I was uneasy at first about pointing out a mistake that more experienced colleagues had missed, but afterwards I felt rather pleased, and it taught me something I still use. People miss errors not because they're careless but because they read what they expect to see. These days, whenever I check anything important, I read it backwards, sentence by sentence, which sounds odd but is remarkably effective.",
    },
    part3: [
      "Why do you think people often find it difficult to accept criticism of their work?",
      "To what extent can technology replace careful human checking?",
      "Is accuracy more important in some professions than in others? Why?",
      "How might the way schools respond to mistakes affect students later in life?",
    ],
    phrases: [
      "By the time it reached me, it had already …",
      "What caught my eye wasn't …, but …",
      "Strictly speaking, …",
      "I have to admit I hesitated.",
      "To her credit, …",
      "As for how I felt, it was a mixture, really.",
      "…, which sounds odd but is remarkably effective.",
      "It's not so much a question of … as of …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Discuss both views",
        task: 2,
        prompt:
          "Some people argue that accuracy in a foreign language matters far less than the ability to communicate ideas effectively. Others believe that frequent errors seriously undermine a speaker's or writer's message. Discuss both these views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words",
        plan: [
          { role: "Intro", idea: "Frame the debate precisely; position: communication comes first, but errors carry a real cost that grows with the stakes", develop: ["avoid 'both views are valid'", "the position must be arguable"] },
          { role: "Body 1", idea: "The case for communication first", develop: ["most errors do not block meaning", "fear of mistakes silences learners", "international English: many listeners are non-native"] },
          { role: "Body 2", idea: "The case for accuracy", develop: ["errors shift attention from message to form", "credibility in formal contexts: an application, a report", "some errors change the meaning"] },
          { role: "Conclusion", idea: "Synthesis", develop: ["the importance of accuracy rises with the formality and the stakes", "learners should aim for both, in that order"] },
        ],
        model:
          "Learners of a foreign language often face a choice between speaking freely, mistakes and all, and holding back until they can be sure of being correct. Some argue that accuracy is relatively unimportant as long as ideas are communicated; others maintain that frequent errors seriously weaken any message. My own view is that communication must come first, but that the cost of inaccuracy rises sharply with the formality of the context.\n\nThe case for prioritising communication is a strong one. Most errors, such as a missing article or an unconventional preposition, do not prevent a listener from understanding what is meant, particularly in conversation, where meaning can be negotiated. Moreover, learners who are preoccupied with correctness often say very little, and it is precisely by speaking that they improve. In a world where much communication in English takes place between non-native speakers, the ability to make oneself understood is arguably the skill that matters most.\n\nNevertheless, errors are not as harmless as this argument suggests. Even when meaning survives, a pattern of mistakes draws the reader's attention away from the message and towards its form, and in formal writing it can undermine the writer's credibility. A job application or a research proposal containing frequent slips may be judged as careless, however strong its ideas. Some errors, furthermore, do alter meaning: confusing 'should do' with 'should have done' changes a recommendation into a criticism.\n\nIn conclusion, both views capture part of the truth. In informal spoken interaction, the ability to communicate rightly takes precedence, and learners should not let a fear of error silence them. In written and high-stakes contexts, however, accuracy becomes part of the message itself, which is why learners should aim to communicate fluently first and then refine their accuracy until errors no longer distract from what they have to say.",
        trap: "At Band 9, 'both views have merit' is not a position. State exactly how the two views relate (here: which matters more, and when), develop each view as its strongest supporter would, and keep every sentence under control: one slip in agreement or articles is forgivable, a pattern is not. Use a targeted search on your own three error types before you finish.",
      },
      {
        label: "Writing Task 1 · Table",
        task: 1,
        prompt:
          "The table below shows the average number of errors per 1,000 words, by type, in the essays of two groups of advanced learners at the start and the end of an eight-week course (practice data). Group A edited using a personal error profile; Group B re-read their work carefully. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Average errors per 1,000 words",
          head: ["Error type", "Group A start", "Group A end", "Group B start", "Group B end"],
          rows: [
            ["Agreement", "6", "3", "6", "5"],
            ["Articles", "8", "4", "8", "7"],
            ["Prepositions", "4", "3", "4", "4"],
            ["Word choice", "2", "2", "2", "1"],
            ["Total", "20", "12", "20", "17"],
          ],
        },
        target: "180–200 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; identical start, A cut errors far more; articles the largest category throughout", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "Group A: totals and the categories that halved", develop: ["20 → 12", "articles 8 → 4, agreement 6 → 3, prepositions 4 → 3, word choice unchanged at 2"] },
          { role: "Body 2", idea: "Group B: smaller changes, one exception", develop: ["20 → 17", "agreement 6 → 5, articles 8 → 7, prepositions unchanged", "word choice 2 → 1, the only category where B did better"] },
        ],
        model:
          "The table compares the average number of errors per 1,000 words, by category, in essays written by two groups of advanced learners at the beginning and end of an eight-week course. Group A edited with a personal error profile, while Group B relied on careful re-reading.\n\nOverall, the two groups began with identical error rates, but Group A reduced its errors far more substantially. In both groups and at both points, articles were the most frequent type of error.\n\nGroup A's total fell from 20 errors per 1,000 words to 12, a reduction of 40 per cent. The sharpest improvements came in the two largest categories, with article errors halving from 8 to 4 and agreement errors from 6 to 3. Preposition errors fell more modestly, from 4 to 3, while errors of word choice remained unchanged at 2.\n\nGroup B's total, by contrast, decreased only slightly, from 20 to 17. Agreement and article errors each fell by just one, to 5 and 7 respectively, and preposition errors stayed at 4. The only category in which Group B outperformed Group A was word choice, where its errors dropped from 2 to 1.",
      },
    ],
  },

  study: {
    grammar: [
      ["a cleft sentence to highlight the key point", "What caught my eye wasn't the phone numbers at all", "What … was puts the new information at the end"],
      ["whereas to contrast two clauses", "errors which broke a rule of word order or created an impossible structure were spotted quickly, whereas errors of agreement, article use and prepositions were frequently missed", "whereas sets two findings side by side"],
      ["a past perfect for background", "it had already been proofread by at least three people", "by the time + past simple, past perfect for the earlier action"],
      ["a concessive clause in an argument", "A job application or a research proposal containing frequent slips may be judged as careless, however strong its ideas", "however + adjective + noun = no matter how strong"],
    ],
    vocab: [
      ["consequence", "a result, often not intended"],
      ["implication", "an effect that follows"],
      ["detect", "notice something hard to see"],
      ["account for", "form part of an amount"],
      ["counter", "act against"],
      ["subtle", "small but important"],
      ["attested", "shown to be used in real texts"],
      ["detachment", "judging without personal feelings"],
    ],
    phrases: [
      "far from being a sign of carelessness",
      "passes unnoticed",
      "less than complete",
      "out of keeping with the register",
      "a high-stakes piece of writing",
      "ambitious without being forced",
      "take precedence",
      "undermine the writer's credibility",
    ],
    sentences: [
      "The brain checks the text against the intended meaning rather than against the words actually written",
      "The final band is rarely gained by learning more; it is gained by checking what one already knows against what is actually on the page",
      "In written and high-stakes contexts, however, accuracy becomes part of the message itself",
    ],
  },

  review: STARTER_CHECK,
  vnTip: "Ở Band 8+, mỗi lỗi nhỏ về mạo từ, hòa hợp chủ vị hay giới từ đều được giám khảo chú ý nếu lặp lại thành thói quen. Từ tuần này, mỗi bài Writing được chấm, bạn ghi lỗi vào 'error profile' theo nhóm, đọc lại chương Grammar tương ứng, và trong bài thi dành 5 phút cuối để soát đúng ba nhóm lỗi hay mắc nhất.",
};
