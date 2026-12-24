/** C2 Unit 10, "The creative mind". Original material, written to the CEFR. All people, studies and data are invented. */
import type { CourseUnit } from "../types";

export const C2_10: CourseUnit = {
  level: "C2",
  no: 10,
  code: "C2-10",
  title: "The creative mind",
  theme: "Creativity",
  topic: "language",
  ielts: "C2 Proficiency Writing: essay and article; C2 Proficiency Speaking: long turn and collaborative task; C2 Proficiency Reading Part 7: multiple matching; C2 Proficiency Listening Parts 2 and 3",
  goals: [
    "read a long article on the psychology of creativity and separate evidence from popular myth",
    "use spoken discourse markers (actually, mind you, if anything, or rather, come to think of it) precisely and naturally",
    "follow a university seminar and identify each speaker's view and how it changes",
    "pause at chunk boundaries and give discourse markers their natural intonation",
    "discuss what helps creativity with a partner, then give a two-minute talk on a question card and extended answers in the discussion (C2 Proficiency Speaking)",
    "write a C2 Proficiency essay that evaluates two texts on creativity and education, and an article about a time a limit led to a better idea",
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
      "Consider the familiar story of the sudden insight. Dr Rachel Wilson, a cognitive psychologist in Huế, has spent a decade studying what she calls \"the quiet before the idea\". In one experiment, 180 university students worked on a difficult design problem for twenty minutes and were then divided into three groups: one kept working, one switched to a demanding memory task, and one switched to an undemanding task such as sorting coloured cards. When all three groups returned to the problem, those who had done the undemanding task produced 40% more workable solutions than those who had never stopped, and clearly outperformed the memory-task group as well. \"People assume the break is empty time,\" Dr Bennett told me. \"Actually, it isn't. The mind keeps working on the problem, but more loosely, and loose connections are exactly what you need.\"",
      "This period of incubation seems to work best when attention is allowed to drift. Mind-wandering, long treated as a failure of concentration, may in fact be one of the conditions for insight, provided that the person has already invested serious effort in the problem. The qualification matters. A break taken before any real work has been done produces nothing; incubation acts on material that is already there. In other words, the lightning bolt is real, but it strikes only where the ground has been prepared. Dr Bennett's own advice is disarmingly simple: struggle with a problem for long enough to care about it, and then go for a walk.",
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
        title: "Reading skills: Matching headings",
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
        kind: "match",
        title: "C2 Proficiency Reading Part 7: Multiple matching",
        instruction: "For questions 1–9, choose from the paragraphs (A–I). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H", "Paragraph I"],
        items: [
          {
            q: "In which paragraph does the writer describe a popular image of how ideas arrive?",
            answer: 0,
          },
          {
            q: "define what makes a product creative?",
            answer: 1,
          },
          {
            q: "describe an experiment with university students?",
            answer: 2,
          },
          {
            q: "suggest that letting the mind wander may help produce insights?",
            answer: 3,
          },
          {
            q: "argue that limits can encourage invention?",
            answer: 4,
          },
          {
            q: "describe breakthroughs as the result of many people working together?",
            answer: 5,
          },
          {
            q: "compare people motivated by interest with those motivated by reward?",
            answer: 6,
          },
          {
            q: "consider what the research means for schools?",
            answer: 7,
          },
          {
            q: "admit that people are not all equally capable?",
            answer: 8,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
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
      ["serendipity", "noun (uncountable)", "the luck of finding something valuable without looking for it", "By pure serendipity, Fiona found her future business partner in a library queue."],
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
      "The article quotes two people speaking. Find what they say: \"Actually, it isn't.\" (Dr Bennett, paragraph C) and \"Mind you, a blank page with three rules on it is a puzzle\" (a designer, paragraph E). What job does each opening word do? Then read the seminar script in the listening section and underline every marker that starts a turn or a clause. Which ones correct, which ones concede, and which ones reformulate?",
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
      { wrong: "Firstly, art lessons are enjoyable. Secondly, moreover, they reduce stress.", right: "Well, for one thing, art lessons are enjoyable, and on top of that, they help to reduce stress.", why: "Written connectors (firstly, moreover, furthermore) sound memorised in the Speaking discussion. Examiners reward markers that sound like real conversation." },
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
        title: "D. Speaking: the discussion at C2 level",
        instruction: "Answer each discussion question in four or five sentences. Use at least two discourse markers from this unit. Then compare your answer with the model answer.",
        items: [
          { q: "Do you think schools in your country do enough to encourage creativity?", answer: "Well, I'd say they're getting better, but there's still some way to go. I mean, most of the timetable is built around exams, and exams tend to reward the single correct answer rather than an interesting wrong one. That said, I've noticed a lot of schools setting project work now, which is a step in the right direction. If anything, I think the bigger obstacle is marking: as long as neatness and accuracy carry most of the marks, students will quite sensibly avoid taking risks." },
          { q: "Some people say technology makes us less creative because it does the thinking for us. What's your view?", answer: "Actually, I'd see it almost the other way round. Technology takes over a lot of routine work, which in theory frees up time for the creative part. Mind you, it depends entirely on how people use it. If you ask an app for an answer every time you're stuck, you never get that period of struggling with a problem, which is, come to think of it, exactly where most good ideas come from. So it's less the tool itself than the habits we build around it." },
        ],
      },
    ],
  },

  listening: {
    title: "Seminar: can creativity be taught?",
    context: "You will hear a university seminar in Hà Nội. A tutor, Dr Cole, discusses the week's reading on creativity with two students, Lily and Marcus.",
    speakers: {
      "Dr Cole": "female, British, university tutor, friendly but probing",
      Lily: "female, Vietnamese, second-year education student, thoughtful and articulate",
      Marcus: "male, Irish, second-year psychology student, lively and direct",
    },
    script: [
      ["Dr Cole", "Right, let's get started. This week's reading was the article on incubation and constraints, and I'd like us to focus on one question: can creativity actually be taught, or only encouraged? Lily, would you like to start us off?"],
      ["Lily", "Sure. Well, my first reaction was that it can't be taught, not in the way you'd teach grammar or chemistry. But the more I thought about it, the less sure I was. I mean, the article doesn't really describe creativity as a talent at all. It describes habits: generating lots of ideas, taking breaks at the right moment, borrowing from other fields. And habits can be taught, surely."],
      ["Marcus", "Can I come in there? I'd agree up to a point, but I think there's a difference between teaching the habits and teaching the thing itself. You can teach someone to come up with fifty ideas. That doesn't mean any of them will be any good."],
      ["Lily", "No, that's fair. Although, to be honest, nobody can teach you to have a good idea in chemistry either. They teach you the method, and the rest comes with practice."],
      ["Dr Cole", "That's an interesting parallel. Marcus, does that change your view?"],
      ["Marcus", "Partly. Actually, if anything, it makes me think the real problem is assessment rather than teaching. When I was at school, we had one art lesson a week, and the marks were mostly for neatness. Any risk you took was a risk to your grade. So, in a sense, school didn't just fail to teach creativity; it actively discouraged it."],
      ["Dr Cole", "That links nicely to the point in the article about rewards being held out in advance. A good mark, after all, works in much the same way as a prize."],
      ["Lily", "Exactly. And, as it happens, my younger sister's school in Hà Nội is trying something different. They set what they call open problems every Friday. Last month the problem was to design a way of reducing noise in the school canteen, with a budget of two hundred thousand đồng."],
      ["Marcus", "Two hundred thousand? That's next to nothing."],
      ["Lily", "That's rather the point. Mind you, she was furious at first. But her group ended up hanging egg boxes from the ceiling, and apparently it worked quite well. What struck me was that the students who did best weren't the ones who usually get the top marks."],
      ["Dr Cole", "Which is exactly what the article would predict. Let me push you both a little, though. If creativity can be taught, how would we know? What would we measure?"],
      ["Marcus", "Hmm, that's a tough one. I suppose you could count the number of ideas, but that measures quantity, not quality. Or, rather, it measures divergent thinking and ignores the convergent side completely."],
      ["Lily", "You could use independent judges, like the design study did. Get people who don't know the students to rate the work for originality and usefulness."],
      ["Dr Cole", "Good. And what's the weakness of that?"],
      ["Lily", "Well, judges have their own taste, don't they? Something really original might just look strange to them at first."],
      ["Marcus", "Come to think of it, that's true of a lot of famous work. Half of it wasn't recognised as creative until years later."],
      ["Dr Cole", "So, to sum up where we've got to: the habits can be taught, the outcome can't be guaranteed, and measuring it is genuinely difficult. For next week, I'd like each of you to design a short creativity task for a class of fifteen-year-olds, along with a way of assessing it that doesn't simply reward neatness. Keep it to one page."],
      ["Marcus", "One page. Another constraint."],
      ["Dr Cole", "Exactly. Think of it as research."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "What was Lily's first reaction to the seminar question?", options: ["Creativity cannot be taught in the same way as an academic subject.", "Creativity depends mainly on natural talent.", "Creativity is best developed through science lessons.", "Creativity is impossible to define."], answer: 0 },
          { q: "What does Marcus say about the way his school treated art?", options: ["It gave art too little time in the timetable.", "Its marking discouraged students from taking risks.", "It taught creative habits well but assessed them badly.", "It gave students too much freedom."], answer: 1 },
          { q: "What struck Lily most about the open problems at her sister's school?", options: ["how small the budget was", "how quickly her sister came to enjoy them", "that the most successful students were not the usual high achievers", "that teachers had designed the problems themselves"], answer: 2 },
          { q: "What weakness of using independent judges do the students identify?", options: ["Judges may not recognise work that is very original.", "Judges are too expensive for most schools.", "Judges usually know the students personally.", "Judges take too long to reach a decision."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "At Marcus's school, art marks were given mostly for [[neatness]].",
          "At Lily's sister's school, open problems are set every [[Friday]].",
          "Last month's problem was to reduce noise in the school [[canteen]].",
          "Each team had a budget of [[200,000|two hundred thousand]] đồng.",
          "Next week, the students must design a creativity task for [[fifteen-year-olds|15-year-olds]].",
          "The task should be no longer than one [[page]].",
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
    exam: "C2 Proficiency",
    part1: [
      "Do you think of yourself as a creative person?",
      "What creative activities did you enjoy as a child?",
      "Is it easier to come up with ideas alone or with other people?",
      "Where do you usually get your best ideas?",
    ],
    pictures: [
      "A child is building an unusual structure out of cardboard boxes and tape on a living-room floor.",
      "A team of engineers are sketching ideas on a glass wall covered with sticky notes.",
      "An elderly calligrapher is practising the same character again and again on rice paper.",
      "A young musician is recording a song alone in a small bedroom studio at night.",
      "A class of students are sitting in rows, copying notes from the board.",
    ],
    collab: {
      first: "What kind of thinking does each activity encourage?",
      task: "Now look at all the pictures. Imagine that an education magazine is publishing a special issue called “Where do ideas come from?”, and these pictures show possible articles.",
      question: "Talk together about what each picture suggests about the conditions that help or hinder creativity.",
      decide: "decide which picture would make the most striking cover for the issue.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "Can creativity be taught?",
      ideas: ["natural talent", "practice and skill", "the role of schools"],
      partner: "Do schools in your country encourage creativity?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "Well, that's an interesting one, because the answer depends a great deal on what we mean by creativity. If we mean the rare genius who transforms an entire field, then probably not. But if we mean the everyday ability to come up with useful, original ideas, I'd say it can certainly be developed, if not taught in the narrow sense.\n\nNatural talent obviously plays a part. Some people seem to make unexpected connections almost effortlessly. Mind you, when you look closely at people we call naturally creative, you usually find years of intense practice behind what looks like spontaneous inspiration.\n\nThat brings me to skill. Paradoxically, creativity often depends on mastering conventions first. The calligrapher in the picture, for instance, has probably copied the same characters thousands of times, and only then can she break the rules in a way that's interesting rather than simply careless. So, if anything, creativity and discipline aren't opposites; one tends to grow out of the other.\n\nAs for schools, I think they can do a great deal, though not by adding a lesson called “creativity” to the timetable. What helps is giving students open-ended problems, tolerating wrong answers and allowing time for ideas to develop. That said, schools are under enormous pressure to produce exam results, and exams generally reward the single correct answer, which pulls in exactly the opposite direction.\n\nSo, come to think of it, the real question may not be whether creativity can be taught, but whether our education systems are willing to make room for it.",
    },
    part4: [
      "Do you think schools in your country do enough to encourage creativity?",
      "Some people say technology makes us less creative because it does the thinking for us. What's your view?",
      "Is creativity more important in some jobs than in others, or is it valuable in every kind of work?",
    ],
    phrases: [
      "Well, that's an interesting one, because …",
      "if not … in the narrow sense",
      "Mind you, …",
      "Paradoxically, …",
      "So, if anything, …",
      "That said, …",
      "Come to think of it, …",
      "Wouldn't you agree that …?",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C2 Proficiency Part 1 (essay)",
        task: 2,
        prompt: "Read the two texts below on creativity and education.",
        texts: [
          {
            title: "Born, not made",
            text: "Every teacher has met the student whose ideas seem to come from nowhere, and the hardworking classmate who, however hard they try, produces only competent imitations. Creativity, like perfect pitch, appears to be largely a gift. Schools can supply knowledge and technique, but they cannot manufacture originality, and attempts to do so often result in timetabled 'creative' activities that are anything but. It would be more honest, and more useful, for schools to concentrate on what can genuinely be taught, and to recognise and support the talented few when they appear.",
          },
          {
            title: "A capacity in everyone",
            text: "Research on creativity increasingly suggests that it is less a mysterious gift than a set of habits: asking unusual questions, tolerating uncertainty, combining ideas from different fields and persisting through failure. These habits can be encouraged or suppressed. Education systems that reward only correct answers and punish mistakes tend to suppress them. Where students are given open-ended problems, time to experiment and permission to fail, creative thinking develops in a far wider range of people than the label 'talented' would suggest.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "Gift or habit?", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["talent like perfect pitch; tokenistic activities; teach technique", "honest about limits; anecdote, not evidence"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["habits; suppressed by right-answer systems; open problems", "evidence-based; perhaps optimistic"] },
          { role: "Own view", idea: "Both, in different proportions", develop: ["develop the habits in all, stretch the gifted"] },
        ],
        model:
          "Whether creativity is an innate gift or a capacity that education can develop is a long-standing question, and the two texts offer sharply contrasting answers.\n\nThe first writer regards creativity as essentially inborn, comparing it to perfect pitch and drawing on the familiar contrast between the naturally inventive student and the diligent one who merely imitates. Schools, it is argued, can transmit knowledge and technique but not originality, and their efforts to schedule creativity are frequently counterproductive. The text is refreshingly candid about the limits of teaching, yet its case rests almost entirely on classroom anecdote rather than evidence.\n\nThe second text, by contrast, appeals to research suggesting that creativity consists of learnable habits, such as questioning, accepting uncertainty and persevering after failure. These habits, the writer argues, are stifled by systems that reward only correct answers, but flourish when students are set open-ended tasks and allowed to make mistakes. This is the better-supported argument, though it may be somewhat optimistic about how widely such habits can be developed, and it says little about the role of talent.\n\nIn my view, both positions contain an element of truth, but in different proportions from those either writer suggests. Exceptional creative ability does seem unevenly distributed. However, the everyday creativity that most jobs and lives require is far more widespread than the first text allows, and it can certainly be encouraged or crushed by schooling. The sensible aim, then, is not to choose between nurturing the many and supporting the gifted few, but to design an education that does both.",
        trap: "Discourse markers in writing are more formal than in speech: \"by contrast\" and \"in my view\", not \"mind you\" or \"come to think of it\".",
      },
      {
        label: "Writing 2 · C2 Proficiency Part 2 (article)",
        task: 2,
        prompt:
          "A magazine for university students is publishing a series called “Thinking differently”. You have been asked to write an article about a time when a constraint, such as a lack of time, money or equipment, led you or someone you know to a more creative solution than would otherwise have been found. Your article should describe the situation, explain how the constraint helped, and consider what this suggests about creativity more generally.\n\nWrite your article.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Title and hook", idea: "No money, one week", develop: [] },
          { role: "Situation", idea: "A theatre club with no budget", develop: [] },
          { role: "How the constraint helped", idea: "Shadows instead of sets", develop: ["audience reaction"] },
          { role: "General point", idea: "Limits focus the mind; incubation", develop: [] },
        ],
        model:
          "The play that had no set\n\nThree weeks before our university theatre club's end-of-year production, we discovered that the budget we had been promised had disappeared. There was no money for scenery, costumes or lighting, and the play we had chosen was set in five different locations, including a ship in a storm. Cancelling seemed the only sensible option.\n\nInstead, someone suggested, half as a joke, that we perform it entirely in shadow. We had a single old projector, a white bedsheet and a great deal of cardboard. What followed was the most intense, and most enjoyable, fortnight of rehearsals any of us could remember. A cardboard cut-out, moved slowly across the sheet, became a ship; two actors shaking the sheet itself became the storm. Because the audience could see only silhouettes, the actors had to communicate through movement and voice alone, and their performances became noticeably sharper.\n\nOn the night, the audience was spellbound. Several people told us afterwards that it was the most original production the club had staged in years, which was rather ironic, given that it had been born out of a financial disaster.\n\nLooking back, I don't think we were suddenly more talented than usual. What changed was that the constraint made the obvious solutions impossible. With money, we would simply have built a ship, as every previous production had done. Without it, we were forced to ask what a ship actually needed to do on stage, and that question led somewhere far more interesting.\n\nThis seems to me to say something about creativity in general. We tend to imagine that ideas need freedom and resources, and up to a point they do. But a limit can focus the mind in a way that unlimited choice rarely does. Sometimes the most useful thing a creative team can be given is not more, but less.",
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
      "Looking back, I don't think we were suddenly more talented than usual.",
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
    "Đừng dịch \"mặt khác\" thành \"on the other hand\" khi bạn chỉ muốn thêm ý: \"on the other hand\" luôn dùng để đối lập. Khi luyện phần thảo luận (Speaking Part 3), hãy ghi âm câu trả lời, nghe lại và đếm: bao nhiêu lần \"er/um\", bao nhiêu từ nối viết (firstly, moreover)? Thay chúng bằng well, I mean, mind you, if anything, come to think of it, và ngắt hơi sau những từ này thay vì giữa cụm từ.",
};
