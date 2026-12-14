/** C2 Unit 4, "Bioethics". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C2_04: CourseUnit = {
  level: "C2",
  no: 4,
  code: "C2-04",
  title: "Bioethics",
  theme: "Science and ethics",
  topic: "science",
  ielts: "Writing Task 2: complex opinion questions with a qualified position",
  goals: [
    "follow a long argumentative text about medical ethics and identify the writer's views",
    "use the subjunctive and complex, mixed and inverted conditionals precisely",
    "follow a formal debate and note the main arguments on each side",
    "deliver an argument in a measured, persuasive way, using pausing and stress",
    "discuss ethical questions in science at length and with balance",
    "write a precise Task 1 report and a Band 9 answer to a complex opinion question",
  ],

  warmup: {
    intro: "Discuss these questions with a partner. Give reasons, and listen for points you disagree with.",
    questions: [
      "Should a doctor ever make a decision for a patient without asking them?",
      "If you could know today which illnesses you were likely to develop later in life, would you want to know?",
      "Who should decide what medical research is allowed: scientists, governments or the public?",
    ],
  },

  reading: {
    title: "The limits of the possible",
    lead: "Medicine can now do more than ever before. The harder question is what it ought to do, and who should decide.",
    paras: [
      "For most of history, the central question of medicine was simply what could be done. A doctor faced with a serious illness had few tools, and the ethical choices, though painful, were limited by that scarcity. Today the position has been reversed. Advances in genetics, transplant surgery and intensive care mean that, for a growing number of conditions, the question is no longer whether something can be done but whether it should be. Bioethics, the field that studies such questions, was once a narrow specialism discussed mainly by philosophers. It now shapes hospital policy and national law and, increasingly, the private decisions that families make at the bedside.",
      "The principle on which almost all modern medical ethics rests is informed consent. It requires that a patient be told, in language they can understand, what a treatment involves, what its risks are and what alternatives exist, and that they be free to refuse it. The principle sounds uncontroversial, yet it was not always observed. Well into the twentieth century, it was common for doctors to decide on a patient's behalf, sometimes without telling them their diagnosis at all. Had patients been given a voice earlier, a number of notorious research scandals would almost certainly never have occurred, and public trust in medicine might be considerably higher than it is today.",
      "Consent is easier to demand than to achieve, however. A frightened patient handed a twelve-page form the night before surgery is hardly in a position to weigh probabilities calmly. Studies suggest that many people sign such documents without reading them, and that a substantial minority cannot afterwards recall the main risks they were warned about. Some hospitals have responded by replacing written forms with conversations supported by simple diagrams, and by insisting that a second appointment be offered to anyone facing a major decision. Such measures take time, which is precisely what overstretched health services lack, but they suggest that consent is better understood as a process than as a signature.",
      "Nowhere are the stakes higher than in genetics. Techniques now exist that allow scientists to alter specific sections of DNA with remarkable precision. Used to treat an adult's blood disorder, such editing raises few objections that do not apply to any other experimental therapy. Applied to embryos, however, it produces changes that would be inherited by future generations, who obviously cannot consent to them. When a researcher claimed some years ago to have edited the genes of embryos that were later born, the reaction from other scientists was almost uniformly hostile. The objection was not only that the procedure was risky, but that it had been carried out in secret, before any society had decided whether such work should be permitted at all.",
      "Many ethicists distinguish between using genetic technology to prevent serious disease and using it to enhance ordinary human traits such as height, memory or athletic ability. The first is widely regarded as a legitimate, if cautious, goal; the second alarms even many enthusiasts for the technology. Critics fear that, were enhancement to become available, it would be bought first by the wealthy, turning existing social advantages into biological ones. Defenders reply that the line between treatment and enhancement is far less clear than it appears: if a child's poor eyesight can be corrected with glasses, they ask, why should it not be corrected before birth? It is a fair question, and one to which no one has yet offered an entirely satisfying answer.",
      "Less dramatic, but affecting far more people, are decisions about organ donation. In most countries the demand for kidneys and livers greatly exceeds the supply, and patients die every day while waiting. One proposed solution is an opt-out system, under which every adult is presumed to be a donor unless they have registered an objection. Supporters point to countries where donation rates rose after such a change. Opponents argue that silence is not the same as agreement, and that a system built on presumed consent risks undermining the very trust on which donation depends. The evidence is mixed: where rates have risen, the change in the law has usually been accompanied by better organisation in hospitals, and it is difficult to know which of the two made the greater difference.",
      "Scarcity raises a still harder question: who should receive a treatment when there is not enough for everyone? During periods of extreme pressure on intensive care, some hospitals have had to draw up rules for allocating beds and equipment. Should priority go to those with the best chance of survival, to the youngest, or simply to whoever arrives first? Each answer can be defended, and each produces outcomes that seem unjust in particular cases. What ethicists broadly agree on is that such rules ought to be decided openly and in advance, rather than improvised by exhausted staff in the middle of a crisis.",
      "It would be comforting to think that bioethics could supply a set of rules that settle these dilemmas once and for all. It cannot. What it can offer is a disciplined way of reasoning: making the competing values explicit, testing arguments against difficult cases, and insisting that decisions affecting everyone be made in public rather than behind closed doors. If medicine had developed more slowly, society might have had time to reach agreement before each new technique arrived. As it is, the debate must run alongside the science, and the quality of that debate is now as important to our health as any discovery made in the laboratory.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "Bioethics has become important far beyond the world of academic philosophy.", answer: "YES" },
          { q: "A signed consent form shows that a patient has understood the risks of a treatment.", answer: "NO" },
          { q: "Editing an adult's genes to treat a blood disorder raises more serious ethical problems than other new treatments.", answer: "NO" },
          { q: "Most doctors would prefer an opt-out system of organ donation.", answer: "NOT GIVEN" },
          { q: "Rules for sharing out scarce treatment should be agreed before a crisis happens.", answer: "YES" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          {
            q: "What is the writer's main point in paragraph C?",
            options: ["Hospitals should stop asking patients to sign forms.", "Consent should be seen as an ongoing process rather than a single act.", "Patients are generally unwilling to read about risks."],
            answer: 1,
          },
          {
            q: "According to paragraph D, why did other scientists react so strongly to the researcher's claim?",
            options: ["The children who were born became seriously ill.", "The technique used was not precise enough.", "The work had been done secretly, before society had agreed to it."],
            answer: 2,
          },
          {
            q: "What does the writer say is uncertain about opt-out systems?",
            options: ["whether the change in the law or better hospital organisation raised donation rates", "whether opt-out systems are legal in most countries", "whether people are aware that they can register an objection"],
            answer: 0,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Almost all modern medical ethics is based on the principle of [[informed consent]].",
          "Some hospitals now replace written forms with conversations supported by simple [[diagrams]].",
          "Changes made to embryos would be [[inherited]] by future generations.",
          "Critics fear that enhancement would first be bought by the [[wealthy]].",
          "Under an opt-out system, every adult is [[presumed]] to be a donor unless they register an objection.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["informed consent", "noun", "a patient's agreement to treatment after being told clearly what it involves", "No research on people can begin without their informed consent."],
      ["dilemma", "noun", "a situation in which you must choose between two difficult options", "The doctors faced a dilemma: operate now, or wait and risk infection."],
      ["scarcity", "noun", "a situation in which there is not enough of something", "The scarcity of nurses in rural areas is a serious concern."],
      ["allocate", "verb", "officially give a share of something to someone for a purpose", "The ministry allocated extra funding to children's hospitals."],
      ["presume", "verb", "accept something as true unless it is shown to be false", "In law, a person is presumed innocent until proven guilty."],
      ["enhancement", "noun", "making something better, stronger or more effective than normal", "The study looked at drugs used for memory enhancement."],
      ["inherit", "verb", "receive a quality or condition from your parents through your genes", "She inherited her father's poor eyesight."],
      ["embryo", "noun", "a human or animal in the very first stage of development", "The embryo is checked for problems before it is placed in the womb."],
      ["notorious", "adj", "famous for something bad", "The bridge is notorious for traffic jams at rush hour."],
      ["legitimate", "adj", "reasonable and acceptable; allowed by law or by accepted standards", "Patients have a legitimate right to see their own medical records."],
      ["undermine", "verb", "gradually make something weaker or less effective", "Rumours online can undermine trust in vaccines."],
      ["overstretched", "adj", "having too much work and not enough resources", "The overstretched clinic closed its waiting list for new patients."],
      ["autonomy", "noun", "the right and ability to make your own decisions", "Respect for patient autonomy is central to modern medicine."],
      ["safeguard", "noun", "a rule or measure that protects people from harm", "The law includes safeguards for patients who cannot speak for themselves."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "The hospital board has to decide how to [[allocate]] its limited budget between departments.",
          "Without proper [[safeguards]], new genetic tests could be misused by employers.",
          "Many staff feel [[overstretched]] after months of working double shifts.",
          "Patients who cannot speak may lose their [[autonomy]] unless a family member is consulted.",
          "The company became [[notorious]] for selling medicines that did not work.",
          "Doctors often face a [[dilemma]] when a patient refuses treatment that could save their life.",
        ],
      },
    ],
  },

  grammar: {
    title: "The subjunctive; complex conditionals",
    notice:
      "Find these in the text: It requires that a patient be told / insisting that a second appointment be offered / Had patients been given a voice earlier, … would almost certainly never have occurred, and public trust … might be considerably higher than it is today / were enhancement to become available, it would be bought / If medicine had developed more slowly, society might have had time. Which verbs have no -s and no tense? Which sentence links a past cause to a present result?",
    rules: [
      ["Mandative subjunctive: require / insist / recommend / essential that + subject + base form", "It requires that a patient be told, in language they can understand, what a treatment involves", "formal; the base form is the same for every person and every tense (be, not is or was; take, not takes)"],
      ["Negative subjunctive: that + subject + not + base form", "They recommended that the trial not continue.", "not goes before the base form, with no do or does"],
      ["Inverted third conditional: Had + subject + past participle", "Had patients been given a voice earlier, a number of notorious research scandals would almost certainly never have occurred", "a formal way to say If patients had been given …"],
      ["Mixed conditional: past condition, present result", "and public trust in medicine might be considerably higher than it is today", "if + past perfect … would / might + base form for a present result"],
      ["were to / should for unlikely future conditions", "were enhancement to become available, it would be bought first by the wealthy", "Were … to and Should … (with inversion) sound formal and tentative"],
    ],
    signals: {
      head: ["Neutral", "Formal (inverted)"],
      rows: [
        ["If the law had changed earlier, …", "Had the law changed earlier, …"],
        ["If a cure were found, …", "Were a cure to be found, …"],
        ["If a patient refuses, …", "Should a patient refuse, …"],
      ],
    },
    trap: [
      { wrong: "The committee insisted that the patient is informed.", right: "The committee insisted that the patient be informed.", why: "After insist, require, recommend or essential that, formal English uses the base form be, not is." },
      { wrong: "If the drug had been tested properly, it would not cause problems now.", right: "If the drug had been tested properly, it would not be causing problems now.", why: "A mixed conditional needs a present result form after would: be, have, or be + -ing for an ongoing situation." },
      { wrong: "Had the doctors would listened, the patient would have recovered.", right: "Had the doctors listened, the patient would have recovered.", why: "In the inverted third conditional, Had replaces If … had; there is no would in the condition." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. The exact form",
        instruction: "Choose the most accurate and appropriate form.",
        items: [
          { q: "The ethics board recommended that the study ___ until more data were available.", options: ["is postponed", "be postponed", "will be postponed"], answer: 1 },
          { q: "___ the researchers published their results openly, the scandal could have been avoided.", options: ["Had", "If had", "Should"], answer: 0 },
          { q: "If she had studied medicine, she ___ a doctor now.", options: ["would have been", "would be", "will be"], answer: 1 },
          { q: "___ a patient refuse treatment, their decision must be respected.", options: ["Were", "Had", "Should"], answer: 2 },
          { q: "It is essential that every donor ___ the right to change their mind.", options: ["has", "have", "had"], answer: 1 },
          { q: "___ a cure to be found, millions of families would benefit.", options: ["Were", "Should", "Had"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Rewrite formally",
        instruction: "Complete the second sentence so that it means the same as the first. Use the words in brackets as the first words where given.",
        items: [
          "If the hospital had kept better records, the error would have been noticed. → [[Had the hospital kept]] better records, the error would have been noticed.",
          "If a new treatment is approved, doctors will be trained to use it. → [[Should a new treatment be approved|Should a new treatment be]] approved, doctors will be trained to use it.",
          "The law says patients must be told their diagnosis. → The law requires that patients [[be told]] their diagnosis.",
          "If governments were to ban the research, it would continue in secret. → [[Were governments to ban]] the research, it would continue in secret.",
          "We suggest that he doesn't sign the form today. → We suggest that he [[not sign]] the form today.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Mixed conditionals",
        instruction: "Complete each sentence with the correct form of the verb in brackets.",
        items: [
          "If the vaccine had not been developed, millions of people [[would not be|wouldn't be]] alive today. (not be)",
          "If doctors were more willing to explain risks, patients [[would have trusted]] the last campaign more. (trust)",
          "If the ministry had invested in training ten years ago, the country [[would not have|wouldn't have]] a shortage of nurses now. (not have)",
          "Had the clinic not closed, my grandmother [[would still be]] going there today. (still be)",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "It is vital that the patient gives consent before the operation.", answer: "It is vital that the patient give consent before the operation." },
          { q: "Were the government to banned the research, scientists would move abroad.", answer: "Were the government to ban the research, scientists would move abroad." },
          { q: "If the rules had been clear from the start, we would not have this argument now and we would not had wasted so much time.", answer: "If the rules had been clear from the start, we would not be having this argument now and we would not have wasted so much time." },
        ],
      },
    ],
  },

  listening: {
    title: "The Ethics Forum: who has the final say?",
    context: "You will hear part of a public debate at a university. The motion is: \"Patients should always have the final say over their own treatment, even when doctors disagree.\"",
    speakers: {
      Chair: "female, British, debate chair, calm and precise",
      "Professor Hartley": "male, British, professor of law, measured and persuasive",
      "Dr Linh": "female, Vietnamese, hospital doctor, thoughtful and firm",
    },
    script: [
      ["Chair", "Good evening, and welcome to the Ethics Forum. Tonight's motion is that patients should always have the final say over their own treatment, even when doctors disagree. Speaking for the motion is Professor Richard Hartley, who teaches medical law. Speaking against is Dr Nguyễn Thùy Linh, who works in intensive care. Professor Hartley, you have five minutes."],
      ["Professor Hartley", "Thank you. Let me begin with a simple principle. Your body belongs to you. Not to your doctor, not to the hospital and not to the state. If we accept that, then the right to refuse treatment follows naturally, even when others think the refusal is unwise. We already accept this in other areas of life. Nobody insists that a mountaineer stay at home, although climbing is dangerous. Autonomy, in other words, includes the right to make choices that other people would not make."],
      ["Professor Hartley", "Now, my opponent will say that patients sometimes make mistakes. Of course they do. But so do doctors. The history of medicine is full of treatments that experts were certain about and that turned out to be useless, or worse. Had patients been free to question those treatments, a great deal of harm might have been avoided. The answer to the risk of a bad decision is not to take the decision away. It is to make sure that the patient is properly informed. That is a safeguard. Overruling them is not."],
      ["Chair", "Thank you. Dr Linh."],
      ["Dr Linh", "Thank you. I agree with almost everything Professor Hartley has said, which may surprise you. Autonomy matters enormously, and in my unit we spend a great deal of time making sure that patients understand their options. My objection is to one word in the motion, and that word is always."],
      ["Dr Linh", "Let me give you a real situation, with the details changed. A young man is brought in after a road accident. He is confused, in pain, and he is shouting that he wants to go home. If we had simply accepted his decision, he would not be alive today. Was that really his choice, or was it the injury speaking? A rule that says always cannot tell the difference. Doctors can, at least sometimes."],
      ["Dr Linh", "My second point concerns scarcity. When a patient demands a treatment that is very unlikely to help, and that treatment is in short supply, giving it to them may mean that someone else goes without. In a well-funded system that may be rare. In an overstretched hospital, it is a daily dilemma. So I would propose a different principle: patients should have the final say over what is done to them, provided that they are able to make the decision, and provided that their choice does not take a scarce resource from someone more likely to benefit."],
      ["Chair", "Professor Hartley, a brief response?"],
      ["Professor Hartley", "Dr Linh's first case is not really about autonomy at all. A person who is confused by injury is not making a free choice, and the law in most countries already recognises that. But I accept that her second point is a serious one. Perhaps the honest position is this: patients should always have the final say in refusing treatment, but not necessarily in demanding it."],
      ["Chair", "That is a very helpful distinction, and I suspect the audience will want to explore it. Let's open the floor to questions."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          { q: "Why does Professor Hartley mention a mountaineer?", options: ["to show that society accepts risky personal choices", "to argue that sport is more dangerous than surgery", "to explain why doctors dislike risky patients"], answer: 0 },
          { q: "What does Professor Hartley say is the right response to the risk of a bad decision?", options: ["giving doctors more power", "ensuring the patient is properly informed", "asking the family to decide"], answer: 1 },
          { q: "Which part of the motion does Dr Linh object to?", options: ["the word final", "the idea of autonomy", "the word always"], answer: 2 },
          { q: "How does Professor Hartley change his position at the end?", options: ["He withdraws his support for the motion completely.", "He separates refusing treatment from demanding it.", "He agrees that doctors should decide in emergencies only."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write ONE WORD ONLY for each answer.",
        items: [
          "Professor Hartley teaches medical [[law]].",
          "Dr Linh works in intensive [[care]].",
          "Hartley: being properly informed is a [[safeguard]]; overruling patients is not.",
          "Linh's example: a young man injured in a road [[accident]]",
          "Linh's second point is about [[scarcity]] of treatment.",
          "Linh's condition: patients must be [[able]] to make the decision.",
        ],
      },
    ],
  },

  pron: {
    title: "Measured, persuasive delivery",
    explain: [
      "A persuasive speaker does not speak fast. They pause before and after the key idea, so the listener has time to notice it. A short pause (|) is often more powerful than an extra word.",
      "Put strong stress on the one word that carries the contrast or the claim: \"My objection is to ONE word in the motion.\" Keep the other words light.",
      "Use a firm falling tone at the end of a claim to sound certain, and a rising tone on a question you want the audience to think about.",
    ],
    drill: [
      "Your body | belongs to YOU.",
      "Patients make mistakes. | Of course they do. | But so do DOCtors.",
      "My objection is to ONE word | in the motion.",
      "Was that really his CHOICE, | or was it the injury SPEAKing?",
      "The answer is not to TAKE the decision away. | It is to inFORM.",
      "Refusing treatment | is not the same as deMANDing it.",
      "Had we listened EARlier, | much of this harm | could have been aVOIDed.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where would a persuasive speaker put the main stress?",
        instruction: "Read each sentence aloud. Choose the word that should carry the strongest stress.",
        items: [
          { q: "It's not the law that worries me. It's the way it's applied.", options: ["way", "law", "me"], answer: 0 },
          { q: "I'm not against the research. I'm against the secrecy.", options: ["against", "secrecy", "I'm"], answer: 1 },
          { q: "This isn't a question of science. It's a question of values.", options: ["question", "values", "It's"], answer: 1 },
          { q: "We don't need fewer rules. We need clearer ones.", options: ["clearer", "need", "We"], answer: 0 },
          { q: "It's not what he said. It's how he said it.", options: ["how", "said", "It's"], answer: 0 },
          { q: "Consent is a process, not a signature.", options: ["Consent", "process", "is"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you enjoy reading or watching programmes about science?",
      "Have you ever changed your mind about something after a discussion?",
      "Do you think people trust doctors as much as they used to?",
      "Would you like to know more about your own genes? Why or why not?",
    ],
    card: {
      cue: "Describe a scientific or medical development that you think raises difficult questions.",
      points: ["what the development is", "how you learned about it", "what questions it raises"],
      explain: "and explain what you personally think should be done about it.",
    },
    notes: [
      "genetic testing kits sold online, saliva sample, results by app",
      "cousin did one; found higher risk of a heart condition",
      "questions: accuracy, who sees the data (insurers?), worry without support",
      "my view: allow, but results only with a genetic counsellor",
      "data must not be sold; law should require clear consent",
    ],
    model: {
      band: "Band 9",
      text:
        "The development I'd like to talk about is the kind of genetic test you can now order online. You send off a small sample of saliva, and a few weeks later an app tells you about your ancestry and, more controversially, about your risk of developing certain diseases.\n\nI first came across it through my cousin, who did one of these tests largely out of curiosity. Most of the results were harmless, but one of them suggested that she had a higher than average risk of a particular heart condition. She was quite shaken by it, and the frustrating thing was that the app gave her a percentage and a link to an article, but nobody to talk to.\n\nThat, for me, captures the main problem. The first question is accuracy: a risk score is a probability, not a diagnosis, and most people aren't trained to interpret it. The second question is privacy. Who else gets to see this information? If it were ever shared with an insurance company or an employer, the consequences could be serious, and genetic data, unlike a password, can't simply be changed. And thirdly, there's the emotional side. Telling someone they might become ill, without any support, seems to me to be ethically questionable, even if it's technically legal.\n\nSo what should be done? I wouldn't ban these tests outright, because people have a legitimate interest in knowing about their own bodies. But I'd insist that any health-related result be given through a genetic counsellor rather than an app, and that companies be prohibited from selling or sharing the data without explicit consent. Had those safeguards been in place, I think my cousin's experience would have been far less stressful. Ultimately, the technology isn't the problem; it's the absence of rules around it.",
    },
    part3: [
      "Should scientists be free to research anything they choose, or should some areas be off limits?",
      "Who should be responsible for deciding what is ethical in medicine: experts or the general public?",
      "Is it ever acceptable to limit individual choice for the benefit of society as a whole?",
    ],
    phrases: [
      "more controversially, …",
      "That, for me, captures the main problem.",
      "… seems to me to be ethically questionable, even if …",
      "I wouldn't go as far as to …, but I'd insist that …",
      "Had those safeguards been in place, …",
      "Ultimately, the … isn't the problem; it's …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the number of organ donors per million people in four countries in 2005, 2015 and 2025, and the type of donation system each country used in 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Organ donors per million people",
          head: ["Country", "System in 2025", "2005", "2015", "2025"],
          rows: [
            ["Country A", "opt-out since 2010", "14", "26", "38"],
            ["Country B", "opt-in", "17", "19", "21"],
            ["Country C", "opt-out since 2020", "9", "11", "24"],
            ["Country D", "opt-in", "22", "30", "34"],
          ],
        },
        target: "170–200 words (at least 150 in the test)",
        plan: [
          { role: "Intro", idea: "Paraphrase what the table shows", develop: ["donors per million → donation rates; note the system column"] },
          { role: "Overview", idea: "Two main features", develop: ["all four rose; the steepest rises followed a switch to opt-out", "A went from third to first; B lowest in 2025"] },
          { role: "Body 1", idea: "The opt-out countries", develop: ["A: 14 → 26 → 38, highest in 2025", "C: 9 → 11, then jump to 24 after 2020"] },
          { role: "Body 2", idea: "The opt-in countries", develop: ["D: 22 → 30 → 34, highest in 2005, overtaken by A", "B: modest 17 → 21, lowest in 2025"] },
        ],
        model:
          "The table compares donation rates, measured in donors per million people, in four countries in 2005, 2015 and 2025, and also indicates whether each country operated an opt-in or an opt-out system in 2025.\n\nOverall, donation rates rose in all four countries, but the most striking increases occurred in the two countries that switched to an opt-out system. Country A, which changed its system in 2010, moved from third place to first over the period.\n\nCountry A's rate climbed steadily from 14 donors per million in 2005 to 26 in 2015, reaching 38 in 2025, the highest figure in the table. Country C followed a different pattern: its rate barely changed in the first decade, rising from 9 to 11, but after the introduction of an opt-out system in 2020 it more than doubled to 24.\n\nOf the opt-in countries, Country D began with the highest rate, at 22, and continued to grow to 34 in 2025, although it was overtaken by Country A. Country B, by contrast, recorded only a modest rise, from 17 to 21, leaving it with the lowest rate of the four in 2025.",
        trap: "The table shows a link in time between the opt-out system and higher rates, not proof that the system caused them. In Task 1, report the pattern; do not explain causes that the data does not show.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (complex opinion)",
        task: 2,
        prompt:
          "Scientists can now change the genes of human embryos. Some people argue that this should be allowed only to prevent serious diseases, while others believe parents should be free to use it in any way they choose. To what extent should the use of this technology be limited? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Frame the issue; give a qualified position", develop: ["strict limits: prevention of serious disease only, and only under public regulation"] },
          { role: "Body 1", idea: "Why prevention is justified", develop: ["sparing a child a severe inherited disease: a legitimate medical aim", "but changes are inherited → consent impossible → strong safeguards"] },
          { role: "Body 2", idea: "Why free choice should be rejected", develop: ["enhancement: cost → advantages become biological", "the eyesight argument: the line is blurred, but blurred lines can still be drawn by law"] },
          { role: "Conclusion", idea: "Restate the qualified position", develop: ["permitted for prevention, decided openly, reviewed as evidence grows"] },
        ],
        model:
          "The ability to alter the genes of human embryos is one of the most consequential developments in the history of medicine, and it would be naive to imagine that it can simply be ignored. In my view, however, its use should be confined to the prevention of serious disease, and even then only under strict public regulation.\n\nThe case for allowing genetic editing to prevent illness is strong. Were a technique to become safe enough to spare a child a severe inherited condition, it would be difficult to argue that parents should be denied it, any more than they should be denied a vaccine. At the same time, such changes would be passed on to future generations, who cannot consent to them. It is therefore essential that every proposed use be approved in advance by an independent body, and that long-term outcomes be monitored openly rather than left to private clinics.\n\nThe argument for unrestricted parental choice is far weaker. If enhancement of traits such as height or intelligence were permitted, it would inevitably be available first to the wealthy, and existing social advantages would gradually become inherited biological ones. Defenders of free choice point out that the line between treatment and enhancement is blurred; correcting poor eyesight, for instance, could be described as either. This is true, but it is not a reason to abandon the line altogether. Laws frequently draw boundaries through grey areas, as they do with age limits or speed limits, and those boundaries can be reviewed as understanding improves.\n\nIn conclusion, I believe that genetic editing of embryos should be allowed, but only to prevent serious disease and only with transparent, independent oversight. Had such questions been debated before the technology arrived, the rules might already be in place; since they were not, it is all the more important that society decide them now, deliberately and in public.",
        trap: "A complex opinion question asks to what extent. A Band 9 answer gives a clear but qualified position (allowed, but only if …) and keeps exactly that position from the introduction to the conclusion.",
      },
    ],
  },

  study: {
    grammar: [
      ["mandative subjunctive", "It requires that a patient be told", "formal: base form after require / insist / essential that"],
      ["inverted third conditional", "Had patients been given a voice earlier", "formal alternative to If … had"],
      ["were … to (unlikely future)", "were enhancement to become available, it would be bought first by the wealthy", "tentative, formal condition"],
      ["mixed conditional", "If medicine had developed more slowly, society might have had time to reach agreement", "past condition with a modal result"],
    ],
    vocab: [
      ["dilemma", "a choice between two difficult options"],
      ["scarcity", "not having enough of something"],
      ["presume", "accept as true unless shown otherwise"],
      ["undermine", "gradually weaken"],
      ["autonomy", "the right to make your own decisions"],
      ["safeguard", "a measure that protects people"],
    ],
    phrases: ["the stakes are high", "on a patient's behalf", "weigh probabilities calmly", "a legitimate, if cautious, goal", "draw up rules", "behind closed doors", "once and for all", "open the floor to questions"],
    sentences: ["Consent is easier to demand than to achieve, however.", "Nowhere are the stakes higher than in genetics.", "It is a fair question, and one to which no one has yet offered an entirely satisfying answer."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "The board insisted that every volunteer [[be]] given a copy of the results.",
        "[[Had]] the clinic kept proper records, the mistake would have been found.",
        "[[Were|Should]] the law to change, hospitals would need new procedures.",
        "If the vaccine had not been developed, many of us would not [[be]] here today.",
        "Every adult is [[presumed]] to be a donor unless they register an objection.",
        "Without clear rules, scandals can [[undermine]] public trust in medicine.",
      ],
    },
  ],

  vnTip: "Ở trình độ C2, giám khảo chú ý đến sự chính xác trong lập trường: hãy viết một câu quan điểm có điều kiện rõ ràng (\"đồng ý, nhưng chỉ khi…\") và giữ đúng câu đó từ mở bài đến kết bài. Thử nói to các câu đảo ngữ (Had…, Were… to, Should…) mỗi ngày để chúng trở thành phản xạ, không chỉ là cấu trúc trên giấy.",
};
