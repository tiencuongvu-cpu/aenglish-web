import type { Part2Card } from "../types";

/** Part 2 cards added 24 Dec 2026 for mocks 61+ (original, Academic IELTS style). */
export const PART2_R: Part2Card[] = [
  {
    id: "p2-apology",
    part: 2,
    topic: "experiences",
    title: "A time you apologised",
    cue: "Describe a time when you apologised to someone.",
    points: ["who you apologised to", "what had happened", "how you apologised"],
    explain: "and explain how you felt after apologising.",
    thinking: [
      "Choose a real, small mistake with a clear ending: a forgotten promise, a careless comment, a broken item.",
      "Explain briefly what went wrong, then spend most of the time on the apology and the result.",
      "Finish with a feeling or a lesson: relief, embarrassment, a stronger friendship.",
    ],
    samples: [
      {
        approach: "What I did wrong → why it mattered → the apology → what I learned",
        notes: ["my best friend Minh", "forgot her birthday dinner", "she waited an hour", "went to her flat with a cake", "relief, a lesson about my phone calendar"],
        text: `I'd like to talk about a time I had to apologise to my closest friend, Minh, for something that was entirely my fault.

It was her twenty-first birthday, and she'd booked a table at a small Italian restaurant for the two of us. I'd known about it for weeks, but that afternoon I got caught up in a group project at university, and by the time I looked at my phone, I had six missed calls. She'd been sitting in the restaurant on her own for almost an hour.

I felt awful, because birthdays mean a lot to her, and I knew she must have felt that she wasn't important to me. My first thought was to send a long message, but I decided that wasn't good enough. So I went to a bakery, bought her favourite mango cake, and turned up at her flat at about ten o'clock.

When she opened the door, she didn't say anything at first, which was worse than if she'd shouted at me. I didn't make any excuses. I simply told her I was really sorry, that I'd let her down, and that I understood if she was upset. Then I asked if I could take her out properly at the weekend.

After a moment, she smiled and said the cake was a good start. We ended up sitting on her balcony and eating half of it at midnight.

Afterwards, I felt a huge sense of relief, but also a bit ashamed. It taught me two things: never rely on memory for important dates, and a face-to-face apology means far more than any message.`,
        why: {
          fc: "A clear sequence from background to the mistake, the apology and the outcome, linked with time markers ('that afternoon', 'by the time', 'When she opened the door', 'After a moment', 'Afterwards'). It ends with a two-part lesson.",
          lr: "Precise, natural vocabulary for feelings and relationships: 'entirely my fault', 'got caught up in', 'turned up', 'make any excuses', 'let her down', 'a huge sense of relief', 'ashamed'.",
          gra: "Wide range used accurately: past perfect continuous ('She'd been sitting'), modal perfect ('must have felt'), a third-conditional comparison ('worse than if she'd shouted'), reported speech and a final contrast.",
          pr: "To imitate: a softer, slower voice for the apology, a pause before 'she smiled', and stress on 'entirely', 'awful' and 'far more'.",
        },
        study: {
          grammar: [
            ["Past perfect continuous", "She'd been sitting in the restaurant on her own for almost an hour", "Shows how long an action had been going on before a past moment."],
            ["Modal perfect for a guess about feelings", "she must have felt that she wasn't important to me", "A confident guess about the past."],
            ["Comparison with an unreal past", "which was worse than if she'd shouted at me", "Compares what happened with something that did not happen."],
          ],
          vocab: [
            ["entirely", "completely"],
            ["awful", "very bad"],
            ["excuses", "reasons you give to avoid blame"],
            ["ashamed", "feeling bad about something you did"],
            ["relief", "the good feeling when a worry ends"],
          ],
          phrases: ["got caught up in", "turned up at her flat", "a good start", "We ended up sitting"],
          idioms: [["let her down", "disappointed her by not doing what you promised"]],
          sentences: ["a face-to-face apology means far more than any message"],
        },
      },
      {
        approach: "A work mistake, told as problem → apology → solution",
        notes: ["a customer at my part-time job", "wrong order, rude reply", "the manager asked me", "apologised and fixed it", "embarrassed, then proud"],
        text: `The apology I'm going to describe happened while I was working part-time in a coffee shop during my second year at university.

One busy Saturday morning, a woman ordered an oat milk latte, and I made it with ordinary milk by mistake. When she came back to the counter and told me, I was stressed because there was a long queue, and I'm afraid I answered quite rudely. I said something like, "Well, you can wait for another one, then," and turned away.

She didn't argue. She simply sat down, but I could see from her face that she was hurt. About ten minutes later, my manager, who'd seen the whole thing, took me aside and asked me how I would have felt in the customer's position. Of course, she was right, and I suddenly felt very embarrassed.

So I made a fresh drink, the correct one this time, and took it to her table myself. I told her that I was sorry, not only for the mistake but for the way I'd spoken to her. I explained that it had been a stressful morning, but I made it clear that it was no excuse. I also gave her a voucher for a free drink next time.

To my surprise, she was very kind about it. She said she'd worked in a café when she was a student and knew how chaotic weekends could be. She even came back the following week and said hello.

Looking back, I felt embarrassed at first, but quite proud afterwards, because apologising properly was harder than making the mistake. It definitely changed the way I treated customers.`,
        why: {
          fc: "Organised as a problem, an apology and a resolution, with a reflective ending. Linking is smooth and varied ('When', 'About ten minutes later', 'So', 'To my surprise', 'Looking back').",
          lr: "Accurate, natural vocabulary: 'by mistake', 'I'm afraid', 'took me aside', 'in the customer's position', 'made it clear', 'no excuse', 'voucher', 'chaotic'.",
          gra: "A wide range used accurately: relative clause with past perfect ('who'd seen the whole thing'), third conditional in a question ('how I would have felt'), reported speech, 'not only ... but' and comparatives.",
          pr: "To imitate: a lively pace for the busy café, a quieter tone for the apology, and stress on 'rudely', 'embarrassed' and 'harder'.",
        },
        study: {
          grammar: [
            ["Third conditional in a reported question", "asked me how I would have felt in the customer's position", "Talks about an imagined past situation."],
            ["'not only ... but'", "not only for the mistake but for the way I'd spoken to her", "Adds a second, more important point."],
            ["Comparative with -ing subjects", "apologising properly was harder than making the mistake", "Compares two actions."],
          ],
          vocab: [
            ["counter", "the long table in a shop where customers are served"],
            ["voucher", "a piece of paper that gives you something free or cheaper"],
            ["chaotic", "very busy and disorganised"],
            ["rudely", "in an impolite way"],
          ],
          phrases: ["by mistake", "took me aside", "made it clear", "To my surprise"],
          idioms: [["no excuse", "not a good enough reason for bad behaviour"]],
          sentences: ["It definitely changed the way I treated customers."],
        },
      },
    ],
    language: ["entirely my fault", "got caught up in", "let her down", "take someone aside", "make it clear", "no excuse"],
    part3: [
      {
        q: "Why do some people find it hard to apologise?",
        tip: "Give reasons connected to pride and fear.",
        ideas: ["pride", "fear of looking weak", "think they are right"],
        sample: "Pride is probably the main reason. Saying sorry means admitting you were wrong, and some people see that as a sign of weakness. Others genuinely believe they did nothing wrong, so they feel an apology would be dishonest. Culture plays a part too. In some families, parents rarely apologise to their children, so the children grow up without ever seeing that a respected adult can admit a mistake and still be respected.",
        sample2: "In some workplaces, people worry that apologising will get them into trouble, because it looks like accepting all the blame. So they explain or defend themselves instead, even when a simple apology would solve the problem faster.",
        why: "Both answers give developed reasons, one personal and one professional. 'Admitting you were wrong', 'a sign of weakness', 'genuinely believe', 'accepting all the blame' and 'defend themselves' show precise vocabulary and clear reasoning.",
      },
      {
        q: "Is it important for children to learn to apologise?",
        tip: "Give an opinion and say how they learn.",
        ideas: ["empathy", "copying parents", "meaning it, not just words"],
        sample: "Very important, because it teaches them to think about other people's feelings. But I think it should be a real apology. If parents force a child to say 'sorry' without understanding why, it becomes just a word they say to avoid punishment. Children should also learn that an apology includes trying to put things right, like helping to rebuild a tower they knocked down, so that saying sorry is connected to taking responsibility.",
        sample2: "Yes, and children mainly learn it by watching adults. If parents apologise to each other, or even to their children when they make a mistake, the child sees that saying sorry is normal and nothing to be ashamed of.",
        why: "The answers give a clear opinion and explain how learning happens. 'Think about other people's feelings', 'force a child to', 'to avoid punishment' and 'nothing to be ashamed of' show flexible, accurate language.",
      },
      {
        q: "Should companies apologise publicly when they make mistakes?",
        tip: "Give an opinion with an example.",
        ideas: ["trust", "responsibility", "actions matter more"],
        sample: "I think they should, especially when customers have been harmed. A quick, honest public apology shows that the company takes responsibility, and it often protects its reputation better than staying silent and hoping people forget. What matters most is that the apology is followed by action. If a company says sorry for a data leak but changes nothing, customers quickly see that the words were just public relations.",
        sample2: "Yes, but the apology means very little on its own. What matters is what they do next, such as refunding customers or changing how they work. Otherwise, people will simply see it as a public relations exercise.",
        why: "Both answers give a view with reasons, and the second adds a careful condition. 'Takes responsibility', 'protects its reputation', 'means very little on its own' and 'a public relations exercise' are precise and sophisticated.",
      },
      {
        q: "Do you think people apologise less than they used to?",
        tip: "Compare past and present, with reasons.",
        ideas: ["online arguments", "busy lives", "more apologies in some cultures"],
        sample: "In some situations, perhaps. Online, people argue with strangers they'll never meet, so they don't feel the need to apologise. Face to face, though, I don't think much has changed, and most people still say sorry quickly if they bump into someone. If anything, I think some people now apologise too much in the workplace, adding 'sorry' to every email, which can make the word lose its meaning when a real apology is needed.",
        sample2: "I'm not sure they do. If anything, people apologise more than before, but often without meaning it, like 'sorry for the late reply'. The word is used so often that it has lost some of its weight.",
        why: "The answers compare past and present with careful hedging. 'In some situations, perhaps', 'don't feel the need to', 'If anything', 'without meaning it' and 'lost some of its weight' show a high level of control.",
      },
    ],
    part3Study: {
      grammar: [
        ["'see ... as' for opinion", "some people see that as a sign of weakness", "Says how people think about something."],
        ["'force someone to' + verb", "If parents force a child to say 'sorry'", "Means make someone do something they don't want to."],
        ["'If anything' to correct an idea", "If anything, people apologise more than before", "Suggests the opposite may be true."],
      ],
      vocab: [
        ["pride", "a feeling that makes it hard to admit you are wrong"],
        ["punishment", "something bad done to someone because they did wrong"],
        ["reputation", "what people think about a person or company"],
        ["responsibility", "being the person who must deal with something"],
      ],
      phrases: ["admitting you were wrong", "takes responsibility", "a public relations exercise", "lost some of its weight"],
      idioms: [["get them into trouble", "cause problems or punishment for them"]],
      sentences: ["What matters is what they do next"],
    },
  },
  {
    id: "p2-house-visited",
    part: 2,
    topic: "places",
    title: "A home you visited and liked",
    cue: "Describe a house or flat you visited that you liked.",
    points: ["whose home it was", "where it was", "what it looked like"],
    explain: "and explain why you liked it.",
    thinking: [
      "Choose a home you can picture clearly: a relative's house, a friend's flat, a place you stayed on holiday.",
      "Describe it from the outside in: location, outside, then one or two rooms.",
      "The reason you liked it can be the design, the atmosphere or the people.",
    ],
    samples: [
      {
        approach: "Location → outside → inside → the feeling it gave me",
        notes: ["my aunt's house", "a village near the mountains", "wooden house on stilts", "big open room, view of rice fields", "peaceful, the opposite of my city flat"],
        text: `The home I'd like to describe belongs to my aunt, who lives in a small village in the mountains in the north of my country, about six hours from the city.

It's a traditional wooden house built on stilts, which is common in that area, because it keeps the living space dry during the rainy season and away from animals. You climb a steep wooden staircase to get inside, and underneath the house is where she keeps her chickens and an old motorbike.

What struck me the first time I visited was how open it is. Instead of separate rooms, there's one huge living space with a polished wooden floor, and the family sit on mats rather than chairs. At one end there's a small kitchen area with a fire, and at the other there's a wide window that looks straight out over terraced rice fields. In the early morning, mist covers the whole valley, and it's one of the most beautiful views I've ever seen.

There isn't much furniture, just a low table, some cushions and a few cupboards, but everything has a purpose, and nothing is there just for decoration.

I think I liked it so much because it's the complete opposite of my flat in the city, which is small, noisy and full of things I don't really need. At my aunt's house, I sleep better, I spend less time on my phone, and I talk to people more. It made me realise that you don't need a lot of space or expensive things to feel at home somewhere.`,
        why: {
          fc: "A logical spatial order, from location to outside to inside, then a reflective reason. Linking is natural and varied ('What struck me', 'Instead of', 'At one end ... at the other', 'I think I liked it so much because').",
          lr: "Precise descriptive vocabulary: 'built on stilts', 'steep wooden staircase', 'polished', 'terraced rice fields', 'mist covers the whole valley', 'has a purpose', 'feel at home'.",
          gra: "Accurate and varied: reduced relative clause ('built on stilts'), cleft sentence ('What struck me ... was'), superlative with present perfect, 'rather than', and 'made me realise'.",
          pr: "To imitate: a calm, descriptive pace, stress on 'huge', 'straight out' and 'complete opposite', and a slight pause before the final reason.",
        },
        study: {
          grammar: [
            ["Cleft sentence with 'What'", "What struck me the first time I visited was how open it is", "Puts the most important idea at the end for emphasis."],
            ["Reduced relative clause", "a traditional wooden house built on stilts", "Gives more detail without 'which is'."],
            ["'made me realise' + clause", "It made me realise that you don't need a lot of space", "Says an experience changed your thinking."],
          ],
          vocab: [
            ["stilts", "tall posts that hold a building above the ground"],
            ["polished", "made smooth and shiny"],
            ["terraced", "cut into steps on a hillside"],
            ["mist", "a thin cloud near the ground"],
            ["cushions", "soft bags to sit or lean on"],
          ],
          phrases: ["looks straight out over", "everything has a purpose", "the complete opposite of", "full of things I don't really need"],
          idioms: [["feel at home", "feel comfortable and relaxed in a place"]],
          sentences: ["In the early morning, mist covers the whole valley, and it's one of the most beautiful views I've ever seen."],
        },
      },
      {
        approach: "A modern flat: first impression → clever design → what it taught me",
        notes: ["a friend's flat in Singapore", "28th floor, small", "folding furniture, plants", "balcony at night", "smart use of space, ideas for my own home"],
        text: `I'm going to talk about a flat that belongs to a friend of mine, Lan, who moved to Singapore for work a few years ago. I stayed with her for a week last spring.

From the outside, it's nothing special: a tall residential tower among dozens of similar ones. Her flat is on the twenty-eighth floor, and it's tiny, only about forty square metres, so before I arrived, I was expecting it to feel cramped.

In fact, it was the opposite, and that was mainly down to the clever design. Almost everything folds away. The dining table folds flat against the wall, the bed lifts up to reveal storage underneath, and the sofa turns into a guest bed, which is where I slept. The walls are painted white, and she has a huge mirror opposite the window, which makes the room look twice as big.

She's also filled it with plants, hanging from the ceiling and lined up along the windowsill, so it feels fresh and green even though it's in the middle of a busy city.

My favourite part, though, was the narrow balcony. In the evenings we'd sit out there with a drink and watch the lights of the city come on. It was surprisingly quiet that high up.

I liked it because it showed me that a small home can be comfortable if it's carefully planned. When I came back, I actually rearranged my own room, got rid of half my furniture and bought a few plants. It still isn't as nice as Lan's, but it definitely feels more spacious.`,
        why: {
          fc: "Clearly organised from first impressions to design details, a favourite part and a personal result. Contrast is handled well ('In fact, it was the opposite'), and the story ends with a clear effect on the speaker.",
          lr: "Accurate and natural: 'residential tower', 'cramped', 'down to the clever design', 'folds away', 'reveal storage', 'windowsill', 'got rid of', 'spacious'.",
          gra: "Range used accurately: past continuous for expectations ('I was expecting'), present perfect ('She's filled it with plants'), 'would' for past habits, 'twice as big', a conditional clause and a comparative ending.",
          pr: "To imitate: rising surprise on 'In fact, it was the opposite', clear stress on 'tiny' and 'twice as big', and a relaxed tone for the balcony.",
        },
        study: {
          grammar: [
            ["'down to' + noun for cause", "that was mainly down to the clever design", "Says what caused a result."],
            ["Multiplier comparison", "which makes the room look twice as big", "Compares size with 'twice as ... as'."],
            ["'would' for past habits on holiday", "In the evenings we'd sit out there with a drink", "Describes something done regularly in the past."],
          ],
          vocab: [
            ["residential", "used for people to live in"],
            ["cramped", "too small and uncomfortable"],
            ["storage", "space for keeping things"],
            ["windowsill", "the shelf at the bottom of a window"],
            ["spacious", "with a lot of space"],
          ],
          phrases: ["nothing special", "folds away", "turns into a guest bed", "rearranged my own room"],
          idioms: [["got rid of", "threw away or gave away"]],
          sentences: ["a small home can be comfortable if it's carefully planned"],
        },
      },
    ],
    language: ["built on stilts", "what struck me", "feel at home", "cramped", "down to", "spacious"],
    part3: [
      {
        q: "What kinds of homes do people in your country live in?",
        tip: "Compare cities and the countryside.",
        ideas: ["tube houses", "apartment blocks", "village houses"],
        sample: "In cities, a lot of families live in tall, narrow houses, often four or five floors high, because land is so expensive. More and more young people are moving into apartment blocks, which are easier to look after. In the countryside, houses tend to be lower and wider, often with a yard. There's also a trend towards smaller towns building modern houses in a city style, so the traditional wooden houses with tiled roofs are becoming quite rare outside historic villages.",
        sample2: "It depends on age as well as place. Older people often stay in the family house where they've lived for decades, while young professionals rent small flats near their offices so they can avoid long commutes.",
        why: "Both answers compare types of housing with reasons. 'Land is so expensive', 'easier to look after', 'tend to be', 'young professionals' and 'avoid long commutes' show precise, flexible language.",
      },
      {
        q: "Is it better to rent or to buy a home?",
        tip: "Give both sides and your view.",
        ideas: ["security", "flexibility", "prices too high"],
        sample: "Buying gives you security. Nobody can ask you to leave, and you can change the place however you like. But renting gives you flexibility, which is important for young people who might move for work. Personally, I'd rent until I'm sure where I want to settle. In Vietnam, though, there's a strong cultural belief that owning a home is a sign of success and stability, so many young people feel pressure from their families to buy as soon as possible, even when prices are very high.",
        sample2: "In my country, most people believe that owning a home is essential, so renting is seen as temporary. The problem is that prices in big cities have risen much faster than salaries, so for many young people buying simply isn't realistic.",
        why: "The answers weigh both sides and add a personal or social view. 'Gives you security', 'flexibility', 'where I want to settle', 'seen as temporary' and 'simply isn't realistic' are precise and natural.",
      },
      {
        q: "How have homes changed compared to the past?",
        tip: "Compare size, design and technology.",
        ideas: ["smaller families", "more technology", "less outdoor space"],
        sample: "Homes are generally smaller now, because families are smaller and fewer generations live together. They're also full of technology: air conditioning, washing machines and smart devices that my grandparents could never have imagined when they were young. Another change is that homes are often more private than before. In the past, neighbours would walk in and out of each other's houses, but now many people live in apartments and barely know the family next door.",
        sample2: "One big change is the loss of outdoor space. Older houses often had a yard where children played and neighbours chatted, whereas modern flats might have a tiny balcony at best. I think that has made people more isolated from their neighbours.",
        why: "Both answers make clear comparisons with reasons and effects. 'Fewer generations live together', 'could never have imagined', 'the loss of outdoor space', 'at best' and 'more isolated' show a wide, accurate range.",
      },
      {
        q: "What makes a home comfortable to live in?",
        tip: "Give two or three factors.",
        ideas: ["light and air", "quiet", "the people"],
        sample: "Natural light and fresh air are the most important things for me. A dark, stuffy room can make you feel tired and low, however expensive the furniture is. Quiet is important too, especially in a big city. But in the end, I think what makes a place feel like home is the people and the memories, rather than the size or the furniture, so even a small room can be very comfortable if you're happy there.",
        sample2: "I think it's more about the people and the atmosphere than the building itself. A small, simple flat can feel wonderful if the people living there get on well, while a big house can feel cold if they don't.",
        why: "The answers give clear factors and explain why they matter. 'Stuffy', 'feel tired and low', 'however expensive', 'more about the people than the building' and 'get on well' show flexible grammar and natural vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["'tend to' for general habits", "houses tend to be lower and wider", "Describes what is usually true."],
        ["'however' + adjective", "however expensive the furniture is", "Means 'it doesn't matter how'."],
        ["'could never have imagined'", "smart devices that my grandparents could never have imagined", "Says something was impossible to picture in the past."],
      ],
      vocab: [
        ["commutes", "journeys to and from work"],
        ["flexibility", "being able to change easily"],
        ["temporary", "lasting only for a short time"],
        ["isolated", "alone, without contact with others"],
      ],
      phrases: ["easier to look after", "where I want to settle", "the loss of outdoor space", "get on well"],
      idioms: [["at best", "even in the best case"]],
      sentences: ["A dark, stuffy room can make you feel tired and low, however expensive the furniture is."],
    },
  },
  {
    id: "p2-funny-event",
    part: 2,
    topic: "experiences",
    title: "Something funny that happened",
    cue: "Describe something funny that happened to you or someone you know.",
    points: ["when and where it happened", "who was there", "what happened"],
    explain: "and explain why it was funny.",
    thinking: [
      "Choose a simple misunderstanding or accident that you can tell as a story.",
      "Set the scene quickly, then build up to the funny moment.",
      "Explain why it was funny: surprise, embarrassment, or how people reacted.",
    ],
    samples: [
      {
        approach: "Setting → the build-up → the funny moment → why we still laugh",
        notes: ["family wedding, last year", "my uncle giving a speech", "microphone, wrong names", "the bride's face, everyone laughing", "he laughed too, became a family joke"],
        text: `Something that still makes me laugh happened at my cousin's wedding last year, in a big hotel ballroom with about three hundred guests.

As is the custom in my family, my uncle, the bride's father, had to give a short speech. He's a very serious man, an engineer, and he'd been practising for days. He even had his speech written on small cards so he wouldn't forget anything.

When the moment came, he walked confidently onto the stage, tapped the microphone and began. Everything went well for the first minute. Then he thanked the groom's parents by name, except that he used the names of the couple from the previous wedding he'd attended the week before. There was a moment of total silence. Then someone in the back started giggling, and within seconds the whole room was in fits of laughter.

My uncle looked down at his cards, looked at the guests, and you could see him slowly realise what he'd done. Then, instead of getting embarrassed, he said into the microphone, "Well, at least you know I go to a lot of weddings," and the laughter got even louder. The groom's father laughed so hard he had tears in his eyes.

I think it was funny for several reasons. Firstly, it was so unexpected from such a careful, serious person. Secondly, the way he handled it was brilliant. And thirdly, it completely relaxed the atmosphere, which had been a bit formal until then.

Now, at every family gathering, someone asks him whose wedding he's going to this weekend, and he still laughs about it.`,
        why: {
          fc: "Told as a well-paced story: the setting, the build-up, the funny moment, the reaction and a clear three-part explanation ('Firstly', 'Secondly', 'And thirdly'). There is no loss of coherence at the turning point.",
          lr: "Vivid, natural vocabulary: 'As is the custom', 'tapped the microphone', 'giggling', 'in fits of laughter', 'tears in his eyes', 'handled it', 'relaxed the atmosphere', 'family gathering'.",
          gra: "A wide range used accurately: past perfect continuous ('he'd been practising'), purpose clause ('so he wouldn't forget'), 'except that', 'you could see him slowly realise', 'so hard he had tears' and an embedded question.",
          pr: "To imitate: build tension with a slower pace before the mistake, pause at 'total silence', a lighter tone for the uncle's joke, and stress on 'even louder'.",
        },
        study: {
          grammar: [
            ["Purpose with 'so (that)' + would", "He even had his speech written on small cards so he wouldn't forget anything", "Explains the reason for an action in the past."],
            ["'except that' + clause", "except that he used the names of the couple from the previous wedding", "Introduces a surprising problem."],
            ["'so' + adverb + result clause", "The groom's father laughed so hard he had tears in his eyes", "Shows a strong result."],
          ],
          vocab: [
            ["ballroom", "a large room for parties and dancing"],
            ["giggling", "laughing quietly in a silly way"],
            ["unexpected", "surprising"],
            ["gathering", "a meeting of people, often family"],
            ["atmosphere", "the feeling in a place"],
          ],
          phrases: ["As is the custom", "tapped the microphone", "a moment of total silence", "relaxed the atmosphere"],
          idioms: [["in fits of laughter", "laughing a lot and unable to stop"]],
          sentences: ["at least you know I go to a lot of weddings"],
        },
      },
      {
        approach: "A misunderstanding abroad, told with dialogue",
        notes: ["trip to Thailand with friends", "a street restaurant, Bangkok", "pointed at the menu", "ordered six plates of the same dish", "language, our faces, the owner"],
        text: `The funny event I want to describe happened during a trip to Bangkok with three friends after we finished our final exams.

On our second evening, we found a busy little street restaurant full of local people, which we took as a good sign. The menu was entirely in Thai, with no pictures, and the owner spoke very little English. Our Thai was limited to "hello" and "thank you," so we decided to communicate by pointing.

My friend Tuan, who considers himself the leader of every trip, took charge. He pointed at a line on the menu, held up one finger, then pointed at another line and held up two fingers, and so on. The owner nodded enthusiastically and wrote everything down. We were very proud of ourselves.

About fifteen minutes later, the food started arriving. The first plate was a delicious spicy noodle dish. Then a second plate of exactly the same noodles arrived, then a third, then a fourth. In the end, there were six identical plates on the table. It turned out that Tuan had been pointing at the price column, not the dish names, and every price had been the same.

At first we just stared at each other. Then we couldn't stop laughing, and the owner, once she understood what had happened, laughed even harder than we did. She took away two plates and brought us some fried rice instead, free of charge.

It was funny because we'd been so confident, and because of Tuan's face when he realised it was his fault. Now, whenever he tries to organise anything, someone says, "Just don't order the noodles."`,
        why: {
          fc: "A clear, engaging story with a natural build-up ('Then a second plate ... then a third') and a punchline. The explanation and the final callback round it off smoothly.",
          lr: "Natural, precise vocabulary: 'took as a good sign', 'limited to', 'took charge', 'nodded enthusiastically', 'identical', 'the price column', 'free of charge'.",
          gra: "Wide range used accurately: relative clauses ('who considers himself'), past perfect continuous ('had been pointing'), 'It turned out that', comparatives and a 'whenever' clause.",
          pr: "To imitate: increasing speed as the plates arrive, a pause before the explanation, and a lighter, laughing tone on the final line.",
        },
        study: {
          grammar: [
            ["'It turned out that' + past perfect", "It turned out that Tuan had been pointing at the price column", "Introduces a surprising explanation."],
            ["'limited to' + noun", "Our Thai was limited to \"hello\" and \"thank you,\"", "Says that something is only a small amount."],
            ["'whenever' + present simple", "whenever he tries to organise anything", "Means every time something happens."],
          ],
          vocab: [
            ["enthusiastically", "with a lot of energy and interest"],
            ["identical", "exactly the same"],
            ["communicate", "share information with someone"],
            ["column", "a vertical list in a table"],
          ],
          phrases: ["which we took as a good sign", "took charge", "and so on", "free of charge"],
          idioms: [["proud of ourselves", "pleased with what we had done"]],
          sentences: ["In the end, there were six identical plates on the table."],
        },
      },
    ],
    language: ["in fits of laughter", "as is the custom", "handled it", "it turned out that", "took charge", "free of charge"],
    part3: [
      {
        q: "What kinds of things make people laugh?",
        tip: "Give a range of examples.",
        ideas: ["surprise", "embarrassing moments", "comedy shows"],
        sample: "Surprise is a big one. When something happens that we don't expect, like a serious person making a silly mistake, we tend to laugh. People also laugh at situations they recognise from their own lives, which is why a lot of comedy is about families and work. I think laughter is also very social. People laugh far more when they're with friends than when they're alone, even at the same thing, which suggests that humour is partly a way of building connections.",
        sample2: "It varies a lot between people. Some love clever wordplay, while others prefer physical comedy, like someone slipping on a banana skin. Children generally laugh at much simpler things than adults, which is lovely to watch.",
        why: "Both answers give varied examples with reasons. 'Surprise is a big one', 'situations they recognise', 'clever wordplay', 'physical comedy' and 'It varies a lot between people' show precise, flexible range.",
      },
      {
        q: "Is a sense of humour important at work?",
        tip: "Give advantages and a limit.",
        ideas: ["reduces stress", "team spirit", "can offend"],
        sample: "Yes, I think it helps a lot. A bit of humour reduces stress, especially when a team is under pressure, and it makes colleagues feel closer. Managers who can laugh at themselves usually seem more approachable. That said, it has to be the right kind of humour. Jokes that make fun of a particular colleague or group can easily hurt people and create a bad atmosphere, so it's important to know your audience.",
        sample2: "It is, but it needs to be used carefully. A joke that's funny to one person can easily offend someone from a different background, and in some meetings, humour can make you seem less serious about the job.",
        why: "The answers give clear reasons and a sensible limitation. 'Under pressure', 'laugh at themselves', 'more approachable', 'easily offend' and 'a different background' show accurate, natural vocabulary.",
      },
      {
        q: "Why do people from different countries find different things funny?",
        tip: "Explain with language and culture.",
        ideas: ["language and wordplay", "cultural knowledge", "different values"],
        sample: "A lot of humour depends on language. Jokes based on wordplay are almost impossible to translate, so they lose their effect. Humour also relies on shared knowledge, such as famous people or local habits, which outsiders simply don't have. I've experienced this myself, actually. When I watch English comedy, I can understand every word but still miss the joke, because it refers to a TV show or a politician that I've never heard of.",
        sample2: "Values play a big role. In some cultures, people love jokes that make fun of authority, while in others that might seem disrespectful. So what counts as funny is closely connected to what a society considers acceptable.",
        why: "Both answers explain cultural differences with developed reasoning. 'Impossible to translate', 'lose their effect', 'relies on shared knowledge', 'make fun of authority' and 'what counts as funny' are sophisticated and precise.",
      },
      {
        q: "Do you think comedy shows are as popular as they used to be?",
        tip: "Compare past and present, with reasons.",
        ideas: ["short online videos", "stand-up comedy", "TV less popular"],
        sample: "Traditional TV comedy shows are probably less popular, because younger people watch less TV. But comedy itself is more popular than ever. Short funny videos are some of the most viewed content online, all over the world. Stand-up comedy is also growing in Vietnam, especially among young people, and some comedians now perform in English as well as Vietnamese, which shows how much the audience for comedy has expanded.",
        sample2: "In my country, live stand-up comedy has actually become quite fashionable among young people in the past few years. Small clubs in the city are often full, which surprised me, because it used to be mainly a Western thing.",
        why: "The answers compare past and present with evidence. 'More popular than ever', 'the most viewed content', 'live stand-up comedy', 'quite fashionable among' and 'used to be mainly' show precise language and good comparison.",
      },
    ],
    part3Study: {
      grammar: [
        ["'which is why' + clause", "which is why a lot of comedy is about families and work", "Gives a result or explanation."],
        ["'what counts as' + adjective", "what counts as funny is closely connected to what a society considers acceptable", "Talks about how something is judged."],
        ["'more ... than ever'", "comedy itself is more popular than ever", "Says something is at its highest level."],
      ],
      vocab: [
        ["wordplay", "jokes using the meanings or sounds of words"],
        ["approachable", "friendly and easy to talk to"],
        ["authority", "people or organisations with power"],
        ["disrespectful", "not showing respect"],
      ],
      phrases: ["Surprise is a big one", "under pressure", "lose their effect", "make fun of authority"],
      idioms: [["laugh at themselves", "not take themselves too seriously"]],
      sentences: ["A joke that's funny to one person can easily offend someone from a different background"],
    },
  },
];
