import type { Part2Card } from "../types";

export const PART2_I: Part2Card[] = [
  {
    id: "p2-outdoor-first",
    part: 2,
    topic: "activities",
    title: "An outdoor activity you tried for the first time",
    cue: "Describe an outdoor activity you did for the first time.",
    points: ["what the activity was", "where and when you did it", "who you did it with"],
    explain: "and explain how you felt about it.",
    thinking: [
      "Choose something with a clear before/during/after: nerves, the experience, the feeling afterwards.",
      "Use vivid physical details: what you saw, heard, felt in your body.",
      "Feelings can change during the story: fear → excitement → pride. Say so.",
    ],
    samples: [
      {
        approach: "Nerves → experience → pride",
        notes: ["kayaking, Ha Long Bay", "last summer, cousins", "nervous: can't swim well", "caves, lagoon, monkeys", "proud, want to go again"],
        text: `I'd like to talk about the first time I went kayaking, which was in Ha Long Bay last summer with two of my cousins.

I'll be honest: I was quite nervous before we started, because I'm not a very confident swimmer. Even with a life jacket on, the idea of sitting in a narrow plastic boat in the middle of the sea made me uneasy. The guide gave us a ten-minute lesson on the beach, showing us how to hold the paddle and how to turn, and then we were off.

For the first few minutes, I was paddling in circles while my cousins laughed at me. But once I found the rhythm, it became surprisingly easy. We paddled between huge limestone islands covered in trees, and the water was so calm and green that it looked like glass. The best part was going through a low cave, so low that we had to lean right back in our seats, and coming out into a hidden lagoon completely surrounded by cliffs. It was absolutely silent apart from birds, and we even saw a group of monkeys climbing on the rocks.

We were out for about three hours, and by the end my arms were aching. But I felt incredibly proud of myself, mainly because I'd done something I'd been afraid of. I also loved seeing the bay from the water instead of from a big tourist boat; it felt much more personal, as if we'd discovered it ourselves.

Since then, I've been kayaking twice more, and I'm planning a longer trip next year. So that nervous first morning actually started a new hobby.`,
        why: {
          fc: "A clear emotional arc (nerves, struggle, enjoyment, pride) supported by vivid detail. Transitions ('For the first few minutes', 'But once', 'The best part was', 'Since then') make the talk easy to follow.",
          lr: "Precise and descriptive: 'life jacket', 'uneasy', 'paddle', 'found the rhythm', 'limestone islands', 'hidden lagoon', 'aching', 'as if we'd discovered it ourselves'.",
          gra: "Varied structures: 'once' clauses, 'so calm and green that', 'so low that we had to', participle phrases ('covered in trees', 'completely surrounded by cliffs'), past perfect continuous ('I'd been afraid of'), present perfect for experience.",
          pr: "To imitate: honest, slightly self-mocking tone at the start, slower speech for the silent lagoon, and stress on 'inCREDibly PROUD'.",
        },
        study: {
          grammar: [
            ["'once' + past simple", "But once I found the rhythm, it became surprisingly easy", "Shows a turning point."],
            ["'so' + adjective + 'that'", "the water was so calm and green that it looked like glass", "Describes with a result."],
            ["'as if' + past perfect", "as if we'd discovered it ourselves", "Describes a feeling that isn't literally true."],
          ],
          vocab: [
            ["uneasy", "slightly worried"],
            ["paddle", "a stick with a flat end for moving a boat"],
            ["limestone", "a type of white or grey rock"],
            ["lagoon", "an area of calm sea water separated by rocks"],
            ["aching", "feeling a continuous pain"],
          ],
          phrases: ["a very confident swimmer", "found the rhythm", "looked like glass", "a hidden lagoon", "my arms were aching"],
          idioms: [["we were off", "be off = start going or leave"]],
          sentences: ["So that nervous first morning actually started a new hobby."],
        },
      },
      {
        approach: "An activity I didn't enjoy at first",
        notes: ["rock climbing, outdoor wall then real cliff, Ninh Binh", "university club trip", "fear of heights, froze halfway", "instructor talked me through", "trust, problem-solving; mixed feelings"],
        text: `The outdoor activity I want to describe is rock climbing, which I tried for the first time about a year ago on a trip with my university's adventure club to Ninh Binh.

I'd only joined the club to make friends, and I honestly didn't think I'd actually climb anything. The cliff we went to wasn't huge, maybe fifteen metres high, but when you're standing at the bottom looking up, it seems enormous. We had harnesses and helmets, and an instructor holding the rope from below, so it was completely safe. My brain, however, didn't seem to know that.

The first five metres were fine. I was concentrating on finding places to put my hands and feet, and it felt a bit like solving a puzzle. But then I made the mistake of looking down. I froze completely. My legs started shaking, and I couldn't move up or down. I remember thinking, "I'm going to be stuck here forever."

The instructor was brilliant. She stayed calm and talked me through every single move: "Right hand to the grey rock. Good. Now left foot up." Step by step, I got to the top, and when I finally touched the anchor, everyone below started cheering.

My feelings about it are honestly mixed. During the climb, I was terrified, and I wouldn't describe it as fun. But afterwards, I felt a huge rush of pride and relief. It taught me that I can push through fear if I focus on the next small step instead of the whole problem. I'm still not a natural climber, but I go to the indoor climbing wall now and then, and every time I reach the top, I remember that cliff.`,
        why: {
          fc: "Honest and well-structured: context, the climb, a dramatic freeze, the rescue and a reflective evaluation of mixed feelings. Very natural and coherent delivery.",
          lr: "Precise vocabulary ('harnesses', 'helmets', 'instructor', 'anchor') and idiomatic phrases ('made the mistake of', 'froze completely', 'talked me through', 'a huge rush of pride', 'push through fear', 'now and then').",
          gra: "Accurate past perfect ('I'd only joined'), participle phrases ('holding the rope from below', 'standing at the bottom looking up'), contrast with 'however', direct speech, and 'instead of' + noun phrase.",
          pr: "To imitate: tense, quicker delivery at 'I froze completely', a calm, instructional voice for the instructor's words, and reflective pacing at the end.",
        },
        study: {
          grammar: [
            ["'made the mistake of' + -ing", "I made the mistake of looking down", "Describes an action you regret."],
            ["Contrast with 'however' in mid-sentence", "My brain, however, didn't seem to know that.", "A humorous contrast."],
            ["'instead of' + noun phrase", "if I focus on the next small step instead of the whole problem", "Contrasts two approaches."],
          ],
          vocab: [
            ["harnesses", "straps that hold a climber safely"],
            ["instructor", "a teacher of a practical skill"],
            ["froze", "stopped moving because of fear"],
            ["anchor", "a fixed point that holds a rope"],
            ["relief", "the feeling when worry ends"],
          ],
          phrases: ["it seems enormous", "a bit like solving a puzzle", "froze completely", "a huge rush of pride and relief", "push through fear"],
          idioms: [
            ["talked me through every single move", "talk someone through = explain each step as they do it"],
            ["now and then", "sometimes"],
          ],
          sentences: ["It taught me that I can push through fear if I focus on the next small step instead of the whole problem."],
        },
      },
    ],
    language: ["found the rhythm", "a hidden lagoon", "as if we'd discovered it", "made the mistake of", "talked me through", "push through fear"],
    part3: [
      {
        q: "Why do some people enjoy dangerous outdoor activities?",
        tip: "Give psychological reasons.",
        ideas: ["adrenaline", "sense of achievement", "escape from routine"],
        sample: "Part of it is the adrenaline rush; the body reacts to danger with excitement, and some people find that addictive. There's also a strong sense of achievement in overcoming fear. And for people with routine office jobs, these activities offer a complete escape from ordinary life. I think social media plays a part as well, because a photo on top of a mountain or jumping out of a plane gets a lot of attention, so some people are partly motivated by the reaction they'll get online.",
        sample2: "I think it's about feeling fully present. When you're climbing or surfing, you can't think about emails or problems, because all your attention is on the moment. That intense focus can feel very refreshing, almost like meditation.",
        why: "Both answers give psychological explanations with clear reasoning, the second offering an original comparison. Vocabulary like 'adrenaline rush', 'addictive', 'overcoming fear', 'fully present' and 'intense focus' shows Band 9 precision.",
      },
      {
        q: "Do children today spend enough time outdoors?",
        tip: "Give a view with causes.",
        ideas: ["no: screens, homework, traffic", "cities lack space", "parents' fears"],
        sample: "Generally not, especially in cities. Children have heavy homework loads and extra classes, and their free time is often spent on screens. Parents also worry about traffic and safety, so many children rarely play outside without supervision. I think this is a real loss, because playing outside is how children learn to judge risks, solve problems with their friends and simply enjoy being bored, which is surprisingly good for creativity.",
        sample2: "It varies a lot. Children in the countryside still spend hours outdoors, but city children may only get fresh air during PE lessons. The lack of safe public spaces is a big part of the problem, not just the children's preferences.",
        why: "The answers give a clear view with multiple causes and distinguish between contexts. Phrases such as 'heavy homework loads', 'without supervision' and 'the lack of safe public spaces' show precise, natural vocabulary.",
      },
      {
        q: "Should schools organise more outdoor activities?",
        tip: "Agree and explain benefits and challenges.",
        ideas: ["learning by doing", "teamwork, confidence", "cost, safety"],
        sample: "Yes, I think so. Activities like camping, hiking or field trips teach things that are hard to learn in a classroom: teamwork, resilience and independence. Of course, they cost money and require careful safety planning, but the benefits are worth it. Students who struggle in the classroom often shine on these trips, too, because practical skills and leadership suddenly matter, and that can change how they see themselves and how their classmates see them.",
        sample2: "Definitely, and they don't have to be expensive. Even simple things, like science lessons in a local park or a school garden, can make learning more memorable. Students often remember one field trip more clearly than a whole term of textbook lessons.",
        why: "Both answers support the idea with benefits and address challenges or offer low-cost alternatives. Vocabulary like 'resilience', 'field trips', 'careful safety planning' and 'more memorable' demonstrates natural, high-level range.",
      },
      {
        q: "How can people be encouraged to spend more time in nature?",
        tip: "Suggest measures for governments and individuals.",
        ideas: ["parks, trails", "public transport to nature", "organised groups"],
        sample: "Governments can make nature more accessible by creating parks, walking trails and cheap transport to the countryside. Organised groups help too; many people want to go hiking but don't know where to start or don't want to go alone. Employers could help as well, for example by organising team activities outdoors rather than in a restaurant, which would give staff a chance to discover how much they enjoy nature.",
        sample2: "I think it helps to link nature to health. Some doctors in other countries now prescribe walks in nature for stress. If people saw time outdoors as part of looking after themselves, rather than as a luxury, they'd prioritise it more.",
        why: "The answers give practical and innovative suggestions with justification. 'Make nature more accessible', 'prescribe walks in nature' and the second conditional with 'rather than as a luxury' show sophisticated, accurate language.",
      },
    ],
    part3Study: {
      grammar: [
        ["Second conditional for a change in attitude", "If people saw time outdoors as part of looking after themselves, rather than as a luxury, they'd prioritise it more", "Suggests how thinking could change behaviour."],
        ["'more clearly than'", "Students often remember one field trip more clearly than a whole term of textbook lessons", "A strong comparison."],
        ["Passive 'is often spent on'", "their free time is often spent on screens", "Describes how time is used."],
      ],
      vocab: [
        ["adrenaline", "a chemical the body makes when excited or afraid"],
        ["addictive", "making you want more"],
        ["supervision", "watching to keep someone safe"],
        ["resilience", "the ability to recover from difficulties"],
        ["accessible", "easy to reach or use"],
      ],
      phrases: ["the adrenaline rush", "a strong sense of achievement", "heavy homework loads", "field trips", "make nature more accessible"],
      idioms: [["don't know where to start", "feel unsure how to begin"]],
      sentences: ["When you're climbing or surfing, you can't think about emails or problems, because all your attention is on the moment."],
    },
  },
  {
    id: "p2-online-course",
    part: 2,
    topic: "work-study",
    title: "An online course or lesson",
    cue: "Describe an online course or lesson you took.",
    points: ["what it was about", "how you found it", "what you learned"],
    explain: "and explain whether you would recommend it to others.",
    thinking: [
      "Say how the course was organised (videos, live classes, assignments) so the examiner can picture it.",
      "Give one or two specific things you learned, not just 'a lot'.",
      "A good recommendation is conditional: 'I'd recommend it to people who…, but not if…'.",
    ],
    samples: [
      {
        approach: "Course format → what I learned → who it suits",
        notes: ["free online study-skills course", "found on a teacher's blog", "4 weeks, videos, quizzes", "focus vs diffuse thinking, spaced practice", "recommend to all students; self-discipline needed"],
        text: `I'd like to talk about a free online course on study skills that I took in my first year at university. It was about how the brain learns and how to study more effectively.

I came across it on a blog written by one of my lecturers, who said it had changed the way she prepared her classes. At the time, I was struggling a lot: I spent hours studying but forgot most of it a week later, so I decided to give it a try.

The course lasted four weeks. Each week there were about six short videos, each ten minutes or so, followed by a quiz and an optional discussion forum. You could watch the videos whenever you liked, which suited me because my timetable was quite irregular.

The two most useful things I learned were about how memory works. First, the idea of spaced practice: instead of reading the same chapter five times in one night, you review it a little bit over several days, because each time you nearly forget something and then remember it, the memory becomes stronger. Second, I learned that taking breaks isn't laziness; when you stop concentrating and go for a walk, your brain keeps working on the problem in the background. That's why solutions sometimes appear in the shower!

I'd definitely recommend it, especially to students, because it's free, short and immediately useful. My exam results improved noticeably the next semester. The only warning I'd give is that you need self-discipline. Since there are no deadlines or teachers checking on you, it's very easy to start enthusiastically and stop after a week, which is what happened to several of my friends.`,
        why: {
          fc: "Well organised: background, how it worked, two clearly signposted lessons, and a balanced recommendation. Explanations of abstract ideas are clear and logically linked.",
          lr: "Precise vocabulary: 'came across', 'give it a try', 'optional discussion forum', 'irregular', 'spaced practice', 'in the background', 'noticeably', 'self-discipline', 'checking on you'.",
          gra: "Wide range: past perfect in reported speech, participle phrases ('followed by a quiz'), 'whenever you liked', complex explanations with 'because each time…', gerund subjects ('taking breaks isn't laziness'), 'Since' for reason.",
          pr: "To imitate: clear stress on key terms ('SPACED PRACtice'), a light humorous tone for 'in the shower!', and steady pacing in explanations.",
        },
        study: {
          grammar: [
            ["Participle phrase 'followed by'", "about six short videos, each ten minutes or so, followed by a quiz and an optional discussion forum", "Describes the order of parts."],
            ["'instead of' + gerund", "instead of reading the same chapter five times in one night, you review it a little bit over several days", "Contrasts a bad and a good method."],
            ["'Since' for reason", "Since there are no deadlines or teachers checking on you, it's very easy to start enthusiastically and stop after a week", "Gives a reason at the start."],
          ],
          vocab: [
            ["optional", "you can choose to do it or not"],
            ["irregular", "not following a regular pattern"],
            ["laziness", "not wanting to work"],
            ["noticeably", "in a way that is easy to see"],
            ["self-discipline", "the ability to make yourself do things"],
          ],
          phrases: ["came across it", "give it a try", "spaced practice", "in the background", "checking on you"],
          idioms: [["give it a try", "try something to see if it works"]],
          sentences: ["taking breaks isn't laziness; when you stop concentrating and go for a walk, your brain keeps working on the problem in the background"],
        },
      },
      {
        approach: "A short practical course: video editing",
        notes: ["online video editing course, paid, 6 weeks", "wanted YouTube channel for English tips", "live sessions + projects + feedback", "cuts, subtitles, colour, storytelling", "recommend for beginners with a goal"],
        text: `The online course I want to describe is a six-week video editing course that I took last year.

I'd started a small YouTube channel where I share English tips for Vietnamese learners, but my videos looked very amateur. The sound was uneven, and I didn't know how to add subtitles properly. A friend recommended this course, which was run by a young filmmaker from Ho Chi Minh City. It wasn't free, but it was reasonably priced, about the same as a month of English classes.

What made it different from just watching tutorials was the structure. Every Tuesday evening there was a live session on Zoom with about twenty students, where the teacher demonstrated a technique step by step. Then we had a small project to complete by the following week, and he gave each of us personal feedback, often recording his screen to show exactly what we could improve.

I learned a lot of technical skills, like cutting between shots, balancing sound and adding animated subtitles. But the most valuable lesson was about storytelling. He kept saying, "Every video needs a hook in the first five seconds," and showed us how to plan a video so that viewers keep watching. That changed how I script my lessons completely.

I would recommend it, but mainly to people who have a specific goal, like a channel or a work project. Having a real purpose kept me motivated, and I could apply each lesson immediately. For someone who's just curious, free tutorials are probably enough. As for me, my videos now get about three times as many views as before, which I'm really happy about.`,
        why: {
          fc: "A clear explanation of motivation, course format, skills, the key lesson and a conditional recommendation, ending with a concrete result. Very coherent with effective contrasts.",
          lr: "Topic-specific and idiomatic: 'amateur', 'uneven', 'reasonably priced', 'demonstrated a technique', 'personal feedback', 'cutting between shots', 'a hook', 'script my lessons'.",
          gra: "Range: past perfect ('I'd started'), passive ('was run by'), cleft ('What made it different… was the structure'), 'so that' for purpose, multiples ('three times as many views as before').",
          pr: "To imitate: emphasis on 'a HOOK in the first FIVE seconds', confident pacing, and clear word stress in technical terms.",
        },
        study: {
          grammar: [
            ["Cleft 'What made it different … was …'", "What made it different from just watching tutorials was the structure", "Highlights the key difference."],
            ["Multiples 'three times as many … as'", "my videos now get about three times as many views as before", "Compares quantities."],
            ["'so that' + present for purpose", "showed us how to plan a video so that viewers keep watching", "Explains the aim of a method."],
          ],
          vocab: [
            ["amateur", "not professional"],
            ["uneven", "not the same level everywhere"],
            ["demonstrated", "showed how to do something"],
            ["feedback", "comments on how to improve"],
            ["script", "write the words for a video or show"],
          ],
          phrases: ["looked very amateur", "reasonably priced", "step by step", "personal feedback", "kept me motivated"],
          idioms: [["a hook in the first five seconds", "hook = something that grabs attention"]],
          sentences: ["Having a real purpose kept me motivated, and I could apply each lesson immediately."],
        },
      },
    ],
    language: ["came across", "give it a try", "in the background", "reasonably priced", "personal feedback", "kept me motivated"],
    part3: [
      {
        q: "What are the advantages of online learning?",
        tip: "Give two or three clear advantages.",
        ideas: ["flexibility", "access to top teachers", "cost"],
        sample: "The biggest advantage is flexibility. People can study at any time, which is ideal for those with jobs or families. Online learning also gives access to excellent teachers and universities that would otherwise be out of reach, often for free or at a low cost. I did an online course in data skills last year, and being able to replay the difficult parts as many times as I needed was something a normal classroom could never offer.",
        sample2: "It allows learners to go at their own pace. In a classroom, the teacher has to move on even if you haven't understood, but online you can pause, rewind and repeat as often as you need. For shy students, asking questions in a chat can also feel less intimidating.",
        why: "Both answers give developed advantages with clear reasoning and examples. Phrases like 'out of reach', 'go at their own pace', 'pause, rewind and repeat' and 'less intimidating' show natural, precise language.",
      },
      {
        q: "Can online learning replace traditional classrooms?",
        tip: "Give a view with reasons.",
        ideas: ["not completely", "social skills, motivation", "blended learning"],
        sample: "Not completely, in my opinion. Schools aren't just places to learn facts; children develop social skills, friendships and discipline there. Online learning works well for motivated adults, but many young learners need a teacher in the room to keep them focused. I'd also say that the quality of online courses varies enormously, so students need guidance on which courses are trustworthy, otherwise they can waste a lot of time on poorly designed material.",
        sample2: "I think the future is blended learning, a mix of both. Students could watch lectures online at home and use class time for discussion and practice, which is a much better use of a teacher's time than simply talking at the front.",
        why: "One answer explains limits; the other proposes a constructive model. Vocabulary such as 'discipline', 'keep them focused', 'blended learning' and 'a much better use of a teacher's time' shows depth and precision.",
      },
      {
        q: "What problems do people face when studying online?",
        tip: "Identify problems and a solution.",
        ideas: ["distractions", "loneliness", "technical issues, poor internet"],
        sample: "Distractions are a huge problem; when you're studying on a device, social media is only one click away. Many people also feel isolated without classmates, which can reduce motivation. Setting fixed study times and joining study groups can help. There's also the problem of not being able to ask questions in the moment, so courses that include live sessions or a forum where teachers actually reply tend to keep learners much more engaged.",
        sample2: "Not everyone has a reliable internet connection or a quiet place to study. During the pandemic, many students in rural areas struggled because they had to share one phone with their siblings. So online learning can actually widen the gap between rich and poor.",
        why: "Both answers identify real problems, with the second raising an important social issue. Phrases like 'only one click away', 'feel isolated', 'rural areas' and 'widen the gap' express ideas precisely and naturally.",
      },
      {
        q: "How do you think technology will change education in the future?",
        tip: "Make predictions and evaluate them.",
        ideas: ["AI tutors", "virtual reality", "teachers as guides"],
        sample: "I think AI tutors will become common, giving each student personalised exercises and instant feedback. Virtual reality might let students explore ancient cities or the human body. Teachers will probably spend less time lecturing and more time guiding and motivating students. The big question is whether every student will have equal access, because if only well-off families can afford the best devices and connections, technology could actually widen the gap instead of closing it.",
        sample2: "Technology will make information even more available, so education will focus more on skills like critical thinking and judging sources. The challenge will be making sure that technology supports teachers rather than replacing the human relationships that make learning meaningful.",
        why: "The answers make specific predictions and evaluate them, showing forward-thinking reasoning. Future forms, words like 'personalised', 'instant feedback', 'critical thinking' and the 'rather than' contrast demonstrate Band 9 control.",
      },
    ],
    part3Study: {
      grammar: [
        ["'would otherwise be'", "excellent teachers and universities that would otherwise be out of reach", "Shows what would be true without something."],
        ["'aren't just … ; …'", "Schools aren't just places to learn facts", "Corrects a narrow idea."],
        ["'supports … rather than replacing …'", "making sure that technology supports teachers rather than replacing the human relationships", "Contrasts a good and bad role."],
      ],
      vocab: [
        ["flexibility", "being able to change easily"],
        ["intimidating", "making you nervous"],
        ["blended", "mixed"],
        ["isolated", "alone; without others"],
        ["personalised", "made for one person"],
      ],
      phrases: ["out of reach", "go at their own pace", "keep them focused", "only one click away", "widen the gap"],
      idioms: [["at their own pace", "at the speed that suits them"]],
      sentences: ["The challenge will be making sure that technology supports teachers rather than replacing the human relationships that make learning meaningful."],
    },
  },
  {
    id: "p2-project-proud",
    part: 2,
    topic: "work-study",
    title: "A project you are proud of",
    cue: "Describe a project you worked on that you are proud of.",
    points: ["what the project was", "when you did it", "what you did"],
    explain: "and explain why you are proud of it.",
    thinking: [
      "Explain the aim of the project in one sentence first, then the steps.",
      "Mention a challenge you overcame; pride usually comes from difficulty.",
      "Reasons for pride: the result, the effort, the people it helped, or what it taught you.",
    ],
    samples: [
      {
        approach: "Aim → process → challenge → impact",
        notes: ["Grade 11 science project: water filter", "dirty well water in grandma's village", "sand, charcoal, gravel layers; tested", "first versions failed; teacher helped test", "regional prize; family still uses one"],
        text: `The project I'm proudest of is a science project I did in Grade 11, when my friend and I built a low-cost water filter for my grandmother's village.

The idea came from a real problem. In her village, many families still use well water, and after heavy rain it often becomes cloudy and smells strange. We wanted to design a filter that people could make themselves from cheap, local materials.

Over about three months, we experimented with different designs. The basic version was a large plastic bottle with layers of gravel, sand and crushed charcoal, so that the water would pass through each layer and get cleaner. We collected samples of well water and tested it before and after filtering, using simple test kits from our school laboratory.

Honestly, the first versions were disappointing. The water came out clearer, but the tests showed it still had too many bacteria. We nearly gave up. Then our chemistry teacher suggested adding a final step: leaving the filtered water in clear bottles in direct sunlight for six hours, because the sun's ultraviolet light kills most germs. When we tested that, the results improved dramatically.

We entered the project in a regional science competition and won second prize, which was amazing. But what makes me really proud is something else. We went back to the village and showed several families how to build the filter, and my grandmother's neighbours still use one today. It was the first time I felt that what I learned at school could make a real difference to people's lives, rather than just being something for exams.`,
        why: {
          fc: "A clear sequence: aim, method, setback, solution, result and deeper reason for pride. Highly coherent with natural signposts ('The idea came from', 'Honestly', 'Then', 'But what makes me really proud is something else').",
          lr: "Precise scientific vocabulary ('gravel', 'crushed charcoal', 'samples', 'test kits', 'bacteria', 'ultraviolet light', 'germs') alongside idioms ('nearly gave up', 'make a real difference').",
          gra: "Range and accuracy: purpose clauses ('so that the water would pass through'), 'suggested adding', gerunds, passive-like descriptions, cleft ('what makes me really proud is'), 'rather than just being'.",
          pr: "To imitate: a disappointed tone for the failure, rising energy for the breakthrough, and a sincere, slower ending.",
        },
        study: {
          grammar: [
            ["'so that … would' for purpose in the past", "so that the water would pass through each layer and get cleaner", "Explains how a design was meant to work."],
            ["'suggested' + gerund", "our chemistry teacher suggested adding a final step", "Reports a suggestion."],
            ["Cleft 'what makes me really proud is …'", "But what makes me really proud is something else.", "Signals the most important reason."],
          ],
          vocab: [
            ["gravel", "small stones"],
            ["charcoal", "black material made from burned wood"],
            ["bacteria", "tiny living things, some cause disease"],
            ["ultraviolet", "a type of light from the sun that you can't see"],
            ["dramatically", "by a very large amount"],
          ],
          phrases: ["came from a real problem", "cheap, local materials", "nearly gave up", "the results improved dramatically", "make a real difference to people's lives"],
          idioms: [["make a real difference", "have an important positive effect"]],
          sentences: ["It was the first time I felt that what I learned at school could make a real difference to people's lives, rather than just being something for exams."],
        },
      },
      {
        approach: "A creative group project: school magazine",
        notes: ["school magazine, editor, Grade 12", "first issue in 10 years", "team of 8; interviews, design", "printer problem; deadline crisis", "300 copies sold out; still exists"],
        text: `I'd like to talk about the school magazine I helped restart in my final year of high school.

Our school used to have a student magazine, but it had stopped about ten years earlier, and nobody really knew why. A few friends and I thought it would be a great way to give students a voice, so we went to the head teacher with a proposal. She agreed, as long as we did everything ourselves and found a teacher to supervise.

I ended up as the editor, which meant coordinating a team of eight people. We had writers, two designers and someone in charge of selling advertising space to local shops to pay for printing. The first issue had interviews with teachers about their own teenage years, a page of student poems, a guide to the best cheap food near school, and a slightly controversial article about homework.

The most stressful moment came two days before the launch. The printing company called to say their machine had broken and they couldn't print our three hundred copies in time. I remember sitting in the classroom feeling sick. In the end, we called every print shop in the area until we found one that could do it overnight, although it cost more. We paid the difference with money from our own pockets.

On launch day, all three hundred copies sold out by lunchtime. I'm proud of the result, but even more proud of the process. I learned how to lead a group of friends without damaging the friendships, how to deal with a crisis, and how to meet a deadline under pressure. The best part is that the magazine still exists; younger students publish two issues a year.`,
        why: {
          fc: "Coherent narrative with background, roles, content, a crisis and a reflection. Effective sequencing ('I ended up', 'The most stressful moment came', 'In the end', 'On launch day').",
          lr: "Precise and varied: 'give students a voice', 'proposal', 'supervise', 'coordinating', 'advertising space', 'controversial', 'launch', 'sold out by lunchtime', 'meet a deadline under pressure'.",
          gra: "Wide range: past perfect ('had stopped'), 'as long as', 'ended up as', reported speech, relative clauses ('one that could do it overnight'), 'although' concession, and parallel 'how to…' phrases.",
          pr: "To imitate: energetic delivery when listing the content, tension in the printer crisis, and confident stress in 'SOLD OUT by LUNCHtime'.",
        },
        study: {
          grammar: [
            ["'as long as' for a condition", "She agreed, as long as we did everything ourselves and found a teacher to supervise", "Reports a condition."],
            ["'ended up as' + role", "I ended up as the editor, which meant coordinating a team of eight people", "Describes a role you didn't plan."],
            ["Parallel 'how to' phrases", "how to lead a group of friends without damaging the friendships, how to deal with a crisis, and how to meet a deadline under pressure", "Lists lessons clearly."],
          ],
          vocab: [
            ["proposal", "a formal suggestion"],
            ["supervise", "watch over and guide"],
            ["coordinating", "organising people to work together"],
            ["controversial", "causing disagreement"],
            ["launch", "the first release of something"],
          ],
          phrases: ["give students a voice", "in charge of selling advertising space", "slightly controversial", "sold out by lunchtime", "meet a deadline under pressure"],
          idioms: [["money from our own pockets", "out of your own pocket = with your own money"]],
          sentences: ["I'm proud of the result, but even more proud of the process."],
        },
      },
    ],
    language: ["came from a real problem", "nearly gave up", "make a real difference", "give students a voice", "ended up as", "meet a deadline under pressure"],
    part3: [
      {
        q: "Why are projects useful for students?",
        tip: "Give benefits beyond knowledge.",
        ideas: ["apply knowledge", "teamwork, planning", "motivation"],
        sample: "Projects let students apply what they've learned to real problems, which helps them understand and remember it. They also develop skills that exams don't measure, like planning, teamwork and presenting ideas. And because students often choose the topic, they're usually more motivated. I still remember a science project from secondary school where we tested water from local lakes, and I learned far more from that than from any chapter in the textbook, simply because I'd done it myself.",
        sample2: "They teach students to deal with uncertainty. In a textbook exercise, there's one right answer, but in a project, things go wrong and you have to find solutions. That's much closer to real working life.",
        why: "Both answers give clear benefits with reasons, the second adding an insightful point about uncertainty. Phrases like 'skills that exams don't measure', 'deal with uncertainty' and 'closer to real working life' show Band 9 precision.",
      },
      {
        q: "Is it fair to give the same mark to everyone in a group project?",
        tip: "Consider fairness and solutions.",
        ideas: ["unfair if some don't work", "peer assessment", "individual parts"],
        sample: "Not always. In many groups, one or two people do most of the work while others contribute very little, so the same mark can feel unfair. A better system combines a group mark with individual marks, perhaps based on peer assessment or personal reflections. Teachers can also ask each group to keep a simple record of who did what, which makes it harder for anyone to hide and encourages everyone to take their share of responsibility.",
        sample2: "It can be fair if the task is designed well. If each member has a clear role and the teacher checks progress regularly, everyone has to contribute. The shared mark then encourages students to support each other rather than compete.",
        why: "The answers consider fairness from different angles and propose solutions. Vocabulary such as 'contribute', 'peer assessment', 'personal reflections' and the conditional structure show sophisticated, coherent reasoning.",
      },
      {
        q: "What skills do people need to manage a project successfully?",
        tip: "Name and explain several skills.",
        ideas: ["planning", "communication", "problem-solving"],
        sample: "Planning is fundamental: breaking a big goal into tasks, setting deadlines and deciding who does what. Communication is just as important, because problems need to be shared early. A good project manager also needs to stay calm under pressure and adapt when things don't go to plan. In my experience, the best project managers are also honest about problems. A project that admits it's two weeks behind can usually be saved, but one that pretends everything is fine often collapses at the last minute.",
        sample2: "I'd add people skills. A project manager has to motivate others, handle disagreements and recognise good work. Technical knowledge helps, but in my experience projects usually fail because of people problems, not technical ones, so those skills matter most.",
        why: "Both answers name relevant skills and explain why they matter. Phrases like 'breaking a big goal into tasks', 'stay calm under pressure', 'don't go to plan' and 'people problems, not technical ones' show precise, idiomatic language.",
      },
      {
        q: "Do you think failure is a useful part of learning?",
        tip: "Give a view with an example.",
        ideas: ["yes: learn more from mistakes", "resilience", "but fear of failure in exams"],
        sample: "Very much so. When something fails, you're forced to think about why, and that understanding often goes deeper than when things work first time. Failure also builds resilience. The problem is that many education systems punish mistakes so heavily that students become afraid to try anything new. I think that's why some companies now hold meetings to discuss what went wrong in a project without blaming anyone, because they've realised that learning from failure is more valuable than hiding it.",
        sample2: "Yes, as long as people reflect on it. Failing without thinking about what went wrong teaches nothing. Many successful inventors failed hundreds of times before something worked. Schools could encourage this by rewarding effort and improvement, not just correct answers.",
        why: "The answers argue clearly with explanation and examples, and address a systemic issue. Structures such as 'so heavily that students become afraid', 'as long as people reflect on it' and gerund subjects show Band 9 range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'so heavily that' for result", "many education systems punish mistakes so heavily that students become afraid to try anything new", "Shows a cause and effect."],
        ["Gerund subject", "Failing without thinking about what went wrong teaches nothing.", "An activity as the subject."],
        ["'just as important, because …'", "Communication is just as important, because problems need to be shared early", "Adds a second point of equal value."],
      ],
      vocab: [
        ["uncertainty", "not knowing what will happen"],
        ["peer assessment", "students marking each other's work"],
        ["fundamental", "basic and essential"],
        ["adapt", "change to suit a new situation"],
        ["resilience", "the ability to recover from problems"],
      ],
      phrases: ["skills that exams don't measure", "deal with uncertainty", "stay calm under pressure", "don't go to plan", "rewarding effort and improvement"],
      idioms: [["work first time", "succeed at the first attempt"]],
      sentences: ["projects usually fail because of people problems, not technical ones"],
    },
  },
];
