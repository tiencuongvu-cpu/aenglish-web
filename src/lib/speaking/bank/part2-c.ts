import type { Part2Card } from "../types";

export const PART2_C: Part2Card[] = [
  {
    id: "p2-celebration",
    part: 2,
    topic: "experiences",
    title: "A happy celebration",
    cue: "Describe a celebration you enjoyed.",
    points: ["what the celebration was", "where and when it took place", "who was there and what you did"],
    explain: "and explain why you enjoyed it.",
    thinking: [
      "Choose one specific occasion (a wedding, Tet at your grandparents', a graduation), not 'celebrations in general'.",
      "Use the senses: food, sounds, decorations. Concrete details sound fluent and natural.",
      "Your reason should be personal: a person, a feeling or a moment, not just 'the food was delicious'.",
    ],
    samples: [
      {
        approach: "Scene → moment → meaning",
        notes: ["grandparents' 50th wedding anniversary", "last spring, home village, Nam Dinh", "40 relatives, cousins from abroad", "photo slideshow, grandpa's speech", "whole family together, rare"],
        text: `I'd like to talk about my grandparents' fiftieth wedding anniversary, which we celebrated last spring in their home village in Nam Dinh province.

It was quite a big event, at least by our family's standards. About forty relatives came, including two cousins who flew back from Australia, so it was the first time in nearly ten years that the whole family had been in one place. The party was held in the courtyard of my grandparents' house. My uncles put up a big tent, we decorated it with red lanterns and fairy lights, and my aunts spent two whole days cooking: there was boiled chicken, sticky rice, spring rolls and far too many other dishes to count.

My job was to make a slideshow of old family photos. I'd spent weeks collecting them, and when we played it after lunch, there was a lot of laughter at the old hairstyles and clothes. But the moment I remember best came at the end, when my grandfather, who is usually a man of very few words, stood up to make a short speech. He thanked my grandmother for fifty years of patience, and then he admitted that he'd been too nervous to speak to her for three months after they first met. Everyone burst out laughing, and my grandmother went bright red.

I enjoyed it so much because it was a rare chance to see how big and close our family really is. In everyday life we're scattered across different cities and busy with our own lives, but that day it felt as if we were all part of the same story. It also made me appreciate my grandparents more, as people and not just as grandparents.`,
        why: {
          fc: "Fluent and fully coherent: background → preparations → the key moment → reflection. The talk builds towards one memorable scene, which keeps the listener engaged.",
          lr: "Vivid, natural language: 'by our family's standards', 'put up a tent', 'fairy lights', 'a man of very few words', 'burst out laughing', 'went bright red', 'scattered across'.",
          gra: "Wide, accurate range: past perfect ('the first time… the whole family had been', 'he'd been too nervous'), passive ('was held'), relative clauses, 'as if' clause.",
          pr: "To imitate: lively storytelling intonation, a pause before 'But the moment I remember best', and clear stress on the funny detail ('THREE MONTHS').",
        },
      },
      {
        approach: "Unexpected celebration → why small can be best",
        notes: ["surprise party for flatmate", "Hanoi, our flat, last October", "8 friends, she got first job", "homemade cake (collapsed), karaoke", "joy of surprise, effort, friendship"],
        text: `The celebration I'm going to describe was quite small, but it's one of my favourite memories: a surprise party my friends and I organised for our flatmate, Thao, last October.

Thao had been job-hunting for about six months after graduating, and she was starting to lose confidence. Then one Friday afternoon she got a phone call offering her a position at a design company she'd always wanted to work for. She messaged us the news, and the rest of us immediately decided we had to celebrate that same evening.

We had about three hours. One friend kept her busy by inviting her to a café, while the rest of us rushed back to our flat. We bought balloons, cooked her favourite noodle soup and tried to bake a cake, which unfortunately collapsed in the middle, so we filled the hole with fruit and pretended it was meant to look like that. When she walked in and saw everyone, she was so surprised that she just stood in the doorway with her hand over her mouth. After dinner we did karaoke on a laptop until the neighbours knocked on the wall.

What I enjoyed most was the feeling of sharing good news that had been a long time coming. We'd all seen how hard the previous months had been for her, so her happiness felt like everyone's happiness. And I think it showed that a celebration doesn't need to be expensive or carefully planned. Ours was rushed, a bit chaotic and the cake was a disaster, but it was full of genuine warmth, and that's what people remember.`,
        why: {
          fc: "Speaks at length with a clear story arc and an insightful conclusion ('doesn't need to be expensive or carefully planned'). Linking is natural and varied.",
          lr: "Precise, idiomatic vocabulary: 'job-hunting', 'lose confidence', 'kept her busy', 'collapsed', 'a long time coming', 'chaotic', 'genuine warmth'.",
          gra: "Accurate range: past perfect continuous ('had been job-hunting'), 'so… that' result, participle-free relative clauses ('a company she'd always wanted to work for'), passive infinitive ('was meant to look like').",
          pr: "To imitate: humour through tone on the cake, natural rhythm in the list of preparations, and sentence stress on the conclusion ('GENUINE WARMTH').",
        },
      },
    ],
    language: ["by our standards", "a man of few words", "burst out laughing", "a long time coming", "scattered across", "genuine warmth"],
    part3: [
      { q: "Why are celebrations important in a society?", tip: "Social functions of celebrations.", sample: "They bring people together and mark the important moments in life, like birth, marriage or success, so that we pause and notice them. Shared festivals also keep traditions alive and give a community a sense of identity. Without them, life would just be one working day after another. In my own family, for example, the Mid-Autumn Festival is the one evening when three generations sit together, and I think that shared ritual is what holds families together when everyone is busy." },
      { q: "Do people spend too much money on celebrations nowadays?", tip: "Opinion + example.", sample: "Some do, especially on weddings. In Vietnam, families sometimes borrow money to host hundreds of guests because they worry about what people will think. I understand the wish to make the day special, but a celebration's value comes from the people and the atmosphere, not from how much it costs. Some couples are starting to push back, with smaller weddings and the money saved for a home instead, and I think that's a much healthier way to start married life." },
      { q: "How are traditional festivals changing in your country?", tip: "Then vs now, with causes.", sample: "Tet is a good example. It used to involve weeks of preparation, like making banh chung at home, but now many families buy food ready-made and some even travel abroad during the holiday. Busy city life and higher incomes are the main reasons. The core idea, being with family, is still strong, though. If anything, the shorter preparation leaves more time to actually enjoy each other's company, so I'd say the festival has changed its form rather than lost its heart." },
      { q: "Should companies give employees time off to celebrate personal events?", tip: "Balanced view.", sample: "Within reason, yes. A day off for a wedding or a child's graduation costs the company very little, but it builds a lot of loyalty. Of course, there need to be clear rules so that it's fair for everyone and doesn't disrupt the business. I'd also say the rules should be clear and fair, so that every employee knows how much leave they can take for family events and nobody feels they have to beg their manager for a favour." },
    ],
  },
  {
    id: "p2-changed-mind",
    part: 2,
    topic: "experiences",
    title: "A time you changed your mind",
    cue: "Describe a time when you changed your mind about something.",
    points: ["what you changed your mind about", "what you thought before", "what made you change your mind"],
    explain: "and explain how you felt about the change.",
    thinking: [
      "Good topics: a career choice, a food you hated, a person, a hobby, an opinion about technology.",
      "Show a clear 'before' and 'after' with past tenses, and one turning point.",
      "The feeling can be mixed: embarrassed but grateful, relieved, more open-minded.",
    ],
    samples: [
      {
        approach: "Before → turning point → after",
        notes: ["becoming a teacher", "thought: boring, low pay, parents' wish", "volunteer summer class, mountain school", "boy who couldn't read → read story", "proud, found my path"],
        text: `I want to talk about how I changed my mind about becoming a teacher, which is ironic, because I'm now studying to be one.

When I was in high school, teaching was the last job I wanted. Both my parents are teachers, and I'd grown up watching them mark piles of homework late at night for a fairly modest salary. To me it looked repetitive and exhausting, and I was determined to do something more exciting, like working in marketing or tourism.

The turning point came in the summer after Grade 11, when I joined a volunteer trip to a small school in the mountains of Ha Giang. I only went because a friend persuaded me, and I expected to spend most of the time painting classrooms. Instead, because they were short of teachers, I was asked to help a group of eight-year-olds with reading. One boy, Minh, couldn't read a single sentence at the start, and he was so embarrassed that he wouldn't even try. I spent every afternoon with him for three weeks, using picture books and silly games, and on my last day he read a whole short story aloud to the class.

I can't really describe how that felt. It was the first time I'd ever seen something I'd done make such a direct difference to someone's life. On the bus home, I realised that what I'd seen as "repetitive" was actually the patient work that makes moments like that possible.

I felt a bit embarrassed, to be honest, because my parents had been right all along, and they were very kind about not saying "I told you so". But mostly I felt relieved, as if I'd finally found something I really wanted to do rather than something that just sounded impressive.`,
        why: {
          fc: "Clear before/after structure with a dramatic turning point and a mature reflection. Speaks fluently and at length with natural signposting ('The turning point came…', 'Instead…').",
          lr: "Sophisticated and precise: 'ironic', 'modest salary', 'determined to', 'short of teachers', 'a direct difference', 'right all along', 'I told you so'.",
          gra: "Wide, accurate range: past perfect ('I'd grown up watching'), passive ('I was asked to help'), cleft ('what I'd seen as \"repetitive\" was actually…'), 'as if' clauses.",
          pr: "To imitate: stress contrast ('the LAST job I wanted'), a warm, slower delivery at the emotional moment, and natural intonation on the quoted phrase 'I told you so'.",
        },
      },
      {
        approach: "Opinion change with evidence",
        notes: ["online learning", "before: lazy, not real learning", "pandemic + online course, structured", "now: mix best", "more open-minded, humble"],
        text: `I'd like to describe how I changed my mind about online learning.

Before the pandemic, I was quite dismissive of it. I thought online courses were for people who weren't serious about studying, and that you couldn't possibly learn properly without a teacher in the room. I'd tried a couple of free language apps, got bored after a week and decided that the whole idea just didn't work.

What changed my mind was a combination of necessity and one very good course. When my university moved all classes online for several months, I had no choice, and at first my views seemed to be confirmed: many lectures were just teachers reading slides to a silent screen. But around the same time, I signed up for an online course in phonetics run by a university in the UK. It was completely different. The videos were short and focused, there were weekly tasks with deadlines, and we had to record ourselves and give feedback on each other's pronunciation. By the end, I'd learnt more about pronunciation in eight weeks than in several years at school.

That experience made me realise my problem had never been with online learning itself, but with badly designed online learning. A well-structured course with real interaction can be just as effective as a classroom, and sometimes more so, because you can replay explanations as many times as you need.

I felt a bit humbled, because I'd been very confident in my original opinion without much evidence. Now I try to be more careful about judging things before I've given them a fair try. These days I'd say the ideal is a mix: online for flexibility and practice, and face-to-face for discussion and motivation.`,
        why: {
          fc: "A logical argument presented as a story: original view → evidence for and against → refined conclusion. Shows the ability to discuss abstract ideas fluently.",
          lr: "Precise academic vocabulary used naturally: 'dismissive', 'necessity', 'confirmed', 'well-structured', 'humbled', 'given them a fair try'.",
          gra: "Range and control: modals of impossibility ('couldn't possibly'), past perfect, cleft ('What changed my mind was…'), comparatives ('just as effective as… and sometimes more so').",
          pr: "To imitate: emphasis on the key distinction ('online learning ITSELF… BADLY DESIGNED online learning'), and clear chunking in long sentences.",
        },
      },
    ],
    language: ["the turning point came", "dismissive of", "right all along", "humbled", "give it a fair try", "it made me realise"],
    part3: [
      { q: "Why do some people find it hard to change their minds?", tip: "Psychological reasons.", sample: "Partly pride: admitting you were wrong can feel like losing face, especially in public. People also tend to look for information that supports what they already believe and ignore the rest. And if an opinion is tied to their identity, like a political view, changing it can feel like betraying their group. I've noticed this in myself, actually: when someone challenges me in front of others, my first reaction is to defend my view, even if, deep down, I suspect they have a point." },
      { q: "Is it a good thing for leaders to change their minds?", tip: "Distinguish good and bad changes.", sample: "It depends on why they change. If new evidence appears, a leader who adapts is showing good judgement, not weakness. But if they change their position every week to follow public opinion, people stop trusting them. So the key is whether the change is explained honestly. A good example is when a city reverses a traffic plan after a trial period and explains what the data showed. People tend to respect that far more than a leader who never admits a mistake." },
      { q: "How do advertisements try to change people's minds?", tip: "Techniques with examples.", sample: "They rarely use logical arguments. Instead they use emotions, like showing a happy family to sell a car, or social proof, such as 'nine out of ten people prefer…'. Many adverts now use influencers, because people trust someone they feel they know more than a company. They also repeat the same message again and again, because familiarity builds trust, so by the time we're in a shop, we often reach for the brand we've seen most without really thinking about it." },
      { q: "Do young people change their opinions more easily than older people?", tip: "Generalise carefully.", sample: "Generally, yes, because their views are still forming and they're exposed to lots of new ideas at school and online. Older people have more experience to base their opinions on, which can make them wiser but also more fixed. That said, there are plenty of open-minded older people and stubborn teenagers. So I'd say age makes some difference, but personality and education probably matter more, especially whether someone has been encouraged to question things from an early age." },
    ],
  },
  {
    id: "p2-journey",
    part: 2,
    topic: "experiences",
    title: "A long journey",
    cue: "Describe a long journey you went on.",
    points: ["where you went", "who you went with", "how you travelled"],
    explain: "and explain how you felt about the journey.",
    thinking: [
      "The card is about the journey, not the destination: talk about the travelling itself.",
      "Things that went wrong (delays, getting lost) make the best material.",
      "Use travel vocabulary: overnight train, sleeper bus, set off, stop-over, scenery.",
    ],
    samples: [
      {
        approach: "Journey as a story with a problem",
        notes: ["Hanoi → Da Nang, overnight train", "with mum and sister, Grade 10", "16 hours, delay 3 h, flood", "card games, strangers, Hai Van pass", "exhausting but best part"],
        text: `I'd like to describe a train journey I took from Hanoi to Da Nang with my mum and my younger sister when I was in Grade 10.

We were visiting my aunt, who'd just moved to Da Nang for work, and my mum decided we should go by train rather than fly, partly to save money and partly because she wanted us to see the countryside. We booked a sleeper cabin on the overnight train, which was supposed to take about sixteen hours.

We set off in the early evening. The cabin was tiny, with four narrow bunks, and we shared it with an elderly couple from Thanh Hoa who were going to visit their grandchildren. At first I was a bit annoyed, because I'd wanted privacy, but they turned out to be lovely. They shared their sticky rice with us and taught us a card game that we played until almost midnight.

The problems started in the early morning, when heavy rain flooded part of the track and we had to wait for nearly three hours in the middle of nowhere. There was no air conditioning, the toilet stopped working, and my sister was completely bored. But once we started moving again, we passed Hue and came to the coastal section around the Hai Van Pass, and the view was incredible: mist over the mountains on one side and the sea on the other.

Overall, I'd say I felt two things. Physically, the journey was exhausting, and by the time we arrived I just wanted a shower and a bed. But looking back, it's one of the trips I remember best, much more than the time in Da Nang itself. I think slow travel gives you time to notice things and meet people you'd never talk to otherwise.`,
        why: {
          fc: "Narrates a long, detailed journey in clear stages with natural time markers ('We set off…', 'The problems started…', 'once we started moving again…') and a thoughtful conclusion.",
          lr: "Accurate travel vocabulary: 'sleeper cabin', 'bunks', 'set off', 'flooded part of the track', 'in the middle of nowhere', 'coastal section', 'slow travel'.",
          gra: "Range: 'was supposed to', past perfect, 'turned out to be', relative clauses, second conditional idea ('people you'd never talk to otherwise').",
          pr: "To imitate: rising energy in the description of the view, natural linking in 'set off in the early evening', and clear stress on 'PHYSICALLY… But LOOKING BACK'.",
        },
      },
      {
        approach: "Journey that changed my view of a place",
        notes: ["motorbike, Ha Giang loop, 4 days", "3 university friends, hired driver for 1", "300 km, mountain passes", "rain, flat tyre, homestay", "freedom, small, proud"],
        text: `The longest journey I've been on was a four-day motorbike trip around the Ha Giang loop in the far north of Vietnam, which I did with three friends from university last year.

Only two of us were confident enough to ride the mountain roads ourselves, so the other two sat behind local drivers, known as "easy riders", while we followed on our own bikes. Altogether we covered about three hundred and fifty kilometres, going over some very steep mountain passes with sharp bends and huge drops on one side.

Each day followed a similar pattern. We'd set off early in the morning, stop every hour or so to take photos and stretch our legs, have lunch in a small roadside restaurant and arrive at a homestay before dark. On the second day it poured with rain for hours, and one of the bikes got a flat tyre on a remote road. We had to wait almost an hour until a farmer with a repair kit came past and helped us, refusing to accept any money.

The scenery was the highlight. I'd seen photos before, but nothing prepared me for the scale of it: layer after layer of limestone mountains, rice terraces and tiny villages clinging to the hillsides.

I felt a mixture of things. During the hard parts, especially in the rain, I was cold, tired and a bit scared. But overall I felt an incredible sense of freedom, and also of being very small next to nature. When we finally got back to Ha Giang town, I felt really proud of the four of us, because we'd looked after each other through everything. It's made me want to explore more of my own country before I travel abroad.`,
        why: {
          fc: "Coherent, organised talk that moves from logistics to routine to an incident to reflection. Fluent with varied, appropriate discourse markers.",
          lr: "Rich vocabulary: 'covered', 'steep mountain passes', 'sharp bends', 'stretch our legs', 'poured with rain', 'flat tyre', 'limestone', 'rice terraces', 'clinging to the hillsides'.",
          gra: "Accurate range: 'would' for repeated past actions, participle clauses ('refusing to accept any money', 'clinging to…'), past perfect, 'Only two of us were confident enough to…'.",
          pr: "To imitate: say numbers clearly ('three hundred and FIFTY'), and use a slower, wondering tone for 'layer after layer of limestone mountains'.",
        },
      },
    ],
    language: ["set off", "in the middle of nowhere", "stretch our legs", "poured with rain", "nothing prepared me for", "a sense of freedom"],
    part3: [
      { q: "Why do some people prefer to travel by train rather than by plane?", tip: "Several reasons.", sample: "Trains are more relaxing for many people: you can walk around, look at the scenery and there's no airport security. They're also much better for the environment on short and medium distances. And for city-to-city trips, the total time can be similar, because airports are usually far from city centres. On top of that, a train journey can be part of the holiday itself: watching rice fields and mountains go past is far more memorable than staring at the back of a seat for an hour." },
      { q: "How has travel changed in the last few decades?", tip: "Cost, technology, numbers.", sample: "It's become far cheaper and more common. Budget airlines mean that a flight from Hanoi to Bangkok can cost less than a train to Ho Chi Minh City. Technology has also changed it completely: we book, navigate and translate on our phones. The downside is that popular places are now overcrowded. And because sharing photos is now so easy, many people choose destinations that look good online rather than places they're genuinely curious about, which I think is a bit of a shame." },
      { q: "Should governments invest more in public transport for long journeys?", tip: "Opinion + reasons.", sample: "I think so, especially in high-speed rail. Vietnam is a long, narrow country, and a fast train between the north and south would cut road accidents, pollution and the pressure on airports. It's very expensive at the start, but it pays off over decades. Japan and China show what's possible: their fast trains have reshaped how people live and work, because it's suddenly realistic to travel in a morning between cities that used to be many hours apart." },
      { q: "Is it better to travel alone or with others?", tip: "Compare both.", sample: "Both have advantages. Travelling alone gives you total freedom and forces you to talk to local people, which can be very rewarding. Travelling with others is safer and cheaper, and sharing experiences makes them more memorable. Personally, I prefer a small group of close friends. That way I get some of the freedom of solo travel, because a small group can still be flexible, but I also have people to laugh with when the bus breaks down in the middle of nowhere." },
    ],
  },
  {
    id: "p2-sport",
    part: 2,
    topic: "activities",
    title: "A sport or exercise you enjoy",
    cue: "Describe a sport or form of exercise you enjoy.",
    points: ["what it is", "when and where you do it", "who you do it with"],
    explain: "and explain why you enjoy it.",
    thinking: [
      "If you don't play sports, choose walking, cycling, yoga, badminton in the park or dancing.",
      "Explain how you started: it makes a natural opening story.",
      "Reasons can be physical, mental and social. Choose two and develop them.",
    ],
    samples: [
      {
        approach: "How I started → routine → reasons",
        notes: ["badminton", "since Grade 8, dad", "3 evenings/week, community hall", "dad + neighbours' club", "fitness, stress, social"],
        text: `I'm going to talk about badminton, which is the sport I've played most regularly since I was about thirteen.

I started because of my dad. He'd played at university, and one summer he decided I was spending far too much time on my phone, so he bought two cheap rackets and dragged me to the community hall near our house. I was terrible at first and kept missing the shuttlecock completely, but I improved quite quickly, and by the end of the summer I actually looked forward to it.

These days I play three evenings a week, usually from about six to eight, at the same community hall. There's an informal club of about fifteen people, mostly neighbours, ranging from teenagers to a retired man in his seventies who is still better than most of us. We play doubles and rotate partners, so you never play with the same person all evening.

I enjoy it for three main reasons. Firstly, it's a great workout. A fast game of doubles is surprisingly intense, and after two hours I'm completely exhausted in a good way. Secondly, it's the best way I know to switch off. When you're concentrating on a shuttlecock coming at you at high speed, there's simply no room in your head for worrying about essays or exams. And finally, I love the social side. The club has a very friendly atmosphere, and it's one of the few places where I regularly spend time with people of completely different ages. I've learned a lot from them, and not just about badminton.`,
        why: {
          fc: "Well structured and fluent: background story, current routine and three clearly signposted reasons, each developed with explanation.",
          lr: "Precise vocabulary: 'dragged me to', 'shuttlecock', 'informal club', 'rotate partners', 'a great workout', 'switch off', 'the social side'.",
          gra: "Range: present perfect continuous meaning ('I've played most regularly since'), past perfect, participle phrase ('ranging from… to…'), 'when'-clauses, relative clauses.",
          pr: "To imitate: clear rhythm in the three reasons, stress on contrast ('TERRIBLE at first… looked FORWARD to it'), and natural linking ('kept missing').",
        },
      },
      {
        approach: "Exercise as a mental-health habit",
        notes: ["running", "started 2 years ago, stress exams", "6am, around Hoan Kiem lake, alone / running club Sunday", "5 km → half marathon", "clear head, discipline, achievement"],
        text: `The form of exercise I enjoy most is running. I'm not fast, and I didn't start until about two years ago, but it has become a really important part of my life.

I took it up during my final year of high school, when I was under a lot of pressure from exams and wasn't sleeping well. A cousin suggested running in the morning, and although I could only manage about ten minutes without stopping at first, I noticed that I slept better on the days I ran.

Now I usually run four mornings a week, starting at about six o'clock, before the city gets too hot and the traffic builds up. On weekdays I run on my own, usually around Hoan Kiem Lake, which is lovely at that time because it's full of older people doing tai chi and dancing. On Sundays I join a free running club, and we do a longer run together, usually about fifteen kilometres.

I enjoy it for several reasons, but the main one is that it clears my head. I often start a run feeling anxious or stuck on a problem, and by the end I feel calmer and the problem seems more manageable. It's also taught me discipline. Getting up at half past five isn't easy, and doing it anyway gives me a sense of control over my day. And I enjoy seeing progress. Last spring I finished my first half marathon, which would have been unimaginable when I couldn't run for more than ten minutes. That feeling of achievement has given me confidence in other areas too.`,
        why: {
          fc: "Natural, sustained speech with a clear progression from origin to routine to reasons; the explanation contains depth (mental benefits, discipline, achievement) rather than a list.",
          lr: "Natural, precise vocabulary: 'took it up', 'under a lot of pressure', 'the traffic builds up', 'clears my head', 'manageable', 'half marathon', 'unimaginable'.",
          gra: "Accurate range: past perfect negative ('didn't start until'), gerund subjects ('Getting up at half past five isn't easy'), third conditional idea ('would have been unimaginable when…').",
          pr: "To imitate: clear numbers ('FIFTEEN kilometres'), contrast stress ('ANXIOUS… CALMER'), and a confident falling tone at the end.",
        },
      },
    ],
    language: ["took it up", "a great workout", "switch off", "clears my head", "a sense of achievement", "the social side"],
    part3: [
      { q: "Why don't more people do regular exercise?", tip: "Several causes.", sample: "Time is the most common excuse, especially for people with long working hours and long commutes. Cost is another barrier, because gyms and sports clubs can be expensive. And in many cities, there just isn't much safe public space for running or cycling, so exercise isn't part of everyday life. I think habits also matter a lot. If people never exercised as children, it can feel strange and even embarrassing to start as adults, so many simply never get into the routine." },
      { q: "Should schools spend more time on physical education?", tip: "Opinion + benefit.", sample: "I think so. Children now spend so much time sitting, both in class and on screens, that PE may be the only exercise some of them get. Research also suggests that physical activity improves concentration, so a bit more PE might actually help academic results rather than harm them. It also teaches things that are hard to learn at a desk, like how to lose gracefully and cooperate in a team, which are skills people need for the rest of their lives." },
      { q: "Why are professional athletes paid so much?", tip: "Explain economics, then evaluate.", sample: "Because they generate huge amounts of money through ticket sales, TV rights and advertising. A top footballer attracts millions of viewers, so clubs and sponsors are willing to pay them a share of that. Whether it's fair compared with nurses or teachers is a different question, but it reflects the market. Personally, I'd feel better about these salaries if more of the money went back into grassroots sport, like training for young players in poorer areas, because that's where future stars actually come from." },
      { q: "Do international sports events bring countries together?", tip: "Both sides.", sample: "They can. Events like the Olympics or the SEA Games create moments where people from different countries cheer for the same athletes and share the same experience. But they can also increase rivalry and nationalism, especially when politics gets involved, so the effect isn't always positive. Still, on balance I think they do more good than harm, because they give ordinary people, especially children, a positive reason to learn about other countries and their cultures." },
    ],
  },
  {
    id: "p2-skill-to-learn",
    part: 2,
    topic: "activities",
    title: "A skill you would like to learn",
    cue: "Describe a skill you would like to learn in the future.",
    points: ["what the skill is", "why you want to learn it", "how you would learn it"],
    explain: "and explain how this skill would help you.",
    thinking: [
      "This card tests future and conditional forms: 'I'd like to', 'I'm planning to', 'If I could…, I would…'.",
      "Explain where the wish comes from: a person or situation that inspired you.",
      "Be specific about how you'd learn: a course, a teacher, an app, practice routine.",
    ],
    samples: [
      {
        approach: "Inspiration → plan → future benefit",
        notes: ["sign language", "deaf cousin Hoa, can't talk easily", "Hanoi deaf association course, 6 months, practise with Hoa", "inclusive teacher", "connection"],
        text: `The skill I'd really like to learn is Vietnamese Sign Language.

The main reason is personal. My cousin Hoa was born deaf, and although we've grown up together, I've never been able to have a proper conversation with her. When we were little it didn't seem to matter so much, because we could play without talking, but as we've got older I've realised how much I've missed. At family gatherings, she usually sits with her mum, who translates for her, and I always feel a bit guilty that I've never made the effort to learn her language.

I've already looked into how I'd learn it. There's an organisation in Hanoi run by deaf people that offers evening courses for beginners. I'd like to sign up for their six-month course, which meets twice a week, and I'd practise with Hoa at weekends. She's said she'd be happy to teach me, although she has also warned me that she'll laugh at my mistakes. I'd also use online videos to review vocabulary, because I know from learning English that regular revision matters more than anything.

It would help me in two main ways. Most obviously, I'd finally be able to talk to my cousin directly, about real things rather than just smiling and waving. But it would also make me a better teacher. In the future there may be deaf or hard-of-hearing students in my classes, and even knowing the basics would help them feel included. More generally, I think learning it would make me more aware of how much our society assumes that everyone can hear, and that's something I'd like to help change.`,
        why: {
          fc: "Speaks fluently with a strong personal motivation, a detailed plan and a well-developed explanation that moves from personal to professional to social benefits.",
          lr: "Precise vocabulary: 'born deaf', 'made the effort', 'looked into', 'sign up for', 'hard-of-hearing', 'feel included', 'assumes'.",
          gra: "Range of future and conditional forms ('I'd like to', 'I'd practise', 'would help', 'she'll laugh'), present perfect ('I've never been able to'), passive participle ('run by deaf people').",
          pr: "To imitate: soft, sincere tone for the personal part, and stress on 'MOST obviously… But ALSO'. Contracted forms (I'd, she'll) sound natural.",
        },
      },
      {
        approach: "Practical skill for independence",
        notes: ["driving a car", "family trips, parents tired, live far", "driving school, 3 months, practice with uncle", "freedom, help parents, job interviews"],
        text: `A skill I'd like to learn in the next couple of years is driving a car. It might sound ordinary, but in my situation it would make a big difference.

At the moment I can ride a motorbike, like most people in Vietnam, but I can't drive. My family lives in a small town about seventy kilometres from Hanoi, and whenever we visit relatives or go on holiday, my dad has to do all the driving. He's getting older and he finds long journeys tiring, so I'd love to be able to share the driving with him.

My plan is to enrol at a driving school after I graduate, when I'll have more time. In Vietnam, the course usually takes about three months and includes theory classes on road rules as well as practical lessons. I'd also ask my uncle, who's a very calm and patient driver, to take me out on quiet roads at weekends so that I can get more practice before the test. I know I'll be nervous at first, especially in Hanoi traffic, so I'd start with easy routes and build up slowly.

The skill would help me in several ways. Firstly, it would give me much more independence. I wouldn't have to depend on buses or taxis, which matters a lot when you're carrying heavy things or travelling with older relatives. Secondly, it would let me help my parents more, not just by driving but by taking them to hospital appointments if they ever needed it. And finally, it could be useful for work, because some teaching jobs at international schools are in the suburbs, where public transport isn't very good.`,
        why: {
          fc: "Fluent and coherent; each section of the card is covered in depth. Reasons are clearly sequenced and each is developed with an example.",
          lr: "Natural, specific vocabulary: 'share the driving', 'enrol at', 'theory classes', 'build up slowly', 'depend on', 'suburbs'.",
          gra: "Accurate future forms ('I'll have more time', 'I know I'll be nervous'), conditionals ('if they ever needed it'), purpose clauses ('so that I can get more practice').",
          pr: "To imitate: natural weak forms ('I'd love to be able to' with /tə/), and clear signposting stress ('FIRSTLY… SECONDLY… FINALLY').",
        },
      },
    ],
    language: ["I've always wanted to", "look into", "sign up for / enrol at", "build up slowly", "it would make a big difference", "feel included"],
    part3: [
      { q: "What skills will be most important for young people in the future?", tip: "Name 2–3 and explain why.", sample: "I'd say adaptability and communication. Jobs are changing so fast with AI that the specific technical skills people learn now may not last, but the ability to learn new things quickly will always be valuable. Communication and teamwork matter too, because machines still can't build trust with people the way humans can. Of course, basic digital skills will be essential too, but I see those as the foundation everyone will need rather than something that makes a person stand out." },
      { q: "Is it harder for adults to learn new skills than children?", tip: "Compare honestly.", sample: "In some ways, yes. Children pick up languages and physical skills like swimming more naturally, and they're less afraid of making mistakes. But adults have advantages too: they're often more motivated, they understand why they're learning and they can use strategies. So adults can learn very effectively, just in a different way. My mother, for instance, learned to use a computer in her fifties for her job. It took her longer than it would take a child, but she was far more disciplined about practising." },
      { q: "Should employers pay for their staff to learn new skills?", tip: "Benefits for both sides.", sample: "I think they should, at least for skills related to the job. Training makes employees more productive, and people tend to stay longer with a company that invests in them. The risk for the employer is that the staff member leaves after the training, which is why some companies ask people to stay for a certain period. On balance, though, I think the benefits outweigh that risk, because a company with a reputation for training its people usually finds it much easier to attract good applicants in the first place." },
      { q: "Do you think practical skills are valued enough compared with academic qualifications?", tip: "Opinion with an example.", sample: "Not really, at least in Vietnam. There's a strong belief that a university degree is the only path to success, so skilled trades like electricians or mechanics are often looked down on, even though they're well paid and badly needed. I think that attitude is slowly changing, but it still has a long way to go. One encouraging sign is that more young people now see a skilled trade as a route to a good income without years of debt, especially as the cost of a degree keeps rising." },
    ],
  },
  {
    id: "p2-app",
    part: 2,
    topic: "media",
    title: "A useful website or app",
    cue: "Describe a website or app that you find useful.",
    points: ["what it is", "how you found out about it", "what you use it for"],
    explain: "and explain why you find it useful.",
    thinking: [
      "Avoid naming brands repeatedly; describe what it does in your own words.",
      "Talk about a real habit: when and how often you open it.",
      "Mention one downside or limitation: it makes the answer more balanced and natural.",
    ],
    samples: [
      {
        approach: "Function → habit → value + limitation",
        notes: ["flashcard app (spaced repetition)", "teacher recommended, Grade 11", "10 min on bus, own decks, audio", "remembers when I'd forget", "limitation: words in context"],
        text: `The app I find most useful is a flashcard app that uses something called spaced repetition. Basically, you create digital cards with a word on one side and the meaning on the other, and the app decides when to show you each card again, based on how well you remembered it last time.

I found out about it from my English teacher in Grade 11. She noticed that I was learning lots of new vocabulary but forgetting most of it within a week, and she suggested I try it. I was sceptical, because I'd tried other apps that felt like games, but this one is very simple.

I use it every day, usually for about ten minutes on the bus to university. I make my own cards, which I think is important, because I add an example sentence from whatever I was reading, and sometimes a recording of the pronunciation. At the moment I've got about three thousand cards, mostly English, but also some phonetics terms for my course.

The reason it's so useful is that it works with the way memory works. Instead of reviewing everything every day, you only see a word just before you're likely to forget it, so it's incredibly efficient. I'd estimate that I remember about ninety percent of the words I put in, compared with maybe twenty percent before.

That said, it isn't perfect. Knowing a word on a card isn't the same as being able to use it naturally in conversation, so I still need to read widely and speak as much as possible. But as a tool for building vocabulary, I honestly don't think I'd have reached my current level without it.`,
        why: {
          fc: "Clear explanation of how something works, followed by personal use and a balanced evaluation ('That said, it isn't perfect'). Fluent and logically sequenced.",
          lr: "Precise vocabulary: 'spaced repetition', 'sceptical', 'efficient', 'read widely', 'tool for building vocabulary'; good paraphrase instead of repeating the app name.",
          gra: "Range: relative clauses, 'based on how well…', comparative ('compared with'), third conditional ('I don't think I'd have reached… without it').",
          pr: "To imitate: slow, clear delivery when explaining the concept, and stress the numbers in the comparison ('NINETY percent… TWENTY percent').",
        },
      },
      {
        approach: "Problem it solves for many people",
        notes: ["public transport map app", "Hanoi buses confusing", "found via classmate, first year", "real-time bus location, routes", "saves time, confidence, limitation: data"],
        text: `I'd like to talk about a public transport app for Hanoi that I use almost every day.

Before I moved to Hanoi for university, I'd hardly ever taken a city bus, and the network here is quite confusing at first. There are over a hundred routes, the bus stops don't always show clear information, and the buses don't run exactly on time. In my first week I got on the wrong bus twice and ended up on the other side of the city.

A classmate saw me looking lost at a bus stop and showed me the app. It's very simple: you type in where you are and where you want to go, and it suggests the best combination of buses, including how far you need to walk. The most useful feature is that it shows where each bus is in real time, so you know exactly how long you'll have to wait.

I use it for my daily journey to university, but also whenever I'm going somewhere new, like a friend's house or a museum. I've also shown it to my parents when they visit, because they find the city overwhelming.

It's useful for a few reasons. It saves me a lot of time, because I don't have to stand at the bus stop wondering whether I've missed the bus. It also saves money, since I can take the bus confidently instead of booking motorbike taxis. But the main thing is that it gave me confidence. When I first arrived, the city felt big and stressful, and being able to get around on my own made it feel much more like home.

The only real problem is that it needs mobile data, so if my phone runs out of data, I'm back to guessing.`,
        why: {
          fc: "Coherent problem-solution structure with a personal anecdote and a balanced ending. Long turn sustained easily with relevant detail.",
          lr: "Natural, precise vocabulary: 'network', 'ended up', 'looking lost', 'in real time', 'overwhelming', 'get around', 'runs out of data'.",
          gra: "Accurate range: past perfect ('I'd hardly ever taken'), embedded questions ('wondering whether I've missed the bus'), gerund subjects ('being able to get around… made it feel').",
          pr: "To imitate: humorous tone on 'ended up on the other side of the city', and stress on 'the MAIN thing is'.",
        },
      },
    ],
    language: ["I was sceptical", "in real time", "it saves me a lot of time", "get around", "that said, it isn't perfect", "I'd be lost without it"],
    part3: [
      { q: "Do people spend too much time on their phones?", tip: "Opinion + reasons.", sample: "Many people do, me included sometimes. The problem isn't phones themselves but apps designed to keep us scrolling, with endless feeds and notifications. Most people would probably benefit from setting limits, like no phones during meals or an hour before bed. I think young people are especially affected, because they compare themselves with others online all the time, and that can quietly damage their confidence and their sleep." },
      { q: "How can people tell whether information online is reliable?", tip: "Practical strategies.", sample: "A few simple checks help a lot: look at who wrote it and whether they're an expert, see if the same information appears in trusted sources like official websites or major newspapers, and be suspicious of anything that makes you very angry or excited, because misinformation is often designed to do exactly that. Reading beyond the headline helps a lot too, because headlines are often written to attract clicks, and the article itself sometimes says something much less dramatic." },
      { q: "Should children be allowed to use apps and the internet without supervision?", tip: "Depends on age.", sample: "Young children definitely need supervision, because they can't recognise risks like inappropriate content or strangers. As they get older, parents should gradually give them more freedom while teaching them how to stay safe. Completely banning the internet isn't realistic, so education is more useful than control. Parents could also agree a few simple rules with their children, such as keeping devices out of bedrooms at night, which are much easier to follow than a long list of banned apps." },
      { q: "How might apps change education in the future?", tip: "Predict with examples.", sample: "I think they'll make learning much more personalised. An app can already notice which words you keep forgetting or which maths problems you get wrong and give you more practice on exactly those. In the future, AI tutors might give every student the kind of one-to-one help that only rich families can afford now. But teachers will still be essential for motivation and human connection. There's a risk, too, that students become dependent on apps that simply give them answers, so schools will need to teach them to use these tools for thinking, not instead of thinking." },
    ],
  },
];
