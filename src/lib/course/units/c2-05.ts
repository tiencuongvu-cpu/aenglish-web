/** C2 Unit 5, "Measuring happiness". Original material, written to the CEFR. All research and data are invented. */
import type { CourseUnit } from "../types";

export const C2_05: CourseUnit = {
  level: "C2",
  no: 5,
  code: "C2-05",
  title: "Measuring happiness",
  theme: "Economics and wellbeing",
  topic: "work",
  ielts: "C2 Proficiency Writing: essay and article; C2 Proficiency Speaking: long turn and collaborative task",
  goals: [
    "follow a dense academic article on how wellbeing is measured and identify the writer's views",
    "use approximation and precise quantifiers (just under, a fraction of, a handful of) accurately",
    "understand a public lecture that reports survey findings and answer C2 Proficiency Listening questions on it",
    "say decimals, fractions, percentages and large numbers fluently and with natural stress",
    "discuss what contributes to wellbeing with a partner, then speak with nuance for two minutes on a question card (C2 Proficiency Speaking)",
    "write a C2 Proficiency essay that evaluates two texts on measuring progress and an article about what really matters in life",
  ],

  warmup: {
    intro: "Work in small groups. Think about how you would know whether a country is 'doing well'.",
    questions: [
      "If you could know only one number about a country, which number would you choose, and why?",
      "Can a person's happiness be measured? What might a researcher ask you, and would you answer honestly?",
      "Is it possible for a country to become richer while its people become less satisfied? How?",
    ],
  },

  reading: {
    title: "The trouble with counting smiles",
    lead: "Governments increasingly want to know not only how rich their citizens are but how their lives are going. Measuring that, it turns out, is harder than it sounds.",
    paras: [
      "For most of the twentieth century, the condition of a nation was read off a single figure: the total value of the goods and services it produced in a year. The appeal of that number lay less in its depth than in its convenience. It could be calculated every quarter, compared across borders and broken down by industry, and it rose reassuringly in good times. Yet even the economists who designed the first national accounts warned that they had built a measure of activity, not of welfare. A traffic jam that burns fuel adds to output; so does the clean-up after a flood. An afternoon spent teaching a grandchild to swim adds nothing at all.",
      "Over the past two decades, a growing number of statistical offices have tried to fill the gap by asking people directly. The most widely used question is disarmingly simple: on a scale from nought to ten, how satisfied are you with your life nowadays? A second family of questions targets feelings rather than judgements, asking how much of the previous day a respondent spent anxious, cheerful or bored. The distinction matters more than it might appear. Someone may rate their life as an eight while describing a day dominated by stress, as many parents of young children will confirm; the reverse is equally possible for a retired person with time on their hands but little sense of purpose.",
      "Sceptics have raised three main objections. The first is that answers are unstable, swayed by trivial circumstances such as the weather on the day of the interview or a pleasant conversation in the queue beforehand. The evidence here is reassuring, if not conclusive. When analysts in one regional statistics office compared interviews conducted on sunny and overcast days across a sample of roughly 40,000 households, the difference in average life satisfaction amounted to less than a tenth of a point, a fraction of the gap that routinely separates employed from unemployed respondents. Mood, it seems, ripples across the surface of a life evaluation without disturbing its depths.",
      "The second objection concerns comparability. Do people in different cultures use the scale in the same way? Here the doubts are better founded. Respondents in some societies appear reluctant to place themselves at either extreme, while in others modesty about one's good fortune is a social expectation. Researchers have attempted to correct for such 'response styles' by asking everyone to rate the same imaginary lives, described in short vignettes. If two groups score an identical vignette differently, the gap can, in principle, be subtracted from their self-ratings. The method is ingenious but laborious, and only a handful of countries have applied it systematically.",
      "The third objection, and the most philosophical, is adaptation. Human beings adjust with remarkable speed to changes in their fortunes: a pay rise that delights in January is taken for granted by June. If people can grow used to almost anything, a government guided solely by reported satisfaction might conclude that improving material conditions is pointless. Defenders of the approach reply that adaptation is real but uneven. A twelve-year survey that followed some 6,000 adults found that those who moved into larger flats had stopped noticing the extra space within about two years, whereas those who moved to homes beside a newly built motorway never fully adjusted to the noise, even after a decade. Satisfaction recovered from long-term unemployment only partially, and often not at all.",
      "The relationship with income is equally subtle. Across countries, richer populations report higher life satisfaction on average, yet within wealthy countries decades of economic growth have often been accompanied by flat average scores. One explanation is relative income: what matters is not simply how much people earn but how much they earn compared with their neighbours, colleagues and siblings. If everyone's income doubles, nobody moves up the ladder. Another is that the satisfaction bought by each additional dollar shrinks as income rises: an extra hundred dollars a month transforms life for a family living on two hundred, yet barely registers for one living on five thousand. Neither explanation implies that money is irrelevant. Both imply that the growth of a national total is a crude guide to how much better people's lives are going.",
      "A few governments have gone beyond publishing wellbeing statistics and begun to use them in decisions. Consider a provincial authority choosing between two projects of similar cost: a ring road and a network of small neighbourhood parks. A traditional appraisal would compare the time and money each would save. A wellbeing appraisal also estimates how each would change residents' reported satisfaction, the road through shorter journeys, the parks through more exercise and less isolation, and converts both into a common unit. Projects that look marginal on purely financial grounds sometimes rise to the top of the list.",
      "Such ambitions carry their own risks. Once a number becomes a target, it tends to stop being a reliable measure. Officials rewarded for raising average scores might favour quick, visible gains over slow, structural ones, or be tempted to reword the questions. Averages also conceal distribution: a national score that rises by a fifth of a point could hide steep falls among older or poorer citizens. For this reason, most statisticians advocate a 'dashboard' of indicators rather than a single headline figure, accepting some loss of simplicity in exchange for a less distorted picture.",
      "None of this means that happiness cannot be measured; it means that it must be measured with humility. At their best, wellbeing data do not replace economic statistics but discipline them, reminding policymakers that output is a means rather than an end. The question is not merely whether a country is growing richer, but whether that wealth is translating into lives that its citizens themselves judge to be going well. That was always the question that mattered. We have simply become better, if still imperfect, at asking it.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          {
            q: "What point does the writer make about the national output figure in paragraph A?",
            options: [
              "It was designed to measure welfare but failed to do so.",
              "It ignored economic activity caused by natural disasters.",
              "Its popularity owed more to practicality than to what it revealed.",
              "It was replaced too quickly by newer measures.",
            ],
            answer: 2,
          },
          {
            q: "In paragraph B, the example of parents of young children shows that",
            options: [
              "a person's judgement of their life and their daily feelings can differ.",
              "parents are generally less satisfied than retired people.",
              "questions about feelings are more reliable than questions about judgements.",
              "young parents are rarely asked about their lives.",
            ],
            answer: 0,
          },
          {
            q: "In paragraph F, the example of an extra hundred dollars a month illustrates that",
            options: [
              "money has little real effect on how people feel.",
              "the same sum matters far more to a poorer household.",
              "people judge their income against their neighbours' income.",
              "extra income is usually spent rather than saved.",
            ],
            answer: 1,
          },
        ],
      },
      {
        kind: "match",
        title: "C2 Proficiency Reading Part 7: Multiple matching",
        instruction: "For questions 1–9, choose from the paragraphs (A–I). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H", "Paragraph I"],
        items: [
          {
            q: "In which paragraph does the writer explain why one figure was used for so long to judge a nation?",
            answer: 0,
          },
          {
            q: "describe a simple question used to measure life satisfaction?",
            answer: 1,
          },
          {
            q: "report that answers may be affected by things like the weather?",
            answer: 2,
          },
          {
            q: "question whether people in different cultures use a scale in the same way?",
            answer: 3,
          },
          {
            q: "point out how quickly people get used to changes in their lives?",
            answer: 4,
          },
          {
            q: "consider the link between income and satisfaction?",
            answer: 5,
          },
          {
            q: "give an example of a government choosing between two projects?",
            answer: 6,
          },
          {
            q: "warn that a measure may become unreliable once it is a target?",
            answer: 7,
          },
          {
            q: "conclude that measurement must be done with humility?",
            answer: 8,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN THREE WORDS from the text for each answer.",
        items: [
          "Questions about feelings ask how much of the previous day a person spent anxious, cheerful or [[bored]].",
          "Researchers have tried to correct for different [[response styles]] by asking everyone to rate the same imaginary lives.",
          "People who moved to homes beside a new motorway never fully adjusted to the [[noise]].",
          "Within wealthy countries, long periods of economic growth have often come with [[flat average scores]].",
          "Instead of one headline figure, most statisticians prefer a [[dashboard]] of indicators.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["convenience", "noun", "the quality of being easy and practical to use", "For many commuters, the convenience of a motorbike outweighs its risks."],
      ["disarmingly", "adv", "in a way that is so simple or honest that it surprises you and makes you less critical", "The new manager was disarmingly frank about her own mistakes."],
      ["conclusive", "adj", "proving something so that there is no more doubt", "The tests were helpful but not conclusive, so the doctor ordered another scan."],
      ["comparability", "noun", "the degree to which two things can be fairly compared", "Changing the questions every year would damage the comparability of the results."],
      ["laborious", "adj", "needing a lot of slow, careful work", "Checking every invoice by hand is a laborious process."],
      ["adaptation", "noun", "the process of getting used to a new situation", "Her adaptation to life in Hà Nội took longer than she expected."],
      ["take something for granted", "phrase", "stop noticing or valuing something because you always have it", "We take clean tap water for granted until a pipe breaks."],
      ["register", "verb", "be noticed or have an effect on someone", "The price rise was so small that it barely registered with customers."],
      ["crude", "adj", "simple and not exact; giving only a rough idea", "Exam results are a crude measure of what a school really teaches."],
      ["appraisal", "noun", "a formal judgement of the value or quality of something", "An independent appraisal of the project found it good value for money."],
      ["marginal", "adj", "small and not very important; only just worth doing", "The new software brought only marginal improvements in speed."],
      ["conceal", "verb", "hide something or stop it being seen", "The company's strong sales concealed serious problems with its debts."],
      ["distorted", "adj", "changed so that it no longer gives a true picture", "A survey of only university students gives a distorted view of public opinion."],
      ["humility", "noun", "the quality of not thinking you are better or more certain than you are", "Good scientists present their findings with humility."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The jury found the fingerprint evidence [[conclusive]], and the case was closed within a week.",
          "Translating the old letters by hand was a [[laborious]] task that took the team two years.",
          "Most of us [[take]] fast internet for granted until it suddenly stops working.",
          "Average income is a [[crude]] indicator of how comfortably most families actually live.",
          "Her smile could not quite [[conceal]] how nervous she felt before the interview.",
          "The benefits of the new timetable were so [[marginal]] that few passengers even noticed them.",
        ],
      },
    ],
  },

  grammar: {
    title: "Approximation and precise quantifiers",
    notice:
      "Find these phrases in the text. Which give an exact amount, which give an approximate amount, and which compare one amount with another? a sample of roughly 40,000 households / less than a tenth of a point / a fraction of the gap / only a handful of countries / some 6,000 adults / a fifth of a point",
    rules: [
      ["approximator + number: roughly, some, approximately, in the region of", "a sample of roughly 40,000 households", "Signals that a figure is rounded. 'Some' before a number means 'about' and sounds formal: some 6,000 adults."],
      ["just under / just over / nearly / a full + figure", "scored, on average, a full 1.3 points lower", "Positions a figure against a round number, or (a full) stresses that it is bigger than the listener might expect. Never combine two approximators."],
      ["fraction or proportion: a tenth of, a fifth of, one in four, a fraction of", "less than a tenth of a point", "Turns raw numbers into proportions the reader can grasp. 'A fraction of' means a very small part of something."],
      ["vague but exact-feeling quantifiers: a handful of, a sizeable minority, the vast majority", "only a handful of countries have applied it systematically", "Gives scale without a number. A handful = very few; a sizeable minority = clearly less than half but significant."],
      ["degree of change: fractionally, marginally, by nearly a full point, by a third", "its score slipped fractionally, from 7.2 to 7.1", "Matches the size of the adverb to the size of the change. Do not call a 0.1 fall 'significant' or a doubling 'slight'."],
    ],
    signals: {
      head: ["A little below a figure", "About the figure", "A little above a figure"],
      rows: [
        ["just under", "roughly / approximately", "just over"],
        ["almost / nearly", "in the region of", "a little more than"],
        ["not quite", "some (+ number)", "upwards of"],
        ["fewer than (countable) / less than (uncountable)", "around / about", "more than"],
      ],
    },
    trap: [
      { wrong: "Approximately about 30% of respondents felt lonely.", right: "Approximately 30% of respondents felt lonely.", why: "Use one approximator only. 'Approximately' and 'about' mean the same thing." },
      { wrong: "The number of adults who felt lonely were higher in Dunmere.", right: "The number of adults who felt lonely was higher in Dunmere.", why: "The subject is 'the number', which is singular. ('A number of adults were…' is plural, because it means 'several adults'.)" },
      { wrong: "A half of the households reported less problems.", right: "Half of the households reported fewer problems.", why: "We say 'half of', not 'a half of', before a noun phrase; 'problems' is countable, so use 'fewer'." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the most accurate description",
        instruction: "Choose the expression that describes the figure most accurately.",
        items: [
          { q: "48% of workers", options: ["just over half of workers", "nearly half of workers", "the vast majority of workers"], answer: 1 },
          { q: "a rise from 6.0 to 6.1", options: ["a marginal rise", "a substantial rise", "a sharp rise"], answer: 0 },
          { q: "3 out of 200 schools", options: ["a sizeable minority of schools", "a third of schools", "a handful of schools"], answer: 2 },
          { q: "an increase from 40 to 79", options: ["almost doubled", "more than doubled", "rose by a half"], answer: 0 },
          { q: "26% of households", options: ["roughly one in four households", "just under a quarter of households", "a fraction of households"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete with one word",
        instruction: "Write ONE word in each gap.",
        items: [
          "The festival attracted [[some]] 15,000 visitors, roughly the same as last year.",
          "Only a [[handful]] of students, perhaps five or six, chose the night class.",
          "The repair cost a [[fraction]] of what we had feared: only a few hundred thousand đồng.",
          "There were [[fewer]] complaints this month than in any month last year.",
          "Prices rose by just [[under|below]] 10%, at 9.8%, which was lower than many analysts had predicted.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Rewrite the figure",
        instruction: "Complete each sentence with a fraction, proportion or multiple. Use one or two words.",
        items: [
          "Income rose from US$9,000 to US$18,000, so it [[doubled]].",
          "Of the 400 people asked, 100 agreed: that is one in [[four|4]].",
          "Satisfaction fell from 6.9 to 6.2, a drop of seven [[tenths]] of a point.",
          "Twenty of the sixty teachers were women, so exactly a [[third]] of the staff were women.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "Nearly about 60% of the sample were employed.", answer: "Nearly 60% of the sample were employed. (or: About 60% of the sample were employed.)" },
          { q: "The number of visitors to the park have risen sharply.", answer: "The number of visitors to the park has risen sharply." },
          { q: "Less people reported feeling anxious in 2025.", answer: "Fewer people reported feeling anxious in 2025." },
          { q: "Satisfaction rose dramatically, from 7.1 to 7.2.", answer: "Satisfaction rose marginally (or: slightly / fractionally), from 7.1 to 7.2." },
        ],
      },
    ],
  },

  listening: {
    title: "Public lecture: what our city told us",
    context: "You will hear part of a public lecture in a university series on data and public life. A statistician reports the findings of a city wellbeing survey and then answers a question from the audience.",
    speakers: {
      Chair: "female, Vietnamese, lecture-series host, clear and formal English",
      "Dr Palmer": "male, Vietnamese, statistician in his fifties, measured and precise, fluent English",
      Questioner: "female, British, postgraduate student, friendly",
    },
    script: [
      ["Chair", "Good evening, everyone, and welcome to the third talk in our series on data and public life. Our speaker tonight leads the wellbeing survey team in a coastal city of around nine hundred thousand people. Dr Palmer, over to you."],
      ["Dr Palmer", "Thank you. I'd like to start with a confession. When we launched our survey six years ago, I fully expected income to be the story. It wasn't."],
      ["Dr Palmer", "Let me give you the basics first. We interview roughly 12,000 residents every two years, chosen at random from the household register. Our response rate in the latest round was 61 per cent, which is respectable, though I'd obviously like it higher. And the headline figure, average life satisfaction, has risen from 6.1 in our first round to 6.4 in the most recent one."],
      ["Dr Palmer", "Now, three tenths of a point doesn't sound like much, I know. But to put it in context, that's about the same as the gap between people who left school at eighteen and people with a degree. So it's not trivial."],
      ["Dr Palmer", "So what actually predicts how satisfied people are? Well, income matters, but far less than we'd assumed. The single strongest predictor, by quite a margin, was whether people said they had someone they could rely on in a crisis. Those who said no scored, on average, a full 1.3 points lower, and that's after we'd allowed for income, age and health."],
      ["Dr Palmer", "The second finding surprised the city council rather more: commuting. For every additional ten minutes of a one-way journey to work, satisfaction fell by around 0.1 of a point. That might sound small, but if you compare someone commuting an hour each way with someone who walks to work, you're looking at a penalty that's bigger than the effect of a substantial pay rise."],
      ["Dr Palmer", "Third, green space. Residents who lived within five minutes' walk of a park reported higher scores and, interestingly, fewer days of anxiety. Now, I have to be careful here. People who choose to live near parks might differ in other ways, so we can't simply claim that the parks cause the effect."],
      ["Dr Palmer", "And then the finding that's attracted the most attention: loneliness. We'd assumed it would be concentrated among elderly residents. In fact, it was highest among eighteen- to twenty-four-year-olds, roughly one in four of whom said they often felt lonely. Many of them had recently moved to the city for work or study."],
      ["Dr Palmer", "So what has the council done with all this? Two things, mainly. They've shifted part of the transport budget towards bus lanes, to cut journey times, and they've started funding evening clubs in community centres, aimed specifically at young newcomers. It's too early to say whether either has worked. Ask me again in four years."],
      ["Chair", "Thank you. We've got time for one question. Yes, at the front."],
      ["Questioner", "Hi, thanks. I was wondering, how do you know people are being honest? Couldn't they just say they're happy because that's what you're supposed to say?"],
      ["Dr Palmer", "It's a fair question, and the honest answer is that we can't rule it out entirely. What we can do is check consistency. We ask about satisfaction early in the interview and about specific feelings much later, and the two line up reasonably well. We've also found that people are noticeably more candid when they answer on a tablet than when they answer an interviewer face to face, so we've moved almost entirely to tablets."],
      ["Questioner", "And does that change the scores much?"],
      ["Dr Palmer", "Slightly. The average dropped by about 0.2 when we switched. Which tells you, I suppose, that people do flatter themselves a little when someone's watching."],
      ["Chair", "On that note, please join me in thanking Dr Palmer."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "What did Dr Palmer expect when the survey began?", options: ["that loneliness would be the main finding", "that income would explain most of the results", "that the response rate would be low", "that older residents would be the least satisfied"], answer: 1 },
          { q: "Why is Dr Palmer cautious about the results on parks?", options: ["Too few residents live near a park.", "The effect on anxiety was very small.", "People who live near parks may differ in other ways.", "The parks were opened too recently."], answer: 2 },
          { q: "What happened when the survey moved to tablets?", options: ["The average score fell slightly.", "The response rate went up.", "Answers became less consistent.", "Fewer older residents took part."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "The survey questions roughly [[12,000|12000]] residents every two years.",
          "The response rate in the latest round was [[61]] per cent.",
          "The strongest predictor is having someone to rely on in a [[crisis]].",
          "Satisfaction falls by about 0.1 for every extra [[ten|10]] minutes of a one-way journey.",
          "Loneliness is highest among people aged 18 to [[twenty-four|24]].",
          "The council moved part of its transport budget to bus [[lanes]].",
          "The council also set up evening [[clubs]] for young newcomers.",
        ],
      },
    ],
  },

  pron: {
    title: "Numbers in fluent speech",
    explain: [
      "Say decimals with 'point' and each digit after it: 6.4 = six point four, 0.2 = nought point two (or zero point two). Vietnamese uses a comma for decimals, but in English a comma separates thousands: 12,000 = twelve thousand.",
      "Numbers ending in -teen are stressed at the end when said alone (thirTEEN, fifTEEN), but numbers ending in -ty are stressed at the start (THIRty, FIFty). Before a noun, -teen numbers often move the stress forward (FIFteen MINutes), so the final /n/ must be clear.",
      "In fluent speech, 'per cent' has a weak first syllable /pə ˈsent/, and British English puts 'and' before the tens: three hundred and forty. The most important number in a phrase usually carries the main stress: it fell from six point NINE to six point TWO.",
    ],
    drill: [
      "Satisfaction rose from six point one to six point four.",
      "We interview roughly twelve thousand residents every two years.",
      "The response rate was sixty-one per cent.",
      "Roughly one in four said they often felt lonely.",
      "It fell by nought point two when we switched to tablets.",
      "Not fifteen per cent: fifty per cent.",
      "In twenty twenty-five, just over a quarter of adults felt lonely.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Say it the English way",
        instruction: "Choose how a fluent British speaker would normally say each number.",
        items: [
          { q: "6.4 (a score out of ten)", options: ["six comma four", "six point four", "six and four"], answer: 1 },
          { q: "1,250 (people)", options: ["one thousand two hundred fifty", "one point two five zero", "one thousand, two hundred and fifty"], answer: 2 },
          { q: "2025 (a year)", options: ["twenty twenty-five", "two zero two five", "two hundred twenty-five"], answer: 0 },
          { q: "¼ (of the sample)", options: ["one four", "a quarter", "one on four"], answer: 1 },
          { q: "Which word is stressed on its SECOND syllable when said alone?", options: ["forty", "fourteen", "fortieth"], answer: 1 },
          { q: "'61 per cent': how is 'per' usually pronounced?", options: ["/pə/ (weak)", "/pɜː/ (strong)", "/peə/ (like 'pair')"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C2 Proficiency",
    part1: [
      "What kinds of things make you feel happy on an ordinary day?",
      "Do you think people today are happier than people were fifty years ago?",
      "Do you prefer spending your free time alone or with other people?",
      "Has what makes you happy changed since you were a child?",
    ],
    pictures: [
      "A young office worker is eating a sandwich at her desk late in the evening, surrounded by paperwork.",
      "Three generations of a family are sharing a meal together in a small courtyard.",
      "A man is jogging alone along a lake at sunrise.",
      "A group of volunteers are planting trees on a hillside and laughing together.",
      "A couple are looking at the screen of a laptop showing a bank account balance.",
    ],
    collab: {
      first: "What do these pictures suggest about the balance between work and personal life?",
      task: "Now look at all the pictures. Imagine that a government is producing a booklet called “What makes a good life?”, and these pictures show ideas for its pages.",
      question: "Talk together about how far each picture reflects something that contributes to wellbeing.",
      decide: "decide which picture should go on the cover of the booklet.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "Is it possible to measure how happy a society is?",
      ideas: ["surveys", "income", "culture"],
      partner: "Should governments try to make people happy?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "I'd say it's possible to measure some aspects of happiness, roughly and with considerable caution, but not to capture it completely, and the danger lies in forgetting the difference.\n\nThe most common method is simply to ask people, usually on a scale of nought to ten, how satisfied they are with their lives. It sounds crude, and in a sense it is, but these surveys turn out to be surprisingly consistent: people who report high scores also tend to sleep better, fall ill less often and have stronger relationships. So the numbers aren't meaningless, even if they're far from conclusive.\n\nIncome is the measure governments have traditionally relied on, and up to a point it's a reasonable proxy. Below a certain level, more money makes an enormous difference to people's lives. Beyond that, though, the link becomes much weaker, and a country can grow richer year after year without its citizens feeling any better off.\n\nCulture complicates comparisons enormously. In some societies, it's considered boastful to describe yourself as very happy, while in others it's almost expected. So when one country scores, say, half a point higher than another, it's very hard to tell whether people are genuinely more content or simply answering the question differently.\n\nOverall, then, I think measuring happiness is worth attempting, because it reminds governments that growth isn't an end in itself. But the figures should be treated as a rough guide, not a precise score, and certainly not as something to be maximised at all costs.",
    },
    part4: [
      "Should governments be responsible for their citizens' happiness, or is happiness a purely private matter?",
      "Why might people in wealthy countries not feel happier than their parents did, even though they have more money?",
      "How reliable do you think surveys are when they ask people how satisfied they are with their lives?",
    ],
    phrases: [
      "roughly and with considerable caution",
      "It sounds crude, and in a sense it is, but …",
      "up to a point it's a reasonable proxy",
      "Beyond that, though, the link becomes much weaker.",
      "when one country scores, say, half a point higher …",
      "a rough guide, not a precise score",
      "To what extent would you agree that …?",
      "I'd put it slightly differently: …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C2 Proficiency Part 1 (essay)",
        task: 2,
        prompt: "Read the two texts below on how countries should measure progress.",
        texts: [
          {
            title: "Beyond growth",
            text: "For decades, governments have judged their success by a single number: the growth of national income. Yet a country can grow richer while its citizens grow more anxious, more isolated and more exhausted. Measures of wellbeing, based on large surveys of how people feel about their lives, their health and their communities, offer a far fuller picture. If governments were judged by these measures, they would be forced to take seriously problems that growth figures ignore, from loneliness to long working hours.",
          },
          {
            title: "Handle with care",
            text: "Happiness is a worthy goal for individuals, but a dangerous target for governments. Survey answers are influenced by mood, culture and even the weather on the day the question is asked, and they are far easier to manipulate than income statistics. Moreover, a government that claims responsibility for its citizens' happiness may be tempted to tell them how to live. Growth figures are imperfect, but they measure something concrete: the resources a society has available to spend on whatever its people value.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "What should progress mean?", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["growth misses anxiety, isolation; wellbeing surveys broader", "right that growth is narrow; trusts surveys too readily"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["surveys unreliable, manipulable; danger of paternalism", "valid on reliability; paternalism risk overstated"] },
          { role: "Own view", idea: "A dashboard, not a single number", develop: ["income, health, time, trust; approximate, not precise"] },
        ],
        model:
          "How a country ought to measure its progress may sound like a technical question, but the two texts show that it is also a deeply political one.\n\nThe first writer criticises the long-standing reliance on economic growth as the principal indicator of national success, observing that rising incomes can coexist with worsening stress, isolation and fatigue. As an alternative, the text recommends wellbeing measures derived from large-scale surveys, arguing that these would compel governments to address neglected problems such as loneliness. The criticism of growth is well founded; however, the writer appears to place rather more faith in survey data than it can bear.\n\nThis is the very weakness the second text identifies. Its author contends that reported happiness fluctuates with mood, culture and even the weather, and that it is more open to manipulation than economic statistics. There is also, the text warns, a risk that governments responsible for happiness might become intrusive. While the point about reliability is persuasive, the fear of paternalism seems somewhat exaggerated: measuring how people feel is not the same as prescribing how they should live.\n\nIn my view, the choice need not be between a single crude figure and a single vague one. A more sensible approach would be a small set of indicators, such as income, health, working hours and trust in others, reported side by side. None of these would be precise, and survey results in particular should be treated as approximate rather than conclusive. Taken together, however, they would give a far more honest picture of whether life is improving than growth alone.",
        trap: "Precise quantifiers make evaluation exact: \"rather more faith than it can bear\", \"somewhat exaggerated\", \"approximate rather than conclusive\". Avoid vague words like \"very\" and \"a lot\".",
      },
      {
        label: "Writing 2 · C2 Proficiency Part 2 (article)",
        task: 2,
        prompt:
          "An online magazine for young people is running a series of articles called “What really matters”. You have been asked to write an article discussing why so many people in modern societies feel that they are never quite satisfied, and suggesting what might help them lead more fulfilling lives.\n\nWrite your article.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Title and hook", idea: "The finishing line that moves", develop: [] },
          { role: "Why", idea: "Three causes", develop: ["comparison online, adaptation, busyness as status"] },
          { role: "What helps", idea: "Evidence-based, not preachy", develop: ["relationships, purpose, noticing"] },
          { role: "Close", idea: "Return to the image", develop: [] },
        ],
        model:
          "The finishing line that keeps moving\n\nMost of us know the feeling. We tell ourselves that we'll be content once we've passed the exam, found the job or bought the flat. Then we achieve it, enjoy a brief glow of satisfaction, and find that the finishing line has quietly moved a little further away. Why does contentment seem so elusive, even for people who, by any historical standard, have a great deal?\n\nPart of the answer lies in comparison. Humans have always measured themselves against others, but never against so many, or such carefully edited versions of them. Scroll through social media and you are comparing your ordinary Tuesday with hundreds of other people's best moments.\n\nAnother factor is what psychologists call adaptation. A pay rise or a new phone delights us for a while, but we quickly come to take it for granted, and it becomes the new normal against which future improvements are judged. Add to this a culture in which being busy is treated as a sign of importance, and it is hardly surprising that many people feel permanently behind.\n\nSo what helps? The research is remarkably consistent, if a little unglamorous. Close relationships matter more than almost anything else, which means that time spent with friends and family is not a distraction from a successful life but a central part of it. A sense of purpose, whether it comes from work, volunteering or caring for others, also makes a considerable difference. And small habits of attention, such as noticing what has gone well in a day, appear to counteract our tendency to focus on what is missing.\n\nNone of this will stop the finishing line from moving. But it might persuade us that the point was never to reach it, and that the life we are living on the way is the one that counts.",
      },
    ],
  },

  study: {
    grammar: [
      ["approximator + number", "a sample of roughly 40,000 households", "shows a figure is rounded; one approximator only"],
      ["a fraction of + noun", "a fraction of the gap that routinely separates employed from unemployed respondents", "a very small part of something larger"],
      ["vague quantifier", "only a handful of countries have applied it systematically", "very few, without giving a number"],
      ["a full + figure", "scored, on average, a full 1.3 points lower", "stresses that a figure is bigger than the listener might expect"],
    ],
    vocab: [
      ["conclusive", "proving something beyond doubt"],
      ["laborious", "needing slow, careful work"],
      ["take something for granted", "stop noticing the value of something"],
      ["crude", "rough and not exact"],
      ["conceal", "hide"],
      ["humility", "not claiming more certainty than you have"],
    ],
    phrases: [
      "reassuring, if not conclusive",
      "the doubts are better founded",
      "in exchange for",
      "a measure of activity, not of welfare",
      "on purely financial grounds",
      "a means rather than an end",
      "by quite a margin",
      "slipped fractionally",
    ],
    sentences: [
      "None of this means that happiness cannot be measured; it means that it must be measured with humility.",
      "Neither explanation implies that money is irrelevant.",
      "Once a number becomes a target, it tends to stop being a reliable measure.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "The survey covered [[some|roughly|approximately]] 6,000 adults, chosen at random.",
        "Only a [[handful]] of countries, perhaps four or five, use the vignette method.",
        "The new bus lane cost a [[fraction]] of the price of a ring road.",
        "The evidence is reassuring, if not [[conclusive]].",
        "A high average can [[conceal]] steep falls among the poorest citizens.",
        "The number of lonely young people [[was|is]] higher than the council had assumed.",
      ],
    },
  ],

  vnTip:
    "Khi đưa số liệu vào bài luận hay bài báo, đừng liệt kê từng con số. Hãy chọn 2–3 con số làm rõ lập luận (thu nhập tăng nhưng mức hài lòng không tăng…). Luôn kiểm tra lại: 22% là \"more than one in five\", không phải \"about a quarter\". Chỉ dùng một từ ước lượng: không viết \"approximately about\".",
};
