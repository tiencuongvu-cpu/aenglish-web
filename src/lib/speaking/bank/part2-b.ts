import type { Part2Card } from "../types";

export const PART2_B: Part2Card[] = [
  {
    id: "p2-important-object",
    part: 2,
    topic: "objects",
    title: "Something important you own",
    cue: "Describe something you own that is very important to you.",
    points: ["what it is", "how you got it", "how often you use it"],
    explain: "and explain why it is so important to you.",
    thinking: [
      "Sentimental objects (a watch, a letter, a notebook) give better stories than expensive gadgets.",
      "'How you got it' is a mini story: use past tenses and one vivid detail.",
      "The importance should go beyond 'it's useful': link it to a person, memory or habit.",
    ],
    samples: [
      {
        approach: "Object → story → meaning",
        notes: ["grandma's dictionary", "given when I started university", "notes in margins, 1970s", "use weekly, not for lookup", "connection, motivation"],
        text: `The thing I own that matters most to me is an old English–Vietnamese dictionary that used to belong to my grandmother. It's a thick, heavy book with a dark blue cover that's starting to come apart at the spine, and the pages have turned slightly yellow with age.

She gave it to me on the day I left home to start university. She'd learnt English herself in the nineteen-seventies, mostly on her own, at a time when it was very hard to find books or teachers. What makes the dictionary special is that it's full of her handwriting. In the margins she wrote example sentences, little drawings and sometimes notes like "remember this one!" next to words she found difficult.

To be honest, I don't use it to look up words any more, because it's much quicker to use an app on my phone. But I still open it about once a week. Sometimes I flick through it when I'm tired of studying, just to read her notes, and occasionally I'll find a word she marked and look it up again to see if the meaning has changed.

It's important to me for two reasons. Firstly, it's a direct connection to her; she passed away last year, and when I see her handwriting it feels like she's still keeping me company while I study. Secondly, it reminds me how lucky I am. She learnt English with almost no resources, and I have the whole internet. Whenever I feel like complaining about my workload, that dictionary puts things in perspective.`,
        why: {
          fc: "Covers every point with natural extension and a reflective close. The listener never loses track: description → how I got it → use → two reasons.",
          lr: "Rich, precise vocabulary: 'come apart at the spine', 'yellow with age', 'in the margins', 'flick through', 'passed away', 'keeping me company'.",
          gra: "Accurate range: past perfect ('She'd learnt'), cleft ('What makes the dictionary special is…'), 'used to belong to', 'whenever' clauses.",
          pr: "To imitate: soften your voice for the personal part, slow down at 'she passed away last year', and stress the contrast 'almost NO resources… the WHOLE internet'.",
        },
      },
      {
        approach: "Practical object with personal value",
        notes: ["second-hand bicycle", "bought with first salary, 17", "daily, to university", "independence, exercise, saving money"],
        text: `I'd like to talk about my bicycle. It's nothing special to look at, just a dark green second-hand city bike with a basket on the front and a slightly squeaky back wheel, but it means a lot to me.

I bought it when I was seventeen with the money from my first part-time job, which was serving drinks in a café during the summer holidays. I'd been saving for about three months, and I remember counting the notes on my bed the night before I went to buy it. My parents had offered to pay for it, but I wanted to buy it myself, so it felt like a real achievement.

I use it almost every day. I cycle to university, which takes about twenty minutes, and at the weekend I sometimes ride around West Lake with friends. When the weather's really bad I take the bus, but I always feel a bit restless on the days I don't ride.

It's important to me for a few reasons. The most obvious one is practical: it saves me a lot of money on petrol and parking, and it's the only exercise I can fit in on busy days. But more than that, it represents independence. It was the first thing I ever bought with money I'd earned myself, and riding it still reminds me that I can work towards something and get it on my own. I know I'll probably replace it one day with something newer, but I think I'll keep it anyway.`,
        why: {
          fc: "Natural, unhurried flow with clear progression; the explanation moves from the practical to the symbolic, which shows depth.",
          lr: "Natural collocations: 'nothing special to look at', 'squeaky', 'counting the notes', 'a real achievement', 'fit in', 'work towards something'.",
          gra: "Accurate past perfect continuous ('I'd been saving'), past perfect ('My parents had offered'), relative clauses, future forms ('I'll probably replace').",
          pr: "To imitate: clear word stress ('seCOND-hand', 'indePENdence'), and pause briefly before 'But more than that' to signal the more important reason.",
        },
      },
    ],
    language: ["it means a lot to me", "sentimental value", "come apart", "flick through", "a real achievement", "puts things in perspective"],
    part3: [
      { q: "Why do people keep things they no longer use?", tip: "Sentimental vs practical reasons.", sample: "Mostly for sentimental reasons. Objects can hold memories in a way that photos sometimes can't, like a parent's watch or a child's first shoes. Some people also keep things 'just in case' they need them again, which is more about habit or insecurity. In Vietnam, older generations who grew up with very little often find it hard to throw anything away." },
      { q: "Do people today buy too many things?", tip: "Opinion + causes.", sample: "I think many people do, partly because it's never been easier. With online shopping, you can buy something in two taps, and advertising follows you around on social media. The result is that people often buy things for a quick moment of pleasure rather than because they need them, and a lot of it ends up unused or thrown away." },
      { q: "Is it better to buy expensive things that last or cheap things you can replace?", tip: "Compare and conclude.", sample: "In general, I'd say quality is better value in the long run. A well-made pair of shoes might cost three times as much, but if it lasts five times as long, you save money and create less waste. Of course, not everyone can afford the higher price at the start, which is why cheap goods are so popular." },
      { q: "How has technology changed what people value owning?", tip: "Give an example of the shift.", sample: "People used to value owning physical things like CDs, books and DVDs, but now a lot of that has moved to streaming and subscriptions. In a sense, we own less but access more. I think that's made people value experiences and convenience more than collections, although some people are going back to vinyl records and paper books precisely because they want something real to hold." },
    ],
  },
  {
    id: "p2-gift",
    part: 2,
    topic: "objects",
    title: "A gift you received",
    cue: "Describe a gift you received that made you happy.",
    points: ["what the gift was", "who gave it to you", "when you received it"],
    explain: "and explain why it made you happy.",
    thinking: [
      "The best answers explain the thought behind the gift, not just the object.",
      "Set the scene: the occasion and the moment you opened it.",
      "Use feelings vocabulary precisely: touched, moved, surprised, delighted.",
    ],
    samples: [
      {
        approach: "The thought behind the gift",
        notes: ["photo book", "best friend Linh", "20th birthday", "photos 10 years + notes", "effort, memories, cried"],
        text: `One gift that made me really happy was a handmade photo book that my best friend Linh gave me for my twentieth birthday.

We've been friends since we were ten, and for the book she'd collected photos of the two of us from every year of our friendship. Some of them I'd completely forgotten about, like a very embarrassing picture of us in matching costumes at a school performance. Next to each photo she'd written a short note, sometimes a joke, sometimes a memory, like "the day we got lost in the rain and laughed for an hour".

She gave it to me at a small birthday dinner with a few friends. I opened it at the table expecting something like a scarf or a book, and after about two pages I had to stop because I was getting quite emotional, which everyone found very funny.

The reason it made me so happy is the amount of time and thought that went into it. She told me later that it had taken her nearly two months, because she'd had to ask our parents and old classmates for some of the photos. Anyone can buy something expensive, but this was something only she could have made, because it was about our shared history. It made me realise how much our friendship means to her, and how lucky I am to have someone who knows me that well. It's on the shelf above my desk now, and I still look through it when I'm feeling down.`,
        why: {
          fc: "Smooth narrative with a clear emotional climax and a reflective explanation. The talk is easy to follow and never repetitive.",
          lr: "Accurate, natural vocabulary: 'handmade', 'matching costumes', 'getting quite emotional', 'went into it', 'shared history', 'feeling down'.",
          gra: "Wide range: past perfect ('she'd collected', 'I'd completely forgotten'), past perfect passive-like reporting ('it had taken her'), modal perfect ('only she could have made').",
          pr: "To imitate: expressive tone in the story, stress 'ONLY she could have made', and use rising intonation for the surprise build-up.",
        },
      },
      {
        approach: "Practical gift that changed a habit",
        notes: ["Kindle", "uncle working in Japan", "after university entrance exam", "read 30 books, English novels", "rewarded effort, new habit"],
        text: `I'm going to talk about an e-reader that my uncle gave me about two years ago. He works as an engineer in Japan, and he brought it back when he came home for the summer, just after I'd finished my university entrance exams.

At first I wasn't sure what to think. I'd always loved paper books, and I couldn't imagine reading on a screen. But he'd already loaded it with about twenty English novels, mostly easy classics and detective stories, because he knew I wanted to improve my English. He said, "Read one a month and tell me about it when I come back."

That turned out to be one of the best things anyone's ever given me. Because it's so light, I started taking it everywhere, and I'd read on the bus or while waiting for friends. The built-in dictionary was a huge help, since I could check a word just by touching it instead of breaking off to look it up. In the first year alone I think I read about thirty books, which is far more than I'd ever read before.

It made me happy partly because it was a reward for all the work I'd put into my exams, and it showed that my uncle had been paying attention to what I cared about. But looking back, the real reason is that it gave me a habit that has changed my English more than any class. Reading every day built my vocabulary without me even noticing, and I still read most evenings now.`,
        why: {
          fc: "Clear progression including an initial doubt and a change of mind, which keeps the talk engaging. Discourse markers are natural ('At first', 'That turned out to be', 'But looking back').",
          lr: "Precise vocabulary: 'loaded it with', 'built-in dictionary', 'breaking off to look it up', 'a reward for', 'without me even noticing'.",
          gra: "Range and accuracy: past perfect, 'turned out to be', comparative structures ('far more than I'd ever read'), quoted speech.",
          pr: "To imitate: contrast stress ('I'd always loved PAPER books… on a SCREEN'), and clear final consonants in past forms ('loaded', 'turned', 'changed').",
        },
      },
    ],
    language: ["handmade", "the thought that went into it", "getting emotional", "turned out to be", "a reward for", "touched / moved"],
    part3: [
      { q: "Why do people give gifts?", tip: "Several purposes, then the main one.", sample: "People give gifts for lots of reasons: to celebrate, to say thank you, to apologise, or simply because it's expected on certain occasions. But I think at heart a gift is a way of showing that you've thought about someone, which is why the most valued gifts are often cheap but personal." },
      { q: "Is it rude to give money as a gift?", tip: "Cultural answer.", sample: "Not in Vietnam, at least not in every situation. At Tet, giving lucky money in red envelopes is a lovely tradition, and at weddings guests usually give cash. In other cultures, though, money can seem impersonal, as if you couldn't be bothered to choose something. So it really depends on the occasion and the culture." },
      { q: "Have gift-giving customs changed in your country?", tip: "Then vs now.", sample: "Yes, quite a lot. People now celebrate Western occasions like Valentine's Day and Christmas, especially in cities, and online shopping means gifts can be delivered anywhere. There's also more pressure, I think, because people see expensive gifts on social media and feel they have to keep up." },
      { q: "Do companies use special occasions to make people spend more?", tip: "Opinion + example.", sample: "Definitely. Shops create a sense of urgency around occasions like Mid-Autumn Festival or Black Friday, with limited-time offers and gift sets that look special but often aren't great value. Some occasions, like '11.11' sales, have basically been invented by companies to encourage spending." },
    ],
  },
  {
    id: "p2-technology",
    part: 2,
    topic: "media",
    title: "A useful piece of technology",
    cue: "Describe a piece of technology (not a phone) that you find useful.",
    points: ["what it is", "when you started using it", "what you use it for"],
    explain: "and explain why you find it useful.",
    thinking: [
      "Read the card: 'not a phone'. Laptops, rice cookers, e-readers, earphones, a translation tool or a smartwatch all work.",
      "Describe how life was before you had it; this makes 'useful' concrete.",
      "Avoid technical lists; focus on what it lets you do.",
    ],
    samples: [
      {
        approach: "Before and after",
        notes: ["noise-cancelling headphones", "last year, shared room", "study, bus, focus", "before: distracted", "productivity, calm"],
        text: `I'd like to talk about my noise-cancelling headphones. They're over-ear headphones, the kind that completely cover your ears, and they have a button that blocks out most background noise.

I started using them about a year ago, when I moved into a shared room in a student dormitory. My roommate is lovely, but she likes to watch videos and chat on the phone in the evenings, which is exactly when I need to study. A friend suggested trying noise-cancelling headphones, and although they were quite expensive, I decided to buy a pair with money I'd saved from tutoring.

I use them in a few different situations. Mainly, I wear them when I'm studying, sometimes with quiet instrumental music and sometimes with nothing playing at all, just to create silence. I also use them on the bus, which in Hanoi is surprisingly noisy, and they've made long journeys much less tiring.

The reason they're so useful is that they've given me control over my environment. Before I had them, I'd often lose my concentration every few minutes, and I'd end up going to the library late at night just to find some peace and quiet. Now I can focus almost anywhere, and I get the same amount of work done in about half the time. They've also helped my stress levels, because I don't feel annoyed with my roommate any more, so in a way they've even improved our friendship.`,
        why: {
          fc: "Fluent and well structured, with a clear before/after contrast in the explanation and a light, humorous final point that shows natural spoken style.",
          lr: "Precise vocabulary: 'over-ear', 'block out background noise', 'instrumental music', 'peace and quiet', 'get work done', 'stress levels'.",
          gra: "Range: relative clauses ('the kind that completely cover your ears'), 'would' for past habits, present perfect for results ('they've given me control').",
          pr: "To imitate: natural rhythm in lists, and stress on the key result ('in about HALF the time').",
        },
      },
      {
        approach: "Tool → skills it opened up",
        notes: ["laptop", "Grade 11, family shared", "study, online courses, design", "opened opportunities, part-time work"],
        text: `The piece of technology I find most useful is my laptop. It's a fairly basic, mid-range model, nothing fancy, but it's light enough to carry around all day, and the battery lasts about eight hours.

I got my first laptop in Grade 11. Before that, my family shared one old desktop computer in the living room, so I could only use it for an hour or so in the evenings, and usually with my younger brother complaining behind me that it was his turn. Having my own machine made a huge difference.

These days I use it for almost everything related to my studies: writing assignments, joining online classes, reading research articles and preparing materials for my teaching practice. I also use it for things I've taught myself. For example, I learnt basic graphic design through free online tutorials, and now I design posters for a couple of student clubs.

I think it's so useful because it doesn't just help me do things faster; it has opened up opportunities I wouldn't have had otherwise. Without a laptop, I couldn't have taken the online course in teaching methods that helped me get a part-time tutoring job, and I definitely wouldn't have learnt design. It's basically my office, my library and my classroom in one bag. If it broke tomorrow, I'd honestly feel like I'd lost a limb, at least for a few days.`,
        why: {
          fc: "Coherent and complete, with a strong central idea in the explanation ('doesn't just help me do things faster; it has opened up opportunities'). Fluent with natural humour.",
          lr: "Natural collocations: 'mid-range model', 'nothing fancy', 'taught myself', 'opened up opportunities', 'lost a limb' (idiomatic exaggeration).",
          gra: "Accurate third and second conditionals ('I couldn't have taken…', 'If it broke tomorrow, I'd…'), gerund subject ('Having my own machine made…').",
          pr: "To imitate: stress 'not JUST… but', pause between items in 'my office, my library and my classroom', and use falling intonation at the end of the list.",
        },
      },
    ],
    language: ["nothing fancy", "block out noise", "peace and quiet", "opened up opportunities", "taught myself", "I'd be lost without it"],
    part3: [
      { q: "How has technology changed the way students learn?", tip: "Positive and negative.", sample: "It's made information far more accessible. A student today can watch a lecture from a top university for free or ask an AI tool to explain a concept in simpler words. The downside is distraction: the same device that holds your textbook also holds social media, so students need much more self-discipline than in the past." },
      { q: "Are older people slower to adopt new technology? Why?", tip: "Explain causes, avoid stereotypes.", sample: "On average, yes, but I don't think it's about ability. Older people didn't grow up with these tools, so they lack the basic patterns, like knowing that you can swipe or that most mistakes can be undone. They may also see less reason to change if their current way works. When they have a strong motivation, like video-calling grandchildren, many learn very quickly." },
      { q: "Do we rely too much on technology?", tip: "Give a clear view with an example.", sample: "In some areas, I think we do. Many people can't find their way around their own city without a map app, or remember a phone number. That's fine until the battery dies or the network goes down. I'm not against technology, but it's worth keeping some basic skills so that we're not completely helpless without it." },
      { q: "What technology do you think will be important in the future?", tip: "Predict with a reason.", sample: "Artificial intelligence is the obvious answer, especially in education and healthcare, where it could give personalised support to huge numbers of people. I'd also say battery technology, because cleaner transport and renewable energy both depend on storing electricity cheaply. Either of them could change daily life as much as smartphones did, so how carefully they're regulated really matters." },
    ],
  },
  {
    id: "p2-book",
    part: 2,
    topic: "media",
    title: "A book you enjoyed",
    cue: "Describe a book you enjoyed reading.",
    points: ["what the book was", "when you read it", "what it was about"],
    explain: "and explain why you enjoyed it.",
    thinking: [
      "Don't retell the whole plot; give the basic idea in two or three sentences, then focus on your reaction.",
      "Name one character, scene or idea that stayed with you.",
      "If you don't read novels, a non-fiction book, comic or textbook is fine.",
    ],
    samples: [
      {
        approach: "Brief plot → scene → why it stayed with me",
        notes: ["Ticket to Childhood, Nguyen Nhat Anh", "Grade 9 summer", "adult remembers childhood, friends, games", "funny + sad", "see parents differently"],
        text: `The book I'd like to describe is a Vietnamese novel called "Give Me a Ticket to Childhood" by Nguyen Nhat Anh. It's quite a short book, and I read it during the summer after Grade 9, mostly lying on the floor of my grandparents' house because it was too hot to do anything else.

The story is told by a man in his forties who looks back on his childhood in a small village with his three best friends. They invent games, play tricks on the adults and make up their own rules about how the world should work. On the surface it's a very simple, funny book, but there's a sadness underneath it, because the narrator knows those days can never come back, and he gradually realises that he's become exactly the kind of serious adult he used to laugh at.

I enjoyed it for a couple of reasons. Firstly, it's genuinely funny. Some of the games the children invent, and the serious logic they use to defend them, are so absurd that I laughed out loud more than once. Secondly, and more importantly, it made me see my own parents differently. Until then I'd thought of them simply as parents, but the book made me think about the children they'd once been and the things they'd had to give up to become responsible adults.

It's the kind of book you can read in an afternoon but think about for years. I've reread it twice since then, and each time I notice something new, probably because I'm a bit older each time.`,
        why: {
          fc: "Summarises efficiently and then develops the response in depth. The structure (plot → two reasons → reflection) is clear and the talk flows without hesitation.",
          lr: "Precise literary vocabulary used naturally: 'told by', 'looks back on', 'play tricks on', 'narrator', 'on the surface… underneath', 'laughed out loud', 'reread'.",
          gra: "Wide range: past perfect ('Until then I'd thought'), 'as if they were', 'the kind of serious adult he used to laugh at', present perfect for experience.",
          pr: "To imitate: say the book title clearly and slightly slower, stress the contrast 'SIMPLE, FUNNY… SADNESS underneath', and pause before 'more importantly'.",
        },
      },
      {
        approach: "Non-fiction: idea → effect on behaviour",
        notes: ["Atomic Habits (non-fiction)", "first year university", "small changes, systems vs goals", "started tiny habits: 10 words a day", "practical, changed routine"],
        text: `I'm going to talk about a non-fiction book about habits that I read in my first year at university. A friend recommended it when I was complaining that I kept making big plans to study more and then giving up after a week.

The main idea of the book is that small, consistent changes matter much more than big goals. The writer argues that instead of focusing on a result, like "I want to get Band 7", you should focus on building a system, like "I study vocabulary for ten minutes every morning before I check my phone". He also explains practical tricks, for example linking a new habit to something you already do every day, or making bad habits harder by putting obstacles in the way.

I enjoyed it mainly because it was so practical. A lot of self-help books are full of inspiring quotes but don't tell you what to actually do, whereas this one gave clear steps I could try the same day. And it worked, at least partly. I started learning ten English words every morning while my coffee was brewing, and I've kept that going for over a year now, which adds up to thousands of words. I also moved my phone charger out of my bedroom, so I stopped scrolling in bed.

What I like most is that it changed the way I think about failure. Missing one day doesn't mean the plan has failed; it just means you start again the next day. That's made me much less hard on myself.`,
        why: {
          fc: "Clear, logical progression from main idea to personal results. Extended, coherent explanation with no loss of flow.",
          lr: "Accurate topic vocabulary: 'non-fiction', 'consistent', 'self-help books', 'inspiring quotes', 'adds up to', 'hard on myself'.",
          gra: "Range: reported argument ('The writer argues that…'), gerunds and infinitives used accurately, contrast with 'whereas', present perfect continuous meaning.",
          pr: "To imitate: stress key ideas ('SMALL, CONSISTENT changes'), and use a slightly lower pitch for the quoted examples to separate them from the main talk.",
        },
      },
    ],
    language: ["told by", "looks back on", "on the surface", "laughed out loud", "the main idea is", "adds up to"],
    part3: [
      { q: "Do you think reading books is still important in the digital age?", tip: "Explain what books offer that short content doesn't.", sample: "Yes, maybe more than ever. Most of what we read online is short and designed to grab attention, but a book trains you to follow a long argument or story and to concentrate for hours. That ability to focus deeply is becoming rare, which makes it even more valuable." },
      { q: "Why do some people prefer films to books?", tip: "Compare the experiences.", sample: "Films are easier and more social: you can watch one in two hours with friends, and the images and music do a lot of the work for you. A book asks more of you, because you have to imagine everything yourself. Some people find that tiring, while others find it more rewarding." },
      { q: "How can parents encourage children to read?", tip: "Practical suggestions.", sample: "The most effective way is probably to read with them and in front of them, because children copy what they see. Letting children choose their own books, even comics, also helps, because reading should feel like a pleasure, not homework. And keeping books around the house rather than screens makes reading the easy option." },
      { q: "Should schools ask students to read classic literature?", tip: "Balanced opinion.", sample: "I think some classics are worth reading because they help students understand their culture and history, and they're often beautifully written. But if every book is old and difficult, students may decide reading is boring. A mix of classics and modern books that reflect students' own lives would probably create more lifelong readers." },
    ],
  },
  {
    id: "p2-helped-someone",
    part: 2,
    topic: "experiences",
    title: "A time you helped someone",
    cue: "Describe a time when you helped someone.",
    points: ["who you helped", "how you helped them", "when it happened"],
    explain: "and explain how you felt about helping them.",
    thinking: [
      "Small, real moments are better than heroic stories: helping a tourist, a classmate or a neighbour.",
      "Tell it as a story: set the scene, the problem, what you did, the result.",
      "Feelings: be precise (relieved, proud, useful, a bit nervous) and say why.",
    ],
    samples: [
      {
        approach: "Story: problem → action → result",
        notes: ["Japanese tourist, Long Bien station", "last summer", "lost phone, missed train, no Vietnamese", "translated, called hotel, police report", "useful, practise English, still message"],
        text: `I'd like to describe a time last summer when I helped a tourist at Long Bien railway station in Hanoi.

I was waiting for a friend near the ticket office when I noticed a young Japanese woman who looked really upset. She was trying to talk to one of the staff, but neither of them could understand the other. I went over and asked if I could help, and it turned out that her phone had been stolen on the train, so she'd lost her ticket, her hotel booking and all her contacts in one go. She was travelling alone and had no idea what to do next.

We spoke in English, which wasn't her first language either, so we both went quite slowly. First, I explained her situation to the station staff in Vietnamese, and they let her change her ticket for a later train. Then I used my phone to find her hotel and called them, and they agreed to hold her room. Finally, I went with her to the local police station so that she could get a report for her insurance, which took about two hours of waiting and filling in forms.

I felt a mixture of things. At the time I was mainly focused on solving each problem, but afterwards I felt genuinely useful, which is a feeling I don't often get as a student. I was also quite proud that my English was good enough to handle a real situation, not just a classroom exercise. She sent me a message when she got home, and we still send each other photos every now and then.`,
        why: {
          fc: "A well-sequenced story with clear stages ('First…', 'Then…', 'Finally…') and a reflective explanation. Fluent and detailed without irrelevance.",
          lr: "Natural, precise language: 'it turned out that', 'in one go', 'hold her room', 'filling in forms', 'a mixture of things', 'every now and then'.",
          gra: "Accurate past passive ('had been stolen'), past perfect, 'neither of them could understand the other', 'so that' purpose clauses.",
          pr: "To imitate: lively storytelling intonation, clear sequencing stress, and natural linking ('went over and asked if I could').",
        },
      },
      {
        approach: "Ongoing help → change in both people",
        notes: ["classmate Nam, failing writing", "first year, 2 months", "weekly sessions, essay structure", "he passed, I learned to teach", "satisfying"],
        text: `I want to talk about the time I helped one of my classmates, Nam, with his academic writing during our first year at university.

Nam was very good at speaking, but his written assignments kept getting low marks, mainly because his essays had no clear structure. After he failed the mid-term writing test, he told me he was thinking about changing courses, which surprised me because he was clearly talented.

So I offered to meet him once a week in the library. For about two months, we spent an hour every Thursday afternoon looking at his essays together. I didn't rewrite them for him; instead, I showed him how I plan an essay, with one main idea per paragraph, and we practised turning his ideas into topic sentences. Sometimes we just talked through a question, because when he explained his ideas out loud they were actually very logical. The problem was only getting them onto the page.

By the end of the term he passed the final writing exam comfortably, and he decided to stay on the course. I felt really happy for him, but I also felt quite proud of myself, because it was the first time I'd ever taught anyone in a structured way. It also helped me more than I expected. Explaining essay structure to someone else forced me to understand it much more clearly, and my own marks went up too. In a way, that experience was what convinced me I'd enjoy being a teacher.`,
        why: {
          fc: "Speaks at length with complete coherence. The story has a clear problem, process and outcome, and the explanation of feelings is developed beyond the obvious.",
          lr: "Accurate academic and everyday vocabulary: 'academic writing', 'mid-term', 'topic sentences', 'talked through', 'getting them onto the page', 'comfortably'.",
          gra: "Range: past continuous for background, reported speech ('he told me he was thinking about…'), past perfect ('the first time I'd ever taught'), cleft structure ('that experience was what convinced me').",
          pr: "To imitate: stress contrast ('very good at SPEAKING… WRITTEN assignments'), clear 'th' sounds in 'Thursday' and 'thinking', and a confident falling tone in the conclusion.",
        },
      },
    ],
    language: ["it turned out that", "in one go", "had no idea what to do", "talk through", "felt genuinely useful", "happy for him"],
    part3: [
      { q: "Why do some people enjoy helping others?", tip: "Psychological reasons.", sample: "Partly because it feels good: helping someone gives you a sense of purpose and connection, and there's research suggesting it improves people's mood. For some people it's also about values they learned from their family or religion. And honestly, some people help because it makes them look good, although I don't think that's necessarily a bad thing if the help is real." },
      { q: "Should volunteering be compulsory for students?", tip: "Opinion with a condition.", sample: "I'm a bit torn. A short compulsory programme could introduce students to communities they'd never otherwise meet, and some would continue voluntarily afterwards. But if it's forced and badly organised, it can feel like a box-ticking exercise and make people resent it. So I'd support it only if students can choose the kind of work they do." },
      { q: "Is it the government's job to help people in need, or the community's?", tip: "Shared responsibility with examples.", sample: "Both, but in different ways. The government should provide a safety net, like healthcare and support for the unemployed, because the community can't afford that on its own. But communities are better at personal, everyday help, like checking on an elderly neighbour, which no government programme can really replace." },
      { q: "How has technology made it easier to help others?", tip: "Give concrete examples.", sample: "Crowdfunding is a good example: someone can raise money for an operation in a few days by sharing their story online. During floods in central Vietnam, social media groups organised donations and volunteers incredibly quickly. The risk is that some appeals turn out to be scams, so people need to check before they give." },
    ],
  },
  {
    id: "p2-learned-outside-school",
    part: 2,
    topic: "experiences",
    title: "Something you learned outside school",
    cue: "Describe something useful you learned outside school.",
    points: ["what you learned", "when and where you learned it", "how you learned it"],
    explain: "and explain why it is useful to you.",
    thinking: [
      "Practical skills work well: cooking, swimming, driving, budgeting, first aid, a language app, a craft.",
      "'How you learned it' = the process: from whom, mistakes, practice.",
      "Make 'useful' specific: a situation where the skill helped you.",
    ],
    samples: [
      {
        approach: "Process with mistakes → real use",
        notes: ["cooking", "first year, dorm", "YouTube + mum on video call", "burnt rice, too salty", "save money, healthier, cook for friends"],
        text: `Something really useful I learned outside school is how to cook proper meals. It might sound basic, but until I was eighteen I could barely boil an egg, because my mum always did the cooking at home.

I learned in my first year at university, when I moved into a dormitory with a shared kitchen. At first I lived on instant noodles and street food, but after a couple of months I was spending far too much money and feeling quite unhealthy, so I decided to teach myself.

I learned in two ways. Mostly I followed simple recipe videos online, but the most helpful teacher was actually my mum. I'd video-call her while I was cooking, prop my phone up against the wall and ask questions as I went along. There were plenty of disasters along the way; I burnt the rice more times than I can remember, and the first time I made fish sauce dip it was so salty that nobody could eat it. But gradually I got the hang of it, and now I can make about ten dishes without looking at a recipe.

It's useful in very practical ways. I save a lot of money, because cooking for myself costs about a third of what I used to spend eating out, and I eat much more healthily. It's also become a social thing: on Sundays, a few friends come round and we cook together, which has become one of my favourite parts of the week. And of course, when I go home now, I can actually help my mum in the kitchen instead of just watching.`,
        why: {
          fc: "Long, coherent answer that follows the card naturally and includes humour and honesty, which makes it sound spontaneous.",
          lr: "Idiomatic: 'could barely boil an egg', 'lived on instant noodles', 'prop my phone up', 'as I went along', 'got the hang of it', 'come round'.",
          gra: "Range and accuracy: past habits with 'would', comparisons ('about a third of what I used to spend'), 'so… that' result clause, present perfect.",
          pr: "To imitate: humorous tone on the disasters, stress on 'BARELY boil an egg', and natural reduction in 'got the hang of it' /ˈɡɒtðə ˈhæŋəvɪt/.",
        },
      },
      {
        approach: "Learning from a person → lasting habit",
        notes: ["managing money", "17, part-time café job", "owner Mr Phuc, notebook, 3 jars", "save, spend, give", "bought laptop, no debt"],
        text: `I'd like to talk about how I learned to manage my money, which is something we never really studied at school.

It happened when I was seventeen and got a part-time job in a small café near my house during the summer. The owner, Mr Phuc, was a very careful, organised man, and on my first payday he noticed that I'd already planned to spend all my wages on new clothes. He didn't lecture me, but he showed me his own system.

He kept a little notebook where he wrote down every single thing he spent, and he divided his income into three jars: one for saving, one for everyday spending and a small one for giving, like gifts or helping friends. He suggested I try it for one month, so I did, mainly to be polite at first. Every evening I wrote down what I'd spent, and at the end of each week we'd look at it together for a few minutes.

What I learned was eye-opening. I discovered I was spending almost a quarter of my money on bubble tea and snacks without noticing. Once I could see it written down, it was much easier to change.

It's been useful ever since. I still use a version of his system on my phone, and it's the reason I was able to buy my own laptop last year without borrowing from my parents. I think it also gives me a sense of control; even when money is tight, I know exactly where I stand.`,
        why: {
          fc: "Fluent narrative with a natural development from situation to system to discovery to long-term use. Signposting is smooth and varied.",
          lr: "Precise and natural: 'payday', 'wages', 'didn't lecture me', 'eye-opening', 'impulse', 'money is tight', 'where I stand'.",
          gra: "Accurate range: past perfect ('I'd already planned'), relative clauses, 'Once I could see it…', reduced clauses, present perfect ('It's been useful ever since').",
          pr: "To imitate: clear stress on the three jars ('SAVING… everyday SPENDING… GIVING'), and a pause after 'What I learned was' to build interest.",
        },
      },
    ],
    language: ["teach myself", "got the hang of it", "trial and error", "eye-opening", "money is tight", "a life skill"],
    part3: [
      { q: "Do schools teach enough practical life skills?", tip: "Opinion + what is missing.", sample: "In my experience, not really. Schools in Vietnam focus heavily on academic subjects and exams, so things like cooking, managing money or basic first aid are mostly left to families. The problem is that not every family can teach them, so some young people leave home without skills they need every day." },
      { q: "Is it better to learn from a teacher or teach yourself?", tip: "It depends: say on what.", sample: "It depends on the skill and the person. For the basics of something complex, like a language or a musical instrument, a teacher saves you from forming bad habits. But for many practical skills, teaching yourself through practice is very effective, and it builds independence. The ideal is probably a mix: a teacher to start you off and lots of independent practice." },
      { q: "How has the internet changed the way people learn new skills?", tip: "Benefits and a risk.", sample: "It's made learning almost free and available at any time. You can learn to fix a bike or bake bread from a ten-minute video. The risk is quality: anyone can upload a tutorial, and some are wrong or even dangerous, so learners need to check sources, especially for things like health or electricity." },
      { q: "Will people need to keep learning throughout their lives in the future?", tip: "Predict with a reason.", sample: "Definitely. Jobs are changing so quickly, especially with AI and automation, that the skills you learn at twenty-two may be out of date by forty. People who keep learning, through short courses or on the job, will adapt much more easily than those who stop learning when they leave school." },
    ],
  },
];
