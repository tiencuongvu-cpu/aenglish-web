import type { Part2Card } from "../types";

/** More Part 2 cards added 25 Dec 2026 for mocks 91+ (original, Academic IELTS style). */
export const PART2_Z: Part2Card[] = [
  {
    id: "p2-bad-service",
    part: 2,
    topic: "experiences",
    title: "A time you received poor service",
    cue: "Describe a time when you received poor service from a shop, restaurant or company.",
    points: ["where it happened", "what the problem was", "what you did about it"],
    explain: "and explain how you felt about the experience.",
    thinking: [
      "Choose one clear problem, so the story has a beginning, a middle and an end.",
      "Describe what you did calmly; a polite complaint sounds more mature than an angry one.",
      "End with what you learned or how the company could improve.",
    ],
    samples: [
      {
        approach: "Where → the problem → my complaint → how I felt and what changed",
        notes: ["an online electronics shop", "headphones arrived broken, chat ignored me for a week", "polite email, then a public review", "refund in two days", "annoyed, then relieved, learned to keep records"],
        text: `I'd like to talk about a frustrating experience I had with an online electronics shop last year. I'd saved up for a pair of wireless headphones for months, and this shop was offering them at a much lower price than anywhere else, so I ordered them straight away.

The problem started when the parcel arrived. The box looked fine from the outside, but when I opened it, one side of the headphones was cracked and didn't make any sound at all. I contacted the shop through the chat on its website, and someone replied within minutes, promising to sort it out. After that, though, I heard nothing for a whole week, and every new message I sent was simply ignored.

In the end, I decided to put everything in writing. I sent a polite but firm email with photos of the damage, my order number and copies of all my earlier messages, and I explained that I expected either a replacement or a full refund. When that didn't get a reply either, I wrote an honest review on a popular shopping platform, describing exactly what had happened. To my surprise, the shop called me the very next morning, apologised several times and refunded the money within two days.

At the time, I felt really let down, because I'd been looking forward to those headphones for so long. Once the refund came through, I mostly felt relieved, but I also learned a useful lesson. Now, whenever I buy something expensive online, I keep screenshots of every conversation, because having clear records made all the difference.`,
        why: {
          fc: "Tells a clear story in order and covers every point, ending with a reflection. Linking is natural ('The problem started when', 'After that, though', 'In the end', 'To my surprise', 'At the time', 'Once the refund came through').",
          lr: "Precise and natural: 'saved up for', 'straight away', 'sort it out', 'polite but firm', 'a full refund', 'let down', 'came through', 'made all the difference'.",
          gra: "Wide, accurate range: past perfect ('I'd saved up', 'had happened'), past perfect continuous ('I'd been looking forward to'), participle clauses ('promising to sort it out', 'describing exactly what'), and 'either… or'.",
          pr: "To imitate: a slightly faster pace when describing the frustration, clear stress on 'polite but firm', and a lighter, relieved tone at the end.",
        },
        study: {
          grammar: [
            ["Past perfect continuous", "because I'd been looking forward to those headphones for so long", "Shows a feeling that continued up to a point in the past."],
            ["Participle clause for a result or detail", "someone replied within minutes, promising to sort it out", "Adds information without a new sentence."],
            ["'either… or'", "I expected either a replacement or a full refund", "Gives two possible choices."],
          ],
          vocab: [
            ["frustrating", "making you annoyed because things do not work"],
            ["cracked", "broken with thin lines but not in pieces"],
            ["refund", "money given back to you"],
            ["relieved", "happy because a worry has ended"],
          ],
          phrases: ["saved up for", "straight away", "sort it out", "polite but firm"],
          idioms: [["made all the difference", "was the thing that changed the result"]],
          sentences: ["Whenever I buy something expensive online, I keep screenshots of every conversation, because having clear records made all the difference."],
        },
      },
      {
        approach: "A restaurant evening → what went wrong → how I raised it → what I felt",
        notes: ["a smart restaurant for my mother's birthday", "a 50-minute wait, wrong dish, rude waiter", "spoke quietly to the manager", "free dessert, an apology", "embarrassed, then impressed by the manager"],
        text: `The experience I'm going to describe happened at a fairly smart restaurant in the city centre, where I took my mother for her fiftieth birthday. I'd booked a table two weeks in advance and mentioned that it was a special occasion, so I was expecting a lovely evening.

Unfortunately, things went wrong almost from the start. Although the restaurant was only half full, we waited nearly fifty minutes for our main courses. When the food finally came, my mother had been given a beef dish, even though she'd clearly ordered fish because she doesn't eat red meat. When I pointed this out, the waiter just shrugged, said the kitchen was busy and took the plate away without a word of apology.

I didn't want to spoil my mother's birthday by making a scene, so I waited until she went to the bathroom and then asked quietly to speak to the manager. I explained the situation calmly and said that I wasn't looking for anything free; I simply wanted them to know that the evening had been disappointing. The manager listened carefully, apologised sincerely and, a few minutes later, brought out the correct dish, followed by a birthday cake with a candle and a card signed by the staff.

I have to admit that I felt quite embarrassed at first, and a bit angry with the waiter. By the end of the night, though, I was genuinely impressed by the way the manager handled it. It showed me that problems are almost unavoidable in any business, but what really matters is how people respond when things go wrong. We've actually been back twice since then.`,
        why: {
          fc: "A well-organised story covering all points, with a thoughtful conclusion. Cohesion is smooth ('Unfortunately', 'When I pointed this out', 'so I waited until', 'By the end of the night, though').",
          lr: "Accurate, idiomatic vocabulary: 'in advance', 'a special occasion', 'shrugged', 'making a scene', 'apologised sincerely', 'genuinely impressed', 'unavoidable'.",
          gra: "Accurate range: past perfect passive ('had been given'), contrast with 'Although' and 'even though', a participle phrase ('followed by a birthday cake'), and a cleft-style clause ('what really matters is').",
          pr: "To imitate: a calm, measured tone that matches the polite complaint, clear stress on 'fifty minutes' and 'red meat', and warm intonation in the last two sentences.",
        },
        study: {
          grammar: [
            ["Past perfect passive", "my mother had been given a beef dish", "Shows something done to someone before another past event."],
            ["'Although' and 'even though' for contrast", "Although the restaurant was only half full, we waited nearly fifty minutes", "Shows a surprising contrast."],
            ["'what really matters is'", "what really matters is how people respond when things go wrong", "Emphasises the most important idea."],
          ],
          vocab: [
            ["shrugged", "raised the shoulders to show you do not care or do not know"],
            ["sincerely", "in a way that is honest and real"],
            ["unavoidable", "impossible to stop or avoid"],
            ["occasion", "a special event or celebration"],
          ],
          phrases: ["in advance", "a special occasion", "pointed this out", "without a word of apology"],
          idioms: [["making a scene", "behaving loudly and angrily in public"]],
          sentences: ["Problems are almost unavoidable in any business, but what really matters is how people respond when things go wrong."],
        },
      },
    ],
    language: ["polite but firm", "sort it out", "let down", "made all the difference", "making a scene", "in advance"],
    part3: [
      {
        q: "Why do some companies give poor customer service?",
        tip: "Give two or three causes.",
        ideas: ["cutting costs, too few staff", "poor training", "no competition"],
        sample: "The most common reason, I think, is cost-cutting. Companies try to save money by employing as few staff as possible, so the people who are left are overworked and have no time to deal with problems properly. Poor training plays a part too. If employees aren't taught how to handle complaints, they may become defensive instead of helpful.",
        sample2: "Often it's because customers have no real choice. When a company is the only provider in an area, like some internet or electricity companies, it has very little reason to improve. Customers simply have to accept whatever they get.",
        why: "Both answers give developed causes. 'Cost-cutting', 'as few staff as possible', 'overworked', 'plays a part', 'defensive' and 'the only provider' show precise, flexible language.",
      },
      {
        q: "Is it better to complain in person or online?",
        tip: "Compare the two and give your view.",
        ideas: ["in person: faster, personal", "online: written record, public pressure", "depends on the problem"],
        sample: "It depends on the situation. For a small problem in a restaurant or shop, complaining in person is usually quicker, and staff can often fix it on the spot. For bigger problems, especially with large companies, writing online is more effective, because you have a written record and the company knows that other customers might read it.",
        sample2: "I prefer complaining in person, because tone of voice matters. A polite conversation rarely turns into an argument, whereas online complaints often sound much angrier than the writer intended. Face to face, both sides usually stay calmer and more reasonable.",
        why: "The answers compare options and reach a view. 'It depends on the situation', 'on the spot', 'a written record', 'tone of voice', 'turns into an argument' and 'than the writer intended' are natural and accurate.",
      },
      {
        q: "How have online reviews changed the way businesses behave?",
        tip: "Explain the effects, positive and negative.",
        ideas: ["more careful with customers", "fake reviews", "small businesses afraid of one bad review"],
        sample: "They've made businesses far more careful, because one bad review can now be read by thousands of people. Many restaurants and hotels reply to every comment and try hard to solve problems quickly. However, there are downsides. Some businesses pay for fake positive reviews, and small family businesses can be badly hurt by a single unfair comment from an angry customer.",
        sample2: "I think they've shifted power towards customers. In the past, a shop could ignore one unhappy person, but now that person has a public voice, which forces companies to take complaints seriously. On the whole, I think that has been a positive change.",
        why: "Both answers explain effects with balance. 'Far more careful', 'try hard to', 'downsides', 'fake positive reviews', 'badly hurt by', 'shifted power towards' and 'take complaints seriously' show a wide range.",
      },
      {
        q: "Will robots and chatbots replace human customer service staff?",
        tip: "Make a prediction and give reasons.",
        ideas: ["simple questions handled by chatbots", "humans for complex problems", "people want empathy"],
        sample: "Partly, yes. Chatbots are already good at answering simple questions, such as opening hours or delivery times, and they're available all day and night. But I don't think they'll replace people completely, because complicated or emotional problems still need human judgement and empathy. Most companies will probably use a mix of both.",
        sample2: "I hope not. Talking to a chatbot that doesn't understand your problem is incredibly frustrating, and I suspect customers will be willing to pay more for companies that offer real people to talk to. Good human service could become a selling point.",
        why: "The answers make a reasoned prediction. 'Partly, yes', 'available all day and night', 'human judgement and empathy', 'a mix of both', 'incredibly frustrating' and 'willing to pay more' are precise and natural.",
      },
    ],
    part3Study: {
      grammar: [
        ["'as few… as possible'", "employing as few staff as possible", "Means the smallest number that is possible."],
        ["Passive with a modal", "one bad review can now be read by thousands of people", "Focuses on the review, not the readers."],
        ["'be willing to' + base form", "customers will be willing to pay more", "Shows that people are ready to do something."],
      ],
      vocab: [
        ["overworked", "made to work too hard"],
        ["defensive", "trying to protect yourself from criticism"],
        ["downsides", "disadvantages"],
        ["empathy", "the ability to understand how others feel"],
      ],
      phrases: ["plays a part", "on the spot", "a written record", "take complaints seriously"],
      idioms: [["on the spot", "immediately, in the same place"]],
      sentences: ["Complicated or emotional problems still need human judgement and empathy."],
    },
  },
  {
    id: "p2-sky-event",
    part: 2,
    topic: "nature",
    title: "Something interesting you saw in the sky",
    cue: "Describe a time when you saw something interesting in the sky.",
    points: ["what you saw", "when and where you saw it", "who you were with"],
    explain: "and explain why it was interesting to you.",
    thinking: [
      "It can be stars, a full moon, a rainbow, an eclipse, fireworks or birds.",
      "Use your senses: colours, sounds, the temperature, how quiet it was.",
      "Make the reason personal: what it made you think about or feel.",
    ],
    samples: [
      {
        approach: "What I saw → when and where → who with → why it stayed with me",
        notes: ["the Milky Way, thousands of stars", "a camping trip in the mountains, two years ago", "three university friends", "no electricity, total darkness", "felt tiny, became interested in astronomy"],
        text: `I'd like to describe the first time I ever saw the Milky Way with my own eyes. Growing up in a big city, I'd only ever seen a handful of stars at night, because the street lights and pollution hide almost everything, so this was a truly memorable experience.

It happened about two years ago, during a camping trip in the mountains in the north of my country. Three friends from university and I had hiked for most of the day to reach a small village with no electricity, and we set up our tents on a hill just outside it.

After dinner, someone switched off our only torch, and within a couple of minutes, as our eyes got used to the darkness, the sky seemed to fill up with stars. There were thousands of them, far more than I could have imagined, and running right across the middle was a pale, cloudy band of light. One of my friends, who studies physics, explained that it was our own galaxy, seen from the inside. We lay on our backs on the cold grass for over an hour, hardly saying a word, just pointing out shooting stars whenever we spotted one.

It was interesting for two reasons. First, it made me realise how much city people miss without even knowing it. Second, it made me feel incredibly small, but in a peaceful way rather than a frightening one. Since that night, I've become quite interested in astronomy. I've downloaded an app that names the stars, and whenever I travel to the countryside, I always check the weather forecast for a clear night.`,
        why: {
          fc: "Covers all points in order and gives a two-part reason with a clear personal result. Linking is varied and natural ('It happened about', 'After dinner', 'It was interesting for two reasons', 'Since that night').",
          lr: "Vivid, precise vocabulary: 'with my own eyes', 'a handful of', 'hiked', 'got used to the darkness', 'a pale, cloudy band of light', 'shooting stars', 'astronomy'.",
          gra: "Wide, accurate range: a participle clause ('Growing up in a big city'), past perfect, 'could have imagined', a reduced relative clause ('seen from the inside'), non-defining relative clause ('who studies physics') and present perfect results.",
          pr: "To imitate: a slower, softer pace when describing the stars, clear stress on 'thousands', and a gentle fall in pitch on 'peaceful'.",
        },
        study: {
          grammar: [
            ["Participle clause for a reason or background", "Growing up in a big city, I'd only ever seen a handful of stars", "Gives background without 'because'."],
            ["'could have' + past participle for imagination", "far more than I could have imagined", "Shows that the reality was greater than expected."],
            ["Fronted adverbial with inversion", "running right across the middle was a pale, cloudy band of light", "Puts the place first for a dramatic effect."],
          ],
          vocab: [
            ["galaxy", "a very large group of stars"],
            ["hiked", "walked a long way in the countryside"],
            ["astronomy", "the scientific study of stars and planets"],
            ["memorable", "worth remembering; easy to remember"],
          ],
          phrases: ["with my own eyes", "a handful of", "got used to the darkness", "shooting stars"],
          idioms: [["hardly saying a word", "almost completely silent"]],
          sentences: ["It made me feel incredibly small, but in a peaceful way rather than a frightening one."],
        },
      },
      {
        approach: "A surprise rainbow → where and when → who → why it mattered",
        notes: ["a double rainbow over the river", "last rainy season, after a storm, on the way home", "my younger brother on the back of my motorbike", "everyone stopped on the bridge to take photos", "a happy end to a bad day; strangers sharing a moment"],
        text: `The thing I'm going to talk about is a double rainbow that I saw over the river near my home during the last rainy season. I'd seen rainbows before, of course, but never one this bright, and never two at the same time.

It happened late one afternoon in September. I was riding my motorbike home from work with my younger brother on the back, after picking him up from his English class. There had been a violent storm for about an hour, and we'd had to shelter under a bridge until the rain eased off. Just as we were crossing the main bridge over the river, the clouds broke and the sun came out behind us.

Suddenly my brother started tapping me on the shoulder and shouting at me to look. Ahead of us, stretching from one bank of the river to the other, was an enormous rainbow, and just above it there was a second, fainter one, with the colours in the opposite order. Within seconds, almost everyone on the bridge had pulled over. People who would normally be rushing home were standing side by side, taking photos and smiling at total strangers.

I found it interesting partly because of the science. My brother later looked it up and explained to me why the colours are reversed in the second rainbow. But the main reason it stayed with me was the atmosphere. It had been a long, stressful day at work, and that unexpected moment completely changed my mood. It also reminded me that something simple and free can bring a whole crowd of busy people together, even if only for five minutes.`,
        why: {
          fc: "A clear, well-paced story that answers each point and builds to a thoughtful reason. Cohesion is natural ('It happened late one afternoon', 'Just as', 'Suddenly', 'Within seconds', 'partly because', 'But the main reason').",
          lr: "Precise and vivid: 'violent storm', 'shelter', 'eased off', 'the clouds broke', 'fainter', 'pulled over', 'side by side', 'reversed', 'the atmosphere'.",
          gra: "Accurate range: past perfect simple and continuous, 'Just as' for a simultaneous action, inversion after a place phrase ('Ahead of us… was an enormous rainbow'), a relative clause with 'would normally be', and a passive ('are reversed').",
          pr: "To imitate: rising excitement in 'Suddenly my brother started tapping me', stress on 'second' and 'opposite order', and a calm, reflective tone in the final sentence.",
        },
        study: {
          grammar: [
            ["'Just as' for two actions at the same moment", "Just as we were crossing the main bridge over the river, the clouds broke", "Shows that one thing happened exactly while another was happening."],
            ["Inversion after a place phrase", "Ahead of us, stretching from one bank of the river to the other, was an enormous rainbow", "Puts the place first for a dramatic description."],
            ["'had to' in the past perfect", "we'd had to shelter under a bridge", "Shows an obligation before another past event."],
          ],
          vocab: [
            ["shelter", "stay somewhere protected from bad weather"],
            ["fainter", "less bright or clear"],
            ["reversed", "turned the opposite way"],
            ["atmosphere", "the mood or feeling in a place"],
          ],
          phrases: ["eased off", "the clouds broke", "pulled over", "side by side"],
          idioms: [["stayed with me", "was remembered for a long time"]],
          sentences: ["Something simple and free can bring a whole crowd of busy people together, even if only for five minutes."],
        },
      },
    ],
    language: ["with my own eyes", "a handful of", "shooting stars", "eased off", "pulled over", "stayed with me"],
    part3: [
      {
        q: "Why are many people interested in space?",
        tip: "Give two or three reasons.",
        ideas: ["curiosity about life elsewhere", "beautiful images", "technology and exploration"],
        sample: "I think it's mainly natural curiosity. Space raises huge questions, such as whether we're alone in the universe, and people are fascinated by questions that don't have easy answers. The images from modern telescopes are also incredibly beautiful, which attracts people who aren't scientists at all. And for some, space exploration represents human achievement and adventure.",
        sample2: "Partly because of films and television. Science fiction has made space feel exciting and almost familiar, so when real missions happen, people already feel connected to them. Social media also spreads news of launches and discoveries very quickly.",
        why: "Both answers give developed reasons. 'Natural curiosity', 'raises huge questions', 'fascinated by', 'space exploration', 'human achievement' and 'feel connected to' show precise, flexible vocabulary.",
      },
      {
        q: "Is light pollution in cities a serious problem?",
        tip: "Give your view and explain the effects.",
        ideas: ["can't see stars", "affects birds and insects", "sleep and health", "wasted energy"],
        sample: "I'd say it's more serious than most people realise. Apart from the fact that city children grow up without ever seeing the stars, bright lights at night confuse birds and insects, and some studies suggest they can affect people's sleep too. It's also a waste of energy. Simple changes, like lights that point downwards or switch off late at night, could help a lot.",
        sample2: "It's a problem, but not the most urgent one. Most cities have bigger issues, like air pollution and traffic, so I think light pollution will only be tackled once those are under control. Still, it would be wonderful if children could see the stars again.",
        why: "The answers give a clear view with effects or priorities. 'More serious than most people realise', 'Apart from the fact that', 'a waste of energy', 'point downwards', 'tackled' and 'under control' are natural and precise.",
      },
      {
        q: "Should governments spend money on space exploration?",
        tip: "Consider both sides and give your opinion.",
        ideas: ["useful inventions", "problems on Earth first", "satellites for weather and phones"],
        sample: "I think a moderate amount is justified. Space research has produced many inventions we use every day, and satellites are essential for weather forecasts, navigation and communication. That said, I understand people who argue that the money should go to hospitals or schools first, so perhaps governments should focus on projects with clear benefits for life on Earth.",
        sample2: "Yes, definitely. Many of the biggest problems we face, like climate change, are studied using satellites, so space spending is really an investment in our own planet. It also inspires young people to study science, which benefits every country.",
        why: "Both answers weigh the issue and give a clear position. 'A moderate amount is justified', 'essential for', 'navigation', 'That said', 'clear benefits' and 'an investment in' show range and control.",
      },
      {
        q: "Do you think ordinary people will travel into space in the future?",
        tip: "Make a prediction with reasons.",
        ideas: ["very expensive now", "prices may fall", "safety risks"],
        sample: "Eventually, yes, but not for a long time. At the moment, a trip into space costs millions of dollars, so only the very rich can afford it. However, prices for new technology usually fall over time, just as air travel became affordable in the last century. I can imagine short space flights becoming a luxury holiday option within my lifetime.",
        sample2: "I doubt it will ever be common. Even if the price falls, the risks are much higher than for normal travel, and I think most people would rather spend their money on a holiday they can enjoy safely.",
        why: "The answers make reasoned predictions. 'Eventually', 'only the very rich', 'just as air travel became affordable', 'within my lifetime', 'I doubt it' and 'would rather' are precise, with good control of future forms.",
      },
    ],
    part3Study: {
      grammar: [
        ["'Apart from the fact that'", "Apart from the fact that city children grow up without ever seeing the stars", "Adds one point before a more important one."],
        ["'just as' for comparison", "just as air travel became affordable in the last century", "Compares a future change with a past one."],
        ["'would rather' + base form", "most people would rather spend their money on a holiday", "Shows a preference."],
      ],
      vocab: [
        ["curiosity", "a strong wish to know or learn something"],
        ["fascinated", "extremely interested"],
        ["justified", "having a good reason"],
        ["navigation", "finding your way from one place to another"],
      ],
      phrases: ["raises huge questions", "a waste of energy", "under control", "within my lifetime"],
      idioms: [["under control", "managed successfully"]],
      sentences: ["Many of the biggest problems we face, like climate change, are studied using satellites, so space spending is really an investment in our own planet."],
    },
  },
  {
    id: "p2-early-start",
    part: 2,
    topic: "experiences",
    title: "A time you got up very early",
    cue: "Describe a time when you had to get up very early.",
    points: ["when it was", "why you had to get up early", "what you did that day"],
    explain: "and explain how you felt about getting up so early.",
    thinking: [
      "Pick one day with a clear reason: a flight, an exam, a sunrise, a market or a race.",
      "Describe the moment the alarm went off and what the world looked like so early.",
      "Say how you felt then and how you felt later in the day.",
    ],
    samples: [
      {
        approach: "When → why → what I did → how I felt",
        notes: ["last spring, alarm at 3.30", "a 6 a.m. flight for my cousin's wedding", "taxi through empty streets, coffee at the airport", "slept on the plane, wedding in the afternoon", "miserable at first, then glad"],
        text: `I'd like to talk about a day last spring when I had to get up at half past three in the morning, which is the earliest I've ever got up in my life.

The reason was my cousin's wedding. It was taking place in a city about two hours away by plane, and the only affordable flight left at six in the morning. Since you have to check in at least an hour and a half before an early domestic flight in my country, and the airport is forty minutes from my home, I had no choice but to set my alarm for three thirty.

I remember the alarm going off and thinking, for a few seconds, that there must have been a mistake. Outside it was completely dark and silent. I'd packed my bag the night before, so I just had a quick shower, got dressed and ordered a taxi. The drive to the airport was actually quite magical. The streets, which are normally packed with motorbikes, were almost empty, apart from a few street sweepers and people setting up breakfast stalls. At the airport, I bought the biggest coffee I could find, and as soon as I sat down on the plane, I fell fast asleep.

To be honest, I felt pretty miserable when the alarm went off, and slightly grumpy until I'd had that coffee. But by the time we landed, the sun was shining, I'd had a short sleep, and I realised I had a whole extra morning with my family before the ceremony. Looking back, I'm glad I made the effort, because I spent hours catching up with relatives I hadn't seen for years, which would have been impossible on a later flight.`,
        why: {
          fc: "Covers every point and ends with a reflection that links back to the effort. Linking is natural and varied ('The reason was', 'Since', 'I remember', 'To be honest', 'But by the time', 'Looking back').",
          lr: "Precise and natural: 'affordable', 'check in', 'had no choice but to', 'packed with', 'street sweepers', 'fell fast asleep', 'grumpy', 'made the effort', 'catching up with'.",
          gra: "Wide, accurate range: 'must have been' for deduction, past perfect ('I'd packed', 'hadn't seen'), 'by the time' with past perfect, a non-defining relative clause, and a third-conditional idea ('would have been impossible').",
          pr: "To imitate: a sleepy, slower tone for the alarm, clear stress on 'half past three', and a brighter, faster pace when describing the morning with family.",
        },
        study: {
          grammar: [
            ["'must have' + past participle for deduction", "there must have been a mistake", "Shows what you believed had happened."],
            ["'by the time' with past perfect", "by the time we landed, the sun was shining, I'd had a short sleep", "Shows what had already happened before a past moment."],
            ["'had no choice but to' + base form", "I had no choice but to set my alarm for three thirty", "Shows that only one option was possible."],
          ],
          vocab: [
            ["affordable", "cheap enough for people to pay for"],
            ["domestic", "inside one country"],
            ["grumpy", "in a bad mood and easily annoyed"],
            ["ceremony", "a formal event, such as a wedding"],
          ],
          phrases: ["check in", "packed with motorbikes", "fell fast asleep", "catching up with relatives"],
          idioms: [["made the effort", "tried hard to do something difficult"]],
          sentences: ["Looking back, I'm glad I made the effort, because I spent hours catching up with relatives I hadn't seen for years"],
        },
      },
      {
        approach: "A sunrise climb → why → the day → mixed feelings",
        notes: ["a holiday in the mountains, last summer, alarm at 4.00", "to see the sunrise from a famous peak", "a cold, dark climb with a guide and torches", "clouds below us, then the sun", "tired all day but it was worth it"],
        text: `The time I'm going to describe was during a holiday in the mountains last summer, when I got up at four o'clock in the morning to watch the sunrise from the top of a well-known peak near the town where we were staying.

I had to get up so early because the climb takes about an hour and a half, and the guide had told us that the best moment is just before the sun appears, when the sky changes colour. My two closest friends and I had booked the tour the day before, mostly because we'd seen amazing photos online and wanted to see the view for ourselves.

When the guide knocked on our door, it was still pitch black and surprisingly cold. We put on every warm layer we'd brought and set off with small torches strapped to our heads. The path was steep and rocky in places, and for most of the way I could only see the circle of light in front of my feet. We reached the top with about ten minutes to spare. Below us, the whole valley was covered in thick white cloud, so it felt as if we were standing on an island. Then the sky slowly turned from grey to pink to bright orange, and the sun rose above the clouds. Nobody spoke for several minutes.

My feelings about the early start were quite mixed. Honestly, I was exhausted for the rest of the day and needed a long nap in the afternoon. But I don't regret it at all. It's one of those rare experiences that are so beautiful you almost can't believe they're real, and the photos on my phone don't come close to what we actually saw.`,
        why: {
          fc: "A clear, well-organised narrative covering all points, with a balanced conclusion about feelings. Cohesion is smooth ('I had to get up so early because', 'When the guide knocked', 'Then', 'My feelings about the early start were quite mixed').",
          lr: "Vivid and precise: 'well-known peak', 'pitch black', 'warm layer', 'set off', 'strapped to our heads', 'steep and rocky', 'with about ten minutes to spare', 'exhausted', 'don't come close to'.",
          gra: "Accurate range: past perfect ('the guide had told us', 'we'd seen'), reduced relative clauses ('torches strapped to our heads'), 'as if' for comparison, and a 'so… that' structure ('so beautiful you almost can't believe').",
          pr: "To imitate: a hushed tone for the dark climb, a slow, rising list for 'from grey to pink to bright orange', and a pause before 'Nobody spoke'.",
        },
        study: {
          grammar: [
            ["'as if' for an imagined comparison", "it felt as if we were standing on an island", "Compares a real situation with an imagined one."],
            ["Reduced relative clause with a past participle", "small torches strapped to our heads", "Shortens 'which were strapped to our heads'."],
            ["'so' + adjective + clause", "so beautiful you almost can't believe they're real", "Shows a strong result of a quality."],
          ],
          vocab: [
            ["peak", "the pointed top of a mountain"],
            ["steep", "rising or falling sharply"],
            ["exhausted", "extremely tired"],
            ["valley", "low land between hills or mountains"],
          ],
          phrases: ["pitch black", "set off", "with about ten minutes to spare", "a long nap"],
          idioms: [["don't come close to", "are not nearly as good as"]],
          sentences: ["It's one of those rare experiences that are so beautiful you almost can't believe they're real"],
        },
      },
    ],
    language: ["had no choice but to", "fell fast asleep", "made the effort", "pitch black", "set off", "with about ten minutes to spare"],
    part3: [
      {
        q: "Why do some people prefer to get up early?",
        tip: "Give two or three reasons.",
        ideas: ["quiet time before others wake", "more productive", "cooler in hot countries"],
        sample: "For many people, it's the only quiet part of the day. Before the rest of the family wakes up and the messages start arriving, they can exercise, read or plan their day without interruptions. In hot countries there's also a practical reason, because early morning is the coolest and most comfortable time to be outside, which is why parks are so busy at dawn here.",
        sample2: "Some people simply feel more alert in the morning. Their energy is highest then, so they get their most demanding work done early and feel they've achieved something before lunch. My father is like that, and he does his best thinking at around six in the morning.",
        why: "Both answers give developed reasons. 'Without interruptions', 'a practical reason', 'at dawn', 'more alert', 'most demanding work' and 'achieved something' show precise and flexible language.",
      },
      {
        q: "Should schools start later in the morning?",
        tip: "Give your opinion and consider both sides.",
        ideas: ["teenagers need more sleep", "parents' working hours", "traffic"],
        sample: "I think there's a strong case for it, at least for secondary schools. Research suggests teenagers' body clocks naturally shift later, so forcing them to start at seven means many are tired and can't concentrate. On the other hand, a later start can be difficult for parents who drop their children off on the way to work, so any change would need careful planning.",
        sample2: "Not necessarily. In hot countries, starting early means students can finish before the hottest part of the day, which is probably better for learning than sitting in a hot classroom in the afternoon. It also leaves more time for homework and family in the evening.",
        why: "The answers give a view supported by reasons and counterpoints. 'A strong case for it', 'body clocks', 'shift later', 'drop their children off', 'careful planning' and 'Not necessarily' are natural and precise.",
      },
      {
        q: "How has modern technology affected people's sleep?",
        tip: "Explain the main effects.",
        ideas: ["screens before bed", "work messages at night", "sleep-tracking apps"],
        sample: "Mostly negatively, I'd say. Many people scroll through their phones in bed, and the bright screen and endless content keep them awake much longer than they intend. Work emails and messages also arrive at all hours, which makes it hard to switch off. On the positive side, some people use apps to track their sleep, which can make them more aware of bad habits.",
        sample2: "It's made sleep much more irregular. Streaming services and online games are available twenty-four hours a day, so there's always a reason to stay up for one more episode or one more game. Many people only realise how tired they are when the alarm goes off.",
        why: "Both answers explain clear effects. 'Scroll through', 'endless content', 'at all hours', 'switch off', 'more aware of', 'irregular' and 'stay up for one more episode' show a wide range of natural vocabulary.",
      },
      {
        q: "Do you think working hours should be more flexible?",
        tip: "Give your opinion with examples.",
        ideas: ["early birds and night owls", "less traffic at rush hour", "harder to arrange meetings"],
        sample: "Generally, yes. People have different natural rhythms, so allowing early risers to start at seven and others to start at ten could make everyone more productive. It would also spread traffic more evenly across the day. The main challenge is coordination, so most companies would probably need a few core hours when everyone is available for meetings.",
        sample2: "Only for some jobs. Office work can easily be flexible, but shops, hospitals and schools need people there at fixed times, so flexibility will never suit everyone. Even so, offering it where possible would make many workers happier.",
        why: "The answers give a clear view with reasons and limits. 'Natural rhythms', 'early risers', 'spread traffic more evenly', 'coordination', 'core hours' and 'will never suit everyone' are precise and accurate.",
      },
    ],
    part3Study: {
      grammar: [
        ["'there's a strong case for' + noun", "there's a strong case for it", "Shows there are good reasons to support an idea."],
        ["'keep' + object + adjective", "keep them awake much longer than they intend", "Shows the result of something continuing."],
        ["'allowing' + object + to-infinitive as a subject", "allowing early risers to start at seven", "Uses an -ing phrase as the subject of a sentence."],
      ],
      vocab: [
        ["alert", "fully awake and able to think quickly"],
        ["irregular", "not happening at the same times"],
        ["coordination", "organising people so they work well together"],
        ["productive", "doing or achieving a lot"],
      ],
      phrases: ["without interruptions", "body clocks", "at all hours", "core hours"],
      idioms: [["switch off", "stop thinking about work and relax"]],
      sentences: ["Before the rest of the family wakes up and the messages start arriving, they can exercise, read or plan their day without interruptions."],
    },
  },
  {
    id: "p2-cook-dish",
    part: 2,
    topic: "activities",
    title: "A dish you know how to cook",
    cue: "Describe a dish that you know how to cook.",
    points: ["what the dish is", "how you learned to cook it", "how you make it"],
    explain: "and explain why you like cooking this dish.",
    thinking: [
      "Choose a dish you can really describe step by step, not a complicated restaurant meal.",
      "Say who taught you; the story makes the answer personal.",
      "Use sequencing language and cooking verbs: chop, fry, simmer, season.",
    ],
    samples: [
      {
        approach: "The dish → who taught me → how I make it → why I like cooking it",
        notes: ["fish cooked in a clay pot with caramel sauce", "learned from my grandmother, age fifteen", "caramel, fish sauce, pepper, simmer slowly", "rice and vegetable soup on the side", "the smell of home; my family's favourite"],
        text: `The dish I'd like to talk about is fish braised in a clay pot, which is a very traditional home-style dish in my country. It's salty, sweet and peppery at the same time, and it's usually eaten with plain rice and a simple vegetable soup.

I learned to make it from my grandmother when I was about fifteen. She was famous in our family for her clay pot fish, and one summer holiday she decided it was time someone else learned the recipe before it was too late, as she put it. She never measured anything, so I had to stand beside her and write everything down as she went.

The method is fairly simple, but you have to be patient. First, I cut the fish into thick slices and leave it to soak up a mixture of fish sauce, a little sugar, garlic, shallots and plenty of black pepper. While it's marinating, I make a dark caramel by melting sugar in a pan until it turns the colour of strong tea. That's the tricky part, because if you leave it a few seconds too long, it burns and tastes bitter. Then I put the fish and the marinade into the clay pot, pour the caramel over the top with a little coconut water, and let it simmer on a very low heat for about forty minutes, until the sauce becomes thick and sticky.

I enjoy cooking it for two main reasons. Firstly, the smell that fills the kitchen instantly reminds me of my grandmother's house. Secondly, it never fails to impress people. Whenever I cook it for friends, they're surprised that someone my age can make such a traditional dish, and it always disappears in minutes.`,
        why: {
          fc: "Covers all points clearly, with a step-by-step method and a two-part reason. Sequencing is natural ('First', 'While it's marinating', 'Then', 'Firstly', 'Secondly').",
          lr: "Precise cooking vocabulary: 'braised', 'peppery', 'soak up', 'marinating', 'turns the colour of strong tea', 'tricky', 'bitter', 'simmer on a very low heat', 'thick and sticky'.",
          gra: "Accurate range: passive ('is usually eaten'), 'as she put it', 'while' for simultaneous actions, a first conditional ('if you leave it… it burns'), causative 'let it simmer' and 'never fails to'.",
          pr: "To imitate: a clear, steady pace for the method, stress on 'patient' and 'tricky', and warm, smiling intonation when talking about the grandmother.",
        },
        study: {
          grammar: [
            ["'while' + present continuous for two actions at once", "While it's marinating, I make a dark caramel", "Shows that you do one step during another."],
            ["First conditional for a warning", "if you leave it a few seconds too long, it burns and tastes bitter", "Shows a real result of an action."],
            ["'let' + object + base form", "let it simmer on a very low heat for about forty minutes", "Means 'allow it to'."],
          ],
          vocab: [
            ["braised", "cooked slowly in a little liquid in a closed pot"],
            ["marinating", "leaving food in a sauce so it takes in the flavour"],
            ["simmer", "cook gently, just below boiling"],
            ["bitter", "having a strong, unpleasant taste"],
          ],
          phrases: ["soak up", "the tricky part", "thick and sticky", "as she put it"],
          idioms: [["never fails to impress", "always impresses"]],
          sentences: ["The smell that fills the kitchen instantly reminds me of my grandmother's house."],
        },
      },
      {
        approach: "The dish → how I learned (online, by mistakes) → steps → why I like it",
        notes: ["a vegetable curry", "learned from online videos when I moved out", "spices, onions, coconut milk", "cheap, healthy, makes four portions", "relaxing; friends ask for it"],
        text: `I'm going to describe a vegetable curry that I've been cooking regularly for about three years. It isn't a traditional dish from my country, but it's become my signature dish, the one my friends always ask me to make when they come round.

I learned it completely on my own. When I moved out of my parents' house to go to university, I realised I could barely cook anything apart from instant noodles. I was spending far too much money on takeaways, so I started watching cooking videos online. This curry was one of the first recipes I tried, and honestly, the first few attempts were a disaster. Once I added far too much chilli, and another time I burned the onions. But after a while, I adjusted the recipe to suit my own taste.

These days I can make it without looking at any instructions. I start by frying chopped onions slowly until they're soft and golden, then I add garlic, fresh ginger and a mixture of spices, such as cumin, turmeric and a little chilli. When the kitchen starts to smell amazing, I throw in whatever vegetables I have, usually potatoes, carrots, aubergine and chickpeas, and pour in a tin of coconut milk. After that, it just needs to bubble gently for about half an hour. I finish it with a squeeze of lime and some fresh coriander.

I like cooking it partly for practical reasons. It's cheap, healthy and makes four portions, so I can take the leftovers to university for lunch. But I also find it very relaxing. After a long day of studying, chopping vegetables and stirring a pot is a nice way to clear my head, and it's satisfying to make something from scratch that people genuinely enjoy.`,
        why: {
          fc: "Well organised and complete, moving from background to method to reasons. Cohesion is natural and varied ('When I moved out', 'But after a while', 'These days', 'I start by', 'After that', 'partly for practical reasons. But').",
          lr: "Precise and idiomatic: 'signature dish', 'come round', 'barely', 'takeaways', 'a disaster', 'adjusted the recipe', 'throw in', 'bubble gently', 'leftovers', 'clear my head', 'from scratch'.",
          gra: "Wide, accurate range: present perfect continuous ('I've been cooking'), past continuous for background, 'start by' + -ing, 'whatever' as a determiner, and gerund subjects ('chopping vegetables and stirring a pot is').",
          pr: "To imitate: a lively, slightly humorous tone about the failed attempts, clear stress on 'disaster', and a relaxed, slower pace at the end.",
        },
        study: {
          grammar: [
            ["Present perfect continuous for a continuing habit", "a vegetable curry that I've been cooking regularly for about three years", "Shows something started in the past and is still going on."],
            ["'start by' + -ing", "I start by frying chopped onions slowly", "Introduces the first step."],
            ["Gerunds as the subject", "chopping vegetables and stirring a pot is a nice way to clear my head", "Uses actions as the subject of a sentence."],
          ],
          vocab: [
            ["barely", "almost not"],
            ["takeaways", "meals bought from a restaurant to eat at home"],
            ["leftovers", "food that is not eaten and is kept for later"],
            ["satisfying", "giving you a feeling of pleasure because you did something well"],
          ],
          phrases: ["signature dish", "come round", "adjusted the recipe", "throw in"],
          idioms: [["from scratch", "from the beginning, using basic ingredients"]],
          sentences: ["It's satisfying to make something from scratch that people genuinely enjoy."],
        },
      },
    ],
    language: ["soak up", "the tricky part", "simmer on a very low heat", "signature dish", "clear my head", "from scratch"],
    part3: [
      {
        q: "Why do fewer young people cook at home these days?",
        tip: "Give two or three causes.",
        ideas: ["busy lives", "cheap delivery apps", "never learned from parents"],
        sample: "Mainly because of time and convenience. Many young people work long hours or study late, and food delivery apps make it possible to get a hot meal in twenty minutes without washing a single pan. Another reason is that some of them never learned to cook at home, because their parents were also busy and bought ready-made food, so cooking feels difficult and unfamiliar.",
        sample2: "I'm not sure that's completely true. In my experience, lots of young people enjoy cooking, but they live in small rented rooms without a proper kitchen, so it's simply not practical. Give them a decent kitchen, and I think many would cook far more often.",
        why: "Both answers give developed causes or challenge the idea. 'Time and convenience', 'without washing a single pan', 'ready-made food', 'unfamiliar', 'in my experience' and 'not practical' show precise, flexible language.",
      },
      {
        q: "Should cooking be taught in schools?",
        tip: "Give your opinion with reasons.",
        ideas: ["healthy eating", "life skill", "crowded timetable"],
        sample: "Yes, I think basic cooking is an essential life skill, just like managing money. If children learn to prepare simple, healthy meals, they're less likely to rely on fast food when they grow up, which could improve public health in the long term. It doesn't need to take up much time either. Even one practical lesson a week would make a real difference.",
        sample2: "In theory, yes, but most schools don't have kitchens, and the timetable is already full. I think parents are in a better position to teach cooking at home. Children also learn best by helping in a real kitchen.",
        why: "The answers give a clear view with reasons or practical limits. 'An essential life skill', 'less likely to rely on', 'public health', 'in the long term', 'In theory' and 'in a better position to' are natural and accurate.",
      },
      {
        q: "How has the food people eat in your country changed in recent years?",
        tip: "Compare the past and present.",
        ideas: ["more fast food and sugary drinks", "international dishes", "more interest in healthy food"],
        sample: "There have been some big changes. Thirty years ago, most families ate rice, vegetables and fish at home almost every day. Now, especially in cities, people eat out much more and there's far more fast food and sugary drinks, which has led to rising rates of obesity among children. At the same time, international food is everywhere, so young people are much more adventurous than their grandparents.",
        sample2: "Interestingly, I think there's been a move back towards healthier food recently. Many people are worried about chemicals and sugar, so organic shops and vegetarian restaurants have become quite popular. Home cooking with fresh ingredients is becoming fashionable again among young professionals.",
        why: "Both answers compare past and present with reasons. 'Eat out', 'sugary drinks', 'has led to rising rates of obesity', 'adventurous', 'a move back towards' and 'organic' show a wide, precise range.",
      },
      {
        q: "Is it important for families to eat meals together?",
        tip: "Give your opinion and explain.",
        ideas: ["time to talk", "parents notice problems", "healthier eating", "difficult with busy schedules"],
        sample: "I think it's very important. A shared meal is often the only time in a busy day when everyone sits down and talks, so parents can find out what's happening in their children's lives and notice if something is wrong. Families who eat together also tend to eat more balanced meals. Of course, it isn't always possible every day, but even a few times a week helps.",
        sample2: "It's important, but it only works if phones are put away. A meal where everyone is looking at a screen isn't really eating together at all. The conversation is what matters, not just the food on the table.",
        why: "The answers give a clear view supported by reasons. 'A shared meal', 'sits down and talks', 'find out', 'balanced meals', 'Of course' and 'put away' are natural, and the conditions are expressed accurately.",
      },
    ],
    part3Study: {
      grammar: [
        ["'make it possible to' + base form", "food delivery apps make it possible to get a hot meal in twenty minutes", "Shows what something allows people to do."],
        ["'has led to' for a result", "which has led to rising rates of obesity among children", "Shows a cause and its result."],
        ["'be less likely to' + base form", "they're less likely to rely on fast food", "Shows something is not very probable."],
      ],
      vocab: [
        ["convenience", "being easy and saving time"],
        ["adventurous", "willing to try new things"],
        ["obesity", "the condition of being very overweight"],
        ["balanced", "with the right amount of different types of food"],
      ],
      phrases: ["ready-made food", "an essential life skill", "eat out", "sugary drinks"],
      idioms: [["in a better position to", "better able to do something"]],
      sentences: ["A shared meal is often the only time in a busy day when everyone sits down and talks"],
    },
  },
  {
    id: "p2-noisy-place",
    part: 2,
    topic: "places",
    title: "A noisy place you have been to",
    cue: "Describe a noisy place that you have been to.",
    points: ["where it was", "when you went there", "what made it noisy"],
    explain: "and explain how you felt about being there.",
    thinking: [
      "It can be a market, a stadium, a festival, a factory, a station or a busy street.",
      "Name the different sounds: shouting, music, engines, horns, announcements.",
      "Your feeling can be positive (exciting) or negative (stressful), or both.",
    ],
    samples: [
      {
        approach: "Where → when → the sounds → how I felt",
        notes: ["a football stadium for a national team match", "two years ago, with my father", "forty thousand fans, drums, horns, singing", "a goal in the last minute", "deafening but thrilling"],
        text: `The noisiest place I've ever been to is the national football stadium in the capital, where I watched an international match with my father about two years ago. It was the first time I'd ever been to a big live match, so the whole experience was a bit overwhelming.

We went on a Saturday evening. My father had bought the tickets months before as a birthday present for me, and we took a train to the capital on the morning of the match. Even outside the stadium, two hours before kick-off, the atmosphere was incredible. The streets were full of fans in red shirts, waving flags and blowing plastic horns.

Inside, it was louder than anything I could have imagined. There were around forty thousand people in the stadium, and a group of fans behind one goal had huge drums, which they beat non-stop for the entire match. Whenever our team attacked, the whole crowd rose to its feet and roared, and when the other team had the ball, people whistled so loudly that it actually hurt my ears. The loudest moment of all came in the very last minute, when our team scored the winning goal. The noise was so intense that I could feel it in my chest, and my father and I were hugging complete strangers.

My feelings were a mixture of excitement and exhaustion. At times the noise was almost too much, and I remember my ears ringing for hours afterwards, even on the train home. But it was also thrilling to feel part of something so big, where thousands of people shared exactly the same emotion at the same moment. I'd definitely go again, but next time I'd bring some earplugs.`,
        why: {
          fc: "Covers all points with a clear build-up to the loudest moment and a balanced reflection. Linking is natural ('Even outside the stadium', 'Inside', 'Whenever', 'The loudest moment of all came', 'At times… But').",
          lr: "Vivid, precise vocabulary for sound: 'overwhelming', 'kick-off', 'non-stop', 'rose to its feet and roared', 'whistled', 'intense', 'my ears ringing', 'thrilling', 'earplugs'.",
          gra: "Accurate range: present perfect for experience, past perfect, 'could have imagined', a non-defining relative clause ('which they beat non-stop'), 'so… that' result clauses, and second conditionals ('I'd definitely go again').",
          pr: "To imitate: rising energy in the description of the crowd, strong stress on 'roared' and 'last minute', and a lighter, humorous tone for the earplugs.",
        },
        study: {
          grammar: [
            ["'so' + adverb/adjective + 'that' for a result", "people whistled so loudly that it actually hurt my ears", "Shows a strong cause and its result."],
            ["Non-defining relative clause", "huge drums, which they beat non-stop for the entire match", "Adds extra information about a noun."],
            ["Comparative with 'could have imagined'", "louder than anything I could have imagined", "Shows that the reality was beyond expectation."],
          ],
          vocab: [
            ["overwhelming", "so strong that it is difficult to deal with"],
            ["roared", "made a very loud, deep sound"],
            ["thrilling", "very exciting"],
            ["exhaustion", "extreme tiredness"],
          ],
          phrases: ["kick-off", "rose to its feet", "my ears ringing", "complete strangers"],
          idioms: [["almost too much", "nearly more than I could bear"]],
          sentences: ["It was also thrilling to feel part of something so big, where thousands of people shared exactly the same emotion at the same moment."],
        },
      },
      {
        approach: "A wholesale market at night → when → the noise → how I felt",
        notes: ["a wholesale flower and vegetable market", "last month, 2 a.m., with a friend who sells flowers", "trucks, sellers shouting prices, radios", "busy, chaotic, nobody stops", "tired and deafened, but full of respect"],
        text: `I'd like to describe a wholesale market in my city that opens in the middle of the night, where shop owners and restaurant staff buy fresh flowers, fruit and vegetables in large quantities.

I went there just last month. A close friend of mine runs a small flower stall, and she has to buy her stock there three times a week. I'd always been curious about what goes on there, so I asked if I could join her. We arrived at about two in the morning, which is when it's at its busiest.

What struck me immediately was the noise. Huge trucks were reversing into the loading area, beeping constantly, while men shouted at each other to move out of the way. Motorbikes piled high with boxes of tomatoes or buckets of roses weaved through the crowds, sounding their horns. Every seller seemed to be shouting prices at the same time, and many stalls had radios playing different songs at full volume, so the result was a kind of wall of sound. On top of that, people had to bargain loudly just to hear each other. My friend, who's used to it, was negotiating prices calmly while I could barely hear myself think.

I have to say that my feelings were mixed. After about an hour, I had a headache, and when we finally left at four, my ears felt slightly deafened. At the same time, I found it fascinating, and I came away with real respect for the people who work there. They do hard, physical work all night, every night, in that noise, so that the rest of us can buy fresh food in the morning without ever thinking about where it came from.`,
        why: {
          fc: "A clear, logically organised answer that covers every point and ends with a mature reflection. Linking is natural and varied ('What struck me immediately', 'while', 'On top of that', 'I have to say', 'At the same time').",
          lr: "Precise and idiomatic: 'wholesale', 'stock', 'reversing into the loading area', 'piled high with', 'weaved through', 'at full volume', 'a wall of sound', 'bargain', 'barely hear myself think', 'came away with'.",
          gra: "Wide, accurate range: past continuous for background noise, reduced relative clauses ('Motorbikes piled high with boxes'), a cleft with 'What', a non-defining relative clause ('who's used to it'), and 'so that' for purpose.",
          pr: "To imitate: a faster rhythm when listing the different sounds, clear stress on 'wall of sound', and a calmer, respectful tone in the final sentence.",
        },
        study: {
          grammar: [
            ["Cleft sentence with 'What'", "What struck me immediately was the noise.", "Puts the focus on the most important impression."],
            ["Reduced relative clause with a past participle", "Motorbikes piled high with boxes of tomatoes or buckets of roses", "Shortens 'which were piled high with'."],
            ["'so that' for purpose", "so that the rest of us can buy fresh food in the morning", "Explains why something is done."],
          ],
          vocab: [
            ["wholesale", "selling goods in large amounts to shops and businesses"],
            ["stock", "goods that a shop has to sell"],
            ["bargain", "argue about the price of something"],
            ["fascinating", "extremely interesting"],
          ],
          phrases: ["piled high with", "at full volume", "wall of sound", "came away with"],
          idioms: [["barely hear myself think", "it was so noisy that I could not think clearly"]],
          sentences: ["They do hard, physical work all night, every night, in that noise, so that the rest of us can buy fresh food in the morning"],
        },
      },
    ],
    language: ["overwhelming", "rose to its feet and roared", "my ears ringing", "a wall of sound", "at full volume", "barely hear myself think"],
    part3: [
      {
        q: "What are the main causes of noise in cities?",
        tip: "Name two or three sources and explain.",
        ideas: ["traffic and horns", "construction", "entertainment and loudspeakers"],
        sample: "Traffic is by far the biggest cause. In many cities there are millions of motorbikes and cars, and people use their horns constantly, often out of habit rather than need. Construction is another major source, because cities are growing so fast that there's always a building site nearby. And then there's entertainment, like karaoke, bars and loudspeakers used for advertising, which can carry on late into the night.",
        sample2: "I'd say it's mostly the way cities are designed. When homes, shops, roads and factories are all mixed together, there's simply no quiet area where people can escape the noise. Better planning could separate homes from the loudest activities.",
        why: "Both answers identify causes and explain them. 'By far the biggest cause', 'out of habit rather than need', 'a major source', 'a building site', 'carry on late into the night' and 'escape the noise' show precise, flexible language.",
      },
      {
        q: "How does noise affect people's health and work?",
        tip: "Explain the main effects.",
        ideas: ["stress and poor sleep", "difficulty concentrating", "hearing damage"],
        sample: "It has quite serious effects, even if people don't always notice them. Constant noise makes it harder to sleep deeply, and poor sleep is linked to stress, headaches and even heart problems. At work or school, noise makes it difficult to concentrate, so people make more mistakes and get tired faster. And people who work in very loud places, like factories or nightclubs, risk permanent damage to their hearing.",
        sample2: "Mainly it raises stress levels. When you can never find a moment of silence, you become irritable and impatient, which affects how you treat other people as well. Over time, that can damage relationships at home and at work.",
        why: "The answers explain effects with clear links between ideas. 'Sleep deeply', 'is linked to', 'make more mistakes', 'permanent damage to their hearing', 'raises stress levels' and 'irritable' are precise and natural.",
      },
      {
        q: "What can governments do to reduce noise pollution?",
        tip: "Suggest practical solutions.",
        ideas: ["limits on horns and building hours", "better public transport", "quiet zones and noise barriers"],
        sample: "There are several practical steps. Governments can limit construction work to daytime hours and fine drivers who use their horns unnecessarily. Investing in public transport, especially electric buses and metro lines, would reduce the number of noisy vehicles on the roads. They could also plant trees and build barriers along major highways, and create quiet zones around hospitals and schools.",
        sample2: "Enforcing the rules that already exist would be a good start. Most cities have noise laws, but they're rarely applied, so people know they won't be punished for playing loud music at midnight. A few well-publicised fines would quickly change people's behaviour.",
        why: "Both answers suggest realistic solutions. 'Limit construction work', 'fine drivers', 'investing in public transport', 'barriers along major highways', 'quiet zones', 'enforcing the rules' and 'a good start' show range and control.",
      },
      {
        q: "Do you think people today are more used to noise than in the past?",
        tip: "Give your view and compare with the past.",
        ideas: ["grew up with traffic and screens", "headphones all day", "value silence more"],
        sample: "In some ways, yes. People who grow up in big cities are surrounded by traffic, music and screens from birth, so they often don't notice noise that would shock someone from the countryside. Many young people also wear headphones all day, so they're almost never in silence. Ironically, though, I think this has made some people value quiet places more, which is why things like silent retreats are becoming popular.",
        sample2: "I don't think we're really used to it. We've just learned to ignore it, but our bodies still react with stress, so the effects are still there even if we don't notice them. That is probably why a weekend in the countryside feels so restful.",
        why: "The answers compare past and present with a thoughtful point. 'Surrounded by', 'from birth', 'Ironically', 'value quiet places', 'silent retreats', 'learned to ignore it' and 'react with stress' show a wide and precise range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'by far' with a superlative", "Traffic is by far the biggest cause", "Makes a superlative stronger."],
        ["Gerund as a subject", "Enforcing the rules that already exist would be a good start", "Uses an action as the subject of a sentence."],
        ["'is linked to' for a connection", "poor sleep is linked to stress, headaches and even heart problems", "Shows a connection between two things."],
      ],
      vocab: [
        ["construction", "the building of houses, roads and other structures"],
        ["irritable", "easily annoyed"],
        ["permanent", "lasting forever"],
        ["Ironically", "in a way that is the opposite of what you expect"],
      ],
      phrases: ["out of habit rather than need", "a building site", "quiet zones", "a good start"],
      idioms: [["carry on late into the night", "continue until very late"]],
      sentences: ["Constant noise makes it harder to sleep deeply, and poor sleep is linked to stress, headaches and even heart problems."],
    },
  },
];
