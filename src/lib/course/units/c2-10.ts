/** C2 Unit 10, "The creative mind". Original material, written to the CEFR. All people, studies and data are invented. */
import type { CourseUnit } from "../types";

export const C2_10: CourseUnit = {
  level: "C2",
  no: 10,
  code: "C2-10",
  title: "The creative mind",
  theme: "Creativity",
  topic: "language",
  ielts: "Speaking Part 3 at Band 9: extended, natural answers held together by discourse markers; Reading: matching headings, True / False / Not Given and sentence completion",
  goals: [
    "read a long article on the psychology of creativity and separate evidence from popular myth",
    "use spoken discourse markers (actually, mind you, if anything, or rather, come to think of it) precisely and naturally",
    "follow a university seminar and identify each speaker's view and how it changes",
    "pause at chunk boundaries and give discourse markers their natural intonation",
    "give a two-minute talk and extended Part 3 answers at Band 9",
    "write a Band 9 Task 1 report on a table with three measures and a Task 2 essay that discusses both views",
  ],

  warmup: {
    intro: "Work in pairs. Think of the most creative person you know personally, not someone famous.",
    questions: [
      "What do they actually do that makes you call them creative?",
      "Were they born that way, or did they become creative? How could you tell?",
      "Where and when do your own best ideas usually arrive: at a desk, in the shower, on a motorbike, or somewhere else?",
    ],
  },

  reading: {
    title: "The myth of the lightning bolt",
    lead: "Popular culture pictures creativity as a sudden flash granted to a gifted few. Psychology tells a slower, more ordinary and more hopeful story.",
    paras: [
      "Ask people to picture a creative breakthrough and many will describe a lightning bolt: a lone genius, often slightly eccentric, struck by an idea that arrives fully formed. The image is appealing, and it has shaped how we teach, how we hire and how we judge ourselves. Yet decades of research in psychology suggest that it is, at best, a partial truth. Creativity turns out to be less a rare gift than a set of ordinary mental processes, unevenly developed and highly sensitive to circumstance. That conclusion is good news for anyone who has ever said \"I'm just not a creative person\", and something of a challenge for schools and workplaces that have assumed otherwise.",
      "Psychologists generally define a creative product as one that is both original and useful. Originality alone is not enough: a random string of words is novel but pointless. Usefulness alone is not enough either, since a perfectly sensible solution that everyone has already thought of is hardly creative. This double requirement helps to explain why creative work tends to involve two distinct kinds of thinking. Divergent thinking generates many possible answers to an open question; convergent thinking evaluates those possibilities and narrows them down to the one that works. Most popular advice about creativity concerns the first, but the second is equally important, and people who excel at one are not necessarily strong at the other.",
      "Consider the familiar story of the sudden insight. Dr Lê Thu Trang, a cognitive psychologist in Huế, has spent a decade studying what she calls \"the quiet before the idea\". In one experiment, 180 university students worked on a difficult design problem for twenty minutes and were then divided into three groups: one kept working, one switched to a demanding memory task, and one switched to an undemanding task such as sorting coloured cards. When all three groups returned to the problem, those who had done the undemanding task produced 40% more workable solutions than those who had never stopped, and clearly outperformed the memory-task group as well. \"People assume the break is empty time,\" Dr Trang told me. \"Actually, it isn't. The mind keeps working on the problem, but more loosely, and loose connections are exactly what you need.\"",
      "This period of incubation seems to work best when attention is allowed to drift. Mind-wandering, long treated as a failure of concentration, may in fact be one of the conditions for insight, provided that the person has already invested serious effort in the problem. The qualification matters. A break taken before any real work has been done produces nothing; incubation acts on material that is already there. In other words, the lightning bolt is real, but it strikes only where the ground has been prepared. Dr Trang's own advice is disarmingly simple: struggle with a problem for long enough to care about it, and then go for a walk.",
      "A second myth concerns freedom. It is widely assumed that creative people need unlimited choice, and that rules, deadlines and scarce resources are the enemies of invention. The evidence points the other way. In a series of studies with product designers in Đà Nẵng and Singapore, teams given a strict budget and a short list of permitted materials produced designs that independent judges rated as more original than those of teams with no restrictions at all. Constraints, it seems, push people away from the first and most obvious answer. \"A blank page is terrifying,\" one designer explained. \"Mind you, a blank page with three rules on it is a puzzle, and puzzles are fun.\"",
      "Nor is creativity as solitary as the myth suggests. Historians of science and art increasingly describe important breakthroughs as the product of networks rather than individuals: people who borrowed, argued, corrected one another and combined ideas from different fields. This cross-pollination is perhaps the most reliable source of originality. A musician who studies architecture, or an engineer who reads poetry, has access to analogies that a narrow specialist simply does not. Diversity of experience, and not merely diversity of personnel, appears to be what matters. In practice, the most valuable conversations often take place between people who would not normally work together at all.",
      "Motivation also plays a central role. People who work on a problem because they find it interesting, a state psychologists call intrinsic motivation, tend to produce more original work than those who are working mainly for a reward. That is not to say that rewards are always harmful. Recognition after the event can be encouraging; it is the promise of a prize, held out in advance, that tends to narrow attention to whatever seems most likely to win it. Pressure has a similar effect. Moderate deadlines can focus the mind, but a climate of fear tends to stifle risk-taking, and creativity without risk-taking is a contradiction in terms.",
      "What does all this mean for education? If creativity were a fixed talent, the job of a school would be to identify the gifted few. If it is a set of skills and habits, the job is to nurture it in everyone. That involves teaching students to generate many ideas before judging any of them, giving them problems that have more than one correct answer and, crucially, treating failure as information rather than as evidence of inadequacy. Several secondary schools in Hà Nội have begun to set weekly \"open problems\" with no single right answer, and teachers report that the students who benefit most are often those who had previously thought of themselves as the least creative.",
      "None of this means that everyone is equally capable of producing a symphony or a scientific revolution. Knowledge, persistence and a measure of serendipity still separate the extraordinary from the merely competent. But the research does suggest that the gap between \"creative people\" and everyone else is smaller, and far more open to change, than the lightning-bolt story implies. Creativity, it turns out, is less like being struck and more like learning to tinker: patiently, playfully and in the expectation that most attempts will not work.",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction: "The text has nine paragraphs (A to I). Choose the correct heading for paragraphs B, D, E, F and G from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Limits that liberate",
          "Two kinds of thinking",
          "Why rewards always backfire",
          "Preparation comes before the flash",
          "The power of borrowed ideas",
          "Interest, prizes and pressure",
          "How to measure creativity in children",
          "The brain's creative hemisphere",
        ],
        items: [
          { para: "Paragraph B", answer: 1 },
          { para: "Paragraph D", answer: 3 },
          { para: "Paragraph E", answer: 0 },
          { para: "Paragraph F", answer: 4 },
          { para: "Paragraph G", answer: 5 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "In Dr Trang's experiment, the students who switched to a demanding memory task produced the most workable solutions.", answer: "FALSE" },
          { q: "Every student in Dr Trang's experiment worked on the design problem before any break began.", answer: "TRUE" },
          { q: "The designers in Đà Nẵng and Singapore said they preferred working without restrictions.", answer: "NOT GIVEN" },
          { q: "The open problems used in some Hà Nội schools have raised students' exam results.", answer: "NOT GIVEN" },
          { q: "A reward promised in advance tends to widen the range of ideas people consider.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Psychologists say that a creative product must be both original and [[useful]].",
          "Students who did an undemanding task during the break produced [[40%]] more workable solutions.",
          "The writer considers [[cross-pollination]] to be perhaps the most reliable source of originality.",
          "Schools should treat failure as [[information]] rather than as evidence of inadequacy.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["eccentric", "adj", "unusual and slightly strange in behaviour or ideas", "Our eccentric physics teacher used to explain gravity by dropping his shoes."],
      ["originality", "noun (uncountable)", "the quality of being new and different from what already exists", "The judges praised the originality of her poster design."],
      ["divergent thinking", "noun phrase", "thinking that produces many different possible answers to one question", "Listing fifty uses for a plastic bottle is a classic test of divergent thinking."],
      ["convergent thinking", "noun phrase", "thinking that compares options and narrows them down to the best one", "Choosing the final design from twenty sketches calls for convergent thinking."],
      ["insight", "noun", "a sudden, clear understanding of a problem or situation", "The insight came to him while he was waiting for the ferry to Cát Bà."],
      ["incubation", "noun (uncountable)", "a period when an idea develops in the mind without conscious effort", "After a week of incubation, the solution to the layout problem seemed obvious."],
      ["mind-wandering", "noun (uncountable)", "letting your thoughts drift away from the task in front of you", "A little mind-wandering on a long bus journey can be surprisingly productive."],
      ["constraint", "noun", "a limit or rule that restricts what you can do", "Working within tight constraints of time and money made the team more inventive."],
      ["cross-pollination", "noun (uncountable)", "the exchange of ideas between different fields or groups (figurative)", "The festival encourages cross-pollination between musicians and visual artists."],
      ["intrinsic motivation", "noun phrase", "the wish to do something because it is interesting or satisfying in itself", "Students with strong intrinsic motivation keep practising even when there is no test."],
      ["stifle", "verb", "stop something from developing or being expressed", "Too many rules can stifle a young team's enthusiasm."],
      ["nurture", "verb", "help something to grow and develop over time", "A good mentor nurtures talent without trying to control it."],
      ["serendipity", "noun (uncountable)", "the luck of finding something valuable without looking for it", "By pure serendipity, Phương found her future business partner in a library queue."],
      ["tinker", "verb", "make small changes to something to try to improve or fix it", "He spent the weekend tinkering with an old radio until it worked again."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Strict, unexplained rules can [[stifle]] creativity in the classroom.",
          "The museum was founded to [[nurture]] young artists from the northern provinces.",
          "Brainstorming without judging is a way of practising [[divergent thinking]].",
          "She has always loved [[tinkering]] with old bicycles in her garage.",
          "Meeting the gallery owner at a friend's wedding was pure [[serendipity]].",
          "The budget was a real [[constraint]], but it forced us to be more inventive.",
        ],
      },
    ],
  },

  grammar: {
    title: "Discourse markers in speech",
    notice:
      "The article quotes two people speaking. Find what they say: \"Actually, it isn't.\" (Dr Trang, paragraph C) and \"Mind you, a blank page with three rules on it is a puzzle\" (a designer, paragraph E). What job does each opening word do? Then read the seminar script in the listening section and underline every marker that starts a turn or a clause. Which ones correct, which ones concede, and which ones reformulate?",
    rules: [
      ["Correcting or contradicting: actually, in fact, if anything", "Actually, it isn't.", "actually corrects an assumption (it does NOT mean \"at present\"); if anything introduces a point that goes further in the opposite direction from what was expected."],
      ["Conceding, then qualifying: mind you, that said, to be fair", "Mind you, a blank page with three rules on it is a puzzle", "Adds a point that limits or balances what you have just said. mind you is informal; that said and having said that are neutral."],
      ["Reformulating: I mean, or rather, in other words", "I mean, the article doesn't really describe creativity as a talent at all.", "Rephrases or sharpens your own point. or rather corrects yourself precisely; I mean expands or explains."],
      ["Noticing something new: as it happens, come to think of it", "And, as it happens, my younger sister's school in Hà Nội is trying something different.", "as it happens introduces a relevant fact, often by coincidence; come to think of it shows an idea forming as you speak."],
      ["Managing the turn: well, so, anyway, to sum up", "So, to sum up where we've got to", "well buys time or softens disagreement; so and to sum up draw threads together; anyway returns to the main point after a digression."],
    ],
    signals: {
      head: ["Function", "Markers", "Typical position"],
      rows: [
        ["buying time", "well, let me think, that's a tough one", "start of a turn"],
        ["correcting", "actually, in fact, if anything", "start of a clause"],
        ["conceding", "mind you, that said, to be fair", "before a qualifying point"],
        ["reformulating", "I mean, or rather, in other words", "after a first attempt"],
        ["returning or summing up", "anyway, so, to sum up", "after a digression; at the end"],
      ],
    },
    trap: [
      { wrong: "Creativity helps us at work. On the other hand, it makes daily life more enjoyable.", right: "Creativity helps us at work, and, on top of that, it makes daily life more enjoyable.", why: "\"mặt khác\" in Vietnamese can add a point, but on the other hand in English always introduces a contrast. For addition, use on top of that, what's more or besides." },
      { wrong: "Actually, many young people in Vietnam are learning to code.", right: "These days, many young people in Vietnam are learning to code.", why: "actually means \"in fact\" and usually corrects an expectation. For \"hiện nay\", use these days, currently or at the moment." },
      { wrong: "Firstly, art lessons are enjoyable. Secondly, moreover, they reduce stress.", right: "Well, for one thing, art lessons are enjoyable, and on top of that, they help to reduce stress.", why: "Written connectors (firstly, moreover, furthermore) sound memorised in Speaking Part 3. Examiners reward markers that sound like real conversation." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best marker",
        instruction: "Choose the discourse marker that fits the meaning best.",
        items: [
          { q: "I expected the workshop to be dull. ___, it was the best session of the week.", options: ["Actually", "Mind you", "Anyway"], answer: 0 },
          { q: "The new office is beautiful. ___, it's a long way from the metro station.", options: ["If anything", "Mind you", "In other words"], answer: 1 },
          { q: "Strict deadlines don't kill creativity. ___, they can sharpen it.", options: ["Come to think of it", "Anyway", "If anything"], answer: 2 },
          { q: "We spent ages discussing the budget. ___, where was I? Oh yes, the design.", options: ["Anyway", "Or rather", "Mind you"], answer: 0 },
          { q: "There were about fifty people there, ___ forty-five, if you don't count the staff.", options: ["if anything", "or rather", "that said"], answer: 1 },
          { q: "I've never thought of myself as creative. ___, I did write songs as a teenager.", options: ["In other words", "If anything", "Come to think of it"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the marker",
        instruction: "Write ONE word to complete each discourse marker.",
        items: [
          "[[Come]] to think of it, I've never seen her lose her temper.",
          "It wasn't cheap. That [[said]], it was worth every đồng.",
          "The class was quite small, or [[rather]], it felt small because half the students were missing.",
          "Nobody, as it [[happens]], had read the instructions before the exam.",
          "I'm not against exams. I [[mean]], they have their place, but they shouldn't be the only measure.",
        ],
      },
      {
        kind: "open",
        title: "C. Make it sound natural",
        instruction: "Each sentence misuses a marker or sounds like written English. Rewrite it as a fluent speaker would say it.",
        items: [
          { q: "Creativity is useful at work. On the other hand, it helps us solve problems at home.", answer: "Creativity is useful at work, and, what's more, it helps us solve problems at home." },
          { q: "Actually, more and more students in Hà Nội are taking design courses. (meaning: nowadays)", answer: "These days, more and more students in Hà Nội are taking design courses." },
          { q: "Mind you, I completely agree with you.", answer: "I completely agree with you. Mind you, it probably depends on the age of the students. (mind you introduces a qualification, not agreement)" },
          { q: "Firstly, I think teamwork is important. Secondly, furthermore, it saves time.", answer: "Well, I think teamwork matters for a couple of reasons. For one thing, it brings in more ideas, and on top of that, it often saves time." },
        ],
      },
      {
        kind: "open",
        title: "D. Speaking Part 3 at Band 9",
        instruction: "Answer each Part 3 question in four or five sentences. Use at least two discourse markers from this unit. Then compare your answer with the Band 9 model.",
        items: [
          { q: "Do you think schools in your country do enough to encourage creativity?", answer: "Well, I'd say they're getting better, but there's still some way to go. I mean, most of the timetable is built around exams, and exams tend to reward the single correct answer rather than an interesting wrong one. That said, I've noticed a lot of schools setting project work now, which is a step in the right direction. If anything, I think the bigger obstacle is marking: as long as neatness and accuracy carry most of the marks, students will quite sensibly avoid taking risks." },
          { q: "Some people say technology makes us less creative because it does the thinking for us. What's your view?", answer: "Actually, I'd see it almost the other way round. Technology takes over a lot of routine work, which in theory frees up time for the creative part. Mind you, it depends entirely on how people use it. If you ask an app for an answer every time you're stuck, you never get that period of struggling with a problem, which is, come to think of it, exactly where most good ideas come from. So it's less the tool itself than the habits we build around it." },
        ],
      },
    ],
  },

  listening: {
    title: "Seminar: can creativity be taught?",
    context: "You will hear a university seminar in Hà Nội. A tutor, Dr Cole, discusses the week's reading on creativity with two students, Linh and Marcus.",
    speakers: {
      "Dr Cole": "female, British, university tutor, friendly but probing",
      Linh: "female, Vietnamese, second-year education student, thoughtful and articulate",
      Marcus: "male, Irish, second-year psychology student, lively and direct",
    },
    script: [
      ["Dr Cole", "Right, let's get started. This week's reading was the article on incubation and constraints, and I'd like us to focus on one question: can creativity actually be taught, or only encouraged? Linh, would you like to start us off?"],
      ["Linh", "Sure. Well, my first reaction was that it can't be taught, not in the way you'd teach grammar or chemistry. But the more I thought about it, the less sure I was. I mean, the article doesn't really describe creativity as a talent at all. It describes habits: generating lots of ideas, taking breaks at the right moment, borrowing from other fields. And habits can be taught, surely."],
      ["Marcus", "Can I come in there? I'd agree up to a point, but I think there's a difference between teaching the habits and teaching the thing itself. You can teach someone to come up with fifty ideas. That doesn't mean any of them will be any good."],
      ["Linh", "No, that's fair. Although, to be honest, nobody can teach you to have a good idea in chemistry either. They teach you the method, and the rest comes with practice."],
      ["Dr Cole", "That's an interesting parallel. Marcus, does that change your view?"],
      ["Marcus", "Partly. Actually, if anything, it makes me think the real problem is assessment rather than teaching. When I was at school, we had one art lesson a week, and the marks were mostly for neatness. Any risk you took was a risk to your grade. So, in a sense, school didn't just fail to teach creativity; it actively discouraged it."],
      ["Dr Cole", "That links nicely to the point in the article about rewards being held out in advance. A good mark, after all, works in much the same way as a prize."],
      ["Linh", "Exactly. And, as it happens, my younger sister's school in Hà Nội is trying something different. They set what they call open problems every Friday. Last month the problem was to design a way of reducing noise in the school canteen, with a budget of two hundred thousand đồng."],
      ["Marcus", "Two hundred thousand? That's next to nothing."],
      ["Linh", "That's rather the point. Mind you, she was furious at first. But her group ended up hanging egg boxes from the ceiling, and apparently it worked quite well. What struck me was that the students who did best weren't the ones who usually get the top marks."],
      ["Dr Cole", "Which is exactly what the article would predict. Let me push you both a little, though. If creativity can be taught, how would we know? What would we measure?"],
      ["Marcus", "Hmm, that's a tough one. I suppose you could count the number of ideas, but that measures quantity, not quality. Or, rather, it measures divergent thinking and ignores the convergent side completely."],
      ["Linh", "You could use independent judges, like the design study did. Get people who don't know the students to rate the work for originality and usefulness."],
      ["Dr Cole", "Good. And what's the weakness of that?"],
      ["Linh", "Well, judges have their own taste, don't they? Something really original might just look strange to them at first."],
      ["Marcus", "Come to think of it, that's true of a lot of famous work. Half of it wasn't recognised as creative until years later."],
      ["Dr Cole", "So, to sum up where we've got to: the habits can be taught, the outcome can't be guaranteed, and measuring it is genuinely difficult. For next week, I'd like each of you to design a short creativity task for a class of fifteen-year-olds, along with a way of assessing it that doesn't simply reward neatness. Keep it to one page."],
      ["Marcus", "One page. Another constraint."],
      ["Dr Cole", "Exactly. Think of it as research."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Section 3: Multiple choice",
        instruction: "Choose the correct answer, A, B or C.",
        items: [
          { q: "What was Linh's first reaction to the seminar question?", options: ["Creativity cannot be taught in the same way as an academic subject.", "Creativity depends mainly on natural talent.", "Creativity is best developed through science lessons."], answer: 0 },
          { q: "What does Marcus say about the way his school treated art?", options: ["It gave art too little time in the timetable.", "Its marking discouraged students from taking risks.", "It taught creative habits well but assessed them badly."], answer: 1 },
          { q: "What struck Linh most about the open problems at her sister's school?", options: ["how small the budget was", "how quickly her sister came to enjoy them", "that the most successful students were not the usual high achievers"], answer: 2 },
          { q: "What weakness of using independent judges do the students identify?", options: ["Judges may not recognise work that is very original.", "Judges are too expensive for most schools.", "Judges usually know the students personally."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening Section 3: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Marcus's school: art marks given mostly for [[neatness]]",
          "Open problems at Linh's sister's school: set every [[Friday]]",
          "Last month's problem: reduce noise in the school [[canteen]]",
          "Budget: [[200,000|two hundred thousand]] đồng",
          "Next week's task: design a creativity task for [[fifteen-year-olds|15-year-olds]]",
          "Length of the task: one [[page]]",
        ],
      },
    ],
  },

  pron: {
    title: "Natural fluency devices: pausing and marker intonation",
    explain: [
      "Fluent speakers pause at the edges of meaningful chunks: after a discourse marker, or before a new clause. A pause after \"Well,\" or \"Mind you,\" sounds natural; a pause between \"the\" and \"article\" sounds like searching for a word.",
      "Discourse markers carry their own intonation. Well often has a fall-rise when you are about to disagree politely; actually falls and then rises when it corrects someone; mind you and that said usually fall, signalling a concession before a new point.",
      "Fillers such as \"I mean\" and \"let me think\" are fine in moderation, but \"er\" or \"um\" every few words lowers your Fluency score. A short silent pause, or a marker that does real work, is always better.",
    ],
    drill: [
      "Well, / that's an interesting question.",
      "Actually, / I'd see it the other way round.",
      "Mind you, / a blank page with three rules on it / is a puzzle.",
      "I mean, / habits can be taught, / surely.",
      "If anything, / it makes me think / the real problem is assessment.",
      "Come to think of it, / that's true of a lot of famous work.",
      "So, / to sum up where we've got to, / the habits can be taught.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where would a fluent speaker pause?",
        instruction: "Read each version aloud. Choose the one with the most natural pauses (/).",
        items: [
          { q: "Version with the most natural pauses:", options: ["Well, / I suppose it depends on the child.", "Well I suppose / it depends on the / child.", "Well I / suppose it depends on the child."], answer: 0 },
          { q: "Version with the most natural pauses:", options: ["To be honest, I'd / disagree with that.", "To be honest, / I'd disagree with that.", "To be / honest, I'd disagree with that."], answer: 1 },
          { q: "Version with the most natural pauses:", options: ["Mind / you, it was / cheap.", "Mind you it / was cheap.", "Mind you, / it was cheap."], answer: 2 },
          { q: "Version with the most natural pauses:", options: ["Come to / think of it, that's true.", "Come to think of it, / that's true.", "Come to think / of it, that's true."], answer: 1 },
          { q: "Version with the most natural pauses:", options: ["If anything, / schools discourage risk.", "If / anything schools / discourage risk.", "If anything schools discourage / risk."], answer: 0 },
          { q: "Version with the most natural pauses:", options: ["The students who / did best weren't / the top students.", "The students / who did best weren't the / top students.", "The students who did best / weren't the top students."], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you think of yourself as a creative person?",
      "What creative activities did you enjoy as a child?",
      "Is it easier to come up with ideas alone or with other people?",
      "Where do you usually get your best ideas?",
    ],
    card: {
      cue: "Describe a time when you found a creative solution to a problem.",
      points: ["what the problem was", "how you approached it", "who, if anyone, helped you"],
      explain: "and explain why you think the solution worked.",
    },
    notes: [
      "2nd yr uni: faculty English club",
      "attendance 40 → about 12; zero budget",
      "asked ex-members: felt like another class",
      "new format: bring a real problem; Khoa's 10-min 'swap'",
      "2 months: 30-odd regulars; ownership; constraint helped",
    ],
    model: {
      band: "Band 9",
      text:
        "Well, the example that springs to mind is from my second year at university, when I was running the English club in my faculty. When I took it over, attendance had dropped from around forty people a week to barely a dozen, and we had, quite literally, no budget at all, so the obvious solutions, like inviting guest speakers or offering snacks, were out of the question.\n\nInitially, I did what I suppose most people would do: I put up more posters and sent more messages. And, unsurprisingly, it made no difference whatsoever. So I stepped back and actually asked the people who'd stopped coming why they'd stopped. What came out of it, rather to my surprise, wasn't that the club was boring; it was that it felt like another class. Someone stood at the front and chose a topic, and everyone else was expected to talk about it.\n\nSo we turned the format on its head. Instead of a topic, every member had to bring a real problem they needed English for, a job application, say, or an email to a professor abroad, and we'd work on those in small groups. A friend of mine, Khoa, came up with the idea of a ten-minute \"swap\" at the end, where you'd explain somebody else's problem to the whole room. Mind you, people were quite nervous about that at first.\n\nWithin about two months, we were back up to thirty-odd regulars. Why did it work? Essentially, I think, because it gave people ownership. The club stopped being something that was done to them and became something they shaped themselves. And, if anything, the lack of money helped, because it forced us to rethink the format rather than just throw resources at it. In hindsight, the constraint was the best thing that could have happened to us.",
    },
    part3: [
      "Do you think schools in your country do enough to encourage creativity?",
      "Some people say technology makes us less creative because it does the thinking for us. What's your view?",
      "Is creativity more important in some jobs than in others, or is it valuable in every kind of work?",
    ],
    phrases: [
      "Well, that's an interesting one, because …",
      "If anything, …",
      "Mind you, …",
      "That said, …",
      "Come to think of it, …",
      "What came out of it, rather to my surprise, was …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table with three measures)",
        task: 1,
        prompt:
          "The table below shows three measures of creativity at work in five sectors in Northvale, a medium-sized city, in 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Creativity at work by sector, Northvale, 2025",
          head: ["Sector", "Employees with regular time for creative thinking (%)", "Employees who proposed an idea that was adopted (%)", "Average days of creativity training per year"],
          rows: [
            ["Advertising and design", "71", "46", "4.5"],
            ["Software", "58", "39", "3"],
            ["Education", "34", "22", "1.5"],
            ["Manufacturing", "23", "18", "1"],
            ["Retail", "15", "7", "0.5"],
          ],
        },
        target: "170–200 words (Band 9: group the data; do not list every number)",
        plan: [
          { role: "Intro", idea: "Paraphrase: five sectors, three measures", develop: ["time for creative thinking; ideas adopted; training days"] },
          { role: "Overview", idea: "The pattern across all three measures", develop: ["same ranking on every measure: advertising top, retail bottom", "time always higher than ideas adopted"] },
          { role: "Body 1", idea: "The two leading sectors", develop: ["advertising and design: 71%, 46%, 4.5 days", "software: 58%, 39%, 3 days"] },
          { role: "Body 2", idea: "The middle and the bottom", develop: ["education: 34%, 22%", "manufacturing: smallest gap (23% vs 18%)", "retail: 15%, a mere 7%, half a day"] },
        ],
        model:
          "The table compares five sectors in Northvale in 2025 on three indicators of workplace creativity: the proportion of employees with regular time for creative thinking, the proportion who had proposed an idea that was adopted, and the average number of days of creativity training per year.\n\nOverall, the sectors ranked in exactly the same order on all three measures, with advertising and design at the top and retail at the bottom. In every sector, more employees had time for creative thinking than had seen an idea adopted.\n\nAdvertising and design led by a considerable margin. Almost three quarters of its staff (71%) had regular creative time and 46% had had an idea adopted, supported by 4.5 days of training a year. Software followed, at 58%, 39% and 3 days respectively.\n\nEducation occupied the middle position, with roughly a third of staff (34%) having creative time and 22% proposing a successful idea. Manufacturing showed the narrowest gap between the two percentages, at 23% and 18%. Retail trailed far behind: only 15% of its employees had time for creative thinking, a mere 7% had had an idea adopted, and training averaged just half a day.",
        trap: "With three measures and five rows, the temptation is to report all fifteen numbers in order. A Band 9 answer finds the pattern that links them (the same ranking every time; time always higher than adopted ideas) and uses the numbers only to support it.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (discuss both views and give your opinion)",
        task: 2,
        prompt:
          "Some people believe that creativity is an inborn talent that cannot be taught. Others argue that schools can and should develop creativity in every student. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–330 words",
        plan: [
          { role: "Introduction", idea: "Why the question matters; your position", develop: ["the answer decides whether schools try at all", "partly innate, but schools can and should cultivate it"] },
          { role: "Body 1", idea: "The case for an inborn talent", develop: ["striking differences between children", "teaching reduces creativity to techniques"] },
          { role: "Body 2", idea: "The case for teaching it", develop: ["a cluster of habits, not one gift", "assessment teaches students to avoid risk"] },
          { role: "Body 3 and conclusion", idea: "Your view, which absorbs part of the first", develop: ["ability varies, as in maths, but we still teach maths", "open problems; assess originality; failure as learning"] },
        ],
        model:
          "Whether creativity is a gift or a skill is a question with practical consequences, since the answer determines whether schools should try to develop it at all. While there is some truth in the view that creative ability is partly innate, I am persuaded that schools can, and should, cultivate it deliberately.\n\nThose who regard creativity as inborn point to the striking differences between individuals. Some children seem to produce unusual ideas effortlessly, while others, given identical opportunities, rarely do. Proponents of this view also argue that attempts to teach creativity tend to reduce it to a set of techniques, such as brainstorming exercises, which can generate many ideas without generating good ones. On this account, the most a school can do is avoid stifling the talent that some pupils already possess.\n\nThe opposing view rests on a different understanding of what creativity is. If it is seen not as a single gift but as a cluster of habits, such as producing alternatives before judging them, combining ideas from different fields and persisting after failure, then it is no more mysterious than any other skill. Habits of this kind can be modelled, practised and improved. Moreover, the way schools assess work has a powerful influence: where marks reward neatness and the single correct answer, pupils quickly learn that taking risks is unwise.\n\nIn my view, the second position is the more convincing, although it need not deny the first entirely. Natural ability undoubtedly varies, as it does in mathematics or music, yet nobody concludes from this that mathematics should not be taught. The sensible response is to give every pupil regular open-ended problems, to assess originality as well as accuracy, and to treat unsuccessful attempts as part of learning.\n\nIn conclusion, creativity may have an innate component, but it is far from fixed, and schools are well placed to develop it.",
        trap: "Discourse markers belong in speech; an essay needs written cohesion. Do not write \"Mind you\" or \"Actually\" in Task 2. Use their written equivalents: \"That said\", \"In fact\", \"Admittedly\", \"On this account\".",
      },
    ],
  },

  study: {
    grammar: [
      ["if anything: a stronger point in the opposite direction", "Actually, if anything, it makes me think the real problem is assessment rather than teaching", "goes further than correcting: it reverses the expected conclusion"],
      ["mind you: conceding, then qualifying", "Mind you, she was furious at first", "adds a balancing point; informal and very natural in speech"],
      ["or rather: correcting yourself precisely", "Or, rather, it measures divergent thinking and ignores the convergent side completely", "replaces a rough first version with a more exact one"],
      ["come to think of it: an idea forming as you speak", "Come to think of it, that's true of a lot of famous work", "signals a new connection; good for extending Part 3 answers"],
    ],
    vocab: [
      ["divergent thinking", "producing many possible answers"],
      ["convergent thinking", "narrowing options to the best one"],
      ["incubation", "time when an idea develops without conscious effort"],
      ["constraint", "a limit that restricts what you can do"],
      ["intrinsic motivation", "doing something because it interests you"],
      ["serendipity", "lucky, unplanned discovery"],
    ],
    phrases: [
      "struck by an idea that arrives fully formed",
      "a contradiction in terms",
      "it strikes only where the ground has been prepared",
      "treating failure as information",
      "Can I come in there?",
      "I'd agree up to a point",
      "turned the format on its head",
      "throw resources at it",
    ],
    sentences: [
      "Constraints, it seems, push people away from the first and most obvious answer.",
      "Any risk you took was a risk to your grade.",
      "In hindsight, the constraint was the best thing that could have happened to us.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "The budget wasn't a problem. If [[anything]], it made us more inventive.",
        "A climate of fear tends to [[stifle]] risk-taking.",
        "I'll be there at six, or [[rather]], half past, because of the traffic.",
        "Teachers should [[nurture]] creativity in every student, not just the gifted few.",
        "The hotel was lovely. Mind [[you]], it was very expensive.",
        "After a period of [[incubation]], the answer suddenly seemed obvious.",
      ],
    },
  ],

  vnTip:
    "Đừng dịch \"mặt khác\" thành \"on the other hand\" khi bạn chỉ muốn thêm ý: \"on the other hand\" luôn dùng để đối lập. Khi luyện Speaking Part 3, hãy ghi âm câu trả lời, nghe lại và đếm: bao nhiêu lần \"er/um\", bao nhiêu từ nối viết (firstly, moreover)? Thay chúng bằng well, I mean, mind you, if anything, come to think of it, và ngắt hơi sau những từ này thay vì giữa cụm từ.",
};
