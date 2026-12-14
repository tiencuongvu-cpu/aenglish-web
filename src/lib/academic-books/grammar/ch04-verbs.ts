/** Grammar book, Chapter 4: Verbs. */
import type { LangChapterBody } from "../types";

export const VERBS: LangChapterBody = {
  kicker: "Part B · Parts of speech",
  intro: [
    "The verb is the centre of every clause, and English verbs carry far more grammar than Vietnamese ones: tense, aspect, person, number, voice and modality all show in the verb form. That is why verb errors are the most frequent accuracy problem in IELTS answers, and why controlling verb forms is the fastest way to raise a grammar score.",
    "G-06 explains tense and aspect and picks out the six forms you really need. G-07 applies them to Task 1 data, past events and predictions. G-08 covers modal verbs. G-09 covers the passive. G-10 covers verb patterns (-ing, to + verb, that-clauses). G-11 covers subject–verb agreement.",
  ],
  covers: [
    "Present simple, present perfect, past simple, past perfect, will / be expected to, and the continuous forms.",
    "Tenses for Task 1: past charts, present charts, projections and processes.",
    "Modal verbs for certainty, obligation and advice, and modal perfects.",
    "The passive: form, when to use it, and the passive in processes and maps.",
    "Verbs followed by -ing, to + verb, object + to + verb, and that-clauses.",
    "Agreement with long subjects, quantity phrases, each, every and none.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-06", "T1-08", "T1-10", "T1-11", "T1-20", "T1-80", "T1-90", "T1-92"] },
    { label: "Writing Task 2", codes: ["T2-02", "T2-03", "T2-05", "T2-07", "T2-08", "T2-09", "T2-10", "T2-21", "T2-32", "T2-61", "T2-91"] },
  ],
  units: [
    {
      code: "G-06",
      title: "Tense and aspect: the twelve forms and the six you really need",
      kicker: "Verbs · Writing and Speaking",
      topic: "Tense and aspect",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Choose the best form: **“Taking a gap year (became / has become / is becoming) fashionable, and some people believe all young people should do it.”**" },
            { k: "p", text: "Answer: **has become** (T2-02 · Model B). The change started in the past and is still true now, with no finished time mentioned: that is the job of the present perfect." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Tense** places an action in time (present or past; English uses will and other forms for the future). **Aspect** shows how the speaker sees it: **simple** (a fact or a complete action), **continuous** (in progress, temporary), **perfect** (connected to a later time) or **perfect continuous** (in progress up to a later time). Three times by four aspects gives twelve forms." },
            { k: "p", text: "Academic writing uses six of them for almost everything: present simple, present perfect, past simple, past perfect, will (and other future forms), and present continuous for current trends. Speaking adds the past continuous and present perfect continuous for stories and experiences." },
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
                ["Present simple", "Social media [[gives]] a voice to …", "General truths and arguments in Task 2."],
                ["Present continuous", "More people [[are moving]] to cities.", "A trend happening now."],
                ["Present perfect", "Taking a year off [[has become]] fashionable.", "Past to now; no finished time."],
                ["Past simple", "Output [[more than doubled]] from 40 to 96 TWh.", "Finished time: Task 1 past data, Part 2 stories."],
                ["Past perfect", "Services [[had already overtaken]] agriculture.", "Earlier than another past time."],
                ["will / be expected to", "Japan's figure [[is predicted to climb]] …", "Predictions and projections."],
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
                {
                  code: "T2-02",
                  where: "B",
                  quote: "Taking a year off between school and university has become fashionable, and some people believe that all young people should do it.",
                  mark: ["has become", "believe"],
                },
                {
                  code: "T1-11",
                  where: "A",
                  quote: "Overall, the proportion of older people has increased in all four countries and is expected to continue rising until 2060.",
                  mark: ["has increased", "is expected to continue rising"],
                  note: "Present perfect for change up to now; a passive reporting verb for the future.",
                },
                {
                  code: "T1-10",
                  where: "A",
                  quote: "Services had already overtaken agriculture between 1990 and 2000 and remained the largest sector for the rest of the period.",
                  mark: ["had already overtaken", "remained"],
                },
              ],
            },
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
                ["In 2010, sales have increased.", "In 2010, sales increased.", "Finished time + past simple."],
                ["I live in Hanoi for five years.", "I have lived in Hanoi for five years.", "for / since + present perfect."],
                ["Nowadays, people use phones more and more.", "Nowadays, people are using phones more and more.", "A changing trend: present continuous."],
                ["The number increase every year.", "The number increases every year.", "Third person singular -s."],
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
              id: "4.1",
              title: "Choose the tense",
              instr: "Put the verb in brackets into the best form.",
              items: [
                "Since 2015, the city (build) three new metro lines.",
                "In 1990, most people (work) in agriculture.",
                "By 2000, mobile phones already (overtake) landlines.",
                "Online shopping (grow) quickly at the moment.",
                "Children (learn) best through play.",
              ],
              answers: ["has built", "worked", "had already overtaken", "is growing", "learn"],
            },
          ],
        },
      ],
    },
    {
      code: "G-07",
      title: "Tenses for Task 1 data, past events and future predictions",
      kicker: "Verbs · Writing Task 1",
      topic: "Tenses for data",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "A line graph shows data from 2000 to 2050. What tenses will you need?" },
            { k: "p", text: "Answer: **past simple** for 2000 to the present year (rose, fell), **past perfect** if you mention a change that had happened before a later point (had overtaken), and **future forms** for the projection (is expected to reach, will have doubled). Never use the present perfect with a finished year." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Which tense for which chart?",
          body: [
            {
              k: "table",
              head: ["Task 1 type", "Main tense", "Example"],
              rows: [
                ["Past data (finished years)", "Past simple", "Output more than doubled."],
                ["One point before another past point", "Past perfect", "by which point it had overtaken coal"],
                ["Future projections", "is expected / predicted / projected to; will", "is projected to see the fastest growth"],
                ["No time given (a table or pie chart)", "Present simple", "Heating accounts for the majority."],
                ["Process diagram", "Present simple passive", "The cans are washed and melted."],
                ["Map: then and now", "Past simple passive + present perfect", "was replaced by …; has become …"],
                ["Introduction and overview", "Present simple (the chart shows)", "The graph illustrates …"],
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
                {
                  code: "T1-06",
                  where: "A",
                  quote: "Its output more than doubled from 40 TWh to a high of 96 TWh in 2015, by which point it had overtaken coal, although it then eased back to 80 TWh.",
                  mark: ["more than doubled", "had overtaken", "eased back"],
                },
                {
                  code: "T1-11",
                  where: "A",
                  quote: "Looking ahead, Japan's figure is predicted to climb to almost 38% by 2060, meaning that nearly two in five Japanese people will be 65 or older, and Italy's to reach 33.5%.",
                  mark: ["is predicted to climb", "will be"],
                },
                {
                  code: "T1-20",
                  where: "B",
                  quote: "As a result, computer science graduates had a higher employment rate in 2020 than engineering graduates, whereas ten years earlier they had been six points behind.",
                  mark: ["had a higher employment rate", "had been six points behind"],
                },
                {
                  code: "T1-92",
                  where: "A",
                  quote: "To the north of it, the two farm buildings beside the lane were also converted: the barns now house battery storage, while the farmhouse has become a visitor centre.",
                  mark: ["were also converted", "now house", "has become"],
                  note: "Map: past passive for the change, present for the result now.",
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T1-06 · Model A uses three tenses in one sentence: past simple (doubled), past perfect (had overtaken) and past simple again (eased back). Each tense is there because the meaning needs it, not to show off. Band 9 Task 1 reports move between tenses this precisely, so the reader always knows the order of events." },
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
                ["From 2000 to 2020, the figure has risen.", "From 2000 to 2020, the figure rose.", "Finished period: past simple."],
                ["In 2040, it will reaching 50%.", "In 2040, it is expected to reach 50%.", "Modal or be expected to + bare verb."],
                ["The chart showed (in the introduction)", "The chart shows", "The chart exists now."],
                ["The grain is wash.", "The grain is washed.", "Passive needs the past participle."],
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
              id: "4.2",
              title: "Task 1 tenses",
              instr: "Put the verb in brackets into the correct form.",
              items: [
                "Between 1990 and 2010, car ownership (triple).",
                "By 2010, wind power (overtake) coal.",
                "The figure (expect) to fall to 20% by 2050.",
                "After the leaves (dry), they (pack) into boxes. (process diagram)",
                "The old car park (replace) by a sports hall. (map)",
              ],
              answers: ["tripled", "had overtaken", "is expected", "are dried / are packed", "was replaced"],
            },
          ],
        },
      ],
    },
    {
      code: "G-08",
      title: "Modal verbs: certainty, obligation and advice",
      kicker: "Verbs · Writing Task 2 and Speaking",
      topic: "Modal verbs",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which sentence is the most careful? **A:** Online learning will replace schools. **B:** Online learning may replace some classes. **C:** Online learning must replace schools." },
            { k: "p", text: "B. A states a certain future; C states an obligation. B uses **may** and **some** to make a claim the writer can defend. Choosing the right modal is a key part of a Band 9 Task 2 position." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A modal verb (can, could, may, might, must, should, will, would, shall) adds the speaker's attitude: how sure they are, or how necessary something is. It is followed by a **bare infinitive** (should **ban**, not should to ban or should banning) and never takes -s." },
            { k: "p", text: "**Modal + have + past participle** looks back: should have acted (it was a good idea, but it did not happen), may have caused (a possible past cause), cannot have known (it is impossible that they knew)." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Meaning", "Modals", "Example"],
              rows: [
                ["Strong certainty", "will, must (deduction), cannot", "would almost certainly bring greater benefits"],
                ["Possibility", "may, might, could", "a child may feel that they are letting their parents down"],
                ["Obligation and necessity", "must, have to, need to", "a skill that must be practised"],
                ["Advice and recommendation", "should, ought to", "schools should stop setting written homework"],
                ["Ability and permission", "can, could, be able to", "can only make calls"],
                ["Hypothesis", "would, could, might", "would keep the most valuable skills"],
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
                { code: "T2-07", where: "B", quote: "It must be admitted that, for ordinary purposes, machine translation is already good enough.", mark: ["It must be admitted that"], note: "Modal + passive: a formal way to concede." },
                { code: "T2-08", where: "B", quote: "My main argument is that responsible use is a skill that must be practised.", mark: ["must be practised"] },
                {
                  code: "T2-03",
                  where: "B",
                  quote: "For them, helping with homework every night can be stressful, and a child who is struggling may feel that they are letting their parents down.",
                  mark: ["can be stressful", "may feel"],
                },
                {
                  code: "T2-61",
                  where: "A",
                  quote: "The same amount of public money, spent directly on hospitals, schools or public transport, would almost certainly bring greater and longer-lasting benefits to ordinary citizens.",
                  mark: ["would almost certainly bring"],
                },
                {
                  code: "T2-91",
                  where: "A",
                  quote: "This change is motivated mainly by concerns about health, the environment and animal welfare, and I believe it is likely to continue, although meat will probably remain part of most people's diets.",
                  mark: ["is likely to continue", "will probably remain"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T2-91 · Model A grades its predictions: the change “is likely to continue”, but meat “will probably remain” part of most diets. Band 9 writers treat modals and modal-like phrases as a scale and choose the exact point on it. Unit G-57 shows how to use this scale to state and hedge your position." },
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
                ["The government should to ban it.", "The government should ban it.", "Modal + bare verb."],
                ["People can saving money.", "People can save money.", "Modal + bare verb."],
                ["It musts be stopped.", "It must be stopped.", "Modals never take -s."],
                ["Everyone must use public transport. (as advice)", "More people should use public transport.", "must is too strong for advice."],
                ["They should have went earlier.", "They should have gone earlier.", "Modal perfect: have + past participle."],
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
              id: "4.3",
              title: "Modals",
              instr: "Choose the best modal for the meaning in brackets.",
              items: [
                "Governments (must / might) protect children from harmful adverts. (strong necessity)",
                "Robots (will / may) take over some jobs in hospitals. (possibility)",
                "Students (should / can) read for at least twenty minutes a day. (advice)",
                "The city (should have / must have) built the metro earlier. (criticism of the past)",
                "A ban (would / will) be difficult to enforce. (hypothetical)",
              ],
              answers: ["must", "may", "should", "should have", "would"],
            },
          ],
        },
      ],
    },
    {
      code: "G-09",
      title: "The passive: when and why to use it",
      kicker: "Verbs · Writing Task 1 and Task 2",
      topic: "The passive",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Make these process steps passive: **“Workers collect the cans. A lorry takes them to a plant. Machines wash them.”**" },
            { k: "p", text: "Answer: The cans **are collected** and **taken** by lorry to a recycling plant, where they **are washed**. The passive keeps the cans as the subject, so the reader follows the object through the process." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "The passive is **be + past participle**. The tense shows in be: is collected, was built, has been replaced, will be removed, must be stored, is being repaired." },
            { k: "p", text: "Use the passive when the **action or the object** matters more than who does it, when the doer is unknown or obvious, or to keep the same subject across several sentences. It is essential in process diagrams and maps, common in Task 2 (is often argued, must be practised) and natural in some spoken answers (I was born in …, it was built in …)." },
            { k: "p", text: "Intransitive verbs (rise, fall, happen, occur, disappear, die) have **no passive**: The price rose, not was risen." },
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
                ["Present simple passive", "the aluminium cans [[are washed]]", "Process diagrams."],
                ["Past simple passive", "a café [[was built]] to the east", "Maps and history."],
                ["Present perfect passive", "the road [[has been widened]]", "Map changes up to now."],
                ["Modal passive", "[[must be stored]] securely", "Task 2 obligations."],
                ["Passive reporting verb", "the figure [[is expected to]] rise", "Projections; views held by many people."],
                ["by + agent (only when useful)", "carried out [[by the beekeeper]]", "Name the doer only if it matters."],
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
                {
                  code: "T1-80",
                  where: "A",
                  quote: "The cans are then taken by lorry to a recycling plant, where any steel items are removed with magnets and the aluminium cans are washed.",
                  mark: ["are then taken", "are removed", "are washed"],
                },
                {
                  code: "T1-90",
                  where: "A",
                  quote: "The library in the centre of the campus was replaced by a larger learning centre, which extends further to the north and south than the old library did.",
                  mark: ["was replaced by"],
                },
                {
                  code: "T2-09",
                  where: "B",
                  quote: "History suggests that firm deadlines drive innovation; when cosmetic testing on animals was banned in Europe, companies developed alternative safety tests in order to keep selling their products.",
                  mark: ["was banned"],
                  note: "Task 2: the passive focuses on the ban, not on who made it.",
                },
              ],
            },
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
                ["The price was risen.", "The price rose.", "rise has no passive."],
                ["The cans are wash.", "The cans are washed.", "be + past participle."],
                ["The leaves dried and then they packed.", "The leaves are dried and then packed.", "Without be, it means the leaves packed something."],
                ["It was happened in 2010.", "It happened in 2010.", "happen has no passive."],
                ["Using the passive in every sentence of an essay", "Active for arguments, passive where the object matters", "Too many passives sound vague."],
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
              id: "4.4",
              title: "Active or passive",
              instr: "Put the verb in brackets into the correct active or passive form.",
              items: [
                "First, the tea leaves (pick) by hand.",
                "Unemployment (rise) sharply in 2009.",
                "A new hospital (build) in the north of the town since 2010.",
                "Nuclear waste must (store) for a very long time.",
                "The bridge (open) in 1998.",
              ],
              answers: ["are picked", "rose", "has been built", "be stored", "was opened"],
            },
          ],
        },
      ],
    },
    {
      code: "G-10",
      title: "Verb patterns: -ing, to + verb, that-clauses",
      kicker: "Verbs · Writing and Speaking",
      topic: "Verb patterns",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Correct the verb patterns: **“Smartphones allow children share their location. Parents should avoid to give phones too early, and experts suggest children to wait until fourteen.”**" },
            { k: "p", text: "Answer: allow children **to share**; avoid **giving**; experts suggest **that children wait** (or suggest waiting). Each verb controls the form of the verb after it." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "When one verb follows another, the first verb decides the pattern: **-ing** (avoid doing), **to + verb** (decide to do), **object + to + verb** (allow someone to do), **object + bare verb** (make / let someone do) or **that-clause** (suggest that …). There is no rule that predicts which verb takes which pattern; learn them in groups. Appendix B lists the common ones." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Pattern", "Common verbs", "Example"],
              rows: [
                ["verb + -ing", "avoid, consider, involve, stop, keep, risk, enjoy, suggest", "stop setting written homework"],
                ["verb + to + verb", "decide, aim, fail, tend, plan, refuse, manage, afford", "tend to work harder"],
                ["verb + object + to + verb", "allow, enable, encourage, force, require, persuade", "allows children to keep in touch"],
                ["verb + object + bare verb", "make, let, help (also help to)", "make people feel …"],
                ["verb + that-clause", "suggest, argue, claim, believe, show, recommend", "research suggests that drivers …"],
                ["verb + preposition + -ing", "focus on, rely on, prevent … from, succeed in", "prevent people from smoking"],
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
                {
                  code: "T2-08",
                  where: "B",
                  quote: "Smartphones allow children to share their location with their parents, use educational apps and stay in contact with family members who live far away.",
                  mark: ["allow children to share", "use", "stay"],
                  note: "One to covers three parallel verbs.",
                },
                {
                  code: "T2-03",
                  where: "A",
                  quote: "In conclusion, primary schools should stop setting written homework, which adds stress without much benefit, but they should continue to encourage a little reading for pleasure every day.",
                  mark: ["stop setting", "continue to encourage"],
                },
                {
                  code: "T2-32",
                  where: "A",
                  quote: "When children are regularly ranked against each other, those near the bottom often decide that they are simply 'not clever' and stop trying.",
                  mark: ["decide that", "stop trying"],
                },
                {
                  code: "T2-21",
                  where: "B",
                  quote: "Research on child development suggests that before this age most children cannot understand that an advert is trying to persuade them, so they believe its promises completely.",
                  mark: ["suggests that", "understand that", "is trying to persuade them"],
                },
              ],
            },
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
                ["allow people use", "allow people to use", "allow + object + to."],
                ["avoid to eat", "avoid eating", "avoid + -ing."],
                ["suggest him to go", "suggest that he go / suggest going", "suggest never takes object + to."],
                ["make people to feel", "make people feel", "make + object + bare verb."],
                ["prevent people smoke", "prevent people from smoking", "prevent … from + -ing."],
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
              id: "4.5",
              title: "Verb patterns",
              instr: "Put the verb in brackets into the correct form.",
              items: [
                "Many students cannot afford (live) in the city centre.",
                "Online courses enable people (study) at their own pace.",
                "Parents should consider (limit) screen time.",
                "Strict rules can prevent drivers from (speed).",
                "Long working hours make employees (feel) exhausted.",
              ],
              answers: ["to live", "to study", "limiting", "speeding", "feel"],
            },
          ],
        },
      ],
    },
    {
      code: "G-11",
      title: "Subject–verb agreement",
      kicker: "Verbs · Writing and Speaking",
      topic: "Agreement",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Find the subject of each sentence and choose the verb: **“A student who has many skills (appears / appear) on no exam paper.”** **“None of these skills (appears / appear) on a typical exam paper.”**" },
            { k: "p", text: "Answers: **A student** … appears; **None of these skills** appears (T2-05 · Model A). In formal writing, none takes a singular verb, although a plural verb is also common in everyday English." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "The verb agrees with the **head noun** of the subject, not with the noun nearest to it. In long academic subjects, the head noun is often far from the verb: **The cost** of the new metro lines **is** …; **The number** of students who study online **has** risen." },
            { k: "p", text: "Special cases: **each / every / either / neither + singular** (Every area was given …); **gerund subjects are singular** (Taking a year off has become …); **the majority of / a proportion of + noun**: agree with that noun (Unit G-03); **there is / there are**: agree with the noun after the verb." },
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
                ["Head noun + long modifier + verb", "[[The flow]] of plastic into the oceans [[is]] …", "Ignore the of-phrase."],
                ["Gerund subject + singular verb", "[[Taking]] a year off [[has become]] fashionable.", "An -ing subject is one activity."],
                ["every / each + singular noun + singular verb", "[[every area was]] given a new function", "Also not every test is …"],
                ["there + be + noun", "[[there are]] fewer jobs / [[there is]] less work", "Agrees with the noun after be."],
                ["A and B + plural verb", "Italy and Mexico [[followed]] …", "Two subjects joined by and."],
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
                {
                  code: "T2-05",
                  where: "A",
                  quote: "A student may be excellent at researching a topic over several weeks, designing an experiment or working in a team, yet none of these skills appears on a typical exam paper.",
                  mark: ["none of these skills appears"],
                },
                {
                  code: "T2-09",
                  where: "A",
                  quote: "Laboratory animals may experience pain, fear and long periods of confinement, and not every test is essential.",
                  mark: ["not every test is"],
                },
                {
                  code: "T2-10",
                  where: "B",
                  quote: "A ban will not stop all cheating, just as rules against plagiarism have never stopped it entirely, but it sets a clear standard and allows universities to take action when it is broken.",
                  mark: ["rules against plagiarism have", "it sets", "allows"],
                },
              ],
            },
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
                ["The quality of public services are poor.", "The quality of public services is poor.", "Head noun: quality."],
                ["Playing video games are harmful.", "Playing video games is harmful.", "Gerund subjects are singular."],
                ["There is many reasons.", "There are many reasons.", "Agree with reasons."],
                ["Every students have …", "Every student has …", "every + singular."],
                ["People who lives in cities …", "People who live in cities …", "who takes the number of people."],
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
              id: "4.6",
              title: "Agreement",
              instr: "Choose the correct verb.",
              items: [
                "The price of houses in big cities (has / have) doubled.",
                "Learning two languages (helps / help) children think flexibly.",
                "There (is / are) a number of reasons for this.",
                "Each of the four countries (shows / show) an upward trend.",
                "Students who (works / work) part-time often sleep less.",
              ],
              answers: ["has", "helps", "are", "shows", "work"],
            },
          ],
        },
      ],
    },
  ],
  review: [
    {
      k: "panel",
      tone: "try",
      title: "Chapter review",
      body: [
        {
          k: "exercise",
          id: "4.7",
          title: "Correct the report",
          instr: "There are eight verb errors. Rewrite the paragraph correctly.",
          lines: true,
          items: [
            "The graph show the number of cars in a city. From 2000 to 2020, the number of cars have increased from 2 to 5 million. In 2010, a new metro line has opened, and by 2015 bus use has fall. The figure expected to rising further, and the government should to build more lines.",
          ],
          answers: [
            "The graph shows the number of cars in a city. From 2000 to 2020, the number of cars increased from 2 to 5 million. In 2010, a new metro line opened, and by 2015 bus use had fallen. The figure is expected to rise further, and the government should build more lines.",
          ],
        },
      ],
    },
  ],
};
