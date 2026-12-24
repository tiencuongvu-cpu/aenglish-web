import type { Part2Card } from "../types";

export const PART2_J: Part2Card[] = [
  {
    id: "p2-news-story",
    part: 2,
    topic: "media",
    title: "A news story that interested you",
    cue: "Describe a news story that you found interesting.",
    points: ["what the story was about", "when and where you heard about it", "what happened"],
    explain: "and explain why you found it interesting.",
    thinking: [
      "Pick a story you can summarise in three or four sentences, ideally a positive or surprising one.",
      "Say where you read or saw it: a site, a TV programme, a friend sharing it.",
      "For 'why interesting', link it to your values or to a wider issue, not just 'it was surprising'.",
    ],
    samples: [
      {
        approach: "Summary → details → wider meaning",
        notes: ["teacher cycling 20 km to remote village school", "read on a news site, shared in family group", "every day for 15 years, mountains", "students' results, donations after story", "dedication; teaching; I'm training to teach"],
        text: `A news story that really stayed with me was about a primary school teacher in a mountainous province in northern Vietnam, which I read about last year on a news website after my aunt shared it in our family chat group.

The story was about a woman who had been cycling about twenty kilometres every day, along steep mountain roads, to teach at a tiny village school. She'd been doing it for fifteen years. In the rainy season, the roads turned to mud, and she sometimes had to push her bike for long stretches or sleep at the school when landslides blocked the way.

What made the story remarkable was not just her effort but the results. When she started, most children in the village left school after Grade 5. By the time the article was written, several of her former students had gone to high school in the town, and one had even become a teacher herself and returned to work alongside her.

After the article went viral, people across the country donated money, and a company gave her an electric motorbike, which I thought was a lovely ending.

I found it interesting for a personal reason: I'm training to become a teacher, and sometimes I complain about small things, like a long bus ride or noisy classes. Her story put that in perspective. It also made me think about inequality in education. Children in cities have so many opportunities, while children in remote areas depend on the commitment of individuals like her. I think stories like this matter because they remind us that real change often comes from ordinary people doing extraordinary things quietly, day after day.`,
        why: {
          fc: "Clear structure: the source, the summary, a key turn ('What made the story remarkable'), the outcome and a personal and wider reflection. Natural, extended development without hesitation.",
          lr: "Precise and expressive: 'stayed with me', 'mountainous province', 'long stretches', 'landslides', 'went viral', 'put that in perspective', 'inequality', 'commitment', 'extraordinary things quietly'.",
          gra: "Excellent range: past perfect continuous ('had been cycling'), passive ('was written'), 'By the time…', 'not just… but…', relative clauses, and contrast with 'while'. Fully accurate.",
          pr: "To imitate: emphasis on 'FIFteen YEARS', a warm tone for the lovely ending, and clear rhythm in 'ORdinary people doing extraORdinary things'.",
        },
        study: {
          grammar: [
            ["Past perfect continuous for duration", "She'd been doing it for fifteen years.", "Shows how long something had continued."],
            ["'not just … but …'", "What made the story remarkable was not just her effort but the results", "Adds a stronger second point."],
            ["'By the time' + past passive", "By the time the article was written, several of her former students had gone to high school", "Shows results up to a past moment."],
          ],
          vocab: [
            ["mountainous", "having many mountains"],
            ["landslides", "masses of earth sliding down a hill"],
            ["remarkable", "unusual and impressive"],
            ["inequality", "an unfair difference between groups"],
            ["commitment", "dedication to a task"],
          ],
          phrases: ["really stayed with me", "for long stretches", "went viral", "put that in perspective", "day after day"],
          idioms: [
            ["went viral", "go viral = spread very quickly online"],
            ["stayed with me", "stay with someone = be remembered for a long time"],
          ],
          sentences: ["real change often comes from ordinary people doing extraordinary things quietly, day after day"],
        },
      },
      {
        approach: "A science story: discovery and debate",
        notes: ["rare giant turtle found near Hanoi", "TV news + online", "giant softshell turtle, lake", "DNA in water samples, then female confirmed", "hope, conservation; science can be exciting"],
        text: `The news story I'd like to talk about was a piece of environmental news from a couple of years ago: scientists in Vietnam confirmed that a very rare turtle was still living in a lake near Hanoi.

I first heard about it on the evening TV news, and then I read more detailed articles online because it caught my imagination. The animal is a kind of giant softshell turtle, one of the rarest turtles in the world. For years, it was believed that only one or two were left anywhere, and many people thought the species was basically finished.

What happened was quite clever. Searching a big lake with nets would have taken years and been risky for such a rare animal. Instead, scientists first collected water samples and analysed the DNA in them, tiny traces that animals leave in the water. The results showed that a giant turtle was living there, and later checks confirmed it was a female. This was huge news, because there's a male in a zoo in China, and a female in the wild means there's at least a small chance of the species surviving.

I found it interesting for two reasons. Firstly, I was fascinated by the method. I had no idea you could identify an animal just from a bottle of water; it made science sound like detective work. Secondly, it felt like a rare piece of hopeful environmental news. Most stories about nature are about destruction and extinction, so it was encouraging to hear that it's not always too late. It actually made me read more about conservation and follow a couple of wildlife organisations online.`,
        why: {
          fc: "Well organised: source, background, what happened, why it matters and two clearly signposted reasons. Explanations of a complex idea are clear and fluent.",
          lr: "Precise and varied: 'caught my imagination', 'species', 'analysed the DNA', 'tiny traces', 'in the wild', 'detective work', 'destruction and extinction', 'conservation'.",
          gra: "Varied structures: passive with 'it was believed that', past continuous, unreal past ('would have taken years'), relative clauses, 'a chance of the species surviving', and 'Firstly… Secondly…'.",
          pr: "To imitate: excitement in 'This was HUGE news', clear stress on technical terms, and a hopeful, lifting intonation at the end.",
        },
        study: {
          grammar: [
            ["Impersonal passive 'it was believed that'", "For years, it was believed that only one or two were left anywhere", "Reports general belief formally."],
            ["'would have' + past participle for an unreal past", "Searching a big lake with nets would have taken years", "Talks about a method that wasn't used."],
            ["'a chance of' + noun + -ing", "at least a small chance of the species surviving", "Talks about possibility."],
          ],
          vocab: [
            ["species", "a group of similar animals or plants"],
            ["analysed", "examined in detail"],
            ["traces", "very small amounts"],
            ["extinction", "when a species no longer exists"],
            ["conservation", "protecting nature"],
          ],
          phrases: ["caught my imagination", "one of the rarest turtles in the world", "in the wild", "detective work", "a rare piece of hopeful environmental news"],
          idioms: [["caught my imagination", "catch someone's imagination = make them very interested"]],
          sentences: ["Most stories about nature are about destruction and extinction, so it was encouraging to hear that it's not always too late."],
        },
      },
    ],
    language: ["really stayed with me", "went viral", "put that in perspective", "caught my imagination", "in the wild", "day after day"],
    part3: [
      {
        q: "How do most people get their news today?",
        tip: "Compare sources and generations.",
        ideas: ["social media, phones", "TV for older people", "news apps"],
        sample: "Most young people get their news from social media, often without looking for it; it just appears in their feed. Older people still rely more on television and, to some extent, newspapers. News apps and websites are somewhere in between. The danger is that social media algorithms show people more of what they already agree with, so two people can get completely different pictures of the same event without realising it.",
        sample2: "Increasingly through short videos. Platforms like TikTok have become a major source of news for teenagers, which is fast and engaging but often lacks context. A one-minute clip simply can't explain a complicated issue properly, however entertaining it is.",
        why: "Both answers describe sources clearly and compare groups or evaluate quality. Phrases like 'appears in their feed', 'to some extent', 'somewhere in between' and 'often lacks context' show precise, natural vocabulary.",
      },
      {
        q: "Why is there so much negative news?",
        tip: "Explain causes in the media and in human psychology.",
        ideas: ["bad news attracts attention", "clicks and money", "important problems"],
        sample: "Partly because of human psychology: we pay more attention to threats than to good news, so negative stories get more clicks and views. Since media companies earn money from attention, they have an incentive to focus on conflict and disasters. That said, I think audiences are partly responsible too. If people chose to read and share more solution-focused stories, media companies would quickly produce more of them.",
        sample2: "Some negative news is necessary, because people need to know about problems in order to solve them. But slow positive changes, like falling child mortality, rarely make headlines, because they don't happen on a single day.",
        why: "The answers explain causes thoughtfully, one psychological and economic, the other structural. Vocabulary such as 'incentive', 'child mortality' and 'make headlines' and the clear cause–effect reasoning show Band 9 depth.",
      },
      {
        q: "How can people tell whether a news story is true?",
        tip: "Give practical strategies.",
        ideas: ["check the source", "compare several outlets", "be careful with emotional headlines"],
        sample: "The first step is to check the source: is it a reputable news organisation or an anonymous page? It's also wise to see whether other reliable outlets are reporting the same story. And people should be suspicious of headlines designed to make them angry or shocked. Checking the date is useful as well, because old stories are often shared as if they were new, and fact-checking websites can quickly show whether a popular claim has already been proved false.",
        sample2: "Looking at the date and the evidence helps a lot. Old photos are often reshared as if they were new. If a story doesn't mention where the information came from or quote real people, that's a warning sign.",
        why: "Both answers offer practical, well-explained strategies. Words like 'reputable', 'anonymous', 'outlets', 'reshared as if they were new' and 'a warning sign' show precise, sophisticated language.",
      },
      {
        q: "Should news be free?",
        tip: "Give a balanced view.",
        ideas: ["access for everyone", "quality journalism costs money", "ads and clickbait"],
        sample: "Ideally, basic news should be accessible to everyone, because an informed public is essential in any society. But good journalism is expensive; investigations take months. When news is free, it often depends on advertising, which can push media towards clickbait. Some news organisations also rely on donations from readers, and I think that model is promising, because it keeps the news free for people who can't pay while still funding serious journalism.",
        sample2: "I think a mixed model works best. Important public information, like health warnings, should always be free, while in-depth reporting could be paid for by subscriptions. Some public funding for independent media could also help.",
        why: "The answers weigh benefits and costs and propose a nuanced solution. Phrases such as 'an informed public', 'investigations take months', 'clickbait', 'in-depth reporting' and 'subscriptions' demonstrate a wide, precise range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'designed to' + verb", "headlines designed to make them angry or shocked", "Shows the purpose behind something."],
        ["Passive 'are often reshared as if they were'", "Old photos are often reshared as if they were new", "Describes misleading behaviour."],
        ["'could be paid for by'", "in-depth reporting could be paid for by subscriptions", "Suggests a solution in the passive."],
      ],
      vocab: [
        ["incentive", "a reason to do something"],
        ["reputable", "having a good reputation"],
        ["outlets", "news organisations"],
        ["clickbait", "headlines made only to get clicks"],
        ["subscriptions", "regular payments to receive a service"],
      ],
      phrases: ["appears in their feed", "often lacks context", "make headlines", "a warning sign", "an informed public"],
      idioms: [["make headlines", "be reported widely in the news"]],
      sentences: ["A one-minute clip simply can't explain a complicated issue properly, however entertaining it is."],
    },
  },
  {
    id: "p2-meaningful-song",
    part: 2,
    topic: "media",
    title: "A song that means a lot to you",
    cue: "Describe a song that means a lot to you.",
    points: ["what the song is", "when you first heard it", "what it is about"],
    explain: "and explain why it is meaningful to you.",
    thinking: [
      "You don't need to sing or quote lyrics exactly; describe the mood, the melody and the message.",
      "A strong memory linked to the song is the best way to explain why it matters.",
      "Use feeling words: nostalgic, uplifting, bittersweet, calming.",
    ],
    samples: [
      {
        approach: "Memory → song's message → meaning now",
        notes: ["old Vietnamese song about mother", "first heard: grandma singing while cooking", "simple melody, guitar", "sacrifice, love", "left home for uni; homesick; call mum"],
        text: `The song that means the most to me is an old Vietnamese song about a mother's love. It's quite simple, just a gentle melody, usually played on acoustic guitar, and most Vietnamese people know it.

I first heard it when I was very small, because my grandmother used to sing it while she was cooking. I'd sit on the kitchen floor playing, and she'd hum it over and over. At the time, I didn't understand the words; I just liked the tune because it felt calm and safe.

The lyrics describe a mother who works hard all her life, gets up before dawn, and gives everything to her children without ever asking for anything in return. There's a line comparing a mother's love to an endless river, which is quite a common image in Vietnamese poetry, but in the song it feels very personal.

It became really meaningful to me when I moved away from home to go to university. In my first few months in Hanoi, I was very homesick. One evening, I was sitting alone in my dormitory room, and someone in the next room started playing that song on a guitar. I suddenly found myself in tears. It brought back the smell of my grandmother's kitchen, and it made me realise how much my mother had sacrificed so that I could study.

That night I called my mum and talked to her for over an hour, which I hadn't done for weeks. Now, whenever I hear the song, I feel a mixture of nostalgia and gratitude. It's a bittersweet feeling, but a good one, and it reminds me to call home more often.`,
        why: {
          fc: "Emotionally coherent: the song, the childhood memory, the meaning of the lyrics, a turning point and a present-day reflection. Smooth, natural linking.",
          lr: "Precise music and emotion vocabulary: 'gentle melody', 'acoustic guitar', 'hum it over and over', 'tune', 'lyrics', 'homesick', 'found myself in tears', 'nostalgia and gratitude', 'bittersweet'.",
          gra: "Range: 'used to' and 'would' for past habits, past continuous for background, participle phrase ('comparing a mother's love to'), past perfect ('had sacrificed', 'hadn't done'), 'so that' purpose.",
          pr: "To imitate: a soft, slower delivery in the dormitory scene, and stress on 'nosTALgia and graTItude'.",
        },
        study: {
          grammar: [
            ["'would' for past habits in a scene", "I'd sit on the kitchen floor playing, and she'd hum it over and over", "Paints a repeated childhood moment."],
            ["'found myself' + phrase", "I suddenly found myself in tears", "Describes an unexpected reaction."],
            ["Past perfect for an earlier sacrifice", "it made me realise how much my mother had sacrificed so that I could study", "Shows an action before the moment of realising."],
          ],
          vocab: [
            ["melody", "the tune of a song"],
            ["lyrics", "the words of a song"],
            ["homesick", "missing home"],
            ["nostalgia", "a happy-sad feeling about the past"],
            ["bittersweet", "happy and sad at the same time"],
          ],
          phrases: ["a gentle melody", "hum it over and over", "without ever asking for anything in return", "found myself in tears", "a mixture of nostalgia and gratitude"],
          idioms: [["brought back the smell of my grandmother's kitchen", "bring back = make you remember"]],
          sentences: ["It's a bittersweet feeling, but a good one, and it reminds me to call home more often."],
        },
      },
      {
        approach: "An uplifting song linked to a challenge",
        notes: ["English pop song, upbeat, about not giving up", "first heard: exam year, gym playlist", "repeated chorus, strong beat", "ran every morning before national exam", "now: motivation; improved English via lyrics"],
        text: `The song I'd like to talk about is an upbeat English pop song about refusing to give up when life knocks you down. I won't try to sing it, don't worry!

I first heard it during my final year of high school, which was probably the most stressful year of my life because of the national university entrance exam. A friend added it to a running playlist she made for me, because I'd started running in the mornings to deal with stress.

Musically, it's quite simple: a strong drum beat, a catchy guitar riff and a chorus that repeats the idea of getting back up every time you fall. The verses describe someone who keeps failing, losing a job, a relationship, a competition, but the chorus turns all of that into energy. It's impossible to listen to it and stay sitting down.

That year, I played it almost every morning while I was running around the lake near my house at half past five. On days when I'd done badly in a practice test, I'd turn the volume up and run faster. It sounds a bit dramatic, but it genuinely kept me going. On the morning of the actual exam, I listened to it on the way to the exam centre, and I walked in feeling surprisingly confident.

It's meaningful to me for two reasons. Emotionally, it reminds me that I got through a really difficult period. And it also helped my English, funnily enough. I looked up every line of the lyrics, and I learned a lot of useful phrasal verbs from it, like 'knock down' and 'get back up'. I still use it for motivation before anything difficult, including this speaking test, to be honest.`,
        why: {
          fc: "Engaging and well-structured, with humour, a clear description of the song, a vivid routine and two signposted reasons. A natural, witty ending links back to the test.",
          lr: "Music vocabulary ('upbeat', 'drum beat', 'catchy guitar riff', 'chorus', 'verses') and idioms ('knocks you down', 'kept me going', 'turn the volume up', 'got through', 'funnily enough').",
          gra: "Wide range: 'refusing to give up', past perfect ('I'd started', 'I'd done badly'), 'would' for habits, 'impossible to… and stay sitting down', participle phrases, and accurate relative clauses.",
          pr: "To imitate: a lively, energetic tone, light humour in the asides, and stress on 'GENuinely kept me GOing'.",
        },
        study: {
          grammar: [
            ["'refusing to' + verb", "an upbeat English pop song about refusing to give up when life knocks you down", "A gerund after a preposition."],
            ["'impossible to … and stay …'", "It's impossible to listen to it and stay sitting down.", "Emphasises a strong effect."],
            ["'On days when I'd …, I'd …'", "On days when I'd done badly in a practice test, I'd turn the volume up and run faster", "A conditional-like past habit."],
          ],
          vocab: [
            ["upbeat", "cheerful and positive"],
            ["catchy", "easy to remember"],
            ["riff", "a short repeated musical phrase"],
            ["chorus", "the repeated part of a song"],
            ["verses", "the parts of a song between choruses"],
          ],
          phrases: ["life knocks you down", "a catchy guitar riff", "turn the volume up", "kept me going", "funnily enough"],
          idioms: [
            ["kept me going", "keep someone going = give them energy to continue"],
            ["got through a really difficult period", "get through = survive a hard time"],
          ],
          sentences: ["It sounds a bit dramatic, but it genuinely kept me going."],
        },
      },
    ],
    language: ["a gentle melody", "hum it over and over", "found myself in tears", "bittersweet", "a catchy riff", "kept me going"],
    part3: [
      {
        q: "Why do people listen to music?",
        tip: "Give emotional, social and practical reasons.",
        ideas: ["mood", "memories", "concentration, exercise"],
        sample: "Mainly to change or express their mood. Music can calm you down, cheer you up or help you feel your sadness instead of hiding it. It's also connected to memories; a song can take you back to a particular summer or person instantly. Personally, I use music to focus: when I'm studying, instrumental music helps me block out noise, whereas songs with lyrics are too distracting because I start singing along.",
        sample2: "For many people, the reasons are quite practical. Many people use music to concentrate, to make exercise less boring or to fill the silence on a long commute. And sharing music is a social thing; friendships often start with discovering you like the same bands.",
        why: "Both answers give varied, developed reasons with examples. Phrases like 'cheer you up', 'take you back to', 'fill the silence' and 'a long commute' show natural, precise language.",
      },
      {
        q: "Is traditional music still popular in your country?",
        tip: "Describe the situation and changes.",
        ideas: ["older people, festivals", "young people: pop", "fusion trend"],
        sample: "Among older people, yes, and it's still played at festivals and ceremonies. Most young people listen to Vietnamese pop or Korean and Western music. However, there's an interesting trend of young artists mixing traditional instruments, like the bamboo flute, with modern beats. Some of these songs have become really popular online, which suggests young people aren't rejecting their musical heritage; they just want it in a form that feels like their own.",
        sample2: "It's not as popular as it used to be in daily life, but there's growing pride in it. Some traditional forms, like ca tru, have been recognised internationally, and that has encouraged young people to learn about them.",
        why: "The answers describe the situation, distinguish groups and identify trends. Passive forms ('is still played', 'have been recognised') and phrases like 'mixing traditional instruments… with modern beats' show Band 9 range.",
      },
      {
        q: "Should music be a compulsory subject at school?",
        tip: "Give a view with reasons.",
        ideas: ["creativity, discipline", "not everyone musical", "time for core subjects"],
        sample: "I think basic music education should be compulsory in primary school. Learning to sing or play an instrument develops listening skills, memory and discipline. At secondary level, it could become optional, so students who aren't interested can focus on other subjects. I also think music lessons can help students who struggle academically, because some children who find maths hard can be very talented musically, and success in one area builds confidence in others.",
        sample2: "Yes, but the focus should be on enjoyment rather than exams. If music lessons are just memorising theory for tests, students will hate them. Playing together in a group, even simple instruments, teaches cooperation and confidence.",
        why: "Both answers take a reasoned position and add sensible conditions. Vocabulary such as 'compulsory', 'optional', 'discipline', 'cooperation' and the conditional structures show precise, coherent argument.",
      },
      {
        q: "How has technology changed the music industry?",
        tip: "Discuss effects on listeners and artists.",
        ideas: ["streaming", "anyone can publish", "artists earn less from sales"],
        sample: "Streaming has completely changed how people listen; instead of buying albums, they pay a monthly fee and have access to almost every song. For artists, it's easier than ever to publish music online and find an audience without a record label. Another change is that short video platforms now decide which songs become hits, as a fifteen-second clip can make an old song popular again almost overnight.",
        sample2: "The downside is that most artists earn very little from streaming, so they depend more on concerts and merchandise. Also, because songs need to grab attention quickly on short-video apps, some people feel music is becoming shorter and more repetitive.",
        why: "The answers analyse different effects with clear examples, including drawbacks. Phrases like 'a record label', 'merchandise', 'grab attention quickly' and 'shorter and more repetitive' show sophisticated, precise vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["'instead of' + gerund", "help you feel your sadness instead of hiding it", "Contrasts two reactions."],
        ["Present perfect passive", "Some traditional forms, like ca tru, have been recognised internationally", "Shows a recent achievement."],
        ["'easier than ever'", "it's easier than ever to publish music online", "A strong comparative."],
      ],
      vocab: [
        ["commute", "the journey to work or school"],
        ["ceremonies", "formal events"],
        ["compulsory", "required by rules"],
        ["merchandise", "products sold with an artist's name"],
        ["repetitive", "repeating the same thing too much"],
      ],
      phrases: ["cheer you up", "take you back to", "fill the silence", "a record label", "grab attention quickly"],
      idioms: [["cheer you up", "make you feel happier"]],
      sentences: ["Music can calm you down, cheer you up or help you feel your sadness instead of hiding it."],
    },
  },
  {
    id: "p2-protect-environment",
    part: 2,
    topic: "nature",
    title: "Something you do to protect the environment",
    cue: "Describe something you do to help protect the environment.",
    points: ["what you do", "when you started doing it", "how you do it"],
    explain: "and explain why you think it is important.",
    thinking: [
      "Choose one specific habit, not a list of general ideas. Details make it believable.",
      "Explain how it started; a moment or a person gives a natural story.",
      "Discuss its importance honestly: small actions alone vs inspiring others, habits, wider change.",
    ],
    samples: [
      {
        approach: "Habit → origin → how → why it matters",
        notes: ["refuse single-use plastic", "since 2022 beach clean-up", "own bottle, cup, cloth bag, metal straw", "street vendors laugh, then used to it", "small but spreads; friends copied"],
        text: `Something I've been doing for a few years now is trying to avoid single-use plastic as much as I can.

It started in 2022, when I joined a beach clean-up in Da Nang with some volunteers from my university. In just two hours, our group of about twenty people collected over fifty bags of rubbish, and most of it was plastic: bottles, straws, food containers and countless little bags. What shocked me most was that a lot of it was exactly the kind of stuff I used every day without thinking.

So I made some simple changes. I always carry a water bottle, a reusable cup and a cloth bag in my backpack, and I keep a metal straw and a small box in there too. When I buy bubble tea or takeaway food, I ask the vendor to use my cup or box instead of plastic. At first, some of them looked at me as if I were slightly crazy, and one lady near my house laughed at me. But now she's used to it, and she even gives me a small discount because I save her the cost of a cup.

I think it's important for two reasons. Firstly, the numbers add up. I worked out that I probably avoid around five hundred plastic items a year, which isn't huge, but it's not nothing either. Secondly, and maybe more importantly, habits spread. Several of my friends started bringing their own cups after seeing me do it, and our class even persuaded the university canteen to offer a discount for people who bring their own containers. I don't think individuals can solve the plastic problem alone, but small actions can change what people see as normal, and that's how bigger changes begin.`,
        why: {
          fc: "Clear structure with a triggering event, specific actions, a humorous reaction and two signposted reasons. Linking is natural and the conclusion is mature and balanced.",
          lr: "Precise environmental vocabulary: 'single-use plastic', 'beach clean-up', 'volunteers', 'countless', 'reusable', 'takeaway', 'add up', 'what people see as normal'.",
          gra: "Range and accuracy: present perfect continuous ('I've been doing'), cleft ('What shocked me most was that'), 'as if I were', 'used to it', 'after seeing me do it', and a 'not… but…' contrast.",
          pr: "To imitate: emphasis on 'over FIFty BAGS', light humour for 'slightly crazy', and stress on 'HABits SPREAD'.",
        },
        study: {
          grammar: [
            ["Present perfect continuous for an ongoing habit", "Something I've been doing for a few years now is trying to avoid single-use plastic", "Shows a habit that continues."],
            ["'as if' + 'were' (unreal)", "some of them looked at me as if I were slightly crazy", "Describes how someone reacted."],
            ["'isn't huge, but it's not nothing either'", "which isn't huge, but it's not nothing either", "A natural way to show modest importance."],
          ],
          vocab: [
            ["single-use", "used once and thrown away"],
            ["volunteers", "people who work without pay"],
            ["countless", "too many to count"],
            ["reusable", "can be used again"],
            ["persuaded", "made someone agree by giving reasons"],
          ],
          phrases: ["as much as I can", "a beach clean-up", "without thinking", "the numbers add up", "what people see as normal"],
          idioms: [["the numbers add up", "small amounts become large over time"]],
          sentences: ["small actions can change what people see as normal, and that's how bigger changes begin"],
        },
      },
      {
        approach: "A family habit: composting and growing vegetables",
        notes: ["compost kitchen scraps, grow veg on rooftop", "started during Covid, with mum", "bucket, layers, 2 months", "herbs, morning glory, tomatoes", "less waste, less packaging, teach younger brother"],
        text: `The thing I do to protect the environment is composting our kitchen waste and using it to grow vegetables on the roof of our house.

My mum and I started it during the Covid lockdowns, when we were stuck at home and looking for something useful to do. We watched a few videos online and realised that almost half our rubbish was food waste, like vegetable peelings, fruit skins and coffee grounds, which could easily be turned into fertiliser instead of being sent to a landfill.

The process is quite simple. We have two large plastic buckets with holes drilled in them. We put in layers of food scraps and dry leaves, and every few days we mix it up. After about two months, it turns into dark, rich soil that smells like a forest. We use that soil in containers on the roof, where we grow herbs, morning glory, chillies and tomatoes. In summer, we hardly need to buy vegetables at all.

I think it's important for a few reasons. Our rubbish has gone down noticeably; we only put out one bag a week now instead of three. We also buy fewer vegetables wrapped in plastic. But what I value most is the change in how my family thinks about food. My little brother, who used to refuse to eat greens, now eats them happily because he helped grow them. And when you see how much effort it takes to grow one tomato, you become much less willing to throw food away.

I know a rooftop garden won't save the planet, but it's taught us to see waste as a resource, and I think that way of thinking is exactly what we need more of.`,
        why: {
          fc: "Logical and engaging: what, how it began, the process, results and reasons, ending with a strong conclusion. Fluent, with effective use of contrast and examples.",
          lr: "Precise and natural: 'composting', 'vegetable peelings', 'coffee grounds', 'fertiliser', 'landfill', 'drilled', 'scraps', 'morning glory', 'see waste as a resource'.",
          gra: "Varied structures: passive infinitive ('could easily be turned into', 'instead of being sent'), 'used to refuse', 'how much effort it takes to', present perfect for results, and relative clauses.",
          pr: "To imitate: a clear, instructional pace for the process, a smile in the brother anecdote, and stress on 'WASTE as a REsource'.",
        },
        study: {
          grammar: [
            ["Passive infinitive after 'could'", "which could easily be turned into fertiliser instead of being sent to a landfill", "Talks about what can be done with something."],
            ["'how much effort it takes to'", "when you see how much effort it takes to grow one tomato", "Emphasises difficulty."],
            ["'what we need more of'", "that way of thinking is exactly what we need more of", "A natural ending with a preposition."],
          ],
          vocab: [
            ["composting", "turning food waste into soil"],
            ["peelings", "the skin removed from fruit or vegetables"],
            ["fertiliser", "a substance that helps plants grow"],
            ["landfill", "a place where rubbish is buried"],
            ["resource", "something useful that can be used"],
          ],
          phrases: ["stuck at home", "turned into fertiliser", "dark, rich soil", "has gone down noticeably", "see waste as a resource"],
          idioms: [["won't save the planet", "a modest admission that one action is small"]],
          sentences: ["when you see how much effort it takes to grow one tomato, you become much less willing to throw food away"],
        },
      },
    ],
    language: ["single-use plastic", "the numbers add up", "what people see as normal", "turned into fertiliser", "has gone down noticeably", "see waste as a resource"],
    part3: [
      {
        q: "What can individuals do to protect the environment?",
        tip: "Give several practical actions.",
        ideas: ["reduce plastic, waste", "public transport, energy", "vote, influence"],
        sample: "Quite a lot in daily life: reducing plastic, saving energy at home, using public transport or cycling when possible, and wasting less food. Individuals can also influence others, by choosing companies with better environmental practices and by talking about these issues with friends and family. Small changes might seem pointless on their own, but when millions of people make them, they add up, and they also send a message to businesses and governments about what people care about.",
        sample2: "I think the most powerful thing individuals can do is change their consumption. Buying fewer things, repairing instead of replacing, and choosing second-hand products all reduce waste and the energy used in production. Those choices also send a message to companies.",
        why: "Both answers list practical actions and explain their impact, with the second focusing on a key idea. Phrases such as 'environmental practices', 'change their consumption' and 'repairing instead of replacing' show precise vocabulary.",
      },
      {
        q: "Is the environment mainly the responsibility of governments or individuals?",
        tip: "Compare and conclude.",
        ideas: ["governments: laws, scale", "individuals: habits", "companies too"],
        sample: "Mainly governments, in my opinion, because they can make changes on a large scale through laws, taxes and investment in clean energy. Individual actions matter, but they're limited if, for example, there's no recycling system or public transport to use. In my city, for example, people were much more willing to sort their rubbish once the council provided separate bins and collected them regularly, which shows how much depends on the system.",
        sample2: "It has to be shared. Governments set the rules and build infrastructure, companies decide how products are made, and individuals choose what to buy. If any one of these groups refuses to act, progress is slow.",
        why: "The answers take a clear position with reasons or present a reasoned shared model. Vocabulary such as 'on a large scale', 'investment in clean energy' and 'infrastructure', and the conditional, show Band 9 depth.",
      },
      {
        q: "Should products that harm the environment be more expensive?",
        tip: "Discuss benefits and fairness.",
        ideas: ["taxes change behaviour", "fair for poor people?", "use money for alternatives"],
        sample: "I think so. Higher prices are one of the most effective ways to change behaviour, as we've seen with plastic bag charges in many countries. The extra money could be invested in cleaner alternatives, like better public transport. However, governments need to make sure the poorest families aren't hit hardest, for example by making sure cleaner alternatives are cheap and easy to find before raising the price of everyday items.",
        sample2: "In principle, yes, but it needs to be done fairly. If petrol becomes much more expensive, poorer families who depend on motorbikes for work will suffer most. So environmental taxes should come with support for low-income groups.",
        why: "Both answers give a reasoned position, with the second addressing fairness thoughtfully. Phrases like 'plastic bag charges', 'invested in cleaner alternatives', 'In principle' and 'low-income groups' are precise and natural.",
      },
      {
        q: "Are young people more aware of environmental problems than older people?",
        tip: "Compare and explain.",
        ideas: ["school, social media", "older people: less waste in practice", "awareness vs action"],
        sample: "Generally, yes. Young people learn about climate change at school and see environmental campaigns on social media all the time. Many feel strongly about it because it's their future at stake, and some have even organised school campaigns or protests. That said, I know many older people who have always lived in an environmentally friendly way without calling it that, by repairing things, reusing containers and wasting almost nothing.",
        sample2: "They're more aware, but not always more environmentally friendly in practice. My grandparents never wasted food, reused everything and rarely bought new things. Many young people talk about the environment but buy lots of fast fashion and order takeaways in plastic every day.",
        why: "The answers compare generations thoughtfully, with the second distinguishing awareness from action. Phrases like 'at stake', 'in practice' and 'fast fashion' and clear examples show nuanced, precise reasoning.",
      },
    ],
    part3Study: {
      grammar: [
        ["'repairing instead of replacing'", "repairing instead of replacing", "Gerunds to contrast two habits."],
        ["Passive with 'could be invested in'", "The extra money could be invested in cleaner alternatives", "Suggests how money should be used."],
        ["First conditional for a risk", "If any one of these groups refuses to act, progress is slow", "States a realistic consequence."],
      ],
      vocab: [
        ["consumption", "the amount people buy and use"],
        ["infrastructure", "basic systems like roads and power"],
        ["charges", "amounts of money you have to pay"],
        ["alternatives", "other possible choices"],
        ["campaigns", "organised efforts to achieve a goal"],
      ],
      phrases: ["environmental practices", "on a large scale", "investment in clean energy", "low-income groups", "in practice"],
      idioms: [["their future at stake", "at stake = at risk"]],
      sentences: ["Higher prices are one of the most effective ways to change behaviour, as we've seen with plastic bag charges in many countries."],
    },
  },
];
