/** B2 Unit 12, "Money matters". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_12: CourseUnit = {
  level: "B2",
  no: 12,
  code: "B2-12",
  title: "Money matters",
  theme: "Economy",
  topic: "work",
  ielts: "B2 First Writing: essay and email; B2 First Speaking: long turn and collaborative task",
  goals: [
    "read an economics article about digital payment and match ideas to the people who expressed them",
    "use noun phrases and nominalisation (the rapid growth of …) and hedge claims with may, tend to and is likely to",
    "follow a short lecture on how inflation is measured and complete notes",
    "stress words in the same family correctly: economy, economic, economist",
    "compare photographs of people dealing with money, and discuss with a partner how young people can manage money better (B2 First Speaking)",
    "write a B2 First essay on teaching money management in schools and an email giving a friend advice on saving",
  ],

  warmup: {
    intro: "Work in pairs. Think about the last three things you paid for.",
    questions: [
      "Did you pay in cash, by card or with a phone app?",
      "Do you think you spend more when you pay with a phone? Why or why not?",
      "Who taught you how to manage money: your family, your school or nobody?",
    ],
  },

  reading: {
    title: "The price of convenience",
    lead: "Paying by phone is fast, clean and easy. Economists are now asking whether it is also changing how much we spend.",
    paras: [
      "Ten years ago, buying a bowl of phở in Hà Nội meant counting out notes and waiting for change. Today, at many street stalls, it means pointing a phone at a QR code. The rapid growth of digital payment has been one of the most visible changes in Vietnam's economy, and few customers would choose to go back. Yet a number of economists believe that this convenience may come at a price, and that the price is paid not at the counter but at the end of the month.",
      "The idea behind their concern is sometimes called \"the pain of paying\". When people hand over cash, they see and feel their money leaving them, and this experience appears to act as a natural brake on spending. A card or a phone removes most of that feeling. The payment becomes a quick tap or scan, and the loss is recorded only as a number on a screen. According to Professor Anna Berg, a behavioural economist, \"The less a payment feels like a loss, the more likely we are to make it.\"",
      "Several studies seem to support this view, although the evidence is not entirely consistent. In one experiment carried out by Dr Lê Hoàng Nam and his team at a university in Hồ Chí Minh City, 400 students were each given the same amount of money to spend in a campus shop, either as cash or on a payment app. On average, those using the app spent around 18% more, and they were noticeably less accurate when asked afterwards how much they had spent. Dr Nam is careful not to exaggerate the findings. \"Students are not typical consumers,\" he points out, \"so we should be cautious about applying these results to the whole population.\"",
      "Other researchers argue that the effect tends to weaken over time. When people first switch to digital payment, their spending may rise, but after a few months many of them seem to adjust. Some even end up spending less, because banking apps make it easier to check their balance and track spending by category. In this view, the problem is not the technology itself but the lack of attention we pay to it.",
      "The consequences go beyond individual budgets. Higher consumer spending can, to some extent, support economic growth, since one person's purchase is another person's income. However, a steady increase in household debt is likely to reduce families' ability to cope with unexpected costs such as illness or the loss of a job. For this reason, some economists suggest that the spread of digital payment should be accompanied by better financial education, particularly for young people who have never had to manage a wallet full of cash.",
      "That is the approach taken by Trần Mai Phương, who teaches personal finance courses for school leavers in Đà Nẵng. She does not encourage her students to give up their phones. Instead, she asks them to set a weekly spending limit in their app and to review every payment on Sunday evening. \"The aim is not to bring back the pain of paying,\" she explains, \"but to bring back awareness. Once students can see where their money goes, most of them make better decisions without being told.\"",
      "It would probably be a mistake, then, to blame digital payment for every financial problem. The evidence suggests that it makes spending easier, and perhaps slightly more likely, but it also offers tools that cash never could. Whether people use those tools may matter more than the method of payment itself. As Professor Berg puts it, \"Technology changes how money moves. It is still up to us to decide where it goes.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Reading skills: Matching features",
        instruction: "Look at the following statements and the list of people. Match each statement with the correct person, A, B or C.",
        items: [
          { q: "1. warns that research results should not be applied too widely", options: ["Professor Anna Berg", "Dr Lê Hoàng Nam", "Trần Mai Phương"], answer: 1 },
          { q: "2. believes that people pay more easily when paying does not feel like losing something", options: ["Professor Anna Berg", "Dr Lê Hoàng Nam", "Trần Mai Phương"], answer: 0 },
          { q: "3. asks young people to look at their spending regularly", options: ["Professor Anna Berg", "Dr Lê Hoàng Nam", "Trần Mai Phương"], answer: 2 },
          { q: "4. says that people, not technology, decide how their money is used", options: ["Professor Anna Berg", "Dr Lê Hoàng Nam", "Trần Mai Phương"], answer: 0 },
        ],
      },
      {
        kind: "match",
        title: "B2 First Reading Part 7: Multiple matching",
        instruction: "For questions 1–6, choose from the paragraphs (A–G). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        items: [
          {
            q: "In which paragraph does the writer explain why paying with cash may limit spending?",
            answer: 1,
          },
          {
            q: "describe an experiment in which people spent money in two different ways?",
            answer: 2,
          },
          {
            q: "suggest that people may change their spending habits after a few months?",
            answer: 3,
          },
          {
            q: "consider the effect of spending on the economy as a whole?",
            answer: 4,
          },
          {
            q: "describe a teacher's practical advice to young people?",
            answer: 5,
          },
          {
            q: "conclude that how people use technology matters more than the technology itself?",
            answer: 6,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Handing over cash seems to act as a natural [[brake]] on spending.",
          "In Dr Nam's study, students who paid by app spent about [[18%|18 per cent]] more.",
          "A steady rise in household [[debt]] may make it harder for families to deal with unexpected costs.",
          "Ms Phương asks her students to set a weekly [[spending limit]] in their payment app.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["convenience", "noun", "the quality of being easy and saving time", "We pay a little more at the corner shop for the convenience."],
      ["consumer", "noun", "a person who buys goods or services", "Consumers are becoming more careful about plastic packaging."],
      ["purchase", "noun / verb", "something you buy; to buy (formal)", "The purchase of a new laptop took most of her savings."],
      ["income", "noun", "money that you earn or receive regularly", "Rent takes almost half of his monthly income."],
      ["budget", "noun", "a plan of how much money you can spend", "We have a budget of two million đồng for the class trip."],
      ["debt", "noun", "money that you owe to someone", "It took my cousin three years to pay off his debt."],
      ["balance", "noun", "the amount of money in a bank account", "Check your balance before you buy anything expensive."],
      ["track", "verb", "to follow and record something over time", "This app helps you track how much water you drink."],
      ["cautious", "adj", "careful to avoid risks", "Investors are cautious when prices change quickly."],
      ["consistent", "adj", "staying the same; agreeing with other results", "Her exam results have been consistent all year."],
      ["consequence", "noun", "a result, often a bad one", "One consequence of the storm was a rise in vegetable prices."],
      ["accompany", "verb", "to happen or go together with something", "New rules should be accompanied by clear explanations."],
      ["awareness", "noun", "knowing about something and understanding it", "The campaign raised awareness of online scams."],
      ["financial", "adj", "connected with money", "The company is in financial difficulty."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "If you want to save money, start by writing a monthly [[budget]].",
          "Online shopping is popular because of its [[convenience]]: you can buy anything at midnight.",
          "Be [[cautious]] about lending money to people you have only met online.",
          "The rise in rents is a direct [[consequence]] of the shortage of flats.",
          "He uses a spreadsheet to [[track]] every đồng he spends.",
          "Many students leave university with large [[debts]].",
        ],
      },
    ],
  },

  grammar: {
    title: "Noun phrases and nominalisation; hedging",
    notice:
      "Find these phrases in the text. Which verb or adjective is hidden inside each noun phrase? The rapid growth of digital payment … / a steady increase in household debt … / the lack of attention we pay to it. Then find three words or phrases the writer uses to avoid sounding too certain: appears to …, tends to …, is likely to …",
    rules: [
      ["Nominalisation: verb or adjective → noun", "The rapid growth of digital payment has been one of the most visible changes in Vietnam's economy", "Digital payment has grown rapidly → the rapid growth of digital payment. Academic writing often turns actions into nouns, so one sentence can carry more information."],
      ["Noun phrase: adjective + noun + in / of + noun", "a steady increase in household debt is likely to reduce families' ability to cope with unexpected costs", "Build up the noun with an adjective before it and a phrase after it. Remember: an increase / a rise / a fall IN something."],
      ["Hedging with modals: may, might, could", "a number of economists believe that this convenience may come at a price", "Shows that a claim is possible, not certain. Use it when the evidence is limited."],
      ["Hedging verbs: appear to, seem to, tend to", "this experience appears to act as a natural brake on spending", "Softer than \"acts\". tend to = usually, but not always."],
      ["Hedging phrases: is likely to, to some extent, probably, perhaps", "Higher consumer spending can, to some extent, support economic growth", "Limits how far a claim is true. Strong writers hedge where it matters, not in every sentence."],
    ],
    signals: {
      head: ["Verb / adjective", "Noun", "Noun phrase"],
      rows: [
        ["grow", "growth", "the rapid growth of digital payment"],
        ["increase / rise", "an increase / a rise", "a steady increase in household debt"],
        ["decide", "decision", "the decision to raise interest rates"],
        ["spend", "spending", "higher consumer spending"],
        ["able", "ability", "families' ability to cope"],
        ["aware", "awareness", "awareness of where money goes"],
      ],
    },
    vn: "Bài viết IELTS của người Việt hay dùng câu khẳng định tuyệt đối (\"will definitely\", \"everyone\", \"always\"). Giám khảo đánh giá cao cách nói thận trọng: may, tend to, is likely to, many (thay cho all). Cũng nhớ: \"an increase IN prices\", không phải \"increase OF prices\".",
    trap: [
      { wrong: "The increase of food prices worried many families.", right: "The increase in food prices worried many families.", why: "increase, rise and fall take in when we say what went up or down." },
      { wrong: "Digital payment will definitely make everyone poorer.", right: "Digital payment may lead some people to spend more than they intend.", why: "The evidence is limited, so hedge the claim (may) and limit it (some people)." },
      { wrong: "The bank decided to raise interest rates surprised many people.", right: "The bank's decision to raise interest rates surprised many people.", why: "A whole clause cannot be the subject like this. Turn it into a noun phrase: decide → decision." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the more academic version",
        instruction: "Choose the sentence that is more suitable for an academic essay.",
        items: [
          { q: "Choose the better sentence.", options: ["Prices went up a lot, and that made people buy less.", "The sharp rise in prices led to a fall in consumer spending."], answer: 1 },
          { q: "Choose the better sentence.", options: ["Online shopping is likely to increase the amount young people spend.", "Online shopping always makes all young people spend too much."], answer: 0 },
          { q: "Choose the better sentence.", options: ["People don't know about money, and this is a big problem.", "A lack of financial knowledge appears to be a serious problem."], answer: 1 },
          { q: "Choose the better sentence.", options: ["Higher taxes may, to some extent, reduce pollution.", "Higher taxes will stop pollution."], answer: 0 },
          { q: "Choose the better sentence.", options: ["Because they introduced QR codes, small shops changed.", "The introduction of QR codes has changed the way small shops operate."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the noun",
        instruction: "Complete each noun phrase with the noun form of the word in brackets.",
        items: [
          "the (introduce) [[introduction]] of a new tax",
          "a sharp (reduce) [[reduction]] in household spending",
          "the government's (decide) [[decision]] to lower interest rates",
          "people's (able) [[ability]] to save money",
          "a lack of (aware) [[awareness]] about online scams",
        ],
      },
      {
        kind: "open",
        title: "C. Nominalise",
        instruction: "Rewrite each sentence, starting with the words given, so that it uses a noun phrase.",
        items: [
          { q: "Rents in the city centre increased sharply, and this forced many families to move. (The sharp …)", answer: "The sharp increase in rents in the city centre forced many families to move." },
          { q: "Young people are not aware of how interest works, which causes problems. (Young people's lack …)", answer: "Young people's lack of awareness of how interest works causes problems." },
          { q: "The city decided to build a new market, and the shop owners welcomed it. (The city's decision …)", answer: "The city's decision to build a new market was welcomed by the shop owners." },
        ],
      },
      {
        kind: "open",
        title: "D. Hedge the claim",
        instruction: "Each sentence is too certain. Rewrite it using the word in brackets.",
        items: [
          { q: "Credit cards make people spend more. (tend)", answer: "Credit cards tend to make people spend more." },
          { q: "This policy will reduce unemployment. (likely)", answer: "This policy is likely to reduce unemployment." },
          { q: "Advertising is the main cause of overspending. (may)", answer: "Advertising may be the main cause of overspending." },
        ],
      },
    ],
  },

  listening: {
    title: "Lecture: measuring inflation",
    context:
      "You will hear part of an introductory economics lecture about how inflation is measured.",
    speakers: {
      "Dr Whitfield": "female, British, university economics lecturer, clear and lively",
    },
    script: [
      ["Dr Whitfield", "Good morning, everyone. Today I want to look at a number that affects almost every household, but that very few people really understand: the rate of inflation. Put simply, inflation is a general rise in prices over time, and the most common way of measuring it is with something called a consumer price index."],
      ["Dr Whitfield", "So how does it work? Well, imagine a very large shopping basket. Statisticians fill it with the goods and services that a typical household buys: food, rent, electricity, transport, school fees, phone bills and so on. In most countries, the basket contains several hundred items. Then, every month, researchers record the prices of those items in shops and markets across the country, and compare the total cost with the cost in a base year."],
      ["Dr Whitfield", "Now, not every item counts equally, and this is an important point. Food usually has a large weight in the basket, because families spend a big share of their income on it, whereas something like cinema tickets has a much smaller weight. So a ten per cent rise in the price of rice will have a far greater effect on the index than a ten per cent rise in the price of cinema tickets."],
      ["Dr Whitfield", "The basket also has to change over time. Thirty years ago, it might have included cassette tapes. Today, it's more likely to include mobile data and food delivery apps. Most statistics offices review the contents every year, and some do so more often."],
      ["Dr Whitfield", "Let me give you a simple example. If the basket cost two million đồng in the base year and it costs two million one hundred thousand this year, then prices have risen by five per cent."],
      ["Dr Whitfield", "So why does this matter? First, central banks use the figure when they set interest rates. If inflation is high, they tend to raise rates in order to slow down spending. Second, many governments use it to adjust pensions, so that older people's income keeps up with prices. And third, it affects pay. Workers whose wages rise by three per cent when prices rise by five per cent are, in effect, poorer than before."],
      ["Dr Whitfield", "However, I should stress that the index has its limitations. It measures the experience of an average household, and very few households are exactly average. A student who spends most of their money on rent may face a much higher rate of inflation than the official figure suggests. It's also not easy to account for improvements in quality. A phone that costs the same as last year's model but does twice as much is, arguably, cheaper."],
      ["Dr Whitfield", "OK. For next week, please read chapter six on interest rates, and we'll look at how central banks actually make their decisions."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B2 First Listening Part 4: Multiple choice",
        instruction: "For each question, choose the best answer (A, B or C).",
        items: [
          { q: "1. Why does food have a large weight in the basket?", options: ["Its price changes very often.", "Families spend a large part of their income on it.", "It is easy to measure."], answer: 1 },
          { q: "2. What do central banks usually do when inflation is high?", options: ["raise interest rates", "lower interest rates", "increase pensions"], answer: 0 },
          { q: "3. What limitation of the index does the lecturer mention?", options: ["It is updated too rarely.", "It does not include food prices.", "It may not match the experience of a particular household."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B2 First Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence. Write ONE WORD AND/OR A NUMBER, or a short phrase, as you hear it.",
        items: [
          "Inflation is a general rise in [[prices]] over time.",
          "The basket usually contains several [[hundred]] items.",
          "Prices are recorded every [[month]].",
          "Most statistics offices review the basket every [[year]].",
          "A rise from 2,000,000 to 2,100,000 đồng is a rise of [[5|five]] per cent.",
          "Governments use the figure to adjust [[pensions]].",
          "The reading for next week is chapter [[6|six]].",
        ],
      },
    ],
  },

  pron: {
    title: "Stress in word families",
    explain: [
      "Words in the same family often have their stress on different syllables: eCONomy, ecoNOMic, eCONomist. If you stress the wrong syllable, listeners may not recognise the word, even if every sound is correct.",
      "Some endings move the stress to the syllable just before them: -ic (ecoNOMic), -ical (fiNANcial is similar with -ial), -tion (proDUCtion), -ity (producTIVity). Other endings, such as -ment, -er and -ness, usually leave the stress where it was: emPLOY, emPLOYment, emPLOYer.",
    ],
    drill: [
      "eCONomy, ecoNOMic, eCONomist, eCONomise",
      "PROduct, proDUCtion, proDUCtive, producTIVity",
      "FInance, fiNANcial",
      "comPETE, compeTItion, comPETitive",
      "The eCONomy is growing, according to most eCONomists.",
      "ProducTIVity has risen, but proDUCtion costs are still high.",
      "Is it ecoNOMical to pay by phone?",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the main stress?",
        instruction: "Say each word aloud. Choose the stressed syllable.",
        items: [
          { q: "economic (e-co-nom-ic)", options: ["1st", "2nd", "3rd"], answer: 2 },
          { q: "economy (e-con-o-my)", options: ["1st", "2nd", "3rd"], answer: 1 },
          { q: "product (prod-uct)", options: ["1st", "2nd"], answer: 0 },
          { q: "production (pro-duc-tion)", options: ["1st", "2nd", "3rd"], answer: 1 },
          { q: "competition (com-pe-ti-tion)", options: ["1st", "2nd", "3rd"], answer: 2 },
          { q: "financial (fi-nan-cial)", options: ["1st", "2nd", "3rd"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "B2 First",
    part1: [
      "Do you prefer paying in cash or with your phone?",
      "Is it easy for young people in your country to save money?",
      "What do you usually spend most of your money on?",
      "Did you get pocket money when you were a child?",
    ],
    pictures: [
      "A young woman is paying for clothes in a shopping centre by tapping her phone on a card machine. She is holding several bags.",
      "A teenager is putting coins into a glass jar labelled \"New laptop\". There is a notebook with numbers next to it.",
    ],
    longTurn: {
      task: "Your photographs show people dealing with money in different ways. Compare the photographs, and say what the people might be thinking about.",
      question: "What might the people be thinking about?",
      partner: "Are you better at saving money or spending it?",
    },
    collab: {
      task: "Here are some things that could help young people to manage their money, and a question for you to discuss.",
      question: "How useful would these things be in helping young people to manage their money?",
      prompts: ["money lessons at school", "a budgeting app", "a part-time job", "advice from parents", "using cash instead of cards"],
      decide: "Which one would help young people the most?",
    },
    model: {
      band: "B2 First: a strong answer (Grade A)",
      text:
        "Both photographs show people and money, but they're doing opposite things. The first shows a young woman paying for clothes with her phone, while in the second, a teenager is saving coins in a jar.\n\nThe woman is probably thinking about her new clothes rather than the cost. Paying with a phone is so convenient that you hardly notice the money leaving your account. She has a lot of bags, so she might regret it later in the month.\n\nThe teenager, on the other hand, seems very cautious. The jar says \"new laptop\", and there's a notebook, so he's probably keeping track of every coin and working out how long it will take. He might be thinking about all the things he's giving up to buy it.\n\nI'd say the teenager is more sensible, but saving coins in a jar seems a bit slow these days. A savings app might be more motivating for him.",
    },
    part4: [
      "Why do some people find it difficult to save money?",
      "Should schools teach children how to manage money?",
      "Do you think cash will disappear completely in the future?",
    ],
    phrases: [
      "they're doing opposite things",
      "so convenient that you hardly notice …",
      "she might regret it later",
      "keeping track of every coin",
      "It seems to me that …",
      "That would probably work for some people.",
      "I'm not entirely sure about that one.",
      "Shall we say … then?",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B2 First Part 1 (essay)",
        task: 2,
        prompt:
          "In your English class you have been talking about money and young people. Now, your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and giving reasons for your point of view.\n\nShould schools teach young people how to manage money?\n\nNotes. Write about:",
        notes: ["borrowing and debt", "what families can teach", "your own idea"],
        target: "Write your essay in 140–190 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Yes: young people borrow more than ever", develop: [] },
          { role: "Note 1", idea: "Borrowing and debt", develop: ["buy now, pay later; consequences not clear"] },
          { role: "Note 2", idea: "Families", develop: ["some parents teach well; others cannot"] },
          { role: "Own idea", idea: "Practical lessons", develop: ["a budget for a month; a real phone contract"] },
          { role: "Conclusion", idea: "Schools should teach it, in practical lessons", develop: [] },
        ],
        model:
          "Many young people today borrow money to pay for everyday items, often without understanding what it will cost them. For this reason, I strongly believe that schools should teach money management.\n\nThe main concern is debt. With \"buy now, pay later\" apps, a teenager can buy a new phone with a few taps, and the consequences only become clear months later. A lack of awareness of interest rates can turn a small purchase into a large debt.\n\nSome people would argue that this is the job of families. Certainly, some parents set an excellent example. However, many others have never been taught about money themselves, so they cannot pass on what they do not know.\n\nThe lessons would also need to be practical. Students could plan a budget for a month, compare two phone contracts or track their own spending for a week. Experiences like these are far more memorable than a list of rules.\n\nIn conclusion, schools are the only place where every young person can learn these skills, so they should teach them.",
        trap: "Nominalisation (\"a lack of awareness of interest rates\") makes writing sound more formal, but too much of it makes sentences hard to read. Use it once or twice, not in every sentence.",
      },
      {
        label: "Writing 2 · B2 First Part 2 (email)",
        task: 2,
        prompt:
          "You have received this email from your English-speaking friend, Chris.\n\nI really want to buy a good camera before my trip next summer, but it costs about six months of my pocket money and I always seem to spend everything. You saved up for something big last year, didn't you? How did you do it, and do you have any tips for me?\n\nWrite your email.",
        target: "Write your answer in 140–190 words in an appropriate style.",
        plan: [
          { role: "Opening", idea: "React", develop: ["a camera: great idea"] },
          { role: "My story", idea: "How I saved", develop: ["a bike; eight months; a jar and a notebook"] },
          { role: "Tips", idea: "Two or three practical tips", develop: ["save first, spend later", "track spending in an app", "sell old things"] },
          { role: "Close", idea: "Encourage", develop: ["send me photos"] },
        ],
        model:
          "Hi Chris,\n\nA camera for your trip is a great idea! And yes, I saved up for a bike last year, so I know exactly how you feel.\n\nIt took me about eight months. The first thing I did was open a separate savings account, so the money wasn't in my wallet tempting me. Every time I got my pocket money, I put half of it into that account straight away, before I could spend it.\n\nHere are a few tips. First, save first and spend later, not the other way round. Second, track your spending for a couple of weeks. I used a free app and was shocked at how much I spent on snacks and bubble tea! Cutting back on those alone saved me quite a lot. Finally, think about selling things you no longer use. I sold my old games online and made enough for the bike's lights and lock.\n\nGood luck, and send me some of your photos from the trip!\n\nBest wishes,\nAn",
      },
    ],
  },

  study: {
    grammar: [
      ["nominalisation: the + adjective + noun + of", "The rapid growth of digital payment has been one of the most visible changes in Vietnam's economy", "digital payment has grown rapidly → the rapid growth of digital payment"],
      ["noun phrase with increase in", "a steady increase in household debt is likely to reduce families' ability to cope with unexpected costs", "an increase / rise / fall IN something; is likely to = a hedge"],
      ["hedging verb: appear to", "this experience appears to act as a natural brake on spending", "sounds less certain than \"this experience acts as\""],
      ["hedging verb: tend to", "the effect tends to weaken over time", "usually happens, but not always"],
    ],
    vocab: [
      ["convenience", "the quality of being easy and saving time"],
      ["consistent", "staying the same; agreeing with other results"],
      ["cautious", "careful to avoid risks"],
      ["consequences", "results, often bad ones"],
      ["awareness", "knowing about and understanding something"],
      ["track", "follow and record over time"],
    ],
    phrases: [
      "come at a price",
      "a natural brake on spending",
      "the evidence is not entirely consistent",
      "track spending by category",
      "to some extent",
      "support economic growth",
      "cope with unexpected costs",
      "spending beyond their means",
    ],
    sentences: [
      "The less a payment feels like a loss, the more likely we are to make it.",
      "Technology changes how money moves.",
      "It would probably be a mistake, then, to blame digital payment for every financial problem.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "There has been a sharp increase [[in]] the price of rice this year.",
        "The government's [[decision]] to raise taxes was not popular.",
        "Paying by phone [[tends]] to make people spend a little more.",
        "Rising household [[debt]] can leave families unable to cope with unexpected costs.",
        "The new law is [[likely]] to reduce the number of fake online shops.",
        "Many people use apps to [[track]] their spending by category.",
      ],
    },
  ],

  vnTip:
    "Khi học từ mới, hãy học cả \"gia đình từ\" và đánh dấu trọng âm của từng từ, ví dụ: eCONomy, ecoNOMic, eCONomist. Trong bài luận, đọc lại và tìm 2–3 câu khẳng định quá mạnh (always, everyone, will definitely), rồi sửa bằng may, tend to hoặc is likely to.",
};
