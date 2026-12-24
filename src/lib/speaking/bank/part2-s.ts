import type { Part2Card } from "../types";

/** More Part 2 cards added 24 Dec 2026 for mocks 61+ (original, Academic IELTS style). */
export const PART2_S: Part2Card[] = [
  {
    id: "p2-good-at-job",
    part: 2,
    topic: "people",
    title: "Someone who is very good at their job",
    cue: "Describe a person you know who is very good at their job.",
    points: ["who this person is", "what their job is", "how you know them"],
    explain: "and explain why you think they are good at their job.",
    thinking: [
      "Choose someone you have watched at work: a teacher, a doctor, a shop owner, a manager.",
      "Give one or two clear examples of what they actually do well.",
      "The reason can be skill, attitude, or how they treat people.",
    ],
    samples: [
      {
        approach: "Who she is → what she does → two examples → why she is so good",
        notes: ["Mrs Hoa, our family doctor", "a small clinic near my home", "known her since I was a child", "listens, explains, remembers", "patients trust her, calm in emergencies"],
        text: `The person I'd like to talk about is Dr Hoa, who has been my family's doctor for as long as I can remember. She runs a small clinic just a few streets from my parents' house.

I've known her since I was about five, when my mother took me there with a terrible ear infection. I was screaming, and I remember her kneeling down so she was at my level and showing me the instrument she was going to use, so that I wasn't frightened. Since then, our whole family has gone to her for almost everything.

There are several reasons why I think she's exceptional at her job. The first is that she really listens. A lot of doctors seem to be in a hurry and start writing a prescription before you've finished speaking, but she lets you explain everything, and she asks questions you wouldn't expect, about your sleep or your stress at work.

Secondly, she explains things clearly. She never uses complicated medical terms without explaining them, and she often draws little diagrams on a piece of paper to show you what's happening in your body.

The third thing is her memory. She remembers details about every patient, like the fact that my father is allergic to a certain medicine, or that my sister was preparing for an exam.

Finally, she stays completely calm. A couple of years ago my grandfather had chest pains in her waiting room, and she handled it so calmly and quickly that nobody panicked.

I think being good at a job isn't only about knowledge. It's also about making people feel safe, and that's exactly what she does.`,
        why: {
          fc: "Clearly organised with a short introduction, a childhood memory and four numbered reasons ('The first is', 'Secondly', 'The third thing', 'Finally'), followed by a general conclusion. Easy to follow throughout.",
          lr: "Precise vocabulary for the topic: 'ear infection', 'kneeling down', 'exceptional', 'in a hurry', 'prescription', 'medical terms', 'allergic to', 'handled it', 'panicked'.",
          gra: "Accurate range: present perfect for duration, purpose clauses ('so she was at my level', 'so that I wasn't frightened'), 'before you've finished', 'so calmly ... that', and a cleft-like ending ('that's exactly what she does').",
          pr: "To imitate: clear signposting with stress on 'first', 'Secondly', 'third' and 'Finally', a warm tone for the memory, and emphasis on 'safe'.",
        },
        study: {
          grammar: [
            ["Present perfect for a long period", "who has been my family's doctor for as long as I can remember", "Shows something that started in the past and continues."],
            ["Purpose with 'so that'", "so that I wasn't frightened", "Explains why someone did something."],
            ["'so' + adverb + 'that'", "she handled it so calmly and quickly that nobody panicked", "Shows a strong result."],
          ],
          vocab: [
            ["clinic", "a place where people see a doctor"],
            ["exceptional", "much better than usual"],
            ["prescription", "a doctor's written order for medicine"],
            ["allergic", "having a bad reaction to something"],
            ["panicked", "suddenly felt very afraid and could not think clearly"],
          ],
          phrases: ["for as long as I can remember", "in a hurry", "medical terms", "making people feel safe"],
          idioms: [["at my level", "at the same height, or in a way I can understand"]],
          sentences: ["being good at a job isn't only about knowledge"],
        },
      },
      {
        approach: "A manager at work: first impression → how she leads → what I learned",
        notes: ["my first manager, Ms Thu", "marketing team, my internship", "worked under her for six months", "clear goals, credit to the team, honest feedback", "the kind of manager I want to be"],
        text: `I'm going to describe Ms Thu, who was my manager when I did a six-month internship in the marketing department of a software company.

My first impression of her wasn't particularly positive, to be honest. She seemed quite strict and spoke very directly, and on my first day she gave me a list of tasks with deadlines that felt impossible. But within a few weeks, I realised she was one of the best managers I'd ever come across.

What made her so good was, first of all, how organised she was. Every Monday she held a short meeting where everyone said what they were working on, and she made sure the goals for the week were completely clear. Nobody wasted time wondering what to do next.

Another thing I admired was that she always gave credit to the team. When one of our campaigns did well, she told the company directors exactly who had come up with each idea, including me, even though I was only an intern. On the other hand, when something went wrong, she took the responsibility herself in front of senior management and then talked to us privately about what to improve.

She was also very honest. If a piece of my work wasn't good enough, she told me so, but she always explained why and showed me how to fix it. At the time it was a bit painful, but my writing improved enormously.

I think she was excellent at her job because she managed to get high standards from people while making them feel valued. If I ever become a manager, she's definitely the person I'll try to copy.`,
        why: {
          fc: "Develops from a first impression to a change of opinion, then clear reasons and a personal conclusion. Contrast is handled well ('But within a few weeks', 'On the other hand').",
          lr: "Natural workplace vocabulary: 'internship', 'spoke very directly', 'come across', 'gave credit to', 'campaigns', 'come up with', 'senior management', 'high standards', 'feel valued'.",
          gra: "Accurate and varied: past perfect with a superlative ('the best managers I'd ever come across'), cleft sentence ('What made her so good was'), 'even though', reported speech and a first conditional with 'ever'.",
          pr: "To imitate: a slightly surprised tone for the change of opinion, clear stress on 'credit', 'herself' and 'enormously', and a confident close.",
        },
        study: {
          grammar: [
            ["Superlative + past perfect", "one of the best managers I'd ever come across", "Compares with all past experiences."],
            ["Cleft sentence with 'What'", "What made her so good was, first of all, how organised she was", "Emphasises the main reason."],
            ["'while' + -ing", "she managed to get high standards from people while making them feel valued", "Shows two things happening together."],
          ],
          vocab: [
            ["internship", "a short period of work to get experience"],
            ["campaigns", "planned series of activities to promote something"],
            ["deadlines", "the times by which work must be finished"],
            ["valued", "appreciated and respected"],
            ["admired", "respected and liked"],
          ],
          phrases: ["spoke very directly", "made sure", "gave credit to the team", "high standards"],
          idioms: [["come up with", "think of an idea or plan"]],
          sentences: ["If I ever become a manager, she's definitely the person I'll try to copy."],
        },
      },
    ],
    language: ["for as long as I can remember", "in a hurry", "exceptional", "gave credit to", "come up with", "feel valued"],
    part3: [
      {
        q: "What qualities make someone good at their job?",
        tip: "Give two or three qualities with reasons.",
        ideas: ["skill and knowledge", "reliability", "communication"],
        sample: "Knowledge and skill are the obvious ones, but I'd say reliability is just as important. If colleagues know you'll always finish your work on time and to a good standard, they trust you, and trust makes everything run more smoothly. The ability to keep learning matters more and more as well, because technology changes so quickly that what you knew five years ago may already be out of date.",
        sample2: "Communication, above all. Even a brilliant engineer is less effective if they can't explain their ideas or listen to other people. And a positive attitude matters too, because one person's mood can easily affect the whole team.",
        why: "Both answers name qualities and explain their effect. 'The obvious ones', 'just as important', 'to a good standard', 'run more smoothly', 'above all' and 'affects the whole team' show precise, flexible language.",
      },
      {
        q: "Is it more important to enjoy your job or to earn a lot of money?",
        tip: "Give both sides and your view.",
        ideas: ["happiness every day", "family needs", "balance"],
        sample: "For me, enjoying the work matters more. We spend most of our waking hours at work, so if you hate your job, a high salary doesn't really make up for it. People who enjoy what they do are often better at it, too. That said, money isn't unimportant. If a job doesn't pay enough to live comfortably, the stress of worrying about bills can easily take away any enjoyment, so ideally you need a reasonable balance of both.",
        sample2: "It depends on your situation. If you have a family to support or debts to pay, earning enough has to come first. Ideally, of course, you'd find a job that you enjoy and that pays well, but that isn't always possible.",
        why: "The answers give a clear view and a sensible condition. 'Most of our waking hours', 'make up for it', 'a family to support', 'has to come first' and 'Ideally' show careful reasoning and accurate grammar.",
      },
      {
        q: "How can employers help their staff do their jobs better?",
        tip: "Suggest practical ideas.",
        ideas: ["training", "clear goals", "recognition"],
        sample: "Training is the most direct way. Many companies expect people to learn everything on the job, but regular courses and mentoring help staff improve much faster. Clear goals and regular feedback also make a big difference. I think listening to staff is also important. Employees often know better than managers what slows them down, so simply asking them and acting on their suggestions can improve performance a great deal.",
        sample2: "Recognising good work is surprisingly powerful. A simple thank-you or a small reward shows staff that their effort is noticed. Flexible working hours can also help, because people do better work when they aren't exhausted.",
        why: "Both answers give practical suggestions with reasons. 'On the job', 'mentoring', 'make a big difference', 'surprisingly powerful', 'their effort is noticed' and 'exhausted' are natural and precise.",
      },
      {
        q: "Will people change jobs more often in the future?",
        tip: "Make a prediction with reasons.",
        ideas: ["technology changes jobs", "short contracts", "new skills"],
        sample: "I think so. Technology is changing industries so quickly that many jobs will disappear or change completely. People will probably need to retrain several times in their working lives instead of staying in one career. This could actually be positive, because people won't feel trapped in a career they chose at eighteen, but it means education systems need to prepare students to keep learning throughout their lives.",
        sample2: "Probably, especially young people. My parents' generation often stayed with one company for thirty years, but people my age tend to move every two or three years to get a better salary or learn new skills.",
        why: "The answers make predictions supported by reasons and comparisons. 'Changing industries so quickly', 'retrain', 'working lives', 'my parents' generation' and 'tend to move' show a wide, accurate range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'just as' + adjective", "reliability is just as important", "Says two things are equal."],
        ["'make up for' something", "a high salary doesn't really make up for it", "Means balance a bad thing with a good thing."],
        ["'so' + adverb + 'that'", "Technology is changing industries so quickly that many jobs will disappear", "Shows a result."],
      ],
      vocab: [
        ["reliability", "being someone people can depend on"],
        ["mentoring", "an experienced person guiding a less experienced one"],
        ["recognising", "showing that you notice and value something"],
        ["retrain", "learn new skills for a different job"],
      ],
      phrases: ["above all", "has to come first", "make a big difference", "on the job"],
      idioms: [["run more smoothly", "work better, with fewer problems"]],
      sentences: ["We spend most of our waking hours at work"],
    },
  },
  {
    id: "p2-wild-animal",
    part: 2,
    topic: "nature",
    title: "A wild animal you saw",
    cue: "Describe a wild animal that you saw.",
    points: ["what the animal was", "where you saw it", "what it was doing"],
    explain: "and explain how you felt when you saw it.",
    thinking: [
      "Choose a real moment: on holiday, in a national park, even a bird or monkey near a city.",
      "Describe the setting first, then the animal's appearance and behaviour.",
      "Feelings can be surprise, excitement, fear or a new respect for nature.",
    ],
    samples: [
      {
        approach: "The trip → the moment I saw it → what it did → how I felt",
        notes: ["a wild elephant", "national park in the Central Highlands", "drinking at a river at dawn", "a baby with its mother", "amazed, quiet, worried about their future"],
        text: `The wild animal I want to talk about is an elephant that I saw in a national park in the Central Highlands of my country about three years ago.

I was there on a trip with my university's biology club, and we'd been told that there was very little chance of seeing elephants, because there are only a few dozen left in the whole area. Our guide took us out before sunrise to a hide, which is a small wooden shelter where you can watch animals without them seeing you, next to a river.

We'd been sitting in silence for about an hour, and I was starting to lose hope, when the guide suddenly pointed at the trees on the other side of the water. Very slowly, a huge grey shape came out of the forest. It was a female elephant, and a moment later a much smaller one, obviously her baby, followed close behind her.

The mother walked down to the river and started drinking, lifting water with her trunk and occasionally spraying it over her back. The baby kept trying to copy her, but it was quite clumsy and kept getting water everywhere except in its mouth, which was very sweet to watch. They stayed for about ten minutes and then disappeared back into the trees.

I felt amazed, partly because they were so big but moved so quietly, and partly because we'd been so lucky. Nobody spoke for a while afterwards. But I also felt a bit sad, because the guide explained that their forest is getting smaller every year. It made me understand why protecting these areas is so important.`,
        why: {
          fc: "A clear narrative with background, a slow build-up, the sighting, a detailed description and a balanced reflection. Linking is smooth ('when the guide suddenly pointed', 'a moment later', 'partly because ... and partly because', 'But').",
          lr: "Precise vocabulary for nature: 'national park', 'a hide', 'shelter', 'trunk', 'spraying', 'clumsy', 'disappeared back into the trees', 'protecting these areas'.",
          gra: "Accurate range: past perfect passive ('we'd been told'), past perfect continuous with 'when' ('We'd been sitting ... when'), participle clauses ('lifting water'), and 'kept' + -ing.",
          pr: "To imitate: a hushed, slower voice for the moment of the sighting, a lighter tone for the baby, and stress on 'huge', 'so lucky' and 'so important'.",
        },
        study: {
          grammar: [
            ["Past perfect passive", "we'd been told that there was very little chance of seeing elephants", "Reports what was said before the main event."],
            ["Past perfect continuous + 'when'", "We'd been sitting in silence for about an hour", "Shows a long action interrupted by a sudden event."],
            ["'kept' + -ing for repeated actions", "The baby kept trying to copy her", "Shows something happening again and again."],
          ],
          vocab: [
            ["hide", "a hidden shelter for watching wild animals"],
            ["trunk", "an elephant's long nose"],
            ["clumsy", "moving in an awkward way"],
            ["occasionally", "sometimes, but not often"],
            ["sunrise", "the time when the sun first appears"],
          ],
          phrases: ["lose hope", "followed close behind her", "disappeared back into the trees", "Nobody spoke for a while"],
          idioms: [["very little chance", "almost no possibility"]],
          sentences: ["It made me understand why protecting these areas is so important."],
        },
      },
      {
        approach: "An unexpected encounter in a city, told as a short story",
        notes: ["a monkey", "a temple on a hill near the city", "stole a tourist's bag", "chased, opened it, ate the bananas", "laughing, then thinking about feeding wild animals"],
        text: `I'd like to describe a monkey I saw last summer, not in a jungle but at a temple on a hill just outside a busy city, where I'd gone with two friends for the day.

The temple is famous for its view, but it's also known for the large group of monkeys that live in the trees around it. There are signs everywhere warning visitors not to feed them and to keep their belongings close, but of course not everyone pays attention.

We were sitting on the steps, having a rest after the long climb, when I noticed a medium-sized monkey with grey-brown fur watching a group of tourists nearby. One of them had put a plastic bag of fruit down beside her while she took photos. Before anyone could react, the monkey ran forward, grabbed the bag and jumped onto the temple roof.

The tourist screamed, a few people shouted, and a temple worker came running with a stick, but the monkey just sat calmly on the edge of the roof, completely ignoring everyone. It opened the bag very carefully, took out the bananas one by one, peeled them and ate them while looking down at us. When it finished, it dropped the empty bag right in front of the tourist.

At first, I couldn't stop laughing, because it seemed so confident and almost polite about it. But afterwards I felt a bit uncomfortable. The monkeys clearly depend on food from tourists now, and the worker told us they sometimes bite people. It made me realise that feeding wild animals, even when it seems kind, can change their behaviour in a harmful way.`,
        why: {
          fc: "A lively, well-paced story with a clear setting, a sudden event, a funny climax and a thoughtful ending. Sequencing is natural ('Before anyone could react', 'When it finished', 'At first', 'But afterwards').",
          lr: "Vivid, precise vocabulary: 'belongings', 'pays attention', 'grabbed', 'came running', 'completely ignoring', 'peeled', 'depend on', 'in a harmful way'.",
          gra: "Accurate and varied: past continuous for background, past perfect ('had put'), participle clauses ('having a rest', 'warning visitors'), 'Before anyone could react', and 'while' + -ing.",
          pr: "To imitate: faster speech for the action, a pause before the monkey drops the bag, and a more serious tone for the final reflection.",
        },
        study: {
          grammar: [
            ["Participle clause for background", "We were sitting on the steps, having a rest after the long climb", "Adds a second action happening at the same time."],
            ["'Before anyone could' + verb", "Before anyone could react, the monkey ran forward", "Shows how fast something happened."],
            ["'while' + -ing", "ate them while looking down at us", "Two actions at the same time."],
          ],
          vocab: [
            ["belongings", "the things you own and carry"],
            ["grabbed", "took something quickly and roughly"],
            ["peeled", "took the skin off fruit"],
            ["harmful", "causing damage"],
            ["temple", "a building for religious worship"],
          ],
          phrases: ["keep their belongings close", "pays attention", "came running", "one by one"],
          idioms: [["completely ignoring everyone", "paying no attention at all to people"]],
          sentences: ["feeding wild animals, even when it seems kind, can change their behaviour in a harmful way"],
        },
      },
    ],
    language: ["very little chance", "lose hope", "a hide", "keep your belongings close", "came running", "in a harmful way"],
    part3: [
      {
        q: "Why is it important to protect wild animals?",
        tip: "Give environmental and other reasons.",
        ideas: ["balance of nature", "future generations", "tourism"],
        sample: "Every species plays a role in its ecosystem. If one disappears, it can affect many others, for example when insects that pollinate plants die out. So protecting wild animals is really about protecting the systems that humans depend on as well. Wildlife is also important for the economy in some places, because tourists travel long distances to see animals like elephants or rare birds, and that income supports local communities.",
        sample2: "For me, there's a moral argument. Animals have as much right to exist as we do, and future generations deserve to see them in the wild, not just in books or videos. In some countries, wildlife also brings in a lot of tourism income.",
        why: "Both answers give developed reasons from different angles. 'Plays a role in its ecosystem', 'pollinate', 'die out', 'a moral argument', 'in the wild' and 'brings in tourism income' show a sophisticated, accurate range.",
      },
      {
        q: "Should people be allowed to keep wild animals as pets?",
        tip: "Give an opinion with reasons.",
        ideas: ["animal welfare", "danger", "illegal trade"],
        sample: "I don't think so. Wild animals have needs that are very hard to meet in a normal home, such as space, a special diet and the company of their own kind. Many of them end up stressed or ill, and some can be dangerous. The trade in wild animals also encourages poaching and can spread diseases from animals to humans, so I think governments should make the rules much stricter and actually enforce them.",
        sample2: "In general, no, because buying them encourages illegal trade, where animals are taken from the wild and many die during transport. There might be exceptions for trained experts or rescue centres, but not for ordinary people.",
        why: "The answers give a clear opinion with reasons and a careful exception. 'Hard to meet', 'the company of their own kind', 'end up stressed', 'encourages illegal trade' and 'rescue centres' are precise and natural.",
      },
      {
        q: "Are zoos a good way to teach children about animals?",
        tip: "Give both sides.",
        ideas: ["seeing real animals", "small cages", "documentaries"],
        sample: "Good modern zoos can be. Seeing a real animal makes a much stronger impression on a child than a picture, and many zoos run conservation programmes. The problem is that some zoos keep animals in small, bare cages, which teaches children the wrong lesson. I think the best zoos today work more like conservation centres, breeding endangered species and educating visitors about the threats they face, and those deserve support even from people who dislike traditional zoos.",
        sample2: "Partly. Children enjoy them, but nature documentaries now show animals behaving naturally in the wild, which is arguably more educational. Ideally, children would visit a well-run wildlife park, where animals have much more space, rather than a traditional zoo.",
        why: "Both answers weigh advantages and problems. 'Makes a much stronger impression', 'conservation programmes', 'bare cages', 'arguably more educational' and 'well-run' show careful reasoning and wide vocabulary.",
      },
      {
        q: "What can ordinary people do to help wildlife?",
        tip: "Give practical actions.",
        ideas: ["not buying animal products", "supporting organisations", "less plastic"],
        sample: "One simple thing is not buying products made from endangered animals, such as certain medicines or souvenirs. People can also support conservation organisations, either with money or by volunteering at weekends, and report illegal wildlife sales when they see them. Choices in daily life matter too. Cutting down on plastic, buying food from sustainable sources and keeping cats indoors can all reduce the harm humans do to wildlife without much sacrifice.",
        sample2: "Small daily choices matter a lot. Using less plastic, not leaving rubbish in natural areas and planting native trees in gardens all help. And people can teach their children to respect animals, which might have the biggest effect in the long run.",
        why: "The answers give practical, specific actions and say which matters most. 'Endangered animals', 'souvenirs', 'by volunteering', 'native trees' and 'in the long run' show natural, accurate vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["'as much ... as'", "Animals have as much right to exist as we do", "Says two things are equal."],
        ["'end up' + adjective", "Many of them end up stressed or ill", "Describes the final result."],
        ["'would' for an ideal situation", "Ideally, children would visit a well-run wildlife park", "Describes what should happen in the best case."],
      ],
      vocab: [
        ["ecosystem", "all the living things in an area and how they affect each other"],
        ["pollinate", "move pollen so plants can produce seeds"],
        ["conservation", "protecting nature and animals"],
        ["endangered", "at risk of disappearing completely"],
      ],
      phrases: ["plays a role in", "in the wild", "makes a much stronger impression", "in the long run"],
      idioms: [["die out", "disappear completely"]],
      sentences: ["Every species plays a role in its ecosystem."],
    },
  },
  {
    id: "p2-podcast",
    part: 2,
    topic: "media",
    title: "A podcast or radio programme you enjoy",
    cue: "Describe a podcast or radio programme that you enjoy.",
    points: ["what it is called and what it is about", "how you found it", "when you listen to it"],
    explain: "and explain why you enjoy it.",
    thinking: [
      "Choose one you really listen to, or describe a type of programme in a believable way.",
      "Give one example of an episode you remember.",
      "Reasons can be what you learn, the presenters, or how it fits your routine.",
    ],
    samples: [
      {
        approach: "What it is → how I found it → a typical episode → why I like it",
        notes: ["a science podcast, 'Small Questions'", "recommended by a classmate", "on my commute, 30 minutes", "episode about why we yawn", "fun, learn English, two presenters"],
        text: `I'd like to talk about a science podcast called Small Questions. Each episode takes one everyday question, something like "Why do we yawn?" or "Why does bread go stale?", and spends about half an hour finding the answer.

I found it about two years ago, when a classmate in my English course recommended it as a way to improve my listening. At first I only listened to it for that reason, but I quickly became hooked, and now I've heard almost every episode.

I usually listen to it on my commute. It takes me around forty minutes to get to work by bus, so one episode fits in perfectly, and it makes the journey go much faster. Sometimes I also put it on while I'm cooking dinner.

One episode I particularly remember was about yawning. They explained that scientists still aren't completely sure why we do it, but one theory is that it helps to cool the brain. They also talked about why yawning is contagious, and I found myself yawning about twenty times while I was listening, which made the woman next to me on the bus start yawning too.

There are a few reasons why I enjoy it so much. Firstly, I learn something new every time, but it never feels like studying. Secondly, the two presenters have great chemistry. They joke with each other a lot, and one of them always asks the questions a normal listener would ask. And finally, it's been brilliant for my English. They speak clearly but naturally, and I've picked up a lot of useful vocabulary that I've actually used in my own conversations.`,
        why: {
          fc: "Well organised from a description to how it was discovered, a routine, a memorable example and three clear reasons. Signposting is natural ('One episode I particularly remember', 'Firstly', 'Secondly', 'And finally').",
          lr: "Precise and idiomatic: 'go stale', 'became hooked', 'fits in perfectly', 'contagious', 'great chemistry', 'picked up', 'never feels like studying'.",
          gra: "Accurate range: present perfect ('I've heard almost every episode'), 'It takes me' + time, 'found myself yawning', reported explanation ('They explained that ... one theory is that') and relative clauses.",
          pr: "To imitate: a light, enthusiastic tone, a slight laugh in the bus story, and stress on 'hooked', 'contagious' and 'brilliant'.",
        },
        study: {
          grammar: [
            ["'It takes me' + time + to-infinitive", "It takes me around forty minutes to get to work by bus", "Says how long something usually lasts."],
            ["'found myself' + -ing", "I found myself yawning about twenty times", "Describes something you did without planning."],
            ["Reporting with 'one theory is that'", "one theory is that it helps to cool the brain", "Presents a possible explanation."],
          ],
          vocab: [
            ["episode", "one part of a series"],
            ["commute", "the journey to and from work"],
            ["contagious", "easily spread from one person to another"],
            ["presenters", "people who host a programme"],
            ["stale", "no longer fresh"],
          ],
          phrases: ["fits in perfectly", "makes the journey go much faster", "never feels like studying", "picked up a lot of useful vocabulary"],
          idioms: [["became hooked", "started to enjoy something so much you want more"]],
          sentences: ["the two presenters have great chemistry"],
        },
      },
      {
        approach: "A radio programme from childhood to now",
        notes: ["an evening radio phone-in", "my grandfather listened", "now on an app, while I study", "callers share problems, a calm host", "company, real stories, a connection to my grandfather"],
        text: `The programme I'm going to describe is an evening radio phone-in show on a national station. It's been running for over twenty years, and every night from ten until midnight, listeners call in to talk about something on their minds.

I first heard it when I was a child, because my grandfather had a small radio by his bed and listened to it every night. I used to sit with him and pretend I understood what the callers were talking about. Now I listen to it on an app on my phone, usually while I'm doing some quiet study late in the evening.

The format is very simple. People ring in with a problem, maybe a difficult relationship, a job they hate or a decision they can't make, and the host, a woman with a very calm, warm voice, listens and gives advice. Sometimes other listeners call in afterwards to share their own experiences.

I remember one night a young man rang because he wanted to quit university to start a business, but his parents were completely against it. The host didn't tell him what to do. Instead, she asked him a series of clever questions, and by the end of the call, he'd worked out for himself that he should finish his degree first and start the business part-time.

I enjoy it for a few reasons. It's relaxing to listen to at the end of the day, almost like having company. I also like hearing real people's stories, which are often more surprising than anything in a film. And, to be honest, it reminds me of my grandfather, so listening to it makes me feel close to him even though he passed away a few years ago.`,
        why: {
          fc: "Clearly organised from a description to personal history, the format, a memorable call and three reasons. The personal ending is linked naturally to the opening memory.",
          lr: "Accurate, natural vocabulary: 'phone-in', 'call in', 'on their minds', 'ring in', 'completely against it', 'worked out for himself', 'having company', 'passed away'.",
          gra: "Accurate and varied: present perfect continuous ('It's been running'), 'used to' for past habits, past perfect ('he'd worked out'), comparatives ('more surprising than anything'), and 'even though'.",
          pr: "To imitate: a calm, slower pace that matches the programme, gentle stress on 'warm', 'company' and 'close to him', and a softer tone at the end.",
        },
        study: {
          grammar: [
            ["Present perfect continuous for duration", "It's been running for over twenty years", "Shows something that started in the past and still continues."],
            ["'used to' + verb for past habits", "I used to sit with him and pretend I understood", "Describes a repeated action in the past."],
            ["Past perfect for a result by a time", "by the end of the call, he'd worked out for himself", "Shows something completed before a past point."],
          ],
          vocab: [
            ["phone-in", "a programme where listeners call to speak on air"],
            ["format", "the way a programme is organised"],
            ["host", "the person who presents a programme"],
            ["callers", "people who phone in"],
          ],
          phrases: ["on their minds", "completely against it", "worked out for himself", "almost like having company"],
          idioms: [["passed away", "died (a polite way to say it)"]],
          sentences: ["real people's stories, which are often more surprising than anything in a film"],
        },
      },
    ],
    language: ["became hooked", "fits in perfectly", "picked up", "call in", "on their minds", "worked out for himself"],
    part3: [
      {
        q: "Why have podcasts become so popular?",
        tip: "Give two or three reasons.",
        ideas: ["listen while doing other things", "huge choice", "free"],
        sample: "The main reason is that you can listen while doing something else, like driving, cooking or exercising. Unlike video, they don't need your eyes, so they fit into busy lives easily. There's also a podcast about almost every subject imaginable, mostly free. Many podcasts also go into a topic in much more depth than a news report, sometimes for an hour or more, which suits people who want to really understand something rather than just hear the headlines.",
        sample2: "I think people like the personal feeling. Podcast hosts often talk in a relaxed, natural way, and listeners feel as if they know them. That kind of loyalty is something traditional radio or TV rarely manages to create.",
        why: "Both answers give developed reasons with comparisons. 'Unlike video', 'fit into busy lives', 'every subject imaginable', 'feel as if they know them' and 'rarely manages to create' show precise, flexible language.",
      },
      {
        q: "Do you think radio will disappear in the future?",
        tip: "Make a prediction with reasons.",
        ideas: ["in cars", "emergencies", "older listeners"],
        sample: "I don't think it will disappear completely. Many people still listen in the car, and in emergencies like storms, radio is often the most reliable way to get information when the internet or electricity fails. Local radio still has a special role too, sharing community news and traffic updates that big online platforms don't cover, especially in rural areas.",
        sample2: "Traditional radio sets might disappear, but radio itself will probably just move online. Many stations already stream their programmes on apps and websites, so the way we listen is changing much more than the content itself.",
        why: "The answers make careful predictions with reasons. 'Disappear completely', 'the most reliable way', 'when the internet or electricity fails', 'radio sets' and 'stream their programmes' show accurate, natural range.",
      },
      {
        q: "Is listening a good way to learn?",
        tip: "Give advantages and limits.",
        ideas: ["learning on the move", "need to concentrate", "different learners"],
        sample: "It can be very effective, especially for languages, because you hear how words are really pronounced. And you can learn on the move, which turns wasted time like commuting into study time, something that's hard to do with a book. The limitation is that listening on its own is quite passive, so I think it works best together with other activities, like taking short notes or discussing what you've heard with someone afterwards.",
        sample2: "It works for some people more than others. Many learners need to see information written down or diagrams to understand it properly. And it's easy to stop concentrating, so listening works best as an extra to reading, not instead of it.",
        why: "Both answers give a view with clear conditions. 'On the move', 'turns wasted time into study time', 'some people more than others', 'written down' and 'an extra to reading, not instead of it' show careful, accurate reasoning.",
      },
      {
        q: "Should the government control what is said on radio and podcasts?",
        tip: "Give a balanced opinion.",
        ideas: ["false information", "free speech", "protecting children"],
        sample: "To a limited extent. There should be rules against things like dangerous false health advice or hate speech, because these can cause real harm. But beyond that, I think people should be free to discuss ideas, even ones the government doesn't like. The difficulty is deciding who judges what is false or harmful. If that power is given to the government without clear limits, it could easily be used to silence critics rather than to protect the public.",
        sample2: "It's very difficult with podcasts, because anyone can make one. Rather than controlling content directly, I think it's better to teach people, especially young people, how to judge whether the information they hear is reliable.",
        why: "The answers give balanced, nuanced opinions. 'To a limited extent', 'hate speech', 'cause real harm', 'beyond that', 'Rather than controlling content directly' and 'judge whether information is reliable' are sophisticated and precise.",
      },
    ],
    part3Study: {
      grammar: [
        ["'feel as if' + clause", "listeners feel as if they know them", "Describes how something seems."],
        ["'Rather than' + -ing", "Rather than controlling content directly", "Compares one choice with another."],
        ["'works best as'", "listening works best as an extra to reading", "Says the best use of something."],
      ],
      vocab: [
        ["loyalty", "continuing support for someone or something"],
        ["reliable", "able to be trusted"],
        ["stream", "play audio or video over the internet"],
        ["imaginable", "that you can think of"],
      ],
      phrases: ["fit into busy lives", "every subject imaginable", "To a limited extent", "cause real harm"],
      idioms: [["on the move", "while travelling or going somewhere"]],
      sentences: ["the way we listen is changing much more than the content itself"],
    },
  },
];
