/** Vocabulary book, Chapter 2: Building word knowledge. */
import type { LangChapterBody } from "../types";

export const WORD_KNOWLEDGE: LangChapterBody = {
  kicker: "Part A · How words work",
  intro: [
    "Knowing a word means more than knowing its meaning in Vietnamese. To use a word at Band 7 or above you need to know its family (economy, economic, economical, economist), the words it normally goes with (strong demand, not big demand), and the grammar around it (responsible for, not responsible about).",
    "This chapter gives you a method for learning every new word in this way. Units V-03 and V-04 show how English builds words from roots, prefixes and suffixes, so one word you know becomes four. V-05 explains collocation, the single most important idea in this book. V-06 covers the prepositions that follow nouns, verbs and adjectives, a small area where many Band 6 errors happen.",
  ],
  covers: [
    "Word families: changing a word's class to paraphrase and to vary your sentences.",
    "The prefixes and suffixes that build most academic words, and what they mean.",
    "Collocation: the verbs, adjectives and adverbs that naturally go with key nouns.",
    "Dependent prepositions: impact on, access to, demand for, responsible for.",
    "A simple way to record new words so that you can use them, not only recognise them.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-09"] },
    { label: "Writing Task 2", codes: ["T2-01", "T2-02", "T2-06", "T2-08", "T2-13", "T2-14", "T2-15", "T2-17", "T2-19", "T2-25"] },
  ],
  units: [
    {
      code: "V-03",
      title: "Word families and word formation",
      kicker: "Word knowledge · Writing and Speaking",
      topic: "Word families",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Complete the table. Then check with the families below." },
            {
              k: "table",
              head: ["Noun", "Verb", "Adjective", "Adverb"],
              rows: [
                ["economy", "–", "__", "__"],
                ["__", "employ", "__", "–"],
                ["benefit", "__", "__", "–"],
                ["__", "__", "responsible", "__"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "Most useful academic words belong to a **family**: the same root with different endings for noun, verb, adjective and adverb. When you learn a word, learn its family, because examiners reward the ability to **change the word class** when you paraphrase." },
            { k: "p", text: "Be careful: members of a family can have **different meanings**. **economic** = about the economy; **economical** = saving money. **historic** = important in history; **historical** = about the past." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Word families you will use in almost every essay",
          body: [
            {
              k: "family",
              head: ["Noun", "Verb", "Adjective", "Adverb"],
              rows: [
                ["economy, economics, economist", "economise", "economic (of the economy), economical (cheap to run)", "economically"],
                ["employment, unemployment, employer, employee", "employ", "employed, unemployed, employable", "–"],
                ["benefit", "benefit (from)", "beneficial", "beneficially"],
                ["responsibility", "–", "responsible, irresponsible", "responsibly"],
                ["society", "socialise", "social, sociable", "socially"],
                ["health", "heal", "healthy, unhealthy, health (care)", "healthily"],
                ["competition, competitor", "compete", "competitive", "competitively"],
                ["development, developer", "develop", "developed, developing", "–"],
                ["significance", "signify", "significant, insignificant", "significantly"],
                ["dependence, dependency", "depend (on)", "dependent, independent", "independently"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          sub: "The same family in different classes",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T1-09",
                  where: "A",
                  quote: "The line graph compares the proportion of the labour force who were unemployed in Spain, the USA, Germany and Japan every two years from 2006 to 2018.",
                  mark: ["unemployed"],
                },
                {
                  code: "T1-09",
                  where: "B",
                  quote: "The graph shows how unemployment rates changed in four countries over a twelve-year period beginning in 2006.",
                  mark: ["unemployment rates"],
                  note: "The two models of the same task use **unemployed** (adjective) and **unemployment** (noun) in their first sentence. Changing the word class is how you avoid copying the question.",
                },
                {
                  code: "T2-02",
                  where: "A",
                  quote: "In conclusion, I agree that taking a year off before university can be highly beneficial, provided that it is used to gain experience and clarity rather than simply as a long holiday.",
                  mark: ["highly beneficial"],
                  note: "**beneficial** (adjective) with its natural adverb partner **highly**.",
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
                ["It is an economy problem.", "It is an economic problem.", "Use the adjective before a noun."],
                ["This car is very economic.", "This car is very economical.", "economical = cheap to run."],
                ["Exercise is benefit for health.", "Exercise is beneficial to health. / Exercise benefits health.", "benefit is a noun or verb, not an adjective."],
                ["Many young people are unemployment.", "Many young people are unemployed.", "Use the adjective after be."],
                ["Parents should be responsibility for their children.", "Parents should be responsible for their children.", "Adjective after be, with for."],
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
              id: "2.1",
              title: "Change the word class",
              instr: "Complete each sentence with the correct form of the word in brackets.",
              items: [
                "Tourism makes a __ contribution to the economy. (significance)",
                "Many graduates find it hard to get __ in their field. (employ)",
                "The new policy will __ low-income families. (beneficial)",
                "Online shops are more __ than small local stores. (compete)",
                "Children should learn to act __ from an early age. (responsible)",
                "Rapid __ has changed the city completely. (develop)",
              ],
              answers: ["significant", "employment", "benefit", "competitive", "responsibly", "development"],
            },
          ],
        },
      ],
    },
    {
      code: "V-04",
      title: "Prefixes and suffixes that build academic words",
      kicker: "Word knowledge · Writing and Speaking",
      topic: "Word formation",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "What do the parts in bold mean? **un**affordable · **over**crowded · **under**funded · **re**new**able** · **mis**understand · afford**able**" },
            { k: "p", text: "Answers: un = not; over = too much; under = too little; re = again; able = can be done; mis = wrongly." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Prefixes: the front of the word",
          body: [
            {
              k: "table",
              head: ["Prefix", "Meaning", "Examples for IELTS"],
              rows: [
                ["un-, in-, im-, ir-, il-", "not", "unhealthy, unaffordable, inadequate, impractical, irreversible, illegal"],
                ["dis-", "not; the opposite of", "disadvantage, disagree, disappear"],
                ["over- / under-", "too much / too little", "overcrowded, overpriced, underfunded, underestimate"],
                ["re-", "again", "recycle, renewable, reconsider, rebuild"],
                ["mis-", "wrongly", "misuse, misleading, misunderstand"],
                ["inter- / multi- / trans-", "between / many / across", "international, multinational, transport"],
                ["pre- / post-", "before / after", "pre-school, postgraduate"],
                ["self-", "by or for oneself", "self-employed, self-discipline, self-confidence"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Suffixes: the end of the word tells you its class",
          body: [
            {
              k: "table",
              head: ["Suffix", "Class", "Examples"],
              rows: [
                ["-tion, -sion, -ment, -ness, -ity, -ance, -ence", "noun (thing or idea)", "pollution, decision, development, awareness, inequality, performance, dependence"],
                ["-er, -or, -ist, -ee", "noun (person)", "employer, investor, economist, employee"],
                ["-ise / -ize, -en, -ify", "verb", "modernise, widen, simplify"],
                ["-al, -ive, -ous, -ful, -less, -able, -ic", "adjective", "environmental, effective, dangerous, harmful, homeless, affordable, economic"],
                ["-ly", "adverb", "rapidly, significantly, increasingly"],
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
                  code: "T2-15",
                  where: "B",
                  quote: "Most teenagers know that fruit and vegetables are healthier than crisps and fizzy drinks; the problem is that unhealthy food is cheaper, more heavily advertised and more easily available.",
                  mark: ["unhealthy", "heavily advertised", "easily available"],
                },
                {
                  code: "T2-17",
                  where: "B",
                  quote: "In effect, the policy would ask the poorest workers to pay the highest price for a problem they did not create, which seems deeply unfair.",
                  mark: ["deeply unfair"],
                  note: "**unfair** + the adverb **deeply**: a strong, natural judgement.",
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
                ["It is unpossible to stop.", "It is impossible to stop.", "im- before p, b, m."],
                ["The city is very overcrowd.", "The city is very overcrowded.", "Adjectives from verbs often end in -ed."],
                ["Many products are not recycle.", "Many products are not recyclable.", "-able = can be done."],
                ["Inequality is unfair and unjust and unacceptable.", "Inequality is deeply unfair.", "Three negatives add nothing; choose one precise word."],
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
              id: "2.2",
              title: "Add a prefix",
              instr: "Make the opposite or the new meaning with a prefix.",
              items: [
                "Housing in the capital has become __affordable for young families.",
                "Many rural schools are __funded and short of teachers.",
                "Some advertisements are __leading and should be banned.",
                "Climate damage may be __reversible if we wait too long.",
                "The old stadium will be __built for the Games.",
                "More people are __employed and work from home.",
              ],
              answers: ["un", "under", "mis", "ir", "re", "self-"],
            },
            {
              k: "exercise",
              id: "2.3",
              title: "Which class?",
              instr: "Write N (noun), V (verb), Adj or Adv for each word, using its suffix.",
              items: ["urbanisation", "widen", "affordable", "increasingly", "dependence", "simplify", "harmful", "investor"],
              answers: ["N", "V", "Adj", "Adv", "N", "V", "Adj", "N (person)"],
            },
          ],
        },
      ],
    },
    {
      code: "V-05",
      title: "Collocation: words that belong together",
      kicker: "Word knowledge · Writing and Speaking",
      topic: "Collocation",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which word sounds natural? **strong / big** coffee · **heavy / strong** rain · **make / do** a decision · **highly / strongly** beneficial · **commit / do** a crime" },
            { k: "p", text: "Answers: strong coffee, heavy rain, make a decision, highly beneficial, commit a crime. The other words have similar meanings, but English speakers do not put them together." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "A **collocation** is a pair or group of words that English speakers use together again and again. There is often no logical reason: we **make** a mistake but **do** homework. Translating word by word from Vietnamese is the main cause of unnatural collocation." },
            { k: "p", text: "The most useful types for IELTS are **verb + noun** (pose a threat), **adjective + noun** (a steep rise), **adverb + adjective** (highly beneficial) and **verb + adverb** (rise sharply)." },
          ],
        },
        {
          k: "panel",
          tone: "colloc",
          title: "Collocations worth learning first",
          body: [
            {
              k: "colloc",
              items: [
                { before: ["make", "reach", "take"], word: "a decision", after: ["about …", "to + verb"] },
                { before: ["play", "a key / vital"], word: "role", after: ["in + -ing / noun"] },
                { before: ["pose", "a serious", "face"], word: "threat", after: ["to …"] },
                { before: ["invest", "borrow", "rely"], word: "heavily", after: ["in / on …"] },
                { before: ["highly", "deeply", "widely"], word: "adjective", after: ["beneficial / unfair / seen as"] },
                { before: ["meet", "rising", "strong"], word: "demand", after: ["for …"] },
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
                  code: "T2-13",
                  where: "B",
                  quote: "In practice, countries that have invested heavily in renewables still keep coal or gas plants running as a backup, which undermines the aim of cutting emissions.",
                  mark: ["invested heavily in", "undermines the aim of", "cutting emissions"],
                  note: "Three collocations in one sentence: **invest heavily in**, **undermine an aim**, **cut emissions**.",
                },
                {
                  code: "T2-19",
                  where: "B",
                  quote: "Helping in the local community is widely seen as a valuable experience for young people, and some believe it should be made compulsory for all teenagers.",
                  mark: ["widely seen as", "made compulsory"],
                },
                {
                  code: "T2-24",
                  where: "B",
                  quote: "While I strongly support free entry for children, students and local residents, I believe it is reasonable for museums in popular tourist destinations to charge international visitors.",
                  mark: ["strongly support"],
                },
                {
                  code: "T2-25",
                  where: "A",
                  quote: "A top footballer can earn more in a week than a nurse earns in several years, and many people regard this as deeply unfair.",
                  mark: ["regard this as deeply unfair"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "How to record a new word",
          body: [
            { k: "p", text: "Never write a single word in your notebook. Write the word with its partners and a sentence you might use in the test:" },
            {
              k: "table",
              head: ["Word", "Partners", "My sentence"],
              rows: [
                ["threat", "pose a threat to; a serious / growing threat", "Plastic waste poses a serious threat to marine life."],
                ["demand", "rising / strong demand for; meet demand", "Demand for electricity is rising as cities grow."],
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
                ["Students should do a decision about their career early.", "Students should make a decision about their career early.", "make a decision."],
                ["The rain was very strong yesterday.", "The rain was very heavy yesterday.", "heavy rain, heavy traffic."],
                ["Fast food brings a big threat to health.", "Fast food poses a serious threat to health.", "pose a threat; serious threat."],
                ["Many people do research about this.", "Many people carry out / conduct research into this.", "carry out research into."],
                ["Prices increased strongly.", "Prices rose sharply / steeply.", "rise sharply; strong increase is possible as a noun phrase."],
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
              id: "2.4",
              title: "Choose the partner",
              instr: "Choose the natural collocation.",
              items: [
                "Teachers (play / do / make) a vital role in children's lives.",
                "Air pollution (gives / poses / brings) a threat to public health.",
                "The government has (invested / spent / put) heavily in railways.",
                "Unpaid internships are (highly / deeply / strongly) unfair to poorer students.",
                "Supply cannot (meet / reach / answer) the rising demand for housing.",
                "The police (did / carried out / made) an investigation into the crime.",
              ],
              answers: ["play", "poses", "invested", "deeply", "meet", "carried out"],
            },
          ],
        },
      ],
    },
    {
      code: "V-06",
      title: "Dependent prepositions: responsible for, impact on",
      kicker: "Word knowledge · Writing and Speaking",
      topic: "Prepositions",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Add the preposition: access __ education · the effect __ diet · demand __ electricity · responsible __ the damage · contribute __ the problem · depend __ tourism" },
            { k: "p", text: "Answers: to, on, for, for, to, on." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "Many nouns, verbs and adjectives are followed by a fixed preposition. The meaning of the preposition often does not help, so learn the word and its preposition together, as one unit." },
            { k: "p", text: "After a preposition, use a **noun** or an **-ing** form: responsible **for protecting**, not responsible for protect." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "The forty you will use most",
          body: [
            {
              k: "table",
              head: ["Preposition", "Nouns", "Verbs", "Adjectives"],
              rows: [
                ["on", "effect, impact, influence, pressure, reliance, emphasis, spending", "depend, rely, focus, spend money", "dependent, keen"],
                ["to", "access, approach, solution, threat, contribution", "contribute, lead, adapt, object", "harmful, beneficial, similar, essential"],
                ["for", "demand, need, reason, responsibility, support, respect", "pay, account, call", "responsible, suitable, necessary"],
                ["in", "increase, rise, fall, decline, interest, investment", "invest, result, specialise", "interested, involved"],
                ["of", "cause, lack, awareness, risk, number, proportion", "consist, approve, deprive", "aware, capable, typical"],
                ["with", "problem, contact, connection", "deal, cope, provide (sb with sth), compare", "familiar, satisfied"],
              ],
            },
            { k: "p", text: "Note: an **increase in** prices (the thing that changes) but an increase **of** 10% (the amount)." },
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
                { code: "T2-01", where: "A", quote: "The strongest reason to keep handwriting is its effect on early learning.", mark: ["effect on"] },
                { code: "T2-06", where: "A", quote: "School also gives access to specialist teachers and facilities.", mark: ["access to"] },
                { code: "T2-13", where: "B", quote: "Global demand for electricity is rising as populations grow and as cars and heating systems switch from fuel to electric power.", mark: ["demand for", "switch from fuel to electric power"] },
                {
                  code: "T2-14",
                  where: "A",
                  quote: "In conclusion, taxing unhealthy food can encourage better choices and fund useful programmes, but improving access to healthy food and education is a more effective and fairer way to improve public health.",
                  mark: ["access to"],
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
                ["Technology has a big impact to our lives.", "Technology has a big impact on our lives.", "impact on, effect on, influence on."],
                ["Many people do not have access with clean water.", "Many people do not have access to clean water.", "access to."],
                ["There is a high demand of housing.", "There is high demand for housing.", "demand for."],
                ["The rise of prices was 10%.", "The rise in prices was 10%. / Prices rose by 10%.", "rise in + thing; rise of / by + amount."],
                ["We should focus in education.", "We should focus on education.", "focus on."],
                ["Parents are responsible for teach their children.", "Parents are responsible for teaching their children.", "-ing after a preposition."],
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
              id: "2.5",
              title: "Complete with a preposition",
              instr: "Write the missing preposition.",
              items: [
                "Social media has a strong influence __ young people's opinions.",
                "The town's economy depends heavily __ tourism.",
                "There has been a sharp fall __ the number of smokers.",
                "Fast food contributes __ rising levels of obesity.",
                "Governments are responsible __ maintaining roads.",
                "Rural students often lack access __ good libraries.",
                "Many older people find it hard to cope __ new technology.",
                "Doctors are aware __ the risks of a sedentary lifestyle.",
              ],
              answers: ["on", "on", "in", "to", "for", "to", "with", "of"],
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
          id: "2.6",
          title: "Correct the errors",
          instr: "Each sentence has one error: word form, collocation or preposition. Correct it.",
          items: [
            "Unemployment has a serious effect to young people's mental health.",
            "Fewer jobs are available, so many graduates are unemployment.",
            "Parents should do a decision about screen time.",
            "There is a growing demand of renewable energy.",
            "Cycling is very benefit for the environment.",
            "The city has become overcrowd in the last decade.",
          ],
          answers: ["effect on", "unemployed", "make a decision", "demand for", "beneficial to / benefits", "overcrowded"],
        },
      ],
    },
  ],
};
