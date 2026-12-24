/** Academic IELTS Band 8+, Unit 6, "Minds and behaviour". Original material. The researchers, their studies, the students, the survey and all data are invented. */
import type { CourseUnit } from "../types";

export const I8_06: CourseUnit = {
  level: "I8",
  no: 6,
  code: "I8-06",
  title: "Minds and behaviour",
  theme: "Psychology",
  topic: "science",
  ielts: "Reading multiple choice inference · Listening Part 3 · Task 2 two-part · Speaking Part 2",
  goals: [
    "answer multiple-choice questions that test inference, not just stated facts",
    "use inversion and cleft sentences to give emphasis, and know when not to",
    "follow a Part 3 discussion between two students and a tutor and track who thinks what",
    "use emphatic stress to show contrast, correction and strong feeling",
    "describe a person precisely and vividly in a Part 2 long turn",
    "write a Band 9 answer to a two-part question and a precise Task 1 table report",
  ],

  warmup: {
    intro: "Discuss these questions in small groups. Try to give an example from your own experience for each answer.",
    questions: [
      "Is self-discipline something you are born with, or something you learn?",
      "Why do people put off tasks they know are important?",
      "Think of someone you admire. Is it their character or their circumstances that explain what they have achieved?",
    ],
  },

  reading: {
    title: "The trouble with character",
    lead: "For decades, psychologists have argued about whether success depends on who we are or on where we happen to be. The answer matters more than the debate suggests.",
    paras: [
      "Rarely has a single idea in psychology travelled as far beyond the laboratory as the notion that self-control is the key to a successful life. Parenting books, school curricula and corporate training programmes have all, at one time or another, been built around it. The appeal is easy to understand. If outcomes in education, health and work depend largely on a stable trait of character, then improving lives becomes a matter of cultivating that trait, ideally early. It is an optimistic message, and an individualistic one. What it tends to leave out, a growing number of researchers argue, is everything about the circumstances in which people are asked to exercise self-control in the first place.",
      "Much of the idea's authority comes from a study begun in 1981 by Professor Elsa Varga, who gave several hundred eleven-year-olds a geometric puzzle that, unknown to them, could not be solved. What she measured was not whether they succeeded but how long they persisted before asking to stop. Some gave up within two minutes; others were still working when the session ended after twenty. When Varga's team traced the same participants fifteen years later, those who had persisted longest had, on average, completed more years of education and reported fewer periods of unemployment. So neat was the pattern that it was soon presented, in popular accounts if not in Varga's own papers, as proof that perseverance is a trait that shapes an entire life.",
      "Varga herself was considerably more cautious. In a later interview she pointed out that the correlation, though reliable, was modest, and that persistence on the puzzle explained only a small share of the variation in adult outcomes. More importantly, it was never clear what the puzzle had actually measured. A child who stopped early might lack perseverance; equally, the child might have concluded, quite sensibly, that the task was not worth the effort. It is this second possibility that has since attracted the most attention. Only when researchers began to ask why children stopped, rather than merely when, did the limitations of the original interpretation become clear.",
      "In 2019, a team led by Dr Hannah Brooks repeated the task with 1,200 children in four countries, with one alteration. Shortly before the puzzle, each child was promised a set of coloured pens by an adult. For half the children, the adult returned with the pens as promised; for the other half, the adult came back empty-handed and apologised. Children who had just experienced an unreliable adult gave up on the puzzle, on average, eight minutes earlier than the others. How long a child persisted, in other words, depended in large part on whether effort had recently seemed likely to pay off. Brooks is careful not to dismiss character altogether. Her point is that a single measurement cannot separate a stable disposition from a reasonable response to circumstances.",
      "The implications become sharper when family background is taken into account. When Brooks's team controlled for household income and parents' education, the link between persistence and later outcomes weakened considerably, though it did not disappear. Children growing up in unpredictable conditions, where promises are often broken and resources may vanish overnight, have good reason to take what is available now rather than wait for a reward that may never come. Seen in this light, what looks like a propensity to give up may be a perfectly rational adaptation. It is not the children who are deficient, Brooks argues, but the assumption that the laboratory is a neutral setting.",
      "A related debate concerns the nature of willpower itself. For some years it was widely believed that self-control drew on a limited reserve that could be used up, like the strength of a muscle after heavy exercise. Professor Daniel Okafor, who has spent a decade attempting to reproduce the experiments on which this view was based, is unconvinced. In his laboratory, people who had first resisted a tempting snack performed no worse on a subsequent test of concentration than those who had not. Okafor does not deny that people tire, but he suspects that what declines is motivation rather than capacity. Tell participants that their continued effort will be rewarded, he notes, and the supposed exhaustion largely disappears.",
      "If self-control is less a fixed quantity than a response to context, the practical conclusions change. People who appear to have exceptional self-discipline, several studies now suggest, are not necessarily better at resisting temptation; they are better at arranging their lives so that temptation rarely arises. They keep their phones in another room while working, avoid shopping when they are hungry and have their savings transferred automatically. Seldom do they rely on willpower in the moment. Okafor calls this situational self-control, and argues that it can be taught far more easily than a change of character.",
      "The organisational psychologist Dr Ruth Adler draws a further lesson for schools and workplaces. Programmes that simply urge individuals to try harder, she argues, tend to place responsibility on those with the least control over their environment, and may leave them convinced that every failure is their own fault. Far more effective, in her experience, are changes to the setting itself: predictable timetables, reliable feedback and rewards that are delivered when they were promised. Not only do such changes improve average performance, but they also narrow the gap between the most and the least advantaged, because they remove obstacles that fall hardest on those who already have the fewest resources.",
      "None of this means that character is an illusion. People do differ, consistently, in how they respond to difficulty, and those differences matter. What has changed is the balance of explanation. Where the earlier story placed almost all the weight on the individual, the emerging picture distributes it between the person and the situation, and suggests that the two are harder to separate than was once assumed. For parents and teachers, the implication is uncomfortable but useful: before concluding that a child lacks discipline, it is worth asking what that child has learned to expect.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice (inference)",
        instruction:
          "Choose the correct letter, A, B or C. These questions ask what the writer implies or suggests, so the answer is not stated in one sentence. Find the relevant lines, decide what they mean together, and reject options that go further than the text (\"entirely\", \"no influence\") or that are true but do not answer the question.",
        items: [
          {
            q: "What does the writer suggest about the popularity of the idea described in paragraph A?",
            options: [
              "It was promoted mainly by academic psychologists.",
              "Part of its appeal lies in the simple remedy it seems to offer.",
              "It was entirely undeserved from the beginning.",
            ],
            answer: 1,
          },
          {
            q: "What does paragraph B imply about popular accounts of Varga's study?",
            options: [
              "They claimed more than her findings demonstrated.",
              "They misreported how many children took part.",
              "They were written with Varga's close involvement.",
            ],
            answer: 0,
          },
          {
            q: "Why does the writer mention a child concluding that the task \"was not worth the effort\"?",
            options: [
              "to criticise children who give up too easily",
              "to explain why Varga chose a puzzle that could not be solved",
              "to show that stopping early could reflect judgement rather than weakness",
            ],
            answer: 2,
          },
          {
            q: "What does Brooks's experiment suggest?",
            options: [
              "Children in different countries persist for very different lengths of time.",
              "A child's persistence can be affected by a recent experience of an adult.",
              "Character has no real influence on how long children persist.",
            ],
            answer: 1,
          },
          {
            q: "What does Okafor imply about the theory of a limited reserve of willpower?",
            options: [
              "It may mistake a fall in willingness for a fall in ability.",
              "It explains why people become tired after physical exercise.",
              "It has been largely confirmed by his own experiments.",
            ],
            answer: 0,
          },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Matching features",
        instruction: "Match each statement with the correct person: A Elsa Varga, B Hannah Brooks, C Daniel Okafor, D Ruth Adler. NB You may use any letter more than once.",
        items: [
          { q: "warned that the link she had found was weaker than others suggested", options: ["Elsa Varga", "Hannah Brooks", "Daniel Okafor", "Ruth Adler"], answer: 0 },
          { q: "argues that telling people to try harder can make them blame themselves", options: ["Elsa Varga", "Hannah Brooks", "Daniel Okafor", "Ruth Adler"], answer: 3 },
          { q: "believes that the skill of organising one's surroundings is easier to develop than character", options: ["Elsa Varga", "Hannah Brooks", "Daniel Okafor", "Ruth Adler"], answer: 2 },
          { q: "claims that researchers wrongly assumed the test setting had no effect on behaviour", options: ["Elsa Varga", "Hannah Brooks", "Daniel Okafor", "Ruth Adler"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "10. Varga recorded how long the children [[persisted]] before asking to stop.",
          "11. Fifteen years later, the most persistent participants had experienced fewer periods of [[unemployment]].",
          "12. The link weakened once Brooks's team controlled for household income and [[parents' education]].",
          "13. People who seem highly disciplined often keep their [[phones]] in another room while they work.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["disposition", "noun", "a person's natural tendency to behave or feel in a particular way", "She has a calm disposition and rarely raises her voice."],
      ["perseverance", "noun", "continued effort to do something despite difficulty or delay", "Learning a musical instrument as an adult takes perseverance more than talent."],
      ["conscientious", "adj", "careful to do work thoroughly and well, from a sense of duty", "A conscientious student checks every reference before submitting an essay."],
      ["deficient", "adj", "lacking something that is needed; not good enough", "The report described the school's support for new teachers as deficient."],
      ["impulsive", "adj", "acting suddenly without thinking about the results", "He made an impulsive decision to quit his job and regretted it a week later."],
      ["intrinsic motivation", "noun", "the wish to do something because you find it interesting or satisfying in itself", "Children with strong intrinsic motivation read for pleasure, not for marks."],
      ["temperament", "noun", "a person's basic nature, especially how they react emotionally", "The twins have very different temperaments: one is cautious, the other fearless."],
      ["delayed gratification", "noun", "choosing to wait for a larger reward later instead of a smaller one now", "Saving for a house is an exercise in delayed gratification."],
      ["propensity", "noun", "a natural tendency to behave in a particular way", "Some investors have a propensity to sell as soon as prices fall."],
      ["procrastinate", "verb", "keep delaying something that you should do, often because it is unpleasant", "I procrastinated for weeks before finally starting my thesis."],
      ["ingrained", "adj", "so firmly fixed that it is very difficult to change", "Ingrained habits, like checking the phone first thing in the morning, are hard to break."],
      ["susceptible", "adj", "easily influenced or affected by something", "Tired drivers are more susceptible to distraction."],
      ["self-efficacy", "noun", "your belief in your own ability to succeed at a particular task", "Mentoring raised the young engineers' self-efficacy as well as their skills."],
      ["contingent on", "adj", "depending on something else in order to happen", "The scholarship is contingent on maintaining a high grade average."],
      ["meticulous", "adj", "showing great care and attention to every detail", "Her meticulous notes made revision far easier for the whole group."],
      ["unflappable", "adj", "staying calm and in control, even in difficult situations", "The unflappable nurse dealt with three emergencies in an hour without raising her voice."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Students who believe they can succeed, in other words those with high [[self-efficacy]], tend to start tasks sooner.",
          "Our offer of a place is [[contingent on]] your final exam results.",
          "Even the most [[conscientious]] employees make mistakes when they are exhausted.",
          "Young children are highly [[susceptible]] to advertising.",
          "The habit of studying late at night was so [[ingrained]] that she found it hard to change.",
          "He tends to [[procrastinate]] when a task feels too big to begin.",
          "Our team leader stayed completely [[unflappable]] when the system crashed an hour before the deadline.",
          "Finishing a doctorate requires years of [[perseverance]].",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that is correct and natural in each sentence.",
        items: [
          { q: "She has a natural ___ to see the best in people.", options: ["dispose", "disposition", "disposal"], answer: 1 },
          { q: "Children who learn delayed ___ early may find saving easier as adults.", options: ["gratitude", "gratification", "gratifying"], answer: 1 },
          { q: "He is known for his ___ attention to detail.", options: ["meticulous", "meticulousness", "meticulously"], answer: 0 },
          { q: "Research suggests a strong ___ to overestimate our own abilities.", options: ["propensity", "proportion", "property"], answer: 0 },
          { q: "Buying the first car he saw was a typically ___ decision.", options: ["impulse", "impulsion", "impulsive"], answer: 2 },
        ],
      },
    ],
  },

  grammar: {
    title: "Inversion and cleft sentences for emphasis",
    notice:
      "Find these in the passage: Rarely has a single idea in psychology travelled / What she measured was not whether they succeeded / So neat was the pattern that / Only when researchers began to ask why … did the limitations … become clear / It is not the children who are deficient / Seldom do they rely on willpower / Not only do such changes improve average performance. In which sentences does an auxiliary come before the subject? Which sentences are split into two parts to put the focus on one idea?",
    rules: [
      ["Negative or restrictive adverbial + auxiliary + subject: Rarely, Seldom, Never, Little", "Rarely has a single idea in psychology travelled as far beyond the laboratory", "Formal emphasis at the start of an essay paragraph or a key claim. The word order is like a question: has + subject + past participle. One or two in an essay is enough."],
      ["Only when / Not until + clause, then INVERTED main clause", "Only when researchers began to ask why children stopped, rather than merely when, did the limitations of the original interpretation become clear", "The inversion is in the main clause (did … become), not in the clause after Only when. Use it to stress the moment something changed."],
      ["So + adjective + be + subject + that …", "So neat was the pattern that it was soon presented", "Emphasises degree and its result; more formal than The pattern was so neat that …"],
      ["Not only + auxiliary + subject …, but … also", "Not only do such changes improve average performance, but they also narrow the gap", "Adds a second, often stronger point. Invert after Not only, but not after but."],
      ["Cleft sentences: What + clause + be + focus; It + be + focus + that / who", "What she measured was not whether they succeeded but how long they persisted", "Puts the focus on the new or contrasting idea. Very natural in speech too: What surprised me most was … / It was my uncle who …"],
    ],
    signals: {
      head: ["Neutral", "Emphatic"],
      rows: [
        ["They seldom rely on willpower in the moment.", "Seldom do they rely on willpower in the moment."],
        ["The limits became clear only when researchers asked why.", "Only when researchers asked why did the limits become clear."],
        ["The setting matters, not the child.", "It is not the child but the setting that matters."],
        ["Her calmness surprised me most.", "What surprised me most was her calmness."],
      ],
    },
    trap: [
      { wrong: "Only when I started university I understood the value of planning.", right: "Only when I started university did I understand the value of planning.", why: "After Only when / Not until + clause, the MAIN clause is inverted: did + subject + base form." },
      { wrong: "Not only it improves productivity but also reduces stress.", right: "Not only does it improve productivity, but it also reduces stress.", why: "Not only at the start needs an auxiliary before the subject (does it improve); the second clause has normal order and keeps its subject." },
      { wrong: "What make people successful are their habits, and it is discipline make the difference.", right: "What makes people successful is their habits, and it is discipline that makes the difference.", why: "A What-clause takes a singular verb (What makes … is …); an it-cleft needs that or who before the second verb." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. The correct emphatic form",
        instruction: "Choose the correct option.",
        items: [
          { q: "Seldom ___ such a clear link between sleep and memory.", options: ["researchers have found", "have researchers found", "researchers found"], answer: 1 },
          { q: "Not until the results were published ___ how weak the effect was.", options: ["did anyone realise", "anyone realised", "anyone did realise"], answer: 0 },
          { q: "___ her patience that impressed the interviewers.", options: ["What was", "It was", "That was"], answer: 1 },
          { q: "So ___ that nobody noticed the time.", options: ["absorbing the task was", "the task was absorbing", "absorbing was the task"], answer: 2 },
          { q: "___ he finish the marathon, but he also raised money for charity.", options: ["Not only did", "Not only", "Not only he did"], answer: 0 },
          { q: "What motivates most students ___ the chance to choose their own topic.", options: ["are", "is", "being"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Rewrite for emphasis",
        instruction: "Complete the second sentence so that it means the same as the first. Use two to four words.",
        items: [
          "I have rarely met anyone so calm under pressure. → Rarely [[have I met]] anyone so calm under pressure.",
          "We understood the problem only after we interviewed the students. → Only after we interviewed the students [[did we understand]] the problem.",
          "Her honesty impressed me most. → What impressed me most [[was her honesty]].",
          "The routine, not the reward, changed his behaviour. → It was the routine, not the reward, [[that changed|which changed]] his behaviour.",
          "The effect was so small that it could have been chance. → So small [[was the effect]] that it could have been chance.",
          "He did not realise how much the course would change him. → Little [[did he realise]] how much the course would change him.",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's sentences",
        instruction: "These sentences come from Band 7.5–8 essays and Speaking answers. Each has one mistake with inversion or a cleft sentence. Write the correct sentence.",
        items: [
          { q: "Never I have seen my grandfather lose his temper.", answer: "Never have I seen my grandfather lose his temper." },
          { q: "Not until I failed my first test I realised how much I needed to change.", answer: "Not until I failed my first test did I realise how much I needed to change." },
          { q: "It was my aunt encouraged me to apply for the scholarship.", answer: "It was my aunt who encouraged me to apply for the scholarship." },
          { q: "Not only schools should teach knowledge, but also they should build character.", answer: "Not only should schools teach knowledge, but they should also build character." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 3: a project on procrastination",
    context: "You will hear two psychology students, Ellie and Tom, discussing their research project on procrastination with their tutor, Dr Harris. In Part 3, listen for agreement, disagreement and changes of mind, not just facts.",
    speakers: {
      "Dr Harris": "female, British, university tutor in psychology, precise and encouraging",
      Ellie: "female, speaks with a British accent, second-year psychology student",
      Tom: "male, Australian, second-year psychology student, relaxed and direct",
    },
    script: [
      ["Dr Harris", "Come in, both of you. So, you've got the results of your procrastination survey. How did it go?"],
      ["Tom", "Better than we expected, actually. We had two hundred and fourteen responses from first-year students, which is far more than the hundred we'd aimed for."],
      ["Ellie", "Although, to be fair, most of them came in on the very last day, which is a bit ironic given the topic."],
      ["Dr Harris", "Fair enough. So what was the headline finding?"],
      ["Ellie", "Well, what surprised us most was that procrastination had very little to do with laziness. The students who said they procrastinate most were, if anything, slightly more conscientious than average on the personality scale. They cared a lot about the work. It was the fear of doing it badly that held them back."],
      ["Tom", "Which fits the idea that procrastination is about managing emotions rather than managing time. You put a task off because starting it makes you anxious, and avoiding it gives you instant relief. My brother's a good example. He's meticulous about everything, and he's the worst procrastinator I know."],
      ["Dr Harris", "That's well documented. Did you find anything on self-efficacy?"],
      ["Tom", "Yes, that turned out to be the strongest predictor. Students who didn't believe they could do a task well were far more likely to delay it. It mattered more than whether they were impulsive, which is what I'd originally predicted."],
      ["Ellie", "And intrinsic motivation came through as well. Students who'd chosen their degree because they found the subject interesting procrastinated much less than those who'd chosen it to please their parents or for job prospects."],
      ["Dr Harris", "Be careful how you phrase that in the report, though. You can't say that intrinsic motivation reduces procrastination. All you've got is a correlation from a single survey."],
      ["Ellie", "Right. So, is associated with, not reduces."],
      ["Dr Harris", "Exactly. Now, the interventions section."],
      ["Tom", "We looked at three. The first was deadline-setting: breaking a big assignment into smaller pieces, each with its own deadline. The research suggests it works, but only if somebody else sets the deadlines. Self-imposed ones tend to drift."],
      ["Ellie", "The second is what's called an implementation intention. So instead of I'll work on my essay this week, you say On Tuesday at nine, in the library, I'll write the introduction. It sounds trivial, but the effect is surprisingly strong."],
      ["Dr Harris", "And the third?"],
      ["Tom", "Self-compassion. Students who forgave themselves for putting off revision for one exam were less likely to do the same before the next one. I found that hard to believe at first. I'd assumed that being hard on yourself would make you try harder."],
      ["Ellie", "Whereas actually guilt just feeds the anxiety, and the anxiety feeds the avoidance."],
      ["Dr Harris", "Good. And the students who seem unflappable before exams aren't necessarily less anxious, by the way. They've simply learned to start anyway. So, which of the three will you recommend to the university?"],
      ["Ellie", "We disagree a bit there. I'd recommend implementation intentions, because they cost nothing and students can learn them in a single workshop."],
      ["Tom", "I'd go for deadlines set by tutors. Ingrained habits don't change after one workshop, in my view, and a lot of students are susceptible to leaving everything until the last week unless the structure stops them."],
      ["Dr Harris", "Then why not present both and let the evidence speak? Your own data shows that for some students the problem is emotional and for others it's structural. What helps is contingent on the student, and different temperaments may need different kinds of support."],
      ["Tom", "That's fair. We could frame the recommendations that way."],
      ["Dr Harris", "One more thing. Your literature review leans heavily on studies of delayed gratification in young children. I'd cut most of that. It's interesting, but it isn't really about university students, and it takes up nearly a third of the section."],
      ["Ellie", "OK. We'll trim it to a single paragraph."],
      ["Dr Harris", "And the deadline for the full draft is the twentieth, not the twenty-seventh, as it says on the old handout."],
      ["Tom", "The twentieth. Right. Well, we'll do our best not to procrastinate."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction: "Choose the correct letter, A, B or C. In Part 3 the right answer is often what the speakers finally agree on, not the first thing they say.",
        items: [
          { q: "How many responses did the students receive?", options: ["100", "214", "240"], answer: 1 },
          { q: "When did most of the responses arrive?", options: ["in the first week", "after a reminder from the tutor", "on the last day"], answer: 2 },
          { q: "What surprised the students most about their results?", options: ["the number of students who replied", "that the worst procrastinators were not lazy", "that few students admitted to procrastinating"], answer: 1 },
          { q: "Which factor was most strongly linked to procrastination?", options: ["being impulsive", "the reason for choosing a degree", "a low belief in one's own ability"], answer: 2 },
          { q: "What does Dr Harris warn the students about?", options: ["claiming a cause from correlational data", "the small size of their sample", "the wording of their survey questions"], answer: 0 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Matching",
        instruction: "What comment is made about each intervention? Choose the correct letter, A–E. There are more options than you need.",
        items: [
          { q: "deadline-setting", options: ["works only if others set the limits", "costs nothing and needs one workshop", "seemed unlikely to one student at first", "has been tested only on children", "tends to increase anxiety"], answer: 0 },
          { q: "implementation intentions", options: ["works only if others set the limits", "costs nothing and needs one workshop", "seemed unlikely to one student at first", "has been tested only on children", "tends to increase anxiety"], answer: 1 },
          { q: "self-compassion", options: ["works only if others set the limits", "costs nothing and needs one workshop", "seemed unlikely to one student at first", "has been tested only on children", "tends to increase anxiety"], answer: 2 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "What does Dr Harris suggest they do with the literature review?", options: ["add more studies of young children", "cut most of the material on delayed gratification", "move it to the end of the report"], answer: 1 },
          { q: "When is the full draft due?", options: ["the twentieth", "the twenty-seventh", "the end of the month"], answer: 0 },
        ],
      },
    ],
    pause: 11,
  },

  pron: {
    title: "Emphatic stress",
    explain: [
      "To correct, contrast or insist, stress the word that carries the new information, even a small word: I DID finish it (you think I didn't). It wasn't the REWARD, it was the ROUTINE.",
      "In a cleft sentence, the focus word gets the main stress and the rest stays low: What surprised me MOST was her CALMness. It was my UNcle who taught me that.",
      "When a sentence starts with Never, Rarely or Not only, stress that opening word and pause slightly after the inverted part. Do not stress every word: emphasis works only by contrast.",
    ],
    drill: [
      "It wasn't the REWARD | that changed him. | It was the ROUTINE.",
      "I DID read the instructions. | I just didn't UNderstand them.",
      "What surprised me MOST | was how CALM she stayed.",
      "It was my UNcle | who taught me to be patient.",
      "NEVer once | did I see him lose his temper.",
      "She's not just CAREful. | She's meTICulous.",
      "NOT only did he finish, | he finished FIRST.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where does the emphasis go?",
        instruction: "Read each answer aloud. Choose the word that should carry the strongest stress.",
        items: [
          { q: "A: You didn't revise, did you? B: I did revise. I just revised the wrong chapter.", options: ["did", "revise", "I"], answer: 0 },
          { q: "It wasn't my father who inspired me. It was my mother.", options: ["inspired", "mother", "It"], answer: 1 },
          { q: "What I admire most about her is her honesty.", options: ["admire", "her", "honesty"], answer: 2 },
          { q: "A: Was he nervous? B: Nervous? He was terrified.", options: ["terrified", "was", "He"], answer: 0 },
          { q: "Never have I met anyone so patient.", options: ["Never", "have", "met"], answer: 0 },
          { q: "It's not the task that's hard. It's starting it.", options: ["hard", "starting", "it"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Would you describe yourself as a patient person?",
      "What motivates you most when you study or work?",
      "Do you usually plan your day, or do you take things as they come?",
      "Is there a habit you would like to change? Why?",
    ],
    card: {
      cue: "Describe a person you know who has a strong character.",
      points: ["who this person is", "how you know them", "what they do that shows their character"],
      explain:
        "and explain how this person has influenced you. In your minute, choose two precise adjectives for the person (not just kind or nice) and one short story that proves each one. A Band 9 description shows character through actions and details, then reflects on it; it does not list adjectives.",
    },
    notes: [
      "uncle Khôi, Hải Phòng, ran a boat-engine repair workshop",
      "summers there from age 14: sweeping, then helping",
      "unflappable: engine fire, fishermen shouting, he just worked",
      "meticulous: labelled every bolt, notebook of every repair",
      "influence: start calmly; check details; keep a log",
    ],
    model: {
      band: "Band 9",
      text:
        "The person I'd like to describe is my uncle Khôi, my mother's elder brother, who ran a small workshop in Hải Phòng repairing engines for fishing boats. I spent most of my summers there from the age of about fourteen, at first just sweeping the floor and later actually helping with the repairs, so I got to know him very well.\n\nIf I had to sum him up in two words, I'd say unflappable and meticulous. The first one I learned in quite a dramatic way. One afternoon a boat came in with a small fire in the engine compartment, and the owner and two of his crew were shouting at each other on the quay. My uncle simply picked up the extinguisher, put the fire out, and then said, very quietly, \"Right, let's see what we've got.\" Never once in all those summers did I see him lose his temper, even with customers who, frankly, deserved it.\n\nThe meticulous side was less dramatic but just as striking. He labelled every bolt he took out of an engine, and he kept a notebook, by then about twenty years' worth, recording every repair he'd ever done: the boat, the fault and what he'd used to fix it. People used to tease him about it, but when a boat came back with the same problem years later, he could tell the owner exactly what had been replaced and when.\n\nWhat I've taken from him, I think, is less a set of skills than an attitude. When something goes wrong, my instinct now is to stop, breathe and start with what I can actually check, rather than panic. And it's probably thanks to him that I keep a log of almost everything I do at work, which my colleagues find slightly odd but which has got us out of trouble more than once. So although he'd never describe himself as a teacher, he's probably taught me more than anyone else.",
    },
    part3: [
      "Do you think personality is mainly inherited or mainly shaped by experience?",
      "Should schools try to teach qualities such as perseverance, or is that the job of families?",
      "Why do some people find it much easier than others to stay motivated?",
      "Is it fair to judge people by their self-discipline when their circumstances are so different?",
    ],
    phrases: [
      "If I had to sum him up in two words, I'd say …",
      "The first one I learned in quite a dramatic way.",
      "Never once … did I see him …",
      "… was less dramatic but just as striking.",
      "People used to tease him about it, but …",
      "What I've taken from him, I think, is less … than …",
      "my instinct now is to …",
      "it's probably thanks to him that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Two-part question",
        task: 2,
        prompt:
          "In many countries, schools are increasingly expected to teach qualities such as perseverance and self-control, rather than only academic subjects. Why is this happening? Do you think it is a positive or negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Paraphrase both questions; a qualified answer to the second", develop: ["broadly positive", "but only if schools change the conditions, not just the lessons"] },
          { role: "Body 1", idea: "Question 1: why it is happening (two causes, developed)", develop: ["employers value qualities that grades do not show", "research popularised: character seen as the key to success", "pressure on parents' time → schools fill the gap"] },
          { role: "Body 2", idea: "Question 2: why it is positive", develop: ["such qualities can be learned and help in every subject", "example: a class that plans and reviews its own projects"] },
          { role: "Body 3", idea: "The condition that keeps it positive", develop: ["danger: lessons that tell children to try harder blame the child", "predictable routines, reliable feedback, rewards that arrive"] },
          { role: "Conclusion", idea: "Answer both questions again in one or two sentences", develop: ["causes: employers + popular research", "positive, provided it is built into how schools work"] },
        ],
        model:
          "Schools in many countries are now asked to develop qualities such as perseverance and self-control alongside the traditional curriculum. This shift reflects changes in both the labour market and popular thinking about success, and I believe it is broadly positive, provided that schools change the conditions in which children learn and not merely the content of their lessons.\n\nTwo forces lie behind this trend. Employers increasingly complain that examination results reveal little about whether a graduate can persist with a difficult project or organise their own time, so they look for evidence of these qualities instead. At the same time, research on self-discipline has been widely popularised, often in simplified form, and many parents and policymakers have come to see character as the decisive factor in a child's future. With parents working longer hours, schools seem the obvious place to develop it.\n\nThe development is welcome because these qualities can genuinely be learned, and they support every subject rather than competing with them. A student who has been taught to break a large task into stages, to plan when each stage will be done and to review what went wrong is better equipped for mathematics and literature alike. In my own school, a teacher who asked us to set and check our own project deadlines achieved more in one term than years of reminders to work harder.\n\nThat contrast, however, points to the main risk. Lessons that simply urge children to try harder place the burden on the individual, and the students most likely to struggle are often those whose lives outside school are least predictable. What makes the difference is less the message than the environment: consistent routines, prompt feedback and promises that are kept.\n\nIn short, schools are being asked to teach character because employers and the wider public now value it highly. This is a positive change, but only if perseverance is built into the way schools operate rather than delivered as a lecture.",
        trap:
          "A two-part question contains two different questions, and each needs a full answer. Many Band 7–8 essays spend three paragraphs on the causes and add one sentence of opinion at the end. Give each question its own developed paragraph, answer the second one directly (positive / negative, and why), and repeat both answers briefly in the conclusion.",
      },
      {
        label: "Writing Task 1 · Table",
        task: 1,
        prompt:
          "The table below shows the main reasons that first-year and final-year students at one university gave for delaying important work (practice data, percentage of students in each group). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Main reason for delaying important work (% of students)",
          head: ["Reason", "First-year students", "Final-year students"],
          rows: [
            ["Fear of doing badly", "38", "24"],
            ["Task seems boring", "21", "29"],
            ["Unclear instructions", "17", "9"],
            ["Too many other commitments", "14", "31"],
            ["Other reasons", "10", "7"],
          ],
        },
        target: "180–200 words (at least 150 in the test)",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; first-years delay mainly from anxiety and uncertainty, final-years from competing commitments and boredom", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "First-year students", develop: ["fear 38 (largest), boring 21, unclear 17", "commitments only 14"] },
          { role: "Body 2", idea: "Final-year students, compared", develop: ["commitments 31 (more than double), boring 29", "fear down to 24, unclear down to 9; other 10 → 7"] },
        ],
        model:
          "The table compares the main reasons given by first-year and final-year students at one university for putting off important work, expressed as a percentage of each group.\n\nOverall, the two groups delayed work for quite different reasons. Among first-year students, anxiety and uncertainty were the dominant causes, whereas final-year students were held back mainly by competing commitments and a lack of interest.\n\nFear of doing badly was by far the most common reason among first-year students, cited by 38%, followed by the feeling that a task was boring, at 21%. A further 17% blamed unclear instructions, while only 14% said that other commitments were the main obstacle.\n\nThe picture for final-year students was almost reversed. The most frequent explanation was having too many other commitments, at 31%, more than double the first-year figure, and boredom rose to 29%. In contrast, the proportion who were afraid of doing badly fell to 24%, and the share who found instructions unclear dropped to 9%, roughly half the first-year level. Other reasons accounted for a small minority in both groups: 10% of first-year and 7% of final-year students.",
      },
    ],
  },

  study: {
    grammar: [
      ["Rarely / Seldom + auxiliary + subject", "Rarely has a single idea in psychology travelled as far beyond the laboratory", "formal emphasis on how unusual something is"],
      ["Only when + clause + inverted main clause", "Only when researchers began to ask why children stopped, rather than merely when, did the limitations of the original interpretation become clear", "stresses the moment of change"],
      ["Not only + inversion …, but … also", "Not only do such changes improve average performance, but they also narrow the gap", "adds a second, stronger point"],
      ["What-cleft for focus", "What she measured was not whether they succeeded but how long they persisted", "puts the focus on the contrast"],
    ],
    vocab: [
      ["disposition", "a natural tendency to behave in a certain way"],
      ["perseverance", "continued effort despite difficulty"],
      ["propensity", "a natural tendency"],
      ["conscientious", "careful to do work well"],
      ["self-efficacy", "belief in your own ability to succeed"],
      ["ingrained", "firmly fixed and hard to change"],
      ["unflappable", "calm in difficult situations"],
      ["meticulous", "very careful about details"],
    ],
    phrases: [
      "in the first place",
      "a reasonable response to circumstances",
      "Seen in this light",
      "the balance of explanation",
      "lose his temper",
      "sum him up",
      "got us out of trouble",
      "place the burden on the individual",
    ],
    sentences: [
      "It is not the children who are deficient, Brooks argues, but the assumption that the laboratory is a neutral setting.",
      "Seldom do they rely on willpower in the moment.",
      "What makes the difference is less the message than the environment: consistent routines, prompt feedback and promises that are kept.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "Rarely [[has]] a single study been quoted so often.",
        "Only when the tutor explained the task [[did]] the students start working.",
        "Not only [[does]] the scheme save money, but it also improves morale.",
        "It was the routine, not the reward, [[that|which]] changed her behaviour.",
        "[[What]] impressed me most was his patience.",
        "Students with low self-[[efficacy]] tend to delay difficult tasks.",
        "Her [[meticulous]] notes covered every detail of the experiment.",
        "Old habits are [[ingrained]] and take months to change.",
        "Your place on the course is [[contingent]] on passing the entrance test.",
        "He has a [[propensity]] to take on more work than he can manage.",
      ],
    },
  ],

  vnTip:
    "Đảo ngữ và câu chẻ chỉ ghi điểm khi đúng và đúng chỗ. Lỗi hay gặp ở thí sinh Việt Nam band 7.5–8: quên đảo trợ động từ ở mệnh đề chính sau Only when / Not until (đúng: Only when I left home did I realise…), viết Not only it… mà thiếu does, và quên that/who trong câu chẻ It was… that. Đừng nhồi đảo ngữ vào mọi đoạn: một hoặc hai câu trong bài viết là đủ, còn khi nói thì câu chẻ (What surprised me most was…) tự nhiên hơn đảo ngữ. Khi nói, tiếng Việt có thanh điệu nên ta hay nhấn đều mọi âm tiết; trong tiếng Anh, hãy dồn trọng âm vào đúng một từ mang ý tương phản.",
};
