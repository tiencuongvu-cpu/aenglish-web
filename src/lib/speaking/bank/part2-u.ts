import type { Part2Card } from "../types";

/** More Part 2 cards added 24 Dec 2026 for mocks 61+ (original, Academic IELTS style). */
export const PART2_U: Part2Card[] = [
  {
    id: "p2-borrowed-item",
    part: 2,
    topic: "objects",
    title: "Something you borrowed",
    cue: "Describe something you borrowed from someone.",
    points: ["what it was", "who you borrowed it from", "why you needed it"],
    explain: "and explain how you felt about borrowing it.",
    thinking: [
      "Choose an object with a clear reason: a camera, a suit, a book, a laptop, a car.",
      "Say what happened while you had it, even a small problem.",
      "Feelings can be grateful, nervous about damaging it, or guilty about returning it late.",
    ],
    samples: [
      {
        approach: "What and why → using it → a small problem → returning it",
        notes: ["my uncle's camera", "a friend's wedding, I was the photographer", "expensive, heavy, learned online", "a scratch on the lens cap", "nervous, grateful, bought my own later"],
        text: `I'd like to talk about a camera I borrowed from my uncle last year, which was probably the most valuable thing I've ever borrowed.

A close friend of mine was getting married, and because she and her fiancé didn't have much money, she asked me if I'd take the photos. I'd done a bit of photography with my phone, but I'd never used a proper camera, and I definitely didn't own one. My uncle is a keen amateur photographer, so I asked if I could borrow his for the weekend. He agreed immediately, although I could tell he was slightly nervous.

The camera was much heavier and more complicated than I'd expected, with dozens of buttons and settings. So for the whole week before the wedding, I watched online tutorials every evening and practised taking pictures of my flatmates, who got quite tired of it.

On the day itself, I was terrified of dropping it. I kept the strap around my neck the whole time and wouldn't let anyone else touch it. In the end, the photos turned out much better than I'd hoped, and my friend cried when she saw them.

There was one small problem, though. When I was packing everything up, I noticed a scratch on the lens cap. It wasn't on the lens itself, but I still felt terrible. When I returned it, I told my uncle straight away and offered to pay for a new one. He just laughed and said the cap was already scratched before I borrowed it.

Overall, I felt grateful, but also stressed the whole time I had it. The experience actually got me so interested in photography that I saved up and bought my own camera a few months later.`,
        why: {
          fc: "A clear sequence from the reason for borrowing to preparation, the event, a small problem and the return, ending with feelings and a result. Linking is natural ('So', 'On the day itself', 'In the end', 'though', 'Overall').",
          lr: "Precise and natural: 'fiancé', 'keen amateur photographer', 'I could tell', 'tutorials', 'terrified', 'strap', 'turned out', 'lens cap', 'straight away', 'saved up'.",
          gra: "Accurate range: past perfect ('I'd never used'), reported questions ('asked if I'd take', 'asked if I could borrow'), comparatives with past perfect ('heavier ... than I'd expected'), 'wouldn't let' and 'so interested ... that'.",
          pr: "To imitate: a nervous tone for the wedding day, a pause before 'There was one small problem', and a lighter tone for the uncle's reply.",
        },
        study: {
          grammar: [
            ["Reported yes/no question", "she asked me if I'd take the photos", "Reports a question using 'if'."],
            ["Comparative with past perfect", "much heavier and more complicated than I'd expected", "Compares reality with what you thought before."],
            ["'so' + adjective + 'that'", "got me so interested in photography that I saved up", "Shows a strong result."],
          ],
          vocab: [
            ["fiancé", "the man someone is going to marry"],
            ["amateur", "doing something for pleasure, not as a job"],
            ["tutorials", "lessons that show you how to do something"],
            ["strap", "a strip of material for carrying something"],
            ["scratch", "a thin mark on a surface"],
          ],
          phrases: ["a keen amateur photographer", "I could tell", "turned out much better than I'd hoped", "straight away"],
          idioms: [["saved up", "kept money over time to buy something"]],
          sentences: ["On the day itself, I was terrified of dropping it."],
        },
      },
      {
        approach: "A book borrowed for a long time, and the guilt of returning it",
        notes: ["a novel from my English teacher", "last year of high school", "kept it for three years", "found it while moving", "returned it with a letter, she was delighted"],
        text: `The thing I'm going to describe is a novel I borrowed from my English teacher at high school and, to be honest, kept for far too long.

In my final year, I told her that I wanted to read something in English that wasn't a textbook. The next day, she brought in her own copy of a famous novel about a family in a small American town. It was an old paperback, with her name written inside and notes in pencil in the margins. She told me to take my time with it.

I really did take my time. The vocabulary was hard for me then, so I read it very slowly, with a dictionary next to me. Then the exams came, I put it on a shelf, and somehow I forgot all about it. I left school, went to university, and the book stayed in a box at my parents' house.

About three years later, I found it again while we were moving house. I recognised her handwriting immediately and felt incredibly guilty. I finished reading it in two days, and this time I understood almost everything, which showed me how much my English had improved.

I decided to return it in person. I went back to my old school, nervous that she might not remember me, but she did. I gave her the book with a short letter, written in English, thanking her and apologising for the delay.

She was absolutely delighted, not about the book, but because I'd kept reading in English. I felt embarrassed about how long I'd kept it, but also grateful, because that book was really the start of my love of reading. Now, whenever I borrow anything, I return it as soon as I can.`,
        why: {
          fc: "A coherent story across several years, with clear time markers ('In my final year', 'The next day', 'About three years later', 'Now') and a meaningful ending that links back to the cue card.",
          lr: "Natural and precise: 'paperback', 'in the margins', 'take my time', 'forgot all about it', 'recognised her handwriting', 'guilty', 'in person', 'absolutely delighted', 'the delay'.",
          gra: "Wide range used accurately: reported speech ('told her that I wanted'), past perfect ('how much my English had improved'), participle clauses ('written in English, thanking her'), 'whenever' and 'as soon as'.",
          pr: "To imitate: an honest, slightly embarrassed tone at the start, stress on 'far too long', 'guilty' and 'delighted', and a warm close.",
        },
        study: {
          grammar: [
            ["Past perfect for an earlier change", "which showed me how much my English had improved", "Compares two times in the past."],
            ["Participle clause after a noun", "a short letter, written in English, thanking her", "Adds detail without a full clause."],
            ["'whenever' + present simple", "whenever I borrow anything, I return it as soon as I can", "Describes a rule you always follow."],
          ],
          vocab: [
            ["paperback", "a book with a soft cover"],
            ["margins", "the empty spaces at the edges of a page"],
            ["guilty", "feeling bad because you did something wrong"],
            ["delighted", "very pleased"],
          ],
          phrases: ["take my time", "forgot all about it", "in person", "apologising for the delay"],
          idioms: [["far too long", "much longer than is acceptable"]],
          sentences: ["that book was really the start of my love of reading"],
        },
      },
    ],
    language: ["a keen amateur", "I could tell", "turned out", "straight away", "take my time", "in person"],
    part3: [
      {
        q: "What kinds of things do people often borrow?",
        tip: "Give a range of examples.",
        ideas: ["books and tools", "clothes for events", "money"],
        sample: "Everyday items like books, phone chargers and umbrellas are borrowed all the time. People also borrow things they only need once in a while, such as tools, suitcases or formal clothes for a wedding, because buying them would be a waste of money. Among students, notes and textbooks are probably borrowed the most, and I think that's a good thing, because sharing study materials helps everyone and saves families a lot of money.",
        sample2: "Money, of course, is the most common and the most complicated thing people borrow, both from friends and from banks. And these days people even borrow digital things, like a friend's streaming account or online subscription.",
        why: "Both answers give a range of examples and explain why people borrow. 'All the time', 'once in a while', 'a waste of money', 'the most complicated' and 'streaming account' show natural, precise vocabulary.",
      },
      {
        q: "Is it a good idea to lend money to friends?",
        tip: "Give both sides and your opinion.",
        ideas: ["helping in an emergency", "damaging friendships", "small amounts only"],
        sample: "It can be, in a real emergency. If a close friend needs help, I think you should support them. But money can easily damage a friendship if the person doesn't pay it back, so I'd only lend an amount I could afford to lose. Personally, if a friend needs a large amount, I'd rather help them find another solution, like a bank loan or a family member, than put our friendship at risk.",
        sample2: "I'm quite careful about it. Some people find it awkward to remind a friend about a debt, so the problem is never discussed and the friendship slowly cools. It's better to agree clearly from the start when the money will be returned.",
        why: "The answers weigh both sides with practical advice. 'In a real emergency', 'pay it back', 'an amount I could afford to lose', 'awkward', 'the friendship slowly cools' and 'from the start' show careful, accurate reasoning.",
      },
      {
        q: "Why are libraries still important today?",
        tip: "Give two or three reasons.",
        ideas: ["free access for everyone", "quiet place to study", "community events"],
        sample: "Libraries give everyone free access to books and information, which matters a lot for people who can't afford to buy books or don't have the internet at home. They're also one of the few quiet public places where you can study without paying anything. In a society where so much information is online, libraries also employ staff who can help people find reliable sources, which is a skill many people lack.",
        sample2: "Many modern libraries have become community centres. They run reading clubs for children, computer classes for older people and events for local groups, so they bring people together in a way that online services can't.",
        why: "Both answers give developed reasons. 'Free access', 'can't afford to', 'one of the few quiet public places', 'community centres' and 'bring people together' show precise, flexible language.",
      },
      {
        q: "Do you think sharing things will become more common in the future?",
        tip: "Make a prediction with reasons.",
        ideas: ["sharing apps", "saving money and space", "the environment"],
        sample: "I think so, especially in cities. There are already apps for sharing cars, bikes and even tools between neighbours. As homes get smaller and people care more about the environment, it makes sense to share things you rarely use instead of owning them. Younger people seem especially open to it, because many of them already pay for access rather than ownership, like streaming music instead of buying albums, so the same habit could easily spread to physical things.",
        sample2: "Probably, but only up to a point. People are happy to share things like cars or tools, but most still want to own personal items such as clothes or phones. Trust is the main issue, because people worry that shared items won't be looked after properly.",
        why: "The answers make clear predictions with reasons and limits. 'It makes sense to', 'rarely use instead of owning', 'only up to a point', 'Trust is the main issue' and 'looked after properly' show a high level of control.",
      },
    ],
    part3Study: {
      grammar: [
        ["'could afford to' + verb", "an amount I could afford to lose", "Says you have enough money for something."],
        ["'As' for change over time", "As homes get smaller and people care more about the environment", "Shows two things changing together."],
        ["Passive with 'won't be'", "shared items won't be looked after properly", "Focuses on what happens to the items."],
      ],
      vocab: [
        ["chargers", "devices used to put power into a phone"],
        ["debt", "money that you owe"],
        ["awkward", "uncomfortable or embarrassing"],
        ["community", "the people who live in an area"],
      ],
      phrases: ["once in a while", "pay it back", "from the start", "bring people together"],
      idioms: [["up to a point", "partly, but not completely"]],
      sentences: ["It's better to agree clearly from the start when the money will be returned."],
    },
  },
  {
    id: "p2-presentation",
    part: 2,
    topic: "work-study",
    title: "A presentation you gave",
    cue: "Describe a presentation or talk that you gave.",
    points: ["what it was about", "who you gave it to", "how you prepared for it"],
    explain: "and explain how you felt about giving it.",
    thinking: [
      "Choose a real talk: a class project, a work meeting, a speech at an event.",
      "Spend time on preparation and on one moment during the talk.",
      "Feelings can change: nervous before, relieved or proud after.",
    ],
    samples: [
      {
        approach: "The task → preparation → the moment it went wrong → how I recovered",
        notes: ["a university project on plastic waste", "about fifty classmates and two lecturers", "practised in front of the mirror, cue cards", "the projector stopped working", "nervous, then confident; learned to know my content"],
        text: `The presentation I'd like to describe is one I gave in my second year at university, as part of an environmental science course. My group's topic was plastic waste in rivers, and I was chosen to present our findings.

The audience was about fifty classmates and two lecturers, who were also marking us, so there was quite a lot of pressure. We had fifteen minutes, followed by five minutes of questions.

I prepared very carefully. First, our group collected data from a survey of a local river and turned it into a set of clear charts. Then I wrote the main points on small cue cards, rather than a full script, because I didn't want to just read. For about a week, I practised every evening, first in front of the mirror and then in front of my flatmates, who gave me some very honest feedback about speaking too fast.

On the day, I started well, but about three minutes in, the projector suddenly switched off, and our slides disappeared. For a few seconds, my mind went completely blank, and I could feel everyone looking at me.

Then I remembered that I knew the data really well, because I'd collected a lot of it myself. So I picked up a marker, quickly drew the two most important charts on the whiteboard and carried on explaining. By the time the technician fixed the projector, I'd almost finished.

Afterwards, one of the lecturers told me that handling the problem calmly was the most impressive part. I felt very nervous before the talk, but extremely proud afterwards. The main lesson I learned is that if you really understand your content, you can cope with almost anything that goes wrong.`,
        why: {
          fc: "Clear structure from the task and audience to preparation, a problem, the recovery and a lesson. Sequencing is precise ('First', 'Then', 'For about a week', 'about three minutes in', 'By the time', 'Afterwards').",
          lr: "Precise academic and presentation vocabulary: 'present our findings', 'survey', 'cue cards', 'full script', 'honest feedback', 'my mind went completely blank', 'carried on', 'technician', 'cope with'.",
          gra: "Accurate range: passive ('was chosen'), 'rather than', past perfect ('I'd collected', 'I'd almost finished'), 'By the time', reported speech with a gerund subject, and a conditional in the final lesson.",
          pr: "To imitate: a faster, tenser rhythm when the projector fails, a short pause after 'blank', then a calmer, confident pace, with stress on 'calmly' and 'proud'.",
        },
        study: {
          grammar: [
            ["Passive for being selected", "I was chosen to present our findings", "Focuses on the person chosen."],
            ["'By the time' + past simple, past perfect", "By the time the technician fixed the projector, I'd almost finished", "Shows one action was nearly complete before another."],
            ["Gerund as subject", "handling the problem calmly was the most impressive part", "Uses an -ing form as the subject of a sentence."],
          ],
          vocab: [
            ["findings", "the results of research"],
            ["survey", "a careful study of an area or of people's opinions"],
            ["projector", "a machine that shows images on a screen"],
            ["technician", "a person who fixes equipment"],
            ["impressive", "making you admire something"],
          ],
          phrases: ["present our findings", "cue cards", "carried on explaining", "cope with almost anything"],
          idioms: [["my mind went completely blank", "I suddenly couldn't think or remember anything"]],
          sentences: ["if you really understand your content, you can cope with almost anything that goes wrong"],
        },
      },
      {
        approach: "A short talk at work, with a turning point in the audience",
        notes: ["a new booking system", "my team and the department head", "five slides, a live demo", "a colleague's difficult question", "worried, then relieved; listening matters"],
        text: `I'm going to talk about a presentation I gave at work about six months ago. I work for a travel company, and I'd been asked to introduce a new online booking system that I had helped to test.

The audience was my own team of about twelve people, plus the head of our department, which made me more nervous than usual, because she's quite senior and very direct.

To prepare, I kept the presentation very short: only five slides, mainly screenshots, because I knew people would be more interested in seeing the system work than in hearing me talk about it. The most important part was a live demonstration, where I would make a booking from start to finish. I practised the demo about twenty times so that I could do it without thinking.

The talk itself went smoothly at first. The demo worked perfectly, and a few people seemed genuinely impressed by how much faster it was. But then one of my most experienced colleagues raised her hand and said, quite firmly, that the new system would make it harder to deal with customers who changed their plans at the last minute.

For a moment, I felt my face going red. Instead of arguing, though, I asked her to give an example, and she described a very common situation that I hadn't tested. I admitted that she had a good point and promised to check it with the developers.

In the end, the department head said she liked the fact that I'd listened rather than defending the system. I'd felt anxious beforehand, but afterwards I felt relieved and quite satisfied. It taught me that a presentation isn't only about speaking well; it's also about listening.`,
        why: {
          fc: "Well organised from context to preparation, the talk, a challenging moment and its resolution, ending with a clear lesson. Contrast is handled smoothly ('at first', 'But then', 'Instead of arguing, though', 'In the end').",
          lr: "Natural workplace vocabulary: 'introduce a new online booking system', 'senior', 'screenshots', 'live demonstration', 'from start to finish', 'genuinely impressed', 'at the last minute', 'had a good point', 'developers'.",
          gra: "Accurate and varied: past perfect passive ('I'd been asked'), comparative structures ('more interested in seeing ... than in hearing'), purpose clause ('so that I could'), 'Instead of' + -ing, and 'rather than' + -ing.",
          pr: "To imitate: a steady, confident tone for the demo, a slower pace for the difficult question, and stress on 'listened' and 'listening' at the end.",
        },
        study: {
          grammar: [
            ["Past perfect passive", "I'd been asked to introduce a new online booking system", "Shows a request made before the main event."],
            ["Comparative with two -ing forms", "more interested in seeing the system work than in hearing me talk about it", "Compares two activities."],
            ["'Instead of' + -ing", "Instead of arguing, though, I asked her to give an example", "Shows the choice you did not make."],
          ],
          vocab: [
            ["senior", "high in rank or position"],
            ["demonstration", "showing how something works"],
            ["developers", "people who build software"],
            ["anxious", "worried and nervous"],
            ["satisfied", "pleased with what happened"],
          ],
          phrases: ["from start to finish", "went smoothly", "at the last minute", "had a good point"],
          idioms: [["without thinking", "automatically, because you know it so well"]],
          sentences: ["a presentation isn't only about speaking well; it's also about listening"],
        },
      },
    ],
    language: ["present our findings", "my mind went blank", "carried on", "cope with", "went smoothly", "had a good point"],
    part3: [
      {
        q: "Why do many people feel nervous about speaking in public?",
        tip: "Give reasons connected to fear and experience.",
        ideas: ["fear of judgement", "lack of practice", "making mistakes"],
        sample: "Mainly fear of being judged. When everyone is looking at you, it's easy to imagine that they're noticing every mistake. Many people also simply haven't had much practice, because schools often focus on writing rather than speaking. I think it helps to remember that the audience usually wants you to succeed. Most people are far less critical than we imagine, and they rarely notice the small mistakes that feel huge to the speaker.",
        sample2: "I think part of it is physical. When you're nervous, your heart beats faster and your voice can shake, and then you worry that the audience can see it, which makes you even more nervous. It becomes a kind of circle.",
        why: "Both answers give developed reasons. 'Fear of being judged', 'noticing every mistake', 'focus on writing rather than speaking', 'your voice can shake' and 'a kind of circle' show precise, natural vocabulary and clear reasoning.",
      },
      {
        q: "Should schools teach students how to give presentations?",
        tip: "Give an opinion with reasons.",
        ideas: ["useful for jobs", "confidence", "starting early"],
        sample: "Definitely. Almost every job involves explaining ideas to other people, whether it's a formal presentation or a short update in a meeting. Students who practise from an early age become much more confident, and that confidence helps them in interviews too. Schools could also give students regular, low-pressure chances to speak, like short talks in small groups, so that standing in front of a class doesn't feel like a rare and frightening event.",
        sample2: "Yes, but it should be done gradually. If shy students are forced to speak in front of the whole class too early, it can make their fear worse. Starting with small groups and building up is much more effective.",
        why: "The answers give a clear opinion with reasons and a careful method. 'Whether it's ... or', 'from an early age', 'done gradually', 'make their fear worse' and 'building up' show flexible grammar and accurate vocabulary.",
      },
      {
        q: "What makes a presentation interesting?",
        tip: "Give two or three features.",
        ideas: ["stories and examples", "simple slides", "interaction"],
        sample: "Stories and real examples make the biggest difference. People remember a short story much better than a list of facts. Good presenters also keep their slides simple, with images rather than long paragraphs, so the audience listens instead of reading. Structure is important too. A clear beginning that says what the talk will cover and a short summary at the end help the audience follow the ideas and remember the main points.",
        sample2: "I think the speaker's energy matters most. A presenter who is clearly passionate about the topic, makes eye contact and asks the audience questions keeps people engaged, even if the subject itself is quite dry.",
        why: "Both answers give clear features with reasons. 'Make the biggest difference', 'images rather than long paragraphs', 'clearly passionate', 'makes eye contact', 'keeps people engaged' and 'quite dry' show a wide, precise range.",
      },
      {
        q: "Will online presentations replace face-to-face ones?",
        tip: "Compare both and predict.",
        ideas: ["convenience", "harder to engage", "a mix"],
        sample: "Not completely. Online presentations are convenient and save travel time, so they'll stay common for international teams. But it's much harder to read the audience's reactions on a screen, and people get distracted easily, so important talks will probably stay face to face. Practice will matter more, though, because presenting online requires different skills, like keeping your energy up through a camera and checking the technology before you start.",
        sample2: "I think we'll see a mix. Many events are now held in a room and streamed online at the same time, so people can choose. The skills are slightly different, though, so presenters will need to learn how to engage both audiences.",
        why: "The answers compare both formats and make careful predictions. 'Save travel time', 'read the audience's reactions', 'get distracted easily', 'streamed online at the same time' and 'engage both audiences' are precise and natural.",
      },
    ],
    part3Study: {
      grammar: [
        ["'whether it's ... or'", "whether it's a formal presentation or a short update in a meeting", "Says something is true in both cases."],
        ["'even if' for contrast", "even if the subject itself is quite dry", "Says the result is true despite a condition."],
        ["Passive with 'are held'", "Many events are now held in a room and streamed online at the same time", "Focuses on the event, not the organisers."],
      ],
      vocab: [
        ["judged", "having people form an opinion about you"],
        ["gradually", "slowly, step by step"],
        ["passionate", "having strong feelings about something"],
        ["distracted", "unable to concentrate"],
      ],
      phrases: ["from an early age", "make the biggest difference", "makes eye contact", "keeps people engaged"],
      idioms: [["read the audience's reactions", "understand how people are feeling from their faces"]],
      sentences: ["People remember a short story much better than a list of facts."],
    },
  },
];
