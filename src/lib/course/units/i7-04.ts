/** Academic IELTS Band 7–8, Unit 4, "Paying for health". Original material. The province programme, the people quoted, the debate and all data are invented. */
import type { CourseUnit } from "../types";

const WORDS = ["profit", "health", "half", "specialist", "spending", "resident", "motivation", "quarter", "local", "treatment"];
const PEOPLE = ["Dr Sarah Mitchell", "Mr David Price", "Professor Martin Clarke", "Ms Rachel Hume"];
const COMMENTS = [
  "too expensive to introduce quickly",
  "evidence comes mainly from other countries",
  "likely to face public opposition",
  "benefits only a small group of people",
  "already being tried locally",
  "cheap but difficult to evaluate",
  "could increase inequality",
];

export const I7_04: CourseUnit = {
  level: "I7",
  no: 4,
  code: "I7-04",
  title: "Paying for health",
  theme: "Health and public services",
  topic: "health",
  ielts: "Reading summary with a word list · Listening Part 3 matching · Task 2 problem-solution · Speaking Part 3",
  goals: [
    "complete a summary from a word list by matching meaning and grammar, and avoid 'almost right' words from the passage",
    "use mixed conditionals to link past causes with present results, and present situations with past results",
    "follow a Listening Part 3 discussion and match items to opinions when speakers correct each other",
    "use contrastive stress to make a counter-argument or a correction clear",
    "give developed Part 3 answers on public policy, with causes, consequences and alternatives",
    "write a Task 2 problem-solution essay at Band 8, and a Task 1 report comparing two pie charts",
  ],

  warmup: {
    intro: "Work in small groups. Discuss the questions, then share the most surprising answer in your group.",
    questions: [
      "When did you last see a doctor or nurse just for a check-up, rather than because you were ill?",
      "Who pays for a visit to the doctor in your family: you, an insurer, an employer or the government?",
      "If you were health minister for a year, would you build a new hospital or spend the money on prevention? Why?",
    ],
  },

  reading: {
    title: "Is prevention really cheaper than cure?",
    lead: "Governments everywhere are told that spending on prevention will save money later. The truth, health economists say, is more complicated, and more interesting.",
    paras: [
      "Few ideas in health policy are as widely accepted as the claim that prevention is cheaper than cure. Politicians repeat it, campaign groups print it on posters, and it has an obvious intuitive appeal: surely it costs less to stop a disease than to treat it. Yet when health economists examine individual programmes, the picture is less tidy. \"Some preventive measures save a great deal of money, some cost money but are well worth it, and a few are poor value,\" says Dr Sarah Mitchell, a health economist who advises several provincial health departments. \"The slogan hides those differences, and that is exactly where public money gets wasted.\"",
      "Part of the problem is that prevention is often judged by the wrong standard. A screening programme that finds high blood pressure in 10,000 people will save some of them from strokes and heart attacks years later, but it will also put thousands on lifelong medication, many of whom would never have fallen ill. Like any medical intervention, it has costs as well as benefits, and whether it \"saves money\" depends on how those costs are counted and over what period. Economists therefore tend to ask a different question: not whether a measure reduces spending, but how much health it buys for each unit of money spent. By that standard, a programme can be excellent value even if the total health budget rises as a result.",
      "That distinction matters greatly in a country where people are living longer. If a heart attack at sixty is prevented, the patient may well develop other chronic conditions at seventy-five, which will themselves need treatment. \"If we had judged our hypertension programme purely on savings, we would have cancelled it in its second year,\" Dr Mitchell admits. \"But it has given thousands of people extra years of healthy life, and that is what a health system is for.\"",
      "The programme she refers to began in 2019 in one mountainous province, where many residents had never had their blood pressure checked. Rather than relying on district hospitals, it trained staff at commune health stations to carry out screening and to manage patients on simple, inexpensive medicines. Mr David Price, who runs one of the stations, recalls that uptake was low at first. \"People here only came to us when they were already ill. If we hadn't visited villages ourselves on market days, hardly anyone would have been screened.\" Within three years, the proportion of adults with diagnosed hypertension who had it under control rose from about one in five to just over half, and admissions for strokes in the province's main hospital fell by roughly a quarter. Without the programme, Mr Price believes, many of his patients would now be living with the effects of a stroke.",
      "Funding, however, remains a stumbling block. Commune health stations are paid largely according to the number of treatments they provide, a system known as fee-for-service. Under this arrangement, a station earns more when patients become ill than when they stay well, which gives it little incentive to invest time in prevention. Professor Martin Clarke, a specialist in public health, argues that this is the central flaw in many health systems. \"We reward activity, not outcomes,\" he says. \"If stations had been paid a fixed annual sum for each registered resident from the start, they would now have every reason to keep those residents healthy.\" Several provinces are piloting such payments, although critics warn that clinics paid per head may be tempted to register patients and then see them as rarely as possible.",
      "A second group of preventive policies lies entirely outside the clinic. Taxes on sugary drinks, restrictions on tobacco advertising and safer road design can all reduce illness across a whole population at relatively low cost. These measures are often the most cost-effective of all, yet they tend to be the most politically difficult, because their costs are visible and immediate while their benefits are spread thinly over many years. \"Nobody thanks you for the heart attack that did not happen,\" observes Ms Rachel Hume, a policy adviser who has worked on health reforms in several countries. \"A new hospital wing has an opening ceremony. A healthier diet does not.\"",
      "Then there is the question of who pays. In many middle-income countries, a large share of health spending still comes directly from patients at the point of care. Out-of-pocket costs of this kind discourage people from seeking help early, when problems are cheapest to treat, and the burden of paying can push families into poverty when serious illness strikes. Expanding insurance coverage reduces that risk, and many governments now subsidise premiums for poorer households. Insurance does not by itself shift spending towards prevention, however; insured patients may simply use more hospital care.",
      "None of this means that the slogan is wrong, merely that it is incomplete. If prevention always saved money, finance ministries would have embraced it long ago. Prevention is not a single policy but a portfolio of very different measures, and each deserves to be judged on its own evidence. The most persuasive case for it, Dr Mitchell suggests, is not financial at all. \"If we had to choose between a system that treats illness well and one that also keeps people out of hospital, I doubt that many citizens would choose the first. The question is not whether we can afford prevention. It is how we organise our spending so that prevention is rewarded rather than penalised.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Summary completion with a word list",
        instruction:
          "Complete the summary of paragraphs B–E using the list of words: profit, health, half, specialist, spending, resident, motivation, quarter, local, treatment. Choose ONE word for each gap. There are more words than gaps. The words in the list usually paraphrase the passage, so first decide what kind of word fits the gap (a noun? a number?), then find the sentence in the passage that gives the meaning. Be careful with words that appear in the passage but answer a different question.",
        items: [
          { q: "Economists are wary of judging prevention only by whether it reduces ___.", options: WORDS, answer: 4 },
          { q: "Instead, they ask how much ___ a programme produces for the money spent.", options: WORDS, answer: 1 },
          { q: "A hypertension programme in a mountainous province relied on ___ staff rather than hospitals.", options: WORDS, answer: 8 },
          { q: "Within three years, the share of patients whose condition was controlled rose to just over ___.", options: WORDS, answer: 2 },
          { q: "Under fee-for-service payments, health stations have little ___ to keep people well.", options: WORDS, answer: 6 },
          { q: "Some experts therefore favour a fixed payment for each registered ___.", options: WORDS, answer: 5 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Matching people",
        instruction: "Match each statement with the correct person. You may use any person more than once. Find the person's name first, then read everything they say, not just the first sentence.",
        items: [
          { q: "Health providers are paid for what they do rather than for the results they achieve.", options: PEOPLE, answer: 2 },
          { q: "A programme can be worthwhile even if it does not reduce spending.", options: PEOPLE, answer: 0 },
          { q: "Policies that prevent illness across a whole population receive little public credit.", options: PEOPLE, answer: 3 },
          { q: "Staff had to go out into the community in order to reach people.", options: PEOPLE, answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "After the programme began, hospital admissions for [[strokes]] fell by roughly a quarter.",
          "Critics fear that clinics paid per head may register patients and then see them as [[rarely]] as possible.",
          "Payments that patients make themselves when they receive care are described as [[out-of-pocket costs]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["preventive", "adj", "intended to stop something bad, such as illness, from happening", "The company offers free preventive check-ups to all its staff."],
      ["cost-effective", "adj", "giving good results for the amount of money spent", "Vaccinating children is one of the most cost-effective things a health system can do."],
      ["screening", "noun", "testing people who seem healthy to find a disease early", "Screening for eye disease is now free for everyone over fifty."],
      ["intervention", "noun", "an action taken to improve a situation, especially a medical or social one", "Early intervention can stop a minor problem from becoming serious."],
      ["chronic", "adj", "(of an illness) lasting for a long time or returning often", "Diabetes is a chronic condition that needs careful management."],
      ["uptake", "noun", "the number of people who use or accept something that is offered", "Uptake of the free health checks was highest among women."],
      ["adherence", "noun", "the fact of following a treatment or rule correctly", "Poor adherence to medication is a major reason why treatment fails."],
      ["incentive", "noun", "something that encourages a person or organisation to do something", "Lower insurance fees give drivers an incentive to drive safely."],
      ["outcome", "noun", "a final result, especially of a treatment or policy", "Hospitals are now compared on patient outcomes, not just waiting times."],
      ["stumbling block", "noun phrase", "a problem that stops progress", "The cost of training staff is the main stumbling block for the scheme."],
      ["out-of-pocket", "adj", "(of costs) paid by a person directly, not by an insurer or the state", "Out-of-pocket payments for medicines can be very high for poor families."],
      ["burden", "noun", "a heavy responsibility or cost", "The burden of caring for elderly parents often falls on daughters."],
      ["coverage", "noun", "the protection given by insurance; the extent to which people are included", "The aim is health insurance coverage for every citizen by 2030."],
      ["subsidise", "verb", "pay part of the cost of something to make it cheaper", "The city subsidises bus fares for students and pensioners."],
      ["allocate", "verb", "decide officially that money or resources will be used for a purpose", "The ministry allocated a fifth of its budget to rural clinics."],
      ["penalise", "verb", "treat someone unfairly or put them at a disadvantage", "The old payment system penalised clinics that kept their patients healthy."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Taxes on tobacco are among the most [[cost-effective]] health policies available.",
          "[[Uptake]] of the free vaccine was disappointing in the first month.",
          "Text reminders may improve patients' [[adherence]] to their medication.",
          "Many families face crippling [[out-of-pocket]] costs when someone needs surgery.",
          "The government plans to [[subsidise]] insurance for low-income households.",
          "Lack of trained staff remains the main [[stumbling]] block for rural clinics.",
          "Paying clinics per treatment gives them no [[incentive]] to prevent illness.",
          "Heart disease and diabetes are [[chronic]] conditions that need lifelong care.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that completes each sentence most naturally.",
        items: [
          { q: "The new system judges clinics on patient ___ rather than activity.", options: ["outcomes", "outputs", "outlets"], answer: 0 },
          { q: "Rising costs place a heavy ___ on young families.", options: ["weight", "burden", "load"], answer: 1 },
          { q: "Expanding insurance ___ to farmers was the reform's main aim.", options: ["coverage", "covering", "cover-up"], answer: 0 },
          { q: "The ministry has ___ extra funds to mental health services.", options: ["located", "allotted to", "allocated"], answer: 2 },
          { q: "Early ___ is far cheaper than emergency surgery.", options: ["intervene", "intervention", "intervening"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Mixed conditionals",
    notice:
      "Find these sentences in the passage. For each one, decide whether the if-clause is about the past or the present, and whether the result is about the past or the present. If we had judged our hypertension programme purely on savings, we would have cancelled it / If stations had been paid a fixed annual sum … from the start, they would now have every reason to keep those residents healthy / If prevention always saved money, finance ministries would have embraced it long ago.",
    rules: [
      ["past condition → present result: If + past perfect, would + infinitive (now)", "If stations had been paid a fixed annual sum for each registered resident from the start, they would now have every reason to keep those residents healthy.", "An unreal past cause and its imagined effect today. Ideal in Task 2 for showing how past decisions created a present problem."],
      ["present situation → past result: If + past simple, would have + past participle", "If prevention always saved money, finance ministries would have embraced it long ago.", "Something that is not true now (or not generally true) explains why a past event did or did not happen."],
      ["third conditional (past → past) for comparison", "If we hadn't visited villages ourselves on market days, hardly anyone would have been screened.", "Both halves in the past. Use it to show what made the difference in a past event."],
      ["condition without if: without, but for, otherwise", "Without the programme, many of his patients would now be living with the effects of a stroke.", "without + noun replaces a whole if-clause; the result can still be past or present."],
      ["second conditional for proposals and choices", "If we had to choose between a system that treats illness well and one that also keeps people out of hospital, I doubt that many citizens would choose the first.", "Imagined present or future situations: useful in Part 3 when an examiner asks 'What would happen if…?'"],
    ],
    trap: [
      { wrong: "If the government invested in prevention ten years ago, fewer people would be ill now.", right: "If the government had invested in prevention ten years ago, fewer people would be ill now.", why: "ten years ago is past, so the if-clause needs the past perfect. The result is now, so it keeps would + infinitive." },
      { wrong: "If I had been born in a richer country, I would have had better healthcare now.", right: "If I had been born in a richer country, I would have better healthcare now.", why: "now shows a present result, so use would + infinitive, not would have + past participle." },
      { wrong: "If people would exercise more, they would be healthier.", right: "If people exercised more, they would be healthier.", why: "Do not use would in the if-clause. Vietnamese 'nếu… thì sẽ' puts 'sẽ' only in the result, and English works the same way." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "If the clinic had opened earlier, my grandfather ___ healthier now.", options: ["would have been", "would be", "will be"], answer: 1 },
          { q: "If I ___ so busy, I would have gone to the health check yesterday.", options: ["wasn't", "hadn't", "wouldn't be"], answer: 0 },
          { q: "If doctors ___ paid per patient from the start, the system would work better today.", options: ["were", "would be", "had been"], answer: 2 },
          { q: "Without the new tax, sales of sugary drinks ___ by 10% last year.", options: ["would rise", "would have risen", "will have risen"], answer: 1 },
          { q: "If healthcare ___ completely free, demand would probably increase.", options: ["were", "had been", "would be"], answer: 0 },
          { q: "If she had listened to the nurse, she ___ in hospital now.", options: ["wouldn't have been", "won't be", "wouldn't be"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the mixed conditionals",
        instruction: "Complete each sentence with the correct form of the verb in brackets.",
        items: [
          "If the province [[hadn't trained|had not trained]] local staff, the programme would not exist today. (not train)",
          "If he [[were|was]] more careful about his diet, he wouldn't have needed surgery last year. (be)",
          "If the station had been paid per resident from the start, it [[would have]] a strong reason to prevent illness today. (have)",
          "If I [[had known]] about the free screening, I would be on medication now. (know)",
          "If insurance [[covered]] all medicines, my aunt wouldn't have borrowed money last month. (cover)",
          "Without health insurance, they [[would be|would now be]] in debt today. (be)",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from Band 6.5–7 essays and Speaking answers. Each has one mistake in a conditional. Write the correct sentence.",
        items: [
          { q: "If the government built more clinics in the 1990s, rural people would be healthier today.", answer: "If the government had built more clinics in the 1990s, rural people would be healthier today." },
          { q: "If I didn't get insurance last year, I would pay a lot more now.", answer: "If I hadn't got insurance last year, I would be paying a lot more now. (or: I would pay a lot more now.)" },
          { q: "If people would go to the doctor earlier, treatment would be cheaper.", answer: "If people went to the doctor earlier, treatment would be cheaper." },
          { q: "If I had studied medicine, I would be work as a doctor now.", answer: "If I had studied medicine, I would be working as a doctor now. (or: I would be a doctor now.)" },
          { q: "Without the vaccination campaign, thousands of children will have died last year.", answer: "Without the vaccination campaign, thousands of children would have died last year." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 3: Preparing a policy debate",
    context: "You will hear two students, Amy and Tom, discussing a debate with their tutor, Dr Ramirez. Their team must argue that a health ministry should move part of its hospital budget into prevention.",
    speakers: {
      "Dr Ramirez": "male, American, university tutor in his forties, direct and good-humoured",
      Amy: "female, British accent, undergraduate in her twenties",
      Tom: "male, British, undergraduate in his twenties",
    },
    script: [
      ["Dr Ramirez", "OK, so for Thursday's debate your team is arguing that the health ministry should allocate a fifth of its hospital budget to prevention. You need five measures, and you need to know their weaknesses, because the other team will certainly find them. Where are you?"],
      ["Amy", "We've got our five. Shall we go through them?"],
      ["Dr Ramirez", "Please."],
      ["Tom", "The first is a tax on sugary drinks. The evidence from other countries is actually quite strong, so that's not really the problem."],
      ["Amy", "No, the problem is that people hate new taxes. Even if it works, there'll be a lot of resistance, especially from small shopkeepers. We think that's what the other team will go for."],
      ["Dr Ramirez", "Agreed. Next?"],
      ["Amy", "Free health checks for everyone at the age of forty. Blood pressure, blood sugar, cholesterol."],
      ["Tom", "I was keen on this one at first, but the more I read, the less sure I became. Where it's been tried, the people who actually turn up tend to be the ones who are already fairly healthy and well off. The people who need it most don't come."],
      ["Dr Ramirez", "So the risk is what, exactly?"],
      ["Tom", "That it widens the gap between rich and poor rather than closing it."],
      ["Amy", "We'll answer that by suggesting the invitations go to the poorest districts first, with checks at weekends so that people don't lose a day's pay."],
      ["Dr Ramirez", "That helps. A weakness that comes with a solution is far more convincing than a weakness on its own."],
      ["Dr Ramirez", "Good. That's an important point. Third?"],
      ["Amy", "Text messages reminding patients with chronic conditions to take their medicine. It costs almost nothing per patient."],
      ["Tom", "But proving that it works is tricky. People might take their tablets because of the message, or because they'd have done it anyway. We couldn't find a single study that measured adherence properly."],
      ["Dr Ramirez", "Mm. Cheap, but hard to evaluate. Fine. And the fourth?"],
      ["Amy", "An agreement with food manufacturers to cut the salt in processed food, step by step, over five years."],
      ["Dr Ramirez", "Has anyone done that here?"],
      ["Amy", "Not here, no. All the data we've got comes from Europe and Latin America, so the other team might say our diet's too different for it to transfer."],
      ["Tom", "Although most of our salt actually comes from sauces we add at home, not from factories, so…"],
      ["Amy", "That's the point, Tom. That's exactly why it might not transfer."],
      ["Dr Ramirez", "Right. And the last one?"],
      ["Tom", "Community health workers: training local people to visit homes in rural areas, check blood pressure and make sure people keep taking their medicine. There's a scheme like that running in two northern districts already."],
      ["Dr Ramirez", "So you can point to local results. That's a strength, not a weakness."],
      ["Amy", "Mostly. But it's only been running for eighteen months, so there's no long-term data yet."],
      ["Dr Ramirez", "Then say so before they do. Now, how are you going to open your first speech?"],
      ["Amy", "We were going to start with the money: how much the country spends on hospital care for conditions that could have been prevented."],
      ["Dr Ramirez", "That's fine, but numbers on their own rarely win a debate. I'd open with one patient, anonymised, of course: someone who'd be healthy now if they'd been screened ten years earlier. Then the money."],
      ["Tom", "That's a mixed conditional, by the way. Your sentence."],
      ["Dr Ramirez", "Ha, so it is. Use it. Now, timing. Each speaker has four minutes, not five. The organisers changed it this week."],
      ["Amy", "Four. OK. And who decides who wins?"],
      ["Dr Ramirez", "A panel of three: two lecturers and a doctor from the city hospital. And remember, they're judging the quality of the argument, not whether they agree with you."],
      ["Tom", "So it's no good just repeating our points more loudly."],
      ["Dr Ramirez", "Definitely not. Answer the other team's strongest argument directly, and do it calmly. Judges always notice when a team avoids the hardest question, and they mark it down."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Matching",
        instruction:
          "What weakness do the speakers identify in each measure? Choose the correct letter, A–G. There are more comments than measures. In matching tasks, one speaker often suggests an idea and another rejects it: the answer is the point they finally agree on, and the words you hear will paraphrase the comment.",
        items: [
          { q: "a tax on sugary drinks", options: COMMENTS, answer: 2 },
          { q: "free health checks at the age of forty", options: COMMENTS, answer: 6 },
          { q: "text-message reminders to take medicine", options: COMMENTS, answer: 5 },
          { q: "an agreement to reduce salt in processed food", options: COMMENTS, answer: 1 },
          { q: "community health workers", options: COMMENTS, answer: 4 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          {
            q: "How long has the community health worker scheme been running?",
            options: ["eight months", "eighteen months", "five years"],
            answer: 1,
          },
          {
            q: "What does Dr Ramirez advise them to do about the weakness of the community health worker scheme?",
            options: [
              "mention it before the other team does",
              "avoid mentioning it unless they are asked",
              "replace the scheme with a better-tested measure",
            ],
            answer: 0,
          },
          {
            q: "How does Dr Ramirez suggest they begin their first speech?",
            options: [
              "with the total cost of preventable illness",
              "with the story of one individual patient",
              "with evidence from other countries",
            ],
            answer: 1,
          },
          {
            q: "How long will each speaker have?",
            options: ["three minutes", "four minutes", "five minutes"],
            answer: 1,
          },
          {
            q: "Who will judge the debate?",
            options: [
              "three lecturers",
              "a doctor and two students",
              "two lecturers and a doctor",
            ],
            answer: 2,
          },
        ],
      },
    ],
    pause: 24,
  },

  pron: {
    title: "Contrastive stress",
    explain: [
      "When you correct someone or set two ideas against each other, put strong stress on the words that carry the contrast, and keep everything else light: It isn't the TAX that worries people, it's the TIMing. / They say prevention COSTS money; we say it SAVES money.",
      "In a mixed conditional, the contrast is often between then and now, or between what happened and what did not: If she'd been screened THEN, she'd be healthy NOW. Stressing the time words makes the logic of a long sentence easy to follow.",
      "In Part 3 the examiner will often challenge your view. Contrastive stress lets you answer a challenge politely but clearly (I didn't say it was CHEAP, I said it was cost-efFECtive), which shows control of both pronunciation and argument.",
    ],
    drill: [
      "It isn't the TAX that worries people. It's the TIMing.",
      "They say prevention COSTS money. We say it SAVES money.",
      "If she'd been screened THEN, she'd be healthy NOW.",
      "I didn't say it was CHEAP. I said it was cost-efFECtive.",
      "The PROBlem isn't the evidence. It's the poLItics.",
      "Not HOSpital care: PRIMary care.",
      "We reward ACtivity, not OUTcomes.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which word carries the contrast?",
        instruction: "Read each answer aloud. Choose the word that should carry the strongest stress.",
        items: [
          { q: "A: So you think the tax is too high? B: I think it's too early.", options: ["think", "early", "too"], answer: 1 },
          { q: "A: Clinics are paid per patient, aren't they? B: They're paid per treatment.", options: ["treatment", "paid", "They're"], answer: 0 },
          { q: "A: Did the programme cut costs? B: It improved health. It didn't cut costs.", options: ["programme", "It", "health"], answer: 2 },
          { q: "A: Is the scheme national? B: No, it's only running in two districts.", options: ["No", "running", "two"], answer: 2 },
          { q: "A: So screening is a waste of money? B: Some screening is good value.", options: ["Some", "screening", "value"], answer: 0 },
          { q: "A: You said rich people need it most. B: I said poor people need it most.", options: ["said", "poor", "most"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How do you usually try to stay healthy?",
      "Do you think people in your country go to the doctor too often or not often enough?",
      "Have you ever had a health check when you were not ill?",
      "Is it easy to find healthy food where you live?",
    ],
    card: {
      cue: "Describe a public service in your area that you think works well.",
      points: ["what the service is", "where it is", "who uses it and how"],
      explain:
        "and explain why you think it works well. Plan three clear reasons for the last part and one limitation: a talk that admits a weakness sounds more mature and leads naturally into Part 3. This unit's focus is Part 3: when the examiner asks a policy question, answer it directly, give a cause or a consequence, and consider an alternative (If the government had …, we would now …). Use a mixed or second conditional where it fits the idea, not as decoration.",
    },
    notes: [
      "commune health station, grandparents' village, 2 hours south",
      "babies' vaccinations, pregnant women, minor injuries",
      "grandfather's blood pressure: monthly check, nurse phones if he misses",
      "3 reasons: close, staff know everyone, cheap (insurance)",
      "but: basic equipment; same doctor 20 years",
    ],
    model: {
      band: "around Band 8",
      text:
        "The public service I'd like to describe is the health station in my grandparents' commune, which is about two hours south of Hà Nội. It's a small, two-storey building right next to the local government office, with a pharmacy counter on the ground floor and two consulting rooms upstairs, and it's staffed by a doctor, a couple of nurses and a midwife.\n\nMost people in the commune use it for everyday things: vaccinations for babies, check-ups for pregnant women, minor injuries, that kind of thing. But what really impressed me was the way it looks after older people with long-term conditions. My grandfather has high blood pressure, and every month one of the nurses checks it and gives him his tablets. If he doesn't turn up, she actually rings my grandmother to find out why.\n\nI think it works well for three main reasons. First, it's close. If my grandparents had to travel to the district hospital every month, I honestly think they would have given up years ago. Second, the staff know everyone personally, so people trust them and don't wait until they're seriously ill before going in. And third, it's affordable, because most of the cost is covered by their health insurance.\n\nHaving said that, it isn't perfect. The equipment is fairly basic, so for anything serious you still have to go to the district hospital, which can mean a long wait. And I gather it's quite hard to persuade young doctors to work in rural areas, which is why the station has had the same doctor for nearly twenty years.\n\nStill, if I had to name one public service that makes a real difference to people's lives, it would be this one. It's not glamorous, but it has probably saved my grandfather from a stroke, and that's worth a great deal.",
    },
    part3: [
      "Who should pay for healthcare: individuals, employers or the government?",
      "Is it mainly the responsibility of individuals or of governments to keep people healthy?",
      "Why do many people delay going to the doctor, even when they feel unwell?",
      "What would happen if all healthcare were completely free?",
    ],
    phrases: [
      "What really impressed me was the way …",
      "If … had to …, I honestly think they would have … years ago.",
      "Having said that, it isn't perfect.",
      "I gather that …",
      "It's not glamorous, but …",
      "The real issue isn't …, it's …",
      "If the government had …, we would now …",
      "That depends on what we mean by …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Problem and solution",
        task: 2,
        prompt:
          "In many countries, spending on healthcare is rising faster than governments can afford. What are the main causes of this problem, and what measures could be taken to address it? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–320 words",
        plan: [
          { role: "Intro", idea: "Paraphrase; preview the causes and the solutions", develop: ["costs growing faster than budgets", "causes: ageing, expensive technology, payment incentives; solutions: pay for outcomes, prevention"] },
          { role: "Body 1", idea: "Causes, explained (not just listed)", develop: ["ageing → more chronic conditions, treated for years", "new technology saves lives but is costly; public pressure", "fee-for-service: more procedures = more income"] },
          { role: "Body 2", idea: "Solutions matched to the causes", develop: ["pay clinics per registered patient → reward health", "allocate more to cost-effective prevention: tobacco and sugar taxes", "independent assessment of new treatments"] },
          { role: "Conclusion", idea: "Summarise; realistic aim", develop: ["costs cannot fall to zero but can be controlled", "one mixed or second conditional to link reform and result"] },
        ],
        model:
          "In many countries, public spending on healthcare is growing more quickly than the economy as a whole, placing an increasing burden on government budgets. In my view, the problem stems mainly from ageing populations, the rising cost of treatment and payment systems that reward activity rather than results, and it can best be addressed by reforming how providers are paid and by investing in cost-effective prevention.\n\nThe most fundamental cause is demographic. As life expectancy rises and birth rates fall, a growing share of the population is elderly, and older people are far more likely to live with chronic conditions such as diabetes and heart disease, which require treatment for many years. At the same time, medical technology has advanced rapidly. New drugs and equipment save lives, but they are often extremely expensive, and once a treatment exists, there is strong public pressure to provide it. A third, less visible cause lies in the way many systems pay hospitals and clinics: when providers earn money for each test or procedure, they have every incentive to do more, whether or not it improves patients' health.\n\nSeveral measures could help. First, governments could move away from paying per treatment towards rewarding outcomes, for example by paying local clinics a fixed annual sum for each registered patient, so that keeping people healthy becomes financially attractive. Second, a larger share of the budget could be allocated to prevention, particularly population-wide measures such as taxes on tobacco and sugary drinks, which cost little and reduce illness across society. Finally, independent agencies should assess whether expensive new treatments offer enough benefit to justify their price.\n\nIn conclusion, rising health costs are largely the product of longer lives, costly innovation and poorly designed incentives. None of these can be removed entirely, but if payment systems had been reformed earlier, many countries would now be in a far stronger position.",
        trap:
          "A problem-solution question has two parts, and many Band 7 essays list four causes and four solutions with no development. Choose two or three causes, explain HOW each one raises costs, and make each solution answer a cause you have described (payment system → pay for outcomes). Avoid vague solutions such as 'the government should raise awareness' unless you say who would do what and why it would work.",
      },
      {
        label: "Writing Task 1 · Pie charts",
        task: 1,
        prompt:
          "The pie charts below show how health spending in a country was funded in 2005 and in 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Sources of health spending, % of the total (practice data)",
          head: ["Source", "2005", "2025"],
          rows: [
            ["Out-of-pocket payments by patients", "52", "34"],
            ["Government budget", "31", "29"],
            ["Social health insurance", "12", "31"],
            ["Private insurance", "3", "4"],
            ["Other (charities and donors)", "2", "2"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; shift from patients' payments to social insurance", develop: ["out-of-pocket still largest, but far less dominant"] },
          { role: "Body 1", idea: "2005", develop: ["out-of-pocket 52 = more than half", "government 31; insurance 12; private 3, other 2"] },
          { role: "Body 2", idea: "2025: the changes", develop: ["out-of-pocket −18 points → 34", "social insurance 12 → 31, overtakes government (29)", "private 4, other 2: barely changed"] },
        ],
        model:
          "The pie charts show how health spending in a country was financed in 2005 and 2025.\n\nOverall, the most significant change was a shift away from direct payments by patients towards social health insurance. Although out-of-pocket payments remained the largest single source of funding in 2025, they were far less dominant than they had been twenty years earlier.\n\nIn 2005, more than half of all health spending (52%) came directly from patients. The government budget accounted for just under a third (31%), while social health insurance contributed only 12%. Private insurance and other sources, such as charities and donors, made up a mere 3% and 2% respectively.\n\nBy 2025, the share paid out of pocket had fallen by 18 percentage points, to 34%. Over the same period, the contribution of social health insurance rose sharply, from 12% to 31%, overtaking the government budget, whose share edged down to 29%. As a result, these three sources each provided roughly a third of the total. The proportions funded by private insurance and other sources barely changed, at 4% and 2%.",
      },
    ],
  },

  study: {
    grammar: [
      ["past condition → present result", "If stations had been paid a fixed annual sum for each registered resident from the start, they would now have every reason to keep those residents healthy", "an unreal past cause and its effect today"],
      ["present situation → past result", "If prevention always saved money, finance ministries would have embraced it long ago.", "a general truth (that is not true) explains the past"],
      ["third conditional", "If we hadn't visited villages ourselves on market days, hardly anyone would have been screened", "what made the difference in a past event"],
      ["mixed conditional in speech", "If my grandparents had to travel to the district hospital every month, I honestly think they would have given up years ago.", "a present situation and its imagined past result"],
    ],
    vocab: [
      ["preventive", "meant to stop illness happening"],
      ["cost-effective", "good results for the money"],
      ["screening", "testing healthy people to find disease early"],
      ["uptake", "how many people use what is offered"],
      ["adherence", "following a treatment correctly"],
      ["incentive", "something that encourages action"],
      ["stumbling block", "a problem that stops progress"],
      ["out-of-pocket", "paid directly by the patient"],
    ],
    phrases: [
      "prevention is cheaper than cure",
      "how much health it buys for each unit of money spent",
      "a stumbling block",
      "reward activity, not outcomes",
      "spread thinly over many years",
      "at the point of care",
      "push families into poverty",
      "rewarded rather than penalised",
    ],
    sentences: [
      "Nobody thanks you for the heart attack that did not happen",
      "Prevention is not a single policy but a portfolio of very different measures, and each deserves to be judged on its own evidence.",
      "None of these can be removed entirely, but if payment systems had been reformed earlier, many countries would now be in a far stronger position.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "If stations had been paid per resident, they [[would now have|would have]] a reason to prevent illness.",
        "If we [[had judged]] the programme only on savings, we would have cancelled it.",
        "If prevention always [[saved]] money, ministries would have embraced it long ago.",
        "[[Without]] the programme, many patients would now be living with the effects of a stroke.",
        "Funding remains the main [[stumbling]] block.",
        "[[Uptake]] of screening was low at first, so staff visited villages.",
        "Text reminders may improve [[adherence]] to medication.",
        "Taxes on sugary drinks are highly [[cost-effective]].",
        "[[Out-of-pocket]] costs discourage people from seeking help early.",
        "The old system [[penalised]] clinics that kept people healthy.",
      ],
    },
  ],

  vnTip:
    "Câu điều kiện hỗn hợp rất có ích ở Task 2 và Speaking Part 3, nhưng thí sinh Band 7 hay ghép sai thì vì tiếng Việt chỉ cần \"nếu… thì…\". Hãy tự hỏi riêng cho từng vế: điều kiện ở quá khứ hay hiện tại? Kết quả ở quá khứ hay hiện tại? Quá khứ không có thật dùng \"had + V3\", kết quả hiện tại dùng \"would + V\" (và có thể thêm \"now\"). Không dùng \"would\" trong mệnh đề \"if\". Với Summary có danh sách từ, đừng chọn từ chỉ vì nó xuất hiện trong bài: kiểm tra cả nghĩa lẫn ngữ pháp của chỗ trống.",
};
