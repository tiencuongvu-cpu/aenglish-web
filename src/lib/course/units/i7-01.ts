/** Academic IELTS Band 7–8, Unit 1, "Precision with numbers". Original material. The demographer, her province study, the city projection and all data are invented. */
import type { CourseUnit } from "../types";

export const I7_01: CourseUnit = {
  level: "I7",
  no: 1,
  code: "I7-01",
  title: "Precision with numbers",
  theme: "Population and ageing",
  topic: "society",
  ielts: "Reading TFNG precision · Listening Part 4 · Task 1 line graph · Speaking Part 1",
  goals: [
    "answer True / False / Not Given questions where a single qualifier (almost, more than, by, mainly) decides the answer",
    "use prepositions (from, to, by, at, of) and approximation (just over, well under, roughly) so that every figure you report is exactly right",
    "take notes on a Listening Part 4 lecture about population projections and catch figures that the speaker corrects",
    "stress numbers and contrasts clearly, so that thirteen and thirty or 2% and 2 points are never confused",
    "give extended Part 1 answers that are precise, natural and well supported",
    "write a Task 1 line graph report with exact figures and a clear overview, and a Task 2 opinion essay on retirement age",
  ],

  warmup: {
    intro: "Work in pairs. Discuss the questions, then compare your guesses with another pair. Do not look anything up: the point is to notice how confident you feel about numbers.",
    questions: [
      "At what age do you think a person becomes 'old'? Has that age changed since your grandparents were young?",
      "Do you think the average age of people in your city is rising or falling? What makes you think so?",
      "When you read a statistic in the news, what do you check before you believe it?",
    ],
  },

  reading: {
    title: "Counting the years",
    lead: "Population ageing is one of the most quoted trends of our time, yet the figures behind it are often reported loosely. A demographer explains why precision matters.",
    paras: [
      "Few statistics are repeated as often, or as carelessly, as those describing population ageing. A headline announcing that \"one in four people will soon be old\" sounds alarming, but it tells the reader almost nothing until three questions have been answered: old by what definition, by which year, and compared with what? According to Dr Phạm Minh Châu, a demographer who has spent fifteen years modelling population change in coastal provinces, most public misunderstanding of ageing comes not from false figures but from accurate figures that have been stripped of their context.",
      "Demographers usually rely on three measures. The first is the median age, the point at which exactly half the population is older and half is younger. The second is the share of the population aged 65 and over, a threshold chosen largely for convenience, since it once coincided with the age at which many workers in industrialised countries began to receive a pension. The third, and the most frequently misused, is the old-age dependency ratio: the number of people aged 65 and over for every hundred people of working age, conventionally defined as 15 to 64. A ratio of 20 means that there are five people of working age for each older person; a ratio of 40 means that there are only two and a half.",
      "Each measure can be made to tell a slightly different story. In one coastal province studied by Châu's team, the median age rose from 27 to 34 between 2000 and 2025, a change that sounds modest. Over the same period, however, the share of residents aged 65 and over climbed from 6.8% to 11.9%, and the dependency ratio almost doubled. \"Journalists naturally choose whichever number makes the best headline,\" Châu observes. \"The problem is that readers then compare a median age from one article with a percentage from another and conclude that the experts disagree, when in fact they are describing the same population.\"",
      "A second source of confusion lies in the way change itself is expressed. When the share of older residents moves from 10% to 12%, it has risen by two percentage points, but by 20 per cent. Both statements are correct, yet they create very different impressions, and a careless report may use the larger figure to suggest a crisis or the smaller one to suggest that nothing much is happening. Châu's own rule is to give the starting point and the end point whenever space allows, so that readers can judge the size of the change for themselves.",
      "It is widely assumed that societies age mainly because people are living longer. Longevity certainly plays a part: life expectancy at birth in the province increased by roughly six years over the quarter-century. Yet Châu's models attribute well over half of the province's ageing to a different cause altogether: the fall in the fertility rate, from about 2.4 children per woman in 2000 to 1.7 in 2025. When fewer children are born, each new cohort entering adulthood is smaller than the one before it, and older age groups therefore make up a growing share of the total even if nobody lives a single day longer. Locally, this effect can be partly offset by migration, since young adults tend to move to towns in search of work. In the province's two largest towns, the median age has plateaued for a decade thanks to an inflow of workers, while in several rural districts the departure of the same young people has accelerated ageing considerably.",
      "Speed is the other dimension that headlines tend to ignore. In several Western European countries, the share of people aged 65 and over took more than a century to double from 7% to 14%. A number of East Asian economies have completed the same transition in roughly twenty-five years, and projections suggest that some countries in South-East Asia may move faster still. The significance of this is practical rather than symbolic. A slow transition gives governments decades to adjust pension systems, train care workers and adapt housing, whereas a rapid one compresses all of these tasks into a single generation, and in many places the pace of ageing has already outpaced the institutions meant to respond to it.",
      "Châu is equally wary of the opposite error, which is to treat every older person as a dependant. The dependency ratio, by definition, counts everyone over 64 as outside the workforce, yet in her surveys almost a third of residents aged 65 to 74 were still earning an income, many of them in family businesses or farming. A separate criticism concerns the meaning of age itself. Some demographers have proposed measures based on remaining life expectancy rather than years already lived, arguing that a 70-year-old today may be biologically comparable to a 60-year-old two generations ago. These measures produce far less dramatic projections. They are not, Châu stresses, a reason to ignore the strain that ageing places on health and pension budgets, particularly once older residents come to outnumber children, as they are expected to do in the province before 2045. But they do suggest that the strain has sometimes been overstated.",
      "None of this means that numbers about ageing should be distrusted. Châu's point is narrower: a figure without its definition, its baseline and its time frame is not really information at all. When her students present their findings, she asks them to apply a simple test. Could a reader who sees only this sentence tell what was measured, over what period and by how much? If not, the sentence needs rewriting. It is a standard, she admits, that she does not always meet herself, but one that has made her far more cautious about the word \"soon\".",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this. At Band 7–8 the trap is usually one small word: check every qualifier (almost, more than, mainly, every, by) against the passage. FALSE means the passage contradicts the statement; NOT GIVEN means it says nothing either way.",
        items: [
          { q: "Dr Châu believes that most public misunderstanding of ageing is caused by incorrect statistics.", answer: "FALSE" },
          { q: "An old-age dependency ratio of 40 means there are two and a half people of working age for every person aged 65 and over.", answer: "TRUE" },
          { q: "In the province studied, the dependency ratio more than doubled between 2000 and 2025.", answer: "FALSE" },
          { q: "A rise in the share of older residents from 10% to 12% can accurately be described as an increase of 20 per cent.", answer: "TRUE" },
          { q: "The province's fertility rate fell below two children per woman before 2010.", answer: "NOT GIVEN" },
          { q: "Western European governments have adapted their pension systems more successfully than governments in East Asia.", answer: "NOT GIVEN" },
          { q: "Dr Châu admits that her own writing does not always pass the test she sets her students.", answer: "TRUE" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C. Two options in each question are partly true; choose the one that answers the question exactly.",
        items: [
          {
            q: "According to the writer, why does the speed of population ageing matter?",
            options: [
              "It shows which countries have the highest life expectancy.",
              "It decides how much time a country has to prepare its services.",
              "It explains why the 65 threshold is no longer useful.",
            ],
            answer: 1,
          },
          {
            q: "Some demographers have proposed new measures of ageing because",
            options: [
              "many people over 65 are still earning an income.",
              "the dependency ratio ignores the effect of migration.",
              "people of a given age today may be healthier than people of that age in the past.",
            ],
            answer: 2,
          },
          {
            q: "What is the main point of the final paragraph?",
            options: [
              "A figure is only useful when its definition, baseline and time frame are clear.",
              "Statistics about ageing are generally too unreliable to be trusted.",
              "Students tend to write less precisely than experienced researchers.",
            ],
            answer: 0,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
        items: [
          "Châu recommends giving the starting point and the [[end point]] of any change.",
          "Life expectancy at birth in the province rose by roughly [[six years]] between 2000 and 2025.",
          "Many of the residents aged 65 to 74 who still earned an income worked in [[family businesses]] or farming.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["longevity", "noun", "long life; how long people live", "Better diets and safer workplaces have both contributed to greater longevity."],
      ["fertility rate", "noun phrase", "the average number of children born to each woman in a population", "A fertility rate of about 2.1 keeps a population stable in the long term."],
      ["cohort", "noun", "a group of people born or starting something in the same period", "The 2010 cohort of graduates entered a very different job market."],
      ["projection", "noun", "a calculation of a future figure based on what is known now", "Official projections suggest the city will need twice as many care homes by 2040."],
      ["plateau", "verb / noun", "stop rising or falling and stay at about the same level", "After years of rapid growth, the number of new students has plateaued."],
      ["outpace", "verb", "grow or develop faster than something else", "Demand for nurses has outpaced the supply of trained staff."],
      ["offset", "verb", "balance one effect with an opposite one, so the total changes less", "Higher fees were partly offset by new grants for low-income families."],
      ["outnumber", "verb", "be greater in number than another group", "In some villages, grandparents now outnumber school-age children."],
      ["dependency ratio", "noun phrase", "the number of people too young or too old to work for every hundred people of working age", "A rising dependency ratio puts pressure on public finances."],
      ["threshold", "noun", "a level or point at which something starts or changes", "Households below the income threshold receive free health insurance."],
      ["overstate", "verb", "make something seem bigger or more important than it really is", "The report overstated the cost of the scheme by counting some expenses twice."],
      ["negligible", "adj", "so small that it is not important", "The effect of the new tax on most families was negligible."],
      ["taper off", "phrasal verb", "become gradually smaller or less frequent", "Visitor numbers usually taper off after the summer holidays."],
      ["attribute (something) to", "verb", "say that something is caused by a particular thing", "Researchers attribute the fall in road deaths to stricter helmet laws."],
      ["marginal", "adj", "very small in size or importance", "The new timetable made only a marginal difference to journey times."],
      ["strain", "noun", "pressure that makes a system or person work too hard", "The heatwave put a severe strain on the city's electricity supply."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Most experts [[attribute]] the ageing of the population to falling birth rates rather than longer lives.",
          "Growth in the number of retired people has [[outpaced]] the growth in the number of care workers.",
          "Unemployment rose sharply at first and then [[plateaued|levelled off]] at around 6%.",
          "The loss of young workers was partly [[offset]] by people returning from the cities.",
          "Some newspapers [[overstated]] the problem by quoting only the most dramatic projection.",
          "Applications rose quickly in the first week and then began to [[taper]] off.",
          "The difference between the two estimates was [[negligible|marginal]]: fewer than fifty people.",
          "Each [[cohort]] of school leavers is now smaller than the one before.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that completes each sentence most naturally.",
        items: [
          { q: "Rapid ageing places a heavy ___ on pension budgets.", options: ["strain", "stress", "pressing"], answer: 0 },
          { q: "The ___ rate has fallen to 1.7 children per woman.", options: ["fertile", "fertility", "fertilised"], answer: 1 },
          { q: "Official population ___ suggest a peak in 2045.", options: ["projects", "projectors", "projections"], answer: 2 },
          { q: "The share of over-65s has passed the 14% ___.", options: ["threshold", "border", "edge"], answer: 0 },
          { q: "The improvement was only ___, far smaller than the minister claimed.", options: ["marginally", "marginal", "margin"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Prepositions and approximation for data",
    notice:
      "Find these phrases in the passage and say what each preposition or approximation tells you: rose from 27 to 34 / climbed from 6.8% to 11.9% / has risen by two percentage points / increased by roughly six years / well over half / almost a third. Which phrase gives the size of the change, and which gives the start and end? Does almost a third mean more or less than 33%?",
    rules: [
      ["rise / fall FROM x TO y", "The median age rose from 27 to 34 between 2000 and 2025.", "from = the starting point, to = the end point. In Task 1, giving both lets the reader see the change; it is the safest way to report a trend."],
      ["rise / fall BY + the size of the change", "It has risen by two percentage points.", "by = the difference. 'Rose 2%' is ambiguous. When both figures are percentages, the change between them is in percentage points."],
      ["a rise / fall / drop OF + figure; IN + what changed", "There was a fall of 0.7 in the fertility rate.", "of + the amount, in + the thing that changed. Never 'a rise of the number'. Nouns of change let you vary your sentences in Task 1."],
      ["stand at / peak at / level off at / reach + figure", "The figure stood at 9.3% in 2025 and levelled off at just under 10%.", "at = a single point on the graph. reach takes no preposition: reached 18.2%, not reached to 18.2%."],
      ["approximation + figure: just / well / roughly / almost / nearly", "almost a third of residents aged 65 to 74 were still earning an income", "almost / nearly / just under = a little below; just over = a little above; well over / well under = clearly above or below; roughly / around = close, either side. Choose the word that is true of the exact figure."],
    ],
    signals: {
      head: ["Exact figure", "Precise approximation", "Wrong"],
      rows: [
        ["31%", "just under a third / almost a third", "over a third"],
        ["52%", "just over half / a slight majority", "nearly half"],
        ["68%", "roughly two thirds / just over two thirds", "almost three quarters"],
        ["9.8%", "just under 10% / almost one in ten", "around one in five"],
      ],
    },
    trap: [
      { wrong: "The proportion of over-65s increased 3% from 9% to 12%.", right: "The proportion of over-65s increased by 3 percentage points, from 9% to 12%.", why: "Without by the reader cannot tell whether 3% is the end point or the change, and from 9 to 12 is a 3-point (33%) rise, not a 3% rise." },
      { wrong: "The number of elderly people was increased sharply after 2020.", right: "The number of elderly people increased sharply after 2020.", why: "Rise, increase, fall and decline describe what happened, not what someone did, so they are active. Vietnamese 'được tăng' does not need a passive here." },
      { wrong: "Nearly 40% of residents were over 60 (the table shows 41%).", right: "Just over 40% of residents were over 60.", why: "Nearly means a little below the figure. At Band 8 the approximation must be true for the exact number in the table." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct preposition",
        instruction: "Choose the best answer.",
        items: [
          { q: "The share of residents over 65 rose ___ 6.8% in 2000 to 11.9% in 2025.", options: ["at", "from", "by"], answer: 1 },
          { q: "Life expectancy increased ___ roughly six years.", options: ["by", "to", "of"], answer: 0 },
          { q: "There was a sharp increase ___ the number of single-person households.", options: ["of", "on", "in"], answer: 2 },
          { q: "The fertility rate fell to 1.7 and has remained ___ that level since.", options: ["at", "on", "in"], answer: 0 },
          { q: "The population is projected to peak ___ 2045 and decline after that.", options: ["on", "in", "at"], answer: 1 },
          { q: "Spending on pensions reached ___ of the budget in 2030.", options: ["to 18%", "at 18%", "18%"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Precise approximation",
        instruction: "Complete each sentence with ONE word so that it is true for the figure in brackets.",
        items: [
          "[[Just]] over half of the respondents agreed. (52%)",
          "The figure fell to [[almost|nearly]] a third. (32%)",
          "Well [[under]] a tenth of the budget went on care homes. (6%)",
          "The number of centenarians [[roughly|approximately|about]] doubled, from 410 to 830.",
          "There was a fall [[of]] 0.7 in the fertility rate.",
          "By 2045, the share of over-65s is expected to reach just [[over]] 18%. (18.2%)",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from Band 6.5–7 Task 1 reports. Each has one mistake with a preposition, an approximation or the verb of change. Write the correct sentence.",
        items: [
          { q: "The percentage of people over 65 rose 4.1% in 1995 to 18.2% in 2045.", answer: "The percentage of people over 65 rose from 4.1% in 1995 to 18.2% in 2045." },
          { q: "There was a dramatic growth of the number of retired workers.", answer: "There was dramatic growth in the number of retired workers. (or: a dramatic increase in the number of …)" },
          { q: "The figure for the Delta region reached to 9.8% in 2045.", answer: "The figure for the Delta region reached 9.8% in 2045." },
          { q: "Nearly half of the residents were over 50, at 53%.", answer: "Just over half of the residents were over 50, at 53%." },
          { q: "The unemployment rate rose from 4% to 6%, a rise of 2%.", answer: "The unemployment rate rose from 4% to 6%, a rise of 2 percentage points." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 4: Why population projections go wrong",
    context: "You will hear part of a university lecture on demography. The lecturer explains how population projections are made and why some of them prove inaccurate. You have time to read the notes before you listen.",
    speakers: {
      Lecturer: "male, British, university lecturer in demography, clear and relaxed",
    },
    script: [
      ["Lecturer", "Good morning, everyone. Last week we looked at how demographers measure population ageing. Today I want to turn to the future, and specifically to population projections: how they're made, and why they so often turn out to be wrong."],
      ["Lecturer", "A projection is essentially a calculation. You start with today's population, broken down by age and sex, and then you make assumptions about three things: births, deaths and migration. Apply those assumptions year by year, and you get a picture of the population in, say, 2050. Now, it's important to distinguish a projection from a forecast. A projection simply says what will happen if the assumptions hold. A forecast claims that this is what will actually happen. Most official agencies publish projections, but the media almost always report them as forecasts."],
      ["Lecturer", "So which assumption causes the most trouble? When I ask this question, most students guess deaths, because life expectancy seems so hard to predict. In fact, mortality is the most stable of the three. Changes in death rates tend to be gradual, and for older age groups the errors in most projections have been fairly marginal. The real difficulty is fertility. Birth rates can change quickly, in response to the economy, to housing costs, even to a single policy. A number of projections made in the 1970s assumed that fertility would recover to around two children per woman. It didn't. It went on falling and then plateaued at a much lower level, and those projections overstated the future population by millions."],
      ["Lecturer", "Migration is the third source of error. For a whole country it usually matters less, but for a single city it can matter enormously, because it depends on economic shocks, on wages in other places, on decisions taken by governments elsewhere. A colleague once described migration assumptions as 'educated guesses with decimal points'."],
      ["Lecturer", "Let me give you an example from a study of a medium-sized city. In 2005, a projection suggested that the city's population would reach one point six million by 2025. The actual figure turned out to be one point four five million. Sorry, let me write that down properly: 1.45 million. At first sight, that looks like a large error, around 150,000 people. But when we examined it, we found that almost all of the gap came from one source. The projection had assumed that the number of young people arriving from the countryside would stay at its 2005 level. In fact, arrivals began to taper off after 2012, not 2010 as some reports say, because new factories opened in the surrounding provinces and people could find work closer to home. The assumptions about births and deaths, by contrast, were remarkably accurate. The difference they made was negligible."],
      ["Lecturer", "There's a lesson here about how to read projections. Most agencies publish not one projection but several: a high variant, a low variant and a medium one in between. Journalists usually report only the medium variant, as if it were a single fixed number. But the width of the range is itself information. A narrow range means the assumptions are fairly safe. A wide range is a warning."],
      ["Lecturer", "The other lesson concerns time. Projections are far more reliable in the short term than in the long term, and more reliable for older age groups than for younger ones. That might sound surprising, but think about it: everyone who will be over 65 in 2050 has already been born. We know roughly how many of them there are. The people who will be children in 2050 haven't been born yet, and in many cases nor have their parents."],
      ["Lecturer", "So, for your assignment, I'd like you to choose one published projection and compare it with what actually happened. Not a national one, please: I've read forty of those. Choose a city or a province. And when you write it up, don't just say that the projection was too high or too low. Identify which assumption was responsible, and by how much. That's the precision I'm looking for. Right, let's look at the first set of figures."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. In Part 4 there is no break in the middle, so read all the notes first and use the headings to follow the lecture. Listen for corrections: the first figure you hear is not always the answer.",
        items: [
          "A projection shows what will happen if the [[assumptions]] hold.",
          "The media generally report projections as [[forecasts]].",
          "The assumption that causes the most difficulty: [[fertility]]",
          "1970s projections: fertility fell further and then [[plateaued]] at a lower level.",
          "City example: actual population in 2025 = [[1.45]] million",
          "Arrivals from the countryside began to fall after [[2012]].",
          "Journalists usually report only the [[medium]] variant.",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 4: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          {
            q: "What does the lecturer say about assumptions on mortality?",
            options: [
              "They caused the largest errors in projections made in the 1970s.",
              "They are more difficult to make than assumptions about migration.",
              "They have usually produced only small errors for older age groups.",
            ],
            answer: 2,
          },
          {
            q: "What was the main reason for the error in the city projection?",
            options: [
              "Fewer young people moved to the city than expected.",
              "The birth rate in the city fell faster than expected.",
              "New factories in the city attracted more workers than expected.",
            ],
            answer: 0,
          },
          {
            q: "In their assignment, students must",
            options: [
              "compare a national projection with what actually happened.",
              "explain which assumption caused an error and how large its effect was.",
              "produce a new high, low and medium projection for a province.",
            ],
            answer: 1,
          },
        ],
      },
    ],
  },

  pron: {
    title: "Stress on numbers and contrasts",
    explain: [
      "Numbers ending in -teen are usually stressed on the last syllable when you say them alone or at the end of a phrase: thirTEEN, fourTEEN, fifTEEN. Numbers ending in -ty are stressed on the first syllable: THIRty, FORty, FIFty. Make the /n/ at the end of -teen clear and the /t/ in -ty light. If you drop the final /n/, thirteen and thirty sound the same. Before a stressed noun the stress of a -teen number often moves forward (THIRteen YEARS), so the clear final /n/ is then the only signal.",
      "When you correct a number or compare two figures, put strong stress on the part that is different: not FIFteen, FIFty; two percentage POINTS, not two per CENT; it rose in the DELta region but fell in the HIGHlands. The rest of the sentence stays light.",
      "In Speaking, clear stress on figures and contrasts helps the examiner follow you without effort, which supports both your Pronunciation and your Fluency and Coherence scores.",
    ],
    drill: [
      "thirTEEN · THIRty · fourTEEN · FORty · fifTEEN · FIFty",
      "The ratio rose from thirTEEN to THIRty.",
      "THIRteen YEARS · FOURteen PEOple (stress moves forward before a stressed noun: keep the final /n/)",
      "It wasn't FIFteen per cent. It was FIFty.",
      "It rose by two percentage POINTS, not two per CENT.",
      "The median age went UP, but the birth rate went DOWN.",
      "Not after twenty TEN: after twenty TWELVE.",
      "In the HIGHlands it doubled; in the DELta it hardly moved.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the main stress?",
        instruction: "Read each mini-dialogue aloud. Choose the word in B's answer that carries the main stress.",
        items: [
          { q: "A: Was it fourteen per cent? B: No, it was forty per cent.", options: ["No", "forty", "cent"], answer: 1 },
          { q: "A: Did the share rise by three per cent? B: It rose by three percentage points.", options: ["rose", "three", "points"], answer: 2 },
          { q: "A: So births went up after 2010? B: Deaths went up after 2010.", options: ["Deaths", "up", "2010"], answer: 0 },
          { q: "A: Did it peak in 2035? B: It peaked in 2045.", options: ["peaked", "in", "forty-five"], answer: 2 },
          { q: "A: Is that the figure for the whole province? B: It's the figure for the youngest district.", options: ["It's", "youngest", "figure"], answer: 1 },
          { q: "A: The ratio is about twenty, right? B: It's about thirty now.", options: ["about", "thirty", "now"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Are you good at remembering numbers, such as phone numbers or dates?",
      "Do you spend much time with older people in your family?",
      "What do people of your grandparents' age usually do in their free time where you live?",
      "What do you think is the best age to be? Why?",
    ],
    card: {
      cue: "Describe an older person who has had a positive influence on you.",
      points: ["who this person is", "how you know them", "what they do or used to do"],
      explain:
        "and explain why they have influenced you. In your minute, note one precise detail for each point (an age, a year, a number, a place): precise details make a long turn sound real and give you natural chances to use less common vocabulary. In Part 1, aim for two or three sentences: a direct answer, a reason, and one specific detail, not a speech.",
    },
    notes: [
      "Mr Lâm, 74, retired bridge engineer, my building",
      "free maths club, Saturday, 2019 onwards, about a dozen kids",
      "estimate first, then calculate; 'a number without a unit is gossip'",
      "my habit: check figures, sense of scale",
      "ageing ≠ decline; still learning (Python at 72)",
    ],
    model: {
      band: "around Band 8",
      text:
        "The person I'd like to talk about is Mr Lâm, who lives two floors below me in our apartment block in Hà Nội. He's seventy-four now and he spent most of his career as a bridge engineer, so he's worked on projects all over the north of the country.\n\nI got to know him in 2019, when he started a free maths club for the children in the building on Saturday mornings. I wasn't a child any more, I was in my last year of high school, but my mother persuaded me to go along and help, and I ended up staying for nearly three years. There were usually about a dozen kids, and he had this wonderful way of making numbers feel concrete. Before anyone was allowed to calculate anything, he'd make us estimate the answer first, roughly, in our heads. His favourite saying was that a number without a unit is just gossip, which the children found hilarious, but it stuck with me.\n\nAs for why he's influenced me, I think it's mainly a habit of mind. Whenever I see a statistic now, in the news or in an article for university, I automatically ask myself: compared with what, and is that a lot or a little? I've got a much better sense of scale than I used to have, and I genuinely think that came from him.\n\nBut beyond that, he's changed the way I think about getting older. There's a tendency to talk about ageing purely as a burden, a matter of pensions and hospital beds, and Mr Lâm is a fairly striking counter-example. At seventy-two he taught himself to program in Python, mainly so he could check the kids' homework faster. So whenever I hear someone say they're too old to learn something, I think of him.",
    },
    part3: [
      "Why do you think people in many countries are having fewer children than in the past?",
      "What are the main challenges for a country whose population is ageing quickly?",
      "Should older people be encouraged to keep working after the usual retirement age?",
      "In what ways can younger and older generations benefit from spending more time together?",
    ],
    phrases: [
      "The person I'd like to talk about is …, who …",
      "I got to know him / her in …, when …",
      "I ended up … for nearly …",
      "He / She had this wonderful way of …",
      "It stuck with me.",
      "As for why …, I think it's mainly …",
      "There's a tendency to talk about … purely as …",
      "… is a fairly striking counter-example.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Line graph",
        task: 1,
        prompt:
          "The graph below shows the percentage of the population aged 65 and over in three regions of a country from 1995 to 2025, with projections to 2045 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Population aged 65 and over, % of total population, three regions, 1995–2045 (2035 and 2045 are projections; practice data)",
          head: ["Year", "Highland region", "Coastal region", "Delta region"],
          rows: [
            ["1995", "4.1", "6.0", "8.2"],
            ["2005", "4.6", "6.9", "9.0"],
            ["2015", "5.8", "7.8", "9.1"],
            ["2025", "8.9", "9.4", "9.3"],
            ["2035", "13.5", "11.6", "9.6"],
            ["2045", "18.2", "13.0", "9.8"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro", idea: "Paraphrase: what, where, when, and that part of the data is projected", develop: ["percentage of the population aged 65 and over → proportion of residents aged 65 or above", "1995–2025, projected to 2045"] },
          { role: "Overview", idea: "Two big features, no figures", develop: ["older share rises in all three regions", "Highland: lowest → highest; Delta: levels off"] },
          { role: "Body 1", idea: "1995–2025: the Delta leads, then the regions converge", develop: ["Delta 8.2 → 9.0, then almost flat (9.1, 9.3)", "Coastal 6.0 → 9.4", "Highland 4.1 → 8.9, most of the rise after 2015"] },
          { role: "Body 2", idea: "Projections 2025–2045: divergence", develop: ["Highland 13.5 → 18.2, more than double its 2025 level", "Coastal 11.6 → 13.0", "Delta just under 10% (9.6, 9.8)"] },
        ],
        model:
          "The graph compares the proportion of residents aged 65 or above in three regions between 1995 and 2025, with projections to 2045.\n\nOverall, the share of older people rose in all three regions and is expected to keep rising. The Highland region moved from the lowest proportion to a projected figure far above the others, whereas the Delta figure levelled off.\n\nIn 1995, older people made up 8.2% of the Delta population, exactly twice the Highland figure of 4.1%, with the Coastal region at 6.0%. The Delta share reached 9.0% by 2005 but then barely changed, standing at 9.3% in 2025. Meanwhile, the Coastal share increased steadily to 9.4%, and the Highland share more than doubled to 8.9%, mostly after 2015, so the three figures converged.\n\nThe projections suggest a sharp divergence. The Highland figure is expected to climb to 13.5% in 2035 and 18.2% in 2045, more than twice its 2025 level, compared with a more gradual rise to 11.6% and then 13.0% in the Coastal region. In the Delta, by contrast, the share is projected to remain just under 10%, at 9.8% in 2045.",
        trap:
          "Two traps cost Band 7 candidates their Task Achievement score here. First, the 2035 and 2045 figures are projections, so report them with future forms (is expected to, is projected to, will), not the past simple. Second, every comparison word must be true of the exact figures: 9.8% is just under 10%, not over 10%; 8.2% is exactly twice 4.1%, so write double or twice, not roughly double; 18.2% is more than twice 8.9%, but 13.0% is not twice 9.4%. Do the arithmetic before you write the word.",
      },
      {
        label: "Writing Task 2 · Opinion",
        task: 2,
        prompt:
          "As people live longer and healthier lives, some argue that the official retirement age should be raised significantly. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–320 words",
        plan: [
          { role: "Intro", idea: "Paraphrase and a qualified position", develop: ["agree that it should rise, but gradually and not equally for every job"] },
          { role: "Body 1", idea: "Why a rise is justified", develop: ["longevity + falling fertility = fewer workers per pensioner", "a later retirement age eases the strain and lets healthy people keep contributing"] },
          { role: "Body 2 + conclusion", idea: "Why it must be gradual and flexible", develop: ["manual workers vs office workers: different bodies at 65", "partial retirement, earlier pension for physically demanding jobs", "restate: raise it, but fairly"] },
        ],
        model:
          "In many countries, people now live considerably longer than their grandparents did, and they often remain in good health well into their seventies. This has led some to argue that the age at which people can claim a state pension should be raised substantially. I agree that it should rise, but only gradually and in a way that recognises how different working lives can be.\n\nThe case for a later retirement age is largely a matter of arithmetic. When pension systems were designed, relatively few people lived for long after they stopped working. Today, greater longevity combined with a falling birth rate means that each retired person is supported by fewer workers than ever before. Unless something changes, either taxes on the working population will have to rise sharply or pensions will lose much of their value. Raising the retirement age eases this strain, and it also allows healthy, experienced people to keep contributing, which many of them would welcome. A retired engineer or teacher of sixty-five often has two decades of useful knowledge left to offer.\n\nHowever, a sharp, uniform increase would be deeply unfair. Life expectancy is an average, and it hides large differences between occupations. Someone who has spent forty years doing physical work on a building site or in a factory is unlikely to be able to continue at seventy-two, whereas an office worker may find it relatively easy. A sensible policy would therefore raise the age slowly, perhaps by a few months each year, so that people can plan ahead, and it would allow those in physically demanding jobs to retire earlier or move to part-time work without losing their entire pension.\n\nIn conclusion, rising life expectancy makes a later retirement age both reasonable and, in the long run, unavoidable. The challenge is to introduce it fairly, so that the cost is not carried by those whose working lives have already been the hardest.",
      },
    ],
  },

  study: {
    grammar: [
      ["rise FROM … TO … (start and end point)", "the median age rose from 27 to 34 between 2000 and 2025", "give both figures so the reader can judge the size of the change"],
      ["rise BY + the size of the change", "it has risen by two percentage points", "by = the difference; between two percentages, the change is in percentage points"],
      ["precise approximation", "almost a third of residents aged 65 to 74 were still earning an income", "almost = a little below; the word must be true of the exact figure"],
      ["projection + future form + at", "the share is projected to remain just under 10%, at 9.8% in 2045", "future forms for projected data; at for a single point"],
    ],
    vocab: [
      ["longevity", "long life; how long people live"],
      ["fertility rate", "average number of children per woman"],
      ["cohort", "a group born or starting in the same period"],
      ["plateau", "stop rising and stay level"],
      ["offset", "balance with an opposite effect"],
      ["attribute something to", "say it is caused by"],
      ["overstate", "make something seem bigger than it is"],
      ["negligible", "too small to matter"],
    ],
    phrases: [
      "stripped of their context",
      "a threshold chosen largely for convenience",
      "rise by two percentage points",
      "attribute well over half of … to …",
      "make up a growing share of the total",
      "be partly offset by",
      "put a strain on health and pension budgets",
      "be projected to remain just under 10%",
    ],
    sentences: [
      "Each measure can be made to tell a slightly different story.",
      "None of this means that numbers about ageing should be distrusted.",
      "The case for a later retirement age is largely a matter of arithmetic.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "The share of over-65s rose [[from]] 6.8% to 11.9%.",
        "It has risen [[by]] two percentage points, not two per cent.",
        "Life expectancy is only part of the story: most ageing is [[attributed]] to falling birth rates.",
        "In the two largest towns, the median age has [[plateaued]] for a decade.",
        "The departure of young people was not [[offset]] by new arrivals in rural districts.",
        "[[Almost|Nearly]] a third of residents aged 65 to 74 were still working (31%).",
        "The figure is projected to level off [[at]] 9.8% in 2045.",
        "The difference made by the death-rate assumptions was [[negligible]].",
        "Older residents are expected to [[outnumber]] children before 2045.",
        "Rapid ageing places a serious [[strain]] on pension budgets.",
      ],
    },
  ],

  vnTip:
    "Ở Band 7, thí sinh Việt Nam hay mất điểm Task 1 vì những lỗi rất nhỏ về số liệu: viết \"increased 3%\" khi số liệu tăng từ 9% lên 12% (phải là \"by 3 percentage points\"), dùng \"nearly\" cho số lớn hơn mốc (41% không phải \"nearly 40%\" mà là \"just over 40%\"), hoặc dùng thì quá khứ cho số liệu dự báo (phải dùng \"is expected to\", \"is projected to\"). Trước khi viết, hãy tự tính lại từng phép so sánh như \"double\", \"a third\", \"half\". Với câu TFNG, gạch chân các từ hạn định như almost, more than, mainly, every: một từ sai là cả câu thành FALSE.",
};
