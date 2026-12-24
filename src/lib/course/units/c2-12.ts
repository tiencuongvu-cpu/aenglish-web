/** C2 Unit 12, "Leading well". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C2_12: CourseUnit = {
  level: "C2",
  no: 12,
  code: "C2-12",
  title: "Leading well",
  theme: "Leadership",
  topic: "work",
  ielts: "Mock test: C2 Proficiency Writing (essay and article, timed) and Speaking (all parts), with C2 Proficiency Reading (Parts 5 and 7) and Listening (Parts 2 and 3)",
  goals: [
    "read a long argumentative text under test conditions and answer Band 8–9 questions",
    "edit your own writing for accuracy, concision, parallel structure and register",
    "follow an academic discussion between three speakers (C2 Proficiency Listening Part 3)",
    "speak fluently for two minutes, correcting yourself smoothly when you need to",
    "discuss leadership and power in depth in a full C2 Proficiency Speaking test",
    "write a full C2 Proficiency Writing paper, an essay and an article, in 1 hour 30 minutes and check it in the last five minutes",
  ],

  warmup: {
    intro: "Discuss these questions with a partner. Then compare your answers with another pair.",
    questions: [
      "Think of someone you would happily follow. What exactly do they do that makes you trust them?",
      "Are good leaders born, or can leadership be learned?",
      "Have you ever been in charge of a group? What was harder than you expected?",
    ],
  },

  reading: {
    title: "The quiet authority",
    lead: "We tend to picture great leaders as bold, confident and impossible to ignore. The evidence suggests that the qualities which matter most are rather less dramatic.",
    paras: [
      "Ask a room of people to name a great leader, and most will choose someone famous: a founder, a general, a head of state. The answers tend to have something in common. They describe people who were highly visible, who made bold decisions and who, in the popular imagination at least, imposed their will on events. This image of leadership is so familiar that it rarely occurs to us to question it. Yet a growing body of research suggests that it is, at best, a partial picture, and that the qualities which make someone stand out in a crowd are not necessarily those that make a group of people work well together.",
      "Consider the persistent belief that leaders should be confident. Confidence is undeniably attractive. In experiments in which groups of strangers are asked to solve problems together, the members who speak first and most assertively are frequently chosen as leaders, regardless of whether their contributions are correct. The difficulty is that confidence and competence are only loosely related. A team that selects its leader on the basis of how certain they sound may find itself following someone who is simply more comfortable with being wrong in public than their colleagues are. Quieter members, meanwhile, may hold back ideas that would have improved the outcome, simply because the conversation has already been claimed by someone louder.",
      "What, then, distinguishes the leaders of effective teams? One answer, which has gained considerable influence over the past two decades, centres on what researchers call psychological safety: the shared belief that members of a team can admit mistakes, ask naive questions and challenge decisions without being humiliated or punished. Teams in which this belief is strong tend to report more errors than other teams, not because they make more, but because they are willing to talk about them. Problems that are discussed early can usually be corrected cheaply; problems that are concealed tend to grow. Psychological safety is not the same as comfort, however. The most effective teams in these studies also set demanding standards; what distinguishes them is that people feel able to say when those standards are not being met.",
      "Creating such an atmosphere depends heavily on the person at the top. When the principal of a secondary school in Hải Phòng introduced a weekly meeting at which teachers were invited to describe a lesson that had gone badly, the first few sessions were met with uneasy silence. It was only after she described, in some detail, a lesson of her own that had failed that her colleagues began to contribute. Within a year, she says, the meeting had become the most useful hour of the week. \"I could have ordered people to be honest,\" she reflects. \"It would not have worked. They needed to see that honesty was safe.\"",
      "Power itself complicates matters. A number of studies have found that people who are placed in positions of authority, even temporarily and in artificial settings, become less attentive to the perspectives of others. They interrupt more, take a larger share of common resources and are worse at judging how other people feel. Whatever its precise cause, the effect suggests that good leadership may involve deliberately counteracting the natural consequences of being in charge: seeking out dissenting views, asking rather than telling, and remaining open to the possibility of being mistaken.",
      "This is not to say that leaders should never be decisive. In a genuine emergency, when there is no time for discussion, a clear instruction may be exactly what a team needs, and hesitation can be disastrous. The skill lies in recognising which kind of situation one is in. Leaders who consult endlessly when speed is essential are as ineffective as those who issue commands when the problem is complex, uncertain and better understood by the people closest to it. A hospital surgeon who invites discussion during a routine planning meeting may, an hour later in the operating theatre, quite rightly expect instructions to be followed at once. Flexibility, rather than any single style, appears to be the defining characteristic of those who lead well over long periods.",
      "There is, finally, the question of what leadership is for. The more visible model tends to judge leaders by what they achieve personally. An alternative view, sometimes described as servant leadership, judges them instead by what the people they lead become: whether they grow in skill and confidence, whether they are prepared to take responsibility themselves, and whether the organisation can function well when the leader is absent. On this view, a leader who makes themselves indispensable has, in an important sense, failed, however impressive their personal record may appear. By that measure, the most successful leader may be one whose departure is barely noticed, because the team carries on exactly as before.",
      "None of this makes leadership any easier. Listening carefully, admitting error and sharing credit all demand a degree of self-control that the trappings of power tend to erode. They also produce results that are slower to appear and harder to photograph than a bold announcement, which may explain why they are so seldom celebrated. But the evidence suggests that these quieter qualities can be learned, and that they matter more than the charisma we instinctively look for. The next time we are asked to name a great leader, it might be worth thinking less about who commanded the most attention, and more about who made the people around them better.",
    ],
    words: 0,
    tasks: [
      {
        kind: "match",
        title: "C2 Proficiency Reading Part 7: Multiple matching",
        instruction: "For questions 1–8, choose from the paragraphs (A–H). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        items: [
          {
            q: "In which paragraph does the writer describe the kind of people most often named as great leaders?",
            answer: 0,
          },
          {
            q: "report that confident speakers are often chosen to lead groups?",
            answer: 1,
          },
          {
            q: "define a shared belief that team members can safely admit mistakes?",
            answer: 2,
          },
          {
            q: "describe a school leader inviting teachers to discuss lessons that went badly?",
            answer: 3,
          },
          {
            q: "report that having power can make people pay less attention to others?",
            answer: 4,
          },
          {
            q: "accept that clear orders are sometimes what a team needs?",
            answer: 5,
          },
          {
            q: "describe a view that judges leaders by what their teams achieve?",
            answer: 6,
          },
          {
            q: "admit that the approach described produces results slowly?",
            answer: 7,
          },
        ],
      },
      {
        kind: "choice",
        title: "C2 Proficiency Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          {
            q: "Why did the teachers in Hải Phòng eventually begin to contribute?",
            options: ["The principal made attendance at the meeting compulsory.", "The principal described one of her own unsuccessful lessons.", "The meetings were moved to a more convenient time.", "Teachers were offered extra pay for taking part."],
            answer: 1,
          },
          {
            q: "What does the writer say about the effect of power in paragraph E?",
            options: ["Its cause is fully understood by researchers.", "It only appears in artificial experiments.", "It tends to make people less aware of others' points of view.", "It disappears once a person leaves the role."],
            answer: 2,
          },
          {
            q: "According to paragraph G, servant leadership judges a leader mainly by",
            options: ["the development of the people they lead.", "how much the leader achieves personally.", "how long the leader stays in the organisation.", "how popular the leader is with senior managers."],
            answer: 0,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "In experiments, people who speak first and most [[assertively]] are often chosen as leaders.",
          "Researchers use the term [[psychological safety]] for the belief that team members can admit mistakes without fear.",
          "Problems that are discussed early can usually be corrected [[cheaply]].",
          "The self-control that good leadership demands tends to be eroded by the [[trappings]] of power.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["assertively", "adv", "in a confident, forceful way that makes others notice you", "She stated her case assertively but politely."],
      ["competence", "noun", "the ability to do something well", "Nobody doubted his technical competence, only his patience."],
      ["humiliate", "verb", "make someone feel ashamed and foolish in front of others", "A good manager never humiliates staff in a meeting."],
      ["conceal", "verb", "hide something or keep it secret", "The report concealed the true cost of the project."],
      ["dissenting", "adj", "disagreeing with the official or majority view", "The committee recorded one dissenting opinion."],
      ["counteract", "verb", "reduce or prevent the effect of something", "Regular breaks can counteract the effects of long hours at a screen."],
      ["decisive", "adj", "able to make decisions quickly and firmly", "In a crisis, a decisive response can save lives."],
      ["consult", "verb", "ask someone for their opinion before you decide", "The director consulted the whole team before changing the timetable."],
      ["charisma", "noun", "a strong personal quality that attracts and impresses people", "Her charisma filled the room, but her plans were vague."],
      ["erode", "verb", "gradually weaken or destroy something", "Repeated broken promises eroded the staff's trust."],
      ["credit", "noun", "praise or approval for something you have done", "He always gives his team the credit for their success."],
      ["flexibility", "noun", "the ability to change easily to suit new conditions", "The new manager's flexibility made the merger much smoother."],
      ["delegate", "verb", "give part of your work or responsibility to someone else", "Good leaders delegate tasks according to people's strengths."],
      ["accountability", "noun", "being responsible for your decisions and willing to explain them", "The new rules increase the accountability of public officials."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "A manager who tries to do everything alone and never learns to [[delegate]] will soon be exhausted.",
          "Staff lose confidence in a leader who [[conceals]] bad news from them.",
          "Constant criticism gradually [[erodes]] people's motivation.",
          "She was praised for her [[decisive]] action during the flood.",
          "The team leader took the blame for the failure but gave others the [[credit]] for the success.",
          "There is a growing demand for [[accountability]] in how public money is spent.",
        ],
      },
    ],
  },

  grammar: {
    title: "Editing for accuracy and style",
    notice:
      "Look at these sentences from the text. In each one, find the feature named in brackets: the qualities which make someone stand out in a crowd are not necessarily those that make a group of people work well together (a long subject that agrees with its verb) / seeking out dissenting views, asking rather than telling, and remaining open to the possibility of being mistaken (three parallel forms) / Problems that are discussed early can usually be corrected cheaply; problems that are concealed tend to grow. (a semicolon joining two balanced clauses)",
    rules: [
      ["Accuracy 1: make the verb agree with the head noun, however long the subject", "the qualities which make someone stand out in a crowd are not necessarily those", "find the head noun (qualities), ignore the words after it, then check the verb (are)"],
      ["Accuracy 2: join clauses correctly; never with a comma alone", "Problems that are discussed early can usually be corrected cheaply; problems that are concealed tend to grow.", "use a full stop, a semicolon, or a conjunction (and, but, because); a comma alone is a comma splice"],
      ["Style 1: keep lists parallel", "seeking out dissenting views, asking rather than telling, and remaining open to the possibility of being mistaken", "all three items use the same form (-ing); mixing forms sounds careless"],
      ["Style 2: cut empty words and weak noun phrases", "Confidence is undeniably attractive.", "not It is a fact that confidence is something that is attractive; say it once, directly"],
      ["Style 3: keep the register formal and consistent in writing", "A number of studies have found", "not a lot of studies have found out; avoid contractions, phrasal verbs that have formal equivalents, and spoken fillers"],
    ],
    signals: {
      head: ["Check", "Ask yourself"],
      rows: [
        ["Agreement", "What is the head noun? Singular or plural?"],
        ["Sentence boundaries", "Two full clauses with only a comma between them?"],
        ["Articles and plurals", "Countable noun with no a, the or -s?"],
        ["Parallelism", "Do the items in my list have the same form?"],
        ["Concision", "Can I say this in fewer words without losing meaning?"],
        ["Register", "Would this sound right in an academic article?"],
      ],
    },
    trap: [
      { wrong: "Having worked in the company for twenty years, the new manager was not trusted by the staff.", right: "Although she had worked in the company for twenty years, the new manager was not trusted by the staff.", why: "A dangling modifier: the opening phrase must describe the subject. Here it seems to say that the staff had worked there for twenty years, or it is unclear who did." },
      { wrong: "Leaders must listen carefully, they must also be decisive.", right: "Leaders must listen carefully, but they must also be decisive.", why: "A comma splice: two full clauses need a conjunction, a semicolon or a full stop." },
      { wrong: "The success of the projects depend on clear communication.", right: "The success of the projects depends on clear communication.", why: "The head noun is success (singular), not projects." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. The best edit",
        instruction: "Choose the version that is accurate and stylistically best for academic writing.",
        items: [
          { q: "Which is best?", options: ["A lot of leaders don't listen to their staff.", "Many leaders fail to listen to their staff.", "Many leaders, they do not listen to staff."], answer: 1 },
          { q: "Which is best?", options: ["Good leaders are honest, listen carefully and they share credit.", "Good leaders are honest, listening carefully and share credit.", "Good leaders are honest, listen carefully and share credit."], answer: 2 },
          { q: "Which is best?", options: ["The number of women in senior roles has risen sharply.", "The number of women in senior roles have risen sharply.", "The number of women in senior role has risen sharply."], answer: 0 },
          { q: "Which is best?", options: ["It is clear that it is important that leaders should be flexible.", "Leaders clearly need to be flexible.", "Leaders, it is clear, need to be being flexible."], answer: 1 },
          { q: "Which is best?", options: ["Power can change people, this is why checks are needed.", "Power can change people, which is why checks are needed.", "Power can change people which is why, checks are needed."], answer: 1 },
          { q: "Which is best?", options: ["After reading the report, the decision seemed obvious.", "After the report reading, the decision was obvious.", "After reading the report, the board found the decision obvious."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Accuracy check",
        instruction: "Correct the verb or add the missing word. Write one word in each gap.",
        items: [
          "One of the main reasons for the team's success [[is]] the leader's honesty. (is / are)",
          "Neither the director nor the managers [[were]] willing to comment. (was / were)",
          "Leadership is [[a]] skill that can be learned.",
          "[[The]] principal of the school introduced a weekly meeting.",
          "Every one of the volunteers [[has]] completed the training. (has / have)",
        ],
      },
      {
        kind: "open",
        title: "C. Edit the sentence",
        instruction: "Rewrite each sentence so that it is accurate, concise and formal. Keep the meaning.",
        items: [
          { q: "In my opinion I think that leaders should be people who are able to listen to other people.", answer: "In my view, leaders should be able to listen to others." },
          { q: "There are many leaders, they get a lot of power and then they stop caring about workers.", answer: "Many leaders who gain considerable power stop paying attention to their staff." },
          { q: "The company grew fast, made big profits and it was expanding into three new countries.", answer: "The company grew rapidly, made substantial profits and expanded into three new countries." },
          { q: "Being a good leader, the staff respected her a lot.", answer: "Because she was a good leader, the staff respected her greatly." },
        ],
      },
    ],
  },

  listening: {
    title: "A project on leadership: tutorial discussion",
    context: "You will hear two students, Harry and Clara, discussing their research project on leadership with their tutor, Dr Wells.",
    speakers: {
      "Dr Wells": "female, British, university tutor, warm but probing",
      Harry: "male, Vietnamese, postgraduate student, thoughtful",
      Clara: "female, Canadian, postgraduate student, energetic",
    },
    script: [
      ["Dr Wells", "Right, so you've finished your interviews. How many managers did you speak to in the end?"],
      ["Harry", "Twenty-four altogether. We were aiming for thirty, but six cancelled at the last minute. Half of them were in manufacturing and half in education. Most of the interviews were done in person, but we had to do about a third of them by video call."],
      ["Dr Wells", "Did that seem to affect the answers at all?"],
      ["Clara", "Not that we could tell. If anything, some people were more relaxed on video, because they were sitting in their own offices."],
      ["Dr Wells", "That's still a respectable sample. And what stood out?"],
      ["Clara", "The thing that surprised us most was how many of them talked about mistakes. We asked a fairly general question, something like, what's the hardest part of your job, and more than two thirds brought up the problem of getting staff to admit when something had gone wrong."],
      ["Harry", "And several of them said, quite openly, that they themselves had made it worse at first. One factory manager told us that, in his first year, he used to criticise people in front of the whole team. He thought he was being decisive. In fact, people just stopped reporting problems. He only realised when a small fault on one machine turned into a breakdown that stopped the whole line for two days."],
      ["Dr Wells", "Interesting. Did you find a difference between the two sectors?"],
      ["Clara", "Not as much as we expected. We'd assumed that the school leaders would be more collaborative, but actually the biggest difference wasn't the sector, it was how long people had been in the job. The managers with more than ten years' experience were much more likely to say that they delegate important decisions."],
      ["Dr Wells", "Hmm. I'd be a little cautious there. With twenty-four people, you can't really separate experience from other factors, such as the size of the organisation. I'd present that as a pattern worth investigating, not as a finding."],
      ["Harry", "That's fair. We could say it's consistent with the literature, but that our sample is too small to confirm it."],
      ["Dr Wells", "Exactly. Now, what about accountability? Your proposal said you'd look at how leaders explain their decisions."],
      ["Clara", "Yes, that turned out to be the hardest section to analyse. Everyone said accountability was important, but when we asked for examples, the answers were very vague. Only five of the twenty-four could describe a specific occasion when they'd explained a decision they'd got wrong."],
      ["Harry", "So we're thinking of making that the focus of our discussion chapter. The gap between what leaders say they value and what they can actually describe doing."],
      ["Dr Wells", "I think that's the most original part of your project, so yes, I'd give it more space. But you'll need to be careful about how you word it. You don't want to imply that the other nineteen were being dishonest. It may simply be that they found the question difficult to answer on the spot."],
      ["Clara", "Good point. We could send a short follow-up email to the ones who agreed to be contacted again."],
      ["Dr Wells", "That would strengthen it considerably. When's your draft due?"],
      ["Harry", "The fourteenth of March. We're planning to send you the discussion chapter at least a week before that."],
      ["Dr Wells", "Good. And please, keep the methodology chapter short. Examiners want to see what you found, not a list of every decision you made."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "What surprised the students most in their interviews?", options: ["how many managers mentioned the difficulty of getting staff to admit mistakes", "how many managers refused to be interviewed", "how little the managers knew about leadership research", "how young most of the managers were"], answer: 0 },
          { q: "What does Dr Wells advise about the link between experience and delegation?", options: ["They should remove it from the project.", "They should present it as a pattern rather than a finding.", "They should interview more teachers to prove it.", "They should move it to the introduction."], answer: 1 },
          { q: "Why does Dr Wells warn the students about the wording of their discussion?", options: ["It is too informal for an academic project.", "It repeats ideas from the literature review.", "It could suggest that some managers were not honest.", "It is longer than the word limit allows."], answer: 2 },
          { q: "What does Dr Wells say about the methodology chapter?", options: ["It should be kept short.", "It needs more detail on each decision.", "It should come after the discussion.", "It can be combined with the literature review."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "The students interviewed [[24|twenty-four]] managers.",
          "The managers worked in manufacturing and [[education]].",
          "One factory manager's early mistake was criticising people in front of the whole [[team]].",
          "The biggest difference was how [[long]] people had been in the job.",
          "Only [[5|five]] managers could describe explaining a decision that turned out to be wrong.",
          "The draft is due on [[14 March|14th March|fourteenth of March|the fourteenth of March]].",
        ],
      },
    ],
  },

  pron: {
    title: "Final fluency check",
    explain: [
      "At C2 level, examiners listen for speech that flows: pauses come at natural boundaries (between ideas), not in the middle of a phrase while you search for a word.",
      "Everyone makes slips. Correct them smoothly and briefly, with or rather, I mean or sorry, and carry on. Do not stop, sigh or start the whole sentence again.",
      "If you need a moment to think, use a short natural phrase (That's an interesting question. / Let me think about that for a second.) once, not a long string of ums.",
    ],
    drill: [
      "She was decisive, | or rather, | she knew when to be decisive.",
      "He'd worked there for ten, | sorry, | twelve years.",
      "That's an interesting question. | I suppose the honest answer | is that it depends.",
      "What made her different | was that she listened, | and I mean really listened.",
      "The team grew in confidence, | took on more responsibility | and eventually ran the project themselves.",
      "If I'm honest, | I underestimated how hard it would be.",
      "Looking back, | I'd say the most important thing | was trust.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which sounds most fluent?",
        instruction: "Choose the response that would sound most fluent and natural to an examiner.",
        items: [
          { q: "Correcting a wrong number", options: ["It was in 2019, or rather 2020, just before the pandemic.", "It was in 2019 … no … wait … it was … 2020, sorry, let me start again, it was in 2020.", "It was in 2019, 2020, 2021, around then."], answer: 0 },
          { q: "Buying thinking time in Part 3", options: ["Um … um … er … well … um …", "That's a difficult one. I suppose it depends on the size of the organisation.", "I don't know. Next question, please."], answer: 1 },
          { q: "Where should the pause go? \"The best leader I know is my former coach.\"", options: ["The best | leader I know is my former coach.", "The best leader I | know is my former coach.", "The best leader I know | is my former coach."], answer: 2 },
          { q: "Correcting a grammar slip", options: ["She have, has, has always been fair, sorry, she has.", "She have always been fair.", "She has, she's always been fair to everyone."], answer: 2 },
          { q: "Linking ideas fluently", options: ["He listened. He was fair. He was patient. That's it.", "He listened, he was fair, and above all, he was patient.", "He listened and, um, fair, and, um, patient also."], answer: 1 },
          { q: "Ending a long turn", options: ["So, yes, that's why I'd say she's the best leader I've ever worked with.", "Finish.", "That's all I can say, I have no more ideas."], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C2 Proficiency",
    part1: [
      "Do you prefer working alone or in a team?",
      "Have you ever been the leader of a group?",
      "What makes a good teacher, in your opinion?",
      "Do you think you would make a good manager? Why or why not?",
    ],
    pictures: [
      "A team captain is talking to her players in a huddle during a tense moment in a basketball match.",
      "A manager is listening carefully as a junior employee presents an idea in a meeting.",
      "A head teacher is greeting students at the school gate in the rain.",
      "A politician is speaking at a crowded press conference with cameras flashing.",
      "A community leader is organising neighbours to clean up a street after a flood.",
    ],
    collab: {
      first: "What qualities might these leaders need in these situations?",
      task: "Now look at all the pictures. Imagine that a company is designing a leadership course for new managers, and these pictures show situations it might use for discussion.",
      question: "Talk together about what each situation reveals about good leadership.",
      decide: "decide which situation would teach new managers the most valuable lesson.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "Are good leaders born or made?",
      ideas: ["personality", "experience", "training"],
      partner: "Would you like to be a leader? Why or why not?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "I'd say good leaders are mostly made, although personality obviously gives some people a head start, and it's worth being precise about what that head start actually consists of.\n\nPersonality is where the “born” argument is strongest. Some people are naturally confident and comfortable speaking in front of others, so they tend to be noticed and given responsibility early. The trouble is that confidence is easily mistaken for competence. Many of the most effective leaders I've come across were never the loudest person in the room. What they had instead was the ability to listen, to admit when they were wrong and to make other people feel that their contribution mattered.\n\nThose qualities are largely learned through experience, often through making mistakes. A new manager who handles a conflict badly, and reflects honestly on why, is likely to handle the next one far better. In that sense, leadership is less a fixed trait than a set of judgements that improve with practice, provided the person is willing to learn from what goes wrong.\n\nTraining can speed this process up, although it has its limits. A course can teach someone how to run a meeting or give feedback, but it can't make them care about the people they're responsible for. That has to come from the person themselves.\n\nSo, all things considered, I'd argue that personality may open the door, but it's experience, reflection and a genuine interest in other people that determine whether someone becomes a leader others actually want to follow.",
    },
    part4: [
      "Are good leaders born or made?",
      "Should leaders in politics and business be held to higher moral standards than ordinary people?",
      "How might the qualities needed in a leader change in the future?",
    ],
    phrases: [
      "it's worth being precise about …",
      "confidence is easily mistaken for competence",
      "… were never the loudest person in the room",
      "less a fixed trait than a set of judgements",
      "provided the person is willing to …",
      "personality may open the door, but …",
      "Let's look at it from another angle.",
      "So, on balance, would you say …?",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing mock · C2 Proficiency Part 1 (essay, 1 hour 30 minutes for both parts)",
        task: 2,
        prompt:
          "In the exam you have 1 hour 30 minutes for both parts. Allow about 45 minutes for this task.\n\nRead the two texts below on leadership.",
        texts: [
          {
            title: "The natural leader",
            text: "Watch any group of children at play and leaders emerge within minutes. They are not chosen; they simply take charge, and the others follow. Studies of identical twins suggest that traits associated with leadership, such as confidence, energy and a willingness to take risks, are partly inherited. Training programmes can polish a manager's presentation skills, but they cannot give someone the presence that makes people want to follow them. Organisations would save a great deal of money by identifying those with natural ability early, rather than trying to create leaders from unpromising material.",
          },
          {
            title: "Leadership as a craft",
            text: "The idea of the natural leader is appealing but misleading. The qualities that make someone stand out in a playground, such as dominance and self-assurance, are not the qualities that make teams succeed over time. Effective leaders listen, explain decisions, admit mistakes and develop the people around them, and these are skills that can be observed, practised and improved. Organisations that promote only the most confident candidates often end up with leaders who are impressive in meetings and disastrous in practice.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "Born or made?", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["leaders emerge early; heritable traits; select, don't train", "confuses emergence with effectiveness"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["playground traits mislead; listening, explaining are skills", "more convincing; little evidence offered"] },
          { role: "Own view", idea: "Select for willingness to learn, then develop", develop: [] },
        ],
        model:
          "The debate over whether leaders are born or made has obvious practical consequences, since it determines whether organisations invest in selecting leaders or in developing them. The two texts come down on opposite sides.\n\nThe first writer argues that leadership is evident from childhood, when some individuals instinctively assume control of a group, and cites twin research indicating that characteristics such as confidence and appetite for risk are partly hereditary. Since training can refine technique but not instil the personal presence that inspires others, the text recommends that organisations identify naturally gifted individuals early. This argument has some intuitive appeal, but it rests on a questionable assumption: that the person who takes charge most readily is the one who leads most effectively.\n\nThe second text challenges exactly this assumption. It distinguishes between the assertiveness that attracts attention and the qualities that sustain a team's performance, namely listening, explaining, acknowledging errors and developing others, all of which, the writer argues, can be learned. It warns that promoting the most self-assured candidates can produce leaders who perform well in public but poorly in reality. I find this the more persuasive account, although the text offers no evidence of its own to match the research cited in the first.\n\nIn my view, both texts identify something real, but the second draws the more useful conclusion. Confidence may be partly inherited, yet it is only loosely related to good leadership. Organisations would do better to select people who show a willingness to learn and to take responsibility, and then invest seriously in developing the skills that the second text describes.",
        trap: "In the exam, leave five minutes to edit. Check one thing at a time: verb forms, then articles and prepositions, then repetition of the texts' own words.",
      },
      {
        label: "Writing mock · C2 Proficiency Part 2 (article, 1 hour 30 minutes for both parts)",
        task: 2,
        prompt:
          "Allow about 45 minutes for this task, as in the exam.\n\nA professional magazine is publishing a series called “The best boss I ever had”. Readers are invited to write an article about a person who led them well, at work, at school or in a club. Your article should describe the person and a situation in which their leadership made a difference, and reflect on what this taught you about leading others.\n\nWrite your article.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Title and hook", idea: "Quiet, not charismatic", develop: [] },
          { role: "The person", idea: "First impression", develop: [] },
          { role: "The situation", idea: "A mistake and how she handled it", develop: [] },
          { role: "What I learned", idea: "Accountability, credit, listening", develop: [] },
        ],
        model:
          "The manager who took the blame\n\nWhen I joined a small marketing agency as a graduate, my first impression of the head of our team, Ms Holmes, was that she was oddly unremarkable. She rarely spoke first in meetings, never raised her voice and seemed to spend most of her time asking questions. It took me several months, and one disastrous mistake, to understand that this was exactly what made her so good.\n\nThe mistake was mine. Rushing to meet a deadline, I sent a client a campaign proposal containing figures from a different client's project. The client was furious, and a contract worth a significant part of our team's annual income was suddenly in doubt.\n\nWhat Ms Hazel did next has stayed with me. She called the client herself, apologised without excuses and took full responsibility for the error, describing it as a failure in the team's checking process rather than naming me. Only afterwards did she sit down with me privately. She didn't lecture me. Instead, she asked me to walk her through exactly what had happened, and then we designed together a simple checklist that the whole team still uses. The client stayed, and, perhaps more remarkably, so did my confidence.\n\nOver the following years, I noticed the same pattern again and again. When things went well, she made sure the credit went to the people who had done the work; when they went wrong, she stepped forward. As a result, people told her about problems early, because they knew they would be helped rather than humiliated.\n\nWhat she taught me is that leadership has very little to do with being impressive. It is about accountability, about listening before deciding and about creating a team in which people are not afraid to admit what they don't know. Now that I manage a small team of my own, I try, not always successfully, to follow her example.",
      },
    ],
  },

  study: {
    grammar: [
      ["agreement with a long subject", "the qualities which make someone stand out in a crowd are not necessarily those that make a group of people work well together", "find the head noun, then check the verb"],
      ["semicolon between balanced clauses", "Problems that are discussed early can usually be corrected cheaply; problems that are concealed tend to grow.", "two full clauses, one idea in contrast"],
      ["parallel -ing forms", "seeking out dissenting views, asking rather than telling, and remaining open to the possibility of being mistaken", "same form for each item in a list"],
      ["It was only after … that (emphasis)", "It was only after she described, in some detail, a lesson of her own that had failed that her colleagues began to contribute.", "puts the key condition first"],
    ],
    vocab: [
      ["competence", "the ability to do something well"],
      ["conceal", "hide"],
      ["dissenting", "disagreeing with the majority"],
      ["counteract", "reduce the effect of something"],
      ["erode", "gradually weaken"],
      ["accountability", "responsibility for your decisions"],
    ],
    phrases: ["impose their will on events", "a growing body of research", "on the basis of", "gain considerable influence", "be met with uneasy silence", "take responsibility", "the trappings of power", "share credit"],
    sentences: ["Power itself complicates matters.", "The skill lies in recognising which kind of situation one is in.", "None of this makes leadership any easier."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "The success of the new policies [[depends]] on clear communication. (depend)",
        "Leaders must listen carefully; [[however|but|yet]], they must also be decisive.",
        "Good managers are honest, fair and [[patient|consistent|reliable]].",
        "A leader who [[conceals]] problems only allows them to grow.",
        "Wise leaders [[delegate]] important decisions to experienced staff.",
        "The trappings of power can [[erode]] a leader's self-control.",
      ],
    },
  ],

  vnTip: "Năm phút cuối mỗi bài viết là để sửa lỗi, không phải để viết thêm. Hãy dò theo thứ tự: lập trường có khớp giữa mở bài và kết bài không; có câu nào nối hai mệnh đề chỉ bằng dấu phẩy không; chủ ngữ dài đã chia động từ đúng chưa; danh từ đếm được đã có a/the hoặc -s chưa. Làm đủ bài thi thử trong đúng 60 phút ít nhất một lần mỗi tuần trước kỳ thi.",
};
