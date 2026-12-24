import type { Part2Card } from "../types";

export const PART2_L: Part2Card[] = [
  {
    id: "p2-museum-visit",
    part: 2,
    topic: "places",
    title: "A museum or exhibition you visited",
    cue: "Describe a museum or exhibition you visited and found interesting.",
    points: ["where and when you went", "who you went with", "what you saw there"],
    explain: "and explain why you found it interesting.",
    thinking: [
      "Name the place and set the scene quickly: when, why you went, who with.",
      "Pick two or three exhibits and describe them with detail, not a list of everything.",
      "End with what it taught you or changed in your thinking.",
    ],
    samples: [
      {
        approach: "Setting → two exhibits → what it taught me",
        notes: ["Vietnam Museum of Ethnology, Hanoi", "with my cousin, last spring", "stilt house, water puppet theatre", "voices of real families on video", "54 groups, my own country"],
        text: `I'd like to talk about the Vietnam Museum of Ethnology in Hanoi, which I visited last spring with my cousin, who was visiting from Ho Chi Minh City.

To be honest, I wasn't expecting much. I'd been to a few museums on school trips, and most of them were rather dull, with objects behind glass and long labels that nobody reads. This one turned out to be completely different.

Inside the main building, there are displays about the fifty-four ethnic groups of Vietnam: their clothes, tools, musical instruments and wedding customs. What made it come alive, though, were the short videos. Instead of an expert explaining everything, you see real families talking about their own traditions, like how a Hmong grandmother weaves cloth or how a village prepares for a festival.

The best part was the garden behind the museum, where full-size traditional houses have been rebuilt. We climbed up a ladder into a tall stilt house, and we walked through a communal house with a roof so high and steep that it looked like the blade of an axe. Being able to step inside the buildings, touch the wooden floors and imagine people cooking and sleeping there made it far more memorable than any photograph.

I found it interesting mainly because it made me realise how little I knew about my own country. I had always thought of Vietnamese culture as one single thing, but the museum showed me how varied it really is. My cousin and I spent nearly four hours there, which is a record for both of us, and we've been talking about going back to see the new exhibition ever since.`,
        why: {
          fc: "Moves naturally from low expectations to the visit and then to reflection, with clear signposts ('To be honest', 'What made it come alive, though', 'The best part was'). Speaks at length without losing the thread.",
          lr: "Precise, topic-specific words: 'ethnic groups', 'customs', 'weaves cloth', 'stilt house', 'communal house', 'memorable', plus natural expressions like 'turned out to be' and 'come alive'.",
          gra: "Wide range used accurately: past perfect ('I'd been'), cleft sentence ('What made it come alive… were'), passive ('have been rebuilt'), gerund subject ('Being able to step inside… made it'), 'so high and steep that'.",
          pr: "To imitate: contrastive stress on 'completely different', a lively rise when describing the houses, and a slower, thoughtful pace in the final paragraph.",
        },
        study: {
          grammar: [
            ["Cleft sentence with 'What'", "What made it come alive, though, were the short videos", "Puts the key point at the end for emphasis."],
            ["Gerund phrase as subject", "Being able to step inside the buildings, touch the wooden floors and imagine people cooking and sleeping there made it far more memorable", "A long, natural subject."],
            ["Passive present perfect", "full-size traditional houses have been rebuilt", "Focuses on the houses, not who rebuilt them."],
          ],
          vocab: [
            ["ethnic groups", "communities with a shared culture and origin"],
            ["customs", "traditional ways of doing things"],
            ["weaves", "makes cloth by crossing threads"],
            ["communal", "shared by everyone in a group"],
            ["memorable", "easy to remember because it is special"],
          ],
          phrases: ["I wasn't expecting much", "turned out to be completely different", "made it come alive", "how little I knew about my own country"],
          idioms: [["come alive", "become interesting and full of energy"]],
          sentences: ["I had always thought of Vietnamese culture as one single thing, but the museum showed me how varied it really is."],
        },
      },
      {
        approach: "An art exhibition that changed my mind",
        notes: ["photo exhibition, old Hanoi, 1990s", "free, a converted factory", "alone, on a rainy afternoon", "street life, cyclos, empty roads", "how fast the city has changed"],
        text: `The exhibition I want to describe was a photography exhibition about Hanoi in the nineteen-nineties, which I saw about a year ago in an old factory that has been converted into an arts space.

I went on my own, quite by chance. It was a rainy Sunday afternoon, I was looking for somewhere dry to wait, and a poster outside said that entry was free, so I thought, why not?

There were about sixty black-and-white photographs, all taken by one photographer over ten years. Some showed scenes that are hard to imagine now: wide streets with only bicycles and a few cyclos, children playing football in the middle of the road, and a market by the lake that no longer exists. Others were close-up portraits of ordinary people, like a woman selling bread from a basket or an old man reading a newspaper on a tiny plastic stool. Next to each photo, there was a short note in English and Vietnamese explaining where it was taken.

I found it fascinating for two reasons. First, it showed me how quickly the city has changed. My parents grew up in that Hanoi, and when I described the photos to them that evening, they started telling stories I had never heard before. Second, it changed my opinion of photography. I used to think of it as something everybody does with their phone, but these pictures made me see that a good photographer notices details that the rest of us walk past every day.

Since then, I've been to two more exhibitions in the same space, and I've started taking my own photos of street life, which my friends find a bit strange.`,
        why: {
          fc: "A clear story arc (chance visit, what was there, two reasons, what happened next) with signposting ('First', 'Second', 'Since then'). Long but easy to follow.",
          lr: "Accurate and descriptive: 'converted into an arts space', 'quite by chance', 'black-and-white', 'close-up portraits', 'fascinating', 'notices details that the rest of us walk past'.",
          gra: "Varied structures with control: passive with present perfect ('has been converted'), relative clauses ('a market… that no longer exists'), past perfect ('I had never heard'), 'used to think of it as'.",
          pr: "To imitate: a light, amused tone for 'why not?', clear pauses between the examples in the list, and emphasis on 'how quickly the city has changed'.",
        },
        study: {
          grammar: [
            ["Present perfect passive", "an old factory that has been converted into an arts space", "Describes a change to a place."],
            ["'used to think of … as'", "I used to think of it as something everybody does with their phone", "Describes an old opinion that has changed."],
            ["Relative clause with 'no longer'", "a market by the lake that no longer exists", "Shows something has disappeared."],
          ],
          vocab: [
            ["converted", "changed to a new use"],
            ["portraits", "pictures of a person"],
            ["fascinating", "extremely interesting"],
            ["exhibition", "a public show of art or objects"],
          ],
          phrases: ["quite by chance", "hard to imagine now", "I found it fascinating for two reasons", "walk past every day"],
          idioms: [["why not?", "used to agree to do something without a strong reason"]],
          sentences: ["these pictures made me see that a good photographer notices details that the rest of us walk past every day."],
        },
      },
    ],
    language: ["turned out to be", "made it come alive", "quite by chance", "hard to imagine now", "converted into"],
    part3: [
      {
        q: "Why do some people find museums boring?",
        tip: "Give reasons and say what could change.",
        ideas: ["passive, objects behind glass", "too much text", "school trips with no choice"],
        sample: "Mostly because many museums are still very passive. You walk past objects behind glass and read long labels, which is tiring, especially for young people who are used to interactive screens. School trips can make it worse, because students go without choosing to and are rushed from room to room. That said, the best museums I've visited avoid this by letting visitors touch things, listen to stories or take part in activities, and in those places even children who hate history seem to enjoy themselves.",
        sample2: "I think it depends on how the story is told. When a museum connects objects to real people, with voices, videos or things you can touch, even teenagers stay for hours. So it isn't the subject that's boring; it's often the way it's presented.",
        why: "Both answers give clear reasons, and the second reframes the question with a strong final contrast. Language like 'passive', 'interactive', 'rushed from room to room' and 'it isn't the subject… it's the way' shows Band 9 control.",
      },
      {
        q: "Should museums be free to enter?",
        tip: "Give a view and weigh both sides.",
        ideas: ["access for everyone", "funding and upkeep", "free for students and locals"],
        sample: "I believe the main national museums should be free, because they hold a country's shared history and everyone should be able to learn from it, whatever their income. Charging even a small fee puts off families and students, who are exactly the people museums want to reach. Of course, someone has to pay for them, so I think it's fair for governments to fund national museums, while special exhibitions could charge a fee to help cover their extra costs.",
        sample2: "Ideally yes, but museums are expensive to run, so a mixed system may be more realistic: free entry for students, children and local residents, and a fee for tourists and special exhibitions. That keeps them open to the public while still covering some of the costs.",
        why: "The first gives a principled view; the second offers a practical compromise. Phrases like 'whatever their income', 'puts off', 'a mixed system' and 'covering some of the costs' are precise and natural.",
      },
      {
        q: "How can technology change the way people visit museums?",
        tip: "Give examples of technology and its effects.",
        ideas: ["virtual tours", "audio guides on phones", "risk of looking at screens"],
        sample: "It's already changing a lot. Many museums offer virtual tours, so people can explore collections from home, and apps can act as personal guides in several languages. Some use augmented reality, so you can point your phone at a ruin and see what the building originally looked like. I think this is especially valuable for children, because it turns a visit into something closer to a game, and they're far more likely to remember what they saw.",
        sample2: "Technology helps, but it has a downside. If visitors spend the whole time looking at their phones, they miss the experience of standing in front of the real thing. The best museums use technology to add information, not to replace the objects themselves.",
        why: "The answers give concrete examples and a balanced warning. Vocabulary such as 'virtual tours', 'augmented reality', 'collections', 'has a downside' and 'add information, not replace' shows wide, accurate range.",
      },
      {
        q: "Is it important for children to learn about history?",
        tip: "Explain why or why not, with examples.",
        ideas: ["understand where we come from", "learn from mistakes", "make it engaging"],
        sample: "Yes, very. History helps children understand why their country and their community are the way they are. It also teaches them to question sources and to see that events have causes, which are useful thinking skills for any subject. Learning local history can be especially powerful, because when children discover that their own street or village played a part in a famous event, history suddenly feels close and real.",
        sample2: "It's important, but the way it's taught matters just as much. If history is only dates to memorise, children forget it after the exam. If they visit places, hear real stories and discuss different points of view, they remember it and actually learn from it.",
        why: "Both answers support the view with reasons, and the second adds a thoughtful condition. Phrases like 'the way they are', 'question sources', 'matters just as much' and 'points of view' are natural and precise.",
      },
    ],
    part3Study: {
      grammar: [
        ["'It isn't … ; it's …' for contrast", "So it isn't the subject that's boring; it's often the way it's presented.", "Corrects a common idea."],
        ["'whatever' + noun", "everyone should be able to learn from it, whatever their income", "Means 'it doesn't matter what'."],
        ["'If' + present, present (general truth)", "If history is only dates to memorise, children forget it after the exam", "States what usually happens."],
      ],
      vocab: [
        ["passive", "not active; just watching"],
        ["interactive", "allowing people to take part"],
        ["augmented reality", "digital images added to a real view"],
        ["collections", "groups of objects kept by a museum"],
        ["memorise", "learn something so you remember it exactly"],
      ],
      phrases: ["rushed from room to room", "puts off families and students", "has a downside", "matters just as much"],
      idioms: [["puts off", "makes someone not want to do something"]],
      sentences: ["The best museums use technology to add information, not to replace the objects themselves."],
    },
  },
  {
    id: "p2-foreign-language-use",
    part: 2,
    topic: "experiences",
    title: "A time you used a foreign language",
    cue: "Describe a time when you had to use a foreign language.",
    points: ["when and where it was", "who you were talking to", "what you talked about"],
    explain: "and explain how you felt about using the language.",
    thinking: [
      "Choose a real situation with a little problem or tension: that gives you a story.",
      "Mention a specific moment where you understood or misunderstood something.",
      "Feelings can change: nervous at first, then relieved or proud.",
    ],
    samples: [
      {
        approach: "A problem to solve in English",
        notes: ["Singapore airport, last summer", "missed connecting flight", "airline staff, then a couple from Australia", "rebooking, hotel, luggage", "panic, then proud"],
        text: `I'd like to talk about a time last summer when I had to use English in a real emergency, rather than in a classroom.

I was flying from Hanoi to Sydney to visit my aunt, with a connection in Singapore. Unfortunately, my first flight was delayed by almost two hours, and by the time I landed, my connecting flight had already left. I was nineteen, travelling alone for the first time, and for a moment I honestly felt like crying.

So I went to the transfer desk and explained the situation to the airline staff. I was nervous, and I could hear my voice shaking, but I managed to explain that I had missed my connection because of the delay, and I asked whether they could put me on the next flight. The officer was very patient. She told me the next flight was the following morning, and she gave me a voucher for a hotel and a meal. The difficult part was understanding what would happen to my suitcase. She used the phrase 'checked through to your final destination', and I had to ask her to explain it more simply.

At the hotel shuttle, I started chatting with an Australian couple who had missed the same flight. We talked about our plans, about Vietnamese food, which they loved, and about how confusing airports are. They even helped me find the right gate the next day.

At first, I felt panicked and embarrassed about my mistakes. But by the end, I felt really proud, because I realised I could solve a real problem on my own in a foreign language. It gave me far more confidence than any test score.`,
        why: {
          fc: "Tells a clear story with tension and resolution, using natural time markers ('by the time I landed', 'At first', 'by the end'). The listener never loses track.",
          lr: "Accurate travel vocabulary: 'connection', 'delayed', 'transfer desk', 'voucher', 'shuttle', 'checked through to your final destination', with feeling words like 'panicked' and 'embarrassed'.",
          gra: "Confident range: past perfect for earlier events ('had already left', 'had missed'), indirect questions ('I asked whether they could'), reported speech ('She told me the next flight was'), 'rather than'.",
          pr: "To imitate: a slight slowdown on the quoted airline phrase, a lighter, warmer tone for the couple, and stress on 'on my own' near the end.",
        },
        study: {
          grammar: [
            ["'by the time' + past simple, past perfect", "by the time I landed, my connecting flight had already left", "Shows one action finished before another."],
            ["Indirect question with 'whether'", "I asked whether they could put me on the next flight", "A polite way to report a yes/no question."],
            ["'managed to' + verb", "I managed to explain that I had missed my connection", "Shows success despite difficulty."],
          ],
          vocab: [
            ["delayed", "later than planned"],
            ["voucher", "a paper that can be used instead of money"],
            ["shuttle", "a bus that goes back and forth between two places"],
            ["panicked", "suddenly very frightened and unable to think clearly"],
            ["confidence", "belief in your own ability"],
          ],
          phrases: ["rather than in a classroom", "I honestly felt like crying", "explain it more simply", "on my own in a foreign language"],
          idioms: [["felt like crying", "was so upset that I almost cried"]],
          sentences: ["It gave me far more confidence than any test score."],
        },
      },
      {
        approach: "Helping a visitor in my own city",
        notes: ["Hoan Kiem Lake, a weekend evening", "a French tourist, lost and stressed", "directions, street food, the night market", "my French is basic, mixed with English", "nervous, then happy, kept in touch"],
        text: `The time I want to describe happened right here in Hanoi, when I ended up using a foreign language to help a tourist who was completely lost.

It was a Saturday evening, and I was walking around Hoan Kiem Lake with a friend. A woman stopped us and asked, in quite hesitant English, whether we knew the way to her guesthouse. She was holding a phone with a dead battery, and she looked stressed and tired.

It turned out that she was from Lyon, in France, and her English was about as limited as my French, which I had studied for two years at school. So we ended up having a very strange conversation, half in English and half in French, with a lot of pointing and laughing. I remember struggling to find the French word for 'alley', because her guesthouse was down a tiny lane, and in the end I just drew a map on the back of a receipt.

Since we were going the same way, we walked her there, and on the way we talked about street food. She said she wanted to try something local but was worried about getting ill, so we recommended a busy noodle stall, because a long queue usually means the food is fresh. We also told her about the night market, which she hadn't heard of.

At first, I felt nervous, because I was afraid of making silly mistakes. But I quickly realised that she didn't care about my grammar at all; she just wanted to be understood. By the end, I felt really happy, and we still send each other messages occasionally. It reminded me that a language is a tool for connecting with people, not just a school subject.`,
        why: {
          fc: "Natural storytelling with humour and a clear ending insight. Links like 'It turned out that', 'So we ended up', 'Since we were going the same way' make it flow smoothly.",
          lr: "Natural, precise choices: 'hesitant', 'a dead battery', 'about as limited as', 'struggling to find', 'a tiny lane', 'a long queue usually means', 'occasionally'.",
          gra: "Varied structures: 'It turned out that', comparison 'about as limited as', reported speech, past perfect ('which she hadn't heard of'), 'remember' + -ing, 'not just'.",
          pr: "To imitate: a playful tone for the half-English, half-French conversation, a clear pause before the final lesson, and stress on 'tool for connecting'.",
        },
        study: {
          grammar: [
            ["'It turned out that'", "It turned out that she was from Lyon", "Introduces a fact you discovered later."],
            ["'as … as' comparison", "her English was about as limited as my French", "Shows two things are similar."],
            ["'remember' + -ing", "I remember struggling to find the French word for 'alley'", "Recalls a past experience."],
          ],
          vocab: [
            ["hesitant", "slow or unsure when speaking"],
            ["guesthouse", "a small, simple hotel"],
            ["alley", "a narrow street between buildings"],
            ["receipt", "a paper that shows you have paid"],
            ["occasionally", "sometimes, but not often"],
          ],
          phrases: ["completely lost", "a dead battery", "half in English and half in French", "a long queue usually means the food is fresh"],
          idioms: [["ended up", "finally did something you had not planned"]],
          sentences: ["It reminded me that a language is a tool for connecting with people, not just a school subject."],
        },
      },
    ],
    language: ["by the time", "managed to", "rather than", "it turned out that", "ended up", "a tool for connecting with people"],
    part3: [
      {
        q: "Why do so many people want to learn English?",
        tip: "Give several reasons.",
        ideas: ["jobs and study abroad", "the internet and media", "travel"],
        sample: "Mainly for practical reasons. English opens doors to better jobs, especially in international companies, and it's usually required for studying abroad. On top of that, most of the information online is in English, so people who speak it have access to far more knowledge. There's also the simple fact that English is used as a common language when people from different countries meet, so even a Vietnamese engineer working with Korean partners will probably do it in English.",
        sample2: "For many young people, it's cultural as much as practical. Young people grow up with English songs, films and games, so they want to understand them without subtitles. For many, English has become less of a school subject and more of a passport to the wider world.",
        why: "The answers combine practical and cultural reasons. Phrases such as 'opens doors to', 'have access to', 'without subtitles' and 'less of… and more of…' show sophisticated, natural range.",
      },
      {
        q: "What is the best age to start learning a foreign language?",
        tip: "Give a view and explain it.",
        ideas: ["young children copy sounds", "adults learn grammar faster", "motivation matters"],
        sample: "Many experts say the earlier the better, at least for pronunciation, because young children copy sounds naturally and aren't afraid of making mistakes. Children who start early often end up with a more native-like accent. That said, adults can learn very successfully too, because they're often more motivated and can use better strategies, so I'd say starting early helps but it's never too late.",
        sample2: "I'm not sure there's one best age. Adults can learn grammar and vocabulary faster because they understand how language works and can study on purpose. What matters most is regular practice and a real reason to use the language, whatever your age.",
        why: "The first answer gives a common view with a reason; the second challenges it thoughtfully. 'The earlier the better', 'native-like', 'on purpose' and 'whatever your age' show precise, flexible use.",
      },
      {
        q: "Will translation apps make learning languages unnecessary?",
        tip: "Consider what apps can and cannot do.",
        ideas: ["useful for travel", "miss tone and culture", "relationships need real language"],
        sample: "For simple things like ordering food or reading a sign, they already work quite well, so fewer tourists may bother learning basic phrases. But for anything more complex, like a job interview or a negotiation, I don't think people will trust a machine completely. There's also the human side: speaking someone's language, even badly, shows respect and builds trust in a way that a phone held between two people simply can't.",
        sample2: "I doubt it. Speaking a language isn't only about exchanging information. It's about humour, tone and building relationships, and you lose a lot of that when a phone stands between two people. Learning a language also changes how you think, which no app can do for you.",
        why: "Both answers weigh what technology can and cannot do. 'Bother learning', 'a negotiation', 'stands between two people' and 'changes how you think' express nuanced ideas precisely.",
      },
      {
        q: "How can schools make language learning more effective?",
        tip: "Suggest practical changes.",
        ideas: ["more speaking", "real materials", "smaller classes, exchanges"],
        sample: "Schools could spend much more time on speaking and listening instead of grammar exercises. Smaller classes would help, because students get more chances to talk. Using real materials, like news articles, videos and podcasts, also makes lessons more relevant. Regular exposure outside class matters as well, so schools could encourage students to watch English videos or read simple books for pleasure, rather than seeing English as only a school subject.",
        sample2: "Giving students a real reason to use the language is the key. Online exchanges with students in other countries, projects, and drama all make the language feel alive. Tests also matter: if exams only check grammar, teachers will only teach grammar.",
        why: "The answers suggest practical changes with reasons, and the second adds a sharp point about testing. 'Relevant', 'make the language feel alive' and the parallel 'if exams only check… teachers will only teach…' show Band 9 control.",
      },
    ],
    part3Study: {
      grammar: [
        ["'The + comparative, the + comparative'", "Many experts say the earlier the better", "Shows two things change together."],
        ["'less of … and more of …'", "English has become less of a school subject and more of a passport to the wider world", "Shows a change in how something is seen."],
        ["Conditional with 'only'", "if exams only check grammar, teachers will only teach grammar", "Shows a direct cause and effect."],
      ],
      vocab: [
        ["subtitles", "words on screen that translate what is said"],
        ["negotiation", "a discussion to reach an agreement"],
        ["relevant", "connected to what is happening now"],
        ["native-like", "almost like someone who grew up with the language"],
      ],
      phrases: ["opens doors to better jobs", "have access to far more knowledge", "bother learning basic phrases", "make the language feel alive"],
      idioms: [["opens doors to", "creates opportunities for"]],
      sentences: ["Speaking a language isn't only about exchanging information."],
    },
  },
  {
    id: "p2-healthy-habit",
    part: 2,
    topic: "activities",
    title: "A healthy habit you have",
    cue: "Describe a healthy habit you have.",
    points: ["what the habit is", "when you started it", "how you keep it up"],
    explain: "and explain how it has affected your life.",
    thinking: [
      "Pick one specific habit, not 'living healthily' in general.",
      "Tell how it started: a reason, a person or a problem.",
      "Be honest about difficulty: days you failed make the answer more natural.",
    ],
    samples: [
      {
        approach: "How it started → how I keep it up → the effect",
        notes: ["walking 30 min every evening", "started 2 years ago, exam stress", "with my dad, around the lake", "rain, laziness, a step counter", "sleep better, closer to my dad"],
        text: `A healthy habit I'm quite proud of is going for a thirty-minute walk every evening after dinner.

I started about two years ago, during a very stressful period before my university entrance exams. I was studying for ten hours a day, sleeping badly, and getting headaches almost every afternoon. One evening my dad, who had just been told by his doctor to exercise more, asked if I wanted to walk with him around the lake near our house. I only said yes to get away from my books for a while, but I noticed that I slept much better that night, so I went again the next day, and the next.

Keeping it up hasn't always been easy. In the rainy season, it's tempting to stay at home, and some evenings I'm just too lazy. What helps me is that I don't walk alone. My dad expects me, so I feel guilty if I cancel. I also installed a step counter on my phone, and seeing a long line of days in a row motivates me not to break the chain.

The effect on my life has been bigger than I expected. Physically, I sleep better and I rarely get headaches now. Mentally, the walk is like a reset button: I leave my problems at home and come back calmer. But the best thing, which I didn't expect at all, is that it has brought me closer to my dad. We talk about things during those walks that we never discussed at the dinner table, like his work, his childhood and my plans for the future. So what started as a way to escape studying has become my favourite part of the day.`,
        why: {
          fc: "Well organised around the three stages (start, keeping it up, effect), with an honest admission of difficulty that makes it sound natural. Signposts like 'Physically', 'Mentally' and 'But the best thing' guide the listener.",
          lr: "Natural and precise: 'stressful period', 'get away from my books', 'keeping it up', 'tempting', 'feel guilty', 'break the chain', 'a reset button', 'brought me closer to'.",
          gra: "Wide, accurate range: passive with past perfect ('had just been told by his doctor'), 'it's tempting to', 'What helps me is that', relative clauses, and the summary structure 'what started as… has become…'.",
          pr: "To imitate: a slightly self-mocking tone for 'just too lazy', warmth when talking about the dad, and clear stress on 'reset button'.",
        },
        study: {
          grammar: [
            ["Past perfect passive", "my dad, who had just been told by his doctor to exercise more", "An earlier action done to someone."],
            ["Cleft with 'What helps me is that'", "What helps me is that I don't walk alone", "Highlights the key reason."],
            ["'what started as … has become …'", "what started as a way to escape studying has become my favourite part of the day", "A strong way to end a story about change."],
          ],
          vocab: [
            ["tempting", "making you want to do something, often something you shouldn't"],
            ["guilty", "feeling bad because you did something wrong"],
            ["motivates", "makes someone want to do something"],
            ["rarely", "not often"],
            ["headaches", "pains in the head"],
          ],
          phrases: ["Keeping it up hasn't always been easy", "not to break the chain", "like a reset button", "brought me closer to my dad"],
          idioms: [["break the chain", "stop a series of days on which you did something"]],
          sentences: ["The effect on my life has been bigger than I expected."],
        },
      },
      {
        approach: "A small food habit with a big effect",
        notes: ["no sugary drinks, water bottle", "last year, a friend's challenge", "milk tea every day before", "carry a bottle, lemon, tea without sugar", "more energy, saved money"],
        text: `The healthy habit I'd like to talk about is a simple one: I stopped buying sugary drinks, and now I carry a water bottle everywhere I go.

Until about a year ago, I used to drink bubble milk tea almost every day. In Hanoi, there's a tea shop on nearly every corner, and it had become part of my routine, something I bought on the way to class without even thinking about it. Then a friend of mine, who's studying nutrition, showed me how many spoonfuls of sugar are in one large cup. I was shocked. She challenged me to give up sweet drinks for thirty days, and because I'm quite competitive, I accepted.

The first week was surprisingly hard. In the afternoons I felt tired and grumpy, and walking past the tea shops was torture. To make it easier, I bought a nice metal water bottle, and I add slices of lemon or a few mint leaves to make the water less boring. When I meet friends at a café, I order tea or coffee without sugar instead of a sweet drink, so I don't feel left out.

Thirty days became three hundred, and the effect has been quite noticeable. I have more steady energy during the day, without the sudden tiredness I used to get after lunch, and my skin is clearer. I've also saved a surprising amount of money, which I now spend on books. Most importantly, it showed me that small changes are easier to keep than big ones. I didn't go on a strict diet or join an expensive gym; I just changed one thing, and that made me believe I could change others too.`,
        why: {
          fc: "Clear structure with a strong turning point (the friend's challenge) and an insightful conclusion. Time markers ('Until about a year ago', 'The first week', 'Thirty days became three hundred') make it easy to follow.",
          lr: "Natural, varied vocabulary: 'sugary drinks', 'part of my routine', 'competitive', 'grumpy', 'torture', 'left out', 'noticeable', 'steady energy', 'a strict diet'.",
          gra: "Accurate range: 'used to', past perfect ('it had become part of my routine'), indirect question ('how many spoonfuls of sugar are in one large cup'), 'to make it easier', comparatives ('easier to keep than').",
          pr: "To imitate: a humorous stress on 'torture', a confident rhythm in the 'Thirty days became three hundred' line, and a measured pace for the final lesson.",
        },
        study: {
          grammar: [
            ["'used to' + verb", "I used to drink bubble milk tea almost every day", "A past habit that has stopped."],
            ["Indirect question", "showed me how many spoonfuls of sugar are in one large cup", "Normal word order after 'how many'."],
            ["Comparative + 'than'", "small changes are easier to keep than big ones", "Compares two ideas clearly."],
          ],
          vocab: [
            ["sugary", "containing a lot of sugar"],
            ["nutrition", "the study of food and health"],
            ["competitive", "wanting very much to win"],
            ["grumpy", "in a bad mood"],
            ["noticeable", "easy to see or feel"],
          ],
          phrases: ["part of my routine", "without even thinking about it", "so I don't feel left out", "a surprising amount of money"],
          idioms: [["feel left out", "feel that you are not included"]],
          sentences: ["I didn't go on a strict diet or join an expensive gym; I just changed one thing"],
        },
      },
    ],
    language: ["keeping it up", "it's tempting to", "break the chain", "used to", "part of my routine", "feel left out"],
    part3: [
      {
        q: "Why do people find it hard to keep healthy habits?",
        tip: "Give reasons and examples.",
        ideas: ["busy lives, tiredness", "unhealthy food is cheap and easy", "results take time"],
        sample: "One reason is that modern life is busy and tiring. After a long day at work, cooking a healthy meal or going for a run takes energy that many people simply don't have. Unhealthy food is also cheap, tasty and everywhere, so it's always the easier option. I think another reason is that the benefits of healthy habits take a long time to appear, while the pleasure of unhealthy ones is immediate, so it takes real discipline to choose the long-term reward.",
        sample2: "I think the main problem is that the rewards are slow. If you exercise for a week, you don't see much change, but if you skip it, you feel the benefit of extra rest immediately. People are naturally drawn to short-term pleasure over long-term benefits.",
        why: "The answers give practical and psychological reasons. 'The easier option', 'the rewards are slow', 'naturally drawn to' and 'short-term pleasure over long-term benefits' show precise, sophisticated vocabulary.",
      },
      {
        q: "Should the government encourage people to live healthily?",
        tip: "Give a view and examples of policies.",
        ideas: ["sugar tax, food labels", "parks, cycle lanes", "freedom of choice"],
        sample: "Yes, I think it should, because poor health costs the whole country through healthcare spending and lost working days. Governments can tax sugary drinks, require clear food labels and build parks and cycle lanes, so the healthy choice becomes the convenient one. In Vietnam, for example, public campaigns about wearing motorbike helmets have saved many lives, which shows that governments can change habits successfully when the message is clear.",
        sample2: "To some extent, but there's a balance. Encouraging people with information and better facilities is fine, but banning or heavily taxing everything unhealthy can feel like too much control over private choices. The best policies make healthy options easier without taking away freedom.",
        why: "The first answer makes a strong case with examples; the second adds balance. Phrases like 'healthcare spending', 'the healthy choice becomes the convenient one' and 'too much control over private choices' show Band 9 range.",
      },
      {
        q: "Are young people today healthier than their parents were?",
        tip: "Compare and give reasons.",
        ideas: ["more information, gyms", "more screen time, less movement", "mental health"],
        sample: "In some ways, yes. Young people know much more about nutrition and exercise, and many go to the gym or follow fitness videos. They're also less likely to smoke than their parents' generation, and they talk more openly about mental health. Personally, I think the picture is mixed, and it varies a lot between young people in cities, who have gyms and information, and those in rural areas, who often have neither.",
        sample2: "In other ways, they're less healthy. They spend hours sitting in front of screens, they move much less than children who used to play outside all day, and they eat more processed food. Stress and anxiety also seem to be more common among students now.",
        why: "Together the answers give a balanced comparison with clear reasons. 'In some ways… In other ways', 'less likely to', 'processed food' and 'more common among' show precise comparative language.",
      },
      {
        q: "What role do families play in children's health?",
        tip: "Explain how families influence habits.",
        ideas: ["eating together", "parents as role models", "rules on screens and sleep"],
        sample: "A huge role, because children copy what they see at home. If parents eat vegetables, go for walks and don't stay on their phones all evening, children usually grow up with the same habits. Family meals are especially important, because they shape what children think of as normal food. Schools can support this too, by serving healthy lunches and teaching simple cooking, so that children who don't have healthy role models at home still learn good habits.",
        sample2: "Families set the rules, like bedtimes and limits on screen time, which have a big effect on health. But parents can't do everything; schools and the wider community matter too, especially when both parents work long hours.",
        why: "The answers explain influence with clear examples, and the second adds a realistic limit. 'Children copy what they see', 'shape what children think of as normal' and 'the wider community' show natural, precise language.",
      },
    ],
    part3Study: {
      grammar: [
        ["'be drawn to' + noun", "People are naturally drawn to short-term pleasure over long-term benefits", "Says what attracts people."],
        ["'less likely to' + verb", "They're also less likely to smoke than their parents' generation", "Compares probability."],
        ["'If' + present, 'usually' + present", "If parents eat vegetables… children usually grow up with the same habits", "Describes a general pattern."],
      ],
      vocab: [
        ["healthcare", "medical services for people"],
        ["facilities", "buildings or equipment for an activity"],
        ["processed food", "food changed in factories, often with added salt or sugar"],
        ["anxiety", "a feeling of worry"],
      ],
      phrases: ["the easier option", "the rewards are slow", "the healthy choice becomes the convenient one", "the wider community"],
      idioms: [["to some extent", "partly but not completely"]],
      sentences: ["The best policies make healthy options easier without taking away freedom."],
    },
  },
];
