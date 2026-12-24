/** C1 Unit 5, "Health systems". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C1_05: CourseUnit = {
  level: "C1",
  no: 5,
  code: "C1-05",
  title: "Health systems",
  theme: "Health",
  topic: "health",
  ielts: "C1 Advanced Writing: essay and proposal; C1 Advanced Speaking: long turn and collaborative task",
  goals: [
    "follow a long academic article about how health systems are organised, and match headings to paragraphs",
    "use present, past and perfect participle clauses to write concisely and link ideas",
    "follow an academic talk that describes a process stage by stage and complete a flow chart",
    "stress words in academic word families correctly (diagnose, diagnosis, diagnostic)",
    "compare pictures of people receiving healthcare, and discuss with a partner how to reduce the pressure on large hospitals (C1 Advanced Speaking)",
    "write a C1 Advanced essay on reducing hospital overcrowding and a proposal for a student health week",
  ],

  warmup: {
    intro: "Work in small groups. Think about the last time you, or someone in your family, needed to see a doctor.",
    questions: [
      "Where did you go first: a local clinic, a private doctor, a pharmacy or a big hospital? Why there?",
      "What makes people trust one place for health care more than another?",
      "If you could change one thing about health care where you live, what would it be?",
    ],
  },

  reading: {
    title: "Front door or back door? Rethinking where care begins",
    lead: "Crowded city hospitals are forcing health planners to ask a simple question: where should a patient's journey begin?",
    paras: [
      "At six o'clock on a weekday morning, the queue outside the outpatient department of a large central hospital in Lima, Peru, already stretches into the car park. Many of the people waiting have travelled overnight from distant provinces, carrying plastic folders of test results and hoping to see a specialist before noon. Some have serious conditions that genuinely require advanced care. A considerable number, however, have complaints such as high blood pressure, a persistent cough or a minor skin infection, which a well-equipped local clinic could treat in a fraction of the time and at a fraction of the cost.",
      "Health economists describe this pattern as an \"inverted pyramid\". In a well-balanced system, the base of the pyramid is made up of primary care: community clinics, family doctors and nurses who deal with the majority of everyday problems. Only a small proportion of patients move up to district hospitals, and fewer still reach the specialist centres at the top. When trust in local services is low, however, the shape turns upside down. Patients bypass the base altogether, central hospitals become overcrowded, and highly trained specialists spend their days on cases that do not need them.",
      "The reasons for this behaviour are rarely irrational. Interviewed for a recent provincial survey, patients repeatedly gave the same explanations: the local health post had no doctor on duty at weekends, it lacked basic diagnostic equipment, or it had run out of the medicines they needed. Having been sent away once, many simply decided not to return. Others admitted that they went straight to the city because a relative had done so years earlier. Seen in this light, the overcrowding of central hospitals is less a failure of individual judgement than a sensible response to a weak first point of contact.",
      "Faced with these pressures, several countries have tried to rebuild the base of the pyramid through what is known as a \"gatekeeper\" model. Under this arrangement, every resident registers with a named family doctor or community clinic, which acts as the front door to the health system. Patients wishing to see a specialist must first obtain a referral, except in emergencies. Supporters argue that the model reduces unnecessary hospital visits and allows a single professional to follow a patient's history over many years. Critics reply that a gate is only as good as the person guarding it: if family doctors are poorly trained or overloaded, a referral requirement merely adds another queue.",
      "A five-year pilot in a mountainous northern province offers a useful illustration. Rather than building new hospitals, the provincial health department invested in thirty-two village health posts, upgrading their equipment and linking each one by video to the district hospital. Nurses who had completed an additional year of training were given the authority to manage common long-term conditions such as diabetes and hypertension, adjusting medication according to agreed guidelines. Patients arriving at the district hospital without a referral were not turned away, but they were asked to pay a higher fee than those who had been referred.",
      "The results, published in an evaluation by the department's own analysts, were encouraging if not spectacular. Visits to the district hospital for conditions classed as \"manageable in primary care\" fell by around a third. Waiting times for specialist appointments shortened noticeably, and the proportion of diabetic patients whose blood sugar was under control rose steadily over the five years. Perhaps most significantly, a survey of residents found that the share who named their village health post as their first choice for a minor illness had more than doubled. Residents also reported spending less on travel, since fewer of them had to make the long journey to the provincial capital.",
      "Nevertheless, the evaluators were careful not to overstate their findings. The province had received additional funding during the pilot, and it is not clear whether the improvements would survive once that money ran out. Staff turnover remained a stubborn problem: trained nurses, offered better salaries elsewhere, left the health posts at a worrying rate, taking their skills with them. The video links, moreover, depended on internet connections that failed regularly during the rainy season, forcing staff to fall back on the telephone. Some residents also complained that the higher fee for unreferred visits fell hardest on the families least able to pay it.",
      "What the experience suggests is that the gatekeeper model is not a technical fix but a question of trust. Patients will use the front door only if they believe that what lies behind it is competent, available and fair. Building that belief takes years of consistent investment in people rather than buildings. Hospitals, being highly visible, tend to attract both public attention and generous funding; a well-run village health post, by contrast, is noticed mainly when it is absent. For health planners, the challenge is to make the base of the pyramid as valued as its peak.",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "The text has eight paragraphs, A–H. Choose the correct heading for paragraphs B, C, E, G and H from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Why patients avoid the first point of contact",
          "An image that explains an imbalance",
          "Building more hospitals to shorten queues",
          "Reasons to be cautious about the results",
          "A regional experiment in strengthening local care",
          "Trust as the real foundation of the system",
          "The rising cost of training specialists",
          "How patients choose between public and private clinics",
        ],
        items: [
          { para: "Paragraph B", answer: 1 },
          { para: "Paragraph C", answer: 0 },
          { para: "Paragraph E", answer: 4 },
          { para: "Paragraph G", answer: 3 },
          { para: "Paragraph H", answer: 5 },
        ],
      },
      {
        kind: "match",
        title: "C1 Advanced Reading Part 8: Multiple matching",
        instruction: "For questions 1–8, choose from the paragraphs (A–H). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        items: [
          {
            q: "In which paragraph does the writer describe patients travelling long distances to see a specialist?",
            answer: 0,
          },
          {
            q: "use a shape to describe how a health system should be organised?",
            answer: 1,
          },
          {
            q: "argue that patients have good reasons for avoiding local clinics?",
            answer: 2,
          },
          {
            q: "describe a system in which every resident is linked to one clinic or doctor?",
            answer: 3,
          },
          {
            q: "describe local clinics being connected to a hospital by video?",
            answer: 4,
          },
          {
            q: "report a fall in unnecessary hospital visits?",
            answer: 5,
          },
          {
            q: "question whether improvements will last when extra money stops?",
            answer: 6,
          },
          {
            q: "conclude that people's confidence matters more than technical changes?",
            answer: 7,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "In a well-balanced system, most everyday problems are dealt with by [[primary care]].",
          "Under the gatekeeper model, each resident registers with a named family doctor or [[community clinic]].",
          "In the pilot, nurses with extra training could manage long-term conditions such as diabetes and [[hypertension]].",
          "When the internet connection failed, staff at the health posts had to use the [[telephone]] instead.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["outpatient", "adj / noun", "(for) a patient who visits a hospital for treatment but does not stay the night", "The outpatient clinic opens at seven, but the queue starts much earlier."],
      ["specialist", "noun", "a doctor with expert knowledge of one area of medicine", "My aunt waited three weeks to see a heart specialist."],
      ["referral", "noun", "an official note that sends a patient from one doctor to another, usually a specialist", "You need a referral from your family doctor before the hospital will book you in."],
      ["bypass", "verb", "go around something instead of through it; avoid a usual step", "Many patients bypass their local clinic and go straight to the city."],
      ["overcrowded", "adj", "with too many people for the space", "The children's ward was so overcrowded that two patients shared each bed."],
      ["diagnostic", "adj", "used to find out what illness someone has", "The new health post has basic diagnostic equipment, including an ultrasound machine."],
      ["long-term condition", "noun phrase", "an illness that lasts for years and is controlled rather than cured", "Asthma is a long-term condition that many children learn to manage."],
      ["guidelines", "noun (plural)", "official advice on how something should be done", "Doctors follow national guidelines when they prescribe antibiotics."],
      ["pilot (scheme)", "noun", "a small trial of a new idea before it is used more widely", "The pilot ran in six districts before the whole city adopted it."],
      ["evaluation", "noun", "a careful study of how well something has worked", "An independent evaluation found that the programme saved money."],
      ["staff turnover", "noun", "the rate at which workers leave and have to be replaced", "High staff turnover makes it hard for a clinic to build relationships with patients."],
      ["overstate", "verb", "say that something is bigger or more important than it really is", "It would be easy to overstate the benefits of one small project."],
      ["competent", "adj", "having the skill and knowledge to do something well", "Patients want to feel that the person treating them is competent."],
      ["fraction (a fraction of)", "noun", "a very small part of something", "Generic medicines cost a fraction of the price of the original brands."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Before the scheme is introduced nationally, it will be tested in a small [[pilot]] in two provinces.",
          "The report was careful not to [[overstate]] the results, describing them as promising rather than proven.",
          "Without a [[referral]] from a family doctor, patients pay a higher fee at the hospital.",
          "High blood pressure is a [[long-term condition]] that can be controlled with daily medication.",
          "The clinic has struggled with high staff [[turnover]], losing almost half its nurses in two years.",
          "Ultrasound and blood tests are common [[diagnostic]] tools in a local health centre.",
        ],
      },
    ],
  },

  grammar: {
    title: "Participle clauses",
    notice: "Find these phrases in the text. Who or what does each one describe? Is the meaning active or passive? Does the action happen at the same time as the main verb, or before it? carrying plastic folders of test results (A) / Interviewed for a recent provincial survey (C) / Having been sent away once (C) / Faced with these pressures (D) / Patients arriving at the district hospital without a referral (E) / forcing staff to fall back on the telephone (G)",
    rules: [
      ["-ing clause (active, same time)", "Patients arriving at the district hospital without a referral were not turned away", "Replaces a relative clause (= patients who arrived) or adds an action happening at the same time. The meaning is active."],
      ["Past participle clause (passive)", "Faced with these pressures, several countries have tried to rebuild the base of the pyramid", "= Because they were faced with… The meaning is passive. Very common at the start of a formal sentence."],
      ["Having + past participle (earlier action)", "Having been sent away once, many simply decided not to return.", "Shows that one action finished before the main action. Having done = active; Having been done = passive."],
      ["-ing clause of result", "forcing staff to fall back on the telephone", "After a comma at the end of a sentence, it shows the result of the main clause (= and this forced staff to…)."],
      ["being + adjective / noun (reason)", "Hospitals, being highly visible, tend to attract both public attention and generous funding", "= because they are highly visible. Formal; often between commas."],
    ],
    trap: [
      { wrong: "Arriving at the hospital, the queue was already very long.", right: "Arriving at the hospital, we found that the queue was already very long.", why: "The understood subject of the participle must be the subject of the main clause. The queue did not arrive; we did." },
      { wrong: "Having finish the course, the nurses returned to their health posts.", right: "Having finished the course, the nurses returned to their health posts.", why: "A perfect participle clause needs having + past participle (finished), not the base form." },
      { wrong: "Patients who waiting for a referral must register first.", right: "Patients waiting for a referral must register first.", why: "Either keep the full relative clause (who are waiting) or reduce it to the participle (waiting). Do not mix the two." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct participle",
        instruction: "Choose the best answer.",
        items: [
          { q: "___ in 1998, the clinic now needs a new roof.", options: ["Building", "Built", "Having built"], answer: 1 },
          { q: "Doctors ___ in rural areas often receive an extra allowance.", options: ["working", "worked", "are working"], answer: 0 },
          { q: "___ the test results, the specialist decided that surgery was not necessary.", options: ["Reviewed", "Having reviewed", "Being reviewed"], answer: 1 },
          { q: "The heavy rain flooded the main road, ___ ambulances to take a longer route.", options: ["forced", "having forced", "forcing"], answer: 2 },
          { q: "___ a small health post, it cannot offer surgery.", options: ["Being", "Been", "Having being"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete with a participle",
        instruction: "Write the correct participle form of the verb in brackets: -ing, past participle, or having + past participle.",
        items: [
          "Nurses (train) [[trained]] in the new methods can adjust a patient's medication.",
          "(complete) [[Having completed]] the survey, the team began to analyse the data.",
          "The hospital received hundreds of calls, (cause) [[causing]] long delays on the hotline.",
          "(ask) [[Asked]] why they had travelled so far, most patients mentioned the lack of doctors at home.",
          "Anyone (wish) [[wishing]] to see a specialist must first visit their family doctor.",
        ],
      },
      {
        kind: "open",
        title: "C. Join the sentences",
        instruction: "Join the two sentences into one, using a participle clause. Begin with the word given.",
        items: [
          { q: "The health post was built in the 1990s. It badly needs repairs. (Built…)", answer: "Built in the 1990s, the health post badly needs repairs." },
          { q: "The doctor had examined the patient. She sent him home with new medicine. (Having…)", answer: "Having examined the patient, the doctor sent him home with new medicine." },
          { q: "The new rules reduced waiting times. This made patients much happier. (The new rules…)", answer: "The new rules reduced waiting times, making patients much happier." },
          { q: "People live in remote villages. They often travel for hours to see a doctor. (People living…)", answer: "People living in remote villages often travel for hours to see a doctor." },
        ],
      },
      {
        kind: "open",
        title: "D. Correct the dangling participle",
        instruction: "Each sentence has a participle clause with the wrong subject. Rewrite it so that it makes sense.",
        items: [
          { q: "Walking into the ward, the smell of disinfectant was very strong.", answer: "Walking into the ward, I noticed that the smell of disinfectant was very strong." },
          { q: "Having waited for four hours, the doctor finally called my name.", answer: "Having waited for four hours, I finally heard the doctor call my name. / After I had waited for four hours, the doctor finally called my name." },
          { q: "Published last month, many readers found the report surprising.", answer: "Published last month, the report surprised many readers." },
        ],
      },
    ],
  },

  listening: {
    title: "From symptom to specialist: a referral pathway",
    context: "You will hear part of a university seminar on health systems. A lecturer describes, stage by stage, a new referral pathway being tested in a district near Liverpool. A student asks some questions.",
    speakers: {
      "Dr Fisher": "male, university lecturer in public health, calm and clear",
      Sophie: "female, Australian, master's student, curious",
    },
    script: [
      ["Dr Fisher", "Good afternoon, everyone. Last week we looked at the idea of the inverted pyramid. Today I want to walk you through an actual referral pathway, the one that a district on the outskirts of Liverpool has been testing for the past three years. I'll describe it stage by stage, so you might want to sketch it as a flow chart while I talk."],
      ["Dr Fisher", "Right. Stage one happens before the patient even leaves home. Residents call a hotline, which is staffed around the clock by trained nurses. The nurse asks a set of standard questions, and on the basis of the answers, the patient is given one of three colour codes. Red means go straight to the emergency department. Yellow means see a doctor within twenty-four hours. And green means the problem can be managed at the local health centre."],
      ["Sophie", "Sorry, can I just check? Is the hotline free to use?"],
      ["Dr Fisher", "Yes, completely free. That was a deliberate decision. Charging for the call would've discouraged exactly the people who most need advice. OK, so stage two. A patient with a green or yellow code goes to the local health centre, where they're seen by a nurse practitioner or a general doctor. And actually, most cases end there. In the first year, it was about seventy per cent."],
      ["Dr Fisher", "If the case needs more, we move to stage three, which is the video consultation. The centre connects to a specialist at the district hospital, who looks at the patient on screen, reviews the test results and decides whether a face-to-face appointment is really necessary. Having seen the patient remotely, the specialist can often just adjust the treatment and send them home."],
      ["Sophie", "And if they do need to go to the hospital?"],
      ["Dr Fisher", "Then it's stage four. The centre issues an electronic referral, and the appointment is booked automatically. The patient gets a text message with the date and time, so they don't have to queue at dawn. That alone has made a huge difference to the atmosphere in the outpatient department."],
      ["Dr Fisher", "Stage five is the one people tend to forget: the return journey. After treatment, the hospital sends a discharge summary back to the local health centre, and the nurse there phones the patient within a week. Without this step, patients tend to lose contact with primary care and, well, they simply go back to the hospital next time."],
      ["Sophie", "Was there any resistance from the hospital doctors?"],
      ["Dr Fisher", "Some, at first. A few specialists felt the video consultations were taking up time they'd rather spend on surgery. But once the number of unnecessary outpatient visits started falling, most of them came round. The main complaint now is actually about paperwork, the discharge summaries in particular. Everyone agrees they're useful, but nobody wants to write them."],
      ["Sophie", "So is the technology the key part?"],
      ["Dr Fisher", "Interestingly, no. Notice that none of these stages is technically complicated. A phone line, a video call, a text message. What makes the pathway work is that each stage has a clear owner, and information follows the patient in both directions, up to the hospital and back down again. For next week, I'd like you to compare this pathway with the one in your own city and identify the weakest stage."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C1 Advanced Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "Why is the hotline free to use?", options: ["The local council pays for every call.", "It is cheaper than a visit to the clinic.", "A fee would put off the people who most need advice.", "Most callers only need simple information."], answer: 2 },
          { q: "Why did some specialists object to the pathway at first?", options: ["The video consultations took time they preferred to spend on surgery.", "Patients arrived at the hospital without their test results.", "They had to write too many discharge summaries.", "They did not trust the nurses' colour codes."], answer: 0 },
          { q: "According to the lecturer, what makes the pathway successful?", options: ["advanced technology at every stage", "clear responsibility at each stage and information moving both ways", "extra funding for the district hospital", "a reduction in the number of patients"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "C1 Advanced Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "First, the patient calls a [[hotline]] staffed by nurses and is given a colour code.",
          "A patient with a yellow code should see a doctor within [[24|twenty-four]] hours.",
          "Green and yellow cases go to the local health [[centre|center]].",
          "The next stage is a [[video]] consultation with a district specialist.",
          "After an electronic referral, the date and time are sent by [[text]] message.",
          "The hospital sends a discharge [[summary]] back to the local health centre.",
          "A nurse phones the patient within a [[week]] of treatment.",
        ],
      },
    ],
  },

  pron: {
    title: "Word stress in academic word families",
    explain: [
      "In a word family, the stress often moves. Learn the stress of each member, not only the first word: DIagnose, diagNOsis, diagNOStic.",
      "Many endings pull the stress to the syllable just before them: -tion / -sion (consulTAtion), -ic and -ical (ecoNOMic, anaLYtical), -ity (speciALity). Endings such as -ment, -ness and -er usually leave the stress where it was (imPROVE, imPROVEment; TREAT, TREATment).",
      "Getting the stress right matters more than a perfect vowel. A listener who hears diagNOSis with the wrong stress may not recognise the word at all.",
    ],
    drill: [
      "DIagnose, diagNOsis, diagNOStic",
      "ANalyse, aNAlysis, anaLYtical",
      "MEdicine, meDIcinal",
      "conSULT, consulTAtion",
      "REgister, regisTRAtion",
      "PHARmacy, pharmaCEUtical",
      "The diagNOsis was confirmed by a diagNOStic test.",
      "An eVALuation of the reGIStration system is under way.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the main stress?",
        instruction: "Say each word aloud. Choose the syllable with the main stress (in capitals).",
        items: [
          { q: "consultation", options: ["CONsultation", "conSULtation", "consulTAtion"], answer: 2 },
          { q: "analysis", options: ["ANalysis", "aNAlysis", "anaLYsis"], answer: 1 },
          { q: "medicinal", options: ["MEdicinal", "meDIcinal", "mediCInal"], answer: 1 },
          { q: "diagnose", options: ["DIagnose", "diAGnose", "diagNOSE"], answer: 0 },
          { q: "evaluation", options: ["eVALuation", "evaLUation", "evaluAtion"], answer: 2 },
          { q: "pharmacy", options: ["PHARmacy", "pharMAcy", "pharmaCY"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C1 Advanced",
    part1: [
      "What do you usually do when you catch a cold?",
      "Do you prefer to see the same doctor every time, or does it not matter to you?",
      "Have you ever used a health app or an online consultation?",
      "Do you think people in your country worry about their health more than they used to?",
    ],
    pictures: [
      "A crowded hospital waiting room with patients sitting on the floor because all the chairs are taken.",
      "An older man is talking to a doctor on a video call from his kitchen, holding up a box of tablets to the camera.",
      "A community nurse is visiting a family in a rural village, checking a baby's weight on portable scales.",
    ],
    longTurn: {
      task: "Your pictures show people receiving healthcare in different situations. Look at two of the pictures.",
      question: "What might be the advantages and disadvantages of receiving care in these ways? How might the patients be feeling?",
      partner: "Which of these ways of receiving care would you prefer? Why?",
    },
    collab: {
      task: "Here are some ways of reducing the pressure on large hospitals, and a question for you to discuss.",
      question: "How effective might these ideas be in reducing the pressure on large hospitals?",
      prompts: ["more local clinics", "online appointments", "higher fees for minor problems", "health education in schools", "more nurses in villages"],
      decide: "Which idea would be the best use of public money?",
    },
    model: {
      band: "C1 Advanced: a strong answer (Grade A)",
      text:
        "I'll compare the crowded waiting room and the video call. The obvious advantage of the hospital is that every kind of specialist is available in one place. Having travelled a long way, though, many of these patients will probably wait for hours, and they're likely to feel exhausted and anxious, especially those sitting on the floor.\n\nThe man on the video call is in a completely different position. Sitting in his own kitchen, he's saved himself the journey and the wait, and he looks fairly relaxed. The disadvantage is that the doctor can't examine him properly. Showing a box of tablets is fine for a prescription, but if something serious were wrong, it could easily be missed.\n\nSo I'd say the video call is ideal for routine problems, whereas the hospital, for all its overcrowding, is still where you need to be when it really matters.",
    },
    part4: [
      "Why do you think many people prefer to go to a big hospital, even for a minor illness?",
      "Should basic health care be completely free, or should patients pay something towards it?",
      "How might technology change the relationship between doctors and patients in the future?",
    ],
    phrases: [
      "Having travelled a long way, many of them …",
      "Sitting in his own kitchen, he's saved himself …",
      "it could easily be missed",
      "for all its overcrowding, …",
      "ideal for routine problems",
      "I'd put … at the top of the list.",
      "That might work in cities, but what about …?",
      "Let's weigh up the cost.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C1 Advanced Part 1 (essay)",
        task: 2,
        prompt:
          "Your class has attended a panel discussion on overcrowding in hospitals. You have made the notes below.\n\nWhich measures would most reduce overcrowding in large hospitals?",
        notes: ["requiring patients to visit a local clinic first", "online consultations", "charging higher fees for minor problems"],
        opinions: [
          "People go to big hospitals because they don't trust local clinics.",
          "A video call can deal with half of all appointments.",
          "Charging more would only hurt the poor.",
        ],
        instruction:
          "Write an essay discussing two of the measures in your notes. You should explain which measure you think would be more effective, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
        target: "Write your essay in 220–260 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Big hospitals overloaded; clinics first vs online", develop: [] },
          { role: "Measure 1", idea: "Clinics first (referral)", develop: ["works only if clinics are trusted and staffed"] },
          { role: "Measure 2", idea: "Online consultations", develop: ["saves travel; fails for examinations and older patients"] },
          { role: "Which more effective", idea: "Clinic referral, with investment", develop: ["participle clause: Having seen a GP first, patients…"] },
          { role: "Conclusion", idea: "Strengthen clinics, online as support", develop: [] },
        ],
        model:
          "In many countries, patients bypass local health centres altogether and go straight to large hospitals, even for minor illnesses. Two measures often proposed to reduce the resulting overcrowding are requiring patients to visit a local clinic first and expanding online consultations.\n\nA referral system, in which patients must see a local doctor before a hospital specialist, has worked well in several countries. Having been assessed locally, patients who genuinely need specialist care arrive at hospital with the right tests already done, while minor cases are treated close to home. However, such a system only succeeds if people trust their local clinics. Where clinics are poorly equipped or suffer from high staff turnover, patients will understandably try to avoid them.\n\nOnline consultations offer a quicker solution. A video call can deal with follow-up appointments and repeat prescriptions without any travel, saving patients a great deal of time. Nevertheless, their potential is easy to overstate. A doctor cannot listen to a patient's chest over a screen, and many older patients, who use hospitals most, are not comfortable with the technology.\n\nIn my view, the referral system would be more effective in the long term, since it addresses the underlying reason for overcrowding rather than simply moving some appointments online. It must, however, be accompanied by serious investment in local clinics, so that they become places patients choose rather than places they are sent. Online consultations can then play a useful supporting role.",
        trap: "A participle clause must have the same subject as the main clause. \"Having been assessed locally, patients arrive…\" is correct; \"Having been assessed locally, the hospital receives…\" is not.",
      },
      {
        label: "Writing 2 · C1 Advanced Part 2 (proposal)",
        task: 2,
        prompt:
          "Your college is planning a health awareness week for students. The principal has asked students to send in proposals. In your proposal, you should identify the main health problems among students, suggest activities for the week, and explain how the college could measure whether it has been successful.\n\nWrite your proposal.",
        target: "Write your answer in 220–260 words in an appropriate style.",
        plan: [
          { role: "Introduction", idea: "Purpose", develop: [] },
          { role: "Problems", idea: "Based on a survey", develop: ["sleep, stress before exams, skipping breakfast"] },
          { role: "Activities", idea: "Three ideas", develop: ["free breakfast; talks by a sleep specialist; mindfulness sessions"] },
          { role: "Measuring success", idea: "Before and after survey", develop: [] },
          { role: "Conclusion", idea: "Recommend", develop: [] },
        ],
        model:
          "Proposal for a student health awareness week\n\nIntroduction\nThis proposal outlines the main health issues facing students at our college and suggests a programme of activities for the planned health awareness week.\n\nThe main health problems\nA short online survey, completed by 85 students, highlighted three concerns. Over half reported sleeping fewer than six hours a night during exam periods, and a similar proportion described their stress levels as high or very high. Perhaps more surprisingly, almost a third said they regularly skipped breakfast, citing lack of time.\n\nSuggested activities\nGiven these findings, I would propose the following. Firstly, the canteen could offer a free healthy breakfast every morning of the week, encouraging students to try the habit. Secondly, a specialist could give a short, practical talk on sleep, followed by questions. Finally, daily fifteen-minute relaxation sessions could be held at lunchtime, giving students simple techniques for managing stress that they could continue using afterwards.\n\nMeasuring success\nTo find out whether the week has made a lasting difference, the same survey could be repeated a month after the event. A rise in the number of students eating breakfast or sleeping longer would provide clear evidence of success. Attendance figures for each activity would also show which ones should be repeated.\n\nConclusion\nThe activities proposed are inexpensive and easy to organise, yet they address problems that clearly affect students' health and results. I hope they will be considered for this year's programme.",
      },
    ],
  },

  study: {
    grammar: [
      ["-ing clause replacing a relative clause", "Patients arriving at the district hospital without a referral were not turned away", "= patients who arrived; keeps a formal sentence short"],
      ["past participle clause (passive, reason)", "Faced with these pressures, several countries have tried to rebuild the base of the pyramid", "= because they were faced with; the subject of both parts is the same"],
      ["perfect participle (earlier action)", "Having been sent away once, many simply decided not to return", "the first action finished before the second"],
      ["-ing clause of result", "forcing staff to fall back on the telephone", "shows what happened as a result of the main clause"],
    ],
    vocab: [
      ["referral", "a note that sends a patient to a specialist"],
      ["bypass", "go around something instead of through it"],
      ["overcrowded", "with too many people for the space"],
      ["staff turnover", "the rate at which workers leave"],
      ["overstate", "make something seem bigger than it is"],
      ["competent", "having the skill to do something well"],
    ],
    phrases: [
      "a fraction of the cost",
      "the first point of contact",
      "obtain a referral",
      "long-term conditions",
      "according to agreed guidelines",
      "encouraging if not spectacular",
      "careful not to overstate their findings",
      "continuity of care",
    ],
    sentences: [
      "Seen in this light, the overcrowding of central hospitals is less a failure of individual judgement than a sensible response to a weak first point of contact.",
      "Building that belief takes years of consistent investment in people rather than buildings.",
      "Having been assessed locally, patients who genuinely need specialist care arrive at hospital with the right tests already done, while minor cases are treated close to home.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "[[Having]] waited for three hours, the patients were relieved to see a doctor.",
        "You cannot see a specialist without a [[referral]] from your family doctor.",
        "[[Built|Opened]] in 2010, the clinic now serves over twenty thousand residents.",
        "Many people [[bypass]] their local clinic and go straight to a central hospital.",
        "The storm cut off the electricity, [[forcing|leaving]] the health post to rely on a generator.",
        "The new health post treats minor illnesses at a [[fraction]] of the cost of a hospital.",
      ],
    },
  ],

  vnTip:
    "Khi dùng mệnh đề phân từ (Having finished…, Faced with…), hãy tự hỏi: ai là người làm việc này? Chủ ngữ ở mệnh đề chính phải chính là người đó. Câu \"Arriving at the hospital, the queue was long\" sai vì hàng người không \"đến\" bệnh viện. Mỗi ngày viết lại 3 câu dài trong bài đọc bằng mệnh đề phân từ, rồi đọc to, chú ý trọng âm của các từ như diagNOsis, consulTAtion.",
};
