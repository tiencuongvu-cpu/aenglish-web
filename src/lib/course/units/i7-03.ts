/** Academic IELTS Band 7–8, Unit 3, "Science and the public". Original material. The asthma study, Dr Nam's experiment, the survey, the seminar and all data are invented. */
import type { CourseUnit } from "../types";

export const I7_03: CourseUnit = {
  level: "I7",
  no: 3,
  code: "I7-03",
  title: "Science and the public",
  theme: "Science and society",
  topic: "science",
  ielts: "Reading Yes, No, Not Given · Listening Part 3 · Task 2 discuss both views · Speaking Part 3",
  goals: [
    "answer Yes / No / Not Given questions by separating the writer's own views from facts and from other people's views",
    "state a clear position and hedge it precisely, so that claims match the strength of the evidence",
    "follow a Listening Part 3 tutorial with three speakers and identify opinions, agreement and changes of plan",
    "use falling and fall-rise intonation to sound firm or to signal a reservation",
    "develop Part 3 answers with a position, a reason, an example and a limitation",
    "write a Task 2 essay that discusses both views and reaches a clear opinion, and a Task 1 bar chart report",
  ],

  warmup: {
    intro: "Work in pairs. Discuss the questions, then tell the class which answer you were least sure about and why.",
    questions: [
      "When a news story says 'scientists say', how much do you usually believe it?",
      "Is it a sign of weakness or of honesty when an expert says 'we don't know yet'?",
      "Have you ever seen two news reports of the same study that said very different things?",
    ],
  },

  reading: {
    title: "The case for saying \"we don't know\"",
    lead: "Scientists are often urged to speak to the public with confidence. The writer argues that being honest about uncertainty is not a weakness but the foundation of lasting trust.",
    paras: [
      "When a city's health authority announced last year that a new study had linked traffic pollution to childhood asthma, the first question from journalists was predictable: is it safe for children to walk to school? The scientists present gave the kind of answer that scientists usually give. The risk was real but modest, it depended on the route and the time of day, and further research was needed. Within an hour, one news site had reported that walking to school was dangerous, while another claimed that scientists could not agree. Neither headline was accurate, yet both were, in a sense, responses to the same frustration: the public wanted a yes or a no, and science offered a probability. I want to argue that the solution is not for scientists to hide that probability, but to become much better at explaining it.",
      "For a long time, the dominant theory of science communication held that public scepticism was simply a product of ignorance. If people rejected a scientific finding, it was assumed, they must lack the necessary facts, and supplying those facts would bring them round. This so-called deficit model has been largely discredited by researchers, who have found that knowledge alone does little to change attitudes, particularly on issues that touch people's values or identities. Nevertheless, it survives in many press offices, where the instinct is still to present findings as conclusive the moment they have passed peer review and to treat caveats as an obstacle to a clear message.",
      "Recent evidence suggests that this instinct may be counterproductive. In an experiment led by Dr Lê Hoàng Nam, 2,400 adults read one of two versions of a news article about the asthma study. In the first, the researchers stated that pollution had increased hospital admissions by 12%. In the second, they said that the increase was probably between 8% and 15%, and explained why they could not be more precise. Immediately afterwards, trust in the researchers was slightly lower among those who had read the cautious version, by four points on a hundred-point scale. A week later, however, both groups were told that a follow-up study had revised the estimate to 9%. Trust among those who had been given the single figure fell by 19 points; among those who had been given the range, it fell by only three.",
      "The lesson, it seems to me, is that candour is an investment. It costs a little credibility at the start and repays it many times over when, as is almost inevitable in science, the evidence changes. Many researchers fear that admitting uncertainty will hand an advantage to those with a vested interest in casting doubt on inconvenient findings, and that fear is not imaginary. Industries have, on occasion, deliberately exaggerated scientific uncertainty in order to delay regulation. But the answer to that problem cannot be to pretend that uncertainty does not exist, since a public that discovers it has been given false certainty is unlikely to believe the next announcement either.",
      "It is important, though, to distinguish honest uncertainty from what is sometimes called false balance. When a broadcaster invites one scientist who represents an overwhelming consensus and one who represents a fringe position, and gives them equal time, the audience naturally concludes that expert opinion is evenly divided. This is not caution; it is misrepresentation. Journalists must share the blame for this, but so must scientific institutions, which have often been reluctant to state plainly where the weight of evidence lies. Uncertainty about the size of an effect is not the same as doubt about whether the effect exists, and good communication makes that difference explicit.",
      "Public opinion about science is also far less uniform than is commonly assumed. In a survey of 1,500 residents in two cities, carried out by the same team, around four in five said that they trusted university scientists on questions of medicine, but fewer than half said the same about research funded by private companies. Many respondents, moreover, distinguished between scientific findings and the institutions that announced them, saying that they trusted the evidence while doubting the motives of those who reported it. Treating the public as a single sceptical mass, in other words, misreads a population that is often more discerning than it is given credit for.",
      "One promising response has been to involve citizens directly in research. In a number of cities, residents have helped to monitor air and water quality using low-cost sensors, sharing their readings with university teams. Critics point out that such data may be less consistent than measurements from professional equipment, and that it must be checked carefully before publication. Those concerns are legitimate. In my view, however, the greatest value of these projects lies less in the data than in the relationship they create. People who have taken part in collecting evidence tend to understand, at first hand, why empirical evidence is rarely as tidy as a headline suggests, and why replicating a result matters.",
      "None of this requires scientists to become timid. Where the evidence is robust, they should say so without apology; false modesty can mislead as effectively as overconfidence. Where it is not, they should say precisely how uncertain they are and what would change their minds. Anecdotal stories will always travel faster than careful estimates, and scientific claims will always be open to public scrutiny, as they should be. The aim is not to persuade the public to believe science, but to make science believable.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN. These questions test the WRITER's opinions, so look for signals such as I want to argue, it seems to me, in my view, must and should, and do not confuse the writer's view with a view the writer reports (many researchers fear, critics point out). NOT GIVEN means the writer does not say what he or she thinks about it.",
        items: [
          { q: "Scientists should give the public simple yes-or-no answers whenever they can.", answer: "NO" },
          { q: "Some press offices still work on the assumption that the public simply lacks information.", answer: "YES" },
          { q: "Dr Nam's results would probably be repeated if the experiment were carried out in other countries.", answer: "NOT GIVEN" },
          { q: "The fear that uncertainty could be used against scientists has no basis in reality.", answer: "NO" },
          { q: "False balance is entirely the fault of journalists.", answer: "NO" },
          { q: "Governments should provide funding for citizen science projects.", answer: "NOT GIVEN" },
          { q: "Scientists who understate the strength of their evidence can mislead the public.", answer: "YES" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary of Dr Nam's experiment. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
        items: [
          "One group of readers was told that pollution had raised hospital admissions by [[12%]], while the other was given a range.",
          "A week later, both groups learned that a [[follow-up study]] had changed the estimate.",
          "Trust in the researchers then fell by [[19 points]] among readers of the single figure, but only slightly among readers of the range.",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          {
            q: "What point does the writer make in paragraph A?",
            options: [
              "Journalists deliberately misreported the findings of the asthma study.",
              "The public's wish for a simple answer conflicted with the nature of scientific evidence.",
              "The scientists should have given a clearer answer about walking to school.",
            ],
            answer: 1,
          },
          {
            q: "According to the survey described in paragraph F, many respondents",
            options: [
              "trusted research funded by companies more than university research.",
              "were sceptical of almost all scientific findings.",
              "trusted the evidence more than the organisations that announced it.",
            ],
            answer: 2,
          },
          {
            q: "What is the writer's view of citizen science projects?",
            options: [
              "Their main benefit is the understanding they give to the people who take part.",
              "Their data is usually too inconsistent to be published.",
              "They could eventually replace professional monitoring.",
            ],
            answer: 0,
          },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["peer review", "noun", "the checking of a study by other experts before it is published", "The paper was rejected after peer review because the sample was too small."],
      ["consensus", "noun", "general agreement among a group, especially of experts", "There is a strong scientific consensus that smoking causes lung disease."],
      ["robust", "adj", "(of evidence or results) strong and unlikely to be wrong", "The link is supported by robust evidence from more than forty studies."],
      ["replicate", "verb", "repeat a study and get the same results", "Other laboratories have so far failed to replicate the findings."],
      ["anecdotal", "adj", "based on personal stories rather than systematic research", "The evidence that the diet works is largely anecdotal."],
      ["sceptical", "adj", "doubting that something is true or useful", "Many teachers remain sceptical about the value of the new tests."],
      ["credibility", "noun", "the quality of being believed and trusted", "The minister's credibility suffered when the figures were corrected."],
      ["vested interest", "noun phrase", "a personal reason, often financial, for wanting something to happen", "Companies that sell sugary drinks have a vested interest in the debate about sugar taxes."],
      ["candour", "noun", "honesty, especially about something difficult or unwelcome", "The report was praised for its candour about the project's failures."],
      ["misrepresent", "verb", "give a false or misleading account of something", "The headline misrepresented a small rise as a dramatic increase."],
      ["conclusive", "adj", "proving something so that there is no doubt", "The results are encouraging but not yet conclusive."],
      ["caveat", "noun", "a warning that a statement is true only under certain conditions", "The study comes with an important caveat: all the participants were university students."],
      ["discredit", "verb", "make people stop believing in an idea or a person", "New data has discredited the theory that the disease spread through water."],
      ["fringe", "adj / noun", "(of views) held by only a small minority, outside the mainstream", "The programme gave too much time to a fringe view."],
      ["empirical", "adj", "based on observation and measurement rather than theory", "We need empirical data, not just predictions from a model."],
      ["scrutiny", "noun", "careful and detailed examination", "Government spending on research is now under close public scrutiny."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Until other teams [[replicate]] the result, it should be treated with caution.",
          "The evidence for the new treatment is mostly [[anecdotal]]: a few patients' stories and no proper trial.",
          "The newspaper was accused of [[misrepresenting]] the researchers' findings.",
          "There is now a broad [[consensus]] among climate scientists on the main causes of warming.",
          "Every claim in the report will come under intense [[scrutiny]] from journalists.",
          "The tobacco industry had a [[vested]] interest in delaying the research.",
          "A single study is rarely [[conclusive]]; it is the pattern across many studies that counts.",
          "Before it is published, the paper must pass [[peer review]].",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that completes each sentence most naturally.",
        items: [
          { q: "The findings are supported by ___ evidence.", options: ["robust", "solid-state", "thick"], answer: 0 },
          { q: "Admitting uncertainty can actually increase a scientist's ___.", options: ["credible", "credibility", "credibly"], answer: 1 },
          { q: "The writer praises researchers for their ___ about the study's limits.", options: ["candid", "candidly", "candour"], answer: 2 },
          { q: "Many members of the public remain ___ of claims made in advertisements.", options: ["sceptical", "scepticism", "sceptic"], answer: 0 },
          { q: "One important ___ is that the sample was very small.", options: ["caveat", "warn", "alarm"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Stating and hedging a position",
    notice:
      "Find these phrases in the passage and decide which ones make a FIRM claim and which ones make a claim more CAUTIOUS: I want to argue that / Recent evidence suggests that / may be counterproductive / it seems to me / is almost inevitable / is unlikely to / This is not caution; it is misrepresentation. / tend to understand. Why does the writer make some claims firmly and hedge others?",
    rules: [
      ["state a position: I want to argue / I would argue that; I am convinced that", "I want to argue that the solution is not for scientists to hide that probability", "Give your own position early and repeat it in the conclusion. In a 'discuss both views' essay, presenting two sides without your view limits Task Response."],
      ["hedging verb: suggest, indicate, appear to, seem to, tend to", "Recent evidence suggests that this instinct may be counterproductive.", "Evidence suggests or indicates; it rarely proves. tend to = usually but not always."],
      ["probability: may / might / could; is likely to / is unlikely to; probably", "a public that discovers it has been given false certainty is unlikely to believe the next announcement either", "Use these for predictions and claims you cannot prove. One hedge per claim is enough."],
      ["limiting how far a claim goes: largely, often, on occasion, in many cases, to some extent", "This so-called deficit model has been largely discredited by researchers", "Limiting words protect you from overgeneralisation, which examiners notice in Task 2 at Band 7."],
      ["concede, then reassert: X is legitimate / not imaginary; however, …", "Those concerns are legitimate. In my view, however, the greatest value of these projects lies less in the data than in the relationship they create.", "Accept what is true in the other view, then return to your own position. This is how a Band 8 essay balances two views without sitting on the fence."],
    ],
    trap: [
      { wrong: "In my opinion, I think that scientists should speak more openly.", right: "In my view, scientists should speak more openly. / I would argue that scientists should speak more openly.", why: "In my opinion and I think say the same thing; using both sounds repetitive. 'According to me' is also wrong: use 'In my view'." },
      { wrong: "Science always proves which theory is right, so everyone trusts scientists.", right: "Science can usually show which theory is better supported, and most people trust scientists on medical questions.", why: "Absolute words (always, everyone, never, prove) make claims easy to reject. Examiners reward precise, limited claims." },
      { wrong: "It may possibly perhaps be true that some people might distrust science.", right: "Some people may distrust science. / It is possible that some people distrust science.", why: "Over-hedging makes you sound unsure of everything. Choose one hedge that matches how strong the evidence is." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Match the claim to the evidence",
        instruction: "Choose the sentence that matches the strength of the evidence in brackets.",
        items: [
          { q: "(one small study)", options: ["This proves that screen time damages sleep.", "One small study suggests that screen time may affect sleep.", "Screen time clearly damages sleep."], answer: 1 },
          { q: "(forty studies, strong agreement)", options: ["There is robust evidence that regular exercise reduces the risk of heart disease.", "Exercise might possibly reduce heart disease.", "It is said that exercise could be good for the heart."], answer: 0 },
          { q: "(your own prediction about the future)", options: ["Robots will replace all teachers by 2040.", "Teachers will definitely disappear.", "Robots are likely to take over some routine marking tasks."], answer: 2 },
          { q: "(true in most but not all cases)", options: ["Young people always trust social media.", "Young people tend to trust social media more than older people do.", "Every young person trusts social media."], answer: 1 },
          { q: "(conceding a point before disagreeing)", options: ["Critics are completely wrong.", "Critics are right, and I agree with them.", "Admittedly, critics have a point; however, the benefits are far greater."], answer: 2 },
          { q: "(a firm conclusion in your essay)", options: ["Overall, I am convinced that honesty about uncertainty builds trust.", "Overall, it might perhaps be that honesty could possibly help.", "Overall, maybe honesty is good or maybe not."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Hedge it precisely",
        instruction: "Complete each sentence with ONE word.",
        items: [
          "The results [[suggest|indicate]] that the new method is more accurate, although the sample was small.",
          "People who distrust one institution [[tend]] to distrust others too.",
          "Without clear warnings, the public is [[likely]] to misunderstand the risk.",
          "The deficit model has been [[largely]] abandoned by researchers, though not entirely.",
          "It [[seems|appears]] to me that the media share some of the responsibility.",
          "Industries have, on [[occasion]], exaggerated uncertainty to delay regulation.",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from Band 6.5–7 essays and Speaking answers. Each has one problem with stating or hedging a position. Rewrite it at Band 8.",
        items: [
          { q: "According to me, scientists should explain their research on social media.", answer: "In my view, scientists should explain their research on social media." },
          { q: "This research proves that all children who use phones sleep badly.", answer: "This research suggests that children who use phones late at night tend to sleep less well." },
          { q: "In my opinion, I believe that journalists are the main problem.", answer: "In my view, journalists are a large part of the problem. (or: I believe that journalists are the main problem.)" },
          { q: "It might maybe possibly be a good idea to fund citizen science.", answer: "It may be a good idea to fund citizen science. (or: Funding citizen science could be worthwhile.)" },
          { q: "Both views have advantages and disadvantages, so it depends.", answer: "Although both views have merit, I would argue that scientists should communicate directly with the public, provided that they are trained to do so." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 3: From laboratory to headline",
    context: "You will hear two students, Hannah and Minh, discussing their seminar presentation with their tutor, Dr Ellis. Their project is about how health research is reported to the public.",
    speakers: {
      "Dr Ellis": "female, British, university tutor in her fifties, precise and encouraging",
      Hannah: "female, American, postgraduate student in her twenties",
      Minh: "male, Australian accent, Vietnamese postgraduate student in his twenties",
    },
    script: [
      ["Dr Ellis", "Come in, both of you. So, you wanted to talk through your presentation on how research reaches the public. Where have you got to?"],
      ["Hannah", "Well, we've decided to focus on health research, because that's where the stakes seem highest. We've been looking at how studies get turned into news stories."],
      ["Minh", "And specifically at press releases. We started out wanting to compare newspaper articles with the original journal papers, but that turned out to be far too big a job for the time we've got."],
      ["Dr Ellis", "It usually is. So what's your sample now?"],
      ["Minh", "We collected fifty press releases at first, but then we added ten more from Asian universities, so it's sixty altogether."],
      ["Dr Ellis", "Sixty's manageable. And what are you looking for in them?"],
      ["Hannah", "Three kinds of exaggeration, basically. Claims that one thing causes another when the study only found a correlation; advice to readers that the study didn't actually support; and results from animal studies presented as if they applied to humans."],
      ["Dr Ellis", "That's a sensible framework. Any early findings?"],
      ["Minh", "Quite striking ones, actually. Roughly a third of the releases contained at least one exaggeration. And the most common type wasn't the one we expected. We assumed it'd be the causation one, but it was actually the advice: telling people to drink more of this or avoid that."],
      ["Hannah", "Which matters, because when we checked the news coverage of the same studies, the exaggerations in the releases were nearly always repeated. Journalists don't seem to be adding much exaggeration of their own. They're mostly just copying it."],
      ["Dr Ellis", "Hmm. I'd be careful with 'mostly'. How many news stories did you actually check?"],
      ["Hannah", "Only about twenty so far."],
      ["Dr Ellis", "Then I'd hedge that claim quite heavily. Twenty stories might suggest a pattern, but they can't establish one. I wouldn't drop it, though. It's an interesting point."],
      ["Minh", "That's fair. We could say the evidence appears to indicate that, and recommend a larger study."],
      ["Dr Ellis", "Exactly. Being honest about the size of your sample will make the audience trust the rest of your findings more, not less."],
      ["Dr Ellis", "Good. Now, the seminar question asks you to balance two views. What's the other side?"],
      ["Hannah", "That press offices are doing a necessary job. Scientists often write in a way that nobody outside their field can follow, and if a release is too cautious, no journalist picks it up and the research just disappears. One press officer we interviewed said her job was to make research visible without making it false."],
      ["Dr Ellis", "I like that. Use it. And how are you going to end? With a recommendation?"],
      ["Minh", "We thought we'd suggest that every release should be checked and signed off by the lead researcher, not just by the press office."],
      ["Dr Ellis", "That's already standard practice at a lot of universities, so I'm not sure it goes far enough. Did your data tell you anything about which releases were less exaggerated?"],
      ["Hannah", "Actually, yes. The ones that quoted a named researcher weren't any better. But the ones that included a short section on the study's limitations were much less likely to exaggerate."],
      ["Dr Ellis", "Then that's your recommendation, isn't it? A compulsory limitations section. It comes from your own evidence, which is far more persuasive than a general appeal."],
      ["Minh", "Right. So we'll need to restructure the ending."],
      ["Dr Ellis", "Yes. And one practical thing: your slides. Twelve is fine, but please don't put whole paragraphs on them. Aim for no more than about thirty words per slide."],
      ["Minh", "Thirty words. That's going to be hard on the results slide."],
      ["Dr Ellis", "Then use a simple chart instead of a table, and talk the audience through it. They'll remember a picture much better than a list of numbers."],
      ["Hannah", "OK. And is it still Thursday the ninth?"],
      ["Dr Ellis", "No, it's moved to Friday the tenth, because the room's needed for exams. Same time, though: two o'clock."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 3: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Area of research chosen: [[health]]",
          "Number of press releases analysed: [[sixty|60]]",
          "Exaggeration type 1: saying that one thing [[causes]] another when the study found only a correlation",
          "Releases with at least one exaggeration: roughly a [[third]]",
          "Most common type of exaggeration: [[advice]] to readers",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction:
          "Choose the correct letter, A, B or C. In Part 3, the first idea a speaker mentions is often rejected or changed by another speaker: wait until the speakers agree before you choose.",
        items: [
          {
            q: "What does Dr Ellis say about the claim that journalists mostly copy exaggerations?",
            options: [
              "It should be expressed more cautiously.",
              "It contradicts the students' other findings.",
              "It should be removed from the presentation.",
            ],
            answer: 0,
          },
          {
            q: "The press officer described her role as",
            options: [
              "correcting the mistakes that journalists make.",
              "rewriting scientists' language in simpler words.",
              "making research noticeable while keeping it accurate.",
            ],
            answer: 2,
          },
          {
            q: "What will the students now recommend?",
            options: [
              "The lead researcher should approve every press release.",
              "Every press release should include a section on limitations.",
              "Every press release should quote a named researcher.",
            ],
            answer: 1,
          },
          {
            q: "What does Dr Ellis say about the slides?",
            options: [
              "Twelve slides are too many.",
              "They should not contain long paragraphs.",
              "They need more charts.",
            ],
            answer: 1,
          },
          {
            q: "Why has the date of the presentation changed?",
            options: [
              "Dr Ellis will be away on Thursday.",
              "The room is needed for exams.",
              "The students asked for more time.",
            ],
            answer: 1,
          },
        ],
      },
    ],
    pause: 9,
  },

  pron: {
    title: "Intonation for opinions and hedges",
    explain: [
      "A falling tone (↘) on the key word sounds certain and complete: I'm conVINCED it works ↘. Use it for your main position in Part 3, so that the examiner hears a clear opinion.",
      "A fall-rise tone (↘↗) sounds limited or unfinished: it signals a reservation, a partial agreement or a 'but' that is coming. Hedges and concessions often take a fall-rise: In SOME cases ↘↗ … / It's TRUE ↘↗ that it's expensive, but …",
      "Vietnamese is a tonal language, so many candidates keep English intonation flat to avoid 'wrong tones'. A flat voice makes hedges sound like firm claims and opinions sound uncertain. Using the two tones on purpose helps the examiner follow your argument and supports your Pronunciation score.",
    ],
    drill: [
      "I'm conVINCED ↘ that honesty builds trust.",
      "It's TRUE ↘↗ that uncertainty can be misused, but hiding it is worse ↘.",
      "In SOME cases ↘↗ the data is less reliable.",
      "PROBably ↘↗ … although it depends on the topic.",
      "That's exactly the POINT ↘.",
      "GENerally ↘↗, yes. But not on every topic ↘.",
      "I'd agree up to a POINT ↘↗.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Fall or fall-rise?",
        instruction: "Read each sentence aloud. Choose the more natural tone on the word in CAPITALS.",
        items: [
          { q: "I'm absolutely CERTAIN about that.", options: ["falling ↘", "fall-rise ↘↗"], answer: 0 },
          { q: "It's USEFUL, … but I wouldn't rely on it.", options: ["falling ↘", "fall-rise ↘↗"], answer: 1 },
          { q: "In MOST cases, … though there are exceptions.", options: ["falling ↘", "fall-rise ↘↗"], answer: 1 },
          { q: "No, I completely DISagree.", options: ["falling ↘", "fall-rise ↘↗"], answer: 0 },
          { q: "ADmittedly, … the evidence is still limited.", options: ["falling ↘", "fall-rise ↘↗"], answer: 1 },
          { q: "So my answer is YES.", options: ["falling ↘", "fall-rise ↘↗"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Did you enjoy science subjects at school? Why or why not?",
      "Do you ever read or watch anything about science in your free time?",
      "Is there a scientific question you would really like to know the answer to?",
      "Do you think science is more interesting now than when you were a child?",
    ],
    card: {
      cue: "Describe a time when you changed your mind about something after you learned new information.",
      points: ["what you used to believe", "what new information you learned", "how you learned it"],
      explain:
        "and explain how you felt about changing your mind. Plan the story as a before-and-after: one note for the old belief, one for the moment the evidence arrived, one for what you do now. This unit's focus is Part 3, so practise the Part 3 pattern too: state a position, hedge it to match the evidence, give a reason and an example, then add a limitation (although in some cases …). A Part 3 answer of four or five sentences is about right.",
    },
    notes: [
      "belief: cram vocabulary the night before; long lists",
      "1st-year psychology lecture: spacing effect, forgetting curve",
      "self-test: 2 lists × 60 words, cram vs spaced",
      "1 week later: 18 vs 41 words remembered",
      "felt embarrassed then relieved; now app + 3 short reviews",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'd like to talk about the way I used to learn vocabulary, because it's something I was completely convinced about until my first year at university.\n\nAll through secondary school, my method was to cram. The night before a test I'd sit down with a list of sixty or seventy words and go over them again and again until I could recite them. And it seemed to work, because I usually did well in the test the next morning. So when people told me I should review words over several days, I honestly thought they were wasting their time.\n\nWhat changed my mind was a psychology lecture in my first semester. The lecturer was talking about something called the spacing effect: the idea that information you review at intervals tends to stay in your memory far longer than information you cram in one go. She showed us a graph of how quickly we forget things, and I remember thinking, well, that's interesting, but it probably doesn't apply to me.\n\nSo, partly out of stubbornness, I tested it on myself. I made two lists of sixty words, crammed one in a single evening, and reviewed the other in three short sessions over a week. A week after that, I tested myself on both. From the crammed list I could remember eighteen words; from the spaced one, forty-one. It wasn't a proper experiment, obviously, but the difference was too large to ignore.\n\nAs for how I felt, I'd say embarrassed at first, because I'd been so dismissive, and then rather relieved, because I'd found a method that actually worked. Now I use an app and three short reviews for everything. And I suppose the bigger lesson was that feeling certain about something isn't the same as having evidence for it.",
    },
    part3: [
      "Why do some people distrust what scientists tell them?",
      "Should scientists be allowed to talk publicly about research before other experts have checked it?",
      "How could schools help young people to judge scientific claims in the media?",
      "Should governments always follow the advice of scientists? Why or why not?",
    ],
    phrases: [
      "I'm fairly convinced that …, although …",
      "The evidence seems to suggest that …",
      "That's true up to a point, but …",
      "In some cases …, whereas in others …",
      "I'd be cautious about saying that …",
      "Admittedly, …; however, …",
      "It wasn't a proper experiment, obviously, but …",
      "Feeling certain about something isn't the same as having evidence for it.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Discuss both views",
        task: 2,
        prompt:
          "Some people believe that scientists should explain their research directly to the public, for example through social media and public talks. Others think that this should be left to journalists and professional science communicators. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–320 words",
        plan: [
          { role: "Intro", idea: "Paraphrase both views; state your position", develop: ["direct communication vs specialists", "position: scientists should speak directly, but with support and training"] },
          { role: "Body 1", idea: "View 1: why scientists should speak directly", develop: ["first-hand knowledge; fewer distortions", "public trust in researchers > trust in media", "example: a researcher answering questions online during a health scare"] },
          { role: "Body 2", idea: "View 2: why professionals are needed", develop: ["communication is a skill; jargon, time, no editorial check", "journalists can compare studies and add context", "concede: this is a real strength"] },
          { role: "Conclusion", idea: "Your opinion, with a condition", develop: ["both have a role; scientists should not be absent", "training + partnership; restate position"] },
        ],
        model:
          "As research increasingly shapes decisions about health, energy and technology, there is growing debate about who should explain it to the public. Some argue that scientists themselves should do so, while others believe the task is better left to journalists and specialist communicators. In my view, scientists should play a direct role, although they are likely to do it well only with proper training and support.\n\nThe case for direct communication rests largely on accuracy and trust. Researchers understand the strengths and limitations of their own work in a way that no outsider can, and when they explain it themselves, there are fewer opportunities for a finding to be exaggerated or misrepresented. Moreover, surveys in many countries suggest that the public tends to trust university scientists more than the media. During a health scare, for example, a researcher answering questions online can correct rumours far more credibly than an anonymous news report.\n\nOn the other hand, there are sound reasons for leaving communication to professionals. Explaining complex research clearly is a skill in its own right, and many scientists, used to writing for specialists, slip into jargon or qualify every statement until the main point is lost. Researchers also have limited time, and a post on social media receives none of the editorial checks that a good newspaper applies. Experienced science journalists, by contrast, can compare a new study with earlier ones and place it in context, which individual researchers rarely have the opportunity to do. This is a genuine strength, and it would be a mistake to dismiss it.\n\nOverall, I would argue that the two approaches are complementary rather than competing. Journalists and communicators are valuable, but the public deserves to hear from the people who actually did the work. Universities should therefore train researchers to communicate and encourage them to work alongside professionals, so that the result is both accurate and accessible.",
        trap:
          "'Discuss both views and give your own opinion' has three parts, and Band 7 candidates often lose marks on the third. Do not leave your opinion until the last sentence, and do not say 'both views are right, it depends'. State your position in the introduction, give each view a full paragraph with a reason and an example, concede what is genuinely strong in the view you disagree with, and confirm your position in the conclusion. Hedge each claim once, precisely; do not hedge your overall position into nothing.",
      },
      {
        label: "Writing Task 1 · Bar chart",
        task: 1,
        prompt:
          "The chart below shows the percentage of adults in one city who said they trusted information about science from five sources in 2016 and 2026 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Adults who trust information about science from each source, % (practice data)",
          head: ["Source", "2016", "2026"],
          rows: [
            ["University scientists", "74", "79"],
            ["Government health agencies", "61", "55"],
            ["Newspapers (print and online)", "44", "39"],
            ["Television news", "48", "36"],
            ["Social media", "19", "27"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; university scientists most trusted in both years; only two sources gained trust", develop: ["scientists and social media up; the other three down", "social media still least trusted"] },
          { role: "Body 1", idea: "The two rises", develop: ["scientists 74 → 79", "social media 19 → 27, the largest rise"] },
          { role: "Body 2", idea: "The three falls", develop: ["TV 48 → 36, the sharpest fall", "agencies 61 → 55; newspapers 44 → 39"] },
        ],
        model:
          "The bar chart compares the proportion of adults in a city who trusted information about science from five different sources in 2016 and 2026.\n\nOverall, university scientists were the most trusted source in both years, and they were one of only two sources whose figure rose. The other was social media, which nevertheless remained the least trusted source. Trust in the three remaining sources declined.\n\nIn 2016, almost three quarters of adults (74%) trusted university scientists, and this figure increased to 79% by 2026. Social media saw a larger rise, of eight percentage points, from 19% to 27%, although this meant that just over a quarter of adults trusted it at the end of the period.\n\nBy contrast, trust in television news fell more sharply than in any other source, from 48% to 36%, a drop of 12 percentage points. As a result, it moved from being the third most trusted source to the fourth, behind newspapers, whose figure fell less steeply, from 44% to 39%. Government health agencies remained in second place, but the share of adults who trusted them dropped from 61% to 55%.",
      },
    ],
  },

  study: {
    grammar: [
      ["state your position", "I want to argue that the solution is not for scientists to hide that probability", "a clear position early in the text"],
      ["hedging verb + modal", "Recent evidence suggests that this instinct may be counterproductive.", "evidence suggests; it rarely proves"],
      ["probability: be unlikely to", "a public that discovers it has been given false certainty is unlikely to believe the next announcement either", "a prediction you cannot prove"],
      ["concede, then reassert", "This is a genuine strength, and it would be a mistake to dismiss it.", "accept the strong point in the other view before returning to yours"],
    ],
    vocab: [
      ["consensus", "general agreement among experts"],
      ["robust", "strong and unlikely to be wrong"],
      ["replicate", "repeat a study and get the same result"],
      ["anecdotal", "based on personal stories"],
      ["credibility", "the quality of being believed"],
      ["vested interest", "a personal reason for wanting a result"],
      ["candour", "honesty about something difficult"],
      ["caveat", "a warning about the limits of a claim"],
    ],
    phrases: [
      "bring someone round",
      "has been largely discredited",
      "cast doubt on inconvenient findings",
      "the weight of evidence",
      "share the blame",
      "more discerning than it is given credit for",
      "at first hand",
      "say so without apology",
    ],
    sentences: [
      "Uncertainty about the size of an effect is not the same as doubt about whether the effect exists",
      "The aim is not to persuade the public to believe science, but to make science believable.",
      "In my view, scientists should play a direct role, although they are likely to do it well only with proper training and support.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "Recent evidence [[suggests|indicates]] that candour builds trust over time.",
        "A public that has been misled is [[unlikely]] to believe the next announcement.",
        "The deficit model has been [[largely]] discredited.",
        "People who collect data themselves [[tend]] to understand why it is messy.",
        "There is an overwhelming [[consensus]] among experts on this question.",
        "Giving equal time to a [[fringe]] view creates false balance.",
        "The findings will not be [[conclusive]] until other teams replicate them.",
        "Companies with a [[vested]] interest may exaggerate uncertainty.",
        "Every claim should be open to public [[scrutiny]].",
        "The evidence for the claim is purely [[anecdotal]].",
      ],
    },
  ],

  vnTip:
    "Ở Band 7, thí sinh Việt Nam hay viết khẳng định tuyệt đối (\"This proves that…\", \"Everyone believes…\") hoặc ngược lại, rào đón quá nhiều (\"It may possibly perhaps…\"). Hãy chọn một từ rào đón phù hợp với độ mạnh của bằng chứng: suggest, tend to, is likely to, largely. Tránh \"According to me\" và \"In my opinion, I think\". Với câu Yes / No / Not Given, phân biệt quan điểm của tác giả (I want to argue, in my view) với quan điểm tác giả chỉ thuật lại (many researchers fear, critics point out).",
};
