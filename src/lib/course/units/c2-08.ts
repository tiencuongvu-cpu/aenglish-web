/** C2 Unit 8, "Explaining science". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C2_08: CourseUnit = {
  level: "C2",
  no: 8,
  code: "C2-08",
  title: "Explaining science",
  theme: "Science communication",
  topic: "science",
  ielts: "Listening Section 4 at Band 8–9: following and summarising an academic lecture",
  goals: [
    "read a long article on science communication and follow the writer's line of argument",
    "paraphrase and summarise with precision, keeping the exact strength and scope of a claim",
    "follow an academic lecture and complete notes at Band 8–9 level",
    "speak clearly about technical subjects, using chunking, stress and signposting",
    "explain a complex idea simply in IELTS Speaking Parts 2 and 3",
    "write a Task 1 report, a Task 2 essay and a short, accurate summary of a lecture",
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
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "Scientists have usually been rewarded more for specialist publications than for public communication.", answer: "YES" },
          { q: "A statistically significant result is always important for individual patients.", answer: "NO" },
          { q: "Journalists are mainly responsible for exaggerated science stories.", answer: "NO" },
          { q: "Science reporting on television is generally more accurate than reporting in newspapers.", answer: "NOT GIVEN" },
          { q: "Metaphors should be used in science communication, but with care.", answer: "YES" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          {
            q: "What does the tapping exercise in paragraph A illustrate?",
            options: ["Students overestimate how much others can understand from what they share.", "Most people cannot recognise music from rhythm alone.", "Physics students learn best through practical exercises."],
            answer: 0,
          },
          {
            q: "What surprising finding is reported in paragraph E?",
            options: ["Newspapers rarely read university press releases.", "Cautious press releases did not seem to receive much less attention.", "Scientists usually refuse to approve press releases."],
            answer: 1,
          },
          {
            q: "What is the purpose of the Mekong Delta example in paragraph G?",
            options: ["to show that farmers distrust scientific data", "to show that the deficit model works well in rural areas", "to show the benefits of treating the public as partners"],
            answer: 2,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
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
        title: "IELTS Listening: Note completion (Section 4)",
        instruction: "Complete the notes. Write ONE WORD ONLY for each answer.",
        items: [
          "The temperature difference is usually greatest at [[night]].",
          "Cause 1: materials such as concrete and asphalt store heat; [[dark]] surfaces are especially effective.",
          "Cause 2: little vegetation, so less natural [[cooling]]",
          "Cause 3: waste heat; more air conditioning creates a feedback [[loop]].",
          "Cause 4: urban canyons trap heat and block the [[wind]].",
          "Measurement: thermal imaging from [[satellites]]",
          "Solutions: cool roofs, street trees and bringing [[water]] back into cities",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "The lecturer compares evapotranspiration to", options: ["the way a fridge works.", "sweating in the human body.", "rain falling on a roof."], answer: 1 },
          { q: "What does the lecturer find ingenious?", options: ["fixing sensors to delivery motorbikes", "using fixed weather stations", "painting roofs white"], answer: 0 },
          { q: "What does the lecturer say about the solutions?", options: ["Cool roofs alone are enough in most cities.", "Trees are more effective than water.", "They work best in combination."], answer: 2 },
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
    part1: [
      "Were you good at science subjects at school?",
      "Do you prefer learning from books, videos or people?",
      "Is there a subject you find difficult to explain to others?",
      "How do you usually check whether something you read online is true?",
    ],
    card: {
      cue: "Describe a time when someone explained something complicated to you very clearly.",
      points: ["who the person was", "what they explained", "how they made it clear"],
      explain: "and explain why their explanation was so effective.",
    },
    notes: [
      "grandfather, retired hydrologist, flood season in central Vietnam",
      "why the river floods faster now: deforestation upstream, concrete",
      "kitchen sink demo: sponge = forest, tray = concrete",
      "admitted what scientists still don't know",
      "effective: started from my question, one image, honest about uncertainty",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to talk about my grandfather, who spent most of his career as a hydrologist, studying rivers in central Vietnam. A few years ago, during an unusually severe flood season, I asked him why the floods seemed to arrive so much faster than they used to, and his answer has stayed with me ever since.\n\nRather than launching into a lecture, he took me into the kitchen. He put a dry sponge in one baking tray and left the other tray empty, and then poured the same amount of water into each. The water in the empty tray rushed straight to the corner, whereas the sponge soaked most of it up and released it slowly. \"The sponge is the forest upstream,\" he said, \"and the empty tray is what happens when the forest is cleared and the towns are paved over.\" In about two minutes, I understood something I'd read about several times without really grasping.\n\nWhat made it so effective, I think, was a combination of three things. First, he started from my question, not from what he happened to know, so I was curious rather than passive. Second, he chose a single, concrete image and stuck to it, instead of piling up technical terms. And third, and this is what impressed me most, he was honest about the limits of the explanation. He pointed out that a real river basin is far more complicated than a sponge, and that scientists still argue about how much of the change is due to land use and how much to heavier rainfall.\n\nLooking back, I'd say that's the mark of genuine expertise: being able to make something simple without making it false. It's a skill I try, not always successfully, to copy when I explain things to my younger cousins.",
    },
    part3: [
      "Why do you think some scientific ideas are misunderstood by the public?",
      "Should scientists be required to explain their research to the public, or is that the job of journalists?",
      "How has the internet changed the way people learn about science?",
    ],
    phrases: [
      "Rather than launching into a lecture, …",
      "In about two minutes, I understood something I'd …",
      "What made it so effective, I think, was a combination of …",
      "… and this is what impressed me most, …",
      "Looking back, I'd say that's the mark of …",
      "… without making it false.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the main source of science news for people in three age groups in a city in 2015 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Main source of science news, by age group (% of people)",
          head: ["Source", "18–29 (2015)", "18–29 (2025)", "30–59 (2015)", "30–59 (2025)", "60+ (2015)", "60+ (2025)"],
          rows: [
            ["Television", "22", "8", "45", "31", "70", "61"],
            ["Social media", "48", "71", "20", "39", "5", "14"],
            ["News websites", "25", "17", "28", "25", "10", "12"],
            ["Print newspapers", "5", "4", "7", "5", "15", "13"],
          ],
        },
        target: "170–200 words (at least 150 in the test)",
        plan: [
          { role: "Intro", idea: "Paraphrase", develop: ["main source of science news → where people mainly obtained news about science"] },
          { role: "Overview", idea: "Two main features", develop: ["social media rose in every group, television fell in every group", "young: social media dominant; 60+: television still dominant"] },
          { role: "Body 1", idea: "Under 60s", develop: ["18–29: social media 48 → 71; TV 22 → 8", "30–59: TV 45 → 31, still largest but social media 20 → 39 overtook it"] },
          { role: "Body 2", idea: "60+ and minor sources", develop: ["TV 70 → 61, social media 5 → 14", "websites and print small and broadly stable"] },
        ],
        model:
          "The table illustrates where people in three age groups in a city mainly obtained news about science in 2015 and 2025.\n\nOverall, social media became a more important source in every age group over the decade, while television declined in all three. By 2025, social media dominated among younger adults, whereas television remained the main source for those aged 60 and over.\n\nAmong 18 to 29-year-olds, social media was already the leading source in 2015, at 48%, and this figure rose to 71% in 2025. Over the same period, the share relying on television fell from 22% to just 8%, and news websites also lost ground, from 25% to 17%. In the 30 to 59 group, television was the most common source in 2015, at 45%, but by 2025 it had fallen to 31% and had been overtaken by social media, which almost doubled from 20% to 39%.\n\nTelevision remained by far the most popular source for people aged 60 and over, although its share dropped from 70% to 61%. Social media nearly tripled in this group, from 5% to 14%. Print newspapers were a minor source throughout, never exceeding 15% in any group.",
        trap: "With six columns of figures, do not describe every number. Choose the changes that matter (the rise of social media, the fall of television) and group the rest in one sentence.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion)",
        task: 2,
        prompt:
          "Some people believe that scientists have a duty to explain their research to the general public, while others think this should be left to journalists and teachers. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Frame the question; position", develop: ["scientists share the duty, but need training and support from professional communicators"] },
          { role: "Body 1", idea: "Case for leaving it to others", develop: ["scientists' time; communication is a separate skill", "journalists know their audience"] },
          { role: "Body 2", idea: "Case for scientists", develop: ["exaggeration often starts before journalists; scientists know the limits", "public funding → accountability; trust in direct voices"] },
          { role: "Conclusion", idea: "Partnership", develop: ["scientists responsible for accuracy, communicators for reach"] },
        ],
        model:
          "As public decisions come to depend more and more on scientific evidence, the question of who should explain that evidence has become increasingly important. While there are sound reasons for leaving much of this work to professional communicators, I believe that scientists themselves bear a responsibility that cannot be entirely delegated.\n\nThose who argue that explanation should be left to journalists and teachers make a reasonable point. Research is demanding, and time spent giving interviews or writing for the public is time taken away from the laboratory. Moreover, communication is a distinct skill. A brilliant researcher may be a poor explainer, whereas an experienced journalist knows what readers already understand, which examples will resonate with them and how much detail they can absorb.\n\nNevertheless, there are compelling reasons for scientists to be involved directly. Firstly, they are the only people who know precisely what their findings do and do not show. Exaggeration often enters a story before it ever reaches a journalist, for instance in a press release written in haste, and a researcher who checks the wording can prevent a cautious finding from becoming a misleading headline. Secondly, much research is funded by taxpayers, who arguably have a right to hear from the people spending that money. Finally, trust in science tends to be higher when the public can hear from scientists themselves, particularly when they are candid about what remains uncertain.\n\nIn my view, the most effective approach is a partnership in which each side does what it does best. Scientists should take responsibility for the accuracy of what is said about their work, and universities should train and reward them for doing so, while journalists and teachers take responsibility for reaching a wide audience. Explanation, in other words, is too important to be left to either group alone.",
        trap: "Discuss both views means giving each view a fair paragraph. Your own opinion can appear in the introduction and conclusion, but it must not replace one of the two views.",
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

  vnTip: "Khi tóm tắt hoặc paraphrase, đừng chỉ thay từ đồng nghĩa: hãy kiểm tra ba thứ của câu gốc là độ chắc chắn (may, suggest, show), phạm vi (some, most, all) và điều kiện (in this study, under these conditions). Ở IELTS Listening Section 4, đọc trước các chỗ trống và đoán loại từ cần điền, vì bài giảng chỉ nói một lần.",
};
