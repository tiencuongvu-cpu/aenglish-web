import type { Task2Prompt } from "../types";

const OUTWEIGH =
  "'Do the advantages outweigh the disadvantages?' asks you to WEIGH, not just list. Explain one advantage and one disadvantage in depth, then say clearly which is greater and why.";

/** More Task 2 prompts added 25 Dec 2026 for mocks 91+ (original). */
export const TASK2_ADVANTAGES_D: Task2Prompt[] = [
  {
    id: "t2-advantages-19",
    task: 2,
    type: "advantages",
    topic: "health",
    title: "Seeing a doctor online",
    prompt:
      "In many countries, patients can now speak to a doctor by video call instead of visiting a clinic in person.\n\nDo the advantages of this development outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: saves travel time and cost, reaches rural and disabled patients, less waiting, no risk of catching infections in a waiting room, easier follow-up appointments.",
        "Disadvantages: no physical examination, risk of a missed diagnosis, older people and the poor may lack devices or skills, privacy and data security, weaker doctor–patient relationship.",
        "Decide. A strong position: advantages outweigh, IF video calls are used for suitable cases and patients can still see a doctor in person when needed.",
      ],
      thesis: "The advantages outweigh the disadvantages, because video consultations make healthcare far more accessible, as long as they support rather than replace face-to-face care.",
      paragraphs: [
        { role: "Introduction", idea: "Topic + position.", develop: [] },
        { role: "Body 1", idea: "Advantages: access, time, cost, infection risk, follow-ups.", develop: ["Example: a farmer two hours from the nearest hospital."] },
        { role: "Body 2", idea: "Disadvantages: no examination, digital divide, privacy; how each can be managed.", develop: [] },
        { role: "Conclusion", idea: "Weigh and restate.", develop: [] },
      ],
      language: ["video consultation", "remote areas", "physical examination", "misdiagnosis", "the digital divide", "follow-up appointments", "face-to-face care"],
    },
    samples: [
      {
        approach: "Advantages outweigh: access, with limits",
        text: `Over the past few years, it has become increasingly common for patients to consult a doctor through a video call rather than travelling to a clinic. Although this development has some genuine drawbacks, I believe its benefits are greater, because it makes medical advice available to many people who would otherwise struggle to receive it.

The most important advantage of online consultations is accessibility. For people living in remote rural areas, a visit to a specialist can mean a long and expensive journey, often requiring a whole day off work. A video call allows the same patient to receive advice in twenty minutes from home. The same is true for elderly or disabled people, for whom travelling is physically difficult, and for parents who would otherwise have to bring a sick child to a crowded waiting room. Online appointments can also reduce the spread of infections, since patients with colds or flu no longer sit next to vulnerable people. In addition, routine follow-up appointments, such as checking test results or adjusting a prescription, can be handled quickly without wasting the time of either the doctor or the patient.

Nevertheless, there are clear disadvantages. A doctor on a screen cannot listen to a patient's chest, feel a swollen stomach or notice subtle physical signs, so there is a real risk that serious conditions might be missed. Furthermore, not everyone has a reliable internet connection or the confidence to use video technology, and these are often the same older and poorer patients who need healthcare most. However, I would argue that these problems can be managed. Doctors can be trained to recognise when a patient must be seen in person, and clinics can continue to offer face-to-face appointments for those who prefer them.

In conclusion, while video consultations cannot replace every visit to a clinic, I believe their advantages outweigh their disadvantages. As long as they are used for suitable cases and alongside traditional care, they can make healthcare faster, cheaper and far more accessible.`,
        notes: {
          ta: "The position is clear from the introduction and maintained throughout. The main advantage (accessibility) is developed with specific examples, the disadvantages are taken seriously, and the essay explains how they can be managed, which makes the weighing convincing.",
          cc: "Each paragraph has a clear central idea. Progression is logical, from the strongest advantage to supporting ones, then to the disadvantages and a response to them. Cohesive devices ('The same is true for', 'Nevertheless', 'Furthermore', 'However, I would argue') are varied and natural.",
          lr: "Precise, topic-specific vocabulary used naturally: 'consult a doctor', 'genuine drawbacks', 'accessibility', 'remote rural areas', 'vulnerable people', 'adjusting a prescription', 'subtle physical signs', 'face-to-face appointments'. Collocations are accurate.",
          gra: "A wide range of structures used accurately: relative clauses ('for whom travelling is physically difficult'), participle phrases ('often requiring a whole day off work'), conditionals with 'otherwise', passives with modals ('can be handled', 'must be seen') and 'As long as' for a condition. Error-free.",
        },
        study: {
          grammar: [
            ["'for whom' in a relative clause", "elderly or disabled people, for whom travelling is physically difficult", "A formal relative clause after a preposition."],
            ["'otherwise' for an unreal result", "many people who would otherwise struggle to receive it", "Shows what would happen without this development."],
            ["'As long as' for a condition", "As long as they are used for suitable cases and alongside traditional care", "Means 'only if'."],
          ],
          vocab: [
            ["drawbacks", "disadvantages"],
            ["accessibility", "how easy something is to reach or use"],
            ["vulnerable", "easily harmed, for example by illness"],
            ["prescription", "a doctor's written order for medicine"],
            ["subtle", "small and not easy to notice"],
          ],
          phrases: ["consult a doctor", "genuine drawbacks", "remote rural areas", "face-to-face appointments"],
          idioms: [["a whole day off work", "a full day away from your job"]],
          sentences: ["Doctors can be trained to recognise when a patient must be seen in person, and clinics can continue to offer face-to-face appointments for those who prefer them."],
        },
      },
      {
        approach: "Advantages outweigh: efficiency for the whole system",
        text: `Thanks to faster internet connections and smartphones, many health services now allow patients to talk to a doctor by video instead of attending a clinic. In my view, the benefits of this change, both for individual patients and for overstretched health systems, clearly outweigh the risks.

From the patient's point of view, the convenience is obvious. Instead of taking time off work, travelling across a city and waiting for an hour to see a doctor for ten minutes, a person can join a call from their office or home at a fixed time. This is particularly valuable for people with long-term conditions such as diabetes, who need regular check-ups but whose condition can often be monitored by discussing their symptoms and readings. For health systems, the gains are equally significant. Doctors can see more patients in a day, hospitals can reduce pressure on their waiting rooms, and specialists in large cities can advise patients in small towns that have no specialist of their own.

The main argument against video consultations is that they may lower the quality of care. Some illnesses can only be diagnosed through a physical examination, and a doctor who relies on a camera might misjudge how ill a patient really is. There are also concerns about privacy, as sensitive medical conversations take place over the internet. These are serious points, but they apply mainly to particular cases rather than to online care as a whole. A sensible system would use video calls for initial advice and follow-ups, and invite patients to the clinic whenever an examination is needed. Similarly, privacy risks can be reduced through secure platforms and strict rules on how data is stored.

To sum up, although video consultations are not suitable for every situation, I am convinced that their advantages are greater than their disadvantages. Used wisely, they save time and money, extend expert care to people who previously had little access to it, and allow doctors to focus their in-person appointments on the patients who need them most.`,
        notes: {
          ta: "A fully developed response with a clear position. The advantages are explored at two levels (individual patients and the health system) with relevant examples, and the disadvantages are fairly presented and then answered, so the conclusion follows logically from the argument.",
          cc: "Very clear organisation: Body 1 moves from patients to health systems, and Body 2 states the objections before responding to them ('These are serious points, but…'). Referencing and linking ('This is particularly valuable', 'equally significant', 'Similarly', 'To sum up') are precise and unobtrusive.",
          lr: "Sophisticated and natural: 'overstretched health systems', 'long-term conditions', 'monitored', 'readings', 'misjudge', 'sensitive medical conversations', 'secure platforms', 'extend expert care', 'Used wisely'. There is no unnecessary repetition.",
          gra: "Wide range with full control: complex relative clauses ('who need regular check-ups but whose condition can often be monitored'), contrast with 'Instead of' + -ing, passives, a past participle clause at the start of a sentence ('Used wisely, they…') and accurate punctuation throughout. Error-free.",
        },
        study: {
          grammar: [
            ["'Instead of' + -ing", "Instead of taking time off work, travelling across a city and waiting for an hour", "Contrasts the old way with the new way."],
            ["Two relative clauses joined by 'but'", "who need regular check-ups but whose condition can often be monitored", "Packs two facts about the same people into one sentence."],
            ["Participle clause at the start of a sentence", "Used wisely, they save time and money", "Means 'If they are used wisely'."],
          ],
          vocab: [
            ["overstretched", "having too much work and not enough people or money"],
            ["monitored", "watched and checked over a period of time"],
            ["misjudge", "form a wrong opinion about something"],
            ["diagnosed", "identified as a particular illness"],
            ["convinced", "completely sure"],
          ],
          phrases: ["overstretched health systems", "long-term conditions", "secure platforms", "extend expert care"],
          sentences: ["These are serious points, but they apply mainly to particular cases rather than to online care as a whole."],
        },
      },
    ],
  },
];
