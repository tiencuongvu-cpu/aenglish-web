/** Reading book, Chapter 15 exam practice: a full Passage 3 with 14 questions. */
import type { Block } from "../../types";
import { X } from "../../exam";

export const EXAM_15: Block[] = [
  {
    k: "panel",
    tone: "exam",
    title: "Exam practice",
    sub: "A full Passage 3: 14 questions, 20 minutes",
    body: [
      { k: "p", text: "A real Passage 3: about 950 words, abstract, and built on an argument with views the writer reports and views the writer holds. Use the R-22 method: map the argument first (claim, counter-claim, writer's position), then answer. Twenty minutes is tight, so leave the hardest question and come back." },
      {
        k: "passage",
        id: "Passage 15.4",
        title: "In defence of forgetting",
        sub: "Reading Passage 3",
        paras: [
          { text: "In 1885 the German psychologist Hermann Ebbinghaus published the results of an experiment he had carried out on himself. Over many months he learned lists of nonsense syllables, such as DAX or BOK, and measured how many he could still recall after intervals ranging from twenty minutes to a month. The result, now known as the forgetting curve, showed that most of what he learned was lost within the first day, after which forgetting slowed down considerably. Ebbinghaus's curve has been reproduced in countless studies since, and it has shaped the way that forgetting is generally understood: as a failure, a gradual leaking away of information that the brain was unable to hold on to." },
          { text: "This view is deeply rooted in everyday language. We speak of memories fading, of minds going blank, of holes in our memory, and we treat people with exceptional recall as having a gift that the rest of us lack. The comparison with computers, which store information perfectly until it is deliberately deleted, has made the human brain look even more unreliable. A computer that lost most of its files within a day would be returned to the shop." },
          { text: "Over the past two decades, however, a growing number of researchers have argued that this picture is not merely incomplete but fundamentally mistaken. Forgetting, they claim, is not something that happens to memory but something that memory does. The brain, on this account, actively removes information, and it does so because a memory system that kept everything would serve its owner badly. I find this argument largely convincing, though, as I shall explain, it has sometimes been pushed further than the evidence allows." },
          { text: "The first strand of evidence comes from people who forget too little. A small number of individuals, described in the scientific literature since the 1990s, can recall the events of almost every day of their adult lives in extraordinary detail: what they ate, what the weather was like, what was on the news. One might expect such a memory to be an advantage, yet many of these people report that it is a burden. Painful experiences return as vividly as they first occurred, and some describe difficulty in thinking about the present because the past keeps intruding. Interestingly, tests show that their ability to learn new facts, such as lists of words, is no better than average. What is exceptional is not their learning but the absence of ordinary forgetting." },
          { text: "The second strand comes from laboratory studies of the brain. Neuroscientists have identified processes that weaken the connections between neurons, and in animal experiments, blocking these processes can make memories last longer. That the brain should possess dedicated machinery for erasing information suggests that forgetting has been favoured, rather than merely tolerated, by evolution. Some researchers have also found that sleep, long thought to strengthen memories, plays an equally important role in pruning them, reducing the strength of connections that were formed during the day so that only the most significant remain." },
          { text: "Why would this be useful? The most persuasive answer is that the purpose of memory is not to preserve the past but to guide future behaviour. An animal that remembers where food was found last year is better off if it also forgets the places where food has since run out. In a changing world, outdated information is not harmless; it can lead to poor decisions. Forgetting the details of individual events may also allow the brain to extract general patterns. A child who remembered every dog she had ever seen as a separate individual would find it harder to form the general concept of a dog. Abstraction, in this sense, depends on the loss of detail." },
          { text: "It is here, however, that some advocates of the new view go too far. It has become fashionable to describe all forgetting as adaptive, as though every lost name and every missed appointment were the result of the brain's careful judgement. This cannot be right. The forgetting caused by brain injury or by diseases such as Alzheimer's serves no purpose for the person concerned, and even in healthy people, the brain's choices about what to keep are imperfect. Students who forget most of a course within weeks of an examination are not benefiting from efficient pruning; they are experiencing the consequences of learning that was too shallow in the first place. To say that forgetting can be useful is not to say that it always is." },
          { text: "What the research does suggest is that the question 'How can we stop forgetting?' is often the wrong one. Ebbinghaus himself discovered that information reviewed at increasing intervals was forgotten much more slowly, and this finding underlies the method of spaced repetition used by many language learners today. From the brain's point of view, information that is encountered repeatedly over a long period is information that is likely to be needed again. In other words, the most effective way to remember something may be to give the forgetting system good reasons to keep it." },
          { text: "None of this should make us complacent about our failures of memory. But it does suggest that the forgetting curve, far from being a record of the brain's weakness, may describe one of its most important skills: the ability to let go of what no longer matters. A perfect memory, it turns out, would be less a gift than a handicap." },
        ],
      },
      {
        k: "exam",
        id: "Exam 15",
        title: "In defence of forgetting",
        source: "Questions 27–40 are based on Reading Passage 15.4.",
        time: "20 minutes",
        groups: [
          {
            from: 27,
            to: 31,
            instr: X.mcq(),
            items: [
              { q: "What does the writer suggest about Ebbinghaus's forgetting curve in the first paragraph?", opts: ["It was based on too small a sample to be reliable.", "It has influenced how forgetting is usually interpreted.", "It has been challenged by more recent experiments.", "It showed that forgetting continues at a steady rate."] },
              { q: "The writer refers to computers in the second paragraph in order to", opts: ["explain why the human brain is better at storing information.", "show how the idea of memory as storage makes forgetting look like a fault.", "argue that people should rely on technology to remember facts.", "describe a method used to study human memory."] },
              { q: "What is surprising about people with exceptional memories of their own lives?", opts: ["They are unable to remember painful experiences.", "They learn new information unusually quickly.", "They are no better than others at ordinary learning tasks.", "They remember events from their early childhood."] },
              { q: "According to the fifth paragraph, why do some researchers believe forgetting has been favoured by evolution?", opts: ["because the brain has specific processes for removing memories", "because sleep makes memories stronger", "because animals remember more than humans do", "because memories fade more quickly with age"] },
              { q: "What is the writer's main purpose in the seventh paragraph?", opts: ["to reject the view that forgetting can be useful", "to explain how Alzheimer's disease affects memory", "to warn against applying a sound idea too widely", "to criticise students who study only for examinations"] },
            ],
            answers: [
              "**B** {{it has shaped the way that forgetting is generally understood}}. D is the opposite: {{after which forgetting slowed down considerably}}.",
              "**B** {{A computer that lost most of its files within a day would be returned to the shop}}: the comparison makes the brain {{look even more unreliable}}.",
              "**C** {{their ability to learn new facts, such as lists of words, is no better than average}}",
              "**A** {{That the brain should possess dedicated machinery for erasing information suggests that forgetting has been favoured}}. B is the old view of sleep, which the paragraph corrects.",
              "**C** {{some advocates of the new view go too far}} … {{To say that forgetting can be useful is not to say that it always is}}. A is too strong: the writer accepts the idea.",
            ],
          },
          {
            from: 32,
            to: 36,
            instr: X.ynng(3),
            items: [
              { q: "The new view of forgetting is correct in every respect." },
              { q: "Having an exceptional memory of one's own life can be a disadvantage." },
              { q: "Research on sleep and memory has been carried out mainly on animals." },
              { q: "Outdated information may cause harm if it is not forgotten." },
              { q: "Students who forget a course quickly usually studied it in the wrong way." },
            ],
            answers: [
              "**NO** {{I find this argument largely convincing, though}} … {{it has sometimes been pushed further than the evidence allows}}",
              "**YES** {{many of these people report that it is a burden}}; the writer accepts this, and concludes that {{A perfect memory, it turns out, would be less a gift than a handicap}}.",
              "**NOT GIVEN** The passage mentions {{animal experiments}} on blocking processes, but says nothing about who took part in sleep research.",
              "**YES** {{In a changing world, outdated information is not harmless; it can lead to poor decisions}}",
              "**YES** {{they are experiencing the consequences of learning that was too shallow in the first place}}",
            ],
          },
          {
            from: 37,
            to: 40,
            instr: X.endings("A–F"),
            items: [
              { q: "Forgetting the details of individual events" },
              { q: "Brain injury and disease" },
              { q: "Reviewing information at increasing intervals" },
              { q: "The forgetting curve" },
            ],
            box: {
              items: [
                "**A** cause a loss of memory that has no benefit.",
                "**B** may help the brain to form general ideas.",
                "**C** proves that human memory is weaker than a computer's.",
                "**D** signals to the brain that the information is worth keeping.",
                "**E** may reflect a valuable ability rather than a weakness.",
                "**F** makes painful experiences easier to forget.",
              ],
            },
            answers: [
              "**B** {{Forgetting the details of individual events may also allow the brain to extract general patterns}}",
              "**A** {{serves no purpose for the person concerned}}",
              "**D** {{information that is encountered repeatedly over a long period is information that is likely to be needed again}}",
              "**E** {{far from being a record of the brain's weakness, may describe one of its most important skills}}",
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
            "Map first: paragraphs 1–2 give the traditional view, 3 introduces the new view and the writer's position (largely convincing, but), 4–6 give evidence, 7 is the writer's limit, 8–9 conclude. Questions 27, 31 and 32 are answered by the map alone.",
            "Question 32: largely convincing is not every respect. Watch for qualifiers in the writer's own statements, not only in the questions.",
            "Question 34 is Not Given, not No: the passage reports animal experiments on one process and does not say who was studied in sleep research.",
            "Questions 37–40: endings C and F use words from the passage (computer, painful experiences) but neither matches anything the passage says about the four beginnings.",
          ] },
        ],
      },
    ],
  },
];
