import type { Part2Card } from "../types";

/** More Part 2 cards added 24 Dec 2026 for mocks 76+ (original, Academic IELTS style). */
export const PART2_W: Part2Card[] = [
  {
    id: "p2-generous-person",
    part: 2,
    topic: "people",
    title: "A generous person",
    cue: "Describe a person you know who is very generous.",
    points: ["who this person is", "how you know them", "what they have done that shows they are generous"],
    explain: "and explain what you have learned from this person.",
    thinking: [
      "Choose a real person whose generosity you have seen yourself, not only heard about.",
      "Remember that generosity can mean time, attention or skills, not only money or gifts.",
      "Finish with one clear lesson you took from them.",
    ],
    samples: [
      {
        approach: "Who and how I know them → everyday generosity → one big example → what I learned",
        notes: ["Mrs Hoa, owner of the pho shop near my old school", "ate there for six years", "free bowls for students short of money", "paid for a boy's exam fees", "giving quietly, no fuss"],
        text: `The person I'd like to talk about is Mrs Hoa, who runs a small pho shop opposite my old secondary school. I ate there almost every day for six years, so I got to know her quite well, and I'd say she's the most generous person I've ever met.

What makes her generosity special is that it's so quiet. She never makes a fuss about it. If a student turned up without enough money, she'd simply say, "Pay me tomorrow," and she rarely remembered to ask. Later I found out that she kept a notebook of these debts and quietly tore out the page at the end of every school year.

The example that really stayed with me happened when I was in my final year. One boy in my class, whose father had just lost his job, was going to miss the university entrance exam because his family couldn't afford the fees and the bus to the city. Somehow Mrs Hoa heard about it, and she paid for everything herself, including a new shirt for the day. She asked us not to tell anyone, and he only found out who had helped him months later.

She isn't rich at all. Her shop is tiny, she works from five in the morning, and I'm sure there were months when she barely made a profit. That's exactly why her kindness impressed me so much.

What I learned from her is that generosity has very little to do with how much you have. It's about noticing when someone is struggling and acting before they have to ask. I try to remember that whenever I have the chance to help someone, even in a small way.`,
        why: {
          fc: "A clear, logical structure: who she is, the quiet everyday kindness, the strongest example and a reflective lesson. Linking is natural and varied ('What makes her generosity special', 'Later', 'The example that really stayed with me', 'That's exactly why', 'What I learned').",
          lr: "Precise and idiomatic: 'makes a fuss', 'turned up', 'tore out the page', 'stayed with me', 'entrance exam', 'couldn't afford', 'barely made a profit', 'has very little to do with', 'struggling'.",
          gra: "Accurate range: cleft sentences ('What makes her generosity special is that'), 'would' for past habits, past perfect ('had just lost his job'), 'was going to' for a future in the past, a non-defining relative clause with 'whose', and a gerund after a preposition ('before they have to ask').",
          pr: "To imitate: warm stress on 'most generous' and 'so quiet', a slower pace for the exam story, and a falling, thoughtful tone at the end.",
        },
        study: {
          grammar: [
            ["Cleft sentence with 'What'", "What makes her generosity special is that it's so quiet", "Puts the main point in focus."],
            ["'would' for past habits", "she'd simply say, \"Pay me tomorrow,\" and she rarely remembered to ask", "Describes repeated actions in the past."],
            ["'was going to' for a future in the past", "was going to miss the university entrance exam", "Says what would have happened, seen from the past."],
          ],
          vocab: [
            ["generosity", "the quality of giving freely"],
            ["debts", "money that people owe"],
            ["afford", "have enough money for"],
            ["profit", "money left after costs"],
            ["struggling", "having a lot of difficulty"],
          ],
          phrases: ["makes a fuss", "barely made a profit", "has very little to do with", "turned up without enough money"],
          idioms: [["stayed with me", "I still remember it clearly"]],
          sentences: ["It's about noticing when someone is struggling and acting before they have to ask."],
        },
      },
      {
        approach: "A friend → generous with time → a personal story → how it changed me",
        notes: ["my friend Minh, flatmate at university", "generous with time, not money", "helped everyone move flats, fixed laptops", "stayed up all night before my thesis deadline", "now I offer help first"],
        text: `I'm going to describe my friend Minh, who I shared a flat with for three years at university. He never had much money, so his generosity isn't about expensive presents. He's generous with something that's often harder to give, which is his time.

Minh is the kind of person who says yes before you've even finished asking. When friends moved flats, he was always the first to arrive with a borrowed van. He's good with computers, so half our building used to knock on his door when their laptops stopped working, and he never once charged anyone, even though he could easily have made some money from it.

The moment I'll never forget was the night before my final thesis was due. My laptop crashed at about ten in the evening and I lost the last two chapters. I was in a complete panic. Minh had an exam of his own the next afternoon, but he put his books aside, spent three hours recovering most of my files, and then stayed up until dawn helping me rewrite the rest. I handed it in with twenty minutes to spare.

I offered to take him out for a meal to say thank you, and he just laughed and told me to do the same for someone else one day.

That really changed how I think. I used to wait for people to ask me for help, but now I try to offer it first, because I know how much it means when you're desperate. Minh taught me that the most valuable thing you can give someone is often your attention, not your money.`,
        why: {
          fc: "Coherent and fully developed, moving from a general description to habits, one dramatic story and a lasting change in the speaker. Signposting is smooth ('The moment I'll never forget', 'but', 'then', 'That really changed how I think').",
          lr: "Natural and precise: 'borrowed van', 'never once charged anyone', 'crashed', 'in a complete panic', 'put his books aside', 'recovering', 'until dawn', 'with twenty minutes to spare', 'desperate', 'valuable'.",
          gra: "Wide, accurate range: present perfect in a time clause ('before you've even finished asking'), 'used to' for past habits, a third-conditional style modal ('could easily have made'), past perfect ('Minh had an exam'), and a superlative noun phrase as a subject.",
          pr: "To imitate: rising tension in the laptop story, a short pause before 'I handed it in', and clear stress on 'first', 'never once' and 'attention'.",
        },
        study: {
          grammar: [
            ["Present perfect in a time clause", "says yes before you've even finished asking", "Shows one action is completed before another."],
            ["'could have' + past participle", "he could easily have made some money from it", "Talks about a possibility in the past that did not happen."],
            ["'used to' for a past habit", "I used to wait for people to ask me for help", "Contrasts a past habit with the present."],
          ],
          vocab: [
            ["crashed", "suddenly stopped working (of a computer)"],
            ["thesis", "a long piece of writing at the end of a degree"],
            ["desperate", "in great need, with little hope"],
            ["valuable", "very useful or important"],
          ],
          phrases: ["in a complete panic", "put his books aside", "stayed up until dawn", "with twenty minutes to spare"],
          idioms: [["says yes before you've even finished asking", "is always willing to help at once"]],
          sentences: ["Minh taught me that the most valuable thing you can give someone is often your attention, not your money."],
        },
      },
    ],
    language: ["makes a fuss", "couldn't afford", "barely made a profit", "in a complete panic", "with twenty minutes to spare", "has very little to do with"],
    part3: [
      {
        q: "Why are some people more generous than others?",
        tip: "Give two or three reasons.",
        ideas: ["upbringing and family example", "own experience of hardship", "personality and security"],
        sample: "A lot of it comes from upbringing, I think. Children who grow up watching their parents help neighbours tend to see generosity as normal behaviour. Personal experience also matters: people who have struggled themselves often understand what it feels like to need help, so they're quicker to offer it. And some people simply feel more secure, which makes it easier for them to give without worrying about their own future.",
        sample2: "Partly personality, but I'd say circumstances play a bigger role. When people feel stressed about money or time, they focus on survival, whereas people who feel settled have more space in their lives to think about others. That's why generosity often grows when life becomes more stable.",
        why: "Both answers give several developed causes. 'Comes from upbringing', 'see generosity as normal behaviour', 'quicker to offer it', 'feel more secure', 'play a bigger role' and 'focus on survival' show precise, flexible language.",
      },
      {
        q: "Is it better to give money or time to charity?",
        tip: "Compare both and give your view.",
        ideas: ["money is flexible", "time builds connection", "depends on the charity"],
        sample: "It depends on the charity and on the person. Money is more flexible, because organisations can spend it exactly where it's needed, and professionals can often do the work more efficiently than volunteers. On the other hand, giving time creates a personal connection and helps people understand the problem properly. Ideally, I think people should do a bit of both, according to what they can realistically offer.",
        sample2: "For most people, money is probably more useful, especially for big disasters where trained staff are needed. But for local projects, like visiting elderly people who live alone, nothing can replace someone actually being there. A conversation can matter more than a donation.",
        why: "The answers weigh both options with reasons and conditions. 'Spend it exactly where it's needed', 'more efficiently', 'creates a personal connection', 'realistically offer' and 'nothing can replace' show careful reasoning.",
      },
      {
        q: "Do you think people today are less generous than in the past?",
        tip: "Give a balanced answer.",
        ideas: ["busier lives", "online fundraising", "community ties"],
        sample: "I don't think so, although generosity looks different now. In the past, people helped neighbours directly because communities were smaller and closer. Today many of us don't know our neighbours, but online fundraising means people can support someone on the other side of the country in seconds. When there were serious floods in the central region recently, ordinary people raised huge amounts of money within a few days.",
        sample2: "In some ways, yes. People are busier and more isolated in big cities, so everyday kindness, like inviting a neighbour for a meal, seems less common than when my grandparents were young. People still care, but they have fewer chances to show it face to face.",
        why: "Both answers avoid an extreme view and support it with examples. 'Generosity looks different now', 'smaller and closer', 'online fundraising', 'in seconds', 'raised huge amounts' and 'more isolated' show range and accuracy.",
      },
      {
        q: "Should businesses give part of their profits to society?",
        tip: "Give your opinion with reasons.",
        ideas: ["social responsibility", "good for reputation", "risk of advertising only"],
        sample: "I think large companies have a responsibility to, because they benefit from public roads, schools and a healthy workforce. Supporting education or the environment is a way of giving something back. It also tends to improve their reputation and helps them attract staff who care about these issues. The only danger is when it becomes pure advertising, so it should be transparent and linked to real, measurable results.",
        sample2: "Ideally yes, but it shouldn't be forced on small businesses that are barely surviving. For them, paying fair wages and treating customers honestly is already a valuable contribution to society. Bigger firms, however, can clearly afford to do more.",
        why: "The answers give a clear view with reasons and a limitation. 'Have a responsibility to', 'a healthy workforce', 'giving something back', 'improve their reputation', 'transparent', 'measurable results' and 'barely surviving' are precise.",
      },
    ],
    part3Study: {
      grammar: [
        ["Gerund phrase as a subject", "Supporting education or the environment is a way of giving something back", "Uses an -ing phrase as the subject."],
        ["'whereas' for contrast", "they focus on survival, whereas people who feel settled have more space in their lives", "Contrasts two groups."],
        ["'make' + it + adjective + 'for' + to-infinitive", "which makes it easier for them to give without worrying about their own future", "Describes how something affects a person's ability."],
      ],
      vocab: [
        ["upbringing", "the way a child is raised"],
        ["fundraising", "collecting money for a cause"],
        ["reputation", "what people think of someone or something"],
        ["transparent", "open and easy to check"],
      ],
      phrases: ["comes from upbringing", "play a bigger role", "giving something back", "nothing can replace"],
      idioms: [["in seconds", "very quickly"]],
      sentences: ["Ideally, I think people should do a bit of both, according to what they can realistically offer."],
    },
  },
  {
    id: "p2-study-place",
    part: 2,
    topic: "places",
    title: "A place where you like to study",
    cue: "Describe a place where you like to study or work.",
    points: ["where it is", "what it looks like", "how often you go there"],
    explain: "and explain why you like studying or working there.",
    thinking: [
      "Pick one specific place: a library, a cafe, a corner of your home, an office.",
      "Describe it with a few concrete details you can see and hear.",
      "Link your reasons to how well you concentrate or how you feel there.",
    ],
    samples: [
      {
        approach: "Where it is → what it looks like → my routine → why it works for me",
        notes: ["the city library, third floor", "old building, high ceilings, long wooden tables", "three afternoons a week", "silence, no phone, other people working", "feels like a commitment"],
        text: `The place I'd like to describe is the reading room on the third floor of the city library, which is about fifteen minutes from my flat by bike. I started going there when I was preparing for my university exams, and it's still my favourite place to study.

The building itself is quite old, built in the colonial period, so it has very high ceilings and tall windows that let in plenty of natural light. The reading room is lined with long wooden tables, each with a small green lamp, and the walls are covered with shelves of old books. It smells slightly of paper and polish, which I find oddly comforting.

These days I go there about three afternoons a week, usually from two until six. I have a little routine: I leave my phone in a locker downstairs, pick the same seat by the window if it's free, and give myself a two-hour block before I'm allowed a coffee break.

There are a few reasons it works so well for me. First of all, it's genuinely silent, which is rare in a city like Hanoi. At home there's always a motorbike horn or a neighbour's television in the background. Secondly, being surrounded by people who are all working hard puts a kind of gentle pressure on me. It's very hard to scroll through social media when the person opposite you is reading a thick law textbook.

Most importantly, though, going there feels like a commitment. Once I've cycled across the city, I'm not going to waste the afternoon, so I usually get far more done there in four hours than I would in a whole day at home.`,
        why: {
          fc: "Covers every point in a logical order with clear signposting ('These days', 'There are a few reasons', 'First of all', 'Secondly', 'Most importantly, though'). Each reason is developed with a contrast or an example.",
          lr: "Precise and descriptive: 'colonial period', 'high ceilings', 'let in plenty of natural light', 'lined with', 'polish', 'oddly comforting', 'locker', 'gentle pressure', 'scroll through', 'a commitment', 'get far more done'.",
          gra: "Accurate range: passive forms ('is lined with', 'are covered with'), a participle clause ('built in the colonial period'), a gerund subject ('being surrounded by people'), 'Once' + present perfect, and a comparison with 'than I would'.",
          pr: "To imitate: a calm, steady pace for the description, clear stress on 'genuinely silent' and 'Most importantly', and natural pausing between reasons.",
        },
        study: {
          grammar: [
            ["Passive with 'be lined/covered with'", "The reading room is lined with long wooden tables", "Describes how a place is arranged."],
            ["Gerund phrase as a subject", "being surrounded by people who are all working hard puts a kind of gentle pressure on me", "Uses an -ing phrase as the subject."],
            ["'Once' + present perfect", "Once I've cycled across the city, I'm not going to waste the afternoon", "Means 'after and because'."],
          ],
          vocab: [
            ["ceilings", "the top surface inside a room"],
            ["locker", "a small cupboard you can lock"],
            ["comforting", "making you feel calm and safe"],
            ["commitment", "a promise to put in time and effort"],
            ["textbook", "a book used for studying a subject"],
          ],
          phrases: ["let in plenty of natural light", "oddly comforting", "scroll through social media", "get far more done"],
          idioms: [["a kind of gentle pressure", "a soft push to work harder"]],
          sentences: ["It's very hard to scroll through social media when the person opposite you is reading a thick law textbook."],
        },
      },
      {
        approach: "A small cafe → the atmosphere → when I go → why background noise helps me",
        notes: ["a tiny cafe in an alley near Hoan Kiem Lake", "plants, wooden stools, soft jazz", "Saturday mornings, before work", "low noise helps me focus, can't work in silence", "owner knows my order"],
        text: `I'm going to talk about a tiny cafe hidden down an alley near Hoan Kiem Lake. It doesn't even have a proper sign, just a small wooden board with a drawing of a cup, so most tourists walk straight past it.

Inside, it's only big enough for about ten people. There are plants hanging from the ceiling, a few low wooden stools and two long tables against the wall with sockets underneath, which is the main reason I first went in. The owner plays soft jazz quietly in the background, and the only other sounds are the coffee machine and people chatting in low voices.

I go there most Saturday mornings, and sometimes on weekday evenings when I've got a big project to finish. I usually arrive just after it opens at seven, when it's still cool and quiet, and I can stay until lunchtime without anyone rushing me.

Some people need total silence to study, but I'm the opposite. In a library I find the silence almost distracting, because I notice every cough and every page turning. A bit of background noise somehow helps me switch off from everything around me and focus on my work.

I also like the fact that it's a little ritual. The owner knows my order without me saying anything, an iced coffee with condensed milk, and having the same drink in the same seat signals to my brain that it's time to concentrate. It might sound strange, but I write better there than anywhere else, and some of my best essays at university were written at that corner table.`,
        why: {
          fc: "Well organised, moving from location to atmosphere, routine and reasons, with a contrast that makes the answer personal ('but I'm the opposite'). Linking is natural and never mechanical.",
          lr: "Vivid and precise: 'hidden down an alley', 'walk straight past', 'sockets', 'in low voices', 'rushing me', 'distracting', 'switch off from everything', 'a little ritual', 'condensed milk', 'signals to my brain'.",
          gra: "Wide, accurate range: reduced relative clauses ('hidden down an alley', 'hanging from the ceiling'), 'big enough for', a gerund subject ('having the same drink … signals'), 'without me saying anything', and a past passive ('were written').",
          pr: "To imitate: a relaxed, friendly tone, stress on 'the opposite' and 'every cough', and a light, amused tone for 'It might sound strange'.",
        },
        study: {
          grammar: [
            ["Reduced relative clause", "a tiny cafe hidden down an alley near Hoan Kiem Lake", "Adds information without 'which is'."],
            ["'without' + object + -ing", "The owner knows my order without me saying anything", "Says something happens even though another thing does not."],
            ["Past passive", "some of my best essays at university were written at that corner table", "Focuses on the result, not the person."],
          ],
          vocab: [
            ["alley", "a narrow street between buildings"],
            ["sockets", "places on a wall where you plug things in"],
            ["distracting", "taking your attention away"],
            ["ritual", "something you always do in the same way"],
          ],
          phrases: ["walk straight past it", "in low voices", "switch off from everything around me", "without anyone rushing me"],
          idioms: [["switch off", "stop paying attention to what is around you"]],
          sentences: ["A bit of background noise somehow helps me switch off from everything around me and focus on my work."],
        },
      },
    ],
    language: ["let in plenty of natural light", "oddly comforting", "get far more done", "walk straight past it", "switch off from", "without anyone rushing me"],
    part3: [
      {
        q: "What makes a good place to study?",
        tip: "Give several features.",
        ideas: ["quiet or steady noise", "light and comfort", "few distractions"],
        sample: "The most important thing is probably having few distractions, which for most people means no phone notifications and not too much noise. Good lighting matters a lot too, because studying in a dark room makes you tired very quickly. A comfortable but not too comfortable chair helps, and so does having everything you need within reach, so you don't keep getting up and losing your concentration.",
        sample2: "I think it's different for everyone. Some people need complete silence, while others work best with a little background noise. The key is to know yourself and choose a place that matches the way you concentrate.",
        why: "Both answers give developed features with reasons. 'Few distractions', 'phone notifications', 'within reach', 'losing your concentration', 'The key is to know yourself' show precise vocabulary and natural linking.",
      },
      {
        q: "Do you think public libraries are still important?",
        tip: "Give your opinion with reasons.",
        ideas: ["free space for students", "access for poorer families", "community events"],
        sample: "Yes, very much so, even in the digital age. For many students, especially those living in small, crowded homes, a library is the only quiet place they can work for free. Libraries also give people without a computer access to the internet and to books they couldn't afford. And modern libraries often run reading clubs and workshops, so they've become community centres as much as places to borrow books.",
        sample2: "I think they are, but they need to change. Fewer people borrow printed books, so libraries should focus on study spaces, digital resources and events that bring people of different ages together. That way they stay relevant for the next generation.",
        why: "The answers give a clear position with several reasons. 'Even in the digital age', 'crowded homes', 'access to the internet', 'run reading clubs', 'community centres as much as places to borrow books' and 'digital resources' show range.",
      },
      {
        q: "Is it better to study alone or with other people?",
        tip: "Compare both and give your view.",
        ideas: ["alone for focus", "groups for discussion", "depends on the task"],
        sample: "It depends on what you're doing. When you need to memorise information or write an essay, studying alone is usually more efficient, because you can work at your own pace. But for understanding difficult ideas, a group can be much more useful, since explaining something to others shows whether you really understand it. Personally, I'd combine both, working alone first and then meeting others to discuss.",
        sample2: "I prefer studying alone, because groups easily turn into social events. That said, a small group of two or three serious people can keep you motivated, especially before exams. You can also test each other, which is surprisingly effective.",
        why: "Both answers compare the two options with reasons and give a personal view. 'At your own pace', 'more efficient', 'shows whether you really understand it', 'turn into social events', 'That said' and 'keep you motivated' are natural and precise.",
      },
      {
        q: "How has technology changed the way people study?",
        tip: "Give positive and negative effects.",
        ideas: ["online resources", "distraction from phones", "learning anywhere"],
        sample: "It has changed almost everything. Students can now find lectures, articles and practice tests online in seconds, and they can study anywhere, on a bus or in a cafe. On the negative side, phones are a constant distraction, and many students find it hard to read a long text without checking messages. So technology has made information easier to get, but deep concentration has arguably become harder.",
        sample2: "The biggest change is flexibility. People who work full-time can now take courses in the evening from home, which was almost impossible before. The challenge is staying disciplined without a teacher in the room, and many people give up halfway through.",
        why: "The answers balance benefits and drawbacks with examples. 'In seconds', 'a constant distraction', 'deep concentration', 'arguably', 'flexibility', 'take courses' and 'staying disciplined' show a wide, accurate range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'so does' + subject", "A comfortable but not too comfortable chair helps, and so does having everything you need within reach", "Adds another point with the same effect."],
        ["'as much as' for comparison", "they've become community centres as much as places to borrow books", "Says two roles are equally important."],
        ["Present perfect with 'arguably'", "deep concentration has arguably become harder", "Gives a careful, academic opinion."],
      ],
      vocab: [
        ["notifications", "messages that appear on a phone"],
        ["efficient", "working well without wasting time"],
        ["flexibility", "the ability to change easily"],
        ["disciplined", "able to control yourself and keep working"],
      ],
      phrases: ["within reach", "at your own pace", "keep you motivated", "even in the digital age"],
      idioms: [["turn into social events", "become mainly about chatting and fun"]],
      sentences: ["So technology has made information easier to get, but deep concentration has arguably become harder."],
    },
  },
  {
    id: "p2-handmade-item",
    part: 2,
    topic: "objects",
    title: "Something handmade",
    cue: "Describe something handmade that you own or have given to someone.",
    points: ["what it is", "who made it", "how you got it or gave it"],
    explain: "and explain why it is special to you.",
    thinking: [
      "Choose one object: knitted clothes, a painting, pottery, a card, furniture.",
      "Describe what it looks like and how it was made, with a few details.",
      "Explain the feeling or memory attached to it.",
    ],
    samples: [
      {
        approach: "What it is → who made it → the story → why it matters",
        notes: ["a blue scarf", "knitted by my grandmother", "given when I left for university in Da Lat", "slightly uneven, a mistake she left in", "wear it every winter, reminds me of her"],
        text: `The handmade thing I treasure most is a dark blue woollen scarf that my grandmother knitted for me. It's quite long, with a simple striped pattern at each end, and if you look closely you can see that the stitches aren't perfectly even.

She made it the autumn before I left home to study in Da Lat, which is much colder than my hometown. My grandmother's eyesight was already getting worse at that point, so it took her almost two months, working on it a little every evening while she watched the news. She didn't tell anyone what she was making, and she gave it to me at the bus station on the morning I left, wrapped in an old newspaper.

There's one small mistake near the middle where a stitch is missing. When I pointed it out, she laughed and said she'd left it there on purpose, so I'd always know it was made by a person and not a machine. I'm not sure whether that was true, but I love the idea.

It's special to me for a few reasons. The first is obviously practical, because it kept me warm through four very cold winters. But much more than that, it's a reminder of how much time and care she put into something for me, at an age when every stitch was difficult.

My grandmother passed away two years ago, and now I wear the scarf every winter, even though it's starting to look a bit worn. Whenever I put it on, I think of her sitting in her chair with her needles. I wouldn't swap it for the most expensive designer scarf in the world.`,
        why: {
          fc: "Covers all the points in a natural order and builds to an emotional ending. Linking is smooth and varied ('at that point', 'When I pointed it out', 'The first is', 'But much more than that', 'Whenever').",
          lr: "Precise and evocative: 'treasure', 'woollen', 'striped pattern', 'stitches', 'eyesight was getting worse', 'on purpose', 'a reminder of', 'passed away', 'worn', 'needles', 'swap it for'.",
          gra: "Accurate range: past continuous for background ('was already getting worse'), a participle clause ('wrapped in an old newspaper'), reported speech with past perfect ('she'd left it there on purpose'), a purpose clause with 'so', 'whether', and a hypothetical 'wouldn't swap'.",
          pr: "To imitate: warm, soft intonation, a smile in the voice for the missing-stitch story, and a slower pace and lower pitch for the ending.",
        },
        study: {
          grammar: [
            ["Participle clause", "wrapped in an old newspaper", "Adds a detail about how something looked."],
            ["Reported speech with past perfect", "she laughed and said she'd left it there on purpose", "Reports what someone said about an earlier action."],
            ["'wouldn't' for a hypothetical choice", "I wouldn't swap it for the most expensive designer scarf in the world", "Shows how much you value something."],
          ],
          vocab: [
            ["treasure", "value something very much"],
            ["stitches", "loops of thread or wool"],
            ["eyesight", "the ability to see"],
            ["reminder", "something that makes you remember"],
            ["worn", "damaged by long use"],
          ],
          phrases: ["if you look closely", "on purpose", "put into something for me", "passed away"],
          idioms: [["swap it for", "exchange it for"]],
          sentences: ["Whenever I put it on, I think of her sitting in her chair with her needles."],
        },
      },
      {
        approach: "Something I made → why I made it → how it went → the reaction",
        notes: ["a photo album for my parents' 30th anniversary", "made it myself over a month", "collected old photos from relatives, wrote captions", "glue everywhere, pages crooked", "my father cried, still on their shelf"],
        text: `I'd like to talk about a photo album that I made by hand as a present for my parents' thirtieth wedding anniversary, about three years ago.

The idea came to me because my parents are very hard to buy presents for. Whenever we ask what they want, they say they already have everything. So I decided to make something that money couldn't buy. Over about a month, I secretly contacted aunts, uncles and family friends and asked them to send me any old photos they had of my parents, from their childhood right up to the present.

I ended up with nearly two hundred photos, some of which my parents had never seen. I bought a large album with thick brown pages, and every evening after work I arranged a few pages, glued the photos in and wrote short captions underneath, like the date or a funny comment from a relative. I'm not artistic at all, so it was a bit of a disaster at first. There was glue everywhere, and the first few pages are noticeably crooked, but by the end I'd got the hang of it.

We gave it to them at a family dinner. My mother laughed at the photos of herself as a teenager, but my father went very quiet and then, to everyone's surprise, started crying, because there was a picture of his own father that he'd thought was lost.

It's special because it showed me that the most meaningful presents are the ones that take time and thought. The album still sits on their living room shelf, and whenever visitors come, my mother takes it out to show them.`,
        why: {
          fc: "A clear narrative from idea to making, giving and reaction, with a reflective conclusion. Sequencing is natural and precise ('The idea came to me', 'Over about a month', 'at first', 'by the end', 'We gave it to them').",
          lr: "Wide and natural: 'hard to buy presents for', 'money couldn't buy', 'secretly contacted', 'captions', 'not artistic at all', 'a bit of a disaster', 'noticeably crooked', 'got the hang of it', 'went very quiet', 'meaningful'.",
          gra: "Accurate, varied structures: a stranded preposition ('hard to buy presents for'), 'some of which', past perfect ('had never seen', 'he'd thought was lost'), 'ended up with', and a defining relative clause in a superlative ('the ones that take time').",
          pr: "To imitate: humour in 'a bit of a disaster', a pause and softer voice before 'started crying', and clear stress on 'money couldn't buy' and 'meaningful'.",
        },
        study: {
          grammar: [
            ["Stranded preposition", "my parents are very hard to buy presents for", "Puts the preposition at the end, as in natural speech."],
            ["'some of which' + clause", "nearly two hundred photos, some of which my parents had never seen", "Adds information about part of a group."],
            ["Past perfect for an earlier belief", "a picture of his own father that he'd thought was lost", "Shows what someone believed before a past moment."],
          ],
          vocab: [
            ["anniversary", "the same date as an important past event"],
            ["captions", "short texts under pictures"],
            ["crooked", "not straight"],
            ["meaningful", "important and full of feeling"],
          ],
          phrases: ["money couldn't buy", "a bit of a disaster", "to everyone's surprise", "went very quiet"],
          idioms: [["got the hang of it", "learned how to do it well"]],
          sentences: ["It's special because it showed me that the most meaningful presents are the ones that take time and thought."],
        },
      },
    ],
    language: ["if you look closely", "on purpose", "a reminder of", "money couldn't buy", "got the hang of it", "to everyone's surprise"],
    part3: [
      {
        q: "Why do some people prefer handmade products to factory-made ones?",
        tip: "Give two or three reasons.",
        ideas: ["unique", "quality and care", "supporting local makers"],
        sample: "One reason is that every handmade item is unique, so it feels more personal than something produced in thousands. Many people also believe handmade goods are better quality, because a craftsperson pays attention to every detail. And increasingly, buyers like knowing exactly who made what they're buying, so paying a local maker feels better than sending money to a big company abroad.",
        sample2: "I think it's about the story behind the object. A handmade bowl or bag carries the skill and time of a real person, and that gives it a value that a perfect factory product just doesn't have.",
        why: "Both answers give developed reasons. 'Produced in thousands', 'a craftsperson pays attention to every detail', 'increasingly', 'the story behind the object' and 'carries the skill and time' show precise, natural vocabulary.",
      },
      {
        q: "Are traditional crafts disappearing in your country?",
        tip: "Describe the situation with examples.",
        ideas: ["young people leave craft villages", "tourism helps", "online sales"],
        sample: "Some of them are, unfortunately. In many craft villages, like those that make silk or pottery, young people prefer to move to the cities for factory or office jobs, so fewer people are learning the skills. On the positive side, tourism and online shops have given some crafts a new market. A few villages now earn more by running workshops for visitors than by selling the products themselves.",
        sample2: "Not entirely. Certain crafts, such as making traditional conical hats or lacquer paintings, have survived because they're linked to national identity and are popular with tourists. But the less well-known ones are in real danger.",
        why: "The answers describe a complex situation with examples and contrast. 'Craft villages', 'a new market', 'running workshops for visitors', 'linked to national identity' and 'in real danger' show range and accuracy.",
      },
      {
        q: "Should schools teach practical skills like sewing or woodwork?",
        tip: "Give your opinion and reasons.",
        ideas: ["useful in daily life", "creativity and patience", "time pressure in schools"],
        sample: "I think they should, at least for a few hours a week. Practical skills are useful in everyday life, like repairing clothes or fixing a shelf, and they teach patience and problem-solving in a way that textbooks often don't. They also give children who struggle with academic subjects a chance to succeed at something. The difficulty is that schools are already under pressure to cover exam subjects, so these classes are often the first to be cut.",
        sample2: "Yes, because many young people today can't even sew on a button. Learning to make things with your hands builds confidence and shows that a mistake is just part of the process. Those lessons are useful in every subject.",
        why: "Both answers give a clear opinion with practical reasons and a realistic limitation. 'Problem-solving', 'struggle with academic subjects', 'under pressure', 'the first to be cut', 'sew on a button' and 'part of the process' are precise.",
      },
      {
        q: "Do you think handmade gifts are more meaningful than bought ones?",
        tip: "Give a balanced view.",
        ideas: ["time and thought", "practical value", "depends on the person"],
        sample: "In many cases, yes, because they show that someone has spent time thinking about you, which money can't replace. That said, a handmade gift isn't automatically better. A well-chosen bought present that matches someone's interests can be just as thoughtful. What really matters is the effort to understand the other person, not whether the gift came from a shop or a kitchen table.",
        sample2: "For close family, probably. My grandparents would rather have a card drawn by a grandchild than anything expensive. But for colleagues or acquaintances, a handmade gift can feel a bit too personal. Something simple and useful is usually safer.",
        why: "The answers give a nuanced view with conditions. 'Money can't replace', 'That said', 'isn't automatically better', 'just as thoughtful', 'would rather have … than' and 'acquaintances' show flexible grammar and precise vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["'the first to be' + past participle", "these classes are often the first to be cut", "Says something happens before other things."],
        ["'would rather' + verb + 'than'", "My grandparents would rather have a card drawn by a grandchild than anything expensive", "Compares preferences."],
        ["'by' + -ing for method", "A few villages now earn more by running workshops for visitors", "Explains how something is done."],
      ],
      vocab: [
        ["craftsperson", "a person skilled at making things by hand"],
        ["unique", "the only one of its kind"],
        ["identity", "who a person or group is"],
        ["acquaintances", "people you know a little"],
      ],
      phrases: ["produced in thousands", "the story behind the object", "under pressure", "part of the process"],
      idioms: [["in real danger", "very likely to disappear or be harmed"]],
      sentences: ["What really matters is the effort to understand the other person, not whether the gift came from a shop or a kitchen table."],
    },
  },
  {
    id: "p2-first-day",
    part: 2,
    topic: "experiences",
    title: "Your first day somewhere new",
    cue: "Describe your first day at a new school, college or job.",
    points: ["where it was", "what happened that day", "who you met"],
    explain: "and explain how you felt about the day.",
    thinking: [
      "Choose a first day you remember clearly: a school, university or job.",
      "Tell it in time order, with one or two moments that stood out.",
      "Describe how your feelings changed from the start to the end of the day.",
    ],
    samples: [
      {
        approach: "Where → nerves in the morning → a mistake → a person who helped → how I felt",
        notes: ["first day at a marketing agency", "arrived too early, building locked", "wore a suit, everyone in jeans", "Linh, a colleague, showed me around, lunch", "nervous to relieved, still friends"],
        text: `I'd like to describe my first day at my first proper job, which was at a small marketing agency in Ho Chi Minh City, just after I graduated.

I was so nervous that I barely slept the night before, and I arrived almost an hour early, only to find that the building was still locked. I ended up sitting in a coffee shop across the road, reading my notes about the company again and again, as if I were preparing for an exam.

When I finally went in, the first thing I noticed was that I'd completely misjudged the dress code. I was wearing a dark suit and a tie, and literally everyone else was in jeans and trainers. The manager laughed kindly and told me I looked as if I'd come for a bank interview, which made me want to disappear into the floor.

Things got much better after that, mainly thanks to a colleague called Linh. She'd joined the company only six months earlier, so she remembered how it felt to be new. She showed me around, explained who did what, and made sure I didn't eat lunch on my own. At lunch, she told me the funniest stories about her own first week, including the time she sent a client an email meant for her mother.

By the end of the day, I'd been given my first small task, writing captions for a client's social media page, and I actually enjoyed it.

Looking back, I went from terrified in the morning to genuinely relieved in the evening. I learned that people are far more forgiving than you imagine, and I'm still good friends with Linh today.`,
        why: {
          fc: "Told in clear time order with well-chosen moments, building from anxiety to relief, and a reflective conclusion. Linking is natural ('only to find that', 'When I finally went in', 'after that', 'By the end of the day', 'Looking back').",
          lr: "Precise and idiomatic: 'barely slept', 'misjudged the dress code', 'literally', 'disappear into the floor', 'showed me around', 'who did what', 'terrified', 'genuinely relieved', 'far more forgiving'.",
          gra: "Wide, accurate range: 'only to find that' for an unexpected result, 'as if I were preparing', past perfect ('I'd completely misjudged', 'She'd joined'), past perfect passive ('I'd been given'), and a participle clause ('Looking back').",
          pr: "To imitate: self-mocking humour in the suit story, stress on 'literally everyone', and a contrast in tone between 'terrified' and 'genuinely relieved'.",
        },
        study: {
          grammar: [
            ["'only to find that' for an unexpected result", "I arrived almost an hour early, only to find that the building was still locked", "Shows a disappointing surprise after an action."],
            ["'as if' + past form", "as if I were preparing for an exam", "Compares a situation to an imaginary one."],
            ["Past perfect passive", "By the end of the day, I'd been given my first small task", "Shows something done to you before a past point."],
          ],
          vocab: [
            ["agency", "a business that provides a service for clients"],
            ["misjudged", "judged wrongly"],
            ["terrified", "very frightened"],
            ["relieved", "happy that a worry has gone"],
            ["forgiving", "willing to excuse mistakes"],
          ],
          phrases: ["barely slept the night before", "showed me around", "explained who did what", "made sure I didn't eat lunch on my own"],
          idioms: [["disappear into the floor", "feel so embarrassed that you want to vanish"]],
          sentences: ["I learned that people are far more forgiving than you imagine, and I'm still good friends with Linh today."],
        },
      },
      {
        approach: "A new school as a child → why it was hard → a small kindness → how the day ended",
        notes: ["moved to a new school in Hanoi aged ten", "different accent, everyone knew each other", "teacher asked me to introduce myself, froze", "a girl shared her snacks, taught me a game", "cried in the morning, excited by home time"],
        text: `I'm going to talk about my first day at a new primary school in Hanoi, when I was ten. My family had just moved from a small town in the south because of my father's job, so it was a big change for me.

What made it especially difficult was that it was the middle of the school year. Everyone in my class had known each other since they were six, and they already had their own groups and jokes. On top of that, I had a southern accent, which some of the children found very funny.

The worst moment came in the first lesson. The teacher asked me to stand up and introduce myself, and my mind went completely blank. I managed to say my name and then just stood there in silence while thirty faces stared at me. I remember my cheeks burning and wishing I could go home.

At break time, I sat alone on a bench, trying not to cry. Then a girl called Thu came over, sat down next to me and, without saying very much, offered me half of her rice cake. After that, she taught me a skipping game the others were playing and pulled me into the group. It was such a small thing, but it changed the whole day.

By the time my mother came to collect me, I was chatting and laughing, and I remember telling her excitedly about all my new friends. Looking back, I think that day taught me how much a tiny act of kindness can mean to someone who feels like an outsider. Thu and I stayed close all through school, and whenever I see someone new and alone now, I try to be the person who goes over.`,
        why: {
          fc: "A coherent story with a clear problem, a turning point and a resolution, ending with a lesson. Sequencing is natural and vivid ('The worst moment came', 'At break time', 'Then', 'After that', 'By the time', 'Looking back').",
          lr: "Natural and expressive: 'On top of that', 'my mind went completely blank', 'stared at me', 'cheeks burning', 'pulled me into the group', 'a tiny act of kindness', 'an outsider', 'stayed close'.",
          gra: "Accurate range: past perfect ('had just moved', 'had known each other since'), a cleft sentence ('What made it especially difficult was that'), 'wishing I could', participle clauses ('trying not to cry'), 'By the time' + past simple, and 'how much' in an embedded clause.",
          pr: "To imitate: a quieter, slower voice for the embarrassing moment, warmth when Thu appears, and clear stress on 'completely blank' and 'such a small thing'.",
        },
        study: {
          grammar: [
            ["Past perfect with 'since'", "Everyone in my class had known each other since they were six", "Shows a state that continued up to a past moment."],
            ["Cleft sentence with 'What'", "What made it especially difficult was that it was the middle of the school year", "Puts the main difficulty in focus."],
            ["'By the time' + past simple", "By the time my mother came to collect me, I was chatting and laughing", "Shows what was happening when another event came."],
          ],
          vocab: [
            ["accent", "a way of pronouncing a language"],
            ["blank", "empty, with no thoughts"],
            ["outsider", "someone who does not belong to a group"],
            ["excitedly", "in a very happy, eager way"],
          ],
          phrases: ["On top of that", "trying not to cry", "pulled me into the group", "a tiny act of kindness"],
          idioms: [["my mind went completely blank", "I could not think of anything to say"]],
          sentences: ["It was such a small thing, but it changed the whole day."],
        },
      },
    ],
    language: ["barely slept", "only to find that", "showed me around", "my mind went completely blank", "On top of that", "a tiny act of kindness"],
    part3: [
      {
        q: "Why do people often feel nervous in new situations?",
        tip: "Give two or three reasons.",
        ideas: ["fear of the unknown", "wanting to make a good impression", "no routine yet"],
        sample: "Mainly because of the unknown. When you don't know the rules, the people or even where the toilets are, your brain is constantly on alert, which is exhausting. Most of us also want to make a good first impression, so we worry about saying or doing the wrong thing. And without a familiar routine, every small decision takes effort, which adds to the stress.",
        sample2: "I think it's natural, because humans like to feel they belong to a group. In a new place you're an outsider at first, and part of you is worried about being rejected. Once you find one friendly face, most of that fear disappears.",
        why: "Both answers give clear psychological reasons. 'Constantly on alert', 'exhausting', 'make a good first impression', 'a familiar routine', 'adds to the stress', 'belong to a group' and 'being rejected' are precise.",
      },
      {
        q: "What can schools or companies do to help newcomers?",
        tip: "Suggest practical ideas.",
        ideas: ["a buddy or mentor", "clear information", "social events"],
        sample: "One of the most effective things is giving each newcomer a buddy, someone who's been there a while and can answer simple questions without them feeling embarrassed. Clear information also helps, like a simple guide to who does what and where things are. Many companies organise a team lunch in the first week too, which is a relaxed way to get to know people outside formal meetings.",
        sample2: "They should avoid giving people too much at once. A gradual start, with small tasks and regular check-ins with a manager, helps newcomers build confidence instead of feeling overwhelmed. People learn far better when they aren't panicking.",
        why: "The answers suggest practical measures with reasons. 'Giving each newcomer a buddy', 'without them feeling embarrassed', 'who does what', 'a relaxed way to get to know people', 'a gradual start', 'check-ins' and 'overwhelmed' show range.",
      },
      {
        q: "Are first impressions important?",
        tip: "Give a balanced opinion.",
        ideas: ["job interviews", "hard to change", "can be wrong"],
        sample: "They're more important than they should be. In situations like job interviews, people form an opinion within a few minutes, and it can be hard to change that later. At the same time, first impressions are often wrong. Someone who seems shy or cold on the first day might simply be nervous, and they can turn out to be the most reliable person in the team. So I think we should try not to judge too quickly.",
        sample2: "Yes, especially in business, because you may only get one chance to meet a client. Being punctual, polite and well prepared costs nothing and can make a big difference. It's much harder to repair a bad impression later.",
        why: "Both answers give a view with qualifications and examples. 'More important than they should be', 'form an opinion', 'turn out to be', 'judge too quickly', 'punctual' and 'make a big difference' show flexible, accurate language.",
      },
      {
        q: "Do you think it is good for people to change jobs often?",
        tip: "Compare advantages and disadvantages.",
        ideas: ["new skills and higher pay", "lack of depth", "employers' trust"],
        sample: "It has clear advantages, especially early in a career. Moving between jobs can help people learn new skills, discover what they enjoy and often earn a higher salary. On the other hand, if someone changes every year, they may never develop deep expertise, and employers might wonder whether they'll stay long enough to be worth training. I'd say a few changes are healthy, but constant moving can look unreliable.",
        sample2: "It depends on the reason. Changing jobs to grow or to escape a bad workplace is sensible, but changing simply because something new seems exciting rarely leads to long-term satisfaction. The novelty usually wears off within a few months.",
        why: "The answers weigh both sides with reasons. 'Early in a career', 'deep expertise', 'worth training', 'constant moving can look unreliable', 'escape a bad workplace' and 'long-term satisfaction' show precise vocabulary and good control.",
      },
    ],
    part3Study: {
      grammar: [
        ["'without' + object + -ing", "can answer simple questions without them feeling embarrassed", "Says something happens and another thing does not."],
        ["'turn out to be'", "they can turn out to be the most reliable person in the team", "Says what someone is really like, discovered later."],
        ["'long enough to be worth' + -ing", "whether they'll stay long enough to be worth training", "Says whether the time makes the effort worthwhile."],
      ],
      vocab: [
        ["newcomer", "a person who has just arrived"],
        ["overwhelmed", "having too much to deal with"],
        ["punctual", "arriving on time"],
        ["expertise", "special skill or knowledge"],
      ],
      phrases: ["make a good first impression", "constantly on alert", "form an opinion", "judge too quickly"],
      idioms: [["make a big difference", "have an important effect"]],
      sentences: ["So I think we should try not to judge too quickly."],
    },
  },
  {
    id: "p2-documentary",
    part: 2,
    topic: "media",
    title: "A documentary you watched",
    cue: "Describe a documentary you watched that you found interesting.",
    points: ["what it was about", "where and when you watched it", "what you learned from it"],
    explain: "and explain why you found it interesting.",
    thinking: [
      "Choose a real documentary or one you can describe in detail: nature, history, science, sport.",
      "Give two or three specific things you saw or learned.",
      "Say why it interested you and whether it changed what you think or do.",
    ],
    samples: [
      {
        approach: "What it was about → when I watched it → three things I learned → how it changed me",
        notes: ["a nature documentary about the ocean", "watched with my family over Tet", "deep-sea creatures, whales singing, coral bleaching", "plastic inside a whale", "use less plastic now, carry a bottle"],
        text: `The documentary I'd like to talk about was a nature series about the world's oceans. I watched it with my family during the Tet holiday last year, when we had a few lazy evenings at home, and we ended up watching all six episodes in three nights.

Each episode focused on a different part of the ocean, from shallow coral reefs to the deep sea, where there's no sunlight at all. The photography was absolutely stunning. There were creatures I'd never imagined could exist, like fish that make their own light and a kind of octopus that can change both its colour and its shape in less than a second.

Three things in particular have stayed with me. The first was hearing humpback whales communicate. The film explained that their songs can travel hundreds of kilometres underwater, and that each group has its own slightly different song, almost like a regional accent. The second was a section on coral bleaching, which showed how rising sea temperatures are turning colourful reefs completely white in just a few weeks.

The part that affected me most, though, was near the end. Scientists examined a young whale that had died, and they found dozens of plastic bags in its stomach. My younger brother, who was about twelve, was genuinely upset, and the room went silent for a while.

I found it interesting because it combined beautiful images with real science, and it never felt like a lecture. It also changed my habits. Since then, I've carried a reusable bottle and a cloth bag almost everywhere, and our family has stopped buying bottled water at home. It's a small change, but the documentary made the problem feel very real to me.`,
        why: {
          fc: "Covers all points with clear organisation and signposting ('Each episode focused on', 'Three things in particular', 'The first was', 'The second was', 'though', 'Since then'). Ideas are fully developed with specific details.",
          lr: "Precise and topic-specific: 'shallow coral reefs', 'absolutely stunning', 'humpback whales', 'communicate', 'regional accent', 'coral bleaching', 'rising sea temperatures', 'went silent', 'a lecture', 'reusable bottle'.",
          gra: "Accurate range: 'ended up' + -ing, past perfect in a relative clause ('a young whale that had died'), 'I'd never imagined could exist', present continuous for a current trend ('are turning'), present perfect with 'Since then', and 'make' + object + verb + adjective.",
          pr: "To imitate: enthusiasm on 'absolutely stunning', a slower, quieter tone for the whale story, and clear stress on 'genuinely upset' and 'very real'.",
        },
        study: {
          grammar: [
            ["'end up' + -ing", "we ended up watching all six episodes in three nights", "Describes an unplanned result."],
            ["Present continuous for a trend", "rising sea temperatures are turning colourful reefs completely white", "Describes a change happening now."],
            ["Present perfect with 'Since then'", "Since then, I've carried a reusable bottle and a cloth bag almost everywhere", "Links a past event to the present."],
          ],
          vocab: [
            ["shallow", "not deep"],
            ["stunning", "extremely beautiful"],
            ["communicate", "share information or messages"],
            ["bleaching", "losing colour and turning white"],
            ["reusable", "can be used again"],
          ],
          phrases: ["absolutely stunning", "in less than a second", "stayed with me", "the room went silent"],
          idioms: [["felt like a lecture", "seemed boring and too much like a lesson"]],
          sentences: ["It's a small change, but the documentary made the problem feel very real to me."],
        },
      },
      {
        approach: "A history documentary → why I chose it → what surprised me → how it changed my view",
        notes: ["a documentary about building the Trans-Vietnam railway", "watched online after a train trip to Hue", "workers, mountains, tunnels, old photos", "interviews with railway workers' families", "now see train journeys differently"],
        text: `I'm going to describe a history documentary I watched online a few months ago about how the railway from Hanoi to Ho Chi Minh City was built. I came across it by chance after I'd taken the overnight train to Hue, and I wanted to know more about the route.

I watched it on my laptop over two evenings. It was about ninety minutes long and mixed old black-and-white photographs and film clips with interviews with historians and with the children and grandchildren of people who had worked on the line.

What surprised me most was how difficult the project was. I'd always taken the railway for granted, but the documentary showed that some sections took decades to complete. The engineers had to cut tunnels through mountains and build bridges across wide rivers, mostly by hand, and many workers became seriously ill because of the heat and the conditions. There was also a fascinating part about the Hai Van Pass, where the track runs along cliffs above the sea. They used maps and diagrams to show how the route was chosen, which made the engineering easy to follow even for someone like me who isn't technical at all.

The interviews were the most moving part. One elderly man described how his grandfather had walked for weeks to find work on the railway and never returned home. You could hear in his voice how much the story meant to his family.

I found it interesting because it changed the way I see something ordinary. Now, whenever I take the train, I look out of the window at the tunnels and bridges and think about the people who built them. It also made me want to learn more about my country's history beyond what we studied at school.`,
        why: {
          fc: "Logically organised from discovery to content, surprise, emotional impact and a change in attitude. Linking is natural and varied ('What surprised me most', 'There was also', 'The interviews were', 'Now, whenever').",
          lr: "Precise and natural: 'came across it by chance', 'taken the railway for granted', 'took decades to complete', 'cut tunnels', 'cliffs', 'diagrams', 'easy to follow', 'technical', 'moving', 'beyond what we studied'.",
          gra: "Wide, accurate range: past perfect ('after I'd taken', 'who had worked'), passive forms ('was built', 'was chosen'), a cleft structure ('What surprised me most was how difficult'), 'make' + object + adjective + to-infinitive, and 'how much' in an embedded clause.",
          pr: "To imitate: interest and energy in the engineering part, a softer, slower tone for the grandfather story, and stress on 'decades', 'by hand' and 'ordinary'.",
        },
        study: {
          grammar: [
            ["Cleft sentence with 'What'", "What surprised me most was how difficult the project was", "Puts the main surprise in focus."],
            ["Past passive", "how the railway from Hanoi to Ho Chi Minh City was built", "Focuses on the action, not the people."],
            ["'make' + object + adjective + to-infinitive", "which made the engineering easy to follow", "Says how something affects understanding."],
          ],
          vocab: [
            ["historians", "experts in history"],
            ["tunnels", "passages under the ground or through mountains"],
            ["cliffs", "high, steep rock faces, often by the sea"],
            ["moving", "causing strong feelings"],
          ],
          phrases: ["came across it by chance", "took decades to complete", "easy to follow", "changed the way I see something ordinary"],
          idioms: [["taken the railway for granted", "never thought about how valuable the railway is"]],
          sentences: ["You could hear in his voice how much the story meant to his family."],
        },
      },
    ],
    language: ["ended up watching", "absolutely stunning", "stayed with me", "came across it by chance", "taken for granted", "easy to follow"],
    part3: [
      {
        q: "Why do some people prefer documentaries to films?",
        tip: "Give two or three reasons.",
        ideas: ["learning something real", "true stories feel stronger", "useful for conversations"],
        sample: "Mostly because they want to learn something while they relax. A good documentary teaches you about history, science or other cultures without feeling like homework. True stories can also be more powerful than fiction, because you know that the people and events are real. And some people simply enjoy being able to share interesting facts with friends afterwards, which gives the time spent watching a sense of purpose.",
        sample2: "I think it's partly age. As people get older, they often lose interest in action films and become more curious about the real world, so documentaries suit their tastes better. My father, for example, watches almost nothing else now.",
        why: "Both answers give developed reasons. 'Without feeling like homework', 'more powerful than fiction', 'a sense of purpose', 'lose interest in', 'more curious about the real world' and 'suit their tastes' show precise, natural language.",
      },
      {
        q: "Can documentaries change people's behaviour?",
        tip: "Give your view with examples.",
        ideas: ["environmental films and plastic", "short-term effect", "needs practical steps"],
        sample: "They can, especially when they show a problem in a vivid, emotional way. Nature documentaries about ocean plastic, for example, persuaded many people to stop using plastic straws and bags. However, the effect often fades after a few weeks unless there's an easy action people can take. So the most effective documentaries don't just shock viewers; they also suggest practical steps that ordinary people can follow.",
        sample2: "To some extent. A documentary might make someone think about eating less meat or saving energy, but real change usually needs other support too, like laws, prices or friends doing the same thing. On its own, a film rarely changes daily habits.",
        why: "The answers give a clear view with an example and a limitation. 'Vivid, emotional way', 'persuaded many people', 'the effect often fades', 'practical steps', 'To some extent' and 'real change usually needs other support' show range.",
      },
      {
        q: "Should documentaries always be completely objective?",
        tip: "Discuss whether they can be neutral.",
        ideas: ["facts should be accurate", "film-makers choose what to show", "clear about opinions"],
        sample: "Ideally, the facts should always be accurate, but I don't think a documentary can ever be completely objective. Film-makers have to decide which interviews to include, which scenes to cut and what music to play, and all of those choices shape the viewer's opinion. What matters is honesty. If a documentary has a clear point of view, it should be open about it and not present opinions as facts.",
        sample2: "They should try to be balanced, especially on political topics, by giving different sides a chance to speak. Otherwise, viewers might accept a one-sided story without realising it. That's a real risk when people trust the format.",
        why: "Both answers show nuanced reasoning. 'Completely objective', 'shape the viewer's opinion', 'a clear point of view', 'present opinions as facts', 'giving different sides a chance to speak' and 'a one-sided story' are precise.",
      },
      {
        q: "How has the internet changed the way people watch documentaries?",
        tip: "Give two or three changes.",
        ideas: ["streaming anytime", "short online videos", "more independent film-makers"],
        sample: "It's made them far more accessible. Instead of waiting for a programme on television, people can stream documentaries whenever they like, and even watch a whole series in one weekend. The internet has also allowed independent film-makers to publish their work without a big studio. On the downside, many young people now watch short ten-minute videos instead, which can be informative but rarely explore a topic in real depth.",
        sample2: "The biggest change is choice. There are documentaries on almost any subject online, from cooking to space travel, so people can follow very specific interests rather than watching whatever happens to be on TV. That freedom is a huge change from twenty years ago.",
        why: "The answers describe several changes with a balanced comment. 'Far more accessible', 'stream documentaries', 'independent film-makers', 'On the downside', 'in real depth' and 'whatever happens to be on TV' show precise, flexible language.",
      },
    ],
    part3Study: {
      grammar: [
        ["'without' + -ing", "teaches you about history, science or other cultures without feeling like homework", "Says something happens without another thing."],
        ["'unless' + clause", "the effect often fades after a few weeks unless there's an easy action people can take", "Gives the only condition that changes the result."],
        ["Present perfect for a change", "It's made them far more accessible", "Describes a change with a result now."],
      ],
      vocab: [
        ["objective", "based on facts, not feelings"],
        ["persuaded", "made someone decide to do something"],
        ["accessible", "easy to reach or use"],
        ["informative", "giving useful information"],
      ],
      phrases: ["a sense of purpose", "suit their tastes", "present opinions as facts", "in real depth"],
      idioms: [["a one-sided story", "a story that shows only one point of view"]],
      sentences: ["What matters is honesty."],
    },
  },
];
