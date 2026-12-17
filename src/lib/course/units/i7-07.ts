/** Academic IELTS Band 7–8, Unit 7, "How we spend". Original material. The researchers, their studies, the market, the people and all data are invented (practice data). */
import type { CourseUnit } from "../types";

export const I7_07: CourseUnit = {
  level: "I7",
  no: 7,
  code: "I7-07",
  title: "How we spend",
  theme: "Consumers and the economy",
  topic: "society",
  ielts: "Reading matching features · Listening Part 2 · Task 1 mixed charts · Speaking Part 1",
  goals: [
    "match opinions and findings to the right researcher, even when each person is mentioned several times",
    "use advanced comparison and proportion (far more, twice as much as, by a third, the more … the more) accurately",
    "follow a Part 2 talk and match places to features despite changes and extra information",
    "say percentages, decimals and fractions clearly and tell -teen from -ty",
    "give extended Part 1 answers about money and shopping, and a long turn about something you bought",
    "write a Task 1 report linking two charts and a Task 2 essay on whether a trend is positive or negative",
  ],

  warmup: {
    intro: "Work in pairs. Compare your answers, then tell the class one thing that surprised you.",
    questions: [
      "When did you last pay for something with cash? What did you buy?",
      "Have you ever bought something during a livestream or a flash sale? Did you regret it?",
      "Do you know exactly how much you spent last week? How could you find out?",
    ],
  },

  reading: {
    title: "The cost of not feeling the cost",
    lead: "Cash is disappearing from Vietnamese cafés, shops and markets. Four researchers ask whether the way we pay is changing how much, and how wisely, we spend.",
    paras: [
      "In a café in Hà Nội's Cầu Giấy district, a student pays for a coffee by holding her phone over a small square of printed code. The transaction takes two seconds and produces no change, no receipt and, according to a growing body of research, almost no sense of having spent anything at all. Across Vietnam, as in much of Asia, cash is steadily giving way to QR codes, e-wallets and cards. For shoppers, the convenience is obvious. For economists who study how people make decisions about money, the shift raises a more awkward question: does the way we pay change how much we spend?",
      "Dr Ngô Thanh Hương, a behavioural economist, believes that it does. Her work builds on the idea of the pain of paying: the small, unpleasant feeling that comes from handing over money. Counting out notes makes that feeling hard to ignore; tapping a phone almost removes it. In an experiment with 400 volunteers, she gave half of them cash and the other half a pre-loaded payment card, and let them shop in a mock convenience store. Those with cards spent on average 18% more, and the difference was concentrated in snacks and small treats rather than in the items they had planned to buy. 'People do not stop being careful,' she says. 'They stop noticing the moments when they are not.'",
      "A related effect has been described by the consumer psychologist Dr Ayesha Rahman, who studies 'buy now, pay later' schemes, which allow shoppers to split the price of a purchase into several interest-free instalments. Such schemes, she argues, encourage customers to judge an item by the size of each payment rather than by its total price. A pair of trainers costing 2.4 million đồng feels expensive; four payments of 600,000 đồng feel manageable. Her surveys suggest that a substantial share of users have several plans running at once and cannot say, without checking, how much they owe in total. She is careful to add that most users repay on time; the risk lies less in default than in a gradual loss of control over everyday spending.",
      "The most visible change in Vietnamese retail, however, is the rise of livestream selling, in which a presenter demonstrates products live on a social media platform while viewers comment and buy in real time. Professor Richard Allard, who researches marketing in Southeast Asia, points to the techniques that make these sessions so effective: prices that are valid 'only for the next ten minutes', counters showing how many items remain, and a constant stream of comments from other buyers. Each of these, he notes, is designed to replace deliberation with urgency. Yet Allard resists the conclusion that viewers are simply being manipulated. In his interviews, regular livestream shoppers were, if anything, more price-conscious than average, routinely comparing offers across several channels before they bought.",
      "Not everyone is convinced that payment technology matters as much as these studies imply. The economist Dr Lucas Ferreira points out that laboratory experiments, in which volunteers spend money that is not really theirs, may exaggerate the effect of payment methods. When he analysed three years of spending records from 5,000 households, he found that the move to digital payments was associated with an increase in total spending of less than 2%, once changes in income had been taken into account. 'Household budgets are driven far more by what people earn than by how they pay,' he argues. The real story of the past decade, in his view, is not new technology but rising disposable income.",
      "In fact, the two positions may be less opposed than they first appear. Ferreira's data concern the total amount that households spend, while Hương's experiment concerns its composition. It is quite possible for a household's overall budget to stay roughly the same while the money inside it is spent differently: a little more on impulse purchases and a little less on savings or planned items. For families with comfortable incomes, this may make little difference. For those living close to the edge, a few small leaks each week can be the difference between finishing the month in credit and borrowing to cover the last few days.",
      "Some businesses and regulators have started to respond. Several e-wallet providers now offer optional spending summaries that show users, in a single figure, how much they have paid out in the past week, and early results suggest that people who switch these on make fewer small purchases. Rahman would like 'buy now, pay later' providers to be required to display the total price at least as prominently as the instalment amount. Allard is more sceptical of regulation, arguing that clearer information for shoppers will achieve more than restrictions on how sellers present their goods.",
      "What none of the researchers disputes is that money has become less visible. For most of history, spending meant watching something physical leave your hands. That moment of friction was inconvenient, but it was also a form of information. The challenge for consumers, and for the businesses that serve them, is to find new ways of putting that information back without giving up the convenience that made cash disappear in the first place.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Matching features",
        instruction:
          "Match each statement with the correct researcher. You may choose any researcher more than once. First underline every mention of each researcher, including he, she and the surname alone; then compare the MEANING of each statement with what that person says, not with words that appear near the name.",
        items: [
          { q: "Experiments may overstate the influence of payment methods on spending.", options: ["Dr Ngô Thanh Hương", "Dr Ayesha Rahman", "Professor Richard Allard", "Dr Lucas Ferreira"], answer: 3 },
          { q: "Splitting a price into parts changes how expensive something seems.", options: ["Dr Ngô Thanh Hương", "Dr Ayesha Rahman", "Professor Richard Allard", "Dr Lucas Ferreira"], answer: 1 },
          { q: "Certain selling techniques are intended to stop shoppers from thinking carefully.", options: ["Dr Ngô Thanh Hương", "Dr Ayesha Rahman", "Professor Richard Allard", "Dr Lucas Ferreira"], answer: 2 },
          { q: "Paying without cash mainly affects purchases that were not planned.", options: ["Dr Ngô Thanh Hương", "Dr Ayesha Rahman", "Professor Richard Allard", "Dr Lucas Ferreira"], answer: 0 },
          { q: "Giving shoppers better information is preferable to limiting how products are presented.", options: ["Dr Ngô Thanh Hương", "Dr Ayesha Rahman", "Professor Richard Allard", "Dr Lucas Ferreira"], answer: 2 },
          { q: "The main danger is not that people fail to repay what they owe.", options: ["Dr Ngô Thanh Hương", "Dr Ayesha Rahman", "Professor Richard Allard", "Dr Lucas Ferreira"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction: "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "In Dr Hương's experiment, volunteers with cards spent more mainly on the items they had planned to buy.", answer: "FALSE" },
          { q: "Most users of 'buy now, pay later' schemes fail to repay on time.", answer: "FALSE" },
          { q: "Livestream selling sessions usually last longer than an hour.", answer: "NOT GIVEN" },
          { q: "Ferreira's analysis took changes in household income into account.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "Dr Hương's volunteers did their shopping in a mock [[convenience store]].",
          "Ferreira believes the main change of the past decade has been rising [[disposable income]].",
          "Some e-wallets offer optional [[spending summaries]] that show a weekly total.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["transaction", "noun", "one act of buying, selling or paying", "Each transaction on the app is recorded with the time and the amount."],
      ["give way to", "phrasal verb", "be replaced by something newer or stronger", "Small family shops are slowly giving way to convenience chains."],
      ["impulse purchase", "noun", "something you buy suddenly, without planning to", "Sweets by the checkout are designed to encourage impulse purchases."],
      ["instalment", "noun", "one of several payments that together pay for something", "She is paying for her laptop in six monthly instalments."],
      ["default", "noun / verb", "(a) failure to pay money that you owe on time", "The bank was worried about the rising number of defaults on loans."],
      ["deliberation", "noun", "careful thought before making a decision", "After much deliberation, we chose the cheaper flat."],
      ["manipulate", "verb", "influence someone cleverly or unfairly so that they do what you want", "Some adverts manipulate children into wanting expensive toys."],
      ["price-conscious", "adj", "paying close attention to prices and looking for good value", "Students tend to be very price-conscious shoppers."],
      ["exaggerate", "verb", "make something seem larger, better or worse than it really is", "The advert exaggerates how long the battery lasts."],
      ["disposable income", "noun", "the money left to spend or save after tax and essential bills", "As disposable income rises, people spend more on travel and eating out."],
      ["close to the edge", "phrase", "with almost no money left, so that a small problem becomes serious", "Many young families live close to the edge at the end of each month."],
      ["in credit", "phrase", "having money in your account, not owing any", "I try to stay in credit by checking my balance every Sunday."],
      ["prominently", "adv", "in a place or way that is easy to see", "The price should be displayed prominently on the label."],
      ["friction", "noun", "something that makes an action slower or less easy", "Online shops try to remove every point of friction before you pay."],
      ["markup", "noun", "the amount added to the cost of something to decide the selling price", "The markup on bottled water in tourist areas is enormous."],
      ["splurge", "verb / noun", "spend a lot of money on something you do not really need, for pleasure", "We splurged on a good meal after the exams."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Cash is steadily [[giving way to]] digital payments.",
          "Sweets near the till encourage [[impulse purchases]].",
          "I'm paying for my phone in twelve monthly [[instalments]].",
          "Livestream sellers try to replace [[deliberation]] with urgency.",
          "Laboratory studies may [[exaggerate]] the effect of payment methods.",
          "Families living [[close to the edge]] cannot afford many small leaks in their budget.",
          "The total price should be shown as [[prominently]] as the monthly payment.",
          "The [[markup]] on fresh produce is lower at the market than in supermarkets.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "Rising ___ income has changed what households buy.", options: ["disposal", "disposable", "disposed"], answer: 1 },
          { q: "Regular livestream shoppers were more price-___ than average.", options: ["conscious", "aware", "minded"], answer: 0 },
          { q: "The risk lies less in ___ than in a loss of control.", options: ["defaulting of", "defaults to", "default"], answer: 2 },
          { q: "It's nice to finish the month ___ credit.", options: ["on", "in", "at"], answer: 1 },
          { q: "Removing ___ from payments makes spending feel easier.", options: ["friction", "fraction", "fiction"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Advanced comparison and proportion",
    notice:
      "Find these phrases in the passage, the talk and the Task 1 model. Which ones compare two amounts, which ones give a proportion, and which ones say how big the difference is? spent on average 18% more / far more by what people earn than by how they pay / less than 2% / more price-conscious than average / grew two and a half times / rose by two thirds.",
    rules: [
      ["degree word + comparative: far / considerably / slightly / marginally more …", "Household budgets are driven far more by what people earn than by how they pay", "Shows HOW BIG the difference is. Band 8 reports never say just higher: they say considerably higher, marginally lower."],
      ["multiples: twice / three times as much as; double; X times", "spending on leisure and shopping grew two and a half times", "twice as high as, half as much as; double that of. Avoid two times as and double than."],
      ["fractions and proportions: by a third, two thirds of, the share of", "housing costs rose by two thirds", "by + amount for the size of the change. A rise from 3.0 to 5.0 is a rise BY two thirds, TO 5.0."],
      ["percentage vs percentage points", "a rise from 30% to 35% is a rise of five percentage points", "When a percentage itself changes, the difference is in percentage points; a rise of 5% would mean 30% → 31.5%."],
      ["the + comparative …, the + comparative …", "the more quickly they are replaced, the greater the damage", "Shows that two things change together. Use it in Task 2 and Part 3 to explain a trend."],
    ],
    signals: {
      head: ["Size of difference", "Typical phrases"],
      rows: [
        ["very large", "far / considerably / substantially more; nowhere near as much as"],
        ["moderate", "noticeably / significantly higher; a third more"],
        ["very small", "slightly / marginally / fractionally lower; almost as much as"],
        ["equal", "the same as; just as much as; on a par with"],
      ],
    },
    trap: [
      { wrong: "Spending on housing was double than spending on transport.", right: "Spending on housing was double that on transport. / Housing spending was twice as high as transport spending.", why: "double that of / that on, or twice as … as. Double than and two times higher than are common Band 6–7 errors." },
      { wrong: "The more people earn, they spend more on leisure.", right: "The more people earn, the more they spend on leisure.", why: "Both halves need the + comparative, and the comparative comes first in each half." },
      { wrong: "The share of food fell from 35% to 30%, a decrease of 5%.", right: "The share of food fell from 35% to 30%, a decrease of five percentage points.", why: "When you compare two percentages, the difference is in percentage points. Examiners at Band 8 notice this precision." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "Spending on transport was ___ in 2025 as in 2015.", options: ["two times more", "twice as high", "double than"], answer: 1 },
          { q: "Food spending rose ___ a third, from 4.5 to 6.0 million đồng.", options: ["by", "with", "of"], answer: 0 },
          { q: "___ people use cards, the less they notice what they spend.", options: ["More", "The more", "Most"], answer: 1 },
          { q: "Card users spent ___ more than cash users: 18% on average.", options: ["marginally", "fractionally", "considerably"], answer: 2 },
          { q: "Education spending ___ between 2015 and 2025, from 1.5 to 3.0 million đồng.", options: ["doubled", "was double than", "rose twice"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the comparison",
        instruction: "Write ONE word in each gap.",
        items: [
          "Leisure spending in 2025 was two and a half [[times]] the 2015 figure.",
          "Spending on health was nowhere [[near]] as high as spending on food.",
          "Health accounted for 8% of the budget, [[slightly|marginally]] less than leisure at 10%.",
          "The [[higher]] a household's income, the smaller the share it spends on food.",
          "The share rose from 12% to 15%, an increase of three percentage [[points]].",
          "Education spending in 2025 was double [[that]] in 2015.",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from Band 6.5–7 Task 1 reports. Each has one mistake with comparison or proportion. Write the correct sentence.",
        items: [
          { q: "Spending on rent was three times as much as of education.", answer: "Spending on rent was three times as much as spending on education. (or: three times as much as that on education)" },
          { q: "The more households earn, more they spend on leisure.", answer: "The more households earn, the more they spend on leisure." },
          { q: "The proportion of online sales increased from 20% to 26%, a rise of 6%.", answer: "The proportion of online sales increased from 20% to 26%, a rise of six percentage points." },
          { q: "Transport costs were double than in 2015.", answer: "Transport costs were double those in 2015. (or: twice as high as in 2015)" },
          { q: "Food was the most biggest category in both years.", answer: "Food was the biggest category in both years. (or: by far the biggest category)" },
        ],
      },
      {
        kind: "open",
        title: "D. Write the comparison",
        instruction: "Write one sentence comparing the two figures. Use the structure in brackets.",
        items: [
          { q: "Leisure: 0.8 million đồng (2015), 2.0 million đồng (2025) (X times)", answer: "Spending on leisure rose two and a half times, from 0.8 to 2.0 million đồng." },
          { q: "Housing: 3.0 million đồng (2015), 5.0 million đồng (2025) (by + fraction)", answer: "Housing costs rose by two thirds, from 3.0 to 5.0 million đồng." },
          { q: "Share of savings: 18% (2015), 13% (2025) (percentage points)", answer: "The share of income saved fell by five percentage points, from 18% to 13%." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 2: a talk at a renovated market",
    context: "You will hear the manager of Thủy Mộc Market, a renovated covered market in Hà Nội, giving a short talk to a group of new residents of the neighbourhood. First you have some time to look at questions 1–10.",
    speakers: {
      "Ms Lan": "female, Vietnamese market manager in her forties, fluent English with a light Australian accent",
    },
    script: [
      ["Ms Lan", "Good morning, everyone, and welcome to Thủy Mộc Market. My name's Lan, and I've been the manager here since the market reopened in March after two years of renovation. I know some of you are new to the neighbourhood, so I'll give you a quick introduction to how things work and what you'll find where."],
      ["Ms Lan", "First, a little history. The old market had 310 stalls, many of them tiny, and in the rainy season half the floor used to flood. The new building has 240 stalls, so fewer than before, but each one is larger, and the whole market is now under one roof with proper drainage."],
      ["Ms Lan", "One question I'm asked all the time is whether prices went up after the renovation. Some did, a little, because stallholders' rents increased. But our own survey last month found that the average markup on fresh produce here is still noticeably lower than in the supermarkets nearby, so for fruit, vegetables and fish, this is still the cheaper place to shop."],
      ["Ms Lan", "On payment: every stall now accepts QR codes. We did consider going completely cashless. In the end we decided against it, and not because of the cost, as people often assume. In fact, the banks offered us the equipment for free. The reason was simply that many of our older customers prefer cash, and we didn't want to lose them."],
      ["Ms Lan", "Opening hours are five in the morning until seven in the evening, every day. On Fridays and Saturdays there's also a night market outside in the square. The leaflet you've been given says it closes at ten, but that's out of date. Since last month, it's stayed open until eleven."],
      ["Ms Lan", "Now, the layout. As you come in through the main gate, the fish and meat hall is straight ahead at the back, next to the loading bay. It's the busiest part of the market before seven. If you're buying a lot, the stallholders there run a shared delivery service: for orders over 300,000 đồng, they'll send everything to your home by motorbike the same morning."],
      ["Ms Lan", "To your left is the fruit and vegetable section. It's at its best early, of course, but if you don't mind a smaller choice, come in the last hour before closing. Most stallholders cut their prices then rather than take produce home, so you can pick up a real bargain."],
      ["Ms Lan", "Opposite, on the right, is the dry goods area: rice, tea, coffee, dried fish and spices. The tea and coffee sellers are very proud of what they sell, and they'll always let you taste before you buy, with no pressure at all. Do take them up on it."],
      ["Ms Lan", "Upstairs on the first floor you'll find tailoring. You choose your material downstairs and… sorry, no, the fabric stalls are upstairs now too, right next to the tailors, which makes things much easier. Most tailors can make a shirt or a dress to measure within two days, which is quicker than many shops in the city centre."],
      ["Ms Lan", "Next to them is the craft corner, with ceramics, lacquerware and embroidery made by families from nearby villages. If you want to splurge on a present, this is the place. Unlike the rest of the market, the craft stalls have fixed prices, so there's no bargaining, which some visitors actually find quite a relief."],
      ["Ms Lan", "And finally, on the roof, there's the food court, which is open in the evening as well as during the day. On Sunday afternoons, a few of the cooks there run cooking classes in the small kitchen at the end, where you can learn two or three family dishes. Places are limited, so book at the information desk."],
      ["Ms Lan", "We'd also hoped to have staff on that desk who speak several languages by now, but I'm afraid that's still a plan rather than a reality. For the moment, it's English and Vietnamese only. Right, any questions before you explore?"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 2: Multiple choice",
        instruction:
          "Choose the correct letter, A, B or C. Part 2 speakers often mention a wrong option first and then correct it, or say what people assume before giving the real reason.",
        items: [
          { q: "Compared with the old market, the new market has", options: ["more stalls, but they are smaller.", "fewer stalls, but they are larger.", "the same number of stalls, with better drainage."], answer: 1 },
          { q: "According to the speaker, fresh produce at the market is", options: ["cheaper than in the supermarkets nearby.", "more expensive than before the renovation in every case.", "sold at the same price as in the city centre."], answer: 0 },
          { q: "Why did the market decide not to become cashless?", options: ["The equipment was too expensive.", "The banks refused to supply the equipment.", "Many older customers prefer to pay in cash."], answer: 2 },
          { q: "On Fridays and Saturdays, the night market now closes at", options: ["11 pm.", "10 pm.", "10.30 pm."], answer: 0 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 2: Matching",
        instruction:
          "What special feature does each area of the market have? Choose the correct letter, A–H. There are more features than areas; two of the features are mentioned but do not belong to any area.",
        items: [
          { q: "fish and meat hall", options: ["A prices reduced in the final hour", "B home delivery for larger orders", "C free tasting before buying", "D open only in the evening", "E staff who speak several languages", "F clothes made to measure in two days", "G cooking classes", "H fixed prices with no bargaining"], answer: 1 },
          { q: "fruit and vegetables", options: ["A prices reduced in the final hour", "B home delivery for larger orders", "C free tasting before buying", "D open only in the evening", "E staff who speak several languages", "F clothes made to measure in two days", "G cooking classes", "H fixed prices with no bargaining"], answer: 0 },
          { q: "dry goods", options: ["A prices reduced in the final hour", "B home delivery for larger orders", "C free tasting before buying", "D open only in the evening", "E staff who speak several languages", "F clothes made to measure in two days", "G cooking classes", "H fixed prices with no bargaining"], answer: 2 },
          { q: "fabric and tailoring", options: ["A prices reduced in the final hour", "B home delivery for larger orders", "C free tasting before buying", "D open only in the evening", "E staff who speak several languages", "F clothes made to measure in two days", "G cooking classes", "H fixed prices with no bargaining"], answer: 5 },
          { q: "craft corner", options: ["A prices reduced in the final hour", "B home delivery for larger orders", "C free tasting before buying", "D open only in the evening", "E staff who speak several languages", "F clothes made to measure in two days", "G cooking classes", "H fixed prices with no bargaining"], answer: 7 },
          { q: "food court", options: ["A prices reduced in the final hour", "B home delivery for larger orders", "C free tasting before buying", "D open only in the evening", "E staff who speak several languages", "F clothes made to measure in two days", "G cooking classes", "H fixed prices with no bargaining"], answer: 6 },
        ],
      },
    ],
  },

  pron: {
    title: "Saying percentages, decimals and fractions",
    explain: [
      "Per cent is stressed on cent: twenty per CENT. With decimals, say point and then each digit separately: 2.45 = two point four FIVE; 0.6 = nought point SIX (British) or zero point six.",
      "Fractions: a / one THIRD, two THIRDS, three QUARters, three EIGHTHS, a HALF; one in FIVE. Do not drop the final -ths and -s: two thirds is /θɜːdz/, not 'two third'.",
      "Numbers in -teen are stressed at the end and -ty numbers at the start: thirTEEN per cent but THIRty per cent. In a contrast, make the difference very clear, because one wrong number changes the whole report.",
    ],
    drill: [
      "eighTEEN per cent · EIGHTy per cent",
      "fifTEEN · FIFty · sixTEEN · SIXty",
      "two point FOUR million · nought point SIX",
      "a THIRD · two THIRDS · three QUARters · three EIGHTHS",
      "one in FIVE households · less than two per CENT",
      "The share rose by five perCENTage points, from THIRty to thirty-FIVE per cent.",
      "Card users spent eighTEEN per cent more, not EIGHTy.",
    ],
    practice: [
      {
        kind: "choice",
        title: "How do you say it?",
        instruction: "Choose the most natural way to say each figure in British English.",
        items: [
          { q: "0.25", options: ["nought point twenty-five", "nought point two five", "zero comma two five"], answer: 1 },
          { q: "2/3", options: ["two thirds", "two third", "two on three"], answer: 0 },
          { q: "15%", options: ["fifty per cent", "fifteen percents", "fifteen per cent"], answer: 2 },
          { q: "3/8", options: ["three eight", "three eighths", "three over eighth"], answer: 1 },
          { q: "1 in 4", options: ["one in four", "one on four", "one per four"], answer: 0 },
          { q: "In which pair is the stress on the LAST syllable of the number?", options: ["forty / fifty", "sixty / seventy", "fourteen / nineteen"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you enjoy shopping? Why or why not?",
      "Do you usually pay by cash, card or phone?",
      "Have you ever bought something online that you regretted?",
      "Do you think you spend more money now than you did five years ago?",
    ],
    card: {
      cue: "Describe something you bought that you were very pleased with.",
      points: ["what it was", "where and when you bought it", "how you paid for it"],
      explain:
        "and explain why you were pleased with it. Part 1 skills matter here too: in Part 1, give a direct answer, then a reason and a concrete detail, in two or three sentences; in Part 2, stretch the same pattern across the minute. Plan one comparison (twice as much, half the price, far better than) so your long turn shows the language of this unit naturally.",
    },
    notes: [
      "refurbished laptop, last summer, small shop in Thái Hà",
      "new one: about 25 million đồng; this one: under half",
      "saved for four months, paid in cash, no instalments",
      "the more I researched, the less I trusted 'new = better'",
      "still runs perfectly; used for every IELTS practice test",
    ],
    model: {
      band: "around Band 8",
      text:
        "The thing I'm going to describe is a refurbished laptop that I bought last summer from a small repair shop in Thái Hà. It's not the most glamorous purchase, but it's probably the one I'm proudest of.\n\nAt the time, my old laptop was on its last legs. It took about five minutes to start up and the battery lasted barely an hour, which made studying anywhere except at my desk almost impossible. A new model with a decent specification would have cost me around twenty-five million đồng, which was far more than I could justify on a part-time salary.\n\nA friend suggested looking at refurbished machines, and to be honest I was quite sceptical at first. But the more I researched, the less convinced I was that new automatically means better. In the end I found a business laptop, about three years old, with a new battery and a twelve-month warranty, for less than half the price of a new one.\n\nAs for how I paid, I deliberately didn't use one of those pay-later schemes, even though the shop offered one. I'd saved up for about four months, so I paid the whole amount in cash, which felt strangely satisfying, almost like a small ceremony.\n\nWhy was I so pleased? Partly because it has worked flawlessly ever since. I've done every IELTS practice test on it, and it's considerably faster than my old one. But mostly, I think, it was the feeling of having made a sensible decision rather than an impulsive one. It showed me that being price-conscious doesn't have to mean settling for something second-rate.",
    },
    part3: [
      "Why do people often buy things that they do not really need?",
      "Is it better for young people to pay in cash or digitally? Why?",
      "Should advertising that is aimed at children be more strictly controlled?",
      "Will people shop more online or in person in the future, in your opinion?",
    ],
    phrases: [
      "It's not the most glamorous …, but …",
      "… was on its last legs",
      "far more than I could justify",
      "the more I researched, the less convinced I was that …",
      "for less than half the price of …",
      "As for how I paid, …",
      "considerably faster than …",
      "doesn't have to mean settling for something second-rate",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Mixed charts",
        task: 1,
        prompt:
          "The pie chart shows how the average monthly spending of households in a Vietnamese city was divided between six categories in 2025, and the bar chart shows average monthly spending on each category in 2015 and 2025 (practice data). Both charts are given in the table. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Household spending in a Vietnamese city (practice data). Pie chart: share of monthly spending, 2025. Bar chart: average monthly spending, million đồng.",
          head: ["Category", "Pie chart: share, 2025 (%)", "Bar chart: 2015 (million đồng)", "Bar chart: 2025 (million đồng)"],
          rows: [
            ["Food", "30", "4.5", "6.0"],
            ["Housing", "25", "3.0", "5.0"],
            ["Education", "15", "1.5", "3.0"],
            ["Transport", "12", "1.2", "2.4"],
            ["Leisure and shopping", "10", "0.8", "2.0"],
            ["Health", "8", "1.0", "1.6"],
            ["Total", "100", "12.0", "20.0"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro", idea: "Paraphrase both charts in one sentence each", develop: ["pie chart: how the budget was divided in 2025", "bar chart: how spending on each category changed, 2015–2025"] },
          { role: "Overview", idea: "One overview that covers BOTH charts", develop: ["food and housing = more than half of spending in 2025", "spending rose in every category; fastest growth in leisure and shopping"] },
          { role: "Body 1", idea: "The pie chart: the 2025 shares", develop: ["food 30%, housing 25%", "education 15%, transport 12%, leisure 10%, health 8%"] },
          { role: "Body 2", idea: "The bar chart: size of each change, using proportion language", develop: ["leisure ×2.5 (0.8 → 2.0); transport and education doubled", "housing +two thirds; food +a third; health 1.0 → 1.6", "total 12.0 → 20.0 million đồng"] },
        ],
        model:
          "The pie chart illustrates how the average monthly budget of households in a Vietnamese city was divided in 2025, while the bar chart shows how spending in each category changed between 2015 and 2025.\n\nOverall, food and housing together accounted for more than half of household spending in 2025. Spending rose in every category over the decade, but the fastest growth was in leisure and shopping, even though it remained one of the smallest items.\n\nIn 2025, food was the largest category, at 30%, followed by housing at 25%. Education took 15%, transport 12%, leisure and shopping 10%, and health 8%.\n\nTurning to the changes, spending on leisure and shopping grew two and a half times, from 0.8 to 2.0 million đồng. Expenditure on transport and education doubled, to 2.4 and 3.0 million đồng respectively, and housing costs rose by two thirds, from 3.0 to 5.0 million. By contrast, food spending increased more modestly, by a third, from 4.5 to 6.0 million đồng, while health spending rose from 1.0 to 1.6 million. As a result, total monthly spending climbed from 12.0 to 20.0 million đồng.",
        trap:
          "With two charts, many Band 7 reports describe each chart separately and never connect them. Write ONE overview that covers both, then use the second chart to explain the first (food is the biggest share, but it grew the least). Keep the units apart: the pie chart is in per cent, the bar chart in million đồng, so never write 'leisure rose by 10%' when you mean it is 10% of the total.",
      },
      {
        label: "Writing Task 2 · Positive or negative development",
        task: 2,
        prompt:
          "In many countries, people now buy far more clothes, electronic devices and other goods than previous generations did. Is this a positive or negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–320 words",
        plan: [
          { role: "Intro + position", idea: "Paraphrase; on balance negative, mainly for environmental and financial reasons", develop: ["acknowledge some benefits in the introduction"] },
          { role: "Body 1 and Body 2", idea: "Concession, then the main reason", develop: ["benefits: higher living standards, jobs in factories and retail", "but: impulse buying, short use, landfill; the more quickly replaced, the greater the damage"] },
          { role: "Body 3 + conclusion", idea: "A second, personal cost; restate the position", develop: ["easy credit and instalments add up to debt and anxiety", "more harmful than beneficial"] },
        ],
        model:
          "Compared with their parents and grandparents, people in many countries today own far more clothes, electronic devices and household goods, and replace them far more often. While this trend has brought some genuine benefits, I believe that, on balance, it is a negative development, chiefly because of its environmental and financial costs.\n\nIt would be wrong to dismiss rising consumption altogether. Higher spending reflects higher incomes, and for millions of families it has meant access to goods that make life healthier and more comfortable, from refrigerators to laptops that allow children to study at home. Consumer demand also sustains jobs in manufacturing, retail and transport, not least in countries such as Vietnam, where garment and electronics factories employ vast numbers of workers.\n\nHowever, the scale of modern consumption goes well beyond meeting needs. Many items are now bought on impulse and discarded after a few uses; a cheap T-shirt may be worn only a handful of times before it ends up in landfill. Producing these goods consumes enormous quantities of water, energy and raw materials, and the more quickly they are replaced, the greater the damage. In this sense, a large share of what is bought adds little to wellbeing while adding considerably to pollution.\n\nThere is also a personal cost. Easy credit and digital payments make it remarkably simple to spend money that people do not have, and households that buy on instalments often find that a series of small, manageable payments adds up to a burden they cannot carry. Rather than increasing satisfaction, the constant pursuit of new possessions can leave people more anxious about money than before.\n\nIn conclusion, although greater consumption has raised living standards and supports employment, buying far more than we need wastes resources and strains household finances. For these reasons, I regard the trend as more harmful than beneficial.",
      },
    ],
  },

  study: {
    grammar: [
      ["degree word + comparative", "Household budgets are driven far more by what people earn than by how they pay", "far shows that the difference is large"],
      ["multiples", "spending on leisure and shopping grew two and a half times", "precise size of a change in Task 1"],
      ["by + fraction", "housing costs rose by two thirds", "by gives the size of the change; from … to gives the figures"],
      ["the + comparative, the + comparative", "the more quickly they are replaced, the greater the damage", "two things that change together"],
    ],
    vocab: [
      ["transaction", "one act of buying, selling or paying"],
      ["impulse purchases", "things bought suddenly, without planning"],
      ["instalments", "several payments that together pay for something"],
      ["deliberation", "careful thought before deciding"],
      ["price-conscious", "paying close attention to prices"],
      ["disposable income", "money left after tax and bills"],
      ["markup", "the amount added to the cost to set the price"],
      ["friction", "something that makes an action slower or harder"],
    ],
    phrases: [
      "a growing body of research",
      "giving way to",
      "the pain of paying",
      "replace deliberation with urgency",
      "if anything",
      "taken into account",
      "living close to the edge",
      "finishing the month in credit",
    ],
    sentences: [
      "They stop noticing the moments when they are not.",
      "That moment of friction was inconvenient, but it was also a form of information.",
      "In this sense, a large share of what is bought adds little to wellbeing while adding considerably to pollution.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "Card users spent [[considerably|far|much]] more than cash users.",
        "Spending on education in 2025 was [[twice]] as high as in 2015.",
        "Housing costs rose [[by]] two thirds.",
        "The more quickly goods are replaced, [[the]] greater the damage.",
        "A rise from 30% to 35% is a rise of five percentage [[points]].",
        "Livestream techniques replace [[deliberation]] with urgency.",
        "Most users repay on time; the risk lies less in [[default]] than in a loss of control.",
        "Ferreira thinks the real story is rising [[disposable income]].",
        "Families living close to the [[edge]] feel every small leak in their budget.",
        "The average [[markup]] on fresh produce is lower at the market.",
      ],
    },
  ],

  vnTip:
    "Ở dạng Matching features, tên mỗi nhà nghiên cứu có thể xuất hiện ở nhiều đoạn, và câu hỏi luôn diễn đạt lại (\"replace deliberation with urgency\" = \"stop shoppers from thinking carefully\"). Hãy gạch chân mọi chỗ nhắc đến từng người, kể cả \"he\", \"she\" và họ của người đó. Khi viết Task 1, thí sinh Việt Nam hay viết \"double than\" hoặc \"two times higher than\": hãy dùng \"twice as high as\" hoặc \"double that of\". Khi so sánh hai con số phần trăm, phần chênh lệch là \"percentage points\" (từ 30% lên 35% là tăng 5 percentage points, không phải 5%).",
};
