import type { Part2Card } from "../types";

export const PART2_A: Part2Card[] = [
  {
    id: "p2-helpful-person",
    part: 2,
    topic: "people",
    title: "A person who helped you",
    cue: "Describe a person who has helped you a lot.",
    points: ["who this person is", "how you know them", "what they did to help you"],
    explain: "and explain why their help was important to you.",
    thinking: [
      "Choose a real person you can talk about for two minutes without searching for ideas. A teacher, relative or older friend works well.",
      "Use the minute to write 5–7 keywords, one line per point, plus a 'feeling' word for the final part.",
      "The last point ('why it was important') is where Band 7+ candidates show depth: describe the change in you, not just 'it was helpful'.",
    ],
    samples: [
      {
        approach: "Story with a turning point",
        notes: ["Mr Long, maths tutor", "neighbour, Grade 9", "failing maths, panic", "free Sunday lessons, 'why' not 'how'", "passed entrance exam", "confidence → chose university"],
        text: `I'd like to talk about Mr Long, who used to live two floors below us when I was growing up. He was a retired maths teacher, a very quiet man, and to be honest I barely knew him until I was in Grade 9.

That year I was really struggling with maths. The high school entrance exam was only a few months away, my marks were getting worse every week, and I'd more or less convinced myself that I just wasn't a "maths person". My mum mentioned this to Mr Long in the lift one day, and to my surprise he offered to help, completely free of charge.

So every Sunday morning I'd go down to his flat with my textbooks. What was different about him was that he never just showed me how to solve a problem; he kept asking me why each step worked. At first I found that incredibly frustrating, because I wanted the answers, but after a few weeks things started to click. I wasn't memorising methods any more; I actually understood what I was doing.

In the end I passed the entrance exam with a much better score than anyone expected, including me. But looking back, the most important thing he gave me wasn't the score; it was confidence. He showed me that being bad at something is usually a stage, not a permanent condition, and I've applied that idea to almost everything since, including learning English. That's a big part of why I want to become a teacher myself.`,
        why: {
          fc: "Speaks at length with no loss of coherence. The story moves naturally through time ('That year', 'So every Sunday', 'In the end', 'looking back') and each point of the card is covered in order. Linking is varied and unobtrusive.",
          lr: "Natural, idiomatic language used precisely: 'barely knew him', 'more or less convinced myself', 'free of charge', 'things started to click', 'a stage, not a permanent condition'.",
          gra: "Wide range used accurately: 'used to live', past perfect ('I'd more or less convinced myself'), 'would' for past habits ('I'd go down'), contrast with 'What was different about him was that…'.",
          pr: "To imitate: stress the contrast words ('never just SHOWED me… kept asking me WHY'), pause before the key message ('it was… confidence'), and let intonation rise and fall naturally in the story rather than reading flatly.",
        },
      },
      {
        approach: "Person → qualities → impact",
        notes: ["Aunt Hoa", "mum's younger sister", "moved to Hanoi, stayed with her", "found part-time job, cooked, advice", "felt at home", "independence"],
        text: `The person I'm going to describe is my aunt Hoa, my mum's younger sister. She's in her forties, she runs a small bakery in Hanoi, and she's one of the most practical people I know.

I've obviously known her all my life, but we only became really close three years ago, when I moved from my hometown to Hanoi to start university. The plan was that I'd stay with her for a couple of months until I found somewhere to rent, and in the end I stayed for almost a year.

She helped me in more ways than I can count. On a practical level, she showed me how to get around the city, which was quite overwhelming at first, and she helped me find a part-time job at a friend's café. She also made sure I ate properly, which, as a first-year student, I definitely wouldn't have done on my own. But I think the most valuable help was the advice she gave me. Whenever I complained about something, she'd listen and then ask, "So, what are you going to do about it?" It sounds simple, but it pushed me to solve my own problems instead of waiting for someone else to do it.

Her help mattered so much because that first year away from home can be really lonely. Thanks to her, I never felt homesick for long, and by the time I moved into my own place I felt genuinely independent. I don't think I'd have settled in nearly as quickly without her.`,
        why: {
          fc: "Clear structure that mirrors the card (who → how you know them → what she did → why it mattered), with signposting that sounds spoken, not written ('On a practical level', 'But I think the most valuable…').",
          lr: "Precise and natural: 'in more ways than I can count', 'get around the city', 'overwhelming', 'homesick', 'settled in', 'genuinely independent'.",
          gra: "Complex structures with full control: future in the past ('The plan was that I'd stay'), third conditional ('I definitely wouldn't have done'; 'I don't think I'd have settled in'), relative and non-defining clauses.",
          pr: "To imitate: group words into natural chunks ('she helped me find a part-time job | at a friend's café'), use contractions (I'd, wouldn't, she'd), and change your voice slightly for the quoted question to make it vivid.",
        },
      },
    ],
    language: ["struggling with", "free of charge", "things started to click", "in more ways than I can count", "settle in", "I owe a lot to …"],
    part3: [
      { q: "Who do people in your country usually turn to when they need help?", tip: "Compare groups (family, friends, professionals) and say how it is changing.", sample: "Traditionally, family has always been the first place people go, partly because extended families often live close together in Vietnam. That's still true for big things like money or illness. But for everyday problems, younger people increasingly turn to friends or even to online communities, especially when they've moved away from home for work or study." },
      { q: "Is it better to help people by giving them money or by giving them time?", tip: "Give a 'depends' answer, but with a clear principle.", sample: "I think it depends on the situation. In an emergency, money is often the most useful thing, because it solves an immediate problem. In the long run, though, time and advice tend to make a bigger difference, because they help people solve problems themselves. A mentor who spends an hour a week with a student can change their whole direction in life, which money alone usually can't do." },
      { q: "Do you think people are less willing to help strangers than in the past?", tip: "Avoid a simple yes/no; explain the reasons.", sample: "In some ways, yes. In big cities people are busier and more cautious, so they might hesitate to stop for someone they don't know. At the same time, technology has made helping strangers easier in other ways: people donate to online fundraisers for someone they've never met, or answer questions in forums for free. So I'd say kindness hasn't disappeared, it's just taken different forms." },
      { q: "Should schools teach children to help others?", tip: "Give an opinion and a practical example.", sample: "Yes, I believe they should, although it works better through experience than through lectures. For example, schools could organise volunteering projects or pair older students with younger ones as reading buddies. When children actually see the effect of their help, they develop empathy in a way that a textbook lesson simply can't achieve." },
    ],
  },
  {
    id: "p2-older-person",
    part: 2,
    topic: "people",
    title: "An older person you admire",
    cue: "Describe an older person you admire.",
    points: ["who this person is", "how often you see them", "what this person is like"],
    explain: "and explain why you admire them.",
    thinking: [
      "Grandparents, an old neighbour or a family friend all work. Pick someone with ONE strong quality you can illustrate with a story.",
      "Describe personality through actions ('she gets up at five to…') rather than lists of adjectives.",
      "For 'why you admire them', connect their quality to something you want in your own life.",
    ],
    samples: [
      {
        approach: "Quality shown through daily habits",
        notes: ["grandad, 82", "every weekend", "garden at 5 a.m., reads news, learnt smartphone", "curious, patient", "never stops learning", "I want to age like that"],
        text: `I'm going to talk about my grandfather, who's eighty-two and lives in a village about an hour outside Hanoi. I see him most weekends, because my family usually drives out there on Sunday for lunch.

The first thing you'd notice about him is how active he is for his age. He's up at five every morning to look after his vegetable garden, and he still cycles to the market rather than letting anyone drive him. But what really stands out is his curiosity. A couple of years ago he decided he wanted to video-call his grandchildren, so he asked me to teach him how to use a smartphone. Most people his age would have given up after the first lesson, because he kept pressing the wrong buttons, but he wrote every step down in a little notebook and practised until he'd mastered it. Now he sends me news articles he thinks I'll find interesting, which still makes me laugh.

He's also incredibly patient. I've never once heard him raise his voice, even when we were noisy children running through his house.

I admire him mainly because he's shown me that getting old doesn't have to mean becoming closed-minded. A lot of people stop learning once they retire, but he treats every new thing as a challenge rather than a threat. Whenever I feel too lazy to learn something new, I think of him with his notebook, slowly working out how to send a photo. Honestly, if I'm half as curious as he is at eighty, I'll be very happy.`,
        why: {
          fc: "Develops each point fully and without hesitation. Moves from general description to a specific illustrative story and then to a reflective conclusion. Discourse markers ('The first thing…', 'But what really stands out…', 'However') are natural and varied.",
          lr: "Wide and precise: 'active for his age', 'what really stands out', 'mastered it', 'raise his voice', 'closed-minded', 'a challenge rather than a threat'.",
          gra: "Range and accuracy: second and third conditional patterns ('Most people… would have given up'; 'if I'm half as curious as he is'), relative clauses, past perfect ('until he'd mastered it').",
          pr: "To imitate: emphasise the key contrast in the conclusion ('a CHALLENGE rather than a THREAT'), use falling intonation at the end of each main point, and smile through the funny detail; warmth in the voice helps naturalness.",
        },
      },
      {
        approach: "Life story → lesson",
        notes: ["Mrs Lan, neighbour, 70", "see her most days, stairs", "former nurse, war, raised 3 kids alone", "calm, generous, humour", "resilience", "complain less"],
        text: `The older person I really admire is Mrs Lan, who lives across the corridor from my family. She's about seventy, and I see her almost every day, usually in the morning when she's sweeping the stairs outside our flats or chatting to the security guard.

On the surface she seems like a very ordinary retired lady, but she's had an extraordinary life. She trained as a nurse when she was very young, worked in a hospital through some very difficult years, and later raised three children on her own after her husband died. Despite all of that, she's one of the calmest and most cheerful people I've ever met. She has a wonderful sense of humour, and she's always the first to help when someone in the building is ill. When I had a bad fever last year and my parents were away, she brought me rice porridge twice a day and checked my temperature like the nurse she used to be.

The reason I admire her so much is her resilience. She's faced far more hardship than most people I know, yet she never complains and she never seems bitter. She once told me that you can't choose what happens to you, but you can choose how much space you give it in your head, and that's stayed with me. Whenever I start worrying about something small, like a bad mark, I remember her and it puts things into perspective.`,
        why: {
          fc: "Speaks fluently and at length with a clear arc (present → past → qualities → lesson). Ideas connect logically ('On the surface… but', 'Despite all of that', 'However', 'The reason… is').",
          lr: "Sophisticated but natural vocabulary: 'extraordinary life', 'raised three children on her own', 'resilience', 'hardship', 'bitter', 'puts things into perspective'.",
          gra: "Flexible structures: 'Despite all of that', 'like the nurse she used to be', reported speech ('She once told me that you can't choose…'), present perfect ('She's faced far more hardship').",
          pr: "To imitate: slow down slightly for the quoted advice so it lands, stress 'CHOOSE' both times, and link words smoothly ('she's always the first to help' → /ʃiːz‿ɔːlweɪz/).",
        },
      },
    ],
    language: ["active for his age", "what really stands out", "on the surface", "resilience", "puts things into perspective", "closed-minded"],
    part3: [
      { q: "What can young people learn from older people?", tip: "Name a kind of knowledge and give an example.", sample: "Quite a lot, I think, especially practical wisdom that you can't get from the internet. Older people have lived through economic ups and downs, so they're often much better at saving money and not panicking in a crisis. My grandparents, for instance, kept a little savings jar for emergencies their whole lives, and that kind of habit is something young people could really benefit from." },
      { q: "Do older and younger people spend enough time together today?", tip: "Explain causes of the change.", sample: "Probably less than in the past. Families used to live under one roof, so children grew up surrounded by grandparents. Now young people often move to cities for work, and even when they live nearby, they're busy and spend a lot of their free time online. I think that's a loss for both sides, because older people can feel isolated and young people miss out on their experience." },
      { q: "How should society take care of elderly people?", tip: "Give a balanced answer: family and the state.", sample: "I think it has to be a shared responsibility. Families should stay involved, because older people need emotional support, not just physical care. But the state also has a role, for example by providing affordable healthcare and community centres where elderly people can meet others. In Vietnam, as the population ages, those public services will become much more important." },
      { q: "Is it good for retired people to keep working?", tip: "Discuss choice vs necessity.", sample: "If they choose to, yes, because work can give people a sense of purpose and keep their minds active. Part-time work or volunteering can be ideal. The problem is when people have to keep working because their pension isn't enough; then it can be exhausting, especially in physical jobs. So I'd say it's positive as an option but worrying as a necessity." },
    ],
  },
  {
    id: "p2-teacher",
    part: 2,
    topic: "people",
    title: "A teacher who influenced you",
    cue: "Describe a teacher who has had an important influence on you.",
    points: ["who the teacher was", "what subject they taught", "what they were like as a teacher"],
    explain: "and explain how they influenced you.",
    thinking: [
      "Pick one memorable teaching habit (how they corrected you, a project, a phrase they used) to build the talk around.",
      "Avoid a list of adjectives ('kind, friendly, helpful'). Show ONE quality with a concrete moment.",
      "Influence = what you do differently now because of them.",
    ],
    samples: [
      {
        approach: "Teaching style → specific moment → influence",
        notes: ["Ms Trang, English, Grade 10", "debates, no fear of mistakes", "red pen story", "speak first, perfect later", "chose English teaching"],
        text: `The teacher I'd like to talk about is Ms Trang, who taught me English in Grade 10. She was quite young at the time, probably only a few years out of university, and she had a very different style from the other teachers at my school.

Most of our English lessons before that had been about grammar exercises and vocabulary lists, but Ms Trang wanted us to actually use the language. Almost every week we had a short debate on a simple topic, like whether students should wear uniforms, and everyone had to say at least one thing. I was terrified at first, because my speaking was really weak, and I was very self-conscious about making mistakes.

There's one moment I remember really clearly. After my first debate, I asked her why she hadn't corrected any of my errors, and she said, "Because today I wanted to hear your ideas, not your grammar." Then she showed me her notebook, where she'd written down the two most important mistakes to work on next time. That approach completely changed how I felt about speaking. Instead of trying to be perfect, I started trying to be understood, and my confidence grew enormously over that year.

Her influence on me has been huge. Not only did my English improve, but she's the main reason I decided to study English teaching at university. Now, whenever I plan a lesson during my teaching practice, I ask myself the same question she seemed to ask: are the students actually getting the chance to use the language?`,
        why: {
          fc: "Coherent and well-paced, with a clear focus on one teaching habit. The story builds to a key moment and the conclusion links back to the start. Spoken discourse markers ('There's one moment I remember', 'However', 'Now, whenever…') sound natural.",
          lr: "Precise, idiomatic: 'a few years out of university', 'self-conscious', 'trying to be understood', 'grew enormously', 'teaching practice'.",
          gra: "Wide range accurately used: inversion ('Not only did my English improve'), past perfect ('had been', 'she'd written'), reported and direct speech, relative clauses.",
          pr: "To imitate: contrast stress in the quote ('your IDEAS, not your GRAMMAR'), a short pause before the quote, and rising-falling intonation on the final question.",
        },
      },
      {
        approach: "Contrast: before and after the teacher",
        notes: ["Mr Duc, history, Grade 8", "boring subject before", "stories, role-play, 'why' questions", "strict but fair", "critical thinking, read news"],
        text: `I'd like to describe Mr Duc, my history teacher in Grade 8. Before his class, I honestly thought history was the most boring subject on the timetable; it just felt like memorising dates for tests.

Mr Duc changed that within a few weeks. Instead of starting with dates, he'd start every lesson with a story, often about an ordinary person living through a big event, like a farmer during a famine or a soldier writing home. Then he'd ask us questions such as "What would you have done?" or "Why do you think the leaders made that decision?" Sometimes we even did role-plays, where half the class argued for one side of a historical decision and half argued against it.

As a person, he was strict but fair. He expected us to do the reading and he didn't accept excuses, but he also never made anyone feel stupid for giving a wrong answer, as long as they could explain their thinking.

The way he influenced me goes beyond history. He taught me to ask why things happen rather than just accepting what I'm told, and that habit has stayed with me. These days, when I read the news, I automatically ask myself who benefits from a decision and what the other side might say. I also think he's part of the reason I enjoy teaching now, because he showed me that any subject can be interesting if you connect it to real people.`,
        why: {
          fc: "Organised around a clear contrast (before vs after his class), so the long turn has direction. Every card point is covered and the final section extends the influence to the present.",
          lr: "Varied, natural vocabulary: 'on the timetable', 'living through a big event', 'famine', 'strict but fair', 'goes beyond', 'who benefits from a decision'.",
          gra: "Range: 'would' for past habits, embedded questions ('Why do you think the leaders made that decision?'), conditional ('What would you have done?'), 'as long as…'.",
          pr: "To imitate: lively intonation when giving the teacher's questions, and clear word stress on multi-syllable words ('hisTORical', 'auTOmatically').",
        },
      },
    ],
    language: ["a different style", "self-conscious", "strict but fair", "goes beyond", "has stayed with me", "made the subject come alive"],
    part3: [
      { q: "What makes a good teacher?", tip: "Choose the most important quality and justify it.", sample: "For me, the most important quality is the ability to understand where students are struggling. Knowledge of the subject is obviously necessary, but a teacher who can't see why a student is confused will just repeat the same explanation louder. Good teachers notice the gap and find a different way in, whether that's an example, a picture or a question." },
      { q: "Should teachers be strict or friendly?", tip: "Reject the either/or and explain.", sample: "I don't think it's either one or the other. The best teachers I've had were friendly in the sense that you could approach them, but strict about standards and deadlines. If a teacher is only friendly, students may not take the work seriously; if they're only strict, students become afraid to make mistakes, which is fatal in subjects like languages." },
      { q: "Will teachers be replaced by technology in the future?", tip: "Give a careful prediction.", sample: "Some parts of teaching will probably be automated, like marking simple exercises or explaining basic grammar, and that's not necessarily a bad thing. But I can't see technology replacing teachers completely, because so much of teaching is about motivation and relationships. A student who's losing interest needs a person who notices and cares, and that's very hard to program." },
      { q: "Why do fewer young people want to become teachers in some countries?", tip: "Give reasons, ideally ranked.", sample: "The main reason is probably pay. Teachers often earn much less than people with similar qualifications in business or technology. On top of that, the workload is heavy, with marking and paperwork in the evenings, and in some places teachers feel they're not respected as much as they used to be. Unless those conditions improve, it's hard to attract talented graduates." },
    ],
  },
  {
    id: "p2-relax-place",
    part: 2,
    topic: "places",
    title: "A place where you relax",
    cue: "Describe a place in your town or city where you like to relax.",
    points: ["where it is", "how often you go there", "what you do there"],
    explain: "and explain why it helps you relax.",
    thinking: [
      "Use your senses to describe the place: what you see, hear and smell. This gives natural, precise vocabulary.",
      "'Why it helps you relax' is about contrast: compare it with your busy routine.",
      "A quiet café, a lake, a park or a rooftop all work. Choose one you have real memories of.",
    ],
    samples: [
      {
        approach: "Senses + contrast with daily life",
        notes: ["Truc Bach Lake, evening", "2–3 times a week", "walk, sit, watch fishermen, tea stall", "breeze, quiet", "away from screens and traffic"],
        text: `The place I'd like to describe is Truc Bach Lake, which is a small lake right next to West Lake in Hanoi. It's only about ten minutes from where I live, so I go there quite often, probably two or three evenings a week, usually after I've finished studying.

What I normally do is very simple. I walk slowly around the lake, which takes about half an hour, and then I sit at a little tea stall on the corner where an old lady sells iced tea and sunflower seeds. From there you can watch people fishing, couples taking photos and kids learning to ride their bikes. Sometimes I bring a book, but to be honest I rarely read much; I mostly just watch the world go by.

The reason it helps me relax is the contrast with the rest of my day. Most of my time is spent either in crowded classrooms or staring at a laptop screen, and the streets on my way home are full of motorbikes and horns. Around the lake, the traffic seems to fade into the background. In the evening there's a cool breeze off the water, the light turns orange as the sun sets, and everything feels slower. I find that after half an hour there my head is clearer and I can think about my problems more calmly.

It's not a famous tourist spot, and that's exactly why I like it. It feels like a small, ordinary piece of the city that belongs to the people who live nearby.`,
        why: {
          fc: "Flows effortlessly and covers every point, then adds a short, thoughtful conclusion. The contrast structure ('The reason… is the contrast with…') gives the answer a clear logic.",
          lr: "Vivid, precise vocabulary: 'watch the world go by', 'fade into the background', 'a cool breeze off the water', 'a tourist spot'. Collocations sound native-like.",
          gra: "Accurate complex structures: cleft sentence ('What I normally do is very simple'), relative clauses ('where an old lady sells…'), passive ('Most of my time is spent'), 'that's exactly why…'.",
          pr: "To imitate: slower pace and softer voice for the calm description, clear contrast stress ('CROWDED classrooms… everything feels SLOWER'), and natural linking ('turns orange as').",
        },
      },
      {
        approach: "Routine → ritual → meaning",
        notes: ["rooftop café near home", "Sunday mornings", "same table, black coffee, journal, plan week", "plants, view over roofs", "ritual, reset"],
        text: `I'm going to talk about a small rooftop café near my flat. It's on the top floor of an old five-storey building, and you have to climb some quite steep stairs to get there, which probably keeps a lot of people away.

I go there almost every Sunday morning, and I've done that for about a year now. It's become a kind of ritual. I sit at the same table in the corner, order a black coffee, and spend an hour writing in my journal. I write about what happened during the week, what went well and what didn't, and then I make a rough plan for the week ahead.

The café itself is lovely. It's full of plants hanging from the walls, and from the edge of the roof you can see across hundreds of rooftops, with a few pagodas and the river in the distance. Early on Sunday it's almost empty, apart from a couple of regulars who sit quietly with their newspapers.

I think it relaxes me for two reasons. First, physically being above the city gives me a sense of distance from it; the noise is still there, but it feels far away. Second, the ritual itself is calming. During the week my schedule changes all the time, but on Sunday morning I know exactly where I'll be and what I'll be doing. It's like pressing a reset button before the next week begins.`,
        why: {
          fc: "Well organised and fluent, with clear signposting for the explanation ('two reasons. First… Second…'). Ideas are extended without repetition.",
          lr: "Natural and precise: 'a kind of ritual', 'a rough plan', 'regulars', 'a sense of distance', 'pressing a reset button'.",
          gra: "Range: present perfect continuous meaning ('I've done that for about a year'), future continuous ('what I'll be doing'), relative clauses, comparison.",
          pr: "To imitate: steady rhythm with clear thought groups, and emphasis on the two reasons ('FIRST… SECOND…') so the listener can follow the structure.",
        },
      },
    ],
    language: ["watch the world go by", "fade into the background", "a cool breeze", "a ritual", "regulars", "press a reset button"],
    part3: [
      { q: "Why do people find it hard to relax nowadays?", tip: "Give two linked causes.", sample: "I think the biggest reason is that work and study follow us everywhere through our phones. In the past, when you left the office, you were genuinely off duty; now there's always another message. On top of that, many people fill their free time with more stimulation, like scrolling or gaming, which keeps the brain busy rather than letting it rest." },
      { q: "Do cities have enough public spaces for people to relax?", tip: "Answer for your country with examples.", sample: "Not really, at least not in the busiest parts of Vietnamese cities. Land is extremely valuable, so it tends to be used for shops and apartments rather than parks. The lakes in Hanoi are an exception and they're always packed, which shows how much people want these spaces. Newer housing developments are starting to include parks, but older districts are still very short of green space." },
      { q: "Is it better to relax alone or with other people?", tip: "Personality-based answer with a clear view.", sample: "It really depends on your personality. Introverts usually recharge by spending time alone, while extroverts often feel more relaxed after an evening with friends. Personally, I think most people need a balance: some quiet time to reflect, and some social time so they don't become isolated." },
      { q: "Should employers do more to help their staff relax?", tip: "Opinion + practical measures.", sample: "Yes, I think it's in their own interest. Stressed employees make more mistakes and are more likely to leave. Simple things like proper breaks, quiet rooms and a clear rule that people don't answer emails late at night can make a big difference, and they don't cost much compared with the cost of burnout." },
    ],
  },
  {
    id: "p2-return-place",
    part: 2,
    topic: "places",
    title: "A place you would like to visit again",
    cue: "Describe a place you have visited that you would like to go back to.",
    points: ["where it is", "when you went there", "what you did there"],
    explain: "and explain why you would like to go back.",
    thinking: [
      "Mix past tenses (the visit) and future/conditional forms (going back). This naturally shows grammatical range.",
      "Give one or two specific memories rather than a list of tourist sights.",
      "'Why go back' can be unfinished business: something you missed or want to experience differently.",
    ],
    samples: [
      {
        approach: "Memory → unfinished business",
        notes: ["Hoi An, 2 years ago, school trip", "lanterns, tailor, old town", "rushed, rain", "go back slowly, cycle to villages, cooking class"],
        text: `The place I'd love to go back to is Hoi An, the old trading town in central Vietnam. I went there about two years ago on a trip with my class at the end of our first year at university.

We only had two days there, and to be honest the whole trip was a bit of a rush. On the first day we did the typical tourist things: we walked around the old town, visited a couple of the old merchant houses and the Japanese bridge, and in the evening we watched people releasing paper lanterns onto the river, which was genuinely magical. The second day it rained heavily, so we spent most of it in cafés, and a few of my friends had clothes made at a tailor's shop.

The reason I want to go back is that I feel I only saw the surface of the place. Because we were in a big group with a tight schedule, we never had time to just wander, and we stayed in the busiest part of town the whole time. Next time I'd like to go on my own or with one friend, rent a bicycle and ride out to the vegetable villages and the beach, which I've heard are beautiful and far quieter. I'd also love to take a cooking class, because the food was one of the highlights, and I'd like to learn how to make cao lau, the local noodle dish.

So in a way it's unfinished business. I had a wonderful time, but I left with the feeling that there was a lot more to discover.`,
        why: {
          fc: "Speaks at length with a clear direction (visit → what was missing → what I'd do next time), and a neat concluding phrase ('unfinished business'). No hesitation over language.",
          lr: "Precise, natural vocabulary: 'a bit of a rush', 'merchant houses', 'genuinely magical', 'had clothes made', 'a tight schedule', 'unfinished business'.",
          gra: "Range: causative ('had clothes made'), past and present perfect contrast, conditional/future ('Next time I'd like to…'), relative clauses ('which I've heard are beautiful').",
          pr: "To imitate: pronounce local names clearly and slightly slower, stress 'SURFACE' and 'unFINished business', and use natural weak forms ('to be honest' /tə bi ˈɒnɪst/).",
        },
      },
      {
        approach: "Experience → feelings → reasons",
        notes: ["Ha Giang, north, last autumn", "motorbike loop, 3 days", "mountains, ethnic markets, homestay", "felt small, free", "with parents, different season"],
        text: `I'd really like to go back to Ha Giang, a mountainous province in the far north of Vietnam, on the border with China. I went there last October with two friends, and we spent three days riding motorbikes around what's known as the Ha Giang loop.

It was easily the most memorable trip I've ever been on. The roads wind through enormous limestone mountains, and at some points you're riding along the edge of a valley with a river hundreds of metres below. We stopped at small markets where people from different ethnic groups were selling vegetables, handmade fabric and corn wine, and at night we stayed in homestays with local families, eating dinner on the floor with them and trying to communicate with a mixture of Vietnamese and gestures.

There are a few reasons why I want to return. The first is simply the scenery; I've never felt so small and so free at the same time, and photos really don't do it justice. The second is that I'd like to see it at a different time of year. When we went, the rice terraces had already been harvested and the buckwheat flowers had only just started to open, but people say that by November whole hillsides turn pink and white. And finally, I'd love to take my parents. They've never travelled much in the north, and I think it would mean a lot to them to see how diverse our country is.`,
        why: {
          fc: "Fluent and coherent; the explanation is clearly organised ('The first is…', 'The second is…', 'And finally…') and each reason is extended.",
          lr: "Topic-specific vocabulary used precisely: 'mountainous province', 'wind through', 'limestone mountains', 'homestays', 'rice terraces', 'don't do it justice'.",
          gra: "Accurate complex forms: superlative + present perfect ('the most memorable trip I've ever been on'), past perfect passive ('had already been harvested'), conditional ('it would mean a lot to them').",
          pr: "To imitate: expressive intonation for description ('ENORmous limestone mountains'), clear stress in 'I've never felt so SMALL and so FREE', and smooth linking within chunks.",
        },
      },
    ],
    language: ["a bit of a rush", "genuinely magical", "only saw the surface", "unfinished business", "don't do it justice", "off the beaten track"],
    part3: [
      { q: "Why do some people prefer to visit the same place again and again?", tip: "Explain the psychology.", sample: "I think it's about comfort and depth. When you return to a place, you don't have to plan everything or worry about getting lost, so the holiday is more relaxing. You also notice details you missed the first time and build a kind of relationship with the place, maybe a favourite café or a family you stay with. Some people find that more rewarding than constantly ticking off new destinations." },
      { q: "How has tourism changed in your country in recent years?", tip: "Describe trends with causes.", sample: "It's grown enormously. Twenty years ago, most domestic travel was visiting relatives at Tet, but now many young Vietnamese travel just for pleasure, helped by cheap flights and social media. We've also seen a shift towards experiences, like trekking, homestays and food tours, rather than just visiting famous sights." },
      { q: "What problems can tourism cause for local people?", tip: "Give two problems and their effects.", sample: "One obvious problem is overcrowding: in popular towns the streets can become so packed that daily life is difficult for residents. Another is rising prices. When hotels and cafés aim at tourists, the cost of rent and even food goes up, which can push local families out of the areas where they've lived for generations." },
      { q: "Should famous places limit the number of visitors?", tip: "Opinion + how it could work.", sample: "For very fragile places, I think they should. A limited number of tickets per day, booked in advance, can protect old buildings or natural areas from damage and also give visitors a better experience. The money from tickets could then be spent on maintenance and on the local community." },
    ],
  },
  {
    id: "p2-building",
    part: 2,
    topic: "places",
    title: "An interesting building",
    cue: "Describe an interesting building you have seen.",
    points: ["where it is", "what it looks like", "what it is used for"],
    explain: "and explain why you find it interesting.",
    thinking: [
      "You don't need to know architecture; describe shape, materials, colour and how it feels to be inside.",
      "Old vs new is a natural angle: a building with history, or one that looks surprising.",
      "Use the passive for history ('it was built…', 'it has been turned into…').",
    ],
    samples: [
      {
        approach: "History of the building → present use",
        notes: ["old cinema → bookshop, Hanoi", "1930s facade, high ceiling, balcony seats kept", "bookshop + café", "old + new, memory"],
        text: `The building I'd like to talk about is an old cinema in Hanoi that has been turned into a bookshop. It's on a quiet street in the old quarter, and you could easily walk past it without noticing, because from the outside it just looks like a faded yellow building with a tall wooden door.

Once you go inside, though, it's really striking. The building was originally built in the nineteen-thirties, and the owners have kept a lot of the original features. The ceiling is very high, there are old film posters on the walls, and they've kept part of the curved balcony where people used to sit to watch films. Now the balcony is a reading area with armchairs, and downstairs, where the screen used to be, there are rows of bookshelves and a small café counter.

These days it's used as a bookshop during the day, and in the evenings they sometimes hold talks or show old films, which I think is a lovely nod to its history.

What I find interesting about it is the way it mixes the past and the present. A lot of old buildings in Hanoi have either been knocked down or left to fall apart, so it's refreshing to see one that's been given a new purpose without losing its character. When I sit on the balcony with a book, I sometimes imagine the people who sat in the same spot eighty or ninety years ago, watching black-and-white films. It makes the history of the city feel very close and very real.`,
        why: {
          fc: "Clear progression from outside to inside to current use to personal response. The long turn stays focused and every sentence adds information.",
          lr: "Precise descriptive vocabulary: 'faded yellow building', 'really striking', 'original features', 'curved balcony', 'a nod to its history', 'knocked down', 'left to fall apart', 'character'.",
          gra: "Range of passives used naturally ('has been turned into', 'was originally built', 'have been knocked down', 'been given a new purpose'), relative clauses with 'where' and 'whose'.",
          pr: "To imitate: stress for contrast ('from the OUTSIDE… Once you go INSIDE'), and clear pronunciation of years ('the nineteen-thirties').",
        },
      },
      {
        approach: "First impression → details → meaning",
        notes: ["Landmark 81, HCMC", "tallest in VN, glass, bamboo-shaped", "flats, hotel, mall, viewing deck", "went up at night", "symbol of growth, mixed feelings"],
        text: `I'm going to describe Landmark 81 in Ho Chi Minh City, which is the tallest building in Vietnam. It stands beside the Saigon River, and you can see it from almost anywhere in the city.

My first impression was simply how enormous it is. It's made almost entirely of glass, and the design is said to be inspired by a bundle of bamboo stems, so it's made of several sections that rise to different heights, a bit like steps. During the day it reflects the sky, and at night it's lit up with changing colours.

It's a mixed-use building, so it has lots of different functions. The lower floors are a big shopping mall, there are luxury apartments and a hotel in the middle, and near the very top there's an observation deck. I went up there one evening with my cousin, and the view was incredible; you could see the river curving through the city and thousands of motorbike lights moving like streams below us.

I find it interesting partly because of the design, but mainly because of what it represents. For many people it's a symbol of how fast Vietnam has developed over the last twenty years. At the same time, I have slightly mixed feelings about it, because it's surrounded by areas where people still live in very small, simple houses. So for me it's an interesting building not just to look at, but to think about.`,
        why: {
          fc: "Speaks fluently with clear sections and a reflective ending that adds depth. Transitions are smooth and natural ('My first impression…', 'At the same time…').",
          lr: "Accurate, varied vocabulary: 'made almost entirely of glass', 'inspired by', 'mixed-use building', 'observation deck', 'what it represents', 'mixed feelings'.",
          gra: "Range with control: reporting passive ('is said to be inspired by'), 'so… that' patterns, relative clauses, comparison ('a bit like steps', 'like streams').",
          pr: "To imitate: rhythm in lists ('the lower floors… in the middle… near the very top'), and clear stress in 'not just to LOOK at, but to THINK about'.",
        },
      },
    ],
    language: ["really striking", "original features", "has been turned into", "a nod to its history", "knocked down", "mixed feelings"],
    part3: [
      { q: "Should old buildings be protected or replaced with new ones?", tip: "Balanced view with criteria.", sample: "I think buildings with real historical or cultural value should definitely be protected, because once they're gone, they're gone forever. But not every old building is worth saving, especially if it's unsafe or blocking much-needed housing. A sensible approach is to protect the most significant ones and, where possible, give them new uses so they stay part of everyday life." },
      { q: "What makes a building beautiful?", tip: "Give criteria with examples.", sample: "For me, a beautiful building fits its surroundings and the climate. Traditional Vietnamese houses, for example, have deep roofs and open courtyards that keep them cool, and that harmony between form and function is beautiful. A glass tower might be impressive, but if it overheats and needs huge air conditioning, I'm not sure I'd call it beautiful." },
      { q: "Do you think cities in the future will look very different?", tip: "Predict with reasons.", sample: "In some ways, yes. I expect more green buildings, with plants on roofs and walls, because cities are getting hotter and need to cope with that. Public transport will probably shape cities more, with denser areas around stations. But the basic feel of a city, with markets and street life, may stay surprisingly similar." },
      { q: "Who should decide what is built in a city?", tip: "Discuss stakeholders.", sample: "Ideally, it should be a shared decision. Planners and architects have the expertise, but local residents are the ones who have to live with the result, so they should be consulted. The problem in many cities is that developers with money have too much influence, and the needs of ordinary residents, like parks and schools, get overlooked." },
    ],
  },
];
