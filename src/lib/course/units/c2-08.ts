/** C2 Unit 8, "Explaining science". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C2_08: CourseUnit = {
  level: "C2",
  no: 8,
  code: "C2-08",
  title: "Explaining science",
  theme: "Science communication",
  topic: "science",
  ielts: "C2 Proficiency Writing: essay and review; C2 Proficiency Speaking: long turn and collaborative task; C2 Proficiency Reading Part 7: multiple matching; C2 Proficiency Listening Part 2: following and summarising an academic lecture",
  goals: [
    "read a long article on science communication and follow the writer's line of argument",
    "paraphrase and summarise with precision, keeping the exact strength and scope of a claim",
    "follow an academic lecture and complete notes at Band 8–9 level",
    "speak clearly about technical subjects, using chunking, stress and signposting",
    "explain a complex idea simply, discussing pictures with a partner and speaking for two minutes on a question card (C2 Proficiency Speaking)",
    "write a C2 Proficiency essay on scientists and the public, a review of a popular science work and a short, accurate summary of a lecture",
  ],

  warmup: {
    intro: "Discuss these questions with a partner.",
    questions: [
      "Think of the best teacher you have had. How did they make difficult ideas clear?",
      "Where do you usually get news about science and health: television, social media, friends or somewhere else?",
      "Have you ever read a headline about a scientific discovery that turned out to be misleading?",
    ],
  },

  reading: {
    title: "Hearing the tune",
    lead: "Scientists know more than ever, yet explaining what they know has rarely been harder. Why does so much get lost between the laboratory and the public?",
    paras: [
      "Each September, a physics lecturer in Huế runs a simple experiment with her new students. She asks half of them to tap out the rhythm of a familiar song on the desk while their partners try to guess the tune. Before they begin, the tappers usually predict that their partners will guess correctly about half the time. In practice, it is rare for more than two or three in a class of forty to succeed. The tappers can hear the melody in their heads as they tap; their partners hear only a series of knocks. The exercise illustrates what psychologists call the curse of knowledge: once we understand something, we find it remarkably difficult to imagine not understanding it. For scientists trying to explain their work to the public, it is a curse they encounter every day.",
      "The stakes are considerable. Decisions about energy, food safety, public health and the environment increasingly depend on scientific evidence, and in a democracy those decisions are shaped, at least in part, by what ordinary citizens believe. Yet most people encounter science not through journals or lectures but through news reports, social media and conversation. When those channels distort a finding, the consequences can be real: families may abandon a safe vaccine, or spend money on a remedy that does nothing. Scientists themselves have traditionally received little training in communication, and the systems that reward them, such as promotion and research funding, have tended to value publications in specialist journals far more highly than the patient work of explaining findings to non-specialists.",
      "Part of the difficulty lies in vocabulary. Every field develops its own technical language, and much of it is simply unfamiliar. More troublesome, though, are everyday words that carry a specialised meaning. To a scientist, a theory is a well-tested explanation supported by a large body of evidence; to many members of the public, it is little more than a guess. Similarly, a result described as significant in a research paper is one that is unlikely to have arisen by chance, not necessarily one that matters. A treatment can produce a statistically significant improvement that is, for any individual patient, too small to notice.",
      "Uncertainty presents a subtler problem. Scientists are trained to express findings as probabilities and ranges, and to state the limitations of their methods. To a specialist, a sentence such as \"the results suggest a possible link\" is a careful and honest description of the evidence. To a reader without that training, the same caution can sound like evasion or ignorance. There is therefore a constant temptation, felt by scientists, press officers and journalists alike, to replace qualified statements with confident ones. A study reporting that a food \"may be associated with\" a lower risk of disease can become, within a day or two, a headline announcing that the food prevents it.",
      "It is tempting to blame journalists for such distortions, but the evidence points to a longer chain. Researchers who have compared university press releases with the studies they describe have found that exaggeration frequently begins in the press release itself, written by the institution's own communications staff and approved by the scientists involved. By the time the story reaches a newspaper, the crucial qualifications have often already disappeared. Interestingly, the same researchers found little evidence that cautious press releases attracted less coverage, which suggests that accuracy and attention are not as incompatible as is often assumed.",
      "Metaphor is perhaps the most powerful tool a science communicator possesses, and the most dangerous. Describing DNA as a blueprint, or the immune system as an army, can make an unfamiliar idea instantly graspable. Every metaphor, however, carries assumptions with it. A blueprint implies that a living organism is built according to a fixed plan, which understates the role of environment; an army implies that the body is permanently at war, which may encourage an unhelpful view of illness. The skilled communicator chooses metaphors deliberately, signals where they stop being accurate, and is prepared to abandon them when they begin to mislead.",
      "For much of the twentieth century, public scepticism about science was explained by what is sometimes called the deficit model: people distrusted scientific findings, it was assumed, because they lacked information, and the remedy was to supply more of it. Research over the past few decades has shown this view to be, at best, incomplete. Whether people accept a scientific claim depends heavily on whom they trust, on their values and on whether the claim seems to threaten their way of life. Communication that treats the public as an audience to be corrected tends to fail; communication that treats people as partners is more likely to succeed. In one project in the Mekong Delta, for instance, rice farmers and soil scientists measured salt levels in the fields together, and the farmers' detailed knowledge of local conditions improved the scientists' models as much as the data improved the farmers' planting decisions.",
      "None of this means that science should be simplified until it becomes inaccurate. Good explanation is better understood as translation than as simplification: the aim is to carry the meaning of a finding, including its uncertainty, into language that a non-specialist can use. That requires precision about what a study did and did not show, honesty about what remains unknown, and, above all, the imaginative effort to hear the explanation from the listener's side. The tappers in Huế can hear the tune perfectly well. The challenge is to remember that nobody else can.",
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
            q: "In which paragraph does the writer describe a classroom experiment involving a familiar song?",
            answer: 0,
          },
          {
            q: "explain why public understanding of science matters in a democracy?",
            answer: 1,
          },
          {
            q: "point out that some everyday words have a special meaning for scientists?",
            answer: 2,
          },
          {
            q: "explain how careful statements of uncertainty can be misunderstood?",
            answer: 3,
          },
          {
            q: "suggest that exaggeration often starts before journalists are involved?",
            answer: 4,
          },
          {
            q: "warn that comparisons used to explain ideas can also mislead?",
            answer: 5,
          },
          {
            q: "describe an older explanation of why people distrust science?",
            answer: 6,
          },
          {
            q: "compare good explanation to translation?",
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
            q: "What does the tapping exercise in paragraph A illustrate?",
            options: ["Students overestimate how much others can understand from what they share.", "Most people cannot recognise music from rhythm alone.", "Physics students learn best through practical exercises.", "Listeners usually guess the song correctly."],
            answer: 0,
          },
          {
            q: "What surprising finding is reported in paragraph E?",
            options: ["Newspapers rarely read university press releases.", "Cautious press releases did not seem to receive much less attention.", "Scientists usually refuse to approve press releases.", "Most press releases are written by journalists."],
            answer: 1,
          },
          {
            q: "What is the purpose of the Mekong Delta example in paragraph G?",
            options: ["to show that farmers distrust scientific data", "to show that the deficit model works well in rural areas", "to show the benefits of treating the public as partners", "to show that metaphors confuse non-specialists"],
            answer: 2,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Once we understand something, we suffer from the [[curse of knowledge|curse]] and cannot imagine not understanding it.",
          "To many members of the public, a theory is little more than a [[guess]].",
          "To a reader without training, scientific caution can sound like evasion or [[ignorance]].",
          "Exaggeration often begins in the [[press release]], before the story reaches a newspaper.",
          "The writer argues that good explanation is better understood as [[translation]] than as simplification.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["non-specialist", "noun", "a person without expert knowledge of a subject", "The book explains climate science clearly for non-specialists."],
      ["statistically significant", "adj", "unlikely to be the result of chance, according to statistical tests", "The difference between the two groups was small but statistically significant."],
      ["qualified", "adj", "(of a statement) limited or made less strong by conditions", "She gave the plan her qualified support, provided the costs were checked."],
      ["evasion", "noun", "avoiding a direct answer or responsibility", "His long answer sounded like evasion rather than honesty."],
      ["distortion", "noun", "a change that makes information false or misleading", "The report was a distortion of what the minister had actually said."],
      ["exaggeration", "noun", "making something seem bigger or more important than it is", "Calling the result a cure is an exaggeration."],
      ["graspable", "adj", "able to be understood", "A good diagram makes a complex process instantly graspable."],
      ["understate", "verb", "make something seem less important or serious than it is", "The article understates the risks of the new drug."],
      ["scepticism", "noun", "doubt about whether something is true or useful", "The new theory was met with scepticism at first."],
      ["remedy", "noun", "a way of solving a problem", "More teachers are not the only remedy for large classes."],
      ["incompatible", "adj", "not able to exist or work together", "Speed and accuracy are not always incompatible."],
      ["hypothesis", "noun", "an idea that can be tested by experiment or observation", "The team's hypothesis was that the river was warming faster in the city."],
      ["phenomenon", "noun", "something that happens or exists and can be observed", "The heat island effect is a well-documented phenomenon."],
      ["absorb", "verb", "take in heat, light, liquid or energy", "Dark roofs absorb more heat than white ones."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "The headline was a gross [[exaggeration]]: the study involved only twelve mice.",
          "The professor gave a [[qualified]] answer, stressing that more research was needed.",
          "Her first [[hypothesis]] was disproved, so she designed a new experiment.",
          "Concrete and asphalt [[absorb]] heat during the day and release it at night.",
          "There is growing [[scepticism]] about claims made in online health videos.",
          "Using only the most dramatic image may [[understate]] how complex the problem really is.",
        ],
      },
    ],
  },

  grammar: {
    title: "Paraphrase and summary at precision",
    notice:
      "Compare the original phrase with the headline in paragraph D: \"may be associated with a lower risk of disease\" became \"the food prevents it\". List every change in meaning: the modal verb, the verb itself and the strength of the claim. Then find three reporting verbs in paragraphs E and G (found, suggests, has shown) and rank them from weakest to strongest.",
    rules: [
      ["Keep the strength of the claim: may / might / could / is likely to", "A study reporting that a food \"may be associated with\" a lower risk of disease", "a precise paraphrase never turns a possibility into a certainty"],
      ["Match the reporting verb to the evidence: suggest < indicate < show < demonstrate; claim and argue for opinions", "which suggests that accuracy and attention are not as incompatible as is often assumed", "suggest = the evidence points this way; show = the evidence is strong; claim = someone says so, but it may be disputed"],
      ["Keep the scope: some / many / most / all; in this study; under these conditions", "exaggeration frequently begins in the press release itself", "frequently is not always; changing the quantity word changes the claim"],
      ["Change the structure, not the meaning: verb ↔ noun, active ↔ passive", "Research over the past few decades has shown this view to be, at best, incomplete.", "e.g. Recent research has demonstrated that this view is incomplete at best."],
      ["Summarise: keep claim + condition + key evidence; drop examples and repetition", "Good explanation is better understood as translation than as simplification", "one sentence of the main idea, in your own words, with the writer's qualification"],
    ],
    signals: {
      head: ["Original", "Inaccurate paraphrase", "Precise paraphrase"],
      rows: [
        ["The results suggest a possible link.", "The study proved a link.", "The findings point to a possible connection."],
        ["Many people distrust …", "People distrust …", "A large number of people are sceptical of …"],
        ["frequently begins in the press release", "begins in the press release", "often originates in the press release"],
      ],
    },
    trap: [
      { wrong: "The study proves that green tea prevents cancer.", right: "The study suggests that green tea may be associated with a lower risk of some cancers.", why: "A single study rarely proves anything. Keep the original modal and the original scope." },
      { wrong: "Scientists claim that the vaccine is safe. (for a well-tested result)", right: "Trials have shown that the vaccine is safe.", why: "Claim signals doubt. Use show or demonstrate when the evidence is strong, and claim only when the evidence is disputed." },
      { wrong: "Summary: The writer gives the example of the tappers in Huế, then talks about vocabulary, then uncertainty …", right: "Summary: The writer argues that scientists struggle to explain their work because they cannot easily see it from a non-specialist's point of view.", why: "A summary reports the main argument, not the order of the paragraphs." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. The most accurate paraphrase",
        instruction: "Choose the paraphrase that keeps the meaning of the original most precisely.",
        items: [
          { q: "Original: Regular exercise may reduce the risk of some types of heart disease.", options: ["Exercise prevents heart disease.", "Exercising regularly could lower the risk of certain heart conditions.", "Most heart disease is caused by a lack of exercise."], answer: 1 },
          { q: "Original: Few participants reported any side effects.", options: ["Almost no participants said they had side effects.", "No participants had side effects.", "Some participants had serious side effects."], answer: 0 },
          { q: "Original: The data indicate that the decline began earlier than previously thought.", options: ["The data prove that the decline began before scientists thought.", "Scientists were wrong about everything concerning the decline.", "The data point to an earlier start to the decline than was once believed."], answer: 2 },
          { q: "Original: In this sample, women were slightly more likely than men to trust scientists.", options: ["Women trust scientists more than men do.", "Among the people studied, women showed marginally higher trust in scientists than men.", "Men do not trust scientists."], answer: 1 },
          { q: "Original: The author argues that funding should be shared more fairly.", options: ["The author proves that funding is unfair.", "The author contends that funding ought to be distributed more equitably.", "The author reports that funding is now shared fairly."], answer: 1 },
          { q: "Original: There is no evidence that the drug works.", options: ["The drug has been shown not to work.", "The drug does not work.", "Its effectiveness has not been demonstrated."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. The right reporting verb",
        instruction: "Complete each sentence with suggest, show, claim or argue. Use the correct form.",
        items: [
          "Ten large trials have [[shown]] that the treatment reduces deaths by a third.",
          "Early results [[suggest]] that the new rice variety may tolerate salt better, but more tests are needed.",
          "The company [[claims]] that its water filter removes all bacteria, but no independent tests have been published.",
          "In her essay, the writer [[argues]] that scientists should be trained in communication.",
          "The small pilot study [[suggests|suggested]] a possible benefit for older patients.",
        ],
      },
      {
        kind: "open",
        title: "C. Summarise in one sentence",
        instruction: "Write a one-sentence summary of each paragraph of the reading. Use your own words and keep the writer's qualification.",
        items: [
          { q: "Paragraph D (uncertainty)", answer: "Because scientists express results cautiously, non-specialists may hear their caution as ignorance, which tempts communicators to turn tentative findings into confident claims." },
          { q: "Paragraph F (metaphor)", answer: "Metaphors make science easier to understand, but each one carries hidden assumptions, so communicators should use them deliberately and show where they stop being accurate." },
          { q: "Paragraph G (the deficit model)", answer: "Supplying more information does not, on its own, overcome scepticism, because acceptance depends largely on trust and values, so treating the public as partners works better." },
        ],
      },
    ],
  },

  listening: {
    title: "Lecture: the urban heat island",
    context: "You will hear part of a lecture in an environmental science course. The lecturer is explaining why cities are hotter than the countryside around them.",
    speakers: {
      Lecturer: "male, Australian, university lecturer, clear and engaging",
    },
    script: [
      ["Lecturer", "Good morning. Today we're looking at a phenomenon that almost everyone who lives in a large city has experienced, even if they've never heard its name. It's called the urban heat island. Before we start, a quick note on method. In this course, we'll treat every explanation as a hypothesis, something to be tested against data, so as I go through the causes, ask yourself what evidence would support each one. Right. Put simply, a city tends to be noticeably warmer than the countryside that surrounds it, and the difference is usually greatest not in the afternoon, as you might expect, but at night. On a calm, clear night, the centre of a large city can be as much as six or seven degrees warmer than nearby farmland."],
      ["Lecturer", "So why does this happen? There are four main causes, and I'll take them one at a time. The first is the materials that cities are made of. Concrete, brick and asphalt absorb a great deal of heat during the day. Dark surfaces, like road asphalt, are particularly effective at this. Then, after sunset, those materials release the stored heat slowly into the air, which is why the night-time difference is so large."],
      ["Lecturer", "The second cause is the lack of vegetation. In the countryside, plants release water through their leaves, and that process, which is called evapotranspiration, has a cooling effect, rather like sweating does for the human body. Replace fields and trees with buildings and car parks, and you lose most of that natural cooling."],
      ["Lecturer", "The third cause is waste heat. Every car engine, every factory and, increasingly, every air conditioner releases heat into the surrounding air. There's an unfortunate irony here: the hotter a city becomes, the more people use air conditioning, and the more waste heat they produce outdoors. It's a feedback loop."],
      ["Lecturer", "And the fourth cause has to do with the shape of the city itself. Tall buildings on either side of a narrow street create what we call an urban canyon. These canyons trap heat, because the energy reflected from one wall simply hits the wall opposite, and they also block the wind that might otherwise carry the warm air away."],
      ["Lecturer", "Now, how do we actually measure all this? Traditionally, researchers relied on a small number of fixed weather stations, which gave very limited coverage. Today, two methods are far more common. One is thermal imaging from satellites, which shows surface temperatures across an entire city. The other, which I find rather ingenious, involves attaching small sensors to vehicles. In one study here in Southeast Asia, a research team fitted sensors to delivery motorbikes, and within a month they had collected millions of readings from almost every street."],
      ["Lecturer", "Finally, what can be done? The most effective strategies tend to work together. Cool roofs, which are simply roofs painted white or covered with reflective material, can lower the temperature inside a building by several degrees. Planting street trees provides both shade and evapotranspiration. And bringing water back into cities, in the form of parks with lakes or restored rivers, can create noticeably cooler areas around them. None of these is a complete solution on its own, but combined, they can make a measurable difference. Which combination works best depends on the city: a dense old quarter with narrow streets needs a different approach from a new suburb with wide roads and plenty of open space. Next week, we'll look at the health effects of urban heat, particularly for older people, and at how cities can warn residents before a heatwave arrives."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "The temperature difference is usually greatest at [[night]].",
          "Materials such as concrete and asphalt store heat, and [[dark]] surfaces are especially effective at this.",
          "With little vegetation, there is less natural [[cooling]].",
          "Waste heat from air conditioning creates a feedback [[loop]].",
          "Urban canyons trap heat and block the [[wind]].",
          "Heat is measured using thermal imaging from [[satellites]].",
          "Solutions include cool roofs, street trees and bringing [[water]] back into cities.",
        ],
      },
      {
        kind: "choice",
        title: "C2 Proficiency Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "The lecturer compares evapotranspiration to", options: ["the way a fridge works.", "sweating in the human body.", "rain falling on a roof.", "the wind in a forest."], answer: 1 },
          { q: "What does the lecturer find ingenious?", options: ["fixing sensors to delivery motorbikes", "using fixed weather stations", "painting roofs white", "planting trees along rivers"], answer: 0 },
          { q: "What does the lecturer say about the solutions?", options: ["Cool roofs alone are enough in most cities.", "Trees are more effective than water.", "They work best in combination.", "They are too expensive for most cities."], answer: 2 },
        ],
      },
    ],
  },

  pron: {
    title: "Clarity in technical speech",
    explain: [
      "Technical speech is hard to follow when long noun phrases run together. Break them into chunks with a short pause (|): the urban heat island | is a well-documented phenomenon.",
      "Stress the new or key word in each chunk, and say technical terms slowly and fully the first time you use them: phe-NOM-e-non, hy-POTH-e-sis, e-vap-o-tran-spi-RA-tion.",
      "Signpost the structure out loud (The first cause is … / Now, how do we measure this? / Finally, …) so the listener always knows where they are.",
    ],
    drill: [
      "The urban heat island | is a well-documented pheNOMenon.",
      "There are FOUR main causes, | and I'll take them | one at a time.",
      "Dark surfaces | abSORB | a great deal of HEAT.",
      "This process | is called | evapotranspiRAtion.",
      "Our hyPOTHesis | was that the river | was warming FASter.",
      "The difference | was statistically SIGnificant, | but very SMALL.",
      "Now, | how do we actually MEAsure this?",
    ],
    practice: [
      {
        kind: "choice",
        title: "Stress in technical words",
        instruction: "Say each word aloud. Choose the correct stress pattern.",
        items: [
          { q: "phenomenon", options: ["PHE-nom-e-non", "phe-NOM-e-non", "phe-nom-E-non"], answer: 1 },
          { q: "hypothesis", options: ["hy-POTH-e-sis", "HY-poth-e-sis", "hy-poth-E-sis"], answer: 0 },
          { q: "statistically", options: ["STA-tis-ti-cal-ly", "sta-tis-TI-cal-ly", "sta-TIS-ti-cal-ly"], answer: 2 },
          { q: "thermal", options: ["THER-mal", "ther-MAL"], answer: 0 },
          { q: "evaporation", options: ["e-VAP-o-ra-tion", "e-vap-o-RA-tion", "E-vap-o-ra-tion"], answer: 1 },
          { q: "analysis", options: ["an-AL-y-sis", "AN-a-ly-sis", "an-a-LY-sis"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C2 Proficiency",
    part1: [
      "Were you good at science subjects at school?",
      "Do you prefer learning from books, videos or people?",
      "Is there a subject you find difficult to explain to others?",
      "How do you usually check whether something you read online is true?",
    ],
    pictures: [
      "A scientist is explaining her research to a television presenter in front of a camera.",
      "A teenager is watching a popular science video on a tablet late at night.",
      "Visitors are trying hands-on experiments at an interactive science museum.",
      "A newspaper headline reads “Coffee causes cancer!” on a newsstand.",
      "A doctor is drawing a simple diagram to explain an illness to a worried patient.",
    ],
    collab: {
      first: "How effective might these ways of communicating science be?",
      task: "Now look at all the pictures. Imagine that a university is planning a training course for scientists called “Explaining your work to the public”, and these pictures show some of the topics.",
      question: "Talk together about what each picture shows about the challenges of explaining science.",
      decide: "decide which challenge the course should spend most time on.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "Whose responsibility is it to make sure the public understands science?",
      ideas: ["scientists", "the media", "schools"],
      partner: "Can complicated science ever be explained simply without being distorted?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "I'd say the responsibility is shared, but that each group has a distinct role, and problems arise when one of them assumes another will do the work.\n\nScientists are the obvious starting point, since they understand their research better than anyone. Increasingly, I think they have a duty to explain it, particularly when it's publicly funded. The difficulty is that explaining clearly to a non-specialist audience is a skill in itself, one that most researchers have never been trained in, and there's very little reward for it in academic careers. So while I'd want scientists to engage, I'd also want universities to value that work properly.\n\nThe media have enormous reach, but their incentives aren't always aligned with accuracy. A headline claiming that a common food causes cancer attracts far more attention than one explaining that a small study found a weak association in mice. The distortion often isn't deliberate; it comes from compressing a qualified finding into a few dramatic words.\n\nSchools, in my view, have the most important role of all, though perhaps the least obvious one. Rather than teaching science purely as a collection of facts, they could teach how science works: how evidence is gathered, why single studies are rarely conclusive and how to tell a reliable source from a doubtful one. That kind of understanding protects people against misleading headlines far more effectively than any number of corrections.\n\nSo, in summary, scientists should explain, journalists should report responsibly, but it's schools that give the public the tools to judge what they're told.",
    },
    part4: [
      "Why do you think some scientific ideas are misunderstood by the public?",
      "Should scientists be required to explain their research to the public, or is that the job of journalists?",
      "How has the internet changed the way people learn about science?",
    ],
    phrases: [
      "problems arise when one of them assumes …",
      "explaining clearly is a skill in itself",
      "their incentives aren't always aligned with accuracy",
      "compressing a qualified finding into a few dramatic words",
      "the most important role of all, though perhaps the least obvious one",
      "the tools to judge what they're told",
      "Would it be fair to say that …?",
      "To put it another way, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C2 Proficiency Part 1 (essay)",
        task: 2,
        prompt: "Read the two texts below on scientists and the public.",
        texts: [
          {
            title: "Scientists must speak up",
            text: "Much scientific research is paid for by the public, and the public has a right to understand what its money has produced. When scientists stay silent, the space is filled by commentators with no expertise and, sometimes, with something to sell. Researchers who explain their work clearly can correct misunderstandings at their source and show that science is a living process, not a list of fixed facts. Communicating with non-specialists should be treated as a core part of every scientist's job, not an optional extra.",
          },
          {
            title: "Leave it to the communicators",
            text: "Research and communication are different skills, and there is no reason to expect the same person to excel at both. A brilliant laboratory scientist may be a hesitant speaker who, under pressure from an interviewer, oversimplifies or overstates a finding. Specialist science journalists and teachers are trained to translate complex ideas for general audiences while preserving their meaning. Asking every researcher to become a public communicator would take time away from research itself and might well produce more confusion, not less.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "Who should explain science?", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["public funding, filling the vacuum, science as process", "strong on duty; assumes the skill"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["different skills; trained communicators; time cost", "realistic; communicators also distort"] },
          { role: "Own view", idea: "Partnership plus training", develop: [] },
        ],
        model:
          "Whether scientists themselves should explain their research to the public, or leave this task to professional communicators, is the question on which the two texts disagree.\n\nThe first text maintains that public funding of research creates an obligation to make its results understandable to non-specialists. If researchers remain silent, the writer argues, unqualified voices, including some with commercial motives, will dominate the discussion. Scientists who communicate directly can also convey that knowledge develops over time rather than consisting of settled facts. The argument from public funding is persuasive, though the text takes for granted that researchers possess the skills needed to communicate effectively.\n\nThe second text questions precisely that assumption. It contends that conducting research and explaining it to general audiences are distinct abilities, and that an inexperienced scientist facing a journalist may distort a finding through oversimplification. Trained intermediaries, such as science journalists and teachers, are presented as better equipped to make complex ideas accessible without changing their substance, while requiring all researchers to communicate would divert time from their work. This view is realistic, yet it overlooks the fact that intermediaries themselves are a frequent source of exaggeration, particularly in headlines.\n\nIn my view, the choice is a false one. The most effective science communication tends to involve collaboration: researchers who understand their work in depth working alongside communicators who understand their audience. Not every scientist needs to appear on television, but basic training in explaining research clearly would benefit all of them, if only by making their conversations with journalists more accurate.",
        trap: "Paraphrase at C2 changes word class as well as words: \"public funding creates an obligation\" for \"the public has a right to understand what its money has produced\".",
      },
      {
        label: "Writing 2 · C2 Proficiency Part 2 (review)",
        task: 2,
        prompt:
          "A website for students has invited reviews of a popular science book, podcast or video series. Your review should describe the work and its main subject, assess how successfully it makes complex ideas accessible without oversimplifying them, and say what kind of audience it would suit.\n\nWrite your review.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Title and opening", idea: "What it is", develop: [] },
          { role: "Description", idea: "Format and subject", develop: ["podcast on the brain; episodes of 25 minutes"] },
          { role: "Assessment", idea: "Accessibility vs accuracy", develop: ["analogies and guests; corrections episode; occasional overreach"] },
          { role: "Audience", idea: "Who it suits", develop: [] },
        ],
        model:
          "Inside the Grey Matter: a podcast that respects its listeners\n\nScience podcasts are not in short supply, but few manage to be as entertaining and as scrupulous as Inside the Grey Matter, a weekly series about the human brain presented by a neuroscientist and a former radio journalist.\n\nEach episode lasts around twenty-five minutes and takes a single question as its starting point: why we forget names, whether multitasking is a myth, what actually happens when we sleep. The presenters typically begin with a familiar experience, introduce a researcher working on the topic, and then gradually build up an explanation of the underlying science.\n\nThe programme's greatest strength is the way it handles complexity. Analogies are used generously, but they are always followed by an honest account of where the analogy breaks down. When the presenters compare memory to a library, for instance, they immediately point out that, unlike books, memories are rebuilt every time we recall them, and often altered in the process. The result is an explanation that is simple without being false.\n\nEqually impressive is the series' willingness to admit uncertainty. Guests are regularly asked how confident they are in their findings, and one memorable episode was devoted entirely to correcting claims made in earlier programmes in the light of new research. That alone sets it apart from most popular science.\n\nThe podcast is not flawless. Occasionally, in an effort to end an episode on a practical note, the presenters offer advice that goes slightly beyond what the research they have described can support, and listeners would be wise to treat these tips with a degree of scepticism.\n\nThese are minor reservations, however. Inside the Grey Matter would suit curious secondary-school students, university students outside the sciences and anyone who wants to understand the brain without wading through textbooks. It is popular science at its most intelligent.",
      },
      {
        label: "Writing 3 · Summarise a lecture",
        task: 2,
        prompt:
          "Write a summary of the lecture on the urban heat island for a classmate who missed it. Include the definition, the four causes and the main solutions. Use your own words and do not include minor examples.",
        target: "100–130 words",
        plan: [
          { role: "Sentence 1", idea: "Definition and key fact", develop: ["cities warmer than surroundings, especially at night"] },
          { role: "Sentences 2–3", idea: "Four causes, grouped", develop: ["heat-storing materials, little vegetation", "waste heat, urban canyons"] },
          { role: "Sentence 4", idea: "Measurement, briefly", develop: ["satellite thermal images, mobile sensors"] },
          { role: "Sentence 5", idea: "Solutions and the qualification", develop: ["cool roofs, trees, water; most effective together"] },
        ],
        model:
          "The lecture explained the urban heat island, the tendency of cities to be warmer than the surrounding countryside, a difference that is usually greatest at night. The lecturer identified four causes. Building materials such as concrete and asphalt store heat during the day and release it after dark, while the lack of vegetation removes the natural cooling that plants provide. In addition, vehicles, industry and air conditioning add waste heat, and narrow streets between tall buildings trap warm air and reduce wind. The effect is now measured mainly through satellite thermal imaging and sensors fitted to vehicles. Finally, the lecturer argued that cool roofs, street trees and urban water can reduce temperatures, but that they are most effective when combined.",
        trap: "A summary keeps the lecturer's qualification (most effective when combined) and leaves out colourful details such as the delivery motorbikes.",
      },
    ],
  },

  study: {
    grammar: [
      ["modal + be associated with (keeping the strength of a claim)", "may be associated with", "a possibility, not a cause"],
      ["reporting verb: suggest", "which suggests that accuracy and attention are not as incompatible as is often assumed", "the evidence points this way, without proving it"],
      ["has shown + object + to be", "Research over the past few decades has shown this view to be, at best, incomplete.", "a strong verb for strong evidence; at best limits the claim"],
      ["better understood as X than as Y", "Good explanation is better understood as translation than as simplification", "a precise way to correct a common view"],
    ],
    vocab: [
      ["non-specialist", "a person without expert knowledge"],
      ["qualified", "limited by conditions"],
      ["distortion", "a misleading change"],
      ["scepticism", "doubt"],
      ["incompatible", "not able to exist together"],
      ["phenomenon", "something that can be observed"],
    ],
    phrases: ["the curse of knowledge", "a large body of evidence", "arise by chance", "state the limitations", "attract coverage", "instantly graspable", "treat the public as partners", "hear the explanation from the listener's side"],
    sentences: ["The stakes are considerable.", "Uncertainty presents a subtler problem.", "Metaphor is perhaps the most powerful tool a science communicator possesses, and the most dangerous."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "Early results [[suggest]] a possible link, but the study is too small to be certain.",
        "Ten large trials have [[shown|demonstrated]] that the treatment is effective.",
        "A precise paraphrase keeps the [[scope|strength]] of the original claim.",
        "Concrete and asphalt [[absorb]] heat during the day.",
        "The heat island effect is a well-documented [[phenomenon]].",
        "The headline was an [[exaggeration]] of what the researchers had found.",
      ],
    },
  ],

  vnTip: "Khi tóm tắt hoặc paraphrase, đừng chỉ thay từ đồng nghĩa: hãy kiểm tra ba thứ của câu gốc là độ chắc chắn (may, suggest, show), phạm vi (some, most, all) và điều kiện (in this study, under these conditions). Ở C2 Proficiency Listening Part 2, đọc trước các chỗ trống và đoán loại từ cần điền, vì bài giảng chỉ nói một lần.",
};
