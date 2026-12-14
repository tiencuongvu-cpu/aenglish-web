/** B2 Unit 12, "Money matters". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_12: CourseUnit = {
  level: "B2",
  no: 12,
  code: "B2-12",
  title: "Money matters",
  theme: "Economy",
  topic: "work",
  ielts: "Writing Task 2: two-part question essays; academic style with noun phrases and hedging",
  goals: [
    "read an economics article about digital payment and match ideas to the people who expressed them",
    "use noun phrases and nominalisation (the rapid growth of …) and hedge claims with may, tend to and is likely to",
    "follow a short lecture on how inflation is measured and complete notes",
    "stress words in the same family correctly: economy, economic, economist",
    "talk about something you saved up to buy",
    "write a report on a table of spending and a two-part question essay about young people and money",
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
        title: "IELTS Reading: Matching features",
        instruction: "Look at the following statements and the list of people. Match each statement with the correct person, A, B or C.",
        items: [
          { q: "1. warns that research results should not be applied too widely", options: ["A Professor Anna Berg", "B Dr Lê Hoàng Nam", "C Trần Mai Phương"], answer: 1 },
          { q: "2. believes that people pay more easily when paying does not feel like losing something", options: ["A Professor Anna Berg", "B Dr Lê Hoàng Nam", "C Trần Mai Phương"], answer: 0 },
          { q: "3. asks young people to look at their spending regularly", options: ["A Professor Anna Berg", "B Dr Lê Hoàng Nam", "C Trần Mai Phương"], answer: 2 },
          { q: "4. says that people, not technology, decide how their money is used", options: ["A Professor Anna Berg", "B Dr Lê Hoàng Nam", "C Trần Mai Phương"], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Most customers in Vietnam would like to return to paying with cash.", answer: "FALSE" },
          { q: "In Dr Nam's experiment, students who used the app spent more than students who used cash.", answer: "TRUE" },
          { q: "The students in Dr Nam's experiment were paid for taking part.", answer: "NOT GIVEN" },
          { q: "All studies agree that digital payment makes people spend more.", answer: "FALSE" },
          { q: "Banking apps can help people see what kinds of things they spend money on.", answer: "TRUE" },
          { q: "Trần Mai Phương's courses are free for school leavers.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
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
        instruction: "Choose the sentence that is more suitable for an IELTS essay.",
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
      "You will hear part of an introductory economics lecture about how inflation is measured. (IELTS Listening Section 4 style)",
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
        title: "IELTS Listening: Multiple choice",
        instruction: "Questions 1–3. Choose the correct letter, A, B or C.",
        items: [
          { q: "1. Why does food have a large weight in the basket?", options: ["Its price changes very often.", "Families spend a large part of their income on it.", "It is easy to measure."], answer: 1 },
          { q: "2. What do central banks usually do when inflation is high?", options: ["raise interest rates", "lower interest rates", "increase pensions"], answer: 0 },
          { q: "3. What limitation of the index does the lecturer mention?", options: ["It is updated too rarely.", "It does not include food prices.", "It may not match the experience of a particular household."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Questions 4–10. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Inflation = a general rise in [[prices]] over time",
          "The basket usually contains several [[hundred]] items",
          "Prices are recorded every [[month]]",
          "Most statistics offices review the basket every [[year]]",
          "Example: 2,000,000 → 2,100,000 đồng = a rise of [[5|five]] per cent",
          "Governments use the figure to adjust [[pensions]]",
          "Reading for next week: chapter [[6|six]]",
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
    part1: [
      "Do you prefer paying in cash or with your phone?",
      "Is it easy for young people in your country to save money?",
      "What do you usually spend most of your money on?",
      "Did you get pocket money when you were a child?",
    ],
    card: {
      cue: "Describe something you saved up to buy.",
      points: ["what it was", "how long it took you to save", "how you saved the money"],
      explain: "and explain how you felt when you finally bought it.",
    },
    notes: [
      "second-hand laptop, Year 11",
      "price 8 million; 7 months",
      "Tết money + tutoring maths on Saturdays",
      "stopped bubble tea; notebook to track",
      "felt proud; still use it; learnt value of money",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'm going to talk about a laptop I saved up for when I was in Year 11. It was a second-hand one, actually, but for me at that time it felt like the most expensive thing in the world.\n\nThe reason I needed it was that I'd started learning graphic design online, and our family computer was really old and slow. The laptop I wanted cost about eight million đồng, and my parents said they'd pay half if I could save the other half myself. So I had to find four million, which seemed like an impossible amount.\n\nIn the end, it took me about seven months. I kept all my lucky money from Tết, which was a good start, and I also started tutoring a younger neighbour in maths every Saturday morning. On top of that, I had to cut back on a few things. I think the hardest part was giving up bubble tea, because I used to buy one almost every day after school. I even kept a little notebook to track every đồng I spent, which sounds a bit extreme, but it really helped.\n\nWhen I finally bought it, I felt incredibly proud, probably prouder than if someone had just given it to me. I still use it now, so it's lasted more than four years. Looking back, I think the experience taught me the value of money, and, to some extent, it's the reason I'm quite careful with my spending today.",
    },
    part3: [
      "Why do some people find it difficult to save money?",
      "Should schools teach children how to manage money?",
      "Do you think cash will disappear completely in the future?",
    ],
    phrases: [
      "The reason I needed it was that …",
      "In the end, it took me about …",
      "On top of that, …",
      "I had to cut back on …",
      "which sounds a bit extreme, but …",
      "Looking back, I think the experience taught me …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows how the average household in Lakeport divided its monthly spending between six categories in 2015 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Average monthly household spending in Lakeport, by category (% of total)",
          head: ["Category", "2015", "2025"],
          rows: [
            ["Food", "40", "31"],
            ["Housing", "22", "27"],
            ["Transport", "12", "13"],
            ["Education", "10", "12"],
            ["Health", "8", "9"],
            ["Leisure", "8", "8"],
          ],
        },
        target: "160–190 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the task", develop: ["divided its monthly spending → the proportion of a typical household budget spent on"] },
          { role: "Overview", idea: "Main change + biggest category", develop: ["food: largest but a much smaller share", "housing: the main increase"] },
          { role: "Body 1", idea: "Food and housing", develop: ["food 40 → 31 (a fall of nine percentage points)", "housing 22 → 27"] },
          { role: "Body 2", idea: "Small changes and no change", develop: ["transport 12 → 13, education 10 → 12, health 8 → 9", "leisure stayed at 8"] },
        ],
        model:
          "The table shows the proportion of a typical household budget in Lakeport that was spent on six categories in 2015 and 2025.\n\nOverall, food remained the largest item of spending in both years, although its share fell considerably. The most significant increase was in the proportion spent on housing, while the other categories changed only slightly.\n\nIn 2015, food accounted for 40% of household spending, but this figure had dropped to 31% by 2025, a fall of nine percentage points. Over the same period, the share of the budget that went on housing rose from 22% to 27%. As a result, the gap between these two categories narrowed from 18 to just four percentage points.\n\nThe remaining categories showed only minor changes. Spending on education increased from 10% to 12%, while transport and health each rose by one percentage point, to 13% and 9% respectively. The proportion spent on leisure was the only figure that did not change, remaining at 8% in both years. Taken together, the data suggest that rising housing costs may have been met partly by a reduction in the share spent on food.",
        trap: "Do not write \"food fell by 9%\". It fell from 40% to 31%, which is a fall of nine percentage points (and actually a fall of more than 20% in its share). Use \"percentage points\" when you subtract one percentage from another.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (two-part question)",
        task: 2,
        prompt:
          "Many young people today spend more money than they earn and borrow to pay for everyday items. Why is this happening? What can be done to help young people manage their money better? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–300 words",
        plan: [
          { role: "Introduction", idea: "Paraphrase; say you will answer both questions", develop: ["spending beyond their means; relying on credit"] },
          { role: "Body 1", idea: "Question 1: causes", develop: ["ease of spending: apps, pay-later schemes", "social media pressure", "lack of financial education"] },
          { role: "Body 2", idea: "Question 2: solutions", develop: ["personal finance in schools", "rules for lenders: show the total cost", "families: talk about money, give an allowance"] },
          { role: "Conclusion", idea: "Sum up both answers", develop: ["easy credit + social pressure + little knowledge → education + rules + support at home"] },
        ],
        model:
          "In many countries, a growing number of young adults are spending beyond their means and relying on credit to pay for everyday purchases. This essay will suggest some reasons for this trend and then consider how young people could be helped to manage their finances more wisely.\n\nThe main cause appears to be the ease with which money can now be spent. Payment apps and online shops allow purchases to be made in seconds, and \"buy now, pay later\" schemes make expensive items seem affordable by dividing the cost into small payments. In addition, social media tends to expose young people to a constant stream of advertising and to the lifestyles of influencers, which can create pressure to own the latest phone or fashionable clothes. A further factor may be a lack of financial education, since many schools teach complex mathematics but say very little about budgets, interest or debt.\n\nSeveral measures could reduce the problem. First, personal finance should become a compulsory part of the secondary-school curriculum, so that students understand how interest works before they are offered their first loan. Second, governments could require lenders and pay-later services to show the total cost of borrowing clearly and to check whether customers can actually afford to repay. Finally, families have an important role to play. Parents who discuss money openly and give their children a small allowance to manage are likely to raise adults who think carefully before they spend.\n\nIn conclusion, overspending among young people seems to result mainly from easy credit, social pressure and limited financial knowledge. A combination of education, stricter rules for lenders and support at home would probably help the next generation to develop a healthier attitude towards money.",
        trap: "A two-part question has two questions, and both must be answered fully. A common mistake is to write two long paragraphs about the causes and only two sentences about the solutions. Give each question its own paragraph of similar length.",
      },
    ],
  },

  study: {
    grammar: [
      ["nominalisation: the + adjective + noun + of", "The rapid growth of digital payment has been one of the most visible changes in Vietnam's economy", "digital payment has grown rapidly → the rapid growth of digital payment"],
      ["noun phrase with increase in", "a steady increase in household debt is likely to reduce families' ability to cope with unexpected costs", "an increase / rise / fall IN something; is likely to = a hedge"],
      ["hedging verb: appear to", "The main cause appears to be the ease with which money can now be spent", "sounds less certain than \"The main cause is\""],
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
    "Khi học từ mới, hãy học cả \"gia đình từ\" và đánh dấu trọng âm của từng từ, ví dụ: eCONomy, ecoNOMic, eCONomist. Trong bài viết Task 2, đọc lại và tìm 2–3 câu khẳng định quá mạnh (always, everyone, will definitely), rồi sửa bằng may, tend to hoặc is likely to.",
};
