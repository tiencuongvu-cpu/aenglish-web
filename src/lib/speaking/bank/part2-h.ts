import type { Part2Card } from "../types";

export const PART2_H: Part2Card[] = [
  {
    id: "p2-difficult-decision",
    part: 2,
    topic: "experiences",
    title: "A difficult decision you made",
    cue: "Describe a difficult decision you made.",
    points: ["what the decision was", "when you made it", "why it was difficult"],
    explain: "and explain how you feel about the decision now.",
    thinking: [
      "Choose a real dilemma with two good options, not an easy choice.",
      "Explain the arguments on both sides; this shows range (on the one hand, the downside was…).",
      "Use mixed tenses at the end: past for the decision, present perfect for its results, present for your view now.",
    ],
    samples: [
      {
        approach: "Two options → weighing them → result now",
        notes: ["scholarship abroad vs stay with sick mum", "end of Grade 12", "dream vs duty; parents insisted I go", "chose Hanoi university, local", "no regrets; mum recovered; master's later"],
        text: `I'd like to talk about a decision I had to make at the end of Grade 12, which was whether to accept a scholarship to study in Australia or stay in Vietnam.

It was difficult because I wanted both things very badly. On the one hand, studying abroad had been my dream since I was about fourteen, and the scholarship covered almost everything, which my family could never have afforded otherwise. On the other hand, my mum had been seriously ill that year. She was recovering, but she still needed help at home, and my younger brother was only nine.

My parents actually insisted that I should go. They said it was a once-in-a-lifetime opportunity and that they'd manage somehow. But I kept imagining being thousands of kilometres away if something went wrong, and I knew I wouldn't be able to concentrate on my studies.

I spent about two weeks going back and forth, making lists of pros and cons and talking to teachers. In the end, I turned down the scholarship and chose a university in Hanoi, close enough to go home every weekend.

At the time, it felt like I was giving up my future, and I cried quite a lot. But now, three years later, I feel I made the right choice. My mum has fully recovered, and I was there to help her through the worst part. I've also discovered that I love teaching, which I might not have realised abroad. And the dream hasn't disappeared; I'm now planning to apply for a master's degree overseas after graduation. So in a way, I didn't say no to my dream, just "not yet".`,
        why: {
          fc: "Presents a genuine dilemma, weighs both sides, explains the process and ends with a thoughtful reflection. Signposting ('On the one hand', 'On the other hand', 'In the end', 'At the time… But now') is natural and effective.",
          lr: "Precise and idiomatic: 'scholarship', 'once-in-a-lifetime opportunity', 'going back and forth', 'pros and cons', 'turned down', 'help her through the worst part'.",
          gra: "Excellent range: past perfect and past perfect continuous ('had been my dream', 'had been seriously ill'), reported speech with 'insisted that I should', 'could never have afforded', 'might not have realised'.",
          pr: "To imitate: a balanced, measured tone when weighing options, and emphasis on the final contrast: 'NOT no… just NOT YET'.",
        },
        study: {
          grammar: [
            ["'could never have' + past participle", "which my family could never have afforded otherwise", "Talks about something impossible in the past."],
            ["'insisted that I should …'", "My parents actually insisted that I should go", "Reports a strong demand."],
            ["'might not have' + past participle", "I've also discovered that I love teaching, which I might not have realised abroad", "Speculates about a different past."],
          ],
          vocab: [
            ["scholarship", "money given to a student to pay for studies"],
            ["recovering", "getting better after an illness"],
            ["insisted", "said firmly that something must happen"],
            ["overseas", "abroad"],
            ["graduation", "finishing university"],
          ],
          phrases: ["a once-in-a-lifetime opportunity", "pros and cons", "turned down the scholarship", "help her through the worst part", "made the right choice"],
          idioms: [
            ["going back and forth", "changing your mind again and again"],
            ["wanted both things very badly", "want something badly = want it very much"],
          ],
          sentences: ["So in a way, I didn't say no to my dream, just \"not yet\"."],
        },
      },
      {
        approach: "Leaving a comfortable path",
        notes: ["switching major: economics → English teaching", "end of first year", "lose a year; parents worried; friends", "felt empty in economics; teaching volunteer", "best decision; motivated, top of class"],
        text: `The most difficult decision I've made so far was changing my university major after my first year.

I started out studying economics, mainly because my parents believed it would lead to a stable, well-paid job, and to be fair, I was getting decent grades. But by the end of the first year, I felt completely empty. I'd sit in lectures about accounting and wonder what I was doing there.

Meanwhile, I'd been volunteering on weekends, teaching English to children in a community centre, and those two hours were the best part of my week. I found myself spending more time planning those lessons than studying for my actual exams.

The decision was hard for several reasons. Changing major meant starting again, so I'd lose a whole year and graduate after all my friends. It also meant disappointing my parents, who'd been so proud of me getting into a top economics faculty. And honestly, I was scared that I was just being impulsive and might regret it.

I talked to a lot of people, including one of my economics lecturers, who surprised me by saying that I should follow the subject that gave me energy. Eventually, I sat down with my parents and showed them my lesson plans and the messages from children's parents thanking me. It took them a while, but they came round.

Now I'm absolutely sure it was the best decision I could have made. I'm far more motivated, my grades are actually better than before, and I wake up looking forward to my classes. Losing a year feels like a very small price to pay for doing something I genuinely care about.`,
        why: {
          fc: "A clear narrative with context, a growing realisation, the reasons it was hard, the process and a confident evaluation. Highly coherent with natural transitions ('Meanwhile', 'Eventually', 'Now').",
          lr: "Precise collocations: 'started out', 'decent grades', 'impulsive', 'top economics faculty', 'came round', 'a very small price to pay', 'genuinely care about'.",
          gra: "Sophisticated structures: 'would' for past habit, past perfect continuous ('I'd been volunteering'), 'found myself spending', 'the best decision I could have made', gerund subjects ('Losing a year'). Error-free.",
          pr: "To imitate: an honest, reflective tone in the middle, confident stress at the end ('abSOlutely SURE'), and smooth connected speech.",
        },
        study: {
          grammar: [
            ["'found myself' + -ing", "I found myself spending more time planning those lessons than studying for my actual exams", "Describes something you realise you are doing."],
            ["'the best … I could have made'", "it was the best decision I could have made", "A strong evaluation of a past choice."],
            ["Gerund subject", "Losing a year feels like a very small price to pay for doing something I genuinely care about", "Starts a sentence with an action."],
          ],
          vocab: [
            ["major", "the main subject you study at university"],
            ["decent", "good enough"],
            ["impulsive", "doing things suddenly without thinking"],
            ["faculty", "a department of a university"],
            ["motivated", "eager to work"],
          ],
          phrases: ["started out studying economics", "decent grades", "the best part of my week", "a very small price to pay", "genuinely care about"],
          idioms: [["they came round", "come round = change your opinion and agree"]],
          sentences: ["Losing a year feels like a very small price to pay for doing something I genuinely care about."],
        },
      },
    ],
    language: ["on the one hand… on the other hand", "a once-in-a-lifetime opportunity", "going back and forth", "turned down", "they came round", "a small price to pay"],
    part3: [
      {
        q: "What kinds of decisions do young people have to make?",
        tip: "Give examples of important decisions and say why they are hard.",
        ideas: ["university and career", "relationships", "where to live"],
        sample: "The biggest ones are probably about education and career: which subject to study, which university to apply to and what job to aim for. These are hard because teenagers often have to choose before they really know themselves. There are also decisions about friendships and relationships, which can be emotionally difficult. I think social media adds extra pressure too, because young people constantly see others who seem to have their lives perfectly planned, which can make their own uncertainty feel like failure.",
        sample2: "Increasingly, young people have to make financial decisions early, like whether to take out a loan or how to spend their first salary. And there's the question of where to live, whether to stay near family or move to a big city for opportunities.",
        why: "Both answers give relevant categories with reasons, showing wide awareness. Phrases like 'aim for', 'before they really know themselves', 'take out a loan' and 'move to a big city for opportunities' express ideas precisely and naturally.",
      },
      {
        q: "Should parents make important decisions for their children?",
        tip: "Give a balanced view by age.",
        ideas: ["young children: yes", "teenagers: guide, not decide", "respect"],
        sample: "For young children, of course, because they can't judge risks. But as children grow older, parents should gradually move from deciding to advising. If parents choose a teenager's career, the child may end up unhappy and resentful, even if the job pays well. In my case, my parents wanted me to study medicine, but in the end they accepted my choice of education, and I think that respect made our relationship much stronger.",
        sample2: "I think the best approach is shared decision-making. Parents have experience and can point out things young people overlook, like financial realities. But the final choice about someone's own life should belong to them, because they're the ones who have to live with it.",
        why: "The answers give a nuanced, age-based view and justify it. Structures like 'move from deciding to advising', 'end up unhappy and resentful' and 'they're the ones who have to live with it' show Band 9 precision and coherence.",
      },
      {
        q: "Do people today have too many choices?",
        tip: "Agree or disagree with examples.",
        ideas: ["shopping, streaming", "decision fatigue", "freedom is positive"],
        sample: "In some areas, yes. Choosing a phone or even a film on a streaming platform can take longer than watching it. Psychologists talk about decision fatigue: too many options can make people anxious and less satisfied with what they finally choose. That's why I sometimes like small shops with a limited menu or range. When there are only a few options, it's much easier to choose and you actually enjoy what you've got.",
        sample2: "I don't think choice itself is the problem. Having options in education or careers is a huge improvement on the past, when many people had no choice at all. The challenge is learning to make 'good enough' decisions instead of searching for the perfect one.",
        why: "Both answers take a clear position with examples, using a specialist concept or a historical comparison. Phrases like 'decision fatigue', 'less satisfied', 'a huge improvement on the past' and 'good enough decisions' show depth and precision.",
      },
      {
        q: "Is it better to make decisions quickly or slowly?",
        tip: "Compare and say it depends on the decision.",
        ideas: ["small decisions: quickly", "big decisions: research", "gut feeling"],
        sample: "It depends on the stakes. For small, reversible decisions, like what to eat, it's better to decide quickly and save your energy. For big ones, like a career change or buying a house, it's worth taking time to research and get advice. Personally, I find it useful to sleep on any important decision. Something that seems like a great idea in the evening can look quite different the next morning.",
        sample2: "Sometimes thinking too long can be a problem in itself, because opportunities don't wait. I think the best approach is to gather the key facts, then trust your gut feeling. Our instincts often know the answer before our logical mind is ready to admit it.",
        why: "The answers give conditional, reasoned views with clear examples. Vocabulary such as 'the stakes', 'reversible', 'trust your gut feeling' and 'instincts' shows sophisticated, idiomatic range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'move from' + gerund + 'to' + gerund", "parents should gradually move from deciding to advising", "Describes a gradual change in role."],
        ["'they're the ones who …'", "they're the ones who have to live with it", "Emphasises who is responsible."],
        ["'it's worth' + gerund", "it's worth taking time to research and get advice", "Says something is a good idea."],
      ],
      vocab: [
        ["resentful", "feeling angry because of unfair treatment"],
        ["overlook", "fail to notice"],
        ["fatigue", "great tiredness"],
        ["reversible", "possible to change back"],
        ["instincts", "natural feelings that tell you what to do"],
      ],
      phrases: ["aim for", "take out a loan", "decision fatigue", "a huge improvement on the past", "the stakes"],
      idioms: [
        ["trust your gut feeling", "follow your instinct"],
        ["live with it", "accept a situation you chose"],
      ],
      sentences: ["The challenge is learning to make 'good enough' decisions instead of searching for the perfect one."],
    },
  },
  {
    id: "p2-good-advice",
    part: 2,
    topic: "experiences",
    title: "Good advice you received",
    cue: "Describe a piece of good advice someone gave you.",
    points: ["who gave you the advice", "what the advice was", "when you received it"],
    explain: "and explain why it was good advice.",
    thinking: [
      "Quote the advice in the person's own words; direct speech sounds natural and memorable.",
      "Describe the situation you were in when you got it: a problem makes the advice meaningful.",
      "Show the result: how following the advice changed something.",
    ],
    samples: [
      {
        approach: "Problem → advice → result",
        notes: ["English teacher, Grade 10", "afraid to speak, perfectionist", "'Speak badly first, then speak well'", "joined English club, made mistakes", "fluency, confidence; I tell my students"],
        text: `The best advice I've ever received came from my English teacher in Grade 10, Ms Hanh.

At that time, my grammar and vocabulary were quite good on paper, but I almost never spoke in class. I was terrified of making mistakes, so I'd plan every sentence perfectly in my head, and by the time I was ready, the conversation had already moved on. One day, after class, Ms Hanh asked me to stay behind. I thought I was in trouble, but she just said, "You know what your problem is? You're trying to speak well before you've spoken badly. Nobody learns that way. Speak badly first, and then you'll learn to speak well."

It sounds simple, but it completely changed my attitude. She also gave me a practical challenge: to say at least three things in every lesson, no matter how imperfect. She suggested I join the school English club, where nobody was marked on accuracy.

The first few weeks were really uncomfortable. I made loads of mistakes, and I sometimes felt embarrassed. But gradually, I realised nobody cared about my errors; they cared about what I was saying. My fluency improved much faster than my accuracy ever had, and my confidence grew with it.

I think it was good advice because it applies to almost anything, not just languages. Whenever I start something new, like teaching my first real class last year, I remind myself that being bad at something is the first step to being good at it. And now that I'm training to be a teacher, I find myself repeating her words to my own shy students.`,
        why: {
          fc: "A clear structure: the problem, the advice in direct speech, the practical steps, the result and a wider lesson. Logical and fluent, with a strong, circular ending.",
          lr: "Precise and natural: 'on paper', 'moved on', 'stay behind', 'in trouble', 'no matter how imperfect', 'loads of mistakes', 'my confidence grew with it'.",
          gra: "Varied, accurate structures: past habit with 'would', past perfect ('had already moved on'), direct speech with a question, present perfect in a time clause, 'suggested I join', comparative with auxiliary ('than my accuracy ever had').",
          pr: "To imitate: a different voice for the teacher's words, a pause before 'Speak badly first', and stress on 'BADly' and 'WELL'.",
        },
        study: {
          grammar: [
            ["'by the time' + past perfect", "by the time I was ready, the conversation had already moved on", "Shows something was too late."],
            ["'suggested (that) I + base verb'", "She suggested I join the school English club", "Reports a suggestion correctly."],
            ["Comparative with auxiliary 'ever had'", "My fluency improved much faster than my accuracy ever had", "Compares two past developments."],
          ],
          vocab: [
            ["terrified", "extremely afraid"],
            ["imperfect", "not perfect"],
            ["accuracy", "being correct"],
            ["fluency", "speaking smoothly and easily"],
            ["applies to", "is relevant to"],
          ],
          phrases: ["quite good on paper", "stay behind", "no matter how imperfect", "loads of mistakes", "my confidence grew with it"],
          idioms: [
            ["I thought I was in trouble", "be in trouble = be likely to be punished"],
            ["on paper", "in theory or in written tests, not in practice"],
          ],
          sentences: ["being bad at something is the first step to being good at it"],
        },
      },
      {
        approach: "Advice about money from a parent",
        notes: ["dad, first part-time job, age 18", "'Pay yourself first'", "save 20% before spending", "laptop broke, had savings", "habit; less stress; teaches discipline"],
        text: `A piece of advice that's had a real impact on my life came from my dad, when I got my first part-time job at eighteen.

I was working in a bubble tea shop, and I was so excited about my first salary that I'd already planned how to spend every single dong: new shoes, a concert ticket, eating out with friends. When I told my dad, he didn't lecture me. He just said, "That's great. But remember to pay yourself first."

I didn't understand at first, so he explained. Before spending anything, I should put a fixed part of my income, he suggested twenty percent, into a separate savings account, and act as if that money didn't exist. Then I could spend the rest however I liked, without feeling guilty.

To be honest, I thought it was a bit boring, but I tried it, mostly to make him happy. I set up an automatic transfer on payday so I wouldn't be tempted to skip it.

The advice proved its value about a year later, when my laptop suddenly died two weeks before my final exams. Most of my friends would have had to borrow money or ask their parents, but I had enough savings to buy a second-hand one the same day. I remember feeling incredibly relieved, and, for the first time, a bit proud of myself.

I think it's good advice because it's simple and it builds a habit rather than relying on willpower. It also changed how I think about money. Saving isn't about having less fun; it's about having fewer emergencies. I still follow the rule, and I'll definitely pass it on to my own children one day.`,
        why: {
          fc: "Well organised: context, the advice, the explanation, the test of the advice and a reflection. The anecdote of the broken laptop gives strong support, and the conclusion is concise and memorable.",
          lr: "Precise financial vocabulary and idioms: 'salary', 'lecture me', 'income', 'savings account', 'automatic transfer', 'payday', 'tempted', 'willpower', 'pass it on'.",
          gra: "Wide range: past perfect ('I'd already planned'), reported advice with 'should', 'as if that money didn't exist', purpose clause ('so I wouldn't be tempted'), third conditional ('would have had to borrow'), parallel structures.",
          pr: "To imitate: a calm, fatherly tone for 'pay yourself FIRST', relief in 'incredibly relieved', and rhythm in the contrast 'less FUN… fewer eMERgencies'.",
        },
        study: {
          grammar: [
            ["'as if' + past simple (unreal)", "act as if that money didn't exist", "Imagines something that is not true."],
            ["'so (that) … wouldn't'", "I set up an automatic transfer on payday so I wouldn't be tempted to skip it", "Explains a purpose in the past."],
            ["Parallel contrast 'isn't about … ; it's about …'", "Saving isn't about having less fun; it's about having fewer emergencies.", "A memorable way to give your point."],
          ],
          vocab: [
            ["income", "money you earn"],
            ["payday", "the day you get your salary"],
            ["tempted", "wanting to do something you shouldn't"],
            ["relieved", "happy because a worry has gone"],
            ["willpower", "the ability to control yourself"],
          ],
          phrases: ["had a real impact on my life", "pay yourself first", "set up an automatic transfer", "proved its value", "builds a habit"],
          idioms: [
            ["he didn't lecture me", "lecture someone = tell them off in a long, serious way"],
            ["pass it on", "give something (like advice) to someone else"],
          ],
          sentences: ["Saving isn't about having less fun; it's about having fewer emergencies."],
        },
      },
    ],
    language: ["on paper", "stay behind", "no matter how", "had a real impact on", "proved its value", "pass it on"],
    part3: [
      {
        q: "Who do young people usually ask for advice?",
        tip: "Compare sources: family, friends, internet.",
        ideas: ["friends: same age", "parents: experience", "internet, influencers"],
        sample: "For everyday problems, they usually turn to friends, because friends understand their situation and won't judge them. For bigger decisions, like university, parents and teachers still matter. But increasingly, young people search online first, watching videos or reading forums. The problem with online advice is that it's often written for everyone and no one, so it may not fit a young person's situation, and some of it is simply wrong.",
        sample2: "It depends on the topic. They might ask a parent about money, a friend about relationships and the internet about almost everything else. The worry is that online advice often comes from people with no real expertise, just a lot of followers.",
        why: "Both answers compare sources and explain why each is used, with a thoughtful concern. Phrases like 'turn to friends', 'won't judge them', 'forums' and 'no real expertise, just a lot of followers' show precise, natural vocabulary.",
      },
      {
        q: "Is it always good to follow advice from older people?",
        tip: "Give a balanced view.",
        ideas: ["experience is valuable", "times change", "decide for yourself"],
        sample: "Not always. Older people have valuable experience, especially about relationships and life in general. But the world has changed a lot, so their advice about careers or technology may be out of date. The best approach is to listen carefully and then decide what applies to your situation. In my own case, my grandmother's advice to always save a little from every pay cheque has been very useful, even though her ideas about which jobs are respectable are quite old-fashioned.",
        sample2: "Their advice is usually worth hearing, because they've seen the long-term consequences of choices. But advice is based on someone's own values and fears. A grandparent who grew up in poverty might always recommend the safest job, which isn't necessarily the right path for everyone.",
        why: "The answers give balanced, reasoned views with clear examples. Vocabulary such as 'out of date', 'long-term consequences', 'values and fears' and 'grew up in poverty' expresses complex ideas precisely.",
      },
      {
        q: "Why do some people find it hard to accept advice?",
        tip: "Give psychological reasons.",
        ideas: ["pride", "feels like criticism", "want independence"],
        sample: "Pride is a big factor. Accepting advice can feel like admitting you don't know what you're doing. Teenagers especially want to prove they're independent, so they may reject advice from parents even when they secretly agree with it. Timing matters too. People are much more open to advice when they ask for it, so I've learned that it's often better to wait until someone wants my opinion rather than offering it straight away.",
        sample2: "Often it's about how the advice is given. If it sounds like criticism or an order, people become defensive. Advice that comes as a question, like 'Have you thought about…?', is usually much easier to accept.",
        why: "Both answers identify causes and explain them insightfully, with the second suggesting a solution. Phrases like 'Pride is a big factor', 'become defensive' and 'even when they secretly agree with it' show Band 9 depth and precision.",
      },
      {
        q: "Is professional advice, for example from a counsellor, better than advice from friends?",
        tip: "Compare and say when each is better.",
        ideas: ["professionals: training, neutral", "friends: know you, free", "serious problems: professionals"],
        sample: "For serious problems, like depression or legal issues, professional advice is definitely better, because counsellors are trained and objective. Friends might mean well but give advice based on their own experience. For everyday worries, though, a friend who knows you well can be just as helpful. In Vietnam, some people still feel embarrassed about seeing a counsellor, so I think it's important that schools and universities make these services easy to reach and completely confidential.",
        sample2: "They serve different purposes. A friend offers support and comfort, while a professional can help you understand patterns in your thinking and find practical strategies. Ideally people would have both, but in many places counselling is still seen as something only for people in crisis.",
        why: "The answers compare both sources with conditions and a cultural observation. Vocabulary like 'objective', 'mean well', 'serve different purposes' and 'in crisis', plus the passive 'is still seen as', show sophisticated range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'even when' for surprising contrast", "they may reject advice from parents even when they secretly agree with it", "Shows behaviour that doesn't match feelings."],
        ["Passive 'is still seen as'", "counselling is still seen as something only for people in crisis", "Describes how society views something."],
        ["'If it sounds like …, people become …'", "If it sounds like criticism or an order, people become defensive", "Zero conditional for a general truth."],
      ],
      vocab: [
        ["expertise", "special knowledge"],
        ["out of date", "old; no longer correct"],
        ["defensive", "protecting yourself from criticism"],
        ["objective", "not influenced by personal feelings"],
        ["counsellors", "people trained to give advice on personal problems"],
      ],
      phrases: ["turn to friends", "long-term consequences", "Pride is a big factor", "become defensive", "serve different purposes"],
      idioms: [["mean well", "have good intentions"]],
      sentences: ["Accepting advice can feel like admitting you don't know what you're doing."],
    },
  },
  {
    id: "p2-hobby",
    part: 2,
    topic: "activities",
    title: "A hobby you enjoy",
    cue: "Describe a hobby you enjoy.",
    points: ["what the hobby is", "when and how you started it", "how often you do it"],
    explain: "and explain why you enjoy it.",
    thinking: [
      "Explain the hobby clearly for someone who has never tried it: equipment, steps, place.",
      "Tell the story of how you started; a person or a moment makes it vivid.",
      "Give two or three reasons you enjoy it: mental, social, creative or physical benefits.",
    ],
    samples: [
      {
        approach: "Start → how it works → benefits",
        notes: ["film photography", "found grandpa's camera, 2022", "36 shots, wait to develop", "weekends, old streets", "slows me down, notice details, surprise"],
        text: `My favourite hobby at the moment is film photography, which means taking pictures with an old camera that uses rolls of film rather than a digital sensor.

I got into it about three years ago, when I was helping my grandmother clear out a cupboard and found my grandfather's old camera wrapped in a cloth. It still worked, so I bought a roll of film online and started experimenting. The first roll was a disaster, mostly blurry or too dark, but two or three photos came out beautifully, and I was hooked.

The way it works is quite different from a phone. Each roll only has thirty-six photos, and you can't see the result until the film is developed at a special shop, which takes a few days. So you have to think carefully before every shot: the light, the angle, the moment.

I usually go out with my camera every other weekend, often early on Sunday mornings, walking around old neighbourhoods in Hanoi. I like photographing ordinary scenes, like street vendors setting up their stalls or old men playing chess.

I enjoy it for a few reasons. First, it slows me down. With a phone, I take fifty photos without thinking, but with film, I really look at things and notice details I'd normally walk past. Second, there's the excitement of waiting. Picking up the developed photos feels like opening a present, because I've usually forgotten half of what I took. And finally, it connects me to my grandfather. Every time I use his camera, I wonder what he photographed with it, and it feels like we share something.`,
        why: {
          fc: "Logical flow: definition, origin story, how it works, routine and three clearly signposted reasons ('First', 'Second', 'And finally'). Extended fluently with no loss of coherence.",
          lr: "Precise topic vocabulary ('digital sensor', 'rolls of film', 'developed', 'blurry', 'angle', 'shot') and idioms ('got into it', 'I was hooked', 'every other weekend', 'walk past').",
          gra: "Range: relative clauses, past continuous for background, passive ('is developed'), 'can't… until', participle phrases ('wrapped in a cloth', 'setting up their stalls'), gerund subject ('Picking up the developed photos').",
          pr: "To imitate: excitement in 'I was HOOKED', clear enumeration with pauses, and a warmer tone at the end about the grandfather.",
        },
        study: {
          grammar: [
            ["'can't … until' + passive", "you can't see the result until the film is developed at a special shop", "Shows something must happen first."],
            ["Participle phrase after a noun", "found my grandfather's old camera wrapped in a cloth", "Describes an object briefly."],
            ["Gerund subject + 'feels like'", "Picking up the developed photos feels like opening a present", "Compares an experience to a feeling."],
          ],
          vocab: [
            ["sensor", "the part of a digital camera that captures light"],
            ["experimenting", "trying new things to see what happens"],
            ["blurry", "not clear"],
            ["developed", "processed so that photos can be seen"],
            ["angle", "the direction you look at something from"],
          ],
          phrases: ["got into it", "came out beautifully", "every other weekend", "notice details I'd normally walk past", "feels like opening a present"],
          idioms: [
            ["I was hooked", "be hooked = become very interested and want more"],
            ["got into it", "get into something = start liking and doing it"],
          ],
          sentences: ["With a phone, I take fifty photos without thinking, but with film, I really look at things and notice details I'd normally walk past."],
        },
      },
      {
        approach: "A social hobby: badminton club",
        notes: ["badminton, 3 evenings a week", "started in first year at uni", "roommate dragged me along", "club, mixed ages, tournaments", "fitness, stress relief, friends"],
        text: `The hobby I enjoy most is badminton. I play about three evenings a week at a sports centre near my university.

I started in my first year, mainly because my roommate dragged me along. I was quite unfit at the time and spent most evenings studying or on my phone, so she basically refused to let me say no. I was terrible at the beginning; I kept missing the shuttlecock completely, and after half an hour I was out of breath. But the people there were so friendly that I kept going back.

Now I'm a member of a club with about thirty players, ranging from students like me to retired people in their sixties, some of whom are much better than I am. We usually play doubles, and the teams change every game, so you end up playing with everyone. Every few months, the club organises a small tournament, and last spring my partner and I actually reached the semi-finals, which I was ridiculously proud of.

I enjoy it for several reasons. Physically, it's great exercise; I've become much fitter, and I sleep far better than I used to. Mentally, it's the perfect way to switch off. When you're trying to return a fast smash, you can't think about deadlines or exams, so after a game my head feels completely clear. But I think the main reason is the people. I've made some of my closest friends at the club, and because they're all different ages and backgrounds, I've learned a lot from them, not just about badminton but about life in general.`,
        why: {
          fc: "Clear organisation with a humorous origin story, a description of the club and three reasons ordered from physical to social. Smooth, natural linking and confident development.",
          lr: "Sports vocabulary used accurately ('doubles', 'tournament', 'semi-finals', 'return a fast smash') with idioms ('dragged me along', 'out of breath', 'switch off', 'ridiculously proud').",
          gra: "Complex sentences used naturally: 'so friendly that', participle phrase 'ranging from… to…', relative clause 'some of whom', 'end up playing', comparatives ('far better than I used to').",
          pr: "To imitate: a self-mocking tone in 'I was terrible at the beginning', energy in the tournament story, and stress on 'the MAIN reason is the PEOPLE'.",
        },
        study: {
          grammar: [
            ["Relative clause 'some of whom'", "retired people in their sixties, some of whom are much better than I am", "Refers to part of a group."],
            ["Participle phrase 'ranging from … to …'", "ranging from students like me to retired people in their sixties", "Shows the range of a group."],
            ["'end up' + -ing", "so you end up playing with everyone", "Describes the final result."],
          ],
          vocab: [
            ["unfit", "not in good physical condition"],
            ["shuttlecock", "the object hit in badminton"],
            ["doubles", "a game with two players on each side"],
            ["smash", "a hard, fast hit downwards"],
            ["backgrounds", "people's families, education and experiences"],
          ],
          phrases: ["out of breath", "kept going back", "ridiculously proud of", "the perfect way to switch off", "about life in general"],
          idioms: [
            ["dragged me along", "drag someone along = make them come with you"],
            ["switch off", "stop thinking about work and relax"],
          ],
          sentences: ["When you're trying to return a fast smash, you can't think about deadlines or exams, so after a game my head feels completely clear."],
        },
      },
    ],
    language: ["got into it", "I was hooked", "every other weekend", "dragged me along", "kept going back", "the perfect way to switch off"],
    part3: [
      {
        q: "Why is it important for people to have hobbies?",
        tip: "Give mental, social and personal benefits.",
        ideas: ["stress relief", "identity beyond work", "social connection"],
        sample: "Hobbies give people a break from the pressure of work or study, which is essential for mental health. They also help people feel they're more than just their job title. And many hobbies, like sports or music, bring people together, which reduces loneliness. Personally, playing badminton twice a week is what keeps me sane during exam periods, because for an hour I'm thinking only about the shuttlecock, not about deadlines.",
        sample2: "I think hobbies are where people can enjoy being a beginner and making mistakes without consequences. At work, we're judged on results, but in a hobby, the process itself is the reward. That sense of play is something adults often lose.",
        why: "Both answers give developed reasons, with the second offering an original insight. Phrases like 'more than just their job title', 'reduces loneliness', 'the process itself is the reward' and 'that sense of play' show Band 9 depth.",
      },
      {
        q: "Do young people and older people have different hobbies?",
        tip: "Compare with examples and reasons.",
        ideas: ["young: gaming, digital", "older: gardening, chess, tai chi", "some shared"],
        sample: "Generally, yes. Young people often choose digital hobbies like gaming or making videos, while older people prefer traditional activities such as gardening, chess or tai chi in the park. Part of this is about energy and part is about what they grew up with. Money plays a part as well, because some modern hobbies, like photography or cycling, need quite expensive equipment, which can limit who takes them up.",
        sample2: "The differences are getting smaller. My grandmother watches cooking videos on YouTube, and many young people have taken up old-fashioned hobbies like knitting or film photography. Hobbies seem to be more about personality than age now.",
        why: "One answer explains typical differences with causes; the other challenges the assumption with examples. Contrast markers ('while'), 'taken up' and the conclusion 'more about personality than age' show flexible reasoning and precise vocabulary.",
      },
      {
        q: "Should hobbies be turned into jobs?",
        tip: "Discuss benefits and risks.",
        ideas: ["passion = motivation", "pressure kills enjoyment", "side income"],
        sample: "It can work brilliantly, because people who love what they do tend to work harder and be more creative. But there's a risk: once your hobby pays the bills, you face deadlines, clients and pressure, and the activity may stop being fun. A friend of mine turned her love of baking into a small business, and she says she now bakes far more but enjoys it less, so she keeps one day a week just for baking things for fun.",
        sample2: "I think a middle way is often best: keeping a hobby as a side income rather than the main job. That way, you get some money and recognition without depending on it completely, so it stays enjoyable.",
        why: "Both answers weigh benefits and risks and propose a sensible position. Idioms like 'pays the bills' and phrases such as 'a middle way', 'side income' and 'recognition' express ideas with precision and naturalness.",
      },
      {
        q: "How has technology changed the way people enjoy hobbies?",
        tip: "Give positive and negative changes.",
        ideas: ["online tutorials, communities", "sharing and comparing", "less face-to-face"],
        sample: "It's made learning a hobby much easier. Whatever you're interested in, there are free tutorials online and communities where you can ask questions. People can also share their work, which is motivating. On the downside, some hobbies have become more about getting likes than enjoying the activity. Overall, though, I think technology has done much more good than harm, especially for people in small towns who might otherwise never meet anyone with the same unusual interest.",
        sample2: "Technology has created completely new hobbies, like video editing or online gaming, and transformed old ones; you can learn the guitar from an app. But it can also make people compare themselves with experts constantly, which can be discouraging for beginners.",
        why: "Both answers discuss positive and negative effects with examples. Vocabulary such as 'motivating', 'On the downside', 'transformed old ones' and 'discouraging for beginners' shows a wide, accurate range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'more than just' + noun", "They also help people feel they're more than just their job title", "Emphasises a wider identity."],
        ["'once' + present for a turning point", "once your hobby pays the bills, you face deadlines, clients and pressure", "Shows a change after something happens."],
        ["'Whatever …, there are …'", "Whatever you're interested in, there are free tutorials online", "Means 'it doesn't matter what'."],
      ],
      vocab: [
        ["loneliness", "feeling alone and sad"],
        ["taken up", "started a new hobby"],
        ["recognition", "public praise for your work"],
        ["discouraging", "making you lose confidence"],
        ["transformed", "changed completely"],
      ],
      phrases: ["more than just their job title", "reduces loneliness", "the process itself is the reward", "a middle way", "side income"],
      idioms: [["pays the bills", "earns enough money to live on"]],
      sentences: ["Hobbies seem to be more about personality than age now."],
    },
  },
];
