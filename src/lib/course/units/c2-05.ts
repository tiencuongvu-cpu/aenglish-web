/** C2 Unit 5, "Measuring happiness". Original material, written to the CEFR. All research and data are invented. */
import type { CourseUnit } from "../types";

export const C2_05: CourseUnit = {
  level: "C2",
  no: 5,
  code: "C2-05",
  title: "Measuring happiness",
  theme: "Economics and wellbeing",
  topic: "work",
  ielts: "Writing Task 1: multiple data sets at Band 9, with precise approximation and quantifiers",
  goals: [
    "follow a dense academic article on how wellbeing is measured and identify the writer's views",
    "use approximation and precise quantifiers (just under, a fraction of, a handful of) accurately",
    "understand a public lecture that reports survey findings and answer IELTS-style questions on it",
    "say decimals, fractions, percentages and large numbers fluently and with natural stress",
    "speak at length and with nuance about a time you felt content",
    "write a Band 9 report on several data sets at once, selecting and comparing the key features",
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
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct answer, A, B or C.",
        items: [
          {
            q: "What point does the writer make about the national output figure in paragraph A?",
            options: [
              "It was designed to measure welfare but failed to do so.",
              "It ignored economic activity caused by natural disasters.",
              "Its popularity owed more to practicality than to what it revealed.",
            ],
            answer: 2,
          },
          {
            q: "In paragraph B, the example of parents of young children shows that",
            options: [
              "a person's judgement of their life and their daily feelings can differ.",
              "parents are generally less satisfied than retired people.",
              "questions about feelings are more reliable than questions about judgements.",
            ],
            answer: 0,
          },
          {
            q: "In paragraph F, the example of an extra hundred dollars a month illustrates that",
            options: [
              "money has little real effect on how people feel.",
              "the same sum matters far more to a poorer household.",
              "people judge their income against their neighbours' income.",
            ],
            answer: 1,
          },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "The national output figure gives an unreliable picture of how well people's lives are going.", answer: "YES" },
          { q: "Concerns that the weather distorts life-satisfaction answers have been completely disproved.", answer: "NO" },
          { q: "Doubts about comparing scores across cultures are more justified than doubts about the stability of answers.", answer: "YES" },
          { q: "The vignette method is likely to be adopted by most countries within the next few years.", answer: "NOT GIVEN" },
          { q: "Wellbeing data should eventually replace economic statistics.", answer: "NO" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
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
      ["just under / just over / nearly / almost + figure", "just over a quarter of adults in Dunmere (27%) often felt lonely", "Positions a figure precisely in relation to a round number or fraction. Never combine two approximators."],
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
      "Dr Lâm": "male, Vietnamese, statistician in his fifties, measured and precise, fluent English",
      Questioner: "female, British, postgraduate student, friendly",
    },
    script: [
      ["Chair", "Good evening, everyone, and welcome to the third talk in our series on data and public life. Our speaker tonight leads the wellbeing survey team in a coastal city of around nine hundred thousand people. Dr Lâm, over to you."],
      ["Dr Lâm", "Thank you. I'd like to start with a confession. When we launched our survey six years ago, I fully expected income to be the story. It wasn't."],
      ["Dr Lâm", "Let me give you the basics first. We interview roughly 12,000 residents every two years, chosen at random from the household register. Our response rate in the latest round was 61 per cent, which is respectable, though I'd obviously like it higher. And the headline figure, average life satisfaction, has risen from 6.1 in our first round to 6.4 in the most recent one."],
      ["Dr Lâm", "Now, three tenths of a point doesn't sound like much, I know. But to put it in context, that's about the same as the gap between people who left school at eighteen and people with a degree. So it's not trivial."],
      ["Dr Lâm", "So what actually predicts how satisfied people are? Well, income matters, but far less than we'd assumed. The single strongest predictor, by quite a margin, was whether people said they had someone they could rely on in a crisis. Those who said no scored, on average, a full 1.3 points lower, and that's after we'd allowed for income, age and health."],
      ["Dr Lâm", "The second finding surprised the city council rather more: commuting. For every additional ten minutes of a one-way journey to work, satisfaction fell by around 0.1 of a point. That might sound small, but if you compare someone commuting an hour each way with someone who walks to work, you're looking at a penalty that's bigger than the effect of a substantial pay rise."],
      ["Dr Lâm", "Third, green space. Residents who lived within five minutes' walk of a park reported higher scores and, interestingly, fewer days of anxiety. Now, I have to be careful here. People who choose to live near parks might differ in other ways, so we can't simply claim that the parks cause the effect."],
      ["Dr Lâm", "And then the finding that's attracted the most attention: loneliness. We'd assumed it would be concentrated among elderly residents. In fact, it was highest among eighteen- to twenty-four-year-olds, roughly one in four of whom said they often felt lonely. Many of them had recently moved to the city for work or study."],
      ["Dr Lâm", "So what has the council done with all this? Two things, mainly. They've shifted part of the transport budget towards bus lanes, to cut journey times, and they've started funding evening clubs in community centres, aimed specifically at young newcomers. It's too early to say whether either has worked. Ask me again in four years."],
      ["Chair", "Thank you. We've got time for one question. Yes, at the front."],
      ["Questioner", "Hi, thanks. I was wondering, how do you know people are being honest? Couldn't they just say they're happy because that's what you're supposed to say?"],
      ["Dr Lâm", "It's a fair question, and the honest answer is that we can't rule it out entirely. What we can do is check consistency. We ask about satisfaction early in the interview and about specific feelings much later, and the two line up reasonably well. We've also found that people are noticeably more candid when they answer on a tablet than when they answer an interviewer face to face, so we've moved almost entirely to tablets."],
      ["Questioner", "And does that change the scores much?"],
      ["Dr Lâm", "Slightly. The average dropped by about 0.2 when we switched. Which tells you, I suppose, that people do flatter themselves a little when someone's watching."],
      ["Chair", "On that note, please join me in thanking Dr Lâm."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct answer, A, B or C.",
        items: [
          { q: "What did Dr Lâm expect when the survey began?", options: ["that loneliness would be the main finding", "that income would explain most of the results", "that the response rate would be low"], answer: 1 },
          { q: "Why is Dr Lâm cautious about the results on parks?", options: ["Too few residents live near a park.", "The effect on anxiety was very small.", "People who live near parks may differ in other ways."], answer: 2 },
          { q: "What happened when the survey moved to tablets?", options: ["The average score fell slightly.", "The response rate went up.", "Answers became less consistent."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Sample: roughly [[12,000|12000]] residents every two years",
          "Response rate in the latest round: [[61]] per cent",
          "Strongest predictor: having someone to rely on in a [[crisis]]",
          "Satisfaction falls by about 0.1 for every extra [[ten|10]] minutes of a one-way journey",
          "Loneliness highest among people aged 18 to [[twenty-four|24]]",
          "Council action 1: part of transport budget moved to bus [[lanes]]",
          "Council action 2: evening [[clubs]] for young newcomers",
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
    part1: [
      "What kinds of things make you feel happy on an ordinary day?",
      "Do you think people today are happier than people were fifty years ago?",
      "Do you prefer spending your free time alone or with other people?",
      "Has what makes you happy changed since you were a child?",
    ],
    card: {
      cue: "Describe a time when you felt particularly content with your life.",
      points: ["when it was", "where you were and what you were doing", "who you were with"],
      explain: "and explain why you felt so content at that time.",
    },
    notes: [
      "summer after final exams, three weeks",
      "grandparents' village, Ninh Bình",
      "no phone signal; cycling, fields, helping with harvest",
      "grandparents, cousin Minh; cooking in the evenings",
      "why: no deadlines, useful work, time with people, simple pleasures",
    ],
    model: {
      band: "Band 9",
      text:
        "The time that comes to mind straight away is the summer after I finished my final school exams. I'd spent roughly a year doing very little apart from revising, so when it was all over, my parents more or less packed me off to my grandparents' village in Ninh Bình for three weeks.\n\nNow, the village is beautiful, with those limestone hills rising straight out of the rice fields, but what I remember most isn't really the scenery. It's the rhythm of the days. The phone signal was patchy at best, so for the first time in years I wasn't checking anything. I'd get up just after five, cycle along the edge of the fields with my cousin Minh, and then spend the mornings helping my grandparents bring in the harvest. I was hopeless at first, to be honest; I probably did a fraction of the work my grandfather did, and he's in his seventies.\n\nIn the evenings, the four of us would cook together and eat outside, and my grandmother would tell stories about the village when she was young, some of which I'm fairly sure she'd improved over the years.\n\nAs for why I felt so content, I think there were a handful of reasons. Partly it was simply the absence of pressure: no deadlines, no results to wait for. But I think it went deeper than that. The work was physical and it was useful, so at the end of each day I could see exactly what I'd contributed. And I was surrounded by people who had all the time in the world for me. I've thought about it quite a lot since, actually, because nothing about those three weeks would look impressive on paper. If you'd measured my income or my achievements, the figures would have been close to zero. And yet, on a scale of nought to ten, I'd have put myself at a solid nine.",
    },
    part3: [
      "Should governments be responsible for their citizens' happiness, or is happiness a purely private matter?",
      "Why might people in wealthy countries not feel happier than their parents did, even though they have more money?",
      "How reliable do you think surveys are when they ask people how satisfied they are with their lives?",
    ],
    phrases: [
      "The time that comes to mind straight away is …",
      "What I remember most isn't really … It's …",
      "As for why …, I think there were a handful of reasons.",
      "Partly it was … But I think it went deeper than that.",
      "I've thought about it quite a lot since, actually, because …",
      "If you'd measured …, the figures would have been …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (multiple data sets)",
        task: 1,
        prompt:
          "The table below gives information about average income per person and average life satisfaction in four countries in 2015 and 2025, and the percentage of adults who often felt lonely in 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Income, life satisfaction and loneliness in four countries (practice data)",
          head: ["Measure", "Aldera", "Bresk", "Corvanto", "Dunmere"],
          rows: [
            ["Income per person, 2015 (US$ thousand)", "18", "42", "9", "31"],
            ["Income per person, 2025 (US$ thousand)", "24", "47", "16", "30"],
            ["Life satisfaction, 2015 (score out of 10)", "6.1", "7.2", "5.4", "6.9"],
            ["Life satisfaction, 2025 (score out of 10)", "6.8", "7.1", "6.3", "6.2"],
            ["Adults who often felt lonely, 2025 (%)", "14", "22", "11", "27"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro", idea: "Paraphrase what the three data sets show", develop: ["compares four countries in terms of …", "together with the proportion of adults who …"] },
          { role: "Overview", idea: "Link the data sets: who gained, who did not, where loneliness was worst", develop: ["poorer countries: largest gains in wellbeing", "richest: virtually no change; Dunmere: decline", "loneliness highest where satisfaction stagnated or fell"] },
          { role: "Body 1", idea: "The two countries that improved", develop: ["Corvanto: income up almost four fifths, 9 → 16; score 5.4 → 6.3", "Aldera: income up a third, 18 → 24; score 6.1 → 6.8"] },
          { role: "Body 2", idea: "The two that did not, then loneliness", develop: ["Bresk: 42 → 47, but 7.2 → 7.1 (fractionally)", "Dunmere: 31 → 30, score down 0.7 to 6.2", "loneliness: 27%, 22% vs 14%, 11%"] },
        ],
        model:
          "The table compares four countries in terms of average income per person and life satisfaction in 2015 and 2025, as well as the proportion of adults who often felt lonely in 2025.\n\nOverall, the two poorer countries recorded the largest gains in wellbeing, whereas the wealthiest saw virtually no change and Dunmere declined. Loneliness was most widespread where satisfaction had stagnated or fallen.\n\nIn Corvanto, the poorest country, income rose by almost four fifths, from US$9,000 to US$16,000, and satisfaction climbed by nearly a full point, from 5.4 to 6.3. Aldera followed a similar but less dramatic pattern: income grew by a third to US$24,000 and satisfaction rose from 6.1 to 6.8.\n\nBy contrast, Bresk, by far the richest country, increased its income from US$42,000 to US$47,000, yet its score slipped fractionally, from 7.2 to 7.1. Dunmere was the only country where income edged down, from US$31,000 to US$30,000, and its score fell by seven tenths of a point to 6.2.\n\nIn 2025, just over a quarter of adults in Dunmere (27%) often felt lonely, as did more than one in five in Bresk (22%), compared with 14% in Aldera and 11% in Corvanto.",
        trap: "With several data sets, do not describe each row in turn. A Band 9 overview connects them (income growth, the change in satisfaction and loneliness), and every approximation must be accurate: 22% is 'more than one in five', not 'about a quarter'.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion)",
        task: 2,
        prompt:
          "Some people argue that governments should judge a country's progress by the wellbeing of its citizens rather than by economic growth. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–330 words",
        plan: [
          { role: "Introduction", idea: "Paraphrase; state a qualified position", develop: ["wellbeing should be the goal", "growth remains an indispensable means, so 'rather than' goes too far"] },
          { role: "Body 1", idea: "Why growth alone misleads", develop: ["counts activity, not welfare (traffic, clean-up after floods)", "averages and totals hide distribution and loneliness"] },
          { role: "Body 2", idea: "Why growth cannot simply be replaced", develop: ["pays for hospitals, pensions, schools", "wellbeing scores can be manipulated or adapt to poor conditions"] },
          { role: "Conclusion", idea: "A dashboard: wellbeing as the end, growth as one means", develop: ["restate the qualified view"] },
        ],
        model:
          "It is increasingly argued that a country's success should be gauged by how its citizens' lives are going rather than by how fast its economy is expanding. I agree that wellbeing is the more meaningful goal, but I believe that abandoning economic growth as a measure would be a mistake; the two should be weighed together.\n\nThe case against relying on growth alone is compelling. National output records activity, not welfare: a city gridlocked by traffic or rebuilding after a flood produces impressive figures while its residents' quality of life declines. Moreover, a rising total can conceal deep inequalities. An economy may grow by several per cent a year while a sizeable minority of its people face insecure work, long commutes or isolation, none of which appears in the headline number. Asking citizens directly how satisfied they are, and how they spend their days, brings these hidden costs into view.\n\nNevertheless, it does not follow that growth should be replaced. Economic expansion is what finances the hospitals, pensions and schools on which wellbeing largely depends, and countries that have neglected it have rarely made their citizens happier as a result. Wellbeing data, for their part, have weaknesses of their own. People adapt to hardship and may report reasonable contentment in conditions that ought to be improved, and once a satisfaction score becomes an official target, there is a real risk that governments will pursue cosmetic gains or even reword the questions to flatter themselves.\n\nThe sensible course, in my view, is to treat wellbeing as the end and growth as one important means towards it. A government that publishes a small set of indicators, covering income, health, social connection and life satisfaction, is far less likely to be misled than one that trusts any single figure. Progress, in short, should be judged by whether prosperity is translating into better lives, which requires measuring both.",
        trap: "The question says 'rather than'. A Band 9 answer notices this and takes a precise position on it (here: agree with the aim, reject the replacement). Avoid a vague 'both are important' essay that never answers the question.",
      },
    ],
  },

  study: {
    grammar: [
      ["approximator + number", "a sample of roughly 40,000 households", "shows a figure is rounded; one approximator only"],
      ["a fraction of + noun", "a fraction of the gap that routinely separates employed from unemployed respondents", "a very small part of something larger"],
      ["vague quantifier", "only a handful of countries have applied it systematically", "very few, without giving a number"],
      ["just over + fraction", "just over a quarter of adults in Dunmere (27%) often felt lonely", "places an exact figure next to a familiar fraction"],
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
    "Khi viết Task 1 có nhiều bảng số liệu, đừng tả từng dòng. Trước khi viết, hãy tìm 2–3 mối liên hệ giữa các bộ số liệu (thu nhập tăng nhưng mức hài lòng không tăng…) và đưa vào phần overview. Luôn kiểm tra lại: 22% là \"more than one in five\", không phải \"about a quarter\". Chỉ dùng một từ ước lượng: không viết \"approximately about\".",
};
