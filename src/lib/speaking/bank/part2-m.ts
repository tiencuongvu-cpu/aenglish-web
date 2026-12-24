import type { Part2Card } from "../types";

export const PART2_M: Part2Card[] = [
  {
    id: "p2-small-business",
    part: 2,
    topic: "work-study",
    title: "A small business you admire",
    cue: "Describe a small business that you admire.",
    points: ["what the business is", "where it is", "who runs it"],
    explain: "and explain why you admire it.",
    thinking: [
      "Choose a business you know well: a café, a shop, a repair stall, a family workshop.",
      "Describe the owner as a person; that gives you a lot to say.",
      "Your reasons can be about quality, kindness, hard work or a clever idea.",
    ],
    samples: [
      {
        approach: "The place → the owner → why I admire her",
        notes: ["a tiny bookshop-café, Hanoi Old Quarter", "run by Ms Lan, ex-teacher", "second-hand books, swap shelf", "reading club for kids, free", "brave, community, not just profit"],
        text: `The small business I'd like to describe is a tiny bookshop-café in the Old Quarter of Hanoi. It's on the second floor of an old building, so you'd walk past it if you didn't know it was there.

It's run by a woman called Ms Lan, who used to be a literature teacher. About five years ago, she left her job and spent all her savings on opening the shop, which must have been a frightening decision. The place has only six tables, and the walls are covered with second-hand books in Vietnamese and English. You can buy a drink and read for as long as you like, and there's a swap shelf where you can leave a book you've finished and take another one for free.

What I admire most is that the business isn't only about making money. Every Sunday morning, Ms Lan runs a free reading club for children from the neighbourhood, many of whose parents can't afford to buy books. She reads stories aloud, and the children take turns reading too. I've helped out a few times, and it's lovely to see shy kids slowly gaining confidence.

I also admire how hard she works. She opens at seven, closes at ten, and during the pandemic, when nobody could visit, she kept the shop alive by delivering books on her motorbike.

For me, she shows that a small business can be successful in a different way. It may never make her rich, but it has created a real community, and it has encouraged a lot of young people, including me, to read more. If I ever start my own business, I'd like it to be something like hers.`,
        why: {
          fc: "Moves smoothly from the place to the owner to two clear reasons, then a personal conclusion. Linking phrases ('What I admire most is that', 'I also admire', 'For me') make it very easy to follow.",
          lr: "Precise, natural words: 'savings', 'second-hand', 'swap shelf', 'afford', 'take turns', 'gaining confidence', 'kept the shop alive', 'a real community'.",
          gra: "Accurate, varied structures: second conditional ('you'd walk past it if you didn't know'), modal perfect ('must have been'), relative clause 'many of whose parents', cleft 'What I admire most is that', first conditional at the end.",
          pr: "To imitate: warm intonation when describing the children, clear contrastive stress on 'isn't only about making money', and steady pacing.",
        },
        study: {
          grammar: [
            ["Modal perfect for deduction", "which must have been a frightening decision", "A logical guess about the past."],
            ["'many of whose' relative clause", "children from the neighbourhood, many of whose parents can't afford to buy books", "An advanced way to add information."],
            ["Second conditional", "you'd walk past it if you didn't know it was there", "An imagined situation."],
          ],
          vocab: [
            ["savings", "money kept for the future"],
            ["second-hand", "owned by someone else before"],
            ["afford", "have enough money for something"],
            ["pandemic", "a disease that spreads over a very wide area"],
            ["community", "people who live in the same area or share interests"],
          ],
          phrases: ["for as long as you like", "isn't only about making money", "take turns reading", "kept the shop alive"],
          idioms: [["helped out", "gave help, often for a short time"]],
          sentences: ["It may never make her rich, but it has created a real community"],
        },
      },
      {
        approach: "A family business and a clever idea",
        notes: ["phone repair stall near my uni", "two brothers from Nam Dinh", "honest prices, explain the problem", "repair cafe workshops, teach students", "hard work, honesty, less waste"],
        text: `I'd like to talk about a phone repair shop near my university, which is run by two brothers from Nam Dinh province.

From the outside, it doesn't look like much. It's a narrow shop, about two metres wide, full of cables, tiny screwdrivers and broken screens. But it's always busy, and almost every student I know has taken a phone or laptop there at some point.

The first thing I admire about them is their honesty. When I took my phone in last year, I was sure I'd need a new screen, which would have cost about a million dong. The older brother looked at it for two minutes, told me only a small connector was loose, fixed it, and charged me fifty thousand. Lots of shops would have taken advantage of a student who didn't know any better, but they explain the problem clearly and give a fair price. That's why they get so many customers through word of mouth, without spending anything on advertising.

The second thing is their attitude to waste. Once a month, on a Saturday, they run a free 'repair café' where they teach students to replace their own batteries and fix simple faults. Their idea is that if people can repair things themselves, they'll throw away fewer devices, which is better for the environment.

I admire them because they started with almost nothing, and they've built a successful business on hard work and trust rather than on clever marketing. They've also shown me that a business can be good for its customers, its neighbourhood and the planet at the same time.`,
        why: {
          fc: "Clearly organised into two reasons ('The first thing', 'The second thing') with a strong summary. Fluent, with an anecdote that supports the main point.",
          lr: "Precise and idiomatic: 'doesn't look like much', 'connector was loose', 'take advantage of', 'didn't know any better', 'word of mouth', 'fix simple faults', 'devices', 'clever marketing'.",
          gra: "Confident range: third conditional meaning ('would have cost', 'would have taken advantage'), reported speech, 'if people can…, they'll…', 'rather than', 'at the same time'.",
          pr: "To imitate: a surprised tone for 'fifty thousand', emphasis on 'honesty' and 'trust', and clear pausing between the two reasons.",
        },
        study: {
          grammar: [
            ["'would have' + past participle", "I was sure I'd need a new screen, which would have cost about a million dong", "An imagined past result."],
            ["First conditional with 'can'", "if people can repair things themselves, they'll throw away fewer devices", "A likely future result."],
            ["'rather than' + phrase", "on hard work and trust rather than on clever marketing", "Shows a contrast of choices."],
          ],
          vocab: [
            ["connector", "a small part that joins two things"],
            ["loose", "not firmly fixed"],
            ["faults", "things that are wrong with a machine"],
            ["devices", "machines such as phones or laptops"],
            ["attitude", "the way you think about something"],
          ],
          phrases: ["doesn't look like much", "taken advantage of a student", "didn't know any better", "through word of mouth"],
          idioms: [["word of mouth", "people telling each other, not advertising"]],
          sentences: ["a business can be good for its customers, its neighbourhood and the planet at the same time."],
        },
      },
    ],
    language: ["must have been", "isn't only about making money", "kept the shop alive", "word of mouth", "take advantage of", "rather than"],
    part3: [
      {
        q: "Why do some people prefer to start their own business?",
        tip: "Give several reasons.",
        ideas: ["freedom, own boss", "follow a passion", "higher income potential"],
        sample: "The main attraction is freedom. When you run your own business, you're your own boss, you decide your working hours and you make the important decisions. Many people also want to turn a passion, like cooking or design, into a way of earning a living. For some, it's also about security in the long run: they feel that building something of their own is safer than depending on a company that could let them go at any time.",
        sample2: "Money is part of it. An employee's salary has a limit, but a successful business can grow much bigger. Some people also start businesses because they can't find a job that suits them, so it's not always a free choice.",
        why: "Both answers give clear reasons, and the second adds a realistic point that not every founder chooses freely. 'You're your own boss', 'earning a living' and 'it's not always a free choice' are natural and precise.",
      },
      {
        q: "What qualities does a person need to run a small business?",
        tip: "Name qualities and explain them.",
        ideas: ["hard work, patience", "dealing with risk", "people skills"],
        sample: "Above all, they need to be hard-working and patient, because most small businesses make very little money in the first few years. They also need to be good with people, since customers come back to someone they like and trust. Good financial skills matter too, because many small businesses fail not because the product is bad but because the owner runs out of cash or doesn't keep track of costs.",
        sample2: "I'd add the ability to deal with risk and failure. Things often go wrong, like a supplier letting you down or sales falling, so owners need to stay calm and adapt quickly. Being organised with money is important too, because many small businesses fail from poor planning rather than a bad idea.",
        why: "The answers name qualities and justify each with a reason. 'Above all', 'letting you down', 'adapt quickly' and 'fail from poor planning rather than a bad idea' show sophisticated, accurate use.",
      },
      {
        q: "Can small shops compete with big supermarkets and online stores?",
        tip: "Give a view and examples.",
        ideas: ["prices hard to beat", "personal service, local knowledge", "online presence"],
        sample: "On price, it's very hard. Big chains buy in huge quantities, so they can sell more cheaply, and online stores deliver to your door. Many small shops in my area have closed because of that. Some small shops also use the internet cleverly, selling online and through social media, so they can reach customers far beyond their own street while keeping their personal style.",
        sample2: "Not on price, but they can compete on other things. Personal service, local knowledge and special products are hard for big companies to copy. The small shops that survive are usually the ones that offer an experience, like advice from an expert, or that also sell through social media.",
        why: "Together the answers give a realistic, balanced view with examples. 'Buy in huge quantities', 'deliver to your door', 'hard for big companies to copy' and 'offer an experience' show precise vocabulary.",
      },
      {
        q: "How do small businesses benefit a local community?",
        tip: "Explain different benefits.",
        ideas: ["local jobs", "money stays in the area", "character and social contact"],
        sample: "They create jobs for local people, and the money spent in them tends to stay in the area instead of going to a big company's headquarters. That helps the local economy grow, and it means young people can find work without moving to a big city. They also tend to support other local businesses, buying from nearby suppliers and farmers, so their success spreads through the local economy in a way that a big chain's often doesn't.",
        sample2: "They give a neighbourhood its character. A street full of small cafés and family shops feels very different from one with only chain stores. Owners know their customers by name, so these places become meeting points where people chat and look out for each other.",
        why: "The answers explain economic and social benefits with clear reasoning. 'Tends to stay in the area', 'give a neighbourhood its character', 'chain stores' and 'look out for each other' are natural and precise.",
      },
    ],
    part3Study: {
      grammar: [
        ["'tend to' + verb", "the money spent in them tends to stay in the area", "Describes what usually happens."],
        ["'since' meaning 'because'", "since customers come back to someone they like and trust", "Gives a reason."],
        ["'the ones that' + clause", "The small shops that survive are usually the ones that offer an experience", "Defines which ones."],
      ],
      vocab: [
        ["attraction", "something that makes a thing appealing"],
        ["supplier", "a company that provides goods to a business"],
        ["headquarters", "the main office of a company"],
        ["quantities", "amounts of something"],
      ],
      phrases: ["you're your own boss", "earning a living", "deliver to your door", "look out for each other"],
      idioms: [["letting you down", "failing to do what you expected"]],
      sentences: ["A street full of small cafés and family shops feels very different from one with only chain stores."],
    },
  },
  {
    id: "p2-lost-something",
    part: 2,
    topic: "experiences",
    title: "A time you lost something",
    cue: "Describe a time when you lost something important.",
    points: ["what you lost", "where and how you lost it", "what you did to find it"],
    explain: "and explain how you felt about it.",
    thinking: [
      "Make the object matter: say why it was important, not just its price.",
      "Tell the search in steps; small details make the story believable.",
      "Your feelings can change: panic, frustration, then relief or acceptance.",
    ],
    samples: [
      {
        approach: "Panic → the search → a kind stranger",
        notes: ["my wallet with ID card", "on a bus, a busy Friday", "called the bus company, retraced my route", "a stranger messaged me on Facebook", "panic, then grateful, believe in people"],
        text: `I'd like to describe the time I lost my wallet on a bus in Hanoi, about a year ago.

It wasn't the money that worried me, because there was only about two hundred thousand dong inside. What really mattered were the things I couldn't easily replace: my national ID card, my student card and a small photo of my grandmother, who had passed away the year before.

It happened on a busy Friday afternoon. The bus was packed, and I was standing near the door with my backpack on my front, so I don't know exactly how it happened. Maybe it slipped out of my pocket when I was squeezing past people to get off. I only noticed it was missing when I tried to buy a drink twenty minutes later, and my heart sank.

I tried to stay calm and think logically. First, I retraced my route and checked the bus stop and the shop where I had stopped. Then I phoned the bus company, but they said nothing had been handed in. That evening I posted a message in a local Facebook group for lost property, although I didn't really expect anything to come of it.

Amazingly, the next morning, I got a message from a man who had found the wallet on the floor of the bus. He had seen my name on my student card, searched for me online, and found my post. We met in a café near his office, and he refused to take any reward, even though I insisted.

At first, I felt panicked and stupid for being so careless. But in the end, I felt incredibly grateful. It's easy to think that people only care about themselves in a big city, but that stranger proved me wrong.`,
        why: {
          fc: "A well-paced story with clear stages and signposts ('First', 'Then', 'That evening', 'Amazingly, the next morning'). The ending ties the event to a wider belief.",
          lr: "Natural, precise vocabulary: 'replace', 'passed away', 'packed', 'squeezing past', 'my heart sank', 'retraced my route', 'handed in', 'lost property', 'refused to take any reward'.",
          gra: "Varied, accurate grammar: cleft 'It wasn't the money that worried me', past perfect ('had passed away', 'had found'), passive ('had been handed in'), 'even though I insisted', 'for being so careless'.",
          pr: "To imitate: a falling, heavy tone on 'my heart sank', a lift in pitch on 'Amazingly', and warm emphasis on 'grateful'.",
        },
        study: {
          grammar: [
            ["Cleft 'It wasn't … that …'", "It wasn't the money that worried me", "Focuses on the real reason."],
            ["Past perfect passive", "they said nothing had been handed in", "Reports what had or hadn't happened."],
            ["'even though' + clause", "he refused to take any reward, even though I insisted", "Shows a strong contrast."],
          ],
          vocab: [
            ["replace", "get a new one instead of something lost"],
            ["packed", "very full of people"],
            ["retraced", "went back along the same way"],
            ["reward", "money given to thank someone"],
            ["careless", "not paying enough attention"],
          ],
          phrases: ["my heart sank", "lost property", "handed in", "proved me wrong"],
          idioms: [["my heart sank", "I suddenly felt very worried or sad"]],
          sentences: ["It's easy to think that people only care about themselves in a big city, but that stranger proved me wrong."],
        },
      },
      {
        approach: "Something I never found, and what I learned",
        notes: ["laptop files, a USB stick", "two months of research", "left it in a computer room", "asked staff, posters, CCTV", "frustrated, then learned to back up"],
        text: `Something important I lost was actually very small: a USB stick that held almost all of my work for a university research project.

This was in my second year. My group and I were writing a report on recycling habits among students, and I was responsible for the survey results and the data analysis. I had two months of work on that stick, and, foolishly, I hadn't saved a copy anywhere else.

One afternoon, I printed some charts in the computer room at the library. I was in a hurry to get to a class, and I must have left the stick in the computer. I didn't realise until that night, when I opened my bag to keep working and it simply wasn't there.

The next morning I went straight to the library as soon as it opened. The staff checked the lost property box and asked the cleaners, but nobody had seen it. I put up posters with my phone number, and I even asked whether I could watch the security camera footage, but they said that was only possible for serious crimes. After a week, I had to accept that it was gone.

I felt frustrated and terribly guilty, because my group was depending on me. Luckily, I still had the paper questionnaires, so I spent two exhausting weekends typing the answers in again and redoing the analysis. We submitted the report on time, although only just.

Looking back, losing it taught me an important lesson. Now I always keep my work in an online folder, and I back everything up in two places. Losing something taught me more than any computer class ever did.`,
        why: {
          fc: "Coherent and honest: background, the moment of loss, the search, the consequence and the lesson, all linked with clear time phrases ('One afternoon', 'The next morning', 'After a week', 'Looking back').",
          lr: "Accurate academic and everyday vocabulary: 'data analysis', 'foolishly', 'lost property box', 'security camera footage', 'questionnaires', 'submitted', 'back everything up'.",
          gra: "Wide, accurate range: past perfect ('hadn't saved a copy'), modal perfect ('must have left'), 'didn't realise until', indirect questions ('asked whether I could'), participle clause ('Looking back').",
          pr: "To imitate: rueful stress on 'foolishly', a slower pace for the search, and a firm, confident tone for the lesson at the end.",
        },
        study: {
          grammar: [
            ["'must have' + past participle", "I must have left the stick in the computer", "A logical guess about the past."],
            ["'not … until'", "I didn't realise until that night", "Shows when something finally happened."],
            ["Participle clause 'Looking back'", "Looking back, losing it taught me an important lesson", "Introduces reflection on the past."],
          ],
          vocab: [
            ["analysis", "careful study of information"],
            ["footage", "film recorded by a camera"],
            ["questionnaires", "printed lists of questions"],
            ["submitted", "handed in for checking"],
            ["exhausting", "making you extremely tired"],
          ],
          phrases: ["I was in a hurry", "went straight to the library", "had to accept that it was gone", "although only just"],
          idioms: [["only just", "almost not; with very little time left"]],
          sentences: ["Losing something taught me more than any computer class ever did."],
        },
      },
    ],
    language: ["my heart sank", "retraced my route", "handed in", "must have", "looking back", "proved me wrong"],
    part3: [
      {
        q: "What kinds of things do people often lose?",
        tip: "Give examples and reasons.",
        ideas: ["keys, phones, umbrellas", "busy lives, distraction", "small, portable things"],
        sample: "Mostly small things we carry every day, like keys, phones, earphones and umbrellas. Umbrellas especially, because people only need them when it rains, so they put them down somewhere and forget about them as soon as the sun comes out. Travel is another time when people lose things, because they're in unfamiliar places, changing hotels and buses, and they don't have their usual routines to keep track of their belongings.",
        sample2: "I'd say people lose things more when they're busy or distracted. If you're checking your phone while getting off a bus, you're much more likely to leave something behind. So losing things is often less about the object and more about our attention.",
        why: "The answers give examples and a thoughtful explanation. 'Leave something behind', 'distracted' and 'less about the object and more about our attention' show precise, natural vocabulary and structure.",
      },
      {
        q: "How has technology helped people find lost things?",
        tip: "Give examples of technology.",
        ideas: ["phone tracking", "tags for keys and bags", "social media groups"],
        sample: "Quite a lot. Most phones now have a tracking feature, so you can see where your phone is on a map. There are also small tags you can attach to keys or bags, which connect to your phone and show their location. These tools are useful, but they've also made some people more careless, because they assume they can always find things again, so I still think the best system is a fixed place by the door for keys and bags.",
        sample2: "Social media has helped a lot. Local groups for lost property are very active, and people often post photos of things they've found. In my experience, a post can reach thousands of people in a few hours, which would have been impossible twenty years ago.",
        why: "Both answers give concrete examples, and the second adds a personal perspective. 'Tracking feature', 'attach to', 'lost property' and 'would have been impossible' show accurate, varied language.",
      },
      {
        q: "Is it always right to return something you find?",
        tip: "Give your view and discuss exceptions.",
        ideas: ["honesty, put yourself in their place", "small items vs valuable ones", "hand it to the police"],
        sample: "I think so, especially if it's valuable or personal, like a wallet, an ID card or a phone. If you put yourself in the owner's place, you'd want someone to return it to you. Keeping it is basically a kind of stealing. In Vietnam, there have been some lovely stories in the news of taxi drivers returning bags full of cash, and I think stories like that remind everyone that honesty still matters, even when no one would ever find out.",
        sample2: "For important things, yes. For very small things, like a cheap pen, nobody would expect you to search for the owner. The best approach is usually to hand anything valuable to the police, a shop or the place where you found it, so the owner has a chance of getting it back.",
        why: "The answers give a clear moral view and then a sensible distinction. 'Put yourself in the owner's place', 'basically a kind of stealing' and 'has a chance of getting it back' are natural and precise.",
      },
      {
        q: "Why are some people more organised than others?",
        tip: "Suggest reasons.",
        ideas: ["personality", "upbringing and habits", "workload and stress"],
        sample: "Partly it's personality. Some people naturally like order and plan everything, while others are more spontaneous and don't mind a bit of chaos. Upbringing matters too, because children with organised parents often copy their habits. Lifestyle plays a part too. Someone with a busy job, children and a long commute simply has more to keep track of, so it's not always fair to call them disorganised.",
        sample2: "I think it's partly a skill that can be learned. Simple systems, like always putting your keys in the same place or using a calendar app, make a big difference. People who are stressed or overloaded tend to be less organised, not because they're lazy, but because they have too much to think about.",
        why: "The answers give several reasons and avoid a simple judgement. 'Spontaneous', 'a bit of chaos', 'upbringing', 'overloaded' and 'not because… but because…' show sophisticated range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'less about … and more about …'", "losing things is often less about the object and more about our attention", "Changes the focus of an idea."],
        ["Second conditional with 'put yourself in'", "If you put yourself in the owner's place, you'd want someone to return it to you", "Asks the listener to imagine."],
        ["'not because … but because …'", "not because they're lazy, but because they have too much to think about", "Corrects a wrong reason."],
      ],
      vocab: [
        ["distracted", "not paying attention"],
        ["tracking", "following where something is"],
        ["spontaneous", "doing things without planning"],
        ["upbringing", "the way parents raise a child"],
        ["overloaded", "having too much to do"],
      ],
      phrases: ["leave something behind", "a tracking feature", "has a chance of getting it back", "a bit of chaos"],
      idioms: [["put yourself in the owner's place", "imagine you are the other person"]],
      sentences: ["Keeping it is basically a kind of stealing."],
    },
  },
  {
    id: "p2-crowded-place",
    part: 2,
    topic: "places",
    title: "A crowded place you have been to",
    cue: "Describe a crowded place you have been to.",
    points: ["where it was", "when you went there", "why it was crowded"],
    explain: "and explain how you felt about being there.",
    thinking: [
      "Choose a place with a clear reason for the crowd: a festival, a market, a station at a holiday.",
      "Use the senses: noise, heat, smells, movement.",
      "Your feelings can be mixed: excited and uncomfortable at the same time.",
    ],
    samples: [
      {
        approach: "The occasion → the senses → mixed feelings",
        notes: ["Hanoi Old Quarter, New Year's Eve countdown", "with three friends", "streets closed, fireworks by the lake", "shoulder to shoulder, noise, smell of street food", "thrilled but anxious; lost a friend for 20 min"],
        text: `The most crowded place I've ever been to was the area around Hoan Kiem Lake in Hanoi on New Year's Eve, when people gather to watch the fireworks at midnight.

I went with three friends from university. We'd heard it would be busy, so we arrived at about nine o'clock, three hours early, thinking we'd find a good spot. That turned out to be wildly optimistic. The streets around the lake had been closed to traffic, and they were already completely full of people: families with small children on their shoulders, groups of students, tourists taking selfies and vendors selling balloons and grilled corn.

It was crowded because it's one of the few times in the year when the whole city celebrates in one place. There's live music on a big stage, the lake is lit up, and everyone wants to be there for the countdown.

As midnight got closer, we were literally standing shoulder to shoulder. It was hard to move even a few steps, and the noise was incredible, with music, cheering and people blowing plastic horns. When the fireworks finally started, the whole crowd shouted the countdown together, and I'll admit it gave me goosebumps.

My feelings were quite mixed, though. On the one hand, I was thrilled to be part of something so big and joyful. On the other hand, I felt slightly anxious, especially when one of my friends got separated from us. Her phone had no signal, and it took us twenty minutes to find her again. I'm glad I experienced it once, but next year I think I'll watch the fireworks from a rooftop café instead.`,
        why: {
          fc: "Well structured around the occasion, the reason for the crowd, the peak moment and mixed feelings. 'On the one hand… On the other hand' and 'though' make the balance clear. Fluent and engaging.",
          lr: "Vivid, precise language: 'wildly optimistic', 'vendors', 'lit up', 'literally standing shoulder to shoulder', 'cheering', 'gave me goosebumps', 'thrilled', 'got separated', 'rooftop'.",
          gra: "Varied, accurate grammar: past perfect ('We'd heard', 'had been closed'), participle clauses ('thinking we'd find a good spot'), 'one of the few times… when', 'it took us twenty minutes to'.",
          pr: "To imitate: rising excitement during the countdown, a playful tone for 'wildly optimistic', and contrastive stress on 'thrilled' and 'anxious'.",
        },
        study: {
          grammar: [
            ["Participle clause of reason", "we arrived at about nine o'clock, three hours early, thinking we'd find a good spot", "Explains why you did something."],
            ["'one of the few times … when'", "it's one of the few times in the year when the whole city celebrates in one place", "Shows something is rare."],
            ["'it took us' + time + to-infinitive", "it took us twenty minutes to find her again", "Says how long something needed."],
          ],
          vocab: [
            ["vendors", "people selling things in the street"],
            ["optimistic", "expecting good things to happen"],
            ["thrilled", "extremely happy and excited"],
            ["anxious", "worried and nervous"],
            ["rooftop", "the top outside surface of a building"],
          ],
          phrases: ["turned out to be wildly optimistic", "standing shoulder to shoulder", "gave me goosebumps", "got separated from us"],
          idioms: [["shoulder to shoulder", "very close together in a crowd"]],
          sentences: ["My feelings were quite mixed, though."],
        },
      },
      {
        approach: "A daily crowd: the train before Tet",
        notes: ["Hanoi railway station, two days before Tet", "going home to Hue with my sister", "everyone travelling home at once", "queues, heavy bags, gifts, chickens in boxes", "tired, but the festive mood"],
        text: `I'd like to talk about Hanoi Railway Station two days before Tet, the Lunar New Year, when I was travelling home to Hue with my younger sister.

Tet is the most important holiday in Vietnam, and almost everyone who works or studies away from home tries to return to their family. That means millions of people travel in the same few days, so stations, bus terminals and airports become incredibly crowded.

We arrived an hour before our train, but even the entrance was jammed. Inside, every seat in the waiting hall was taken, so people were sitting on suitcases or on newspapers spread on the floor. Almost everyone was carrying something for their family: boxes of cakes, bags of fruit, a peach blossom branch wrapped in paper, and in one case a live chicken in a cardboard box, which made my sister laugh. The announcements were hard to hear over the noise, so we kept checking the screens to make sure we didn't miss the platform.

Getting onto the train was the hardest part. Everyone pushed forward at once, and with our heavy bags we had to move very slowly to avoid knocking anyone over. Once we found our seats, though, the atmosphere changed. People shared snacks, chatted with strangers and talked about who was waiting for them at home.

Honestly, it was exhausting, and I was sweating even though it was winter. But I didn't really mind, because everyone was in a festive mood. In a strange way, the crowd was part of the holiday: it reminded me that all these people, like me, were going home to someone they loved.`,
        why: {
          fc: "Explains the cause of the crowd clearly before describing it, then builds to the boarding and a thoughtful ending. Linking ('That means', 'Once we found our seats, though', 'In a strange way') is natural.",
          lr: "Precise, culturally rich vocabulary: 'bus terminals', 'jammed', 'peach blossom branch', 'cardboard box', 'announcements', 'platform', 'knocking anyone over', 'festive mood'.",
          gra: "Accurate range: 'That means' + clause, passive participles ('newspapers spread on the floor', 'wrapped in paper'), 'kept checking… to make sure', 'to avoid knocking', 'even though'.",
          pr: "To imitate: an amused tone for the chicken, an energetic pace for the boarding, and a softer, warmer tone for the final sentence.",
        },
        study: {
          grammar: [
            ["Past participle as adjective phrase", "people were sitting on suitcases or on newspapers spread on the floor", "Describes a noun briefly."],
            ["'kept' + -ing + 'to make sure'", "we kept checking the screens to make sure we didn't miss the platform", "A repeated action with a purpose."],
            ["'Once' + past simple", "Once we found our seats, though, the atmosphere changed", "Shows a turning point."],
          ],
          vocab: [
            ["terminals", "stations where journeys start or end"],
            ["jammed", "so full that it is hard to move"],
            ["announcements", "public spoken information"],
            ["platform", "the place where you get on a train"],
            ["festive", "happy because of a celebration"],
          ],
          phrases: ["every seat in the waiting hall was taken", "hard to hear over the noise", "to avoid knocking anyone over", "in a festive mood"],
          idioms: [["in a strange way", "used to introduce a surprising positive view"]],
          sentences: ["it reminded me that all these people, like me, were going home to someone they loved."],
        },
      },
    ],
    language: ["shoulder to shoulder", "gave me goosebumps", "got separated", "jammed", "in a festive mood", "one of the few times"],
    part3: [
      {
        q: "Why do some people enjoy crowded places?",
        tip: "Give reasons and examples.",
        ideas: ["energy and excitement", "feeling part of something", "meeting people"],
        sample: "Many people love the energy of a crowd. At a concert or a football match, being surrounded by thousands of fans who feel the same way makes the experience more exciting. You feel part of something bigger than yourself. For young people from small towns, a crowded city street can also feel exciting simply because it's so different from home, full of opportunities and new faces.",
        sample2: "Crowded places can feel safe and lively. A busy night market, for example, has music, food and people watching, which some people find much more fun than a quiet street. For sociable people, crowds simply mean more chances to meet others.",
        why: "Both answers explain the appeal with examples. 'Being surrounded by', 'part of something bigger than yourself', 'people watching' and 'sociable' show natural, precise language.",
      },
      {
        q: "What problems can overcrowding cause in cities?",
        tip: "Discuss several problems.",
        ideas: ["traffic and pollution", "housing costs", "pressure on services"],
        sample: "The most obvious problems are traffic jams and pollution, which waste time and damage people's health. Overcrowding also pushes up housing prices, so young people and low-income families struggle to find somewhere affordable to live. It also affects people's quality of life in less obvious ways, for example by leaving less space for parks and making it harder for children to play outside safely.",
        sample2: "One serious problem is pressure on public services. Schools become overcrowded, hospitals have long waiting times and public transport is packed at rush hour. In the long term, this can make cities less pleasant and even less productive.",
        why: "The answers cover environmental, economic and social problems with clear effects. 'Pushes up housing prices', 'low-income families', 'affordable', 'rush hour' and 'less productive' show Band 9 range.",
      },
      {
        q: "How can tourist sites manage large numbers of visitors?",
        tip: "Suggest practical solutions.",
        ideas: ["timed tickets, limits", "higher prices at peak times", "promote other places"],
        sample: "One way is to introduce timed tickets, so only a certain number of people can enter each hour. Some sites also charge more at peak times or limit group sizes, which spreads visitors more evenly through the day. Local residents should also be involved, because they know which streets get blocked and when, and their support makes it much easier to introduce new rules for visitors.",
        sample2: "One good approach is to promote less famous places nearby. If tourists know there are other beautiful spots, not everyone will go to the same one. Good information, like apps showing how busy a site is right now, can also help people choose quieter times.",
        why: "The answers give several practical measures with explanations of how they work. 'Timed tickets', 'peak times', 'spreads visitors more evenly' and 'promote less famous places' are precise and natural.",
      },
      {
        q: "Will cities become more or less crowded in the future?",
        tip: "Give a prediction and reasons.",
        ideas: ["people move for jobs", "working from home", "smaller towns improving"],
        sample: "Probably more crowded, at least in countries like Vietnam, because young people keep moving to big cities for jobs and education. Unless there are good opportunities in rural areas, that trend is likely to continue. Governments could also slow the trend by developing smaller cities, with good universities and hospitals, so that young people don't feel the capital is the only place with a future.",
        sample2: "It might slow down, though. Working from home means some people no longer need to live near the office, and better internet and transport are making smaller towns more attractive. So I'd expect big cities to keep growing, but perhaps more slowly than before.",
        why: "The answers make a reasoned prediction and then qualify it. 'Unless there are…', 'that trend is likely to continue', 'no longer need to' and 'more slowly than before' show accurate, flexible grammar.",
      },
    ],
    part3Study: {
      grammar: [
        ["'Unless' + present for a condition", "Unless there are good opportunities in rural areas, that trend is likely to continue", "Means 'if not'."],
        ["'make' + object + adjective", "better internet and transport are making smaller towns more attractive", "Shows a cause and its effect."],
        ["'so (that)' for purpose", "introduce timed tickets, so only a certain number of people can enter each hour", "Explains the purpose of a measure."],
      ],
      vocab: [
        ["affordable", "cheap enough for people to buy"],
        ["productive", "producing a lot of results"],
        ["sociable", "liking to be with other people"],
        ["rural", "in the countryside"],
      ],
      phrases: ["part of something bigger than yourself", "pushes up housing prices", "at peak times", "spreads visitors more evenly"],
      idioms: [["rush hour", "the busy time when people travel to and from work"]],
      sentences: ["So I'd expect big cities to keep growing, but perhaps more slowly than before."],
    },
  },
];
