/** Reading book, Chapter 11 exam practice: matching features and sentence endings, 13 questions. */
import type { Block } from "../../types";
import { X } from "../../exam";

export const EXAM_11: Block[] = [
  {
    k: "panel",
    tone: "exam",
    title: "Exam practice",
    sub: "A full Passage 2: 13 questions, 20 minutes",
    body: [
      { k: "p", text: "Passages with several researchers are where matching features appears. Before you answer, scan for every name and underline it, as R-13 shows: the people in this passage are fictional, as they are in many test passages, but their arguments are like those in real research on the subject." },
      {
        k: "passage",
        id: "Passage 11.4",
        title: "The puzzle of the yawn",
        sub: "Reading Passage 2",
        paras: [
          { text: "Almost every animal with a backbone yawns. Fish open their mouths wide in the same slow pattern as people, and so do birds, snakes and dogs. Human babies yawn before they are born, from about eleven weeks into pregnancy. A behaviour so widespread and so ancient must, most scientists assume, serve some purpose. Yet after more than a century of research there is still no agreement about what that purpose is. Most adults yawn several times a day, and a single yawn usually lasts around six seconds. Fish, birds and mammals all do it, and many people find that even reading about yawning makes them yawn." },
          { text: "The oldest explanation is that yawning increases the amount of oxygen in the blood. When we are tired or bored, the argument goes, we breathe less deeply, oxygen levels fall, and a deep yawn corrects the problem. This idea is still repeated in many popular books, but it was seriously weakened by a series of experiments in which volunteers breathed air containing either more or less oxygen than normal. Their rate of yawning did not change. As the physiologist Maria Lindqvist puts it, 'If yawning were about oxygen, giving people extra oxygen should have stopped them yawning. It did not, so we have to look elsewhere.'" },
          { text: "One alternative is that yawning cools the brain. Like a computer, the brain works best within a narrow range of temperatures, and the deep intake of air during a yawn, together with the stretching of the jaw, increases blood flow to the head and may carry heat away. Daniel Okafor, who has studied yawning in both humans and rats, found that people yawned more often in spring than in summer, and less when they held a cold pack against their foreheads. In his view, the evidence points clearly to temperature. 'When the air outside is as hot as the body, a yawn cannot cool anything,' he notes, 'and that is exactly when yawning becomes rare.'" },
          { text: "Not everyone is convinced. The neuroscientist Helen Marsh argues that the cooling theory explains when people yawn, but not why yawning happens at particular moments of the day, such as just after waking and just before sleep. She suggests that yawning helps the brain to move from one state to another, from sleep to waking or from rest to activity. 'Athletes often yawn before a race and musicians before a concert,' she observes. 'These are not people who are bored or tired. They are people about to change what they are doing.'" },
          { text: "The most famous feature of yawning, however, is that it spreads. Seeing, hearing or even reading about a yawn makes about half of all adults yawn too. Contagious yawning appears to be much rarer in animals, and has been recorded mainly in chimpanzees, dogs and a few other social species. For the psychologist Ravi Menon, this pattern is the key to the whole subject. He has found that people are more likely to catch a yawn from a family member than from a stranger, and that children do not begin to catch yawns until about the age of four, around the time they begin to understand what others are thinking. He therefore believes that contagious yawning is linked to empathy, the ability to share another person's feelings." },
          { text: "This interpretation, too, has been challenged. A large study led by Sophie Adeyemi tested more than three hundred adults and found that the tendency to catch yawns was strongly related to age, with older people catching them less often, but was only weakly related to scores on standard tests of empathy. Adeyemi does not reject Menon's idea completely. Instead she suggests that empathy may play some part, but that the main reason contagious yawning varies so much between individuals remains unknown." },
          { text: "It is possible that the search for a single purpose is itself a mistake. Behaviours that appeared early in evolution can acquire new functions as species change, so the yawn of a fish and the yawn of a person may share a pattern of movement without sharing a reason. If so, the question 'Why do we yawn?' may have several answers, each true for a different animal or a different moment, and researchers who defend only one theory may each be partly right. Until that is settled, yawning will remain one of the most familiar and least understood things that people do." },
        ],
      },
      {
        k: "exam",
        id: "Exam 11",
        title: "The puzzle of the yawn",
        source: "Questions 14–26 are based on Reading Passage 11.4.",
        time: "20 minutes",
        groups: [
          {
            from: 14,
            to: 18,
            instr: X.features("researchers", "A–E"),
            box: {
              title: "List of researchers",
              items: ["**A** Maria Lindqvist", "**B** Daniel Okafor", "**C** Helen Marsh", "**D** Ravi Menon", "**E** Sophie Adeyemi"],
            },
            items: [
              { q: "People yawn when they are preparing to start a different activity." },
              { q: "The results of an experiment rule out one popular explanation." },
              { q: "Age has a greater effect than personality on catching yawns." },
              { q: "Yawning is less frequent when its supposed effect is impossible." },
              { q: "Catching yawns is connected with how close people are to each other." },
            ],
            answers: [
              "**C** {{They are people about to change what they are doing}}",
              "**A** {{If yawning were about oxygen, giving people extra oxygen should have stopped them yawning}}",
              "**E** {{strongly related to age}} … {{only weakly related to scores on standard tests of empathy}}",
              "**B** {{When the air outside is as hot as the body, a yawn cannot cool anything}}",
              "**D** {{more likely to catch a yawn from a family member than from a stranger}}",
            ],
          },
          {
            from: 19,
            to: 22,
            instr: X.endings("A–G"),
            items: [
              { q: "The oxygen theory of yawning" },
              { q: "The brain-cooling theory" },
              { q: "Contagious yawning in animals" },
              { q: "The age at which children start to catch yawns" },
            ],
            box: {
              items: [
                "**A** has been observed mostly in species that live in groups.",
                "**B** is no longer mentioned in books for general readers.",
                "**C** fits the time when they develop an understanding of other people's minds.",
                "**D** is still widely repeated despite evidence against it.",
                "**E** does not account for the timing of yawns during the day.",
                "**F** is more common in fish than in mammals.",
                "**G** depends on how much empathy their parents show.",
              ],
            },
            answers: [
              "**D** {{This idea is still repeated in many popular books, but it was seriously weakened}}. B is the opposite.",
              "**E** {{the cooling theory explains when people yawn, but not why yawning happens at particular moments of the day}}",
              "**A** {{recorded mainly in chimpanzees, dogs and a few other social species}}: social species = species that live in groups.",
              "**C** {{around the time they begin to understand what others are thinking}}",
            ],
          },
          {
            from: 23,
            to: 26,
            instr: X.tfng(2),
            items: [
              { q: "Yawning has been observed in unborn human babies." },
              { q: "Okafor's research included animals as well as people." },
              { q: "Marsh has carried out experiments with athletes and musicians." },
              { q: "The writer thinks that yawning may serve different purposes in different situations." },
            ],
            answers: [
              "**TRUE** {{Human babies yawn before they are born}}",
              "**TRUE** {{who has studied yawning in both humans and rats}}",
              "**NOT GIVEN** Marsh {{observes}} that athletes and musicians yawn; there is no mention of experiments.",
              "**TRUE** {{the question 'Why do we yawn?' may have several answers, each true for a different animal or a different moment}}. In a TFNG task, the writer's view stated in the passage is information like any other.",
            ],
          },
        ],
      },
      {
        k: "panel",
        tone: "think",
        title: "After the test: where the marks went",
        body: [
          { k: "bullets", items: [
            "Matching features is a paraphrase test. Question 16's personality means scores on tests of empathy; question 18's how close people are means family member versus stranger.",
            "Sentence endings must fit both meaning and grammar. In Question 19, B and D both fit the grammar after The oxygen theory, but only D fits the meaning.",
            "Question 25 is Not Given because observes describes noticing, not testing. Reporting verbs (observes, argues, found, tested) carry exact meanings.",
          ] },
        ],
      },
    ],
  },
];
