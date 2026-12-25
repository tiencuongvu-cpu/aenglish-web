import type { Part2Card } from "../types";

/** More Part 2 cards added 25 Dec 2026 for mocks 86+ (original, Academic IELTS style). */
export const PART2_Y: Part2Card[] = [
  {
    id: "p2-park",
    part: 2,
    topic: "places",
    title: "A park or garden you enjoy visiting",
    cue: "Describe a park or garden that you enjoy visiting.",
    points: ["where it is", "how often you go there", "what you do there"],
    explain: "and explain why you enjoy visiting it.",
    thinking: [
      "Pick one real place and name what you can see, hear and do there.",
      "Say how your visits fit into your week, so the answer sounds personal.",
      "Make the reason about how the place makes you feel, not only how it looks.",
    ],
    samples: [
      {
        approach: "Where it is → when I go → what I do → why it matters to me",
        notes: ["a park around a lake, ten minutes from my flat", "early mornings, three or four times a week", "older people doing tai chi, badminton, joggers", "I walk one lap and stretch", "a calm start before a busy day"],
        text: `The place I'd like to talk about is a park built around a small lake, about ten minutes' walk from my flat. It isn't famous, and tourists never go there, but for me it's one of the best things about my neighbourhood.

I usually go three or four times a week, always early in the morning, at around half past five. That might sound extreme, but it's the only time the park is cool and quiet. By seven, the sun is already strong and the roads around it are full of motorbikes.

What I love is how busy it is at that hour, even though the rest of the city is still asleep. Groups of older people do tai chi under the trees, some couples play badminton without a net, and a few serious runners go round and round the lake. There's even a man who brings a speaker and leads an aerobics class for about thirty women, which is quite a sight. I just walk one lap of the lake, which takes about twenty minutes, and then do some stretching on a bench.

The main reason I enjoy it is the way it sets me up for the day. When I start the morning with fresh air and a bit of exercise, I feel calmer and I'm much more patient with people at work. I've also got to know some of the regulars. Nobody knows my name, but an old lady always waves at me, and if I miss a few days, she asks whether I've been ill.

So for me, it's not just a park. It's a small community that I'm lucky to be part of.`,
        why: {
          fc: "Answers every point in order and ends with a clear reflection. Linking is natural and varied ('That might sound extreme, but', 'What I love is', 'The main reason I enjoy it is', 'So for me').",
          lr: "Precise and natural: 'ten minutes' walk', 'neighbourhood', 'go round and round', 'quite a sight', 'one lap', 'sets me up for the day', 'the regulars'.",
          gra: "Wide, accurate range: a reduced relative clause ('a park built around a small lake'), a cleft sentence ('What I love is'), relative clauses with 'which', a conditional with 'when', and present perfect ('I've also got to know').",
          pr: "To imitate: a light, lively rhythm when listing what people do, a short pause before 'quite a sight', and warm stress on 'community'.",
        },
        study: {
          grammar: [
            ["Reduced relative clause with a past participle", "a park built around a small lake", "Shortens 'which was built around'."],
            ["Cleft sentence with 'What'", "What I love is how busy it is at that hour", "Puts the focus on the main point."],
            ["'even though' for contrast", "even though the rest of the city is still asleep", "Shows a surprising contrast."],
          ],
          vocab: [
            ["neighbourhood", "the area around where you live"],
            ["extreme", "very unusual or much more than normal"],
            ["regulars", "people who go to the same place often"],
            ["patient", "able to stay calm and not get annoyed"],
          ],
          phrases: ["ten minutes' walk", "go round and round", "one lap of the lake", "got to know"],
          idioms: [["sets me up for the day", "prepares me well for the rest of the day"]],
          sentences: ["It's a small community that I'm lucky to be part of."],
        },
      },
      {
        approach: "A garden I discovered → how often → what I do there → what it gives me",
        notes: ["a botanical garden attached to a university", "once a month at weekends", "glasshouses, a herb garden, labels in Latin", "I read and sketch plants", "slows me down, makes me curious"],
        text: `I'm going to describe a botanical garden that belongs to a university on the edge of my city. I discovered it by accident about two years ago, when I took a wrong turn on my way to a friend's house, and I've been going back ever since.

These days I go about once a month, usually on a Sunday afternoon when I don't have any plans. Entry is free for students, so it costs me nothing, and it's never crowded, because most people don't even know it exists.

The garden is divided into different areas. There are two old glasshouses full of tropical plants, where the air is warm and damp, a herb garden with plants used in traditional medicine, and a long path lined with trees from different parts of the world. Every plant has a small label with its name in English and Latin. I normally bring a book and a notebook. I read for a while on a bench, and then I try to sketch one or two plants, even though I'm not very good at drawing.

I think I enjoy it so much because it forces me to slow down. In everyday life I'm always rushing and checking my phone, but in the garden I find myself looking closely at the shape of a leaf or the colour of a flower for several minutes. It also makes me curious. I've looked up dozens of plants after my visits and learned surprising things, like the fact that some common herbs were once worth more than gold.

It's a place where I can be quiet and learn something at the same time, which is a rare combination.`,
        why: {
          fc: "A well-organised answer that covers all points and moves smoothly from description to reflection ('These days', 'The garden is divided into', 'I think I enjoy it so much because', 'It also makes me curious').",
          lr: "Precise and varied: 'by accident', 'took a wrong turn', 'glasshouses', 'warm and damp', 'lined with trees', 'sketch', 'looked up', 'a rare combination'.",
          gra: "Accurate range: present perfect continuous ('I've been going back ever since'), passives ('is divided into', 'lined with'), relative clauses with 'where', 'forces me to' and 'find myself' + -ing.",
          pr: "To imitate: a calm, unhurried pace that matches the topic, clear stress on 'slow down', and a slight pause before the surprising fact about gold.",
        },
        study: {
          grammar: [
            ["Present perfect continuous with 'ever since'", "I've been going back ever since", "Shows a habit that started in the past and continues."],
            ["'find myself' + -ing", "I find myself looking closely at the shape of a leaf", "Describes something you do without planning to."],
            ["Passive for description", "The garden is divided into different areas", "Describes a place without naming who made it."],
          ],
          vocab: [
            ["botanical", "connected with the scientific study of plants"],
            ["tropical", "from the hot, wet parts of the world"],
            ["sketch", "draw quickly and simply"],
            ["curious", "wanting to know or learn more"],
          ],
          phrases: ["by accident", "took a wrong turn", "warm and damp", "looked up"],
          idioms: [["worth more than gold", "extremely valuable"]],
          sentences: ["It's a place where I can be quiet and learn something at the same time, which is a rare combination."],
        },
      },
    ],
    language: ["ten minutes' walk", "quite a sight", "sets me up for the day", "the regulars", "by accident", "a rare combination"],
    part3: [
      {
        q: "Why are parks important in cities?",
        tip: "Give two or three reasons.",
        ideas: ["health and exercise", "cooler air, cleaner air", "a free meeting place"],
        sample: "They're important for several reasons. First, they give people a free place to exercise, which matters in cities where gyms are expensive and pavements are crowded. Trees also make the air cleaner and noticeably cooler in summer, which is a real benefit in hot countries. And perhaps most importantly, parks are one of the few places where people of every age and income can spend time together without paying anything.",
        sample2: "Mainly for mental health, I think. City life is noisy and stressful, and even twenty minutes surrounded by trees can help people relax. Without parks, many children would grow up hardly ever seeing nature at all.",
        why: "Both answers give developed reasons. 'Noticeably cooler', 'a real benefit', 'perhaps most importantly', 'every age and income', 'surrounded by trees' and 'hardly ever' show precise, flexible language.",
      },
      {
        q: "Who should pay for parks and public gardens?",
        tip: "Give your view and consider other options.",
        ideas: ["the government through taxes", "businesses as sponsors", "small entry fees"],
        sample: "I believe local governments should pay for them through taxes, because parks benefit everyone, including people who can't afford to pay. That said, I think businesses could play a bigger role. A company might sponsor a playground or a garden in return for a small sign with its name, which seems a fair deal as long as the park stays free and open to all.",
        sample2: "Mostly the government, but I wouldn't mind a small fee for special gardens, like a botanical garden with expensive glasshouses. Ordinary neighbourhood parks, though, should always be free, because they matter most to families with little money.",
        why: "The answers give a clear view and weigh alternatives. 'Benefit everyone', 'That said', 'play a bigger role', 'in return for', 'a fair deal', 'as long as' and 'I wouldn't mind' show range and control.",
      },
      {
        q: "Do you think cities in the future will have more green spaces or fewer?",
        tip: "Make a prediction and explain it.",
        ideas: ["pressure from housing", "rooftop gardens and vertical forests", "climate change"],
        sample: "I'm cautiously optimistic. Land in city centres is extremely valuable, so there will always be pressure to build on it. But governments are starting to realise that green spaces help cities cope with heat and flooding, so I expect more creative solutions, such as rooftop gardens, green walls on buildings and small parks built over roads or old railway lines.",
        sample2: "Honestly, I suspect there'll be fewer large parks but more small green areas. As populations grow, it's hard to protect big open spaces, but planners can add trees to streets and plants to buildings fairly cheaply.",
        why: "Both answers make a prediction with reasons. 'Cautiously optimistic', 'pressure to build on it', 'starting to realise', 'cope with heat and flooding', 'I suspect' and 'fairly cheaply' show flexible language and good use of future forms.",
      },
      {
        q: "How do people use parks differently at different ages?",
        tip: "Compare two or three age groups.",
        ideas: ["children play", "young adults exercise and meet", "older people socialise"],
        sample: "Children mainly use parks to play, so playgrounds and open grass are what matter to them. Teenagers and young adults often go there to exercise or simply to hang out with friends away from their parents. Older people, at least in my country, use parks as a social space. They meet the same friends every morning to exercise, play chess or just chat, so the park becomes an important part of their daily routine.",
        sample2: "I'd say the biggest difference is timing. Older people go very early, families come in the late afternoon, and young people tend to arrive in the evening when it's cooler and they've finished work or school.",
        why: "The answers compare groups clearly with examples. 'What matters to them', 'hang out with', 'a social space', 'daily routine', 'I'd say the biggest difference is' and 'tend to' are natural and precise.",
      },
    ],
    part3Study: {
      grammar: [
        ["'as long as' for a condition", "as long as the park stays free and open to all", "Means 'only if'."],
        ["Future with 'there will always be'", "there will always be pressure to build on it", "Makes a confident prediction."],
        ["'tend to' + base form", "young people tend to arrive in the evening", "Describes what usually happens."],
      ],
      vocab: [
        ["sponsor", "pay for something in return for advertising"],
        ["optimistic", "expecting good things to happen"],
        ["cope", "deal successfully with a difficulty"],
        ["routine", "the usual things you do every day"],
      ],
      phrases: ["a real benefit", "in return for", "hang out with", "daily routine"],
      idioms: [["a fair deal", "an arrangement that is good for both sides"]],
      sentences: ["Parks are one of the few places where people of every age and income can spend time together without paying anything."],
    },
  },
  {
    id: "p2-old-friend",
    part: 2,
    topic: "people",
    title: "A friend you have known for a long time",
    cue: "Describe a friend you have known for a long time.",
    points: ["how you met", "what you usually do together", "how your friendship has changed"],
    explain: "and explain why this friendship has lasted.",
    thinking: [
      "Start with a short, clear story of how you met.",
      "Give one or two specific things you do together, not only general words like 'chat'.",
      "For the reason, think about what each of you gives the other.",
    ],
    samples: [
      {
        approach: "How we met → what we do → how it has changed → why it lasts",
        notes: ["Minh, met at six on the first day of primary school", "sat next to each other, he shared his crayons", "now: phone calls on Sunday, coffee when he visits", "he moved to another city for work", "honest with each other, no need to pretend"],
        text: `The friend I'd like to talk about is Minh, who I've known for more than twenty years. We met on our very first day of primary school, when we were both six. I was crying because I didn't want my mother to leave, and the teacher put me next to him. He didn't say anything at first, but he pushed his box of crayons towards me, and that was the beginning of our friendship.

Throughout school we were almost inseparable. We lived on the same street, so we walked to school together, did our homework at each other's houses and spent the summer holidays playing football in an empty car park.

Our friendship has changed a lot since then, mainly because Minh moved to another city for work about four years ago. We can't see each other every day any more, so now we have a long phone call most Sunday evenings. Whenever he comes back to visit his parents, we meet at the same small coffee shop near our old school and talk for hours.

I think our friendship has lasted because we can be completely honest with each other. I don't need to pretend or try to impress him, because he's seen me at my best and my worst. When I failed an important exam, he was the first person I called, and he didn't just comfort me, he helped me make a plan to retake it. And when his father was ill, I drove to see him the same weekend.

In my experience, most friendships depend on being in the same place. Ours has survived distance, new jobs and busy lives, and I'm really grateful for that.`,
        why: {
          fc: "A clear, well-sequenced answer with an engaging opening story and a thoughtful conclusion. Linking is varied ('Throughout school', 'since then', 'Whenever he comes back', 'I think our friendship has lasted because', 'In my experience').",
          lr: "Natural and precise: 'inseparable', 'at each other's houses', 'any more', 'try to impress him', 'at my best and my worst', 'retake it', 'survived distance'.",
          gra: "Wide, accurate range: present perfect for duration ('I've known for more than twenty years'), past continuous for background ('I was crying'), 'whenever' for repeated events, 'not just … but' and a range of past and present forms.",
          pr: "To imitate: a gentle, smiling tone for the first-day story, natural pauses between stages, and stress on 'honest' and 'grateful'.",
        },
        study: {
          grammar: [
            ["Present perfect with 'for' for duration", "who I've known for more than twenty years", "Shows a situation that started in the past and continues."],
            ["'whenever' for repeated events", "Whenever he comes back to visit his parents", "Means 'every time that'."],
            ["'didn't just … , he …'", "he didn't just comfort me, he helped me make a plan", "Adds a stronger second point."],
          ],
          vocab: [
            ["inseparable", "always together"],
            ["pretend", "act as if something is true when it is not"],
            ["impress", "make someone admire you"],
            ["grateful", "thankful"],
          ],
          phrases: ["at each other's houses", "any more", "at my best and my worst", "talk for hours"],
          idioms: [["survived distance", "stayed strong even though people live far apart"]],
          sentences: ["I don't need to pretend or try to impress him, because he's seen me at my best and my worst."],
        },
      },
      {
        approach: "An unusual start → what we share → how it changed → what keeps it going",
        notes: ["Lan, met at sixteen in an English club", "argued in a debate, then laughed about it", "used to study together, now go hiking twice a year", "she has a baby now, less free time", "we accept each other's changes"],
        text: `I'm going to describe my friend Lan. We've been friends for about twelve years, but the funny thing is that we started off by arguing.

We met when we were sixteen at a weekend English club. In our first session there was a debate about whether students should wear school uniforms, and we were put on opposite sides. We both got quite heated, and by the end the teacher had to stop us. Afterwards, though, Lan came over, laughed and said that I was the first person who had ever made her lose an argument. We went for bubble tea that afternoon, and we've been close ever since.

When we were students, we used to study together almost every evening. She was brilliant at maths, and I was better at English, so we helped each other. These days we're both busy, so we don't see each other as often, but twice a year we go hiking together, just the two of us, usually somewhere in the mountains.

The biggest change came last year, when Lan had a baby. She has much less free time now, and at first I worried that we'd drift apart. Instead, our friendship has simply taken a different shape. I visit her at home more, and our hiking trips have become shorter and slower.

I think it has lasted because we accept that people change. Neither of us expects the other to stay exactly the same as we were at sixteen. We still disagree about plenty of things, but we always listen to each other, and I think that respect is what keeps a friendship alive.`,
        why: {
          fc: "Coherent and engaging, with a memorable opening and a clear line from the past to the present. Sequencing is smooth ('In our first session', 'Afterwards, though', 'When we were students', 'These days', 'The biggest change came').",
          lr: "Precise and idiomatic: 'started off by', 'got quite heated', 'lose an argument', 'brilliant at maths', 'drift apart', 'taken a different shape', 'keeps a friendship alive'.",
          gra: "Accurate range: passive ('we were put on opposite sides'), past perfect ('the teacher had to stop us', 'had ever made her'), 'used to' for past habits, reported speech and a cleft-style ending ('that respect is what keeps').",
          pr: "To imitate: a playful tone for the debate story, a brief pause before 'Instead', and clear stress on 'accept' and 'respect'.",
        },
        study: {
          grammar: [
            ["'used to' for a past habit", "we used to study together almost every evening", "Describes something that happened regularly in the past."],
            ["Passive in the past", "we were put on opposite sides", "Focuses on what happened, not who did it."],
            ["'Neither of us' + singular verb", "Neither of us expects the other to stay exactly the same", "Means 'not one and not the other'."],
          ],
          vocab: [
            ["debate", "a formal discussion with two sides"],
            ["heated", "full of strong feeling, often angry"],
            ["brilliant", "extremely good or clever"],
            ["respect", "a feeling that someone's ideas matter"],
          ],
          phrases: ["started off by", "lose an argument", "just the two of us", "taken a different shape"],
          idioms: [["drift apart", "slowly become less close"]],
          sentences: ["We still disagree about plenty of things, but we always listen to each other, and I think that respect is what keeps a friendship alive."],
        },
      },
    ],
    language: ["inseparable", "at my best and my worst", "survived distance", "got quite heated", "drift apart", "keeps a friendship alive"],
    part3: [
      {
        q: "What qualities make someone a good friend?",
        tip: "Name two or three qualities and explain them.",
        ideas: ["loyalty", "honesty", "being there in hard times"],
        sample: "For me, the most important quality is loyalty, meaning someone who supports you even when you're not around. Honesty matters too. A good friend will tell you when you're making a mistake, even if it's uncomfortable to hear. And finally, I'd say reliability. It's easy to be friendly when life is going well, but a real friend is someone who turns up when things go wrong.",
        sample2: "I think a good friend is mainly a good listener. Most of the time, when people share a problem, they don't want advice, they just want someone to understand how they feel. Being heard is often enough to make them feel better.",
        why: "Both answers name qualities and explain them clearly. 'Meaning someone who', 'even when you're not around', 'uncomfortable to hear', 'reliability', 'turns up when things go wrong' and 'a good listener' show precise language.",
      },
      {
        q: "Is it easier to make friends as a child or as an adult?",
        tip: "Compare both and give reasons.",
        ideas: ["children meet daily at school", "adults are busy", "adults choose more carefully"],
        sample: "I'd say it's much easier as a child. Children spend hours together every day at school, and they don't worry much about whether they have things in common. Adults, on the other hand, are busy with work and family, so they have fewer chances to meet new people. They also tend to be more cautious and take longer to trust someone.",
        sample2: "In some ways it's easier as an adult, because you can choose friends who share your interests, through a club or a course, rather than just the children who happen to be in your class.",
        why: "The answers compare clearly with reasons. 'Have things in common', 'on the other hand', 'fewer chances', 'more cautious', 'take longer to trust' and 'happen to be' show good control of comparison.",
      },
      {
        q: "How has social media changed friendships?",
        tip: "Consider good and bad effects.",
        ideas: ["staying in touch across distance", "shallow contact", "comparison and pressure"],
        sample: "It's had both positive and negative effects. On the plus side, it's never been easier to stay in touch with friends who live far away, and you can share news with lots of people at once. However, I think it has also made many friendships more shallow. People 'like' each other's photos instead of actually talking, and some feel pressure to show a perfect life online.",
        sample2: "I think it mostly changes old friendships rather than creating new ones. It helps you keep a connection with school friends you'd otherwise lose, but it rarely replaces meeting face to face. A video call is nice, but it isn't the same as sharing a meal.",
        why: "Both answers give a balanced view with examples. 'On the plus side', 'it's never been easier', 'stay in touch', 'more shallow', 'feel pressure to', 'otherwise' and 'face to face' show range and accuracy.",
      },
      {
        q: "Why do some friendships end?",
        tip: "Give two or three reasons.",
        ideas: ["moving away", "different priorities", "a serious disagreement"],
        sample: "Most friendships end quietly rather than dramatically. Often one person moves away or starts a new job, and they simply stop making the effort to meet. People's priorities also change, for example when one friend gets married and has children while the other is still focused on travelling. Occasionally a friendship ends because of a serious disagreement or a broken promise, but I think that's less common.",
        sample2: "Sometimes I think it's because people stop being honest. Small problems aren't discussed, so they build up over time, until one day the friendship doesn't feel comfortable any more. A short, honest conversation early on could often prevent that.",
        why: "The answers give several developed reasons. 'End quietly rather than dramatically', 'stop making the effort', 'priorities', 'focused on', 'a broken promise' and 'build up over time' are natural and precise.",
      },
    ],
    part3Study: {
      grammar: [
        ["'it's never been easier to'", "it's never been easier to stay in touch with friends", "Says something is easier now than at any time before."],
        ["'rather than' for contrast", "Most friendships end quietly rather than dramatically", "Compares two ways."],
        ["'tend to' + base form", "They also tend to be more cautious", "Describes what is usually true."],
      ],
      vocab: [
        ["loyalty", "always supporting someone"],
        ["reliability", "being someone people can depend on"],
        ["shallow", "not deep or serious"],
        ["priorities", "the things that matter most to you"],
      ],
      phrases: ["have things in common", "stay in touch", "face to face", "build up over time"],
      idioms: [["turns up when things go wrong", "comes to help when there is a problem"]],
      sentences: ["It's easy to be friendly when life is going well, but a real friend is someone who turns up when things go wrong."],
    },
  },
  {
    id: "p2-busy-day",
    part: 2,
    topic: "experiences",
    title: "A day when you were very busy",
    cue: "Describe a day when you were very busy.",
    points: ["when it was", "what you had to do", "how you managed everything"],
    explain: "and explain how you felt at the end of the day.",
    thinking: [
      "Choose one day and tell it in time order, from morning to night.",
      "Give two or three specific tasks so the listener understands why it was busy.",
      "End with your feelings and what you learned, not only that you were tired.",
    ],
    samples: [
      {
        approach: "When → the plan for the day → what went wrong → how I felt",
        notes: ["the day of my sister's wedding, last spring", "picking up flowers, guiding guests, a speech", "the photographer was stuck in traffic", "I took photos on my phone for an hour", "exhausted but proud"],
        text: `The busiest day I can remember was my older sister's wedding last spring. Because I'm the only other child in the family, my parents gave me a long list of jobs, and I barely sat down from five in the morning until midnight.

The day started with picking up the flowers from a market on the other side of the city. Then I had to go back home, help my mother get ready, and make sure the cars for the bride's family arrived on time. At the reception, my job was to welcome around three hundred guests and show them to their tables, which was harder than it sounds, because many older relatives wanted to stop and chat. On top of all that, I had to give a short speech, which I'd been practising for weeks.

The most stressful moment came just before the ceremony, when the photographer called to say he was stuck in traffic after an accident. My sister was close to tears, so I grabbed my phone and took photos of everything for the first hour, until he finally arrived. Luckily, some of my pictures turned out to be the family's favourites.

I managed mostly by staying calm and keeping my list in my pocket, so I could tick things off as I went. I also asked two cousins to help with the guests, which I should have done earlier.

By the end of the night, my feet hurt and my voice was almost gone, but I felt incredibly proud. Everything had gone well, and my sister hugged me and said she couldn't have done it without me. It was exhausting, but it's one of my happiest memories.`,
        why: {
          fc: "A clear chronological account with a turning point and a reflective ending. Sequencing is precise ('The day started with', 'Then', 'On top of all that', 'The most stressful moment came', 'By the end of the night').",
          lr: "Natural and precise: 'barely sat down', 'show them to their tables', 'harder than it sounds', 'stuck in traffic', 'close to tears', 'turned out to be', 'tick things off as I went'.",
          gra: "Wide, accurate range: past perfect continuous ('I'd been practising for weeks'), 'should have done' for a past regret, past perfect ('Everything had gone well'), reported speech and a third conditional meaning ('she couldn't have done it without me').",
          pr: "To imitate: a quicker pace for the list of jobs, a tense pause before the photographer's call, and warm stress on 'proud'.",
        },
        study: {
          grammar: [
            ["'should have' + past participle for regret", "which I should have done earlier", "Says what would have been better in the past."],
            ["Past perfect continuous", "which I'd been practising for weeks", "Shows an activity that continued up to a past moment."],
            ["'couldn't have' + past participle", "she couldn't have done it without me", "Says something was impossible without help."],
          ],
          vocab: [
            ["reception", "a formal party after a wedding"],
            ["ceremony", "a formal event, such as a wedding"],
            ["stressful", "making you worried and tense"],
            ["exhausting", "making you extremely tired"],
          ],
          phrases: ["barely sat down", "harder than it sounds", "stuck in traffic", "turned out to be"],
          idioms: [["close to tears", "almost crying"]],
          sentences: ["I managed mostly by staying calm and keeping my list in my pocket, so I could tick things off as I went."],
        },
      },
      {
        approach: "When → three deadlines on one day → my plan → what I learned",
        notes: ["a Friday at university, final year", "an essay deadline, a group presentation, a part-time shift", "woke at five, finished the essay before class", "presentation at eleven, shift from four to ten", "learned to plan ahead"],
        text: `I'm going to talk about a Friday in my final year at university, when three big things happened on the same day.

First, I had a two-thousand-word essay due at nine in the morning, and if I'm honest, I'd left it far too late. Second, my group had to give a twenty-minute presentation at eleven, worth a quarter of our final mark. And on top of that, I had a six-hour shift at the restaurant where I worked part-time, because a colleague was sick and I'd agreed to cover for her.

To get through it, I set my alarm for five o'clock and finished the last section of the essay before breakfast. I submitted it before the deadline with ten minutes to spare. Then I met my group an hour early to rehearse the presentation, which went better than any of our practice runs. After a quick lunch, I went straight to the restaurant and worked from four until ten. It was a Friday night, so the place was packed, and I didn't have time to think about anything else.

When I finally got home, I was so tired that I fell asleep on the sofa still wearing my work uniform. But I also felt a strange sense of satisfaction, because I'd done everything I needed to do.

Looking back, though, the day taught me an important lesson. Most of the stress was my own fault, because I had known about the essay for a month. Since then, I've tried to start big tasks much earlier, and I use a simple weekly planner so that I never have to live through a day like that again.`,
        why: {
          fc: "Well organised with clear signposting ('First', 'Second', 'And on top of that', 'To get through it', 'Looking back, though') and an honest, reflective conclusion.",
          lr: "Precise and natural: 'due at nine', 'left it far too late', 'worth a quarter of our final mark', 'cover for her', 'with ten minutes to spare', 'rehearse', 'packed', 'live through'.",
          gra: "Accurate range: past perfect ('I'd left it far too late', 'had known about'), 'so … that' for result, a participle clause ('still wearing my work uniform'), and present perfect for a continuing change ('Since then, I've tried').",
          pr: "To imitate: a brisk rhythm for the three deadlines, a pause before 'Looking back, though', and clear stress on 'my own fault'.",
        },
        study: {
          grammar: [
            ["'so' + adjective + 'that' for result", "I was so tired that I fell asleep on the sofa", "Shows a cause and its result."],
            ["Participle clause", "still wearing my work uniform", "Adds information in a short way."],
            ["Present perfect with 'since then'", "Since then, I've tried to start big tasks much earlier", "Shows a change that started in the past."],
          ],
          vocab: [
            ["deadline", "the time by which something must be done"],
            ["rehearse", "practise before a performance"],
            ["satisfaction", "a pleasant feeling of having done something"],
            ["planner", "a book or app for organising your time"],
          ],
          phrases: ["left it far too late", "cover for her", "with ten minutes to spare", "live through"],
          idioms: [["on top of that", "in addition to everything else"]],
          sentences: ["Most of the stress was my own fault, because I had known about the essay for a month."],
        },
      },
    ],
    language: ["barely sat down", "harder than it sounds", "close to tears", "left it far too late", "with ten minutes to spare", "on top of that"],
    part3: [
      {
        q: "Why are people today so busy?",
        tip: "Give two or three reasons.",
        ideas: ["long working hours", "phones blur work and free time", "higher living costs"],
        sample: "I think there are several reasons. Living costs have risen faster than wages in many cities, so lots of people work longer hours or take a second job. Technology plays a part too. Because we can check emails on our phones at any time, work often continues in the evening and at weekends. And there's also social pressure to fill every free moment with something useful, like a course or the gym.",
        sample2: "Partly it's a feeling rather than a fact. People have endless choices now, so they say yes to too many things and then feel they never have enough time. In reality, most of us have more free time than our grandparents did.",
        why: "Both answers give developed reasons. 'Risen faster than wages', 'take a second job', 'plays a part', 'social pressure', 'fill every free moment', 'endless choices' and 'say yes to too many things' show precise, flexible language.",
      },
      {
        q: "Is being busy a good thing or a bad thing?",
        tip: "Consider both sides.",
        ideas: ["sense of purpose", "stress and health problems", "depends on choice"],
        sample: "It depends on whether you chose to be busy. Being busy with things you care about can give life a sense of purpose, and many people feel bored and restless without enough to do. But being busy all the time, especially with tasks you don't value, can lead to stress, poor sleep and health problems. So I'd say a certain amount is healthy, but not when it becomes the normal state of your life.",
        sample2: "I think it's mostly bad when it becomes a status symbol. Some people boast about how busy they are, as if it proves they're important, when often it just means they're poorly organised. Being calm and in control is far more impressive.",
        why: "The answers give a balanced view with conditions. 'It depends on whether', 'a sense of purpose', 'restless', 'lead to', 'a certain amount', 'a status symbol', 'boast about' and 'as if' show range and accuracy.",
      },
      {
        q: "What can people do to manage their time better?",
        tip: "Suggest practical methods.",
        ideas: ["plan the week ahead", "do the hardest task first", "turn off notifications"],
        sample: "One simple method is to plan the week ahead on a Sunday evening, so you can see busy days coming and spread tasks more evenly. Another is to do the most difficult task first thing in the morning, when your energy is highest. And I think turning off phone notifications for a few hours makes a huge difference, because constant interruptions waste far more time than people realise.",
        sample2: "Learning to say no is probably the most useful skill. Many people are busy because they agree to every request, so politely refusing a few things can free up a surprising amount of time. It feels uncomfortable at first, but it gets easier.",
        why: "Both answers suggest clear, practical methods with reasons. 'Spread tasks more evenly', 'first thing in the morning', 'makes a huge difference', 'constant interruptions', 'learning to say no' and 'free up' are natural and precise.",
      },
      {
        q: "Do you think employers should limit working hours?",
        tip: "Give your opinion with reasons.",
        ideas: ["health and productivity", "flexibility for workers", "some jobs need long hours"],
        sample: "In general, yes. Research suggests that after a certain number of hours, people become less productive and make more mistakes, so long hours aren't even good for the company. Limits also protect workers who might be afraid to refuse extra work. However, I think the rules should allow some flexibility, because certain jobs, like doctors or event planners, naturally have very busy periods.",
        sample2: "I'd prefer employers to focus on results rather than hours. If someone finishes their work in six hours, they should be free to leave, instead of staying late just to look hard-working. That would make people more efficient and happier.",
        why: "The answers give a clear opinion with reasons and a qualification. 'Research suggests that', 'less productive', 'afraid to refuse', 'allow some flexibility', 'focus on results rather than hours' and 'look hard-working' show flexible language.",
      },
    ],
    part3Study: {
      grammar: [
        ["'It depends on whether'", "It depends on whether you chose to be busy", "Says the answer changes with a condition."],
        ["Gerund phrase as a subject", "turning off phone notifications for a few hours makes a huge difference", "Uses an -ing phrase as the subject."],
        ["'prefer' + object + to-infinitive", "I'd prefer employers to focus on results rather than hours", "Says what you want someone else to do."],
      ],
      vocab: [
        ["purpose", "a reason that makes life feel meaningful"],
        ["productive", "doing or achieving a lot"],
        ["interruptions", "things that stop what you are doing"],
        ["flexibility", "the ability to change easily"],
      ],
      phrases: ["take a second job", "first thing in the morning", "makes a huge difference", "free up"],
      idioms: [["a status symbol", "something people show to look important"]],
      sentences: ["Constant interruptions waste far more time than people realise."],
    },
  },
  {
    id: "p2-habit-change",
    part: 2,
    topic: "activities",
    title: "A habit you would like to change",
    cue: "Describe a habit you have that you would like to change.",
    points: ["what the habit is", "when you started doing it", "how it affects you"],
    explain: "and explain how you plan to change it.",
    thinking: [
      "Choose a real, everyday habit you can talk about honestly.",
      "Give an example of a typical moment when the habit happens.",
      "Make the plan specific: one or two clear steps, not just 'try harder'.",
    ],
    samples: [
      {
        approach: "The habit → how it started → the effects → my plan",
        notes: ["checking my phone in bed at night", "started during online classes in the pandemic", "sleep late, tired in the morning, eyes hurt", "phone charges in the kitchen, a paper book instead", "already slept better twice this week"],
        text: `The habit I'd most like to change is looking at my phone in bed at night. I tell myself I'll just check my messages for a minute, and then suddenly it's one o'clock in the morning and I've been watching short videos for over an hour.

I think it started about four years ago, during the pandemic, when all my classes moved online. I was spending the whole day on screens, so it felt normal to keep going at night. At that time I didn't have to get up early, so it didn't seem to matter.

Now, though, it's having a real effect on my life. I have to be at work by eight, so I often get only five or six hours of sleep. I feel tired in the morning, I need two coffees to wake up, and I find it harder to concentrate in meetings. My eyes also hurt sometimes, and I've noticed that I'm more irritable when I haven't slept well.

My plan is fairly simple. Instead of keeping my phone next to my bed, I've started leaving it to charge in the kitchen, and I've bought an old-fashioned alarm clock so I don't need the phone to wake me up. I've also put a paper book on my bedside table, because reading for twenty minutes makes me sleepy, whereas videos keep me awake.

I've only been trying this for a week, and I've already broken the rule twice. But on the nights when I've managed it, I've fallen asleep much faster and woken up feeling better. So I'm optimistic that if I keep going, it'll eventually become a new habit.`,
        why: {
          fc: "Clear and honest, covering every point and ending with a realistic, hopeful conclusion. Linking is natural ('I think it started', 'Now, though', 'My plan is fairly simple', 'But on the nights when', 'So I'm optimistic').",
          lr: "Precise and natural: 'suddenly it's one o'clock', 'having a real effect on', 'harder to concentrate', 'irritable', 'old-fashioned alarm clock', 'bedside table', 'broken the rule'.",
          gra: "Wide, accurate range: present perfect continuous ('I've been watching'), present perfect for recent changes ('I've started leaving'), past continuous for background, 'whereas' for contrast and a first conditional ('if I keep going, it'll').",
          pr: "To imitate: a light, self-mocking tone at the start, clear stress on 'real effect', and a confident, rising finish on 'optimistic'.",
        },
        study: {
          grammar: [
            ["Present perfect for recent changes", "I've started leaving it to charge in the kitchen", "Shows a new action that is still going on."],
            ["'whereas' for contrast", "whereas videos keep me awake", "Contrasts two things."],
            ["First conditional", "if I keep going, it'll eventually become a new habit", "Talks about a likely future result."],
          ],
          vocab: [
            ["pandemic", "a disease that spreads across many countries"],
            ["concentrate", "give all your attention to something"],
            ["irritable", "easily annoyed"],
            ["optimistic", "hopeful about the future"],
          ],
          phrases: ["having a real effect on", "harder to concentrate", "bedside table", "broken the rule"],
          idioms: [["keep going", "continue doing something"]],
          sentences: ["Reading for twenty minutes makes me sleepy, whereas videos keep me awake."],
        },
      },
      {
        approach: "The habit → where it came from → the cost → my plan",
        notes: ["leaving things until the last minute", "since secondary school, it always worked out", "stress, poor quality, missed chances", "break tasks into small steps, fake deadlines", "a friend checks my progress"],
        text: `I'd like to talk about my habit of leaving things until the last minute. Whether it's an assignment, a birthday present or even packing for a trip, I almost always wait until I have no choice.

I've been like this since secondary school. Back then, I could usually stay up late the night before a test and still get a decent mark, so I never had a reason to change. If anything, I felt quite proud that I worked well under pressure.

As I've got older, though, I've realised the habit costs me a lot. The first problem is stress. When everything is done in a rush, I feel anxious and I sleep badly. The second is quality. I know my work would be better if I had time to check it properly, and I've lost marks for silly mistakes that I would have noticed with an extra day. Most importantly, I've missed a couple of real opportunities. Last year I found out about a scholarship that I was perfectly qualified for, but I started the application so late that I couldn't finish it before the deadline.

To change, I'm trying two things. First, I break big tasks into small steps and give each step its own date, so a project feels less overwhelming. Second, I set a fake deadline a few days before the real one and tell a friend about it. She checks on me, and I'd be embarrassed to admit I hadn't started.

It's not easy to change a habit you've had for ten years, but I've already seen a difference. I finished my last report two days early, which has honestly never happened before.`,
        why: {
          fc: "A logical answer that moves from cause to effects to solutions, with clear signposting ('Back then', 'As I've got older, though', 'The first problem', 'The second', 'Most importantly', 'First', 'Second').",
          lr: "Precise and idiomatic: 'until the last minute', 'a decent mark', 'If anything', 'under pressure', 'in a rush', 'silly mistakes', 'perfectly qualified for', 'overwhelming', 'checks on me'.",
          gra: "Accurate range: present perfect with 'since', a second conditional ('if I had time'), a third conditional meaning ('would have noticed'), 'so … that' for result and 'I'd be embarrassed to admit I hadn't started'.",
          pr: "To imitate: an honest, slightly rueful tone, stress on 'real opportunities', and a pleased, lighter delivery at the end.",
        },
        study: {
          grammar: [
            ["Second conditional", "my work would be better if I had time to check it properly", "Talks about an unreal present situation."],
            ["'would have' + past participle", "silly mistakes that I would have noticed with an extra day", "Talks about an unreal past result."],
            ["'Whether it's … or …'", "Whether it's an assignment, a birthday present or even packing for a trip", "Says something is true in every case."],
          ],
          vocab: [
            ["decent", "good enough"],
            ["scholarship", "money given to pay for someone's studies"],
            ["overwhelming", "too big or difficult to deal with"],
            ["embarrassed", "feeling uncomfortable and a little ashamed"],
          ],
          phrases: ["until the last minute", "a decent mark", "in a rush", "checks on me"],
          idioms: [["under pressure", "when there is little time or a lot of stress"]],
          sentences: ["It's not easy to change a habit you've had for ten years, but I've already seen a difference."],
        },
      },
    ],
    language: ["having a real effect on", "harder to concentrate", "broken the rule", "until the last minute", "under pressure", "overwhelming"],
    part3: [
      {
        q: "Why is it so difficult for people to change their habits?",
        tip: "Give two or three reasons.",
        ideas: ["habits are automatic", "short-term pleasure", "stress makes people fall back"],
        sample: "Mainly because habits are automatic. Once we've done something hundreds of times, we do it without thinking, so changing it takes constant effort. Many bad habits also give us a quick reward, like the pleasure of sweet food or the distraction of a phone, while the benefits of changing only appear much later. And when people are stressed or tired, they tend to fall back on old routines.",
        sample2: "I think people often try to change too much at once. If someone decides to exercise daily, eat perfectly and stop using social media all in the same week, they usually give up after a few days.",
        why: "Both answers give developed reasons. 'Without thinking', 'constant effort', 'a quick reward', 'only appear much later', 'fall back on', 'too much at once' and 'give up' show precise, flexible language.",
      },
      {
        q: "Do you think good habits should be taught at school?",
        tip: "Give your opinion with examples.",
        ideas: ["sleep, exercise, saving money", "habits form early", "parents' role"],
        sample: "Yes, I think schools have an important role. Habits form early, so it makes sense to teach children about things like sleep, exercise and managing money while they're young. Schools could also build good habits into the daily timetable, for example by starting the day with some physical activity. Of course, parents matter even more, because children copy what they see at home.",
        sample2: "To some extent, but habits are learned by doing, not by listening to lessons. A school that has healthy food in its canteen probably teaches more than a class about nutrition. Children copy what they see every day.",
        why: "The answers give a clear view with examples and a qualification. 'Habits form early', 'it makes sense to', 'build good habits into', 'Of course', 'To some extent' and 'learned by doing' show range and accuracy.",
      },
      {
        q: "How has technology affected people's daily habits?",
        tip: "Consider positive and negative effects.",
        ideas: ["apps for exercise and learning", "screen time and sleep", "less face-to-face contact"],
        sample: "It's changed almost everything about our routines. On the positive side, apps make it easier to build good habits, such as tracking exercise, learning a language for ten minutes a day or reminding us to drink water. But technology has also created new bad habits. Many people check their phones dozens of times an hour, stay up late watching videos and spend less time talking face to face.",
        sample2: "The biggest change, I think, is that we're rarely bored now. Waiting for a bus used to mean daydreaming or watching people, but now everyone looks at a screen, and I'm not sure that's entirely healthy.",
        why: "Both answers give a balanced view with examples. 'On the positive side', 'tracking exercise', 'dozens of times an hour', 'face to face', 'used to mean', 'daydreaming' and 'not entirely healthy' are natural and precise.",
      },
      {
        q: "Should governments try to change people's unhealthy habits?",
        tip: "Give your view and consider limits.",
        ideas: ["taxes on sugar and tobacco", "health costs for society", "personal freedom"],
        sample: "To a certain extent, yes. Unhealthy habits like smoking or eating too much sugar lead to serious illnesses, and treating them costs public health systems a great deal of money. Measures such as higher taxes on cigarettes or clear warning labels have been quite effective in many countries. However, I don't think governments should control every choice, because adults have the right to make their own decisions.",
        sample2: "I'd prefer governments to make healthy choices easier rather than punish unhealthy ones, for example by building safe cycle lanes or making fresh food cheaper than fast food. Punishment tends to make people resentful, whereas good options change behaviour quietly.",
        why: "The answers give a clear, qualified view. 'To a certain extent', 'lead to serious illnesses', 'costs … a great deal of money', 'quite effective', 'have the right to', 'rather than punish' show flexible language and careful reasoning.",
      },
    ],
    part3Study: {
      grammar: [
        ["'Once' + present perfect", "Once we've done something hundreds of times, we do it without thinking", "Means 'after' and shows a condition."],
        ["'used to' + base form for a past habit", "Waiting for a bus used to mean daydreaming", "Describes something that is no longer true."],
        ["'rather than' + base form", "make healthy choices easier rather than punish unhealthy ones", "Compares two actions."],
      ],
      vocab: [
        ["automatic", "done without thinking"],
        ["reward", "something good you get for an action"],
        ["nutrition", "the food the body needs to stay healthy"],
        ["measures", "official actions to deal with a problem"],
      ],
      phrases: ["without thinking", "fall back on", "too much at once", "face to face"],
      idioms: [["learned by doing", "learned through practice, not from instructions"]],
      sentences: ["Once we've done something hundreds of times, we do it without thinking, so changing it takes constant effort."],
    },
  },
  {
    id: "p2-hard-subject",
    part: 2,
    topic: "work-study",
    title: "A subject you found difficult at school",
    cue: "Describe a subject that you found difficult at school.",
    points: ["what the subject was", "why it was difficult for you", "what you did to improve"],
    explain: "and explain how you feel about this subject now.",
    thinking: [
      "Choose a subject and give one clear example of what you found hard.",
      "Explain what you or someone else did to help, step by step.",
      "Finish with how your feelings changed, which makes the answer more interesting.",
    ],
    samples: [
      {
        approach: "The subject → why it was hard → how I improved → how I feel now",
        notes: ["physics in grade ten", "formulas without meaning, a strict teacher", "a cousin explained with real examples", "practice problems every evening", "now I enjoy science videos"],
        text: `The subject I found most difficult at school was physics, especially when I was in grade ten.

The main problem was that I couldn't see the point of it. Our teacher was very strict, and his lessons were mostly about copying formulas from the board and using them to solve problems. I could memorise the formulas, but I didn't understand what they meant, so as soon as a question was worded slightly differently, I had no idea what to do. After failing two tests in a row, I started to believe I just wasn't a science person, and I dreaded every physics lesson.

Things changed when my cousin, who was studying engineering at university, came to stay with us for the summer. When he saw my homework, he didn't explain the formulas at all at first. Instead, he took me outside and asked me questions, like why a bicycle is easier to ride fast than slowly, or why the bus feels as if it pushes you forward when it stops. Suddenly the formulas started to describe things I could actually see.

After that, I made a habit of doing five practice problems every evening, and whenever I got stuck, I tried to draw the situation before using any formula. It was slow at first, but by the end of the year my marks had gone from the bottom of the class to somewhere near the middle.

I never became brilliant at physics, and I chose to study languages at university. But I don't feel afraid of it any more. In fact, I really enjoy watching science videos online now, and I often think that I didn't hate physics, I just hadn't found the right way to learn it.`,
        why: {
          fc: "A coherent story from problem to solution to reflection, with clear linking ('The main problem was that', 'Things changed when', 'Instead', 'After that', 'In fact').",
          lr: "Precise and natural: 'see the point of it', 'worded slightly differently', 'two tests in a row', 'a science person', 'dreaded', 'got stuck', 'from the bottom of the class'.",
          gra: "Wide, accurate range: a non-defining relative clause ('who was studying engineering'), 'as soon as', 'as if', a comparative ('easier to ride fast than slowly'), past perfect ('my marks had gone', 'hadn't found').",
          pr: "To imitate: a frustrated tone for the early problems, a brighter, quicker pace when the cousin arrives, and stress on 'actually see' and 'the right way'.",
        },
        study: {
          grammar: [
            ["'as soon as' for an immediate result", "as soon as a question was worded slightly differently, I had no idea what to do", "Shows one thing happened right after another."],
            ["'feels as if' for comparison", "why the bus feels as if it pushes you forward", "Describes how something seems."],
            ["Past perfect for an earlier change", "by the end of the year my marks had gone from the bottom of the class to somewhere near the middle", "Shows a change completed before a past time."],
          ],
          vocab: [
            ["formulas", "rules written with numbers and letters, used in science and maths"],
            ["memorise", "learn something so that you remember it exactly"],
            ["dreaded", "felt very worried about something in the future"],
            ["engineering", "the study of designing machines, roads and buildings"],
          ],
          phrases: ["see the point of it", "two tests in a row", "got stuck", "from the bottom of the class"],
          idioms: [["a science person", "someone who is naturally good at science"]],
          sentences: ["I didn't hate physics, I just hadn't found the right way to learn it."],
        },
      },
      {
        approach: "The subject → what made it hard → how I improved → my view now",
        notes: ["history in secondary school", "too many dates and names, long essays", "I joined a history club, visited a museum", "turned dates into timelines and stories", "now my favourite way to understand the news"],
        text: `I'm going to talk about history, which I struggled with for most of secondary school.

The difficulty for me was the sheer amount of information. Every chapter seemed to have dozens of dates, names and battles, and our exams expected us to remember them all and then write long essays under time pressure. I've always been better at subjects with clear right and wrong answers, like maths, so I found history frustrating. I would spend hours reading the textbook, but a week later most of it had disappeared from my head.

What helped was a mixture of things. First, a new teacher started a history club, and I joined mainly because my best friend did. Instead of lectures, the club did activities like role plays, where we acted out important meetings or debates from the past. Then we went on a trip to a museum, and seeing real objects, such as old letters and photographs, made the people in my textbook feel real for the first time.

I also changed the way I studied. Rather than reading the same pages again and again, I drew timelines on large sheets of paper and tried to tell each period as a story, with causes and results. If I could explain to my younger brother why something happened, I knew I really understood it.

My grades improved steadily, and by my final year history had become one of my better subjects. These days I actually think it's one of the most useful things I studied, because it helps me understand the news. When something happens in the world, I often find myself wondering what led to it, which is exactly the kind of question history taught me to ask.`,
        why: {
          fc: "Well structured with clear signposting ('The difficulty for me was', 'What helped was', 'First', 'Then', 'I also changed', 'These days') and a strong, relevant conclusion.",
          lr: "Precise and varied: 'the sheer amount of', 'under time pressure', 'frustrating', 'disappeared from my head', 'role plays', 'acted out', 'timelines', 'improved steadily', 'what led to it'.",
          gra: "Accurate range: 'would' for past habits, a cleft sentence ('What helped was'), relative clauses with 'where' and 'which', 'Rather than' + -ing, a conditional ('If I could explain'), past perfect ('had become').",
          pr: "To imitate: a slower, heavier pace for the difficulties, a more energetic tone for the club and museum, and clear stress on 'real' and 'useful'.",
        },
        study: {
          grammar: [
            ["'would' for past habits", "I would spend hours reading the textbook", "Describes something you did often in the past."],
            ["Cleft sentence with 'What'", "What helped was a mixture of things", "Puts the focus on the main point."],
            ["'Rather than' + -ing", "Rather than reading the same pages again and again", "Says what you did instead of something else."],
          ],
          vocab: [
            ["frustrating", "making you feel annoyed because you cannot succeed"],
            ["lectures", "long talks given to teach people"],
            ["timelines", "lines showing events in the order they happened"],
            ["steadily", "slowly and regularly"],
          ],
          phrases: ["the sheer amount of", "under time pressure", "role plays", "what led to it"],
          idioms: [["disappeared from my head", "was completely forgotten"]],
          sentences: ["If I could explain to my younger brother why something happened, I knew I really understood it."],
        },
      },
    ],
    language: ["see the point of it", "two tests in a row", "got stuck", "the sheer amount of", "under time pressure", "improved steadily"],
    part3: [
      {
        q: "Why do some students find certain subjects difficult?",
        tip: "Give two or three reasons.",
        ideas: ["teaching style", "lack of confidence", "different strengths"],
        sample: "There are several reasons. Sometimes it's the teaching style. If a subject is taught only through memorising facts, students who need to understand ideas deeply can struggle. Confidence is another big factor. After a few bad marks, many students decide they're 'bad at' something, and that belief makes them try less. And of course people simply have different strengths, so a subject that comes easily to one person might be hard work for another.",
        sample2: "I think a lot of it is about gaps. If a student misses one important idea in maths or science, everything that builds on it becomes confusing, so the difficulty grows year after year. That's why early support matters so much.",
        why: "Both answers give developed reasons. 'Teaching style', 'understand ideas deeply', 'another big factor', 'comes easily to', 'hard work for another', 'builds on it' and 'year after year' show precise, flexible language.",
      },
      {
        q: "Should students be allowed to choose which subjects they study?",
        tip: "Consider both sides and give your view.",
        ideas: ["motivation and interest", "need for a broad education", "choose later, not too young"],
        sample: "I think students should have more choice as they get older, but not completely. Young children need a broad education, because they don't yet know what they're good at or what careers might suit them. By the age of fifteen or sixteen, though, letting students focus on subjects they enjoy can really improve their motivation. So ideally there'd be a core of compulsory subjects, plus a growing number of options.",
        sample2: "Yes, to a large extent. Forcing teenagers to spend hours on subjects they'll never use can make them lose interest in learning altogether. I'd keep a strong core, such as reading, writing and basic maths, and let students choose more of the rest.",
        why: "The answers give a clear, balanced view. 'A broad education', 'might suit them', 'improve their motivation', 'a core of compulsory subjects', 'to a large extent' and 'lose interest … altogether' show range and accuracy.",
      },
      {
        q: "What makes a good teacher?",
        tip: "Name two or three qualities and explain them.",
        ideas: ["patience", "clear explanations with examples", "believing in students"],
        sample: "In my experience, the best teachers combine patience with high expectations. They're willing to explain something several times in different ways, but they still push students to do their best. Clear explanations with real-life examples are important too, because they make abstract ideas easier to grasp. Perhaps most of all, a good teacher believes in every student, including the ones who are struggling.",
        sample2: "I'd say enthusiasm. If a teacher clearly loves their subject, that energy spreads to the class, and students start to care about it too. Knowledge matters, of course, but a bored teacher rarely produces curious students.",
        why: "Both answers name qualities with clear explanations. 'Combine patience with high expectations', 'push students to', 'abstract ideas', 'easier to grasp', 'perhaps most of all', 'enthusiasm' and 'that energy spreads' are natural and precise.",
      },
      {
        q: "How has technology changed the way students learn difficult subjects?",
        tip: "Consider benefits and problems.",
        ideas: ["videos explain step by step", "practice apps with feedback", "copying answers, distraction"],
        sample: "It's made a huge difference. If students don't understand a lesson, they can now watch a video that explains it step by step, as many times as they need. Practice apps can also give instant feedback, so mistakes are corrected straight away. The downside is that it's very easy to find answers online, so some students copy solutions without understanding them, and phones can be a constant distraction while studying.",
        sample2: "I think the biggest benefit is for shy students. Many people are embarrassed to ask questions in class, but online they can learn at their own pace without anyone watching. They can also replay a difficult explanation as many times as they need.",
        why: "The answers give a balanced view with examples. 'Made a huge difference', 'step by step', 'instant feedback', 'straight away', 'The downside is that', 'a constant distraction' and 'at their own pace' show flexible language.",
      },
    ],
    part3Study: {
      grammar: [
        ["Conditional with 'If' for a general truth", "If a subject is taught only through memorising facts, students … can struggle", "Says what usually happens in a situation."],
        ["'as' + comparative clause", "students should have more choice as they get older", "Shows two things changing together."],
        ["Passive with 'are corrected'", "so mistakes are corrected straight away", "Focuses on the action, not who does it."],
      ],
      vocab: [
        ["compulsory", "something you must do"],
        ["motivation", "the wish to do something"],
        ["abstract", "based on ideas, not real objects"],
        ["enthusiasm", "a strong feeling of interest and excitement"],
      ],
      phrases: ["comes easily to", "a broad education", "step by step", "at their own pace"],
      idioms: [["easier to grasp", "easier to understand"]],
      sentences: ["If a teacher clearly loves their subject, that energy spreads to the class, and students start to care about it too."],
    },
  },
];
