/** Aenglish Academic IELTS Band 8+ · Review 1 (after Unit 6). Original material. */
import type { CourseCheck } from "../types";

export const I8_R1: CourseCheck = {
  level: "I8",
  kind: "review",
  code: "I8-R1",
  title: "Review 1: Units 1–6",
  covers: "Units 1–6",
  intro:
    "This review covers Units 1–6: range and accuracy at Band 9, the grammar of a data report, participle clauses and reduced relative clauses, hedging and stance, nominalisation, and inversion and cleft sentences, with the vocabulary of expertise, food data, smart cities, the ethics of innovation, climate and psychology. The reading is a hard Passage 3 text with the question types from those units: Yes / No / Not Given, matching information, multiple choice (inference) and summary completion. Work without the units and without a dictionary, then check your answers and go back to any unit where you lost marks. Allow about 85 minutes: reading 18 minutes, language exercises 25 minutes and writing 40 minutes. Practise the speaking questions with a partner or your teacher, and record your Part 2 answer.",

  reading: {
    title: "Warnings that nobody hears",
    paras: [
      "Of all the hazards that a warming climate brings, extreme heat is perhaps the least visible. A flood leaves wreckage; a heatwave leaves only statistics, and those often emerge weeks later, when death records are compared with the average for the season. Partly for this reason, cities that have invested in protecting their residents from heat have tended to invest in prediction. Networks of street-level sensors, finely detailed forecasts and automated alerts sent to every phone in a district are now a standard feature of urban adaptation plans. The assumption behind them is rarely stated, because it seems self-evident: the more accurately a heatwave can be foreseen, the more lives a warning will save.",
      "The record of the past fifteen years suggests that this assumption is, at best, incomplete. When the coastal city of Linmouth introduced a heat-alert service in 2014, officials set the threshold for a warning deliberately low, reasoning that it was better to alarm people unnecessarily than to stay silent before a dangerous day. In the first summer, residents received alerts on thirty-one days. A study led by Dr Ines Moreau found that the proportion of residents who reported taking any action after an alert, such as checking on an elderly neighbour or staying indoors in the afternoon, fell from just over half in June to roughly a fifth by August. Not only had the warnings become routine, but residents had also learned, quite reasonably, that most of them were followed by nothing worse than an uncomfortable afternoon.",
      "A second difficulty concerns who receives a warning at all. The people most susceptible to heat, among them older adults living alone, those with long-term illnesses and labourers who work outdoors, are disproportionately the people least likely to own a smartphone, to have registered for an alert service or to be in a position to act on the advice it gives. A warning to stay out of the sun is of little use to a construction worker whose pay depends on finishing a shift. In Linmouth, an analysis of registrations showed that residents of the most affluent districts were almost three times as likely to have signed up as those in the poorest, although the poorest districts, with fewer trees and older housing, recorded markedly higher temperatures on the hottest days.",
      "Even when a warning reaches the right person, there is no guarantee that it will be acted upon. Older people, in particular, frequently fail to recognise themselves in descriptions of those at risk. Dr Trần Thu Hà, who interviewed more than two hundred residents aged over seventy, found that most accepted that heat was dangerous for \"the elderly\" while insisting that they themselves did not belong in that category. What changed behaviour, her interviews suggested, was not information but a relationship: residents who received a short telephone call from a nurse they already knew were far more likely to drink more water, move to a cooler room or ask for help than those who received a text message containing exactly the same advice.",
      "Such findings place city authorities in an awkward position. A lower threshold catches more dangerous days but produces more false alarms, and with them the fatigue that Moreau documented; a higher threshold keeps warnings credible but risks silence before a day that proves fatal. No setting eliminates both errors, only a choice about which to tolerate. Arguably, that choice is less technical than it appears, since it rests on a judgement about how many unnecessary warnings a population will accept in exchange for a given reduction in risk, and that is a question about values rather than meteorology.",
      "The approach towards which Hà's work points is considerably more expensive than an automated alert. Linmouth's pilot programme of personal calls, which covered roughly 1,800 residents, cost about eleven times as much per person reached as the text-message service. Yet the comparison is misleading if it ignores outcomes. During the city's hottest week in 2021, emergency admissions for heat-related illness among those enrolled in the programme were well under half those of a comparable group who received text alerts only. Had the calls been judged by their cost alone, the pilot would almost certainly have been shelved.",
      "None of this suggests that better forecasting is wasted. An accurate forecast remains the precondition of any useful warning, and the sensors that cities have installed have revealed differences in temperature between neighbouring streets that were previously invisible. What the experience of the past decade does suggest is that the weakest link in a heat-warning system is seldom the prediction itself. It lies in the final step, where information must become action, and that step depends far less on data than on trust, on the circumstances of the people being warned, and on whether anyone has thought to ask what they are actually able to do.",
    ],
    tasks: [
      {
        kind: "tfng",
        title: "Questions 1–4: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN. These questions ask what the WRITER thinks, not what a researcher found: look for the writer's own judgement (at best, quite reasonably, arguably, seldom). Choose NO only if you can point to words that contradict the statement; if the writer simply does not say, the answer is NOT GIVEN.",
        items: [
          { q: "1. Making forecasts more accurate is the most effective way to reduce deaths from extreme heat.", answer: "NO" },
          { q: "2. Linmouth's residents were wrong to pay less attention to the alerts as the summer went on.", answer: "NO" },
          { q: "3. Sensor networks have provided information about urban heat that was not available before.", answer: "YES" },
          { q: "4. Most cities will eventually replace text-message alerts with personal contact.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "choice",
        title: "Questions 5–7: Matching information",
        instruction:
          "Which paragraph, A–G, contains the following information? NB You may use any letter more than once. The statements describe the KIND of information (a reason, a contrast, a claim), so read for the idea, not for matching words; the answers are not in passage order.",
        items: [
          { q: "5. evidence that some people did not see themselves as belonging to a group at risk", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 3 },
          { q: "6. a contrast between where a service was most used and where it was most needed", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 2 },
          { q: "7. a claim that a successful scheme could have been abandoned if it had been judged on a single measure", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 5 },
        ],
      },
      {
        kind: "choice",
        title: "Questions 8–9: Multiple choice (inference)",
        instruction:
          "Choose the correct letter, A, B or C. The answer is implied, not stated in one sentence: decide what the lines mean together, and reject options that go further than the text or that are true but do not answer the question.",
        items: [
          {
            q: "8. What does the writer imply in paragraph A about heat compared with other hazards?",
            options: [
              "It causes fewer deaths than flooding does.",
              "It is more difficult to forecast accurately.",
              "Its harm is easier to overlook.",
            ],
            answer: 2,
          },
          {
            q: "9. What does the example of the construction worker in paragraph C illustrate?",
            options: [
              "Some people at risk are unable to follow the advice they receive.",
              "Outdoor workers pay less attention to warnings than older adults do.",
              "Employers in Linmouth refused to change working hours during heatwaves.",
            ],
            answer: 0,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Questions 10–12: Summary completion",
        instruction:
          "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer. Predict the kind of word first (a number, a noun, a fraction), then copy it exactly from the passage.",
        items: [
          "10. Linmouth sent heat alerts on thirty-one days in the first summer, and by August only about a [[fifth]] of residents said that they had acted on them.",
          "11. Registrations were uneven: people in the richest districts were almost [[three times]] as likely to sign up as those in the poorest.",
          "12. Linmouth's pilot programme of personal calls cost about eleven times as much per person reached, but during the hottest week of 2021 they were followed by far fewer emergency [[admissions]] than text alerts alone.",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar for Band 9: choose the best answer",
      instruction: "Choose the best answer, A, B or C.",
      items: [
        { q: "What the Linmouth study revealed ___ that most residents had stopped acting on the alerts by August.", options: ["were", "was", "it was"], answer: 1 },
        { q: "By the end of the first summer, residents ___ alerts on thirty-one days.", options: ["received", "have received", "had received"], answer: 2 },
        { q: "Having been warned about the heat the night before, ___", options: ["most residents stayed indoors in the afternoon.", "the streets were almost empty by noon.", "staying indoors seemed the obvious choice."], answer: 0 },
        { q: "In a report, a figure of 24 per cent is best described as ___.", options: ["well over a quarter", "just under a quarter", "just under a fifth"], answer: 1 },
        { q: "Residents of the richest districts were almost three times ___ likely to register as those in the poorest.", options: ["as", "more", "so"], answer: 0 },
        { q: "Sensors ___ on lamp posts now record the temperature of each street every minute.", options: ["mounting", "which mounted", "mounted"], answer: 2 },
        { q: "Which sentence is hedged most appropriately for evidence from a single city?", options: ["Personal calls will undoubtedly save lives in every city.", "Personal calls may well reduce harm elsewhere, although the evidence so far comes from one city.", "Personal calls might perhaps possibly help in some way."], answer: 1 },
        { q: "The steady rise ___ night-time temperatures has made heatwaves far more dangerous for older people.", options: ["in", "of", "on"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "B. One word",
      instruction: "Complete each sentence with ONE word. Each sentence practises a structure from Units 1–6.",
      items: [
        "Not only [[did]] the alerts lose their effect, but they also failed to reach the people most at risk.",
        "Rarely [[has]] a single policy been copied by so many cities in so short a time.",
        "It was the nurse's call, not the text message, [[that|which]] persuaded her to move to a cooler room.",
        "Food waste per person fell from 95 to 76 kilograms, a reduction [[of]] 19 kilograms.",
        "Rice and maize accounted for 52 and 48 per cent of the harvest [[respectively]].",
        "The evidence for the new system is far [[from]] conclusive.",
        "There is some truth in the claim that warnings save lives. [[Yet|But|However]] a warning that nobody acts on saves no one.",
        "The pilot scheme was not cheap. Nor [[was]] it easy to run.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 1–6",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: hindsight, extrapolate, caveat, retrofit, susceptible, exacerbate, scrutiny, innate, interoperable, propensity.",
      items: [
        "With [[hindsight]], it is clear that the alert threshold was set too low.",
        "It is risky to [[extrapolate]] from one city's experience to a whole country.",
        "The report's main finding came with an important [[caveat]]: the sample was small.",
        "It is usually cheaper to [[retrofit]] old housing with shading and ventilation than to rebuild it.",
        "Older adults who live alone are especially [[susceptible]] to heat-related illness.",
        "Cutting down trees to widen roads may [[exacerbate]] the heat in poorer districts.",
        "The city's data system came under close [[scrutiny]] after a complaint about privacy.",
        "Systems that are not [[interoperable]] cannot share data with one another.",
      ],
    },
    {
      kind: "open",
      title: "D. Find and correct the mistakes",
      instruction:
        "Each sentence comes from a Band 7–8 script and has one or two mistakes from Units 1–6. Write the correct sentence.",
      items: [
        { q: "The number of residents who signed up for the alerts were surprisingly low.", answer: "The number of residents who signed up for the alerts was surprisingly low. (The verb agrees with the head noun, number.)" },
        { q: "Having installed the sensors, large differences between streets were found.", answer: "Having installed the sensors, the city found large differences between streets. (The participle clause and the main clause must share the same subject.)" },
        { q: "Personal calls cost eleven times more higher than text alerts.", answer: "Personal calls cost about eleven times as much per person as text alerts." },
        { q: "The data collecting by the sensors is shared with local hospitals.", answer: "The data collected by the sensors is shared with local hospitals. (also: The data that is collected …)" },
        { q: "Only after the second heatwave the council changed its policy.", answer: "Only after the second heatwave did the council change its policy." },
        { q: "The rise of temperatures will definitely certainly cause more deaths in the future.", answer: "The rise in temperatures is likely to cause more deaths. (a rise IN; one hedge that matches the evidence, not two boosters)" },
      ],
    },
  ],

  speaking: [
    "Part 1: How do you usually find out what the weather will be like?",
    "Part 1: Are you good at changing your habits when you know you should?",
    "Part 2: Describe a warning or piece of advice that you ignored and later wished you had followed.",
    "Say what the warning or advice was and who gave it to you.",
    "Say why you decided not to follow it.",
    "Say what happened as a result.",
    "Explain what the experience taught you about the way you make decisions.",
    "Part 3: Why do people often ignore warnings about risks that clearly apply to them?",
    "Part 3: Should cities rely mainly on technology to protect people from extreme weather, or on local communities?",
    "Part 3: Is it reasonable to expect scientists to foresee the effects of a new technology before it is introduced?",
  ],

  writing: {
    prompt:
      "Some people believe that individuals are responsible for their own health and should simply make better choices about diet and exercise. Others argue that governments should change the environment people live in so that healthy choices become easier. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (Band 9: the model has about 325 words)",
    model:
      "Rising rates of obesity and diabetes have prompted a debate about where responsibility for health should lie. Some insist that it rests with individuals, who decide what they eat and how much they move; others argue that governments should reshape the environment so that the healthy option becomes the easy one. In my view, personal responsibility matters, but it is exercised within conditions that individuals largely do not choose, and it is those conditions that public policy is best placed to change.\n\nThe case for individual responsibility has real force. Adults are entitled to make decisions about their own lives, and policies that treat them as incapable of doing so can seem patronising. There is also a practical point: no government can follow its citizens into their kitchens. Seen from this angle, the most a state can legitimately do is inform people and leave the choice to them.\n\nWhat this argument underestimates is how unevenly the capacity to choose is distributed. A parent working two shifts in a district with no affordable fresh food and nowhere safe to walk faces a very different decision from someone with time, money and a park nearby. Information alone rarely closes that gap; people who know perfectly well that sugary drinks are harmful continue to buy them when they are cheaper than bottled water and sold at every school gate. Changes to the setting, such as taxing those drinks or designing streets that are safe to walk in, alter behaviour precisely because they do not depend on constant effort.\n\nOn balance, therefore, I believe governments should take the leading role, not by dictating what people eat, but by making the healthy choice the default. Individuals would remain free to choose otherwise; they would simply no longer be swimming against the current.\n\nIn conclusion, responsibility for health is shared, but since governments shape the conditions in which choices are made, they bear the greater part of the duty to act.",
  },

  vnTip:
    "Câu hỏi Yes / No / Not Given hỏi quan điểm của TÁC GIẢ, không phải kết quả nghiên cứu của nhân vật trong bài. Quan điểm tác giả thường nằm ở những chữ nhỏ như at best, quite reasonably, arguably, seldom. Thí sinh Việt Nam ở band 7.5 hay chọn NO khi tác giả chỉ đơn giản là không nhắc đến ý đó: trước khi chọn NO, hãy chỉ ra được câu mà tác giả nói ngược lại. Khi tự sửa bài viết, kiểm tra ba lỗi hay lặp lại từ Unit 1–6: động từ hòa hợp với danh từ chính (The number of … is), chủ ngữ của mệnh đề phân từ phải trùng với chủ ngữ câu chính (Having installed the sensors, the city …), và giới từ đi với danh từ (a rise in, a reduction of + con số).",
};
