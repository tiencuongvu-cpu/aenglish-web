/** C2 Unit 9, "Privacy". Original material, written to the CEFR. All people, organisations and data are invented. */
import type { CourseUnit } from "../types";

export const C2_09: CourseUnit = {
  level: "C2",
  no: 9,
  code: "C2-09",
  title: "Privacy",
  theme: "Technology and rights",
  topic: "society",
  ielts: "Lexical Resource at Band 9: precise word choice and near-synonyms in speaking and writing; Reading: Yes / No / Not Given, headings and summary completion",
  goals: [
    "follow the line of argument in a dense position paper on privacy and identify the writers' views",
    "choose between near-synonyms such as monitoring, surveillance and scrutiny, or consent and acquiescence, with precision",
    "follow a formal debate on cameras in classrooms and record each speaker's exact position",
    "place the stress correctly in near-synonyms and in word families where the stress moves",
    "speak for two minutes about a time your privacy was not respected, with Band 9 lexical control",
    "write a Band 9 Task 1 report, a Task 2 essay and a short position statement",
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
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writers? Write YES if the statement agrees with the views of the writers, NO if the statement contradicts the views of the writers, or NOT GIVEN if it is impossible to say what the writers think about this.",
        items: [
          { q: "Privacy should be regarded as more than a matter of individual taste.", answer: "YES" },
          { q: "A company that says it is \"monitoring user experience\" is always describing its practices dishonestly.", answer: "NO" },
          { q: "Privacy policies should be limited to a single page by law.", answer: "NOT GIVEN" },
          { q: "Most people who keep information private do so because they have done something wrong.", answer: "NO" },
          { q: "Large technology companies handle personal data more carefully than small businesses do.", answer: "NOT GIVEN" },
          { q: "Fixed fines are an inadequate deterrent for large firms.", answer: "YES" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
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
        title: "IELTS Reading: Summary completion",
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
      ["discretion", "noun (uncountable)", "careful judgement about what to say, to whom and when", "Lan handled her colleague's news with great discretion and told nobody."],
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
      ["Technical meaning", "the names have been removed, but the people have not", "Some words have fixed meanings in a field: anonymous data cannot be traced to anyone; pseudonymous data can. At Band 9, use the term the expert would use."],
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
      "Châu": "female, Vietnamese, final-year law student, clear and confident",
      Daniel: "male, Australian, secondary school computer science teacher, relaxed but precise",
    },
    script: [
      ["Chair", "Good evening, and welcome to the final Thursday Debate of the term. The motion tonight is: This house believes that schools should not install cameras in classrooms. Speaking for the motion is Phạm Minh Châu, a final-year law student. Speaking against it is Daniel Reid, who teaches computer science at a secondary school in Đà Nẵng. Each speaker has three minutes. Châu, the floor is yours."],
      ["Châu", "Thank you. I want to begin with a single word: surveillance. Supporters of classroom cameras rarely use it. They say the cameras are there to monitor safety, or to support teachers. But a camera that records every lesson, every day, for an entire school year isn't monitoring anything in particular. It's surveillance, and we should call it by its name."],
      ["Châu", "Now, my opponent may tell you that the footage is hardly ever watched. I'd say that's precisely the problem. Students don't know when it's being watched, so they behave as if it always is. When cameras went into my old school, I asked around forty students about it. It was a small, informal survey, I admit. But more than two thirds said they asked fewer questions in class afterwards. Not because they were doing anything wrong, but because they didn't want to look foolish on a recording."],
      ["Châu", "My second point is consent. Parents are asked to sign a form at enrolment. But if your child needs a place at that school, what choice do you really have? That isn't consent; it's acquiescence. And the students themselves, the people who are actually being filmed, aren't asked at all."],
      ["Châu", "So, I'm not saying schools should ignore safety. Put cameras in the corridors and at the gates, by all means. But a classroom should be a place where young people can make mistakes without an audience. I urge you to support the motion."],
      ["Chair", "Thank you, Châu. Daniel?"],
      ["Daniel", "Thanks. Well, I actually agree with more of that than you might expect. Recording every lesson in every room would be intrusive, and I wouldn't defend it for a moment. But that's not what the motion says. It doesn't say schools shouldn't record everything. It says schools shouldn't install cameras in classrooms at all, and that's a much stronger claim."],
      ["Daniel", "Let me tell you how it works at my school. We've got cameras in four rooms: the two science labs, the computer room and the design workshop, where there's expensive equipment and, frankly, a few real safety risks. The footage is kept for fourteen days and then deleted automatically. Only the head teacher can request access, and every request is logged. In three years, it's been viewed exactly twice: once after a fire alarm and once when a laptop went missing."],
      ["Daniel", "And here's the point I'd really like you to consider. Cameras don't only protect property; they can protect people from false accusations. A colleague of mine was accused of shouting at a pupil. The recording showed, quite clearly, that it simply hadn't happened. Without it, a misunderstanding could have seriously damaged a good teacher's career."],
      ["Daniel", "So I'd put it like this: the problem isn't the camera, it's the rules around it. Limit the purpose, limit the storage, limit the access. Do that, and a camera in a lab is no more sinister than a smoke detector. I'd ask you to oppose the motion."],
      ["Chair", "Thank you both. Let me put one question to each of you. Châu, would you accept cameras in the labs, on the terms Daniel describes?"],
      ["Châu", "Honestly? In a lab, with a fourteen-day limit, I'd find it hard to object. But that's exactly my point. Daniel's school has strict rules. Most schools don't, and until rules like that are written into law, I'd rather the default were no cameras."],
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
          { q: "Why does Châu object to the word \"monitor\"?", options: ["It is too technical for most parents to understand.", "It makes continuous recording sound more limited than it is.", "It has a narrow legal meaning that does not apply to schools."], answer: 1 },
          { q: "According to Châu, why did students ask fewer questions?", options: ["They were afraid of being punished for bad behaviour.", "Teachers had less time for questions once lessons were recorded.", "They did not want to appear foolish on a recording."], answer: 2 },
          { q: "What is Daniel's main criticism of the motion?", options: ["It goes further than the problem requires.", "It ignores the cost of installing cameras.", "It was proposed by students rather than teachers."], answer: 0 },
          { q: "In which situation would Daniel change sides?", options: ["if a student's laptop went missing", "if parents refused to sign the consent form", "if recordings were used to evaluate teachers or punish minor offences"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Sentence completion",
        instruction: "Complete the sentences. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        items: [
          "Châu's informal survey at her old school involved around [[forty|40]] students.",
          "Parents are asked to sign a form at [[enrolment]].",
          "Châu would accept cameras in the corridors and at the [[gates]].",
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
    part1: [
      "Do you think people of your age care much about privacy?",
      "How much personal information do you usually share online?",
      "Have you ever changed the privacy settings on your phone? Why?",
      "Is there anything you would never post on social media?",
    ],
    card: {
      cue: "Describe a time when you felt your privacy was not respected.",
      points: ["what happened", "who was involved", "how you responded"],
      explain: "and explain what you learned from the experience.",
    },
    notes: [
      "3 yrs ago: language app, free trial",
      "asked for contacts + location, 'to improve experience'",
      "friends + old teacher got invitations in my name",
      "deleted app, asked company to erase data, checked all permissions",
      "lesson: consenting ≠ going along with it",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to talk about something fairly minor that nonetheless changed the way I use my phone. It happened about three years ago, when I downloaded a language-learning app that was offering a free trial. I was in a hurry, so when it asked for access to my contacts and my location, I just tapped \"allow\" without really thinking. The request was worded very reassuringly, something like \"to improve your learning experience\", which, in hindsight, should have set alarm bells ringing.\n\nA couple of days later, several friends and even one of my former teachers messaged me to ask why I'd invited them to join the app. I hadn't, of course, or at least not knowingly. The app had used my contact list to send out invitations in my name. Nobody was harmed, strictly speaking, but I felt genuinely embarrassed, and slightly violated, if that's not too strong a word. It wasn't that anything secret had been revealed; it was that someone else had decided who I would contact and what I would say to them.\n\nSo I responded on a few fronts. I deleted the app straight away, and I wrote to the company asking them to erase my data. To be fair to them, they did confirm within a week that they'd done so. Then I went through every app on my phone and revoked any permission that wasn't strictly necessary. A torch app, for instance, had access to my microphone, which is frankly absurd.\n\nWhat I took away from it, I think, is that there's a world of difference between consenting to something and merely going along with it. I'd technically agreed to everything, but I hadn't made an informed choice in any meaningful sense. These days I'm far more discerning: if an app asks for more than it could plausibly need, I simply don't install it.",
    },
    part3: [
      "Should governments be able to read citizens' private messages if it helps to prevent crime?",
      "Why do you think so many people accept intrusive terms and conditions so readily?",
      "How might attitudes to privacy differ between generations, and are those differences likely to last?",
    ],
    phrases: [
      "There's a world of difference between … and …",
      "…, if that's not too strong a word.",
      "… in any meaningful sense.",
      "Strictly speaking, …",
      "In hindsight, …",
      "It wasn't that …; it was that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the percentage of smartphone users in four age groups in Eastport, a large coastal city, who took four different steps to protect their privacy in the previous twelve months (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Privacy actions taken in the previous 12 months, Eastport (% of smartphone users)",
          head: ["Action", "18–24", "25–39", "40–59", "60+"],
          rows: [
            ["Changed privacy settings", "68", "57", "41", "22"],
            ["Refused an app permission", "74", "63", "45", "19"],
            ["Read a privacy policy in full", "6", "9", "12", "15"],
            ["Used a password manager", "39", "48", "27", "8"],
          ],
        },
        target: "170–200 words (Band 9 selection and precise vocabulary)",
        plan: [
          { role: "Intro", idea: "Paraphrase the table precisely", develop: ["proportion of smartphone users … took four steps to protect their privacy", "over a twelve-month period"] },
          { role: "Overview", idea: "The general pattern and the one exception", develop: ["three actions fall markedly with age", "reading a policy in full: rare everywhere, but rises with age"] },
          { role: "Body 1", idea: "The two actions that decline steadily", develop: ["refusing permissions: highest in every group except 60+ (74, 63, 45, 19)", "changing settings: 68 → 22"] },
          { role: "Body 2", idea: "The different profiles", develop: ["password managers peak at 25–39 (48%)", "reading policies: 6% → 15%, still fewer than one in six"] },
        ],
        model:
          "The table compares the proportion of smartphone users in four age groups in Eastport who took four different steps to protect their privacy over a twelve-month period.\n\nOverall, younger users were considerably more active in managing their privacy, with participation in three of the four actions falling markedly with age. The exception was reading a privacy policy in full, which was rare in every group but slightly more common among older users.\n\nRefusing an app permission was the most common action in every age group except the oldest, reported by 74% of 18–24-year-olds and 63% of those aged 25–39. The figure dropped to 45% in the 40–59 group and to just 19% among the over-60s. Changing privacy settings followed a similar pattern, declining steadily from 68% to 22%.\n\nPassword managers showed a different profile, peaking at 48% in the 25–39 group, against 39% of the youngest users, before falling to 27% and then to a mere 8% among those aged 60 and above.\n\nBy contrast, the proportion who had read a privacy policy in full rose gradually with age, from 6% to 15%, although even the highest figure represented fewer than one user in six.",
        trap: "Choose verbs and adjectives that fit the size of each change: \"declined steadily\" for 68 → 57 → 41 → 22, \"rose gradually\" for 6 → 15, \"a mere 8%\" for the lowest figure. Imprecise words such as \"big\" or \"a lot\" cost marks for Lexical Resource even when the numbers are right.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion)",
        task: 2,
        prompt:
          "Some people argue that the benefits of collecting personal data, such as better public services and more convenient products, outweigh the risks to individual privacy. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–330 words",
        plan: [
          { role: "Introduction", idea: "Paraphrase the claim; give a qualified position", develop: ["some benefits substantial", "but the argument rests on a false choice; risks underestimated"] },
          { role: "Body 1", idea: "Where the case for data is strongest", develop: ["clear purpose, tangible public benefit", "traffic data, aggregated health records"] },
          { role: "Body 2", idea: "Why commercial collection is different", develop: ["harvested, retained indefinitely, combined into profiles", "shift of power; pressure to modify behaviour"] },
          { role: "Body 3 and conclusion", idea: "Benefits and risks need not be traded", develop: ["limits on purpose and retention; genuine consent", "benefits real but conditional"] },
        ],
        model:
          "It is often claimed that the advantages of large-scale data collection, from more responsive public services to products tailored to individual needs, justify the loss of privacy that accompanies them. While I accept that some of these benefits are substantial, I believe the argument rests on a false choice, and that the risks are routinely underestimated.\n\nThe case for data collection is strongest where the purpose is clear and the public benefit tangible. Anonymised traffic data, for instance, allows city planners to time signals more efficiently, and aggregated health records can reveal the early spread of an infectious disease. In such cases, the information gathered is limited, its use is transparent, and the advantage accrues to society as a whole rather than to a single company.\n\nMuch commercial data collection, however, bears little resemblance to this model. Information is frequently harvested far beyond what a service requires, retained indefinitely and combined with other sources to build detailed profiles of individuals. The harm here is seldom immediate or visible. It lies in the gradual shift of power from citizens to organisations that know a great deal about them, and in the subtle pressure people feel to modify their behaviour when they suspect they are being observed. Convenience is a weak justification for such an imbalance: a slightly better product recommendation hardly compensates for the possibility that one's medical or financial history might be inferred and sold.\n\nThe more persuasive position, in my view, is that benefits and risks need not be traded against each other. Strict limits on purpose and retention, combined with genuine rather than nominal consent, would preserve most of the advantages while removing the gravest dangers.\n\nIn conclusion, the benefits of data collection are real but conditional. Without robust safeguards, they do not outweigh the risks; with them, the question largely ceases to arise.",
        trap: "Band 9 Lexical Resource is not about rare words. It is about the exact word: \"harvested\" rather than \"taken\", \"retained indefinitely\" rather than \"kept for a long time\", \"genuine rather than nominal consent\". If a simpler word is more precise, use the simpler word.",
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
      ["precise contrast in speech", "there's a world of difference between consenting to something and merely going along with it", "a natural spoken frame for separating two near-synonyms"],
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
      "I'd technically agreed to everything, but I hadn't made an informed choice in any meaningful sense.",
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
