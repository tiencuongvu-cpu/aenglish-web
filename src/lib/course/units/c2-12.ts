/** C2 Unit 12, "Leading well". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C2_12: CourseUnit = {
  level: "C2",
  no: 12,
  code: "C2-12",
  title: "Leading well",
  theme: "Leadership",
  topic: "work",
  ielts: "Full IELTS mock test at Band 8–9, with self-editing",
  goals: [
    "read a long argumentative text under test conditions and answer Band 8–9 questions",
    "edit your own writing for accuracy, concision, parallel structure and register",
    "follow an academic discussion between three speakers (Listening Section 3)",
    "speak fluently for two minutes, correcting yourself smoothly when you need to",
    "discuss leadership and power in depth in IELTS Speaking Parts 2 and 3",
    "write a full Task 1 and Task 2 in 60 minutes and check them in the last five",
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
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "Most people's idea of a great leader is shaped by famous public figures.", answer: "YES" },
          { q: "How confident a person seems is a reliable guide to how competent they are.", answer: "NO" },
          { q: "Teams with high psychological safety actually make more mistakes than other teams.", answer: "NO" },
          { q: "The principal in Hải Phòng had previously trained as a manager in business.", answer: "NOT GIVEN" },
          { q: "Being able to change one's style matters more than having one fixed style.", answer: "YES" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          {
            q: "Why did the teachers in Hải Phòng eventually begin to contribute?",
            options: ["The principal made attendance at the meeting compulsory.", "The principal described one of her own unsuccessful lessons.", "The meetings were moved to a more convenient time."],
            answer: 1,
          },
          {
            q: "What does the writer say about the effect of power in paragraph E?",
            options: ["Its cause is fully understood by researchers.", "It only appears in artificial experiments.", "It tends to make people less aware of others' points of view."],
            answer: 2,
          },
          {
            q: "According to paragraph G, servant leadership judges a leader mainly by",
            options: ["the development of the people they lead.", "how much the leader achieves personally.", "how long the leader stays in the organisation."],
            answer: 0,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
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
    context: "You will hear two students, Huy and Clara, discussing their research project on leadership with their tutor, Dr Wells. This is similar to IELTS Listening Section 3.",
    speakers: {
      "Dr Wells": "female, British, university tutor, warm but probing",
      Huy: "male, Vietnamese, postgraduate student, thoughtful",
      Clara: "female, Canadian, postgraduate student, energetic",
    },
    script: [
      ["Dr Wells", "Right, so you've finished your interviews. How many managers did you speak to in the end?"],
      ["Huy", "Twenty-four altogether. We were aiming for thirty, but six cancelled at the last minute. Half of them were in manufacturing and half in education. Most of the interviews were done in person, but we had to do about a third of them by video call."],
      ["Dr Wells", "Did that seem to affect the answers at all?"],
      ["Clara", "Not that we could tell. If anything, some people were more relaxed on video, because they were sitting in their own offices."],
      ["Dr Wells", "That's still a respectable sample. And what stood out?"],
      ["Clara", "The thing that surprised us most was how many of them talked about mistakes. We asked a fairly general question, something like, what's the hardest part of your job, and more than two thirds brought up the problem of getting staff to admit when something had gone wrong."],
      ["Huy", "And several of them said, quite openly, that they themselves had made it worse at first. One factory manager told us that, in his first year, he used to criticise people in front of the whole team. He thought he was being decisive. In fact, people just stopped reporting problems. He only realised when a small fault on one machine turned into a breakdown that stopped the whole line for two days."],
      ["Dr Wells", "Interesting. Did you find a difference between the two sectors?"],
      ["Clara", "Not as much as we expected. We'd assumed that the school leaders would be more collaborative, but actually the biggest difference wasn't the sector, it was how long people had been in the job. The managers with more than ten years' experience were much more likely to say that they delegate important decisions."],
      ["Dr Wells", "Hmm. I'd be a little cautious there. With twenty-four people, you can't really separate experience from other factors, such as the size of the organisation. I'd present that as a pattern worth investigating, not as a finding."],
      ["Huy", "That's fair. We could say it's consistent with the literature, but that our sample is too small to confirm it."],
      ["Dr Wells", "Exactly. Now, what about accountability? Your proposal said you'd look at how leaders explain their decisions."],
      ["Clara", "Yes, that turned out to be the hardest section to analyse. Everyone said accountability was important, but when we asked for examples, the answers were very vague. Only five of the twenty-four could describe a specific occasion when they'd explained a decision they'd got wrong."],
      ["Huy", "So we're thinking of making that the focus of our discussion chapter. The gap between what leaders say they value and what they can actually describe doing."],
      ["Dr Wells", "I think that's the most original part of your project, so yes, I'd give it more space. But you'll need to be careful about how you word it. You don't want to imply that the other nineteen were being dishonest. It may simply be that they found the question difficult to answer on the spot."],
      ["Clara", "Good point. We could send a short follow-up email to the ones who agreed to be contacted again."],
      ["Dr Wells", "That would strengthen it considerably. When's your draft due?"],
      ["Huy", "The fourteenth of March. We're planning to send you the discussion chapter at least a week before that."],
      ["Dr Wells", "Good. And please, keep the methodology chapter short. Examiners want to see what you found, not a list of every decision you made."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice (Section 3)",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          { q: "What surprised the students most in their interviews?", options: ["how many managers mentioned the difficulty of getting staff to admit mistakes", "how many managers refused to be interviewed", "how little the managers knew about leadership research"], answer: 0 },
          { q: "What does Dr Wells advise about the link between experience and delegation?", options: ["They should remove it from the project.", "They should present it as a pattern rather than a finding.", "They should interview more teachers to prove it."], answer: 1 },
          { q: "Why does Dr Wells warn the students about the wording of their discussion?", options: ["It is too informal for an academic project.", "It repeats ideas from the literature review.", "It could suggest that some managers were not honest."], answer: 2 },
          { q: "What does Dr Wells say about the methodology chapter?", options: ["It should be kept short.", "It needs more detail on each decision.", "It should come after the discussion."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        items: [
          "Managers interviewed: [[24|twenty-four]]",
          "Sectors: manufacturing and [[education]]",
          "Factory manager's early mistake: criticising people in front of the whole [[team]]",
          "Biggest difference: how [[long]] people had been in the job",
          "Managers who could describe explaining a wrong decision: [[5|five]]",
          "Draft due: [[14 March|14th March|fourteenth of March|the fourteenth of March]]",
        ],
      },
    ],
  },

  pron: {
    title: "Final fluency check",
    explain: [
      "At Band 8 and 9, examiners listen for speech that flows: pauses come at natural boundaries (between ideas), not in the middle of a phrase while you search for a word.",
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
    part1: [
      "Do you prefer working alone or in a team?",
      "Have you ever been the leader of a group?",
      "What makes a good teacher, in your opinion?",
      "Do you think you would make a good manager? Why or why not?",
    ],
    card: {
      cue: "Describe a person you know who is a good leader.",
      points: ["who this person is", "what they lead", "what they do that makes them a good leader"],
      explain: "and explain what you have learned from them.",
    },
    notes: [
      "Ms Hạnh, head of the volunteer group, flood relief in Quảng Bình",
      "40 students, 3 weeks, food, clean water, repairing classrooms",
      "listened first, gave every new member a real job, admitted her own mistakes",
      "the truck incident: wrong address, apologised, then fixed the system",
      "learned: authority from trust, not from position; I now ask before I tell",
    ],
    model: {
      band: "Band 9",
      text:
        "The person I'd like to talk about is Ms Hạnh, who led a student volunteer group I joined during my second year at university. After severe flooding in Quảng Bình, she organised about forty of us to spend three weeks there, distributing food and clean water and helping to repair a couple of village schools.\n\nWhat struck me almost immediately was that she didn't behave the way I expected a leader to behave. On the first evening, rather than giving us a long speech about the plan, she asked each of us what we were good at and what we were nervous about, and she actually wrote the answers down. The next morning, every one of us, even the newest members, had a real job with genuine responsibility, not just carrying boxes.\n\nThe moment that really earned my respect, though, came about a week in. A truck carrying water had been sent to the wrong village, and an entire hamlet went without supplies for most of a day. It was, I think, partly a mistake in a list she had prepared herself. She called us together, explained exactly what had gone wrong, apologised, or rather, took full responsibility without making a drama of it, and then asked us to help her redesign the system. After that, people reported problems the moment they noticed them, because they'd seen that it was safe to do so.\n\nAs for what I learned, I'd say it's that authority comes from trust rather than from a title. Ms Hạnh was never the loudest person in the room, but nobody ever doubted that she was in charge. These days, whenever I'm leading a group project, I try to follow her example: I ask before I tell, I give people real responsibility, and when something goes wrong on my watch, I say so first.",
    },
    part3: [
      "Are good leaders born or made?",
      "Should leaders in politics and business be held to higher moral standards than ordinary people?",
      "How might the qualities needed in a leader change in the future?",
    ],
    phrases: [
      "What struck me almost immediately was that …",
      "The moment that really earned my respect, though, came …",
      "… or rather, …",
      "As for what I learned, I'd say it's that …",
      "… was never the loudest person in the room, but …",
      "These days, whenever I …, I try to follow her example.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table), mock test",
        task: 1,
        prompt:
          "Mock test: 20 minutes. The table below shows the percentage of senior management positions held by women in five sectors of a country's economy in 2005, 2015 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Senior management positions held by women (%)",
          head: ["Sector", "2005", "2015", "2025"],
          rows: [
            ["Education", "34", "45", "52"],
            ["Healthcare", "29", "38", "47"],
            ["Finance", "12", "21", "33"],
            ["Technology", "6", "11", "19"],
            ["Construction", "3", "5", "7"],
          ],
        },
        target: "170–200 words (at least 150 in the test)",
        plan: [
          { role: "Intro", idea: "Paraphrase", develop: ["percentage of senior management positions held by women → women's share of senior roles"] },
          { role: "Overview", idea: "Two main features", develop: ["rose in every sector", "large and persistent gap: education and healthcare far ahead, construction far behind"] },
          { role: "Body 1", idea: "Highest sectors and fastest growth", develop: ["education 34 → 52, majority by 2025", "healthcare 29 → 47; finance 12 → 33, the largest rise (21 points)"] },
          { role: "Body 2", idea: "Lowest sectors", develop: ["technology 6 → 19, more than tripled", "construction 3 → 7, still below one in ten"] },
        ],
        model:
          "The table shows what proportion of senior management positions were held by women in five sectors of a country's economy in 2005, 2015 and 2025.\n\nOverall, women's share of senior roles increased in all five sectors over the twenty-year period. However, there was a wide and persistent gap between sectors: education and healthcare remained well ahead of the others throughout, while construction lagged far behind.\n\nEducation had the highest proportion of female senior managers in every year, rising from about a third (34%) in 2005 to 45% in 2015. By 2025, women held a majority of these posts, at 52%. Healthcare followed a similar upward path, from 29% to 47%. The most dramatic increase, however, was in finance, where the figure almost tripled, from 12% to 33%, a rise of 21 percentage points.\n\nAt the other end of the scale, technology also more than tripled its share, although from a much lower base, climbing from 6% to 19%. Construction saw the smallest change of all, edging up from just 3% in 2005 to 7% in 2025, so that fewer than one in ten senior managers in the sector were women by the end of the period.",
        trap: "Self-edit in the last two minutes: check that every figure matches the table exactly, that percentages and percentage points are not confused, and that the overview contains no numbers.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (discuss both views), mock test",
        task: 2,
        prompt:
          "Mock test: 40 minutes. Some people believe that good leaders are born with natural qualities that cannot be taught, while others argue that leadership is a set of skills that anyone can learn. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Frame the debate; position", develop: ["temperament gives some people a head start, but the skills that matter most are learnable"] },
          { role: "Body 1", idea: "The case for born leaders", develop: ["some people are naturally confident and sociable, chosen early, gain experience", "but confidence ≠ competence"] },
          { role: "Body 2", idea: "The case for learning", develop: ["listening, delegating, admitting error: behaviours, not traits", "training, mentoring, feedback; example of a quiet person becoming effective"] },
          { role: "Conclusion", idea: "Position restated", develop: ["natural qualities a head start; learned skills decide the outcome; organisations should train, not only select"] },
        ],
        model:
          "Whether leadership is an inborn gift or an acquired skill is a question with considerable practical importance, since the answer shapes how organisations select and train the people who will run them. In my view, although natural temperament gives some people an early advantage, the qualities that distinguish effective leaders are largely learned.\n\nThose who believe that leaders are born point to the fact that certain individuals seem to take charge naturally from a young age. They are confident, sociable and comfortable speaking in front of others, and they are therefore chosen to lead teams and projects early in life. This, in turn, gives them more experience than their peers, which reinforces the impression that they were destined to lead. There is some truth in this argument, but it confuses the qualities that make someone noticed with the qualities that make someone effective. Confidence, in particular, is only loosely related to competence.\n\nThe opposing view, that leadership can be learned, rests on the observation that most of what good leaders actually do consists of behaviours rather than personality traits. Listening carefully, delegating responsibility, giving clear feedback and admitting mistakes are all skills that can be practised and improved through training, mentoring and honest feedback. Many highly respected leaders, moreover, are naturally reserved people who developed these skills deliberately, often after an early failure taught them what not to do.\n\nIn conclusion, I would argue that natural qualities such as confidence may give some people a head start, but they do not determine who leads well. Since the skills that matter most can be taught, organisations would be wiser to invest in developing leadership across their staff than to search for a small number of supposedly born leaders.",
        trap: "Self-edit in the last five minutes, in this order: your position is the same in the introduction and conclusion; every paragraph has one clear main idea; no comma splices; subject–verb agreement in long sentences; no repeated words in neighbouring sentences.",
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
