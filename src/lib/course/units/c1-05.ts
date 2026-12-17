/** C1 Unit 5, "Health systems". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C1_05: CourseUnit = {
  level: "C1",
  no: 5,
  code: "C1-05",
  title: "Health systems",
  theme: "Health",
  topic: "health",
  ielts: "Writing Task 1: process and map (Band 7+)",
  goals: [
    "follow a long academic article about how health systems are organised, and match headings to paragraphs",
    "use present, past and perfect participle clauses to write concisely and link ideas",
    "follow an academic talk that describes a process stage by stage and complete a flow chart",
    "stress words in academic word families correctly (diagnose, diagnosis, diagnostic)",
    "speak at length about a health worker who gave good care, with a range of precise language",
    "describe changes on a map with precision, and write a qualified opinion essay on health policy",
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
      "At six o'clock on a weekday morning, the queue outside the outpatient department of a large central hospital in Hà Nội already stretches into the car park. Many of the people waiting have travelled overnight from distant provinces, carrying plastic folders of test results and hoping to see a specialist before noon. Some have serious conditions that genuinely require advanced care. A considerable number, however, have complaints such as high blood pressure, a persistent cough or a minor skin infection, which a well-equipped local clinic could treat in a fraction of the time and at a fraction of the cost.",
      "Health economists describe this pattern as an \"inverted pyramid\". In a well-balanced system, the base of the pyramid is made up of primary care: community clinics, family doctors and nurses who deal with the majority of everyday problems. Only a small proportion of patients move up to district hospitals, and fewer still reach the specialist centres at the top. When trust in local services is low, however, the shape turns upside down. Patients bypass the base altogether, central hospitals become overcrowded, and highly trained specialists spend their days on cases that do not need them.",
      "The reasons for this behaviour are rarely irrational. Interviewed for a recent provincial survey, patients repeatedly gave the same explanations: the local station had no doctor on duty at weekends, it lacked basic diagnostic equipment, or it had run out of the medicines they needed. Having been sent away once, many simply decided not to return. Others admitted that they went straight to the city because a relative had done so years earlier. Seen in this light, the overcrowding of central hospitals is less a failure of individual judgement than a sensible response to a weak first point of contact.",
      "Faced with these pressures, several countries have tried to rebuild the base of the pyramid through what is known as a \"gatekeeper\" model. Under this arrangement, every resident registers with a named family doctor or community clinic, which acts as the front door to the health system. Patients wishing to see a specialist must first obtain a referral, except in emergencies. Supporters argue that the model reduces unnecessary hospital visits and allows a single professional to follow a patient's history over many years. Critics reply that a gate is only as good as the person guarding it: if family doctors are poorly trained or overloaded, a referral requirement merely adds another queue.",
      "A five-year pilot in a mountainous northern province offers a useful illustration. Rather than building new hospitals, the provincial health department invested in thirty-two commune health stations, upgrading their equipment and linking each one by video to the district hospital. Nurses who had completed an additional year of training were given the authority to manage common long-term conditions such as diabetes and hypertension, adjusting medication according to agreed guidelines. Patients arriving at the district hospital without a referral were not turned away, but they were asked to pay a higher fee than those who had been referred.",
      "The results, published in an evaluation by the department's own analysts, were encouraging if not spectacular. Visits to the district hospital for conditions classed as \"manageable in primary care\" fell by around a third. Waiting times for specialist appointments shortened noticeably, and the proportion of diabetic patients whose blood sugar was under control rose steadily over the five years. Perhaps most significantly, a survey of residents found that the share who named their commune station as their first choice for a minor illness had more than doubled. Residents also reported spending less on travel, since fewer of them had to make the long journey to the provincial capital.",
      "Nevertheless, the evaluators were careful not to overstate their findings. The province had received additional funding during the pilot, and it is not clear whether the improvements would survive once that money ran out. Staff turnover remained a stubborn problem: trained nurses, offered better salaries elsewhere, left the stations at a worrying rate, taking their skills with them. The video links, moreover, depended on internet connections that failed regularly during the rainy season, forcing staff to fall back on the telephone. Some residents also complained that the higher fee for unreferred visits fell hardest on the families least able to pay it.",
      "What the experience suggests is that the gatekeeper model is not a technical fix but a question of trust. Patients will use the front door only if they believe that what lies behind it is competent, available and fair. Building that belief takes years of consistent investment in people rather than buildings. Hospitals, being highly visible, tend to attract both public attention and generous funding; a well-run commune station, by contrast, is noticed mainly when it is absent. For health planners, the challenge is to make the base of the pyramid as valued as its peak.",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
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
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Some of the patients queuing at the central hospital have conditions that need advanced treatment.", answer: "TRUE" },
          { q: "In the pilot province, patients who arrived at the district hospital without a referral were refused treatment.", answer: "FALSE" },
          { q: "Most of the nurses who left the commune stations went to work in private hospitals.", answer: "NOT GIVEN" },
          { q: "The video links between the stations and the district hospital were less reliable in the rainy season.", answer: "TRUE" },
          { q: "The evaluators were confident that the improvements would continue after the extra funding ended.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "In a well-balanced system, most everyday problems are dealt with by [[primary care]].",
          "Under the gatekeeper model, each resident registers with a named family doctor or [[community clinic]].",
          "In the pilot, nurses with extra training could manage long-term conditions such as diabetes and [[hypertension]].",
          "When the internet connection failed, staff at the stations had to use the [[telephone]] instead.",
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
      ["diagnostic", "adj", "used to find out what illness someone has", "The new station has basic diagnostic equipment, including an ultrasound machine."],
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
          "Ultrasound and blood tests are common [[diagnostic]] tools in a commune health station.",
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
      { wrong: "Having finish the course, the nurses returned to their stations.", right: "Having finished the course, the nurses returned to their stations.", why: "A perfect participle clause needs having + past participle (finished), not the base form." },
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
          { q: "___ a small station, it cannot offer surgery.", options: ["Being", "Been", "Having being"], answer: 0 },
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
          { q: "The station was built in the 1990s. It badly needs repairs. (Built…)", answer: "Built in the 1990s, the station badly needs repairs." },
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
    context: "You will hear part of a university seminar on health systems. A lecturer describes, stage by stage, a new referral pathway being tested in a district near Hải Phòng. A student asks some questions.",
    speakers: {
      "Dr Minh": "male, Vietnamese accent, university lecturer in public health, calm and clear",
      Sophie: "female, Australian, master's student, curious",
    },
    script: [
      ["Dr Minh", "Good afternoon, everyone. Last week we looked at the idea of the inverted pyramid. Today I want to walk you through an actual referral pathway, the one that a district on the outskirts of Hải Phòng has been testing for the past three years. I'll describe it stage by stage, so you might want to sketch it as a flow chart while I talk."],
      ["Dr Minh", "Right. Stage one happens before the patient even leaves home. Residents call a hotline, which is staffed around the clock by trained nurses. The nurse asks a set of standard questions, and on the basis of the answers, the patient is given one of three colour codes. Red means go straight to the emergency department. Yellow means see a doctor within twenty-four hours. And green means the problem can be managed at the commune station."],
      ["Sophie", "Sorry, can I just check? Is the hotline free to use?"],
      ["Dr Minh", "Yes, completely free. That was a deliberate decision. Charging for the call would've discouraged exactly the people who most need advice. OK, so stage two. A patient with a green or yellow code goes to the commune station, where they're seen by a nurse practitioner or a general doctor. And actually, most cases end there. In the first year, it was about seventy per cent."],
      ["Dr Minh", "If the case needs more, we move to stage three, which is the video consultation. The station connects to a specialist at the district hospital, who looks at the patient on screen, reviews the test results and decides whether a face-to-face appointment is really necessary. Having seen the patient remotely, the specialist can often just adjust the treatment and send them home."],
      ["Sophie", "And if they do need to go to the hospital?"],
      ["Dr Minh", "Then it's stage four. The station issues an electronic referral, and the appointment is booked automatically. The patient gets a text message with the date and time, so they don't have to queue at dawn. That alone has made a huge difference to the atmosphere in the outpatient department."],
      ["Dr Minh", "Stage five is the one people tend to forget: the return journey. After treatment, the hospital sends a discharge summary back to the commune station, and the nurse there phones the patient within a week. Without this step, patients tend to lose contact with primary care and, well, they simply go back to the hospital next time."],
      ["Sophie", "Was there any resistance from the hospital doctors?"],
      ["Dr Minh", "Some, at first. A few specialists felt the video consultations were taking up time they'd rather spend on surgery. But once the number of unnecessary outpatient visits started falling, most of them came round. The main complaint now is actually about paperwork, the discharge summaries in particular. Everyone agrees they're useful, but nobody wants to write them."],
      ["Sophie", "So is the technology the key part?"],
      ["Dr Minh", "Interestingly, no. Notice that none of these stages is technically complicated. A phone line, a video call, a text message. What makes the pathway work is that each stage has a clear owner, and information follows the patient in both directions, up to the hospital and back down again. For next week, I'd like you to compare this pathway with the one in your own city and identify the weakest stage."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "Why is the hotline free to use?", options: ["The provincial government pays for every call.", "It is cheaper than a visit to the clinic.", "A fee would put off the people who most need advice."], answer: 2 },
          { q: "Why did some specialists object to the pathway at first?", options: ["The video consultations took time they preferred to spend on surgery.", "Patients arrived at the hospital without their test results.", "They had to write too many discharge summaries."], answer: 0 },
          { q: "According to the lecturer, what makes the pathway successful?", options: ["advanced technology at every stage", "clear responsibility at each stage and information moving both ways", "extra funding for the district hospital"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Flow-chart completion",
        instruction: "Complete the flow chart. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Stage 1: The patient calls a [[hotline]] staffed by nurses and is given a colour code.",
          "Yellow code: see a doctor within [[24|twenty-four]] hours.",
          "Stage 2: Green and yellow cases go to the commune [[station]].",
          "Stage 3: A [[video]] consultation with a district specialist.",
          "Stage 4: Electronic referral; the date and time are sent by [[text]] message.",
          "Stage 5: The hospital sends a discharge [[summary]] back to the commune.",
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
    part1: [
      "What do you usually do when you catch a cold?",
      "Do you prefer to see the same doctor every time, or does it not matter to you?",
      "Have you ever used a health app or an online consultation?",
      "Do you think people in your country worry about their health more than they used to?",
    ],
    card: {
      cue: "Describe a health worker who looked after you or someone you know.",
      points: ["who the person was", "when and where it happened", "what they did"],
      explain: "and explain why you think they gave good care.",
    },
    notes: [
      "nurse, Ms Hương, provincial hospital, Thái Bình",
      "grandma: heart problem, nearly 10 days",
      "packed ward, but time to explain medicine",
      "showed aunt how to check blood pressure",
      "why good: a person, not a case number",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'm going to talk about a nurse who looked after my grandmother about two years ago, when she was admitted to the provincial hospital in Thái Bình with a heart problem.\n\nThe problem itself came on quite suddenly. My grandmother had been feeling tired for weeks, but being rather stubborn, she kept insisting it was nothing. Then one evening she had trouble breathing, so my uncle rushed her to hospital, and she ended up staying there for nearly ten days.\n\nWhat really stood out for me was the way one particular nurse, Ms Hương, dealt with her. The ward was absolutely packed, and the staff were clearly run off their feet, yet she always found a few minutes to sit by the bed and explain what each medicine was for and why the doctors needed more tests. Having worked on that ward for about twenty years, she seemed to know exactly when a patient was frightened, even if they didn't say so. She also took the time to show my aunt how to check my grandmother's blood pressure at home, which turned out to be incredibly useful after she was discharged.\n\nLooking back, I'd say it was good care not because of any advanced equipment, but because she treated my grandmother as a person rather than just a case number. In a system where doctors often have only a few minutes per patient, that kind of patience is quite rare, and to be honest, I think it did as much for her recovery as the medication did. Since then, I've had enormous respect for nurses, and I'd argue they're probably the most undervalued people in the whole health system.",
    },
    part3: [
      "Why do you think many people prefer to go to a big hospital, even for a minor illness?",
      "Should basic health care be completely free, or should patients pay something towards it?",
      "How might technology change the relationship between doctors and patients in the future?",
    ],
    phrases: [
      "What really stood out for me was …",
      "Having worked … for …, she seemed to …",
      "Looking back, I'd say …",
      "… not because of …, but because …",
      "… turned out to be incredibly useful",
      "I'd argue that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (map)",
        task: 1,
        prompt:
          "The maps show the site of Đông Hòa District Hospital in 2006 and today (practice data). The main road runs along the south side of the site. In 2006 there was a two-storey main building in the centre, an open field with trees to the west, a car park to the north, staff housing to the east and a single entrance from the main road. Today the main building has a third floor, the field has become an emergency department, the car park has been replaced by an outpatient building with parking underneath, the staff housing has been replaced by a pharmacy and a patients' garden, there are two entrances, and a covered walkway links the buildings. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Đông Hòa District Hospital site, 2006 and today (practice data)",
          head: ["Part of the site", "2006", "Today"],
          rows: [
            ["Centre", "Two-storey main building", "Same building, with a third floor added"],
            ["West", "Open field with trees", "Emergency department with an ambulance bay"],
            ["North", "Car park (about 80 spaces)", "Five-storey outpatient building, underground car park beneath it"],
            ["East", "Staff housing", "Pharmacy and a small garden for patients"],
            ["South (main road)", "One entrance for all vehicles", "Two entrances: ambulances (south-west), other traffic (south-east)"],
            ["Across the site", "No covered paths between buildings", "Covered walkway linking all the buildings"],
          ],
        },
        target: "170–200 words (the test asks for at least 150)",
        plan: [
          { role: "Intro", idea: "Paraphrase what the maps show", develop: ["the maps show → the maps compare the layout of … in 2006 with its present form"] },
          { role: "Overview", idea: "The two biggest changes", develop: ["small hospital with open space → dense medical complex", "emergency and outpatient care now in separate purpose-built blocks"] },
          { role: "Body 1", idea: "West and north: the new buildings", develop: ["field → emergency department + ambulance bay", "car park → five-storey outpatient block, parking moved underground"] },
          { role: "Body 2", idea: "Centre, east, entrances, walkway", develop: ["main building kept, extra floor", "staff housing → pharmacy + garden", "one entrance → two; covered walkway"] },
        ],
        model:
          "The maps compare the layout of Đông Hòa District Hospital in 2006 with its present form.\n\nOverall, the site has been transformed from a small hospital surrounded by open space into a much denser medical complex, with emergency and outpatient services now housed in separate, purpose-built blocks.\n\nThe most striking changes are to the west and north of the site. The open field with trees that once occupied the western side has given way to an emergency department, complete with its own ambulance bay. Meanwhile, the car park to the north, which held about 80 vehicles, has been replaced by a five-storey outpatient building, with parking relocated to an underground car park beneath it.\n\nElsewhere, the original two-storey main building in the centre has been retained but extended upwards by one floor. The staff housing to the east has been demolished to make way for a pharmacy and a small garden for patients. Access has also been improved: the single entrance from the main road has been replaced by two, one for ambulances in the south-west and one for other traffic in the south-east, and all the buildings are now linked by a covered walkway.",
        trap: "A map task describes changes that have happened, so use the present perfect passive (has been replaced, has been demolished) and precise location language (to the north of, on the western side). Do not invent reasons for the changes: the maps do not tell you why they happened.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion)",
        task: 2,
        prompt:
          "In many countries, people go straight to large hospitals even for minor illnesses, and these hospitals are becoming overcrowded. Some people believe that patients should be required to visit a local clinic before they can see a hospital specialist. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "270–320 words (the test asks for at least 250)",
        plan: [
          { role: "Introduction", idea: "Paraphrase; give a qualified position", develop: ["agree in principle, but only with investment and exceptions"] },
          { role: "Body 1", idea: "Why a clinic-first rule makes sense", develop: ["specialists' time used well", "lower cost; one professional follows the patient's history"] },
          { role: "Body 2", idea: "Why a rule alone could fail", develop: ["weak clinics: the rule only adds a queue", "risk of delay for serious cases; emergencies must be excluded"] },
          { role: "Conclusion", idea: "Restate the qualified view", develop: ["rule as the last step, after clinics earn trust"] },
        ],
        model:
          "In many countries, central hospitals are overwhelmed by patients whose conditions could easily be treated closer to home. It has been suggested that people should be obliged to visit a local clinic before they can be referred to a hospital specialist. While I agree with this principle, I believe such a rule would only succeed if it were introduced gradually and backed by serious investment in local care.\n\nThe case for a clinic-first rule is strong. Specialists are among the most expensive and scarce resources in any health system, and every hour they spend treating a common cold is an hour taken from a patient who genuinely needs their expertise. A visit to a community clinic also costs a fraction of a hospital appointment, both for the state and for the patient, who may otherwise travel for hours. Furthermore, patients registered with a single clinic benefit from continuity of care, since one professional can follow their medical history over many years and notice problems early.\n\nNevertheless, a referral requirement on its own could easily make matters worse. People bypass local clinics not out of ignorance but because many clinics are understaffed, poorly equipped or closed at weekends. Forcing patients into such clinics would simply add another queue, delaying treatment for those with serious illnesses. Any rule would therefore need clear exceptions for emergencies, as well as a guarantee that a referral will be issued quickly when it is needed.\n\nIn conclusion, I agree that patients should normally begin their treatment at a local clinic, as this uses scarce medical skills more sensibly and costs everyone less. However, making it compulsory should be the final step rather than the first. Only when local clinics have earned the public's trust will a referral system protect hospitals without putting patients at risk.",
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
      "Overall, the site has been transformed from a small hospital surrounded by open space into a much denser medical complex",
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
        "The storm cut off the electricity, [[forcing|leaving]] the station to rely on a generator.",
        "The new station treats minor illnesses at a [[fraction]] of the cost of a hospital.",
      ],
    },
  ],

  vnTip:
    "Khi dùng mệnh đề phân từ (Having finished…, Faced with…), hãy tự hỏi: ai là người làm việc này? Chủ ngữ ở mệnh đề chính phải chính là người đó. Câu \"Arriving at the hospital, the queue was long\" sai vì hàng người không \"đến\" bệnh viện. Mỗi ngày viết lại 3 câu dài trong bài đọc bằng mệnh đề phân từ, rồi đọc to, chú ý trọng âm của các từ như diagNOsis, consulTAtion.",
};
