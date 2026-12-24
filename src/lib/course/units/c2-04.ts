/** C2 Unit 4, "Bioethics". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C2_04: CourseUnit = {
  level: "C2",
  no: 4,
  code: "C2-04",
  title: "Bioethics",
  theme: "Science and ethics",
  topic: "science",
  ielts: "C2 Proficiency Writing: essay and review; C2 Proficiency Speaking: long turn and collaborative task",
  goals: [
    "follow a long argumentative text about medical ethics and identify the writer's views",
    "use the subjunctive and complex, mixed and inverted conditionals precisely",
    "follow a formal debate and note the main arguments on each side",
    "deliver an argument in a measured, persuasive way, using pausing and stress",
    "discuss ethical questions in science with a partner at length and with balance, then speak for two minutes on a question card (C2 Proficiency Speaking)",
    "write a C2 Proficiency essay that evaluates two texts on editing human embryos and a review of a book or documentary about an ethical question",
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
        kind: "match",
        title: "C2 Proficiency Reading Part 7: Multiple matching",
        instruction: "For questions 1–8, choose from the paragraphs (A–H). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        items: [
          {
            q: "In which paragraph does the writer say that medicine's central question has changed?",
            answer: 0,
          },
          {
            q: "define the principle on which most medical ethics is based?",
            answer: 1,
          },
          {
            q: "suggest that patients often sign forms without reading them?",
            answer: 2,
          },
          {
            q: "describe a technique that can change DNA precisely?",
            answer: 3,
          },
          {
            q: "contrast preventing disease with improving normal human abilities?",
            answer: 4,
          },
          {
            q: "describe a proposal to increase the supply of organs?",
            answer: 5,
          },
          {
            q: "discuss how to decide who receives scarce treatment?",
            answer: 6,
          },
          {
            q: "argue that ethics cannot provide final rules for every dilemma?",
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
            q: "What is the writer's main point in paragraph C?",
            options: ["Hospitals should stop asking patients to sign forms.", "Consent should be seen as an ongoing process rather than a single act.", "Patients are generally unwilling to read about risks.", "Doctors deliberately hide information from patients."],
            answer: 1,
          },
          {
            q: "According to paragraph D, why did other scientists react so strongly to the researcher's claim?",
            options: ["The children who were born became seriously ill.", "The technique used was not precise enough.", "The work had been done secretly, before society had agreed to it.", "The researcher had copied the work of others."],
            answer: 2,
          },
          {
            q: "What does the writer say is uncertain about opt-out systems?",
            options: ["whether the change in the law or better hospital organisation raised donation rates", "whether opt-out systems are legal in most countries", "whether people are aware that they can register an objection", "whether families support the decisions of the dead"],
            answer: 0,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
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
      "Dr Smith": "female, Vietnamese, hospital doctor, thoughtful and firm",
    },
    script: [
      ["Chair", "Good evening, and welcome to the Ethics Forum. Tonight's motion is that patients should always have the final say over their own treatment, even when doctors disagree. Speaking for the motion is Professor Richard Hartley, who teaches medical law. Speaking against is Dr Lily Smith, who works in intensive care. Professor Hartley, you have five minutes."],
      ["Professor Hartley", "Thank you. Let me begin with a simple principle. Your body belongs to you. Not to your doctor, not to the hospital and not to the state. If we accept that, then the right to refuse treatment follows naturally, even when others think the refusal is unwise. We already accept this in other areas of life. Nobody insists that a mountaineer stay at home, although climbing is dangerous. Autonomy, in other words, includes the right to make choices that other people would not make."],
      ["Professor Hartley", "Now, my opponent will say that patients sometimes make mistakes. Of course they do. But so do doctors. The history of medicine is full of treatments that experts were certain about and that turned out to be useless, or worse. Had patients been free to question those treatments, a great deal of harm might have been avoided. The answer to the risk of a bad decision is not to take the decision away. It is to make sure that the patient is properly informed. That is a safeguard. Overruling them is not."],
      ["Chair", "Thank you. Dr Smith."],
      ["Dr Smith", "Thank you. I agree with almost everything Professor Hartley has said, which may surprise you. Autonomy matters enormously, and in my unit we spend a great deal of time making sure that patients understand their options. My objection is to one word in the motion, and that word is always."],
      ["Dr Smith", "Let me give you a real situation, with the details changed. A young man is brought in after a road accident. He is confused, in pain, and he is shouting that he wants to go home. If we had simply accepted his decision, he would not be alive today. Was that really his choice, or was it the injury speaking? A rule that says always cannot tell the difference. Doctors can, at least sometimes."],
      ["Dr Smith", "My second point concerns scarcity. When a patient demands a treatment that is very unlikely to help, and that treatment is in short supply, giving it to them may mean that someone else goes without. In a well-funded system that may be rare. In an overstretched hospital, it is a daily dilemma. So I would propose a different principle: patients should have the final say over what is done to them, provided that they are able to make the decision, and provided that their choice does not take a scarce resource from someone more likely to benefit."],
      ["Chair", "Professor Hartley, a brief response?"],
      ["Professor Hartley", "Dr Smith's first case is not really about autonomy at all. A person who is confused by injury is not making a free choice, and the law in most countries already recognises that. But I accept that her second point is a serious one. Perhaps the honest position is this: patients should always have the final say in refusing treatment, but not necessarily in demanding it."],
      ["Chair", "That is a very helpful distinction, and I suspect the audience will want to explore it. Let's open the floor to questions."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "Why does Professor Hartley mention a mountaineer?", options: ["to show that society accepts risky personal choices", "to argue that sport is more dangerous than surgery", "to explain why doctors dislike risky patients", "to describe a patient he once treated"], answer: 0 },
          { q: "What does Professor Hartley say is the right response to the risk of a bad decision?", options: ["giving doctors more power", "ensuring the patient is properly informed", "asking the family to decide", "delaying the treatment"], answer: 1 },
          { q: "Which part of the motion does Dr Smith object to?", options: ["the word final", "the idea of autonomy", "the word always", "the idea of informed consent"], answer: 2 },
          { q: "How does Professor Hartley change his position at the end?", options: ["He withdraws his support for the motion completely.", "He separates refusing treatment from demanding it.", "He agrees that doctors should decide in emergencies only.", "He asks the audience to vote again."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "Professor Hartley teaches medical [[law]].",
          "Dr Smith works in intensive [[care]].",
          "Hartley: being properly informed is a [[safeguard]]; overruling patients is not.",
          "Dr Smith's example is a young man injured in a road [[accident]].",
          "Lily's second point is about [[scarcity]] of treatment.",
          "Lily's condition: patients must be [[able]] to make the decision.",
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
    exam: "C2 Proficiency",
    part1: [
      "Do you enjoy reading or watching programmes about science?",
      "Have you ever changed your mind about something after a discussion?",
      "Do you think people trust doctors as much as they used to?",
      "Would you like to know more about your own genes? Why or why not?",
    ],
    pictures: [
      "A scientist in a laboratory is looking at human cells through a microscope, with a screen showing a DNA sequence.",
      "A family is waiting anxiously outside an operating theatre in a hospital corridor.",
      "Protesters are holding signs outside a building where a medical conference is taking place.",
      "An elderly woman is being helped by a care robot to stand up from a chair.",
      "A doctor and a nurse are looking at a list of patients waiting for organ transplants.",
    ],
    collab: {
      first: "What hopes and fears might these people have?",
      task: "Now look at all the pictures. Imagine that a university is organising a public debate series on science and ethics, and these pictures show possible themes.",
      question: "Talk together about the ethical questions raised by each situation.",
      decide: "decide which theme would provoke the most valuable debate.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "Should there be limits on what medical science is allowed to do?",
      ideas: ["curing disease", "the cost of treatment", "personal choice"],
      partner: "Who should decide where those limits lie?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "I think there have to be limits, but the difficult part is deciding where they should lie and on what grounds, because almost every advance that now seems routine was once regarded as dangerous or unnatural.\n\nWhere the aim is to cure serious disease, I'd be very reluctant to set limits that are too tight. If a technique could spare a child a lifetime of suffering, the burden of proof ought to be on those who want to forbid it, not on the parents who want it. That said, it's essential that new treatments be tested thoroughly, and that patients understand the risks before agreeing to them.\n\nCost is a more uncomfortable question, and one that's often avoided. Resources are finite, so a treatment that costs a fortune for one patient may, in effect, mean that hundreds of others go without. Had health systems always been forced to justify spending in those terms, I suspect some choices would have been very different. So I'd argue that limits based on fairness are just as important as those based on safety.\n\nPersonal choice is where I find myself most torn. In principle, adults should be free to make decisions about their own bodies. But when a choice affects someone who can't consent, such as a future child, personal freedom can't be the whole story.\n\nSo, ultimately, I'd say the limits should be set not by what science is capable of, but by a combination of safety, fairness and respect for people who can't speak for themselves.",
    },
    part4: [
      "Should scientists be free to research anything they choose, or should some areas be off limits?",
      "Who should be responsible for deciding what is ethical in medicine: experts or the general public?",
      "Is it ever acceptable to limit individual choice for the benefit of society as a whole?",
    ],
    phrases: [
      "the burden of proof ought to be on …",
      "it's essential that new treatments be tested",
      "a more uncomfortable question, and one that's often avoided",
      "Had … been forced to …, I suspect …",
      "This is where I find myself most torn.",
      "… can't be the whole story.",
      "Suppose, for the sake of argument, that …",
      "I'd question whether …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C2 Proficiency Part 1 (essay)",
        task: 2,
        prompt: "Read the two texts below on editing the genes of human embryos.",
        texts: [
          {
            title: "A cure within reach",
            text: "For families affected by serious inherited diseases, the ability to correct a faulty gene before birth offers something medicine has never been able to provide: not treatment, but prevention. To deny them this, once it has been shown to be safe, would be to choose suffering that could have been avoided. Fears about designer babies, while understandable, should not be allowed to block a technology whose first and most obvious use is to spare children pain. Careful regulation, not prohibition, is the responsible response.",
          },
          {
            title: "A line we should not cross",
            text: "Changes made to an embryo's genes are passed on to every future generation, and no one alive today can consent on their behalf. The line between preventing disease and enhancing children is far less clear than supporters suggest; once the technique is accepted for one purpose, commercial and social pressure will push it towards others. In a world where only the wealthy could afford such treatment, inequality would be written into our very biology. Some doors, once opened, cannot be closed again.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "Hope versus caution", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["prevention, not treatment; regulate, don't ban", "morally powerful; 'once safe' is a big if"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["future generations can't consent; slippery slope; inequality", "the inequality point is strongest; slope less certain"] },
          { role: "Own view", idea: "Narrow permission with strict limits", develop: ["serious disease only, public funding, international rules"] },
        ],
        model:
          "The prospect of altering the genes of human embryos inspires both hope and alarm, and the two texts give eloquent expression to each of these reactions.\n\nThe first text approaches the issue from the perspective of families living with inherited illness. It argues that gene editing would, for the first time, allow such conditions to be prevented rather than merely managed, and that refusing it, provided it proves safe, would amount to accepting avoidable suffering. Concerns about parents selecting their children's characteristics are acknowledged but dismissed as no reason to ban the technique outright. The moral force of this argument is considerable; however, the qualification \"once it has been shown to be safe\" conceals enormous uncertainty, since effects on future generations could take decades to appear.\n\nThe second text focuses on precisely those generations. Because genetic changes would be inherited, it argues, decisions taken now would bind people who have no voice in them. It further warns that the boundary between therapy and enhancement would soon erode under commercial pressure, and that unequal access would turn social advantage into a biological one. The last point is, to my mind, the most compelling in either text, whereas the prediction of an inevitable slide towards enhancement is more speculative.\n\nOn balance, I believe a total ban would be hard to justify if the technique could reliably prevent devastating illness. Yet permission should be narrow: limited to serious disease, publicly funded so that it does not become a privilege of the rich, and governed by international rules rather than left to individual clinics.",
        trap: "C2 writers qualify their evaluation precisely. \"The most compelling point\" and \"more speculative\" tell the reader exactly how far you accept each claim.",
      },
      {
        label: "Writing 2 · C2 Proficiency Part 2 (review)",
        task: 2,
        prompt:
          "A science magazine has invited readers to review a book or documentary that explores a difficult ethical question raised by modern science or medicine. Your review should briefly describe the work, assess how fairly it presents the different sides of the debate, and say who would benefit most from reading or watching it.\n\nWrite your review.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Title and opening", idea: "Hook with the central question", develop: [] },
          { role: "Description", idea: "What the documentary covers", develop: ["three families, scientists, a regulator"] },
          { role: "Fairness", idea: "Assessment", develop: ["balanced voices; but music and editing tilt the viewer"] },
          { role: "Recommendation", idea: "Who should watch", develop: ["students, policymakers; not as a final word"] },
        ],
        model:
          "Before They Are Born: a documentary that asks the right questions\n\nShould parents be allowed to change their children's genes? Few questions in modern science are as unsettling, and Before They Are Born, a ninety-minute documentary released last year, tackles it with more intelligence and compassion than most.\n\nThe film follows three families over two years. One couple, both carriers of a severe muscle-wasting disease, are desperate for a treatment that would ensure their next child is healthy. A second family has a disabled teenage son who, in one of the film's most memorable scenes, asks quietly whether the technology means people like him should never have been born. The third strand follows a scientist whose laboratory is developing the technique, as well as the government official responsible for deciding whether it should be licensed.\n\nWhat the documentary does exceptionally well is to let each side make its strongest case. The scientists are neither heroes nor villains, and the disability campaigners are given time to explain their objections rather than being reduced to a single angry quote. Viewers are left in no doubt that this is a genuine dilemma, not a battle between progress and prejudice.\n\nIf the film has a weakness, it lies in its use of music and editing. The scenes with the first family are accompanied by a swelling, hopeful score, while the critics are often filmed in harsh light. The effect, whether intended or not, is to nudge the audience gently towards approval, and attentive viewers may feel that the balance in the script is not quite matched by the balance in the filmmaking.\n\nNevertheless, this is essential viewing for anyone studying medicine, law or ethics, and for policymakers who will soon have to make decisions in this area. It should be treated not as the final word on the subject, but as a thoughtful and humane place to begin.",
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
