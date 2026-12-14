/** Grammar book, Chapter 15: Conditionals. */
import type { LangChapterBody } from "../types";

export const CONDITIONALS: LangChapterBody = {
  kicker: "Part D · Sentences",
  intro: [
    "Conditionals are the grammar of argument. Task 2 asks you to predict the effect of a policy (If fares were abolished, taxpayers would have to fund the entire cost), to set conditions on your agreement (provided that it is managed carefully) and to warn of consequences (Unless people work for longer, governments will be forced to …). Speaking Part 3 asks you to imagine and to speculate.",
    "G-36 covers the four main conditionals and mixed forms. G-37 covers the alternatives to if that Band 8 and 9 writers use to make their conditions precise: unless, provided that, as long as, otherwise, without, and inverted conditionals.",
  ],
  covers: [
    "Zero, first, second and third conditionals: form and meaning.",
    "Real or unreal: choosing first or second conditional in Task 2.",
    "Mixed conditionals: past condition, present result and the reverse.",
    "Unless, provided that, as long as, in case, even if.",
    "Implied conditions: otherwise, without, but for.",
    "Inverted conditionals: Were …, Should …, Had …",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-02", "T2-12", "T2-17", "T2-18", "T2-23", "T2-26", "T2-28", "T2-32", "T2-35", "T2-40", "T2-45", "T2-48", "T2-100"] },
    { label: "Speaking", codes: ["P1-36", "P1-40", "P2-04", "P2-09", "P2-16", "P2-24", "P2-34"] },
  ],
  units: [
    {
      code: "G-36",
      title: "The four conditionals and mixed conditionals",
      kicker: "Conditionals · Writing Task 2 and Speaking Part 3",
      topic: "Conditionals",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Why does one model use a first conditional and the other a second? **(a)** If millions of people **eat** less meat, fly less often and use public transport, the combined reduction in emissions **can** be significant. **(b)** If all zoos **were** closed, these breeding programmes **would** end." },
            { k: "p", text: "In (a), from T2-35 · Model B, the writer presents personal action as a real, possible situation. In (b), from T2-12 · Model A, the writer treats closing all zoos as an unlikely proposal and imagines its result. The choice of conditional shows how realistic the writer thinks the situation is." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Zero** (if + present, present): a general truth. **First** (if + present, will / can / may + verb): a real possibility in the future. **Second** (if + past, would / could / might + verb): an imagined or unlikely present or future. **Third** (if + had + -ed, would / could / might have + -ed): an imagined past that did not happen." },
            { k: "p", text: "In Task 2, use the **second conditional** to test a proposal from the question that you do not support or that has not happened (If fares were abolished, …). Use the **first conditional** for your own recommendations, which you present as realistic (If they do not find books that capture their interest, they may never …). With be, formal English uses **were** for all persons: if the money were redirected." },
            { k: "p", text: "**Mixed conditionals** cross time: past condition → present result (If I had studied medicine, I **would be** a doctor now); present condition → past result (If she **were** more careful, she **wouldn't have** lost it). They are a clear sign of control, but use them only when the meaning needs them." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Type", "If-clause", "Main clause", "Meaning"],
              rows: [
                ["Zero", "present", "present", "Always true"],
                ["First", "present", "will / can / may + verb", "Real future possibility"],
                ["Second", "past (were)", "would / could / might + verb", "Imagined present or future"],
                ["Third", "had + -ed", "would / could / might have + -ed", "Imagined past"],
                ["Mixed (past → now)", "had + -ed", "would + verb", "A past change, a present result"],
                ["Mixed (now → past)", "past", "would have + -ed", "A present fact, a past result"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "T2-48", where: "A", quote: "If fares were abolished, taxpayers would have to fund the entire cost, including people who never use public transport.", mark: ["If fares were abolished", "would have to fund"], note: "Second conditional with a passive: testing a proposal the writer opposes." },
                { code: "T2-12", where: "B", quote: "If the money spent on building and running zoos were redirected to anti-poaching patrols and protected areas, far more animals would benefit.", mark: ["were redirected", "would benefit"], note: "were for a singular subject in formal style." },
                { code: "T2-100", where: "B", quote: "If they do not find books that capture their interest at this stage, they may never develop the habit of reading independently.", mark: ["If they do not find", "may never develop"], note: "First conditional with may: a real risk, not a certainty." },
                { code: "T2-02", where: "A", quote: "If she does, she will start her degree with a strong sense of direction; if she does not, she will have avoided a costly mistake.", mark: ["If she does", "if she does not"], note: "Two first conditionals that cover both outcomes." },
                { code: "P2-04", where: "A", quote: "If I had to describe her in a few words, I'd say she's calm, honest and surprisingly funny.", mark: ["If I had to describe her in a few words, I'd say"], note: "Speaking: a second conditional as a polite frame." },
                { code: "P1-40", where: "Q4B", quote: "If classes were smaller, shy students like I was would get more chances to speak and ask questions.", mark: ["If classes were smaller", "would get"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In T2-02 · Model A the writer ends with two balanced first conditionals: “If she does, she will start her degree with a strong sense of direction; if she does not, she will have avoided a costly mistake.” The second result uses a future perfect, so the reader sees that even the failure case is a gain. The writer's position (a gap year is worth it) comes through the grammar, not a slogan." },
            { k: "p", text: "Band 9 writers also choose the right modal in the main clause: would (certain result), could (possible result), might (less likely), may (real risk), have to (obligation). At Band 6 and 7, will and would are used for everything, so every prediction sounds equally certain." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["If the government will ban cars, the air will be cleaner.", "If the government bans cars, the air will be cleaner.", "No will in the if-clause."],
                ["If zoos were closed, many species will die out.", "If zoos were closed, many species would die out.", "Second conditional: would."],
                ["If I would have more time, I would read more.", "If I had more time, I would read more.", "No would in the if-clause."],
                ["If I had studied harder, I would pass.", "If I had studied harder, I would have passed.", "Past result: would have + -ed."],
                ["If fares are abolished, … (for a proposal you reject)", "If fares were abolished, …", "Second conditional for an unlikely or rejected idea."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "15.1",
              title: "Conditionals",
              instr: "Put the verbs in brackets into the correct form.",
              items: [
                "If water (heat) to 100°C, it (boil).",
                "If the city (build) a metro line next year, traffic (fall).",
                "If all exams (be) abolished, teachers (have) no way to measure progress.",
                "If my parents (not move) to Hanoi in 2010, I (not meet) my best friend.",
                "If I (choose) economics at university, I (work) in a bank now.",
              ],
              answers: [
                "is heated, boils",
                "builds, will fall",
                "were, would have",
                "had not moved, would not have met",
                "had chosen, would be working",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "G-37",
      title: "Unless, provided that, otherwise, inverted conditionals",
      kicker: "Conditions · Writing Task 2",
      topic: "Conditionals",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Rewrite with the word in brackets: **“I agree with this proposal, but only if exceptions are made for people with disabilities.”** (provided that) · **“If people do not work for longer, governments will be forced to raise taxes.”** (unless)" },
            { k: "p", text: "Model versions: I agree with this proposal, **provided that exceptions are made** for people with disabilities and for essential vehicles (T2-26 · Model A); **Unless people work for longer**, governments will be forced either to raise taxes on younger workers or to reduce pensions (T2-17 · Model A)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Unless** = if … not: Unless people work for longer = If people do not work for longer. Do not add another not. **Provided that / providing / as long as / on condition that** = only if: they make your agreement conditional, which is one of the most useful moves in a Task 2 position. **Even if** = the result is the same whether or not the condition is true. **In case** = as a precaution against: unwilling to share ideas **in case** others benefit." },
            { k: "p", text: "**Implied conditions** have no if-clause: **otherwise** (if not), **without + noun** (if there were / had been no …), **but for** (formal). Traditions that they **might otherwise** have abandoned = that they might have abandoned if this attention did not exist." },
            { k: "p", text: "**Inverted conditionals** drop if and move the auxiliary to the front. They are formal and belong in Writing, not Part 1 Speaking: **Were** fares abolished, taxpayers would pay (= If fares were abolished). **Should** the plan fail, the council will review it (= If the plan fails, unlikely). **Had** the city invested earlier, the floods would have been less severe (= If the city had invested). Use at most one in an essay." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "formula",
              rows: [
                ["Unless + positive clause", "[[Unless people work for longer]], governments will …", "= if … not."],
                ["position, provided that + clause", "I agree, [[provided that it is managed carefully]]", "A condition on your opinion."],
                ["as long as + clause", "[[as long as children help to choose them]]", "Only if; slightly less formal."],
                ["… might otherwise + verb", "festivals that [[might otherwise disappear]]", "If this did not happen."],
                ["Without + noun, would / would have", "[[Without her]], I definitely would have turned back.", "Implied third conditional."],
                ["Were / Should / Had + subject …", "[[Were]] fares abolished, … / [[Had]] the city invested, …", "Inverted, formal."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "T2-17", where: "A", quote: "Unless people work for longer, governments will be forced either to raise taxes on younger workers or to reduce pensions, both of which would cause hardship.", mark: ["Unless people work for longer"] },
                { code: "T2-23", where: "A", quote: "In my view, although tourism can certainly distort local traditions, its overall effect is more positive than negative, provided that it is managed carefully.", mark: ["provided that it is managed carefully"], note: "A concession, a position and a condition in one thesis sentence." },
                { code: "T2-40", where: "B", quote: "In my opinion, regular organised activities are more beneficial, as long as children help to choose them.", mark: ["as long as children help to choose them"] },
                { code: "T2-45", where: "A", quote: "This global attention brings income, and it frequently encourages young people to value and continue traditions that they might otherwise have abandoned.", mark: ["might otherwise have abandoned"] },
                { code: "T2-32", where: "B", quote: "They argue that pupils who constantly compete for marks and prizes may become selfish, unwilling to share ideas in case others benefit, and anxious about failure.", mark: ["in case others benefit"] },
                { code: "P2-16", where: "B", quote: "Without her, I definitely would have turned back.", mark: ["Without her, I definitely would have turned back"], note: "Speaking: an implied third conditional sounds natural and concise." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T2-23 · Model A states a fully qualified position in one sentence: **although** tourism can distort traditions (concession), its overall effect is more positive than negative (position), **provided that** it is managed carefully (condition). The Band 9 descriptor for Task Response asks for a position that is fully developed and clear throughout; a conditional position like this is clearer than a flat “I agree”, because it shows exactly what the writer agrees with." },
            { k: "p", text: "Inverted conditionals are often taught as a Band 9 trick. They are correct and formal, but the models show that precision comes from choosing the right conjunction (unless, provided that, as long as, otherwise), not from rare word order. Use inversion once, where it fits, and never in Part 1 Speaking." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["Unless people don't work longer, taxes will rise.", "Unless people work longer, taxes will rise.", "unless already means if not."],
                ["Provided that it will be managed carefully, …", "Provided that it is managed carefully, …", "Present tense for the future, as with if."],
                ["Were the fares are abolished, …", "Were the fares abolished, …", "Inversion replaces if and the verb were."],
                ["Should the plan will fail, …", "Should the plan fail, …", "Base form after should."],
                ["In case it rains, the match will be cancelled.", "If it rains, the match will be cancelled.", "in case = as a precaution, not = if."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "15.2",
              title: "Alternatives to if",
              instr: "Rewrite using the word in brackets.",
              items: [
                "If students do not attend classes, they will fail. (unless)",
                "Online exams are fair, but only if they are supervised. (provided that)",
                "If the government had not helped, many firms would have closed. (without)",
                "If the policy were introduced, prices would rise. (Were)",
                "We need clear rules. If we do not have them, the system will be abused. (otherwise)",
              ],
              answers: [
                "Unless students attend classes, they will fail.",
                "Online exams are fair, provided that they are supervised.",
                "Without government help, many firms would have closed.",
                "Were the policy introduced, prices would rise.",
                "We need clear rules; otherwise, the system will be abused.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
  ],
};
