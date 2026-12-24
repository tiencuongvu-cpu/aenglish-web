import type { Part2Card } from "../types";

/** More Part 2 cards added 24 Dec 2026 for mocks 81+ (original, Academic IELTS style). */
export const PART2_X: Part2Card[] = [
  {
    id: "p2-memorable-meal",
    part: 2,
    topic: "experiences",
    title: "A memorable meal",
    cue: "Describe a meal that you remember well.",
    points: ["where you had it", "who you were with", "what you ate"],
    explain: "and explain why this meal was memorable.",
    thinking: [
      "Choose a meal with a story around it, not only good food.",
      "Give two or three details about the place and the dishes so the listener can picture it.",
      "Make the reason about people or feelings, not only taste.",
    ],
    samples: [
      {
        approach: "Where and when → who was there → the food → why it matters to me",
        notes: ["grandmother's house in the countryside", "the day I got my university results", "whole family, about twenty people", "chicken from her garden, fish from the pond, sticky rice", "first time she said she was proud"],
        text: `The meal I'd like to talk about took place at my grandmother's house in the countryside, about three hours from the city, on the day I got my university entrance results.

I'd been really anxious about the results, so when I found out I'd been accepted, my parents decided we should drive straight to my grandmother's to tell her in person. By the time we arrived, word had already spread, and somehow about twenty relatives had turned up, including cousins I hadn't seen for years.

My grandmother had cooked almost everything herself. There was a chicken from her own garden, boiled and served with lime leaves, a whole fish from the pond behind the house, and a huge plate of sticky rice with green beans. Nothing was fancy, but everything tasted incredibly fresh. We ate sitting on mats on the floor, and the meal went on for hours, with people telling stories and making toasts.

What made it so memorable, though, wasn't really the food. Towards the end of the meal, my grandmother, who is a very quiet woman, stood up and said in front of everyone that she was proud of me. She had left school at twelve to work in the fields, and she told us that she'd always hoped one of her grandchildren would go to university. It was the first time I'd ever heard her say anything like that.

I think about that afternoon whenever I'm struggling with my studies. It reminds me that my achievements don't belong only to me. They also belong to the people who made sacrifices so that I could have choices they never had.`,
        why: {
          fc: "Covers every point in order and builds to a clear emotional high point. Linking is natural and varied ('By the time we arrived', 'What made it so memorable, though', 'Towards the end of the meal', 'It was the first time').",
          lr: "Precise and vivid: 'entrance results', 'in person', 'word had already spread', 'turned up', 'lime leaves', 'nothing was fancy', 'making toasts', 'made sacrifices'.",
          gra: "Wide, accurate range: past perfect and past perfect continuous ('I'd been really anxious', 'had already spread'), a non-defining relative clause ('who is a very quiet woman'), a cleft ('What made it so memorable … wasn't'), reported speech and 'so that' for purpose.",
          pr: "To imitate: a lighter, quicker pace for the family arriving, a slower, softer delivery for the grandmother's words, and clear stress on 'proud' and 'sacrifices'.",
        },
        study: {
          grammar: [
            ["Past perfect continuous for a feeling before a past event", "I'd been really anxious about the results", "Shows a feeling that lasted up to a past moment."],
            ["'By the time' + past simple, past perfect", "By the time we arrived, word had already spread", "Shows one action was finished before another."],
            ["'so that' + could for purpose", "so that I could have choices they never had", "Explains the purpose of an action."],
          ],
          vocab: [
            ["anxious", "worried and nervous"],
            ["relatives", "members of your family"],
            ["achievements", "things you succeed in doing"],
            ["sacrifices", "things you give up to help someone"],
          ],
          phrases: ["in person", "turned up", "nothing was fancy", "making toasts"],
          idioms: [["word had already spread", "the news was already known by many people"]],
          sentences: ["It reminds me that my achievements don't belong only to me."],
        },
      },
      {
        approach: "A surprise meal abroad → who I was with → the dishes → what I learned",
        notes: ["a small restaurant in a mountain town in Japan", "with two classmates on a study trip", "no menu in English, the owner chose for us", "grilled fish, soup, pickles, rice", "trust and hospitality without a shared language"],
        text: `I'm going to describe a meal I had during a study trip to Japan two years ago, in a small mountain town that was famous for its hot springs.

I was with two classmates, and we'd spent the whole day walking, so by the evening we were exhausted and starving. Most restaurants had already closed, but we found a tiny place with only six seats, run by an elderly couple. The problem was that there was no menu in English, and none of us could read Japanese.

The owner clearly understood our situation. He smiled, pointed at himself and then at the kitchen, as if to say, "Leave it to me." We nodded, and over the next hour he brought us a series of small dishes. There was grilled river fish, a clear soup with mushrooms, several kinds of pickled vegetables and the softest rice I've ever eaten. We had no idea what some of the dishes were, but everything was delicious, and his wife kept checking on us with a big smile.

When we tried to pay, the bill was far lower than we had expected, and the couple insisted on giving us some sweets for the train the next morning.

The reason I remember it so clearly is that it changed how I think about travel. I'd been quite nervous about visiting a country where I couldn't speak the language, but that evening showed me that kindness doesn't need translation. Since then, I've tried to do the same for visitors in my own city, even if it's only helping someone order food or find their way.`,
        why: {
          fc: "A coherent narrative with a clear problem, a turning point and a reflective ending. Sequencing is smooth ('by the evening', 'The problem was that', 'over the next hour', 'When we tried to pay', 'Since then').",
          lr: "Natural and precise: 'hot springs', 'exhausted and starving', 'run by an elderly couple', 'Leave it to me', 'pickled vegetables', 'kept checking on us', 'insisted on', 'doesn't need translation'.",
          gra: "Accurate range: past perfect ('had already closed', 'than we had expected'), a reduced relative clause ('run by an elderly couple'), 'as if to say', a superlative with present perfect ('the softest rice I've ever eaten'), and 'insisted on' + -ing.",
          pr: "To imitate: a curious, rising tone when the problem appears, a short pause before the owner's gesture, and warm stress on 'kindness'.",
        },
        study: {
          grammar: [
            ["Reduced relative clause", "a tiny place with only six seats, run by an elderly couple", "Shortens 'which was run by'."],
            ["Superlative + present perfect", "the softest rice I've ever eaten", "Compares with every experience until now."],
            ["'insist on' + -ing", "the couple insisted on giving us some sweets", "Says someone firmly wanted to do something."],
          ],
          vocab: [
            ["exhausted", "extremely tired"],
            ["starving", "very hungry"],
            ["pickled", "kept in vinegar or salt water"],
            ["translation", "changing words into another language"],
          ],
          phrases: ["exhausted and starving", "kept checking on us", "find their way", "far lower than we had expected"],
          idioms: [["Leave it to me", "I will take care of it"]],
          sentences: ["That evening showed me that kindness doesn't need translation."],
        },
      },
    ],
    language: ["in person", "word had already spread", "nothing was fancy", "exhausted and starving", "insisted on", "made sacrifices"],
    part3: [
      {
        q: "Why do people often celebrate important events with a meal?",
        tip: "Give two or three reasons.",
        ideas: ["brings people together", "tradition and sharing", "food as a sign of care"],
        sample: "Mainly because eating together is one of the oldest ways of bringing people together. When everyone sits at the same table, it creates a sense of belonging that's hard to get any other way. Cooking for others is also a way of showing care, especially for older people who may not express their feelings in words. And in most cultures, special dishes are linked to particular occasions, so the meal itself becomes part of the tradition.",
        sample2: "I think it's because a meal slows people down. At a party, people move around and talk briefly, but at a meal they sit together for a couple of hours, which gives them time for proper conversation. That's exactly what you want on an important day.",
        why: "Both answers give developed reasons. 'Bringing people together', 'a sense of belonging', 'express their feelings in words', 'linked to particular occasions', 'slows people down' and 'proper conversation' show precise, flexible language.",
      },
      {
        q: "How have eating habits in your country changed in recent years?",
        tip: "Compare past and present with examples.",
        ideas: ["more eating out and delivery", "fast food and snacks", "busier lives, fewer family meals"],
        sample: "They've changed quite a lot, especially in cities. Families used to eat almost every meal together at home, but now many people work long hours and order food through delivery apps instead. Fast food and sugary drinks have also become much more common among young people. On the positive side, there's growing interest in healthy eating, and you can see more vegetarian restaurants and organic shops than there were ten years ago.",
        sample2: "The biggest change is probably convenience. My grandparents bought fresh food at the market every morning, whereas I often buy ready meals from a convenience store late at night. It saves time, but I think we've lost some of the pleasure of cooking.",
        why: "The answers compare past and present with clear examples and a balanced view. 'Delivery apps', 'sugary drinks', 'On the positive side', 'growing interest in', 'whereas' and 'ready meals' show range and accuracy.",
      },
      {
        q: "Do you think children should learn to cook at school?",
        tip: "Give your opinion with reasons.",
        ideas: ["life skill", "healthier choices", "school time is limited"],
        sample: "Yes, I think it would be really valuable. Cooking is a basic life skill, and children who learn it early are more likely to make healthier choices later, instead of relying on fast food. It also teaches practical maths, like measuring and timing, and encourages teamwork. The main challenge is that schools would need proper kitchens and trained staff, which could be expensive, so it might have to start with simple lessons once a week.",
        sample2: "In principle, yes, but I'm not sure it should replace academic subjects. Perhaps it could be an after-school club, or families could take more responsibility for teaching it at home, as they did in the past.",
        why: "Both answers give a clear view with reasons and a practical limitation. 'A basic life skill', 'more likely to', 'instead of relying on', 'encourages teamwork', 'In principle' and 'take more responsibility for' are precise.",
      },
      {
        q: "Is it better to eat at home or in restaurants?",
        tip: "Compare both and give your view.",
        ideas: ["home is cheaper and healthier", "restaurants are social and convenient", "special occasions"],
        sample: "For everyday meals, I'd say eating at home is better. You know exactly what goes into your food, it's much cheaper, and it gives families a chance to talk without distractions. Restaurants have their place, though. They're great for special occasions, for meeting friends when nobody has space to host, and for trying dishes you'd never cook yourself. So ideally, a mix of both, with home cooking as the norm.",
        sample2: "It depends on your lifestyle. For someone living alone and working twelve-hour days, cooking every night simply isn't realistic, and a cheap local restaurant can actually be healthier than instant noodles at home. The key is choosing places that cook fresh food.",
        why: "The answers weigh both options with reasons and conditions. 'You know exactly what goes into your food', 'without distractions', 'have their place', 'as the norm', 'It depends on' and 'isn't realistic' show careful reasoning.",
      },
    ],
    part3Study: {
      grammar: [
        ["'more likely to' + base form", "children who learn it early are more likely to make healthier choices", "Talks about probability."],
        ["'whereas' for contrast", "whereas I often buy ready meals from a convenience store", "Contrasts two situations."],
        ["'used to' for a past habit", "Families used to eat almost every meal together at home", "Describes a past habit that has changed."],
      ],
      vocab: [
        ["belonging", "the feeling of being part of a group"],
        ["convenience", "being easy and quick to use"],
        ["occasions", "special events"],
        ["distractions", "things that take your attention away"],
      ],
      phrases: ["bringing people together", "On the positive side", "have their place", "as the norm"],
      idioms: [["In principle", "in theory, as a general idea"]],
      sentences: ["When everyone sits at the same table, it creates a sense of belonging that's hard to get any other way."],
    },
  },
  {
    id: "p2-favourite-clothing",
    part: 2,
    topic: "objects",
    title: "A piece of clothing you like wearing",
    cue: "Describe a piece of clothing that you like wearing.",
    points: ["what it is", "where you got it", "when you wear it"],
    explain: "and explain why you like wearing it.",
    thinking: [
      "Pick one item, not a whole outfit, so you can describe it in detail.",
      "Include a small story about how you got it.",
      "Give reasons linked to feelings or memories, not only comfort.",
    ],
    samples: [
      {
        approach: "What it is → how I got it → when I wear it → why it matters",
        notes: ["an old grey denim jacket", "my father's, from the 1990s", "found it in a cupboard when I was sixteen", "cool evenings, travel, exams", "feels like luck and family"],
        text: `The piece of clothing I'd like to talk about is an old grey denim jacket, which originally belonged to my father.

He bought it in the 1990s, when he was a student, and he wore it almost every day for years. By the time I was born, it had been pushed to the back of a cupboard and forgotten. I discovered it when I was about sixteen, while we were clearing out the house before moving, and I asked if I could keep it. My father laughed and said it was falling apart, but he let me have it anyway.

It isn't exactly in perfect condition. The colour has faded, one of the pockets has a small tear, and the buttons don't all match, because my mother replaced a couple of them. Even so, it fits me surprisingly well, and it's become part of who I am.

I wear it mostly in the cooler months, from November to February, and it's my first choice whenever I travel, because it goes with everything and it has plenty of pockets for tickets and a phone. I've also worn it to every important exam I've taken since high school, including my IELTS test. I'm not really superstitious, but it feels like a lucky charm.

I think the main reason I love it is the connection it gives me to my father when he was my age. He's told me lots of stories about what he did while he was wearing it, like travelling across the country by train with his friends. When I put it on, I feel as if I'm carrying a little bit of that history with me.`,
        why: {
          fc: "Covers all points in a logical order with a clear story and a reflective conclusion. Linking is smooth and varied ('By the time I was born', 'Even so', 'I think the main reason', 'When I put it on').",
          lr: "Precise and descriptive: 'originally belonged to', 'clearing out the house', 'falling apart', 'faded', 'a small tear', 'goes with everything', 'a lucky charm', 'part of who I am'.",
          gra: "Accurate range: passive past perfect ('had been pushed … and forgotten'), a non-defining relative clause, present perfect for experience ('every important exam I've taken'), concession with 'Even so', and 'as if' for an imagined feeling.",
          pr: "To imitate: a light, amused tone for the father's reaction, clear stress on 'faded', 'tear' and 'match', and a slower, thoughtful pace at the end.",
        },
        study: {
          grammar: [
            ["Passive past perfect", "it had been pushed to the back of a cupboard and forgotten", "Describes what had happened to something before a past time."],
            ["'Even so' for concession", "Even so, it fits me surprisingly well", "Means 'despite that'."],
            ["'feel as if' + clause", "I feel as if I'm carrying a little bit of that history with me", "Describes an imagined feeling."],
          ],
          vocab: [
            ["denim", "strong cotton cloth used for jeans"],
            ["faded", "lighter in colour than before"],
            ["tear", "a hole where cloth has been pulled apart"],
            ["superstitious", "believing some things bring luck"],
          ],
          phrases: ["clearing out the house", "falling apart", "goes with everything", "part of who I am"],
          idioms: [["a lucky charm", "something you believe brings good luck"]],
          sentences: ["When I put it on, I feel as if I'm carrying a little bit of that history with me."],
        },
      },
      {
        approach: "What it is → a gift with a story → when I wear it → why I like it",
        notes: ["a blue silk ao dai", "made by a tailor in Hoi An for my graduation", "my aunt paid and chose the fabric with me", "Tet, weddings, my graduation photos", "elegant, traditional, makes me stand straighter"],
        text: `I'm going to describe a pale blue ao dai, which is the traditional long dress worn in Vietnam, usually over loose trousers.

It was a graduation present from my aunt. Instead of just buying one, she took me to a tailor's shop in Hoi An, which is famous for its tailors, so that it could be made especially for me. We spent a whole morning choosing the fabric. I wanted something bright at first, but my aunt persuaded me to go for a soft blue silk with a very faint pattern of bamboo leaves, and I'm so glad she did. The tailor measured me in about twenty places, and I had to go back twice for fittings before it was finished.

I don't wear it often, because it's quite delicate and I want it to last. I keep it for special occasions: the first day of the Lunar New Year, family weddings and, of course, my graduation ceremony, where most of my photos were taken in it.

There are a few reasons I love wearing it. First, it's simply beautiful. The silk moves when you walk, and the colour seems to change slightly in different light. Second, it makes me feel connected to my culture, especially now that so many young people only wear Western-style clothes. And finally, it changes the way I move. You can't really slouch in an ao dai, so I find myself standing up straighter and walking more calmly, which gives me a bit more confidence.

Every time I wear it, I also think of that morning with my aunt, which makes it even more special.`,
        why: {
          fc: "Fully developed and well organised, with a clear explanation of the item, a story, usage and three signposted reasons ('First', 'Second', 'And finally'). The ending links back to the opening story.",
          lr: "Precise and culturally specific: 'tailor's shop', 'persuaded me to go for', 'a very faint pattern', 'fittings', 'delicate', 'slouch', 'connected to my culture', 'Western-style clothes'.",
          gra: "Accurate range: a reduced relative clause ('worn in Vietnam'), passive with 'could be made', 'persuaded' + object + to-infinitive, ellipsis ('I'm so glad she did'), 'now that' for a reason, and 'find myself' + -ing.",
          pr: "To imitate: careful pronunciation of the Vietnamese words, a soft, admiring tone for the silk, and clear stress on 'First', 'Second' and 'finally'.",
        },
        study: {
          grammar: [
            ["'persuade' + object + to-infinitive", "my aunt persuaded me to go for a soft blue silk", "Says someone made another person decide to do something."],
            ["Ellipsis with 'did'", "and I'm so glad she did", "Avoids repeating the whole verb phrase."],
            ["'find oneself' + -ing", "I find myself standing up straighter", "Describes something you notice yourself doing."],
          ],
          vocab: [
            ["tailor", "a person who makes clothes to fit one customer"],
            ["fabric", "cloth"],
            ["delicate", "easily damaged"],
            ["slouch", "sit or stand with your shoulders forward"],
          ],
          phrases: ["go for", "special occasions", "Western-style clothes", "standing up straighter"],
          idioms: [["I'm so glad she did", "I'm happy with the choice now"]],
          sentences: ["You can't really slouch in an ao dai, so I find myself standing up straighter and walking more calmly, which gives me a bit more confidence."],
        },
      },
    ],
    language: ["originally belonged to", "falling apart", "goes with everything", "a lucky charm", "persuaded me to go for", "part of who I am"],
    part3: [
      {
        q: "Why do some people spend a lot of money on clothes?",
        tip: "Give two or three reasons.",
        ideas: ["status and image", "quality lasts longer", "social media pressure"],
        sample: "For some people, clothes are a way of showing status. Wearing an expensive brand sends a message about success, especially in jobs where first impressions matter. Others genuinely care about quality and believe that one well-made coat will last much longer than several cheap ones. And social media plays a big part these days, because people feel pressure to look good in photos and not to be seen in the same outfit twice.",
        sample2: "I think some people simply enjoy fashion as a hobby, the same way others spend money on cameras or football tickets. As long as they can afford it, I don't see a problem with that.",
        why: "Both answers give several developed reasons. 'A way of showing status', 'sends a message about', 'first impressions matter', 'well-made', 'plays a big part' and 'the same way others' show precise, flexible language.",
      },
      {
        q: "Do you think school uniforms are a good idea?",
        tip: "Give your opinion with reasons.",
        ideas: ["equality between students", "less time choosing clothes", "less personal expression"],
        sample: "On the whole, yes. Uniforms reduce visible differences between rich and poor students, which can help prevent bullying and pressure to buy expensive clothes. They also save families time and money every morning. The main drawback is that teenagers have fewer chances to express their personality, so I think schools could allow a little flexibility, like choosing between a few colours or styles.",
        sample2: "I'm not completely convinced. Uniforms can be expensive for families who have to buy several sets, and children grow so quickly. Simple rules about what's appropriate might work just as well, and they would still let students show some individuality.",
        why: "The answers give a clear view with reasons and a limitation. 'On the whole', 'visible differences', 'prevent bullying', 'The main drawback is that', 'a little flexibility' and 'just as well' are precise.",
      },
      {
        q: "How has the clothing industry affected the environment?",
        tip: "Explain the problem and suggest a solution.",
        ideas: ["fast fashion and waste", "water and chemicals", "buying less, second-hand"],
        sample: "Quite badly, especially because of fast fashion. Clothes are produced so cheaply and quickly that people buy far more than they need and throw them away after a few wears, so huge amounts end up in landfill. Making fabric also uses enormous quantities of water and chemicals, which can pollute rivers near factories. I think the most effective solutions are buying fewer, better-quality items, repairing clothes, and making second-hand shopping more normal.",
        sample2: "The industry creates a lot of waste, but I think consumers have real power here. If people refuse to buy from brands that pollute, companies will change faster than they would because of any law.",
        why: "Both answers explain causes and effects and suggest solutions. 'Fast fashion', 'after a few wears', 'end up in landfill', 'enormous quantities', 'pollute rivers' and 'consumers have real power' show range and accuracy.",
      },
      {
        q: "Will traditional clothes still be worn in the future?",
        tip: "Make a prediction with reasons.",
        ideas: ["special occasions", "tourism and identity", "modern designs"],
        sample: "I think they will, but mainly for special occasions rather than everyday life. Traditional clothes are strongly linked to national identity, so people will probably keep wearing them for festivals, weddings and graduations. In fact, young designers are already creating modern versions with new colours and shorter cuts, which makes them more attractive to younger people. So rather than disappearing, I think they'll keep changing.",
        sample2: "Probably less and less in daily life, because they're often less practical for work or riding a motorbike. But as countries become more global, people may value them even more as a symbol of where they come from.",
        why: "The answers make a reasoned prediction with a balanced view. 'Strongly linked to national identity', 'In fact', 'modern versions', 'rather than disappearing', 'less and less' and 'a symbol of where they come from' show flexible language.",
      },
    ],
    part3Study: {
      grammar: [
        ["'so' + adverb + 'that'", "Clothes are produced so cheaply and quickly that people buy far more than they need", "Shows a cause and its result."],
        ["Gerund phrase as a subject", "Wearing an expensive brand sends a message about success", "Uses an -ing phrase as the subject."],
        ["'rather than' + -ing", "rather than disappearing, I think they'll keep changing", "Compares two possibilities."],
      ],
      vocab: [
        ["status", "a person's position in society"],
        ["landfill", "a place where waste is buried"],
        ["identity", "who a person or group is"],
        ["drawback", "a disadvantage"],
      ],
      phrases: ["first impressions matter", "end up in landfill", "On the whole", "less and less"],
      idioms: [["plays a big part", "is an important cause or factor"]],
      sentences: ["So rather than disappearing, I think they'll keep changing."],
    },
  },
  {
    id: "p2-time-offline",
    part: 2,
    topic: "experiences",
    title: "A time you had no internet",
    cue: "Describe a time when you could not use the internet for a while.",
    points: ["when it happened", "why you could not use it", "what you did instead"],
    explain: "and explain how you felt about it.",
    thinking: [
      "Pick a real situation: a trip, a power cut, a broken phone, or a choice you made.",
      "Spend most of the time on what you did instead, because that is the interesting part.",
      "Be honest about mixed feelings: stress at first, then something positive.",
    ],
    samples: [
      {
        approach: "When and why → first reaction → what I did instead → how I felt",
        notes: ["a typhoon last October", "power and internet down for four days", "panicked about work and family", "board games, cooking together, talking to neighbours", "stressful but brought us closer"],
        text: `The time I'd like to describe happened last October, when a typhoon hit the coastal city where my family lives. I was visiting them for a long weekend, and the storm knocked out the electricity and the mobile network for almost four days.

At first I found it really stressful. I had a work deadline that week, and I couldn't even send a message to my manager to explain what had happened. I kept picking up my phone out of habit and checking for a signal, even though I knew perfectly well there wasn't one.

Once the wind died down, though, we had no choice but to get on with things in the old way. My parents dug out a box of candles and an old board game that I hadn't played since I was about ten. We cooked everything in the fridge on a gas stove before it went off, and we invited the neighbours round to share it, because their food was going to waste as well. In the evenings we sat outside in the dark, and my father told stories about storms he remembered from his childhood, which I'd never heard before.

Looking back, my feelings were quite mixed. I was anxious about work, and of course the storm caused real damage, so it wasn't a holiday. But I also realised how rarely I give my family my full attention when I'm with them. Normally I'm half-listening while I scroll through my phone.

Since then, I've made a small rule for myself. When I visit my parents, my phone stays in my bag during meals. It's a tiny change, but it came directly from those four days.`,
        why: {
          fc: "Covers all points in a clear sequence with a strong reflective ending. Linking is natural ('At first', 'Once the wind died down, though', 'Looking back', 'Since then').",
          lr: "Precise and idiomatic: 'knocked out the electricity', 'out of habit', 'died down', 'had no choice but to', 'get on with things', 'dug out', 'went off', 'going to waste', 'my full attention', 'half-listening'.",
          gra: "Wide, accurate range: past perfect in reported situations, 'kept' + -ing, 'Once' + past simple, 'was going to' for a future in the past, a non-defining relative clause and present perfect for a result ('I've made a small rule').",
          pr: "To imitate: a tense, quicker pace for the storm, a calmer pace for the evenings by candlelight, and clear stress on 'full attention' and 'tiny change'.",
        },
        study: {
          grammar: [
            ["'kept' + -ing for a repeated action", "I kept picking up my phone out of habit", "Shows an action repeated again and again."],
            ["'had no choice but to' + base form", "we had no choice but to get on with things in the old way", "Says there was only one possible action."],
            ["Present perfect for a lasting result", "Since then, I've made a small rule for myself", "Links a past change to the present."],
          ],
          vocab: [
            ["typhoon", "a very strong tropical storm"],
            ["deadline", "the time by which work must be finished"],
            ["signal", "the connection a phone needs to work"],
            ["damage", "physical harm to things"],
          ],
          phrases: ["out of habit", "died down", "get on with things", "going to waste"],
          idioms: [["knocked out the electricity", "stopped the power from working"]],
          sentences: ["But I also realised how rarely I give my family my full attention when I'm with them."],
        },
      },
      {
        approach: "A choice to go offline → why → what I did → how I felt",
        notes: ["a week-long hiking trip in the north", "chose to leave my phone switched off", "worried I'd miss news and messages", "walked, read paper books, wrote a diary, talked to locals", "calmer, sleep improved, now one offline day a week"],
        text: `I'm going to talk about a week last spring when I chose not to use the internet at all, which was quite unusual for me.

I'd been working very long hours and I felt constantly tired and distracted, so I booked a week-long hiking trip in the mountains in the north of Vietnam. Some of the villages there have very weak signal anyway, but I decided to go one step further and switch my phone off completely, apart from one call home each evening from the guesthouse phone.

The first two days were harder than I'd expected. I kept reaching for my pocket, and I was worried that I'd miss something important. By the third day, though, something changed. Without notifications, I started noticing things I'd normally walk straight past, like the sound of the streams and the way farmers worked together on the terraced fields. I read two paper novels, which I hadn't done in years, and I kept a diary for the first time since school. I also had long conversations with our guide, who taught me a few words of the local language.

I came back feeling calmer than I had for months. My sleep had improved, and I could concentrate for longer without wanting to check something. Of course, there were about three hundred unread emails waiting for me, but the world hadn't ended, and very few of them actually needed an answer.

Since that trip, I've kept one evening a week completely offline. It sounds simple, but it's made a real difference to how I feel, and I'd recommend it to anyone who feels overwhelmed.`,
        why: {
          fc: "Coherent and fully developed, moving from the reason for the choice to the change over the week and a lasting result. Signposting is clear ('The first two days', 'By the third day, though', 'Of course', 'Since that trip').",
          lr: "Natural and precise: 'constantly tired and distracted', 'go one step further', 'apart from', 'notifications', 'walk straight past', 'terraced fields', 'the world hadn't ended', 'overwhelmed'.",
          gra: "Accurate range: past perfect continuous ('I'd been working'), comparatives with past perfect ('harder than I'd expected', 'calmer than I had for months'), 'would' in reported worries, a non-defining relative clause, and present perfect for a result.",
          pr: "To imitate: a slower, relaxed pace for the mountain description, a light, amused tone for the unread emails, and clear stress on 'switch my phone off completely'.",
        },
        study: {
          grammar: [
            ["Comparative + past perfect", "The first two days were harder than I'd expected", "Compares reality with an earlier expectation."],
            ["Past perfect continuous for a cause", "I'd been working very long hours and I felt constantly tired", "Explains a feeling caused by a longer earlier activity."],
            ["'Without' + noun", "Without notifications, I started noticing things", "Says what happens when something is missing."],
          ],
          vocab: [
            ["distracted", "unable to give full attention"],
            ["notifications", "messages that appear on a phone screen"],
            ["terraced", "cut into steps on a hillside"],
            ["overwhelmed", "feeling there is too much to deal with"],
          ],
          phrases: ["go one step further", "apart from", "walk straight past", "made a real difference"],
          idioms: [["the world hadn't ended", "nothing terrible had happened"]],
          sentences: ["Since that trip, I've kept one evening a week completely offline."],
        },
      },
    ],
    language: ["out of habit", "had no choice but to", "get on with things", "go one step further", "made a real difference", "overwhelmed"],
    part3: [
      {
        q: "Why do some people find it difficult to spend time without their phones?",
        tip: "Give two or three reasons.",
        ideas: ["apps designed to hold attention", "fear of missing out", "work expectations"],
        sample: "Partly because apps are deliberately designed to hold our attention. Every notification gives a small reward, so checking becomes a habit before we realise it. There's also a fear of missing out: people worry that friends are talking or that news is breaking without them. And for many workers, being reachable at all times is almost expected now, so switching off can feel risky rather than relaxing.",
        sample2: "I think it's because phones have replaced so many other things. They're our map, camera, bank and diary all at once, so leaving one behind feels like losing several tools at the same time, not only a way to chat.",
        why: "Both answers give developed causes. 'Deliberately designed', 'hold our attention', 'a small reward', 'fear of missing out', 'being reachable at all times' and 'all at once' show precise, flexible language.",
      },
      {
        q: "Should schools limit students' use of phones?",
        tip: "Give your opinion with reasons.",
        ideas: ["concentration in class", "social skills at break time", "phones useful for learning"],
        sample: "I think some limits are sensible. When phones are on desks, students are constantly tempted to check them, which damages concentration and makes teaching much harder. Banning them at break time can also encourage children to talk and play together. However, a complete ban may go too far, because phones can be useful for research or language apps. So I'd support keeping them away during lessons unless the teacher asks students to use them.",
        sample2: "Yes, particularly for younger children. They don't yet have the self-control to put a phone away when they should, so clear rules actually help them rather than punishing them. Older teenagers could gradually be given more freedom as they show they can manage it.",
        why: "The answers give a clear view with reasons and a limitation. 'Constantly tempted', 'damages concentration', 'may go too far', 'unless the teacher asks', 'self-control' and 'rather than punishing them' are precise.",
      },
      {
        q: "Has the internet improved the way people communicate?",
        tip: "Give a balanced answer.",
        ideas: ["instant contact across the world", "shorter, shallower messages", "misunderstandings without tone"],
        sample: "In many ways, yes. It's made it possible to stay in touch with family abroad for free, to work with people in other countries and to share information instantly. On the other hand, a lot of communication has become shorter and less thoughtful. People send quick messages instead of having proper conversations, and without tone of voice, it's easy for a short reply to be misunderstood. So I'd say it's improved the quantity of communication more than the quality.",
        sample2: "Overall, I think it has, especially for people who are shy or live far from others. Online groups help people find others with the same interests, which wasn't possible when communication depended on where you lived.",
        why: "Both answers weigh advantages and disadvantages with examples. 'Stay in touch', 'instantly', 'less thoughtful', 'tone of voice', 'the quantity … more than the quality' and 'depended on where you lived' show range and accuracy.",
      },
      {
        q: "What might happen if the internet stopped working for a whole country for a week?",
        tip: "Imagine the effects and give examples.",
        ideas: ["banking and shops stop", "transport and hospitals affected", "people rediscover face-to-face contact"],
        sample: "It would be very serious, because so much depends on it now. Electronic payments would stop, so shops and restaurants that don't keep cash couldn't sell anything. Banks, airlines and even hospitals rely on online systems, so there would be delays and possibly dangerous mistakes. Businesses would lose huge amounts of money. On a personal level, people might rediscover face-to-face contact, but I think the economic damage would far outweigh any benefits.",
        sample2: "In the first few days there would probably be confusion and even panic, especially as people couldn't get information. After that, I imagine communities would organise themselves, with radio and noticeboards becoming important again, a bit like during a natural disaster.",
        why: "The answers make reasoned predictions with clear consequences. 'So much depends on it', 'rely on online systems', 'On a personal level', 'far outweigh', 'organise themselves' and 'a bit like' show flexible, accurate language and good use of conditionals.",
      },
    ],
    part3Study: {
      grammar: [
        ["Second conditional for an imagined situation", "Electronic payments would stop, so shops and restaurants that don't keep cash couldn't sell anything", "Describes the results of an imagined event."],
        ["'make it possible' + to-infinitive", "It's made it possible to stay in touch with family abroad for free", "Says what something allows people to do."],
        ["Gerund phrase as a subject", "being reachable at all times is almost expected now", "Uses an -ing phrase as the subject."],
      ],
      vocab: [
        ["deliberately", "on purpose"],
        ["reachable", "possible to contact"],
        ["tempted", "wanting to do something you should not"],
        ["outweigh", "be greater or more important than"],
      ],
      phrases: ["fear of missing out", "stay in touch", "tone of voice", "On a personal level"],
      idioms: [["go too far", "do more than is reasonable"]],
      sentences: ["So I'd say it's improved the quantity of communication more than the quality."],
    },
  },
  {
    id: "p2-pleasant-sound",
    part: 2,
    topic: "nature",
    title: "A sound you enjoy hearing",
    cue: "Describe a sound that you enjoy hearing.",
    points: ["what the sound is", "where you usually hear it", "how often you hear it"],
    explain: "and explain why you enjoy hearing it.",
    thinking: [
      "Choose a sound with a place and a feeling attached, such as rain, birds, a market or an instrument.",
      "Use your senses: describe what the sound is like and what you see or feel at the same time.",
      "Link your reason to a memory or to how it changes your mood.",
    ],
    samples: [
      {
        approach: "The sound → where I hear it → how often → why it calms me",
        notes: ["heavy rain on a tin roof", "my grandparents' house, rainy season", "summer afternoons, less often now", "childhood naps, safe and cosy", "rain apps when I can't sleep"],
        text: `The sound I'd like to talk about is heavy rain falling on a tin roof. It's a deep, steady drumming that gets louder and softer as the rain changes, and to me it's one of the most relaxing sounds in the world.

I mostly associate it with my grandparents' house in the countryside. Their kitchen and the back room have metal roofs, and in the rainy season, from about June to September, there are huge storms almost every afternoon. When I was a child, I spent every summer holiday there, so I must have heard that sound hundreds of times.

These days I only visit a few times a year, so I don't hear it as often as I'd like. My flat in the city has a concrete roof, which means that even in a storm you can hardly hear the rain at all.

I think the main reason I love it is that it takes me straight back to my childhood. After lunch, my grandmother used to make us lie down for a nap, and I'd listen to the rain getting heavier and heavier until I fell asleep. I remember feeling completely safe and cosy, as if nothing outside could reach me.

It also has a practical effect. Because the noise is so constant, it covers up other sounds and stops my mind from racing. In fact, when I'm stressed before an exam and can't get to sleep, I sometimes play a recording of rain on a roof on my phone. It isn't quite the same as the real thing, but it works surprisingly well.

So for me, that sound isn't just weather. It's a mixture of memory, comfort and rest.`,
        why: {
          fc: "Covers every point with a clear structure and a neat conclusion. Linking is varied and natural ('I mostly associate it with', 'These days', 'I think the main reason', 'It also has a practical effect', 'So for me').",
          lr: "Vivid and precise: 'tin roof', 'steady drumming', 'associate it with', 'concrete roof', 'takes me straight back', 'cosy', 'stops my mind from racing', 'the real thing'.",
          gra: "Accurate range: a modal of deduction in the past ('must have heard'), 'used to' and 'would' for past habits, 'make' + object + base form, a comparative repeated for gradual change ('heavier and heavier'), and 'as if' for an imagined feeling.",
          pr: "To imitate: a slow, soft rhythm when describing the rain, clear stress on 'safe and cosy', and a falling, calm tone in the final sentence.",
        },
        study: {
          grammar: [
            ["'must have' + past participle for a deduction", "I must have heard that sound hundreds of times", "Says you are sure about the past from evidence."],
            ["Repeated comparative for gradual change", "the rain getting heavier and heavier", "Shows something increasing step by step."],
            ["'stop' + object + 'from' + -ing", "it covers up other sounds and stops my mind from racing", "Says something prevents an action."],
          ],
          vocab: [
            ["steady", "continuing in a regular way"],
            ["associate", "connect in your mind"],
            ["concrete", "a hard building material"],
            ["cosy", "warm, comfortable and safe"],
          ],
          phrases: ["takes me straight back", "stops my mind from racing", "the real thing", "covers up other sounds"],
          idioms: [["my mind from racing", "thoughts moving too fast to relax"]],
          sentences: ["So for me, that sound isn't just weather."],
        },
      },
      {
        approach: "The sound → where and when → what it shows me → why I enjoy it",
        notes: ["the morning market waking up", "the street below my flat, 5 to 6 a.m.", "almost every day", "voices, scooters, sizzling oil, a radio", "the city coming alive, energy for the day"],
        text: `I'm going to describe a sound that some people might find annoying, but I really love: the noise of the morning market waking up in the street below my flat.

It starts at around five in the morning, while it's still dark. First you hear the scooters arriving, loaded with vegetables and baskets of fruit. Then the sellers start calling to each other and laying out their goods on the pavement, and a little later there's the sizzling sound of oil as the food stalls start frying spring rolls and doughnuts. Somewhere there's always an old radio playing the morning news.

I hear it almost every day, because my bedroom window faces the street. At weekends I sometimes wish I could sleep a bit longer, but on most days I actually wake up before my alarm and just lie there listening for a few minutes.

The reason I enjoy it is that it feels like listening to the city coming alive. Each sound tells me something about what's happening: whether it's busy, whether it's raining, even what the stalls are cooking. It's very different from the quiet suburb where I grew up, and when I first moved here, I found it overwhelming. Over time, though, I've grown fond of it.

It also gives me a sense of energy. Hearing so many people already working hard before sunrise motivates me to get up and start my own day instead of reaching for my phone. When I stayed in a very quiet hotel on a business trip recently, I actually found it hard to wake up properly, and I realised how much I'd come to depend on that early-morning noise.`,
        why: {
          fc: "Well organised, moving through the sound in time order, then frequency and two developed reasons. Sequencing is clear and natural ('First', 'Then', 'a little later', 'Over time, though', 'It also gives me').",
          lr: "Precise and sensory: 'loaded with', 'laying out their goods', 'sizzling', 'spring rolls', 'coming alive', 'suburb', 'overwhelming', 'grown fond of', 'come to depend on'.",
          gra: "Accurate range: a relative clause with 'that some people might find annoying', 'wish' + could, a gerund subject ('Hearing so many people … motivates me'), present perfect for gradual change ('I've grown fond of it') and past perfect ('how much I'd come to depend on').",
          pr: "To imitate: a lively rhythm when listing the sounds, a contrast in tone for the quiet hotel, and clear stress on 'coming alive' and 'grown fond'.",
        },
        study: {
          grammar: [
            ["'wish' + could for a present wish", "I sometimes wish I could sleep a bit longer", "Describes something you would like but cannot have."],
            ["Gerund phrase as a subject", "Hearing so many people already working hard before sunrise motivates me", "Uses an -ing phrase as the subject."],
            ["'come to' + verb for gradual change", "how much I'd come to depend on that early-morning noise", "Shows a change that happened slowly."],
          ],
          vocab: [
            ["sizzling", "the sound of food frying in hot oil"],
            ["suburb", "a quiet area on the edge of a city"],
            ["overwhelming", "too strong to deal with easily"],
            ["motivates", "gives you a reason or energy to act"],
          ],
          phrases: ["laying out their goods", "coming alive", "before my alarm", "reaching for my phone"],
          idioms: [["grown fond of", "slowly started to like"]],
          sentences: ["Each sound tells me something about what's happening: whether it's busy, whether it's raining, even what the stalls are cooking."],
        },
      },
    ],
    language: ["associate it with", "takes me straight back", "stops my mind from racing", "coming alive", "grown fond of", "the real thing"],
    part3: [
      {
        q: "Why do some people like to listen to natural sounds, such as rain or the sea?",
        tip: "Give two or three reasons.",
        ideas: ["relaxing and steady", "covers city noise", "memories of holidays"],
        sample: "Mostly because natural sounds tend to be steady and predictable, which helps the mind slow down. Unlike traffic or voices, they don't demand our attention, so they make it easier to relax or fall asleep. For people living in noisy cities, they also mask other sounds. And for many of us, the sound of the sea or rain is connected to happy memories, such as holidays or childhood, so it brings back a positive feeling.",
        sample2: "I think humans spent thousands of years living close to nature, so these sounds feel familiar and safe to us. Modern city life is quite new by comparison, and perhaps our brains haven't fully adjusted to it.",
        why: "Both answers give developed reasons. 'Steady and predictable', 'helps the mind slow down', 'demand our attention', 'mask other sounds', 'brings back a positive feeling' and 'by comparison' show precise, flexible language.",
      },
      {
        q: "Is noise pollution a serious problem in cities?",
        tip: "Explain the effects and give examples.",
        ideas: ["traffic and construction", "sleep and health", "stress and concentration"],
        sample: "I believe it is, although people often underestimate it. In many cities, traffic, construction and loudspeakers create noise almost twenty-four hours a day. Over time, this can disturb sleep, raise stress levels and make it harder for children to concentrate at school. Unlike air pollution, you can't see it, so it rarely gets the same attention from governments, even though it affects people's health every day.",
        sample2: "It depends on the city, but in places with millions of motorbikes, like Hanoi, it's definitely a problem. Many people have simply got used to it, which doesn't mean it isn't harming them. Doctors have linked long-term noise to poor sleep and high blood pressure.",
        why: "The answers explain effects with examples and a comparison. 'Underestimate', 'twenty-four hours a day', 'disturb sleep', 'raise stress levels', 'Unlike air pollution', 'got used to it' and 'harming them' show range and accuracy.",
      },
      {
        q: "What can governments do to make cities quieter?",
        tip: "Suggest two or three practical measures.",
        ideas: ["electric vehicles", "rules on construction hours", "parks and green barriers"],
        sample: "There are several practical steps. Encouraging electric buses and motorbikes would make a big difference, because engines and horns are the main source of noise in many cities. Governments could also set clear limits on construction hours and fine businesses that play loud music late at night. In the long term, planting trees and creating more parks helps too, because green spaces absorb sound and give people quiet places to go.",
        sample2: "Enforcement is the key, I think. Many cities already have noise rules, but they're rarely applied. Even a few well-publicised fines could change people's behaviour quite quickly, as happened when helmet laws were finally enforced.",
        why: "Both answers suggest realistic measures with reasons. 'Make a big difference', 'the main source of', 'set clear limits on', 'In the long term', 'absorb sound', 'Enforcement is the key' and 'well-publicised fines' are precise.",
      },
      {
        q: "Do you think silence is becoming rarer in modern life?",
        tip: "Give your view with reasons and an example.",
        ideas: ["constant background noise", "headphones and screens", "people seek retreats"],
        sample: "Yes, I think genuine silence is becoming quite rare. Even when it's quiet outside, many of us fill every moment with music, videos or podcasts, so we hardly ever hear nothing at all. Interestingly, this has created a demand for silence as a kind of luxury. Some people now pay for meditation retreats or quiet cafes where phones aren't allowed, which would have seemed strange a generation ago.",
        sample2: "In cities, definitely, but not everywhere. If you go to the mountains or a remote village, you can still find real silence. The difference is that people now have to make an effort to look for it.",
        why: "The answers give a clear view with examples and an interesting development. 'Genuine silence', 'fill every moment', 'hardly ever', 'a kind of luxury', 'meditation retreats', 'would have seemed strange' and 'make an effort' show flexible language.",
      },
    ],
    part3Study: {
      grammar: [
        ["'Unlike' + noun for contrast", "Unlike air pollution, you can't see it", "Contrasts two things at the start of a sentence."],
        ["'would have seemed' for a past viewpoint", "which would have seemed strange a generation ago", "Imagines how people in the past would react."],
        ["Gerund phrase as a subject", "Encouraging electric buses and motorbikes would make a big difference", "Uses an -ing phrase as the subject."],
      ],
      vocab: [
        ["predictable", "happening in a way you expect"],
        ["underestimate", "think something is smaller or less serious than it is"],
        ["absorb", "take in and reduce"],
        ["retreats", "quiet places where people go to rest or think"],
      ],
      phrases: ["make a big difference", "In the long term", "got used to it", "hardly ever"],
      idioms: [["Enforcement is the key", "applying the rules is the most important thing"]],
      sentences: ["Interestingly, this has created a demand for silence as a kind of luxury."],
    },
  },
  {
    id: "p2-competition",
    part: 2,
    topic: "activities",
    title: "A competition you took part in",
    cue: "Describe a competition that you took part in.",
    points: ["what the competition was", "when and where it took place", "how you prepared for it"],
    explain: "and explain how you felt about the result.",
    thinking: [
      "Any competition works: a sports match, a quiz, a speech contest, a cooking or design challenge.",
      "Spend time on the preparation, because it gives you plenty to say.",
      "A result that went badly can make an even better answer if you explain what you learned.",
    ],
    samples: [
      {
        approach: "What and when → preparation → the day → how I felt about the result",
        notes: ["English speech contest, city level", "Year 11, held at the city theatre", "wrote and rewrote the speech, practised with my teacher", "nerves, forgot one line, kept going", "came third, proud but learned from it"],
        text: `The competition I'd like to talk about was an English speech contest for secondary school students in my city. I took part when I was in Year 11, and the final was held in the city theatre in front of about four hundred people.

Each speaker had to give a five-minute speech on the topic "The world I want to live in". I chose to talk about plastic pollution in our rivers, because I'd seen it get worse near my grandparents' village.

I prepared for nearly two months. I must have rewritten the speech at least ten times, cutting anything that sounded too much like a textbook. My English teacher stayed after school twice a week to listen to me, and she was very honest. She told me my ideas were good but I spoke far too fast when I was nervous. So I practised in front of my family, then recorded myself on my phone and listened back, which was painful but extremely useful.

On the day itself, I was shaking backstage. About two minutes into my speech, I completely forgot one line, and for a second my mind went blank. Fortunately, I remembered my teacher's advice, took a breath, skipped to the next point and kept going. I don't think most of the audience even noticed.

In the end, I came third out of fifteen finalists. Part of me was disappointed, because I'd secretly hoped to win, but mostly I felt proud. I'd stood on a real stage and spoken in a second language without running away. More importantly, the experience taught me that preparation doesn't remove nerves, it just gives you something solid to hold on to when they arrive.`,
        why: {
          fc: "Covers every point in order with a clear build-up to the day and an honest, reflective conclusion. Linking is natural and varied ('On the day itself', 'About two minutes into my speech', 'Fortunately', 'In the end', 'More importantly').",
          lr: "Precise and natural: 'took part', 'too much like a textbook', 'listened back', 'shaking backstage', 'my mind went blank', 'kept going', 'finalists', 'secretly hoped', 'something solid to hold on to'.",
          gra: "Wide, accurate range: passive ('was held'), a modal of deduction in the past ('must have rewritten'), reported speech, past perfect ('I'd seen it get worse', 'I'd secretly hoped'), 'see' + object + base form, and a contrast in the final sentence.",
          pr: "To imitate: a quicker, tense rhythm backstage, a short pause after 'my mind went blank', and clear stress on 'proud' and 'preparation'.",
        },
        study: {
          grammar: [
            ["'must have' + past participle for a deduction", "I must have rewritten the speech at least ten times", "Shows you are almost sure about the past."],
            ["'see' + object + base form", "I'd seen it get worse near my grandparents' village", "Describes something you watched happen."],
            ["Reported speech", "She told me my ideas were good but I spoke far too fast", "Reports what someone said, with tenses moved back."],
          ],
          vocab: [
            ["contest", "a competition"],
            ["finalists", "people who reach the last stage of a competition"],
            ["backstage", "behind the stage, out of sight"],
            ["disappointed", "sad because something was not as good as hoped"],
          ],
          phrases: ["took part", "listened back", "kept going", "in front of my family"],
          idioms: [["my mind went blank", "I suddenly could not remember anything"]],
          sentences: ["The experience taught me that preparation doesn't remove nerves, it just gives you something solid to hold on to when they arrive."],
        },
      },
      {
        approach: "A team competition → preparation → the final → what the result meant",
        notes: ["university business case competition", "team of four, last March", "three weeks of research, late nights, practice pitches", "a judge's tough question, my teammate's answer", "didn't win, but got an internship offer"],
        text: `I'm going to talk about a business case competition I entered at university last March, together with three classmates.

The idea was that each team received a real problem from a local company, in our case a family-run coffee brand that wanted to start selling abroad. We had three weeks to research the market and then present a plan to a panel of judges, including the company's director.

Preparing for it was intense. We divided the work according to our strengths. I handled the financial forecasts, one teammate looked at competitors, another designed the slides, and the fourth person, who was the best speaker, coordinated the presentation. We met almost every evening in the library, and the final week involved a lot of instant noodles and very little sleep. We also practised our pitch in front of a lecturer, who pointed out several weak spots in our numbers, so I had to rebuild a large part of the financial plan two days before the final.

The final took place in the main hall of the university. Our presentation went smoothly until one judge asked a really tough question about transport costs, which we hadn't fully considered. For a moment, nobody spoke, but then my teammate calmly admitted the gap and explained how we would address it. I think the judges respected that honesty.

We came second, which was frustrating at the time, because we'd been very close. However, a week later the director contacted me and offered me a summer internship, saying he'd been impressed by our financial plan. So although we didn't win the competition, it turned out to be one of the most valuable things I did at university, both for my skills and for my career.`,
        why: {
          fc: "Coherent and fully developed, with a clear task, detailed teamwork, a tense moment and a surprising, positive outcome. Signposting is smooth ('The idea was that', 'Preparing for it was intense', 'For a moment', 'However, a week later', 'So although').",
          lr: "Precise and topic-specific: 'family-run', 'panel of judges', 'financial forecasts', 'competitors', 'coordinated', 'pitch', 'pointed out several weak spots', 'admitted the gap', 'internship', 'turned out to be'.",
          gra: "Accurate range: a gerund subject ('Preparing for it was intense'), non-defining relative clauses, past perfect ('which we hadn't fully considered', 'we'd been very close'), a participle clause ('saying he'd been impressed'), and 'although' for concession.",
          pr: "To imitate: a brisk pace for the teamwork section, a pause for the silence after the tough question, and clear stress on 'honesty' and 'internship'.",
        },
        study: {
          grammar: [
            ["Gerund phrase as a subject", "Preparing for it was intense", "Uses an -ing phrase as the subject."],
            ["Participle clause for a reason or added detail", "offered me a summer internship, saying he'd been impressed by our financial plan", "Adds what someone said at the same time."],
            ["'turn out to be' for an unexpected result", "it turned out to be one of the most valuable things I did at university", "Describes how something finally proved to be."],
          ],
          vocab: [
            ["forecasts", "predictions about the future, often with numbers"],
            ["competitors", "businesses selling similar things"],
            ["coordinated", "organised different parts to work together"],
            ["internship", "a short period of work to gain experience"],
          ],
          phrases: ["according to our strengths", "pointed out several weak spots", "went smoothly", "admitted the gap"],
          idioms: [["turned out to be", "was finally discovered to be"]],
          sentences: ["I think the judges respected that honesty."],
        },
      },
    ],
    language: ["took part", "my mind went blank", "kept going", "pointed out several weak spots", "went smoothly", "turned out to be"],
    part3: [
      {
        q: "Why do people enjoy taking part in competitions?",
        tip: "Give two or three reasons.",
        ideas: ["challenge and achievement", "recognition and prizes", "team spirit"],
        sample: "For a lot of people, it's the challenge itself. Competing gives you a clear goal and a reason to push yourself harder than you would on your own. Winning, or even doing better than expected, brings a strong sense of achievement and sometimes public recognition. And in team competitions, there's a special kind of friendship that comes from working towards the same target under pressure, which many people remember long afterwards.",
        sample2: "I think some people simply enjoy the excitement. The nerves before a match or a final make them feel alive, a bit like the thrill people get from a roller coaster, even if they don't win.",
        why: "Both answers give developed reasons. 'The challenge itself', 'push yourself harder', 'a strong sense of achievement', 'public recognition', 'under pressure', 'feel alive' and 'the thrill' show precise, flexible language.",
      },
      {
        q: "Do you think competition at school is good for children?",
        tip: "Give a balanced view.",
        ideas: ["motivation to try harder", "stress and fear of failure", "the right kind of competition"],
        sample: "It can be, if it's handled well. A little competition motivates children to try harder and teaches them how to win and lose gracefully, which is an important life skill. The danger is when everything becomes a ranking, because children who are always near the bottom may lose confidence and stop trying. So I think schools should balance competition with cooperation and reward improvement, not only the top results.",
        sample2: "Too much of it is harmful, in my view. In my country, the pressure of exam rankings is already enormous, and many students feel their worth depends on their score. Children need space to learn without constantly being compared.",
        why: "The answers weigh both sides with conditions. 'If it's handled well', 'win and lose gracefully', 'everything becomes a ranking', 'lose confidence', 'reward improvement', 'their worth depends on' and 'constantly being compared' are precise.",
      },
      {
        q: "Should winners of competitions always receive prizes?",
        tip: "Give your opinion with reasons.",
        ideas: ["prizes motivate", "pressure on the result", "certificates and recognition"],
        sample: "Not necessarily. Prizes can attract more participants and reward hard work, especially in big events where people invest a lot of time. However, if the prize is too valuable, people may focus only on winning, and in extreme cases they might even cheat. For children's competitions in particular, I think a certificate or public recognition is enough, because the main aim should be learning and enjoyment rather than money.",
        sample2: "I think some kind of reward is fair, because it shows respect for the effort involved. It doesn't have to be expensive, though. Even a small trophy or a chance to meet an expert can mean a lot.",
        why: "Both answers give a clear view with reasons and examples. 'Attract more participants', 'invest a lot of time', 'in extreme cases', 'in particular', 'rather than money', 'the effort involved' and 'mean a lot' show range and accuracy.",
      },
      {
        q: "How has television changed the way people see competitions?",
        tip: "Explain the changes with examples.",
        ideas: ["talent and cooking shows", "drama and entertainment", "huge audiences and fame"],
        sample: "Television has turned many competitions into entertainment. Talent shows and cooking contests focus heavily on drama, like emotional stories and arguments between contestants, because that keeps viewers watching. As a result, people sometimes care more about personalities than about actual skill. On the positive side, these programmes have made activities like cooking or singing much more popular, and they give talented people from ordinary backgrounds a chance to be noticed.",
        sample2: "It has made winning seem more glamorous. Viewers only see the final moments of success, not the years of practice behind them, so young people may underestimate how much work is really needed. Real success usually looks far less exciting from the inside.",
        why: "The answers explain changes with examples and balance. 'Turned … into entertainment', 'focus heavily on drama', 'As a result', 'On the positive side', 'a chance to be noticed', 'glamorous' and 'underestimate' show flexible, accurate language.",
      },
    ],
    part3Study: {
      grammar: [
        ["'turn' + object + 'into'", "Television has turned many competitions into entertainment", "Describes a change from one thing to another."],
        ["Comparative with 'than you would'", "push yourself harder than you would on your own", "Compares a real situation with an imagined one."],
        ["Passive gerund", "Children need space to learn without constantly being compared", "Uses being + past participle after a preposition."],
      ],
      vocab: [
        ["recognition", "public praise for what someone has done"],
        ["gracefully", "in a calm and polite way"],
        ["participants", "people who take part"],
        ["glamorous", "exciting and attractive"],
      ],
      phrases: ["push yourself harder", "under pressure", "in extreme cases", "a chance to be noticed"],
      idioms: [["feel alive", "feel full of energy and excitement"]],
      sentences: ["So I think schools should balance competition with cooperation and reward improvement, not only the top results."],
    },
  },
];
