/** C2 Unit 9, "Privacy". Original material, written to the CEFR. All people, organisations and data are invented. */
import type { CourseUnit } from "../types";

export const C2_09: CourseUnit = {
  level: "C2",
  no: 9,
  code: "C2-09",
  title: "Privacy",
  theme: "Technology and rights",
  topic: "society",
  ielts: "C2 Proficiency Writing: essay and report; C2 Proficiency Speaking: long turn and collaborative task; C2 Proficiency Reading Part 7: multiple matching; C2 Proficiency Listening Parts 2 and 3",
  goals: [
    "follow the line of argument in a dense position paper on privacy and identify the writers' views",
    "choose between near-synonyms such as monitoring, surveillance and scrutiny, or consent and acquiescence, with precision",
    "follow a formal debate on cameras in classrooms and record each speaker's exact position",
    "place the stress correctly in near-synonyms and in word families where the stress moves",
    "discuss risks to privacy with a partner, then speak for two minutes on a question card with precise vocabulary (C2 Proficiency Speaking)",
    "write a C2 Proficiency essay that evaluates two texts on personal data, a report on a college app and a short position statement",
  ],

  warmup: {
    intro: "Work in small groups. Think about the apps on your phone and the cameras you pass on a normal day in Hà Nội.",
    questions: [
      "Which three pieces of information about you would you least like a stranger to know, and why?",
      "Is there a difference between a shop that watches its customers and a city that watches its citizens? Where would you draw the line?",
      "When did you last read the terms and conditions of an app before accepting them? Be honest.",
    ],
  },

  reading: {
    title: "The quiet erosion: why privacy deserves a stronger defence",
    lead: "A position paper from the Sông Hồng Forum on Technology and Society argues that privacy is a right, not a taste, and sets out what should be done to protect it.",
    paras: [
      "Few words are used as loosely as \"privacy\". In everyday conversation it can mean a closed door, a locked phone or simply the wish to be left alone. In debates about technology, however, such looseness is costly. If privacy is treated as a matter of personal taste, something like a preference for tea over coffee, then anyone who gives it up in exchange for a free app or a faster delivery appears to have made a free and rational choice. This paper takes a different position. We contend that privacy is not merely a preference but a condition that allows people to think, experiment and disagree without fear, and that it therefore deserves the kind of protection we extend to other basic rights.",
      "Precision matters from the outset, because several terms in this debate are near-synonyms that carry very different implications. To monitor something is to watch it for a defined purpose, usually openly and for a limited period: a nurse monitors a patient's heart rate after an operation. Surveillance, by contrast, implies systematic and continuous observation, frequently by an organisation with power over the person observed, and often without that person's full knowledge. Scrutiny suggests close examination of a particular case or decision. When a company describes its practices as \"monitoring user experience\", it chooses the gentler word; whether the description is accurate depends on how much is collected, for how long, and by whom.",
      "The same care is needed with consent. Most digital services ask users to tick a box confirming that they have read and accepted the terms. Yet in a survey of 2,400 smartphone users in four Vietnamese cities, carried out by the Forum in 2025, only 7% said they had ever read a privacy policy in full, and more than half described such documents as \"impossible to understand\". Agreement obtained in such conditions is better described as acquiescence: people go along with something because refusing seems pointless, not because they have weighed the consequences. Consent, properly understood, is informed, specific and freely given, and it can be withdrawn. A single tick at the end of a forty-page document meets none of these tests.",
      "A familiar objection holds that people with nothing to hide have nothing to fear. The argument is superficially persuasive but rests on a misunderstanding of what privacy protects. Hardly anyone conceals their medical history, their savings or their search for a new job because these facts are shameful; they conceal them because disclosure to the wrong audience at the wrong moment can do real harm. A teacher who is quietly applying for another post, or a patient who has not yet told their family about a diagnosis, is not hiding wrongdoing. They are exercising control over the timing and context of what others know. Privacy, in this sense, is less about secrecy than about discretion.",
      "The objection also overlooks a newer problem: aggregation. Individually, most pieces of data seem trivial. The time a person leaves home, the pharmacy they visit, the route they take to work and the songs they play late at night reveal little on their own. Combined, however, they can expose a great deal, from a person's daily routine to a health condition they have never disclosed to anyone. In a pilot exercise conducted for this paper, analysts were given three months of location records for 500 volunteers, with all names removed. By matching the records against publicly available information, they were able to identify 61% of the volunteers by name. The lesson is that \"anonymous\" data is frequently only pseudonymous: the names have been removed, but the people have not.",
      "Why should this matter to someone who never expects to be identified? The answer lies in what is often called the chilling effect. When people believe they are being watched, they tend to modify their behaviour, not only by avoiding wrongdoing but by avoiding anything that might be misread. Students may hesitate to search for information on a sensitive topic for an assignment; employees may refrain from raising a legitimate complaint. None of these losses is dramatic, and none appears in any statistic. Taken together, though, they amount to a narrowing of the space in which people feel free to ask questions, and a society that asks fewer questions is likely to make poorer decisions.",
      "None of this implies that all data collection is illegitimate. Hospitals need records, cities need traffic information and schools need to know whether pupils are attending. The question is not whether data should be gathered but on what terms. We therefore propose three principles. The first is purpose limitation: information collected for one stated purpose should not be quietly reused for another. The second is data minimisation: organisations should collect only what they genuinely need and delete it when it is no longer required. The third is meaningful consent, which in practice means short, layered notices written in plain language, with privacy-protective settings switched on by default.",
      "Principles, however, are only as strong as the bodies that enforce them. Self-regulation has a poor record in this field, partly because the companies that benefit most from collecting data are also those best placed to describe their own practices favourably. We therefore recommend an independent supervisory authority with the power to audit organisations, to investigate complaints and to impose penalties proportionate to a company's turnover, rather than fixed sums that large firms can absorb as a routine cost of doing business. Equally important is public education: citizens who understand how their data is used are far more likely to make demands that change corporate behaviour.",
      "Critics will argue that stronger protection will slow innovation and burden small businesses. The concern deserves a serious answer, and our proposals include simplified obligations for firms below a certain size. But the trade-off is often overstated. Trust is itself an economic asset: services that people believe will treat their information with respect are services they use more freely. The real choice is not between privacy and progress. It is between a digital economy built on informed agreement and one built on quiet extraction, and only the first is likely to endure.",
    ],
    words: 0,
    tasks: [
      {
        kind: "match",
        title: "C2 Proficiency Reading Part 7: Multiple matching",
        instruction: "For questions 1–9, choose from the paragraphs (A–I). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H", "Paragraph I"],
        items: [
          {
            q: "In which paragraph does the writer note that a key word is used in many different ways?",
            answer: 0,
          },
          {
            q: "distinguish between words with similar meanings?",
            answer: 1,
          },
          {
            q: "give the results of a survey about reading terms and conditions?",
            answer: 2,
          },
          {
            q: "challenge the claim that people with nothing to hide have nothing to fear?",
            answer: 3,
          },
          {
            q: "explain how small pieces of information can reveal a lot when combined?",
            answer: 4,
          },
          {
            q: "describe how people change their behaviour when they feel watched?",
            answer: 5,
          },
          {
            q: "accept that some collection of data is necessary?",
            answer: 6,
          },
          {
            q: "express doubts about companies regulating themselves?",
            answer: 7,
          },
          {
            q: "respond to the concern that protection will slow innovation?",
            answer: 8,
          },
        ],
      },
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "The text has nine paragraphs (A to I). Choose the correct heading for paragraphs C, E, F and H from the list of headings. There are more headings than paragraphs.",
        headings: [
          "The hidden cost of feeling observed",
          "The case for banning data collection altogether",
          "Why a single tick falls short",
          "How free apps make their money",
          "Rules need an independent referee",
          "Removing names does not remove people",
          "Teaching children to stay safe online",
        ],
        items: [
          { para: "Paragraph C", answer: 2 },
          { para: "Paragraph E", answer: 5 },
          { para: "Paragraph F", answer: 0 },
          { para: "Paragraph H", answer: 4 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary of paragraph G. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "The writers accept that some data collection is necessary: hospitals, for example, need [[records]].",
          "Under purpose limitation, information gathered for one purpose should not be quietly [[reused]] for another.",
          "Under data minimisation, organisations should delete data once it is no longer [[required]].",
          "Meaningful consent requires short notices and privacy-protective settings that are switched on [[by default]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["surveillance", "noun (uncountable)", "systematic, continuous watching of people, often by an organisation with power over them", "The residents only discovered the extent of the surveillance when a journalist mapped every camera on the estate."],
      ["monitor", "verb", "watch or check something over a period of time for a clear purpose", "The factory monitors air quality in the workshop every hour."],
      ["scrutiny", "noun (uncountable)", "close and careful examination, often critical", "The new budget will come under close scrutiny when the council meets in March."],
      ["consent", "noun / verb", "informed and freely given agreement, which can later be withdrawn", "The clinic will not share your results without your written consent."],
      ["acquiescence", "noun (uncountable)", "accepting something without protest, usually because resisting seems pointless", "His silence in the meeting was taken for acquiescence, although he strongly disagreed."],
      ["disclosure", "noun", "the act of making private or secret information known", "The disclosure of the staff salaries caused tension in the office."],
      ["discretion", "noun (uncountable)", "careful judgement about what to say, to whom and when", "Laura handled her colleague's news with great discretion and told nobody."],
      ["aggregation", "noun (uncountable)", "the combining of many separate pieces of data into one set", "The aggregation of small daily purchases can reveal a surprising amount about a family."],
      ["pseudonymous", "adj", "with real names replaced by codes or false names, so that people can still be traced", "The survey answers were pseudonymous, so the researchers could link them to the same student a year later."],
      ["chilling effect", "noun phrase", "the way fear of being watched or punished stops people doing legitimate things", "The new rules had a chilling effect on online discussion among students."],
      ["refrain from", "verb phrase (formal)", "choose not to do something", "Visitors are asked to refrain from using flash photography in the museum."],
      ["data minimisation", "noun phrase", "the principle of collecting only the data that is strictly needed", "Data minimisation means the gym has no reason to ask for your home address."],
      ["proportionate", "adj", "correct in size or degree compared with something else", "The punishment should be proportionate to the seriousness of the offence."],
      ["intrusive", "adj", "entering someone's private life or space in an unwelcome way", "Many guests found the hotel's questions about their income unnecessarily intrusive."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Patients may withdraw their [[consent]] at any stage of the trial.",
          "The minister's travel expenses came under intense public [[scrutiny]] after the report was leaked.",
          "Employees were asked to [[refrain from]] discussing the merger on social media.",
          "The doctor will [[monitor]] your blood pressure closely for the first week.",
          "Some parents feel that apps which track their children's location are too [[intrusive]].",
          "The fine was criticised for not being [[proportionate]] to the size of the company.",
        ],
      },
    ],
  },

  grammar: {
    title: "Lexical precision: choosing between near-synonyms",
    notice:
      "Paragraphs B to E deliberately set near-synonyms against each other. Find each pair or group and say what separates them: monitor / surveillance / scrutiny; consent / acquiescence; secrecy / discretion; anonymous / pseudonymous. Is the difference one of degree, attitude, technical meaning or collocation?",
    rules: [
      ["Degree and intensity", "a nurse monitors a patient's heart rate after an operation", "monitor = limited, purposeful, usually open; surveillance = systematic, continuous, often hidden, with a power imbalance; scrutiny = close examination of one case. Choose the word that matches the scale of what happens."],
      ["Connotation: neutral, positive or critical", "Agreement obtained in such conditions is better described as acquiescence", "consent sounds active and informed; acquiescence sounds passive and reluctant. Near-synonyms often share a meaning but carry a different attitude, so your choice signals your judgement."],
      ["Technical meaning", "the names have been removed, but the people have not", "Some words have fixed meanings in a field: anonymous data cannot be traced to anyone; pseudonymous data can. At C2 level, use the term the expert would use."],
      ["Collocation decides", "impose penalties proportionate to a company's turnover", "Near-synonyms rarely share partners: impose a penalty (not give), give or withdraw consent, raise a complaint, invade privacy, infringe a right."],
      ["Defining by contrast", "Privacy, in this sense, is less about secrecy than about discretion", "less about X than about Y, not X but Y, X rather than Y: place the near-synonym you reject next to the one you choose, so the reader sees the exact boundary."],
    ],
    signals: {
      head: ["Neutral or mild", "Stronger or critical", "Formal or technical"],
      rows: [
        ["watch, check", "spy on, keep tabs on", "monitor, surveil"],
        ["agree, go along with", "give in, cave in", "consent, acquiesce"],
        ["tell, share", "leak, expose", "disclose, divulge"],
        ["keep private", "hide, cover up", "withhold, conceal"],
        ["break (a rule)", "trample on (a right)", "infringe, contravene"],
      ],
    },
    trap: [
      { wrong: "Most users agree with the terms without reading them.", right: "Most users agree to the terms without reading them.", why: "agree to = accept a proposal, conditions or terms; agree with = share someone's opinion. The two are not interchangeable." },
      { wrong: "Health records are very sensible information.", right: "Health records are highly sensitive information.", why: "sensible means showing good judgement; sensitive means needing careful handling. Also, highly collocates naturally with sensitive in formal writing." },
      { wrong: "The app infringes users' privacy.", right: "The app invades users' privacy. / The app infringes users' right to privacy.", why: "privacy collocates with invade, intrude on and respect; infringe needs a right, a rule or a law as its object." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the most precise word",
        instruction: "Choose the word that fits the meaning and the context best.",
        items: [
          { q: "After the operation, nurses ___ the patient's breathing every fifteen minutes.", options: ["monitored", "surveilled", "scrutinised"], answer: 0 },
          { q: "Residents had no idea that the hidden cameras amounted to round-the-clock ___ of the whole district.", options: ["scrutiny", "surveillance", "monitoring"], answer: 1 },
          { q: "The director's decision to cancel the project is now under intense ___ from the board.", options: ["surveillance", "observation", "scrutiny"], answer: 2 },
          { q: "Signing a form you cannot understand is closer to ___ than to genuine agreement.", options: ["acquiescence", "consent", "approval"], answer: 0 },
          { q: "Once the codes were matched with other records, the file turned out to be merely ___.", options: ["confidential", "pseudonymous", "unanimous"], answer: 1 },
          { q: "Under the new law, users can ___ their consent at any time.", options: ["resign", "retreat", "withdraw"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Collocation: the verb that belongs",
        instruction: "Complete each sentence with one verb that collocates naturally with the noun that follows it.",
        items: [
          "Companies should not be allowed to [[invade|intrude on]] their customers' privacy.",
          "The authority will have the power to [[impose]] penalties on firms that break the rules.",
          "Employees may hesitate to [[raise]] a legitimate complaint if they think they are being watched.",
          "Critics say the new regulation [[infringes|violates]] the right to freedom of expression.",
          "A good journalist knows when to [[exercise]] discretion and keep a source's name out of the story.",
        ],
      },
      {
        kind: "open",
        title: "C. Find and correct the imprecise word",
        instruction: "Each sentence contains one word that is wrong or imprecise. Rewrite the sentence.",
        items: [
          { q: "Most customers agree with the terms and conditions without reading them.", answer: "Most customers agree to the terms and conditions without reading them." },
          { q: "Bank details are very sensible information and must be encrypted.", answer: "Bank details are highly sensitive information and must be encrypted." },
          { q: "The school installed software to surveil students' progress in maths.", answer: "The school installed software to monitor students' progress in maths." },
          { q: "The researchers made a scrutiny of the figures before publishing them.", answer: "The researchers scrutinised the figures before publishing them. / The researchers subjected the figures to close scrutiny before publishing them." },
        ],
      },
    ],
  },

  listening: {
    title: "The Thursday Debate: cameras in the classroom",
    context: "You will hear a university debate in Hà Nội. The chair introduces the motion, two speakers argue for and against it, and the chair then asks each of them one question.",
    speakers: {
      Chair: "female, British, calm and formal debate chair",
      "Chloe": "female, Vietnamese, final-year law student, clear and confident",
      Daniel: "male, Australian, secondary school computer science teacher, relaxed but precise",
    },
    script: [
      ["Chair", "Good evening, and welcome to the final Thursday Debate of the term. The motion tonight is: This house believes that schools should not install cameras in classrooms. Speaking for the motion is Chloe Johnson, a final-year law student. Speaking against it is Daniel Reid, who teaches computer science at a secondary school in Đà Nẵng. Each speaker has three minutes. Chloe, the floor is yours."],
      ["Chloe", "Thank you. I want to begin with a single word: surveillance. Supporters of classroom cameras rarely use it. They say the cameras are there to monitor safety, or to support teachers. But a camera that records every lesson, every day, for an entire school year isn't monitoring anything in particular. It's surveillance, and we should call it by its name."],
      ["Chloe", "Now, my opponent may tell you that the footage is hardly ever watched. I'd say that's precisely the problem. Students don't know when it's being watched, so they behave as if it always is. When cameras went into my old school, I asked around forty students about it. It was a small, informal survey, I admit. But more than two thirds said they asked fewer questions in class afterwards. Not because they were doing anything wrong, but because they didn't want to look foolish on a recording."],
      ["Chloe", "My second point is consent. Parents are asked to sign a form at enrolment. But if your child needs a place at that school, what choice do you really have? That isn't consent; it's acquiescence. And the students themselves, the people who are actually being filmed, aren't asked at all."],
      ["Chloe", "So, I'm not saying schools should ignore safety. Put cameras in the corridors and at the gates, by all means. But a classroom should be a place where young people can make mistakes without an audience. I urge you to support the motion."],
      ["Chair", "Thank you, Chloe. Daniel?"],
      ["Daniel", "Thanks. Well, I actually agree with more of that than you might expect. Recording every lesson in every room would be intrusive, and I wouldn't defend it for a moment. But that's not what the motion says. It doesn't say schools shouldn't record everything. It says schools shouldn't install cameras in classrooms at all, and that's a much stronger claim."],
      ["Daniel", "Let me tell you how it works at my school. We've got cameras in four rooms: the two science labs, the computer room and the design workshop, where there's expensive equipment and, frankly, a few real safety risks. The footage is kept for fourteen days and then deleted automatically. Only the head teacher can request access, and every request is logged. In three years, it's been viewed exactly twice: once after a fire alarm and once when a laptop went missing."],
      ["Daniel", "And here's the point I'd really like you to consider. Cameras don't only protect property; they can protect people from false accusations. A colleague of mine was accused of shouting at a pupil. The recording showed, quite clearly, that it simply hadn't happened. Without it, a misunderstanding could have seriously damaged a good teacher's career."],
      ["Daniel", "So I'd put it like this: the problem isn't the camera, it's the rules around it. Limit the purpose, limit the storage, limit the access. Do that, and a camera in a lab is no more sinister than a smoke detector. I'd ask you to oppose the motion."],
      ["Chair", "Thank you both. Let me put one question to each of you. Chloe, would you accept cameras in the labs, on the terms Daniel describes?"],
      ["Chloe", "Honestly? In a lab, with a fourteen-day limit, I'd find it hard to object. But that's exactly my point. Daniel's school has strict rules. Most schools don't, and until rules like that are written into law, I'd rather the default were no cameras."],
      ["Chair", "And Daniel, briefly, what would make you change sides?"],
      ["Daniel", "If the footage were ever used to judge teachers' performance, or to punish students for minor things like chatting, I'd switch sides immediately. That would be mission creep, and it would destroy trust overnight."],
      ["Chair", "Thank you both. We'll now move to the vote."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the speakers' positions",
        instruction: "Choose the correct answer, A, B or C.",
        items: [
          { q: "Why does Chloe object to the word \"monitor\"?", options: ["It is too technical for most parents to understand.", "It makes continuous recording sound more limited than it is.", "It has a narrow legal meaning that does not apply to schools."], answer: 1 },
          { q: "According to Chloe, why did students ask fewer questions?", options: ["They were afraid of being punished for bad behaviour.", "Teachers had less time for questions once lessons were recorded.", "They did not want to appear foolish on a recording."], answer: 2 },
          { q: "What is Daniel's main criticism of the motion?", options: ["It goes further than the problem requires.", "It ignores the cost of installing cameras.", "It was proposed by students rather than teachers."], answer: 0 },
          { q: "In which situation would Daniel change sides?", options: ["if a student's laptop went missing", "if parents refused to sign the consent form", "if recordings were used to evaluate teachers or punish minor offences"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "Chloe's informal survey at her old school involved around [[forty|40]] students.",
          "Parents are asked to sign a form at [[enrolment]].",
          "Chloe would accept cameras in the corridors and at the [[gates]].",
          "At Daniel's school, footage is kept for [[fourteen days|14 days]] before it is deleted.",
          "Only the [[head teacher]] can request access to the recordings.",
          "Daniel calls the use of footage for unrelated purposes [[mission creep]].",
        ],
      },
    ],
  },

  pron: {
    title: "Word stress in near-synonyms and word families",
    explain: [
      "Near-synonyms are often hard to tell apart in speech because their stress patterns differ: MONitor and SCRUtiny are stressed on the first syllable, surVEILlance on the second. If the stress falls in the wrong place, a listener may hear a different word, or no word at all.",
      "Suffixes can move the stress. Before -ity and -ation, the stress usually falls on the syllable just before the suffix: aNONymous becomes anoNYMity, and AGgregate becomes aggreGAtion. Endings such as -ure and -ive usually keep the stress of the base word: disCLOSE, disCLOsure; inTRUDE, inTRUsive.",
      "In British English, privacy is usually /ˈprɪvəsi/, with a short vowel as in \"sit\"; /ˈpraɪvəsi/ is the usual American form. Either is correct, but be consistent.",
    ],
    drill: [
      "MONitoring is not the same as surVEILlance.",
      "Their acquiESCence was not genuine conSENT.",
      "The data wasn't aNONymous; it was pseuDONymous.",
      "Protecting anoNYMity requires careful rules on aggreGAtion.",
      "Every disCLOsure needs a clear and stated PURpose.",
      "The PENalty must be proPORtionate to the ofFENCE.",
      "It was an inTRUsive and unNECessary reQUEST.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which syllable is stressed?",
        instruction: "Say each word aloud. Choose the correct stress pattern (capital letters show the stressed syllable).",
        items: [
          { q: "surveillance", options: ["SUR-veil-lance", "sur-VEIL-lance", "sur-veil-LANCE"], answer: 1 },
          { q: "scrutiny", options: ["SCRU-ti-ny", "scru-TI-ny", "scru-ti-NY"], answer: 0 },
          { q: "anonymity", options: ["AN-o-nym-i-ty", "an-O-nym-i-ty", "an-o-NYM-i-ty"], answer: 2 },
          { q: "disclosure", options: ["DIS-clo-sure", "dis-CLO-sure", "dis-clo-SURE"], answer: 1 },
          { q: "aggregation", options: ["ag-gre-GA-tion", "AG-gre-ga-tion", "ag-GRE-ga-tion"], answer: 0 },
          { q: "proportionate", options: ["pro-por-TION-ate", "PRO-por-tion-ate", "pro-POR-tion-ate"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C2 Proficiency",
    part1: [
      "Do you think people of your age care much about privacy?",
      "How much personal information do you usually share online?",
      "Have you ever changed the privacy settings on your phone? Why?",
      "Is there anything you would never post on social media?",
    ],
    pictures: [
      "A security camera is mounted above the entrance of a residential building, pointing at the door.",
      "A woman is reading the long privacy terms of an app on her phone with a puzzled expression.",
      "A smart speaker sits on a kitchen counter while a family talks over breakfast.",
      "A man is posting photos of his young children on social media.",
      "Passengers are using facial recognition gates to board a plane at an airport.",
    ],
    collab: {
      first: "How comfortable might people feel in these situations?",
      task: "Now look at all the pictures. Imagine that a consumer organisation is producing a guide called “Your data, your choice”, and these pictures show situations it might cover.",
      question: "Talk together about the benefits and risks to privacy in each situation.",
      decide: "decide which situation people most need advice about.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "Is privacy still possible in the modern world?",
      ideas: ["technology companies", "governments", "our own choices"],
      partner: "Do people worry too much or too little about their privacy?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "Strictly speaking, I don't think the kind of privacy people took for granted a generation ago is possible any more. But privacy in a more limited and, perhaps, more meaningful sense is still achievable, provided we're clear about what we're trying to protect.\n\nTechnology companies are where most of the information goes. Every search, purchase and location is recorded, often in exchange for services we don't pay for. The problem isn't so much that data is collected as that it's combined and used in ways we never anticipated, and that the terms explaining this are designed to be agreed to rather than understood. Clearer rules about what can be combined and for how long it can be kept would make a real difference.\n\nGovernments raise a different concern. Some surveillance is legitimate, in investigating serious crime, for example, but it needs proper scrutiny. What worries me is not a single dramatic intrusion but the gradual expansion of monitoring, each step justified as reasonable, until people start to censor themselves without being told to. That chilling effect is hard to measure but very real.\n\nThen there's our own behaviour, which we tend to overlook. Many of us share a great deal voluntarily, including, sometimes, details about our children, who are in no position to consent. Privacy isn't only something others take from us; it's also something we give away with remarkable ease.\n\nSo, in short, privacy is still possible, but it no longer happens by default. It depends on sensible regulation, independent oversight and, not least, a little more discretion on our part.",
    },
    part4: [
      "Should governments be able to read citizens' private messages if it helps to prevent crime?",
      "Why do you think so many people accept intrusive terms and conditions so readily?",
      "How might attitudes to privacy differ between generations, and are those differences likely to last?",
    ],
    phrases: [
      "Strictly speaking, …",
      "provided we're clear about what we're trying to protect",
      "The problem isn't so much … as …",
      "designed to be agreed to rather than understood",
      "That chilling effect is hard to measure but very real.",
      "it no longer happens by default",
      "Isn't there a distinction between … and …?",
      "I'd go further than that: …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C2 Proficiency Part 1 (essay)",
        task: 2,
        prompt: "Read the two texts below on personal data.",
        texts: [
          {
            title: "Data that serves us",
            text: "Personal data, used responsibly, makes life better. Traffic apps reduce congestion because millions of drivers share their location; health services detect outbreaks earlier by analysing patterns in patient records; online shops show us products we actually want. Most people understand this exchange and accept it willingly. Rather than treating every collection of data as a threat, we should focus on preventing genuine abuses, such as theft or discrimination, while allowing the benefits to flow. Excessive caution would leave us with slower, less useful and more expensive services.",
          },
          {
            title: "The price we do not see",
            text: "The benefits of data collection are visible and immediate; the costs are hidden and deferred. Information gathered for one harmless purpose can later be combined with other records, sold or leaked, and used in ways no one agreed to. People cannot meaningfully consent to risks they cannot foresee, especially when the terms are deliberately obscure. Moreover, knowing that they are constantly observed changes how people behave, making them less willing to explore, question or disagree. Privacy is not merely a personal preference but a condition of a free society.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "Visible benefits, hidden costs", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["traffic, health, shopping; target abuses, not collection", "real benefits; 'willingly' is doubtful"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["combination and leaks; consent impossible; chilling effect", "more convincing; less on benefits"] },
          { role: "Own view", idea: "Limit purpose and retention", develop: [] },
        ],
        model:
          "The two texts agree that personal data has real value, but they differ sharply on whether its collection should be regarded as broadly beneficial or as a serious threat.\n\nThe first writer emphasises the practical advantages of data sharing, citing reduced traffic, earlier detection of disease and more relevant online shopping. Most users, it is claimed, knowingly accept this trade, and regulation should therefore target clear misuse, such as theft or discrimination, rather than collection in general, since excessive restriction would make services worse and more costly. The benefits described are undeniable; however, the assertion that people accept the exchange willingly is questionable when few read, let alone understand, the terms they agree to.\n\nThis is exactly where the second text concentrates its argument. Its author contends that, whereas the advantages of data collection are immediate, its dangers emerge later, when information is merged with other sources, sold or exposed. Genuine consent is therefore impossible, particularly when terms are made intentionally unclear. The text also argues that constant observation discourages people from questioning or dissenting, making privacy a foundation of democratic life. This seems to me the more penetrating analysis, although it gives little credit to the benefits the first text describes.\n\nIn my view, the most sensible response is neither to halt data collection nor to trust it blindly, but to limit the purposes for which data may be used and the length of time it may be kept. Data gathered to manage traffic should be used to manage traffic, and then deleted. Such rules would preserve most of the benefits while greatly reducing the hidden costs.",
        trap: "Near-synonyms carry different judgements: \"claims\" and \"asserts\" suggest doubt; \"shows\" and \"demonstrates\" accept the point. Choose the verb that matches your evaluation.",
      },
      {
        label: "Writing 2 · C2 Proficiency Part 2 (report)",
        task: 2,
        prompt:
          "Your college is planning to introduce a new app that students would use for attendance, library loans and payments. The college director has asked you to write a report on students' concerns about how their personal data would be used. Your report should outline the main concerns, assess how serious they are, and recommend measures that would make students more willing to use the app.\n\nWrite your report.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Introduction", idea: "Purpose and method", develop: ["survey and two focus groups"] },
          { role: "Concerns", idea: "Three", develop: ["location tracking, sharing with third parties, security"] },
          { role: "Assessment", idea: "How serious", develop: ["location most serious; sharing depends on contract"] },
          { role: "Recommendations", idea: "Concrete", develop: ["no location beyond check-in, plain-language notice, deletion, student rep"] },
        ],
        model:
          "Report on student concerns about the proposed college app\n\nIntroduction\nThis report outlines students' concerns regarding the personal data that would be collected by the proposed college app, assesses their seriousness and recommends measures to address them. It is based on an online survey completed by 268 students and on two focus-group discussions.\n\nMain concerns\nAlthough most students welcomed the convenience of combining attendance, library loans and payments in one place, three concerns were raised repeatedly. The most widespread, mentioned by over half of respondents, was that the app might track students' location continuously rather than only when they registered attendance. A second concern was that data might be shared with outside companies, for instance for advertising. Thirdly, a significant minority questioned whether payment details would be stored securely.\n\nAssessment\nThe concern about location tracking is, in my view, the most serious, since continuous monitoring would be disproportionate to the purpose of recording attendance and could make students feel under constant scrutiny. The risk of data sharing depends largely on the contract with the app's developer, which students have not been able to see. Fears about payment security are understandable but could be addressed relatively easily by using an established payment provider.\n\nRecommendations\nIt is recommended that the app should record location only at the moment of check-in and should not collect it at any other time. The college should publish a short, plain-language explanation of what data is collected, why and for how long it is kept, and should commit to deleting records when students leave. Furthermore, the contract with the developer should explicitly prohibit sharing data with third parties. Finally, a student representative should sit on the group overseeing the app.\n\nConclusion\nIf these measures are adopted and communicated clearly, students are likely to accept the app as a useful service rather than a form of surveillance.",
      },
      {
        label: "Writing 3 · Position statement",
        task: 2,
        prompt:
          "Your school or university is considering installing cameras in classrooms. Write a short position statement for the student council that states your position clearly, gives your main reason and sets out the conditions under which you would accept cameras in some rooms.",
        target: "130–160 words",
        plan: [
          { role: "Position", idea: "State what you accept and what you oppose", develop: ["accept: specialist rooms with genuine risks", "oppose: ordinary classrooms"] },
          { role: "Reason", idea: "One reason, precisely stated", develop: ["not deliberate misuse, but the effect on behaviour", "freedom to ask questions and make mistakes"] },
          { role: "Conditions", idea: "Three clear limits", develop: ["purpose: safety only", "storage: deleted after fourteen days", "access: head teacher only, every request logged"] },
        ],
        model:
          "Position statement: cameras in classrooms\n\nThe student council does not oppose cameras in specialist rooms such as laboratories, where expensive equipment and genuine safety risks justify limited recording. We do, however, oppose the installation of cameras in ordinary classrooms.\n\nOur concern is not that footage will be misused deliberately, but that permanent recording changes how students behave. A classroom works best when students feel free to ask questions, offer half-formed ideas and make mistakes. Continuous filming, however well intended, discourages exactly that.\n\nShould the school proceed in specialist rooms, we ask for three conditions. Recordings should be used solely for safety purposes, deleted automatically after fourteen days, and accessible only to the head teacher, with every request logged. On this basis, we would welcome the opportunity to help draft the school's policy.",
        trap: "A position statement is short, so every word must earn its place. State the position in the first two sentences, and make the conditions concrete (fourteen days, the head teacher only) rather than vague (\"for a short time\", \"by the right people\").",
      },
    ],
  },

  study: {
    grammar: [
      ["defining by contrast: less about X than about Y", "Privacy, in this sense, is less about secrecy than about discretion", "rejects the nearby word to fix the exact meaning of the chosen one"],
      ["connotation: the critical near-synonym", "Agreement obtained in such conditions is better described as acquiescence", "replaces a positive word (consent) with a more accurate, more critical one"],
      ["collocation: verb + noun + adjective phrase", "impose penalties proportionate to a company's turnover", "impose (not give) a penalty; proportionate to"],
      ["precise contrast in speech", "The problem isn't so much that data is collected as that it's combined and used in ways we never anticipated", "not so much X as Y: a natural spoken frame for separating two ideas that are easily confused"],
    ],
    vocab: [
      ["surveillance", "systematic, continuous watching of people"],
      ["scrutiny", "close, careful examination"],
      ["acquiescence", "accepting something without protest"],
      ["discretion", "careful judgement about what to reveal and when"],
      ["pseudonymous", "with names replaced, but still traceable"],
      ["chilling effect", "fear of being watched that stops legitimate actions"],
    ],
    phrases: [
      "rests on a misunderstanding",
      "exercising control over the timing and context",
      "refrain from raising a legitimate complaint",
      "switched on by default",
      "a routine cost of doing business",
      "set alarm bells ringing",
      "revoked any permission that wasn't strictly necessary",
      "genuine rather than nominal consent",
    ],
    sentences: [
      "Privacy, in this sense, is less about secrecy than about discretion.",
      "The real choice is not between privacy and progress.",
      "Privacy isn't only something others take from us; it's also something we give away with remarkable ease.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "By ticking the box, you agree [[to]] the terms and conditions.",
        "The penalty should be [[proportionate]] to the company's annual turnover.",
        "Removing the names made the data [[pseudonymous]], not anonymous.",
        "Health records are highly [[sensitive]] information.",
        "Fear of being watched can have a [[chilling]] effect on free discussion.",
        "Silence is not consent; at best, it is [[acquiescence]].",
      ],
    },
  ],

  vnTip:
    "Ở trình độ C2, điểm Lexical Resource đến từ từ CHÍNH XÁC, không phải từ hiếm. Mỗi tuần, chọn 3 cặp từ gần nghĩa (ví dụ monitor / surveillance, consent / acquiescence, sensitive / sensible), viết mỗi từ một câu của riêng bạn, rồi giải thích bằng tiếng Anh vì sao không thể đổi chỗ hai từ cho nhau. Chú ý luôn cả từ đi kèm: invade privacy, infringe a right, agree to the terms.",
};
