import type { Part2Card } from "../types";

/** More Part 2 cards added 1 Jan 2027 (original, Academic IELTS style). */
export const PART2_AA: Part2Card[] = [
  {
    id: "p2-got-lost",
    part: 2,
    topic: "experiences",
    title: "A time you got lost",
    cue: "Describe a time when you got lost.",
    points: ["where you were", "how you got lost", "what you did to find your way"],
    explain: "and explain how you felt about the experience.",
    thinking: [
      "Choose a place you can describe clearly: a foreign city, the countryside, a huge building or even your own city at night.",
      "Plan the story in stages: setting off, realising you were lost, finding a solution.",
      "Finish with a feeling or a lesson, for example to plan better or to trust strangers more.",
    ],
    samples: [
      {
        approach: "Setting the scene → how it went wrong → the solution → how I felt",
        notes: ["a mountain town on a school trip", "fog rolled in, phone battery dead, wrong turning", "followed a stream downhill to a farmhouse", "back two hours late", "panic, then relief; now carry a power bank"],
        text: `I'd like to talk about the time I got lost in a small mountain town in the north of the country, when I was about seventeen. Our class had gone there on a three-day school trip, and on the second afternoon we were given a couple of hours of free time to explore on our own.

I set off with my camera, thinking I would just take a few photos of the terraced fields above the town. The problem was that the paths all looked identical, and after about forty minutes a thick fog rolled in from the valley. Within minutes I could barely see ten metres ahead of me. To make matters worse, I'd spent the whole morning taking pictures, so when I reached for my phone to check the map, the battery was completely dead.

At first I tried to retrace my steps, but I must have taken a wrong turning, because nothing looked familiar. Eventually I remembered something my geography teacher had once said: if you're lost in the hills, follow water downhill, because it usually leads to people. So I found a small stream and walked beside it until I came to a farmhouse. An elderly farmer was feeding some chickens, and although we struggled to understand each other's accents, the farmer pointed me towards the road and even walked with me for the first part of the way.

I arrived back at the guesthouse almost two hours late, and my teachers were just about to call the police. I remember feeling a mixture of embarrassment and enormous relief. Looking back, though, it taught me two valuable lessons: never rely entirely on a phone, and don't underestimate how kind strangers can be. These days I always carry a small power bank, even on short trips.`,
        why: {
          fc: "A clear story told in stages, covering every point and ending with a lesson. Linking is natural and varied ('The problem was that', 'Within minutes', 'To make matters worse', 'At first', 'Eventually', 'Looking back, though').",
          lr: "Precise and vivid: 'terraced fields', 'rolled in', 'barely see', 'retrace my steps', 'a wrong turning', 'struggled to understand', 'enormous relief', 'underestimate', 'a power bank'.",
          gra: "Wide, accurate range: past perfect ('had gone', 'I'd spent', 'had once said'), passive ('we were given'), modal deduction ('must have taken'), 'was just about to', and a participle clause ('thinking I would just take').",
          pr: "To imitate: build tension with a slightly faster pace in the fog section, stress 'completely dead' and 'downhill', and slow down for the two lessons at the end.",
        },
        study: {
          grammar: [
            ["Modal of deduction about the past", "I must have taken a wrong turning", "Shows you are almost sure about what happened."],
            ["'be just about to' + base form", "my teachers were just about to call the police", "Shows something was going to happen very soon."],
            ["Participle clause for a thought", "thinking I would just take a few photos", "Adds what you were thinking without a new sentence."],
          ],
          vocab: [
            ["terraced", "cut into steps on the side of a hill"],
            ["identical", "exactly the same"],
            ["retrace", "go back along the same way"],
            ["underestimate", "think something is smaller or less than it really is"],
          ],
          phrases: ["set off", "rolled in", "a wrong turning", "enormous relief"],
          idioms: [["To make matters worse", "making a bad situation even worse"]],
          sentences: ["Never rely entirely on a phone, and don't underestimate how kind strangers can be."],
        },
      },
      {
        approach: "A big foreign city → one wrong exit → asking for help → what I felt and learned",
        notes: ["a huge underground station abroad", "wrong exit, signs only in the local language, no data", "showed the hotel's card to a student", "walked me all the way back", "frightened, then grateful; now learn key phrases"],
        text: `The time I want to describe happened during my first trip abroad, to a very large Asian capital, about three years ago. I was travelling with my cousin, but on the second evening she wasn't feeling well, so I decided to go out alone to buy some food and see the city at night.

My hotel was right next to an underground station, so I thought it would be easy. I took the train four stops to a famous shopping street, had a wonderful time, and then went back down into the station to return. The trouble was that this station was enormous, with more than twenty exits, and all the signs at that point were only in the local language. I came out of what I thought was the right exit, but when I reached the street, nothing looked familiar at all. I walked around for nearly half an hour, getting more and more anxious, and of course my mobile data didn't work abroad.

In the end, I swallowed my pride and asked for help. I approached a young woman who looked like a university student and showed her the hotel's business card, which luckily I'd kept in my wallet. She didn't speak much English, but she studied the card, smiled and gestured for me to follow her. To my amazement, she walked with me for about fifteen minutes, all the way to the hotel entrance, and then refused to accept anything for her trouble.

At the time, I felt quite frightened, because it was late and I was completely on my own in a place where I couldn't read a single word. Afterwards, though, I mostly felt grateful and a little humbled. Since then, before visiting any new country, I always learn a few key phrases and download offline maps.`,
        why: {
          fc: "Well organised and easy to follow, with every point covered and a clear lesson at the end. Cohesion is smooth ('The trouble was that', 'In the end', 'To my amazement', 'At the time', 'Afterwards, though', 'Since then').",
          lr: "Natural, idiomatic language: 'nothing looked familiar', 'getting more and more anxious', 'swallowed my pride', 'gestured for me to follow her', 'for her trouble', 'humbled', 'offline maps'.",
          gra: "Accurate range: a relative clause with 'what' ('what I thought was the right exit'), past perfect ('I'd kept'), a participle clause ('getting more and more anxious'), 'refused to accept', and present simple for a current habit.",
          pr: "To imitate: rising tension with slightly quicker speech in the station, clear stress on 'more than twenty exits', and a softer, warmer tone for the stranger's kindness.",
        },
        study: {
          grammar: [
            ["Relative clause with 'what'", "I came out of what I thought was the right exit", "Means 'the thing that'; useful for describing mistakes."],
            ["Repeated comparative for gradual change", "getting more and more anxious", "Shows a feeling growing over time."],
            ["'refuse to' + base form", "refused to accept anything for her trouble", "Shows someone firmly would not do something."],
          ],
          vocab: [
            ["enormous", "very big"],
            ["anxious", "worried and nervous"],
            ["gestured", "moved the hand to show what you mean"],
            ["humbled", "made to feel less important, in a good way"],
          ],
          phrases: ["nothing looked familiar", "business card", "all the way to", "offline maps"],
          idioms: [["swallowed my pride", "did something even though it felt embarrassing"]],
          sentences: ["Before visiting any new country, I always learn a few key phrases and download offline maps."],
        },
      },
    ],
    language: ["a wrong turning", "retrace my steps", "to make matters worse", "swallowed my pride", "nothing looked familiar", "enormous relief"],
    part3: [
      {
        q: "Why do some people have a better sense of direction than others?",
        tip: "Give two or three possible causes.",
        ideas: ["practice and habit", "noticing landmarks", "years of experience"],
        sample: "Partly it's a matter of practice. People who grew up walking or cycling around their town, rather than being driven everywhere, tend to build a detailed mental map without even trying. Attention also plays a role. Some people naturally notice landmarks, such as a particular building or a bend in the river, while others are so absorbed in their thoughts or their phones that they hardly look around.",
        sample2: "I suspect it's linked to how often people have to find their own way. Taxi drivers in big cities are a good example: after years of driving, they know thousands of streets by heart, which suggests that a sense of direction is more of a skill than a gift.",
        why: "Both answers give developed causes with examples. 'A matter of practice', 'a detailed mental map', 'plays a role', 'landmarks', 'absorbed in their thoughts', 'by heart' and 'more of a skill than a gift' show precise, flexible language.",
      },
      {
        q: "Has GPS technology made people worse at finding their way?",
        tip: "Give a view and consider both sides.",
        ideas: ["following instructions blindly", "no picture of the area", "less stressful travel"],
        sample: "I think it has, to some extent. When you follow a voice telling you to turn left or right, you don't really need to understand where you are, so you never build a picture of the area in your head. I know people who've lived in the same city for years and still couldn't direct a visitor without checking their phone. That said, GPS has made travel far less stressful, especially in unfamiliar countries.",
        sample2: "Not necessarily. Navigation apps have simply changed the skill we need. Instead of reading paper maps, we now have to judge whether an app is sending us the right way, and people who travel a lot become quite good at noticing when a route doesn't make sense.",
        why: "The answers give a balanced or clear view with reasons. 'To some extent', 'build a picture of the area', 'direct a visitor', 'That said', 'far less stressful', 'not necessarily' and 'doesn't make sense' are natural and accurate.",
      },
      {
        q: "What can cities do to help visitors find their way around?",
        tip: "Suggest practical measures and explain them.",
        ideas: ["clear signs in more than one language", "maps at stations", "colour-coded transport"],
        sample: "The most obvious step is clear, consistent signage, ideally with symbols and at least one international language alongside the local one. Large maps at stations and major junctions are also helpful, especially ones that show where you are and the walking time to nearby attractions. Some cities train volunteers to stand in busy areas and offer directions, which gives visitors a friendly first impression.",
        sample2: "I'd focus on public transport. If metro lines and buses are colour-coded and the announcements are made in more than one language, most visitors can get almost anywhere without help. Free Wi-Fi in central areas would also allow tourists to use their own maps safely.",
        why: "Both answers suggest practical measures with reasons. 'Consistent signage', 'alongside the local one', 'major junctions', 'a friendly first impression', 'colour-coded' and 'the announcements are made in' show a wide, precise range.",
      },
      {
        q: "Do you think it is important for children to learn how to read a map?",
        tip: "Give your opinion with reasons and an example.",
        ideas: ["understanding distance and direction", "safety without a phone", "picturing the wider world"],
        sample: "Yes, I'd say it's still important. Reading a map teaches children to understand distance, direction and the relationship between places, which is useful well beyond travelling. It's also a practical safety skill. If a phone battery dies or there's no signal during a hike, a child who can read a simple map is far less likely to panic.",
        sample2: "I think it's valuable, though perhaps not essential any more. Maps help children picture the wider world, how countries connect and why cities grow where they do, so they work best as part of geography lessons rather than as a survival skill.",
        why: "The answers give a clear opinion with developed reasons. 'Well beyond travelling', 'a practical safety skill', 'far less likely to panic', 'not essential any more', 'picture the wider world' and 'rather than' show flexible, accurate language.",
      },
    ],
    part3Study: {
      grammar: [
        ["'tend to' + base form", "tend to build a detailed mental map without even trying", "Describes a general pattern."],
        ["Passive in a condition", "the announcements are made in more than one language", "Focuses on the action, not who does it."],
        ["Comparative with 'far less likely'", "is far less likely to panic", "Makes a strong comparison of probability."],
      ],
      vocab: [
        ["landmarks", "buildings or places that are easy to recognise"],
        ["absorbed", "giving all your attention to something"],
        ["signage", "signs that give information or directions"],
        ["junctions", "places where roads meet"],
      ],
      phrases: ["a matter of practice", "plays a role", "by heart", "a friendly first impression"],
      idioms: [["That said", "however; used to add a different point"]],
      sentences: ["A sense of direction is more of a skill than a gift."],
    },
  },
  {
    id: "p2-good-leader",
    part: 2,
    topic: "people",
    title: "Someone who is a good leader",
    cue: "Describe a person you know who is a good leader.",
    points: ["who this person is", "how you know them", "what they lead or are responsible for"],
    explain: "and explain why you think they are a good leader.",
    thinking: [
      "Choose someone you know personally: a manager, a team captain, a class monitor, a club organiser or a family member.",
      "Give one or two short examples of their leadership in action, not just a list of adjectives.",
      "In the last part, link their actions to qualities such as fairness, calm or listening.",
    ],
    samples: [
      {
        approach: "Who → how I know her → what she leads → examples → why she is a good leader",
        notes: ["manager of the café where I worked part-time", "two years, during university", "a team of twelve students", "fair rota, washed dishes on a busy day, monthly ideas meeting", "calm, fair, listens, leads by example"],
        text: `The person I'd like to describe is the manager of a busy café where I worked part-time for two years while I was at university. She's in her early forties, and before opening the café she spent more than ten years working in hotels, so she has a lot of experience of dealing with both staff and customers.

She's responsible for a team of about twelve people, most of them students like me, which isn't easy, because everyone has different timetables and exam periods. One thing she did that I really respected was to plan the rota a month in advance and let us swap shifts freely, as long as we told her. It sounds like a small thing, but it meant nobody felt they had to choose between their studies and their job.

What made her a good leader, though, was the way she behaved under pressure. I remember one Saturday when two staff members called in sick and the café was completely packed. Instead of panicking or blaming anyone, she calmly divided the jobs, put on an apron and spent the whole afternoon washing dishes herself. Seeing the manager doing the least popular job made everyone work harder without being asked.

She also listened. Every month she held a short meeting where anyone could suggest improvements, and several of our ideas, like a student discount and a quieter study corner, were actually introduced. I think that's why so few people ever left.

For me, she showed that good leadership isn't about giving orders. It's about setting an example, being fair and making people feel that their opinions genuinely matter. I've tried to follow her approach whenever I've had to lead a group project.`,
        why: {
          fc: "Covers all points in a logical order, moving from background to examples to a clear conclusion. Linking is smooth ('One thing she did that', 'What made her a good leader, though', 'Instead of', 'For me').",
          lr: "Precise and natural: 'the rota', 'swap shifts', 'called in sick', 'completely packed', 'under pressure', 'setting an example', 'giving orders', 'genuinely matter'.",
          gra: "Wide, accurate range: a cleft sentence ('What made her a good leader… was'), a gerund subject ('Seeing the manager doing…'), 'as long as', 'without being asked', a passive ('were actually introduced') and present perfect for experience.",
          pr: "To imitate: stress the key qualities ('fair', 'listened', 'setting an example'), pause briefly before 'She also listened', and keep a warm, admiring tone throughout.",
        },
        study: {
          grammar: [
            ["Cleft sentence with 'What'", "What made her a good leader, though, was the way she behaved under pressure", "Puts the focus on the main point."],
            ["Gerund as the subject", "Seeing the manager doing the least popular job made everyone work harder", "Uses an -ing form as the subject of the sentence."],
            ["'as long as' for a condition", "as long as we told her", "Means 'only if'."],
          ],
          vocab: [
            ["rota", "a list showing who works at which times"],
            ["packed", "extremely full of people"],
            ["apron", "a piece of cloth worn over clothes to keep them clean"],
            ["genuinely", "really and truly"],
          ],
          phrases: ["swap shifts", "called in sick", "under pressure", "giving orders"],
          idioms: [["setting an example", "behaving in a way that others should copy"]],
          sentences: ["Good leadership isn't about giving orders. It's about setting an example, being fair and making people feel that their opinions genuinely matter."],
        },
      },
      {
        approach: "A team captain → a difficult start → what he changed → why it worked",
        notes: ["captain of our university volleyball team", "a year above me, met at the trials", "twelve players, extra training, the line-up", "lost four matches: honest meeting, focused training, praise in public", "honest, patient, put the team first"],
        text: `I'm going to talk about the captain of the volleyball team I joined in my first year at university. He was a year above me, studying engineering, and I first met him at the trials, where he spent more time encouraging nervous newcomers like me than showing off his own skills.

As captain, he was in charge of about twelve players. Our coach only came twice a week, so he organised the extra training sessions, chose the line-up for matches with the coach and represented us at meetings with the sports department. On top of all that, he was still one of our best players.

The moment I realised he was a genuinely good leader came in our first season. We lost our first four matches, and the atmosphere in the team became quite tense, with some players blaming others for mistakes. Rather than ignoring it, he called a meeting and asked everyone to say honestly what was going wrong. Then he made some sensible changes: shorter but more focused training, and more practice on the basic skills we kept getting wrong. He also had a simple rule that I've never forgotten: praise in public, criticise in private. If someone made a mistake, he'd have a quiet word with them afterwards, never in front of the others.

Slowly, the results improved, and by the end of the season we'd reached the semi-finals of the regional tournament, which nobody had expected.

I think he was a good leader because he was honest without being harsh, and patient without being weak. Most importantly, he cared more about the team than about himself, and that made everyone want to play for him. He turned a group of individuals into a real team.`,
        why: {
          fc: "Clearly organised, with a turning point that drives the story and a strong concluding judgement. Cohesion is natural ('As captain', 'On top of all that', 'Rather than ignoring it', 'Slowly', 'Most importantly').",
          lr: "Wide and precise: 'the trials', 'showing off', 'the line-up', 'tense', 'have a quiet word with', 'praise in public, criticise in private', 'harsh', 'a group of individuals'.",
          gra: "Accurate range: relative clauses ('where he spent more time…'), past perfect ('we'd reached', 'nobody had expected'), 'would' for a past habit ('he'd have a quiet word'), and parallel structures ('honest without being harsh, and patient without being weak').",
          pr: "To imitate: contrastive stress in 'praise in public, criticise in private', a brief pause before the key rule, and a confident falling tone in the final sentence.",
        },
        study: {
          grammar: [
            ["'without' + -ing in parallel", "he was honest without being harsh, and patient without being weak", "Balances two qualities neatly."],
            ["Past perfect with 'by the end of'", "by the end of the season we'd reached the semi-finals", "Shows something completed before a past time."],
            ["'Rather than' + -ing", "Rather than ignoring it, he called a meeting", "Shows the choice he made instead of another."],
          ],
          vocab: [
            ["newcomers", "people who have recently joined"],
            ["tense", "nervous and uncomfortable"],
            ["harsh", "unkind and too strict"],
            ["individuals", "single people, considered separately"],
          ],
          phrases: ["in charge of", "showing off", "On top of all that", "the line-up"],
          idioms: [["have a quiet word with", "speak privately to someone about a problem"]],
          sentences: ["He cared more about the team than about himself, and that made everyone want to play for him."],
        },
      },
    ],
    language: ["setting an example", "under pressure", "called in sick", "have a quiet word with", "in charge of", "giving orders"],
    part3: [
      {
        q: "What qualities does a good leader need?",
        tip: "Name two or three qualities and explain why each matters.",
        ideas: ["clear communication", "decisiveness", "integrity, emotional intelligence"],
        sample: "I'd say the most important is the ability to communicate clearly. A leader has to explain not just what needs to be done, but why, so that people feel involved rather than simply instructed. Decisiveness matters too, because a team quickly loses confidence in someone who can't make up their mind. And finally, integrity: people will only follow a leader they trust to act fairly.",
        sample2: "For me, it's emotional intelligence. A good leader notices when someone is struggling or losing motivation and responds in the right way, whether that means offering support or giving a gentle push. Technical skills can be learned, but that kind of sensitivity is much harder to teach.",
        why: "Both answers identify qualities and explain why they matter. 'Feel involved rather than simply instructed', 'decisiveness', 'make up their mind', 'integrity', 'emotional intelligence', 'a gentle push' and 'sensitivity' show a precise, wide range.",
      },
      {
        q: "Are leaders born or made?",
        tip: "Give a view and support it with reasons.",
        ideas: ["some natural confidence", "skills learned through experience", "opportunity matters"],
        sample: "I think it's a bit of both, but mostly made. Some people are naturally confident or persuasive, which certainly helps. However, the real skills of leadership, like handling conflict, delegating tasks and making difficult decisions, are usually learned through experience, often by making mistakes. Many excellent leaders were quite shy when they were young and grew into the role gradually.",
        sample2: "I'd argue that opportunity matters more than personality. A child who is given responsibility early, perhaps as a class monitor or by looking after younger siblings, develops leadership skills that another child with exactly the same character might never discover.",
        why: "The answers give a nuanced view with reasons. 'A bit of both', 'persuasive', 'handling conflict', 'delegating tasks', 'grew into the role', 'I'd argue that' and 'given responsibility early' show flexible and precise language.",
      },
      {
        q: "How is leading a team at work different from leading a group of friends?",
        tip: "Compare the two situations and explain the difference.",
        ideas: ["official authority vs equals", "targets and salaries", "friendships at risk"],
        sample: "The main difference is authority. At work, a manager has an official position and can set targets, assign tasks and even affect people's salaries. Among friends, nobody has that power, so a leader has to rely entirely on persuasion and goodwill. In a way, that makes leading friends harder, because if people disagree, they can simply walk away.",
        sample2: "Leading friends is more delicate, I think, because the relationship matters more than the result. If you're organising a trip and you push too hard, you might damage a friendship, whereas at work people generally accept that the manager has to make unpopular decisions.",
        why: "Both answers make a clear comparison with explanation. 'Official position', 'set targets', 'assign tasks', 'rely entirely on persuasion and goodwill', 'walk away', 'delicate', 'push too hard' and 'unpopular decisions' are precise and natural.",
      },
      {
        q: "Should young people be given more chances to lead at school?",
        tip: "Give your opinion and suggest how schools could do it.",
        ideas: ["skill grows with practice", "rotate roles", "real responsibility, not a title"],
        sample: "Definitely. Leadership is a skill that improves with practice, so the earlier students start, the better. Schools could rotate roles such as team captain or project leader, so that not only the most outgoing students get the chance. Even quieter students often surprise everyone when they're trusted with responsibility, and that confidence can stay with them for life.",
        sample2: "Yes, but it should be real responsibility, not just a title. Student councils, for instance, are only meaningful if their decisions actually change something, like how the canteen is run or how school events are organised. Otherwise students quickly realise it's just for show.",
        why: "The answers give a clear opinion with practical suggestions. 'Improves with practice', 'the earlier… the better', 'rotate roles', 'outgoing', 'trusted with responsibility', 'not just a title' and 'just for show' show range and natural phrasing.",
      },
    ],
    part3Study: {
      grammar: [
        ["'the + comparative…, the + comparative'", "the earlier students start, the better", "Shows that one thing changes with another."],
        ["'not just… but'", "explain not just what needs to be done, but why", "Adds a second, more important idea."],
        ["'whether that means' for options", "whether that means offering support or giving a gentle push", "Introduces two possible choices."],
      ],
      vocab: [
        ["integrity", "being honest and having strong moral principles"],
        ["persuasive", "good at making people agree with you"],
        ["delegating", "giving part of your work to someone else"],
        ["delicate", "needing careful handling"],
      ],
      phrases: ["make up their mind", "grew into the role", "set targets", "trusted with responsibility"],
      idioms: [["just for show", "done to look good, not for a real purpose"]],
      sentences: ["People will only follow a leader they trust to act fairly."],
    },
  },
  {
    id: "p2-sports-event",
    part: 2,
    topic: "activities",
    title: "A sports event you watched",
    cue: "Describe a sports event that you watched.",
    points: ["what the event was", "where and when you watched it", "who you watched it with"],
    explain: "and explain why it was memorable.",
    thinking: [
      "It can be a match you watched live in a stadium, a race in the street or a game on a big screen with others.",
      "Describe the atmosphere: the crowd, the noise and the tension at key moments.",
      "The 'why' can be the result, the people you were with, or what it taught you.",
    ],
    samples: [
      {
        approach: "Live in a stadium: the event → the atmosphere → the key moment → why it was memorable",
        notes: ["our local club's cup final", "the city stadium, last spring", "my father and two uncles", "1–0 down, late equaliser, penalty shoot-out", "first live match, shared with my father"],
        text: `The sports event I'd like to describe is a cup final between our local football club and a much bigger team from the capital, which I watched at our city stadium last spring. It was my first time seeing a professional match live, and I went with my father and two of my uncles, who have supported the club for more than thirty years.

We arrived nearly two hours early, and the streets around the stadium were already a sea of red shirts and flags. Inside, the noise was incredible. People were singing, beating drums and waving scarves, and even before the kick-off I could feel the seats vibrating under my feet.

For most of the match, though, things didn't go our way. The visiting team scored after only ten minutes, and for a long time it looked as if we would lose quite comfortably. The crowd went very quiet, and my father kept muttering that it was always the same story. Then, in the last minute of normal time, one of our defenders headed in a corner, and the whole stadium simply exploded. Complete strangers were hugging each other, and one of my uncles nearly fell over the row of seats in front of him.

The final was eventually decided by a penalty shoot-out. I could hardly bear to watch, so I spent most of it peeping through my fingers. When our goalkeeper saved the last penalty, the celebrations went on for what felt like an hour.

It was memorable not just because we won, but because I shared it with my father. He'd been taking me to watch the club on television since I was a toddler, so experiencing that moment together in the stadium meant a great deal to both of us.`,
        why: {
          fc: "A vivid, well-structured narrative that builds to a climax and ends with a personal reason. Linking is natural ('For most of the match, though', 'Then, in the last minute', 'eventually', 'not just because… but because').",
          lr: "Rich, precise vocabulary: 'a sea of red shirts', 'the kick-off', 'vibrating', 'muttering', 'headed in a corner', 'exploded', 'penalty shoot-out', 'peeping through my fingers', 'meant a great deal'.",
          gra: "Wide, accurate range: present perfect ('have supported'), 'as if' ('it looked as if we would lose'), 'kept' + -ing, past perfect continuous ('He'd been taking me') and a gerund subject ('experiencing that moment… meant').",
          pr: "To imitate: a lively, faster pace for the goal, a dramatic pause before 'exploded', and a quieter, sincere tone in the final sentence.",
        },
        study: {
          grammar: [
            ["'as if' + past form", "it looked as if we would lose quite comfortably", "Describes how a situation seemed."],
            ["Past perfect continuous with 'since'", "He'd been taking me to watch the club on television since I was a toddler", "Shows a long habit up to a past moment."],
            ["'not just because… but because'", "It was memorable not just because we won, but because I shared it with my father", "Gives a second, more important reason."],
          ],
          vocab: [
            ["vibrating", "shaking very quickly"],
            ["muttering", "speaking quietly, often to complain"],
            ["peeping", "looking quickly and secretly"],
            ["toddler", "a very young child who is learning to walk"],
          ],
          phrases: ["a sea of red shirts", "the kick-off", "penalty shoot-out", "meant a great deal"],
          idioms: [["didn't go our way", "did not happen as we wanted"]],
          sentences: ["Complete strangers were hugging each other, and one of my uncles nearly fell over the row of seats in front of him."],
        },
      },
      {
        approach: "From the roadside: the event → the setting → the people → why it mattered",
        notes: ["the city marathon in December", "on the pavement near the finish line, at dawn", "my flatmates, cheering for a friend", "fast professionals, then thousands of ordinary runners, an elderly runner", "sport is not only about winning; I started running"],
        text: `The event I want to talk about is the city marathon, which takes place every December. I've watched big matches on television many times, but this was different, because I watched it from the pavement, only a few hundred metres from the finish line. I went with my two flatmates, mainly because a friend of ours from university was running it for the first time, and we'd promised to cheer her on.

We had to get up at five o'clock, since the race started at dawn to avoid the heat. When we arrived, there were already hundreds of people lining the route, holding up home-made signs with messages like 'Keep going!' and 'You're nearly there!'. A band was playing near the finish, and volunteers were handing out water and bananas.

The first runners to appear were the professionals, and they were astonishingly fast; they seemed to glide past without any effort at all. But the part that really moved me came later, when thousands of ordinary people started to arrive. Some were running in fancy dress, some were walking in obvious pain, and a few were supporting injured friends with an arm around their shoulders. I particularly remember one runner with white hair who must have been at least seventy. The whole crowd started chanting and clapping as he crossed the line, and he raised both arms in the air with a huge smile.

Our friend finished in just under five hours, absolutely exhausted but delighted, and we celebrated with a big breakfast afterwards.

It was memorable because it showed me that sport isn't only about winning. For most of those runners, the real competition was with themselves. In fact, I found it so inspiring that I signed up for a five-kilometre race the following month, and I've been running regularly ever since.`,
        why: {
          fc: "Logically organised from setting to highlights to personal impact, covering every point. Cohesion is smooth ('But the part that really moved me came later', 'I particularly remember', 'In fact', 'ever since').",
          lr: "Wide and natural: 'lining the route', 'home-made signs', 'astonishingly fast', 'glide past', 'fancy dress', 'chanting and clapping', 'absolutely exhausted', 'signed up for'.",
          gra: "Accurate range: a relative clause ('which takes place every December'), past perfect ('we'd promised'), modal deduction ('must have been'), participle clauses ('holding up home-made signs'), 'so… that', and present perfect continuous ('I've been running').",
          pr: "To imitate: stress the contrast between 'professionals' and 'ordinary people', a warm, slower pace for the oldest runner, and a clear rhythm in the lists.",
        },
        study: {
          grammar: [
            ["Modal of deduction about the past", "must have been at least seventy", "Shows a confident guess about the past."],
            ["'so… that' for a result", "I found it so inspiring that I signed up for a five-kilometre race", "Shows a cause and its result."],
            ["Present perfect continuous with 'ever since'", "I've been running regularly ever since", "Shows an activity that started then and continues now."],
          ],
          vocab: [
            ["astonishingly", "in a very surprising way"],
            ["glide", "move smoothly and easily"],
            ["chanting", "repeating words loudly together"],
            ["inspiring", "making you want to do something"],
          ],
          phrases: ["lining the route", "home-made signs", "fancy dress", "signed up for"],
          idioms: [["cheer her on", "shout to encourage her"]],
          sentences: ["It showed me that sport isn't only about winning."],
        },
      },
    ],
    language: ["a sea of red shirts", "didn't go our way", "penalty shoot-out", "lining the route", "cheer her on", "meant a great deal"],
    part3: [
      {
        q: "Why do so many people enjoy watching sport?",
        tip: "Give two or three reasons.",
        ideas: ["unpredictable drama", "a sense of belonging", "admiring skill"],
        sample: "I think the main attraction is unpredictability. Unlike a film, nobody knows how a match will end, and that creates genuine tension and excitement. There's also a strong sense of belonging. Supporting a team connects you with thousands of people you've never met, and for many fans their club becomes part of their identity, something they share with their family across generations.",
        sample2: "Partly it's simple admiration. Watching top athletes do things that seem almost impossible, like running a hundred metres in under ten seconds, is impressive in the same way that watching a great musician is. It shows what the human body can achieve with years of dedication.",
        why: "Both answers give developed reasons. 'Unpredictability', 'genuine tension', 'a strong sense of belonging', 'part of their identity', 'across generations', 'admiration' and 'years of dedication' show a wide, precise range.",
      },
      {
        q: "Is it better to watch sport live or on television?",
        tip: "Compare the two and give your view.",
        ideas: ["atmosphere in the stadium", "replays and comfort at home", "cost of tickets"],
        sample: "Each has its advantages. Being in the stadium is unbeatable for atmosphere: the noise, the colours and the feeling of sharing every moment with the crowd. Television, on the other hand, actually gives you a better view of the game, with close-ups, replays and expert commentary. It's also much cheaper and more comfortable, so for most matches I'd choose the sofa, and save live events for special occasions.",
        sample2: "Live, without question. On television, sport can feel like just another programme, and it's easy to get distracted by your phone. When you're there in person, you're completely absorbed, and the memories last far longer.",
        why: "The answers compare both options and reach a view. 'Each has its advantages', 'unbeatable for atmosphere', 'close-ups, replays and expert commentary', 'without question', 'get distracted' and 'completely absorbed' are precise and natural.",
      },
      {
        q: "Do you think professional athletes are paid too much?",
        tip: "Give a balanced view with reasons.",
        ideas: ["short careers", "income they bring in", "most athletes earn little"],
        sample: "It's a difficult one. When you compare a top footballer's salary with a nurse's, it does seem unfair. However, athletes' careers are very short, often over by their mid-thirties, and they're paid from the enormous income they bring in through tickets, broadcasting and sponsorship. So in purely economic terms, their pay reflects their market value, even if it doesn't reflect their value to society.",
        sample2: "Only the very top ones are. Most professional athletes, especially in less popular sports, earn quite modest salaries and have to find other jobs once they retire. It's just that we only hear about the few superstars who earn millions.",
        why: "Both answers give a balanced view with reasons. 'It's a difficult one', 'over by their mid-thirties', 'broadcasting and sponsorship', 'in purely economic terms', 'market value', 'modest salaries' and 'it's just that' show flexible and accurate language.",
      },
      {
        q: "How can hosting a major sports event benefit a city?",
        tip: "Explain the benefits and mention a risk.",
        ideas: ["visitors and local business", "new infrastructure", "the city's image; risk of debt"],
        sample: "In the short term, it brings a huge number of visitors, which boosts hotels, restaurants and local businesses. More importantly, cities often use these events as a reason to invest in infrastructure, such as new metro lines or improved roads, which residents benefit from for decades. Having said that, there are risks. Some cities have been left with enormous debts and empty stadiums that nobody uses once the event is over.",
        sample2: "Besides the economic side, there's an image benefit. A well-organised event can put a city on the map and change how the world sees it, which can attract tourists and investment for years. It can also make local people feel proud and encourage children to take up sport.",
        why: "The answers explain benefits with balance. 'In the short term', 'boosts', 'invest in infrastructure', 'Having said that', 'have been left with enormous debts', 'put a city on the map' and 'take up sport' show a wide, precise range.",
      },
    ],
    part3Study: {
      grammar: [
        ["Present perfect passive", "Some cities have been left with enormous debts", "Shows a present result of something done to them."],
        ["Gerund as the subject", "Being in the stadium is unbeatable for atmosphere", "Uses an -ing form as the subject."],
        ["'even if' for contrast", "even if it doesn't reflect their value to society", "Shows that something is true in spite of a condition."],
      ],
      vocab: [
        ["unpredictability", "the fact that you cannot know what will happen"],
        ["dedication", "hard work and commitment over a long time"],
        ["sponsorship", "money from a company in return for advertising"],
        ["infrastructure", "basic systems such as roads, transport and power"],
      ],
      phrases: ["a strong sense of belonging", "expert commentary", "market value", "take up sport"],
      idioms: [["put a city on the map", "make a city well known"]],
      sentences: ["Their pay reflects their market value, even if it doesn't reflect their value to society."],
    },
  },
  {
    id: "p2-disappointing-attraction",
    part: 2,
    topic: "places",
    title: "A tourist attraction that disappointed you",
    cue: "Describe a tourist attraction you visited that was disappointing.",
    points: ["what and where it was", "when you went there and who with", "what you expected it to be like"],
    explain: "and explain why you were disappointed.",
    thinking: [
      "Choose a place you can describe clearly: a famous beach, a waterfall, a theme park, a historic site or a viewpoint.",
      "Contrast your expectations (photos, reviews, friends' stories) with the reality.",
      "Stay balanced: mention one good thing, and finish with what you learned about travelling.",
    ],
    samples: [
      {
        approach: "Expectation → arrival → reality → why I was disappointed, and one positive",
        notes: ["a famous waterfall, three hours from my city", "last summer, with two classmates", "photos online: turquoise pool, nobody around", "dry season, a trickle, queues, litter, three fees", "edited photos; lovely drive and lunch; check the season"],
        text: `I'd like to talk about a famous waterfall that I visited last summer with two classmates. It's in a national park about three hours' drive from my city, and it appears on almost every list of the country's most beautiful natural sights.

Before we went, I'd seen dozens of photos of it on social media. They all showed a wide curtain of white water falling into a perfectly turquoise pool, surrounded by thick green forest and with hardly anyone around. I was expecting somewhere peaceful and almost magical, the kind of place where you could sit on a rock for hours and just listen to the water.

The reality was rather different. To begin with, we hadn't realised that we were going at the end of the dry season, so instead of a powerful waterfall, there was only a thin trickle running down the cliff. The pool was more brown than turquoise, and there were so many visitors that we had to queue to take a photo from the best viewpoint. On top of that, there was a fair amount of litter along the path, and we had to pay three separate fees: one for the park, one for parking and another for a short bridge to the viewpoint.

What disappointed me most, I think, was the gap between the image and the truth. I later discovered that many of the photos online had been heavily edited, and most had been taken during the rainy season.

That said, the day wasn't a complete waste. The drive through the mountains was spectacular, and we had a delicious lunch at a small family restaurant nearby. It taught me to do proper research before travelling, especially about the best time of year to visit, and to take social media pictures with a pinch of salt.`,
        why: {
          fc: "A clear contrast structure (expectation, reality, reason, lesson) that covers every point. Linking is varied and natural ('Before we went', 'The reality was rather different', 'To begin with', 'On top of that', 'That said').",
          lr: "Precise, descriptive vocabulary: 'a wide curtain of white water', 'turquoise', 'a thin trickle', 'queue', 'a fair amount of litter', 'heavily edited', 'spectacular', 'with a pinch of salt'.",
          gra: "Accurate range: past perfect ('I'd seen', 'hadn't realised'), past perfect passive ('had been heavily edited', 'had been taken'), 'so many… that', a cleft sentence ('What disappointed me most… was') and reduced relative clauses ('surrounded by thick green forest').",
          pr: "To imitate: an enthusiastic tone for the expectations, then a flatter, ironic tone for the reality; stress 'three separate fees' and pause before 'That said'.",
        },
        study: {
          grammar: [
            ["Past perfect passive", "many of the photos online had been heavily edited", "Shows something done before another past event."],
            ["Cleft sentence with 'What'", "What disappointed me most, I think, was the gap between the image and the truth", "Puts the focus on the main reason."],
            ["'so many… that' for a result", "there were so many visitors that we had to queue", "Shows a cause and its result."],
          ],
          vocab: [
            ["turquoise", "a blue-green colour"],
            ["trickle", "a very small, thin flow of water"],
            ["litter", "rubbish left on the ground"],
            ["spectacular", "extremely beautiful and impressive"],
          ],
          phrases: ["a fair amount of", "the dry season", "a complete waste", "do proper research"],
          idioms: [["with a pinch of salt", "without believing something completely"]],
          sentences: ["What disappointed me most, I think, was the gap between the image and the truth."],
        },
      },
      {
        approach: "A historic town abroad → hopes from a documentary → a commercial reality → why, and a better plan",
        notes: ["an old walled town in a neighbouring country", "two years ago, with my parents", "a documentary: quiet lanes, craftspeople, history", "souvenir shops, loud bars, high prices, no information", "felt cheated; next time stay overnight and hire a guide"],
        text: `The attraction I want to describe is an old walled town in a neighbouring country, which I visited with my parents about two years ago. It's listed as a world heritage site, and it's often described as one of the best-preserved historic towns in the region.

My expectations were very high, partly because I'd watched a documentary about it a few months before. The programme showed quiet stone lanes, traditional craftspeople making pottery and silk by hand, and old wooden houses where the same families had lived for centuries. As someone who loves history, I imagined wandering around for a whole day and learning about how people lived there hundreds of years ago.

When we arrived, though, it felt more like a shopping centre than a historic town. Almost every old house had been turned into a souvenir shop, a bar or a café, and many of them were selling exactly the same cheap, mass-produced goods. Several bars were playing loud music even in the middle of the afternoon, which completely ruined the atmosphere. Prices were also much higher than in the surrounding area, and when my father asked a shopkeeper about the history of the building, the shopkeeper simply shrugged.

What disappointed me most was the lack of information. There were very few signs or explanations, and the small museum was closed for renovation, so we left knowing hardly any more about the town's past than when we arrived. I felt a bit cheated, as if the history had become just a background for selling things.

To be fair, the architecture was still beautiful, especially early in the morning before the crowds arrived. If I went again, I'd stay overnight, explore at dawn and hire a local guide, because I'm sure the real story of the town is still there beneath the souvenirs.`,
        why: {
          fc: "Well organised around a clear contrast, covering all points and ending with a constructive suggestion. Cohesion is smooth ('partly because', 'When we arrived, though', 'What disappointed me most', 'To be fair', 'If I went again').",
          lr: "Wide and precise: 'world heritage site', 'best-preserved', 'craftspeople', 'mass-produced goods', 'ruined the atmosphere', 'closed for renovation', 'cheated', 'beneath the souvenirs'.",
          gra: "Accurate range: passive forms ('It's listed as', 'had been turned into'), past perfect ('had lived for centuries'), 'more like… than', a participle clause ('knowing hardly any more'), 'as if', and a second conditional to finish.",
          pr: "To imitate: a dreamy, slower pace for the documentary images, a sharper tone for the commercial reality, and clear stress on 'lack of information'.",
        },
        study: {
          grammar: [
            ["Passive with 'be turned into'", "Almost every old house had been turned into a souvenir shop", "Describes a change done to something."],
            ["Comparison with 'more like… than'", "it felt more like a shopping centre than a historic town", "Compares what something seemed to be."],
            ["Second conditional", "If I went again, I'd stay overnight", "Talks about an imagined future situation."],
          ],
          vocab: [
            ["best-preserved", "kept in the best condition"],
            ["craftspeople", "people who make things skilfully by hand"],
            ["mass-produced", "made in large numbers in a factory"],
            ["renovation", "repair work to make a building like new"],
          ],
          phrases: ["world heritage site", "ruined the atmosphere", "closed for renovation", "To be fair"],
          idioms: [["felt a bit cheated", "felt that you did not get what you were promised"]],
          sentences: ["I'm sure the real story of the town is still there beneath the souvenirs."],
        },
      },
    ],
    language: ["a thin trickle", "a fair amount of", "with a pinch of salt", "do proper research", "mass-produced goods", "ruined the atmosphere"],
    part3: [
      {
        q: "Why do tourist attractions sometimes fail to meet people's expectations?",
        tip: "Give two or three causes.",
        ideas: ["marketing and edited photos", "overcrowding after fame", "expectations built up too high"],
        sample: "One major reason is marketing. Tourism boards and travel companies naturally show places at their very best, on a sunny day with no crowds, and social media makes this worse, because people heavily edit their photos. Another factor is overcrowding. A place that was genuinely peaceful twenty years ago can become crowded and commercial once it becomes famous, so visitors find something quite different from what they've heard about.",
        sample2: "Sometimes the problem lies with the visitor rather than the place. If people build up an attraction in their minds for months, almost anything will feel like an anticlimax. Travellers who arrive with an open mind and few expectations tend to enjoy themselves far more.",
        why: "Both answers give developed causes. 'At their very best', 'makes this worse', 'heavily edit', 'overcrowding', 'commercial', 'lies with the visitor', 'build up… in their minds', 'anticlimax' and 'an open mind' show precise, flexible language.",
      },
      {
        q: "What problems can mass tourism cause for local people?",
        tip: "Explain two or three problems with examples.",
        ideas: ["rising rents", "crowds and noise", "environmental damage"],
        sample: "The most serious problem is often housing. When landlords can earn more by renting flats to tourists, rents rise and local families are gradually pushed out of the centre. Everyday life also becomes more difficult, with crowded buses, noise late at night and shops that sell souvenirs instead of things residents actually need. In some places, traditional ways of life slowly disappear because they've been turned into a show for visitors.",
        sample2: "There can be environmental damage too. Popular beaches and mountains often suffer from litter, water shortages and damaged paths, and the local community is usually left to deal with the consequences long after the tourists have gone home.",
        why: "The answers explain several problems with clear examples. 'Pushed out of the centre', 'everyday life', 'traditional ways of life', 'turned into a show', 'environmental damage', 'water shortages' and 'deal with the consequences' show a wide, accurate range.",
      },
      {
        q: "Should famous sites limit the number of visitors?",
        tip: "Give a view and consider the fairness of limits.",
        ideas: ["protect fragile places", "a better visit", "spread visitors, cheaper quiet times"],
        sample: "In many cases, yes. Some ancient buildings and natural areas are fragile, and if thousands of people walk through them every day, the damage can be permanent. A booking system with daily limits protects the site and also improves the experience, because visitors aren't constantly pushing through crowds. The challenge is to make sure limits don't turn these places into something only wealthy tourists can afford.",
        sample2: "I understand the idea, but I'd prefer other solutions first, like spreading visitors throughout the day and the year with cheaper tickets at quieter times. That way, more people can still enjoy the site without the overcrowding at peak periods.",
        why: "Both answers give a reasoned view with practical detail. 'Fragile', 'permanent', 'a booking system with daily limits', 'pushing through crowds', 'only wealthy tourists can afford', 'spreading visitors' and 'peak periods' are precise and natural.",
      },
      {
        q: "How might tourism change in the next twenty years?",
        tip: "Make two predictions and explain them.",
        ideas: ["lesser-known places", "virtual tours and AI planning", "fewer flights, slower travel"],
        sample: "I think it'll become more spread out. As famous places introduce limits and higher prices, travellers will probably look for lesser-known destinations, which could benefit smaller towns and rural areas. Technology will also play a bigger part. Virtual reality tours might let people explore fragile sites from home, and artificial intelligence could plan personalised trips that avoid the busiest times.",
        sample2: "I expect environmental concerns to reshape it. Long-haul flights may become more expensive because of carbon taxes, so people might take fewer but longer holidays, and travel closer to home by train. Slow, responsible tourism could well become the norm rather than a niche.",
        why: "The answers make reasoned predictions. 'Spread out', 'lesser-known destinations', 'play a bigger part', 'personalised trips', 'reshape', 'long-haul flights', 'carbon taxes', 'could well' and 'the norm rather than a niche' show a wide, precise range.",
      },
    ],
    part3Study: {
      grammar: [
        ["Passive with 'be pushed out'", "local families are gradually pushed out of the centre", "Focuses on the people who are affected."],
        ["Present perfect passive in a reason clause", "because they've been turned into a show for visitors", "Shows a past change that explains the present."],
        ["'could well' for a strong possibility", "Slow, responsible tourism could well become the norm", "Shows that something is quite likely."],
      ],
      vocab: [
        ["anticlimax", "a disappointing end after high expectations"],
        ["fragile", "easily damaged"],
        ["consequences", "the results of an action"],
        ["niche", "something only a small group is interested in"],
      ],
      phrases: ["at their very best", "an open mind", "peak periods", "long-haul flights"],
      idioms: [["build up an attraction in their minds", "imagine a place is much better than it really is"]],
      sentences: ["Travellers who arrive with an open mind and few expectations tend to enjoy themselves far more."],
    },
  },
  {
    id: "p2-unused-purchase",
    part: 2,
    topic: "objects",
    title: "Something you bought but rarely use",
    cue: "Describe something you bought that you rarely use.",
    points: ["what it is", "when and where you bought it", "why you bought it"],
    explain: "and explain why you do not use it very often.",
    thinking: [
      "Choose a real object with a story: exercise equipment, a kitchen gadget, a musical instrument or an expensive piece of clothing.",
      "Explain why you bought it, such as an advert, a sale, a new hobby or a salesperson's demonstration.",
      "Be honest and a little humorous about why you hardly use it, and say what you might do with it now.",
    ],
    samples: [
      {
        approach: "What it is → buying it in a sale → good intentions → why it gathers dust",
        notes: ["an exercise bike in my bedroom", "online New Year sale, two years ago", "resolution to get fit, gym prices up, 40% off", "boring, too hot, now a clothes rack", "badminton with friends instead; sell it or give it away"],
        text: `The thing I'd like to talk about is an exercise bike, which is currently standing in the corner of my bedroom with a pile of clothes hanging over the handlebars.

I bought it online about two years ago, in a big New Year sale. I'd just made my usual resolution to get fit, and the gym near my flat had put its prices up, so buying my own equipment seemed like the perfect solution. The advert showed a smiling young woman cycling in a bright, spacious apartment, and the bike was reduced by almost forty per cent, so I convinced myself it would pay for itself within a few months. I ordered it late one evening without really thinking it through.

For the first few weeks, I was very enthusiastic. I got up early, put on some music and cycled for half an hour before breakfast. Gradually, though, the routine started to slip. I found that cycling without actually going anywhere was incredibly boring, especially compared with exercising outdoors or in a class with other people. Then the weather got warmer, and my bedroom became too hot to exercise in. Before long, I was only using it once a week, and then not at all.

Now, if I'm honest, it's mainly an expensive clothes rack. Every time I see it, I feel slightly guilty, both about the money I spent and about my lack of willpower.

I think the main lesson I've learned is that equipment can't create motivation. What I really enjoy is exercising with friends, so these days I play badminton twice a week instead, which I actually look forward to. I'm planning to sell the bike or give it to my cousin, who has just started training for a triathlon and might get more out of it than I did.`,
        why: {
          fc: "A clear, honest story that covers every point in order and ends with a reflection and a plan. Linking is natural ('For the first few weeks', 'Gradually, though', 'Then', 'Before long', 'Now, if I'm honest').",
          lr: "Precise and humorous: 'handlebars', 'resolution', 'put its prices up', 'reduced by almost forty per cent', 'pay for itself', 'thinking it through', 'started to slip', 'willpower', 'get more out of it'.",
          gra: "Wide, accurate range: past perfect ('I'd just made', 'had put its prices up'), a gerund subject ('buying my own equipment seemed'), 'without' + -ing, a cleft sentence ('What I really enjoy is') and present perfect ('has just started').",
          pr: "To imitate: a light, self-mocking tone, stress on 'expensive clothes rack', and a slower, reflective pace for the lesson at the end.",
        },
        study: {
          grammar: [
            ["Gerund as the subject", "buying my own equipment seemed like the perfect solution", "Uses an -ing form as the subject of a sentence."],
            ["'without' + -ing", "without really thinking it through", "Shows something that did not happen."],
            ["Cleft sentence with 'What'", "What I really enjoy is exercising with friends", "Puts the focus on the main point."],
          ],
          vocab: [
            ["handlebars", "the part of a bicycle you hold to steer"],
            ["resolution", "a promise to yourself to do something"],
            ["spacious", "large, with a lot of room"],
            ["willpower", "the ability to control yourself and keep trying"],
          ],
          phrases: ["put its prices up", "pay for itself", "started to slip", "get more out of it"],
          idioms: [["thinking it through", "considering something carefully before deciding"]],
          sentences: ["The main lesson I've learned is that equipment can't create motivation."],
        },
      },
      {
        approach: "A gadget I wanted → the shop and the demonstration → why it seemed sensible → why it stays in the cupboard",
        notes: ["a coffee machine with a grinder and milk frother", "a department store, last year, after my first salary", "a demonstration: café-quality cappuccino, would save money", "loud, six parts to clean, a friendly café by my office", "only for guests; no more buying on impulse"],
        text: `I'm going to describe a coffee machine that I bought last year, shortly after I received my first salary from my current job. It's a shiny, silver machine with a built-in grinder and a milk frother, the kind you usually see in cafés rather than in people's kitchens.

I bought it in a large department store in the city centre. I'd only gone in to buy a birthday present for my sister, but on the way out I passed a stand where a salesperson was giving a demonstration. In about two minutes, the machine turned a handful of beans into a perfect cappuccino with a little heart drawn in the foam. I tasted it, and it was honestly as good as anything I'd had in a café. The salesperson pointed out that if I usually spent money on two coffees a day, the machine would save me a fortune in less than a year. It sounded completely logical, and since I was feeling rather pleased with my new salary, I bought it on the spot.

The trouble is that it's far more complicated in real life. The grinder is so loud that I can't use it early in the morning without waking my flatmate. More importantly, cleaning it properly takes ages: there are about six different parts to wash, and if you forget the milk frother, it starts to smell after a day or two. On top of that, there's a lovely little café right next to my office, where the owner knows my order and chats to me every morning, which is a far nicer start to the day than scrubbing a machine.

So now it sits in the cupboard most of the time, and I only take it out when friends come round at the weekend. It's taught me not to buy things on impulse, especially after a convincing demonstration.`,
        why: {
          fc: "Well organised, covering every point, with a clear contrast between the demonstration and real life. Cohesion is smooth ('but on the way out', 'The trouble is that', 'More importantly', 'On top of that', 'So now').",
          lr: "Precise, natural vocabulary: 'built-in grinder', 'milk frother', 'demonstration', 'save me a fortune', 'on the spot', 'takes ages', 'scrubbing', 'on impulse', 'convincing'.",
          gra: "Accurate range: past perfect ('I'd only gone in', 'I'd had'), a reported conditional ('if I usually spent… the machine would save'), 'so loud that', relative clauses ('where the owner knows my order') and present perfect for a lesson ('It's taught me').",
          pr: "To imitate: an excited pace for the demonstration, then a more matter-of-fact tone; stress 'six different parts' and 'on impulse'.",
        },
        study: {
          grammar: [
            ["Reported conditional", "if I usually spent money on two coffees a day, the machine would save me a fortune", "Reports an argument someone made in the past."],
            ["'so… that' for a result", "The grinder is so loud that I can't use it early in the morning", "Shows a cause and its result."],
            ["Present perfect for a lesson", "It's taught me not to buy things on impulse", "Shows the present result of a past experience."],
          ],
          vocab: [
            ["grinder", "a machine that crushes coffee beans into powder"],
            ["frother", "a device that makes milk light and full of bubbles"],
            ["demonstration", "showing how something works"],
            ["scrubbing", "cleaning by rubbing hard"],
          ],
          phrases: ["on the way out", "pointed out", "takes ages", "come round"],
          idioms: [["save me a fortune", "save me a lot of money"]],
          sentences: ["It's taught me not to buy things on impulse, especially after a convincing demonstration."],
        },
      },
    ],
    language: ["on impulse", "pay for itself", "save me a fortune", "started to slip", "takes ages", "get more out of it"],
    part3: [
      {
        q: "Why do people often buy things they do not need?",
        tip: "Give two or three causes.",
        ideas: ["advertising and discounts", "shopping to feel better", "comparing ourselves with others"],
        sample: "Advertising is a big part of it. Companies are extremely skilled at creating a sense that our lives would be better, easier or more glamorous with their product, and limited-time discounts make us feel we'll miss out if we don't act quickly. Emotions also play a role. Many people shop to cheer themselves up after a stressful day, and the pleasure of buying something new often matters more than the object itself.",
        sample2: "I think social comparison drives a lot of it. When we constantly see friends and influencers online with the latest phone or trainers, we start to feel that what we have isn't good enough, even if it works perfectly well.",
        why: "Both answers give developed causes. 'A big part of it', 'glamorous', 'limited-time discounts', 'miss out', 'cheer themselves up', 'social comparison', 'drives a lot of it' and 'perfectly well' show precise and natural language.",
      },
      {
        q: "Has online shopping made people spend more money?",
        tip: "Give a view and explain why.",
        ideas: ["buying with one tap", "it doesn't feel like real money", "easier to compare prices"],
        sample: "In many cases, I think it has. Online shops are designed to make buying as easy as possible: you can order something with a single tap, late at night, without even getting up. Because you don't hand over physical cash, it doesn't feel like real money. Recommendation systems also keep suggesting items you might like, so people end up buying far more than they planned.",
        sample2: "Not necessarily. Online shopping makes it much easier to compare prices and read reviews, so careful shoppers can actually save money. The real issue is self-control: people who shop impulsively in physical stores tend to do the same online, only more often.",
        why: "The answers give a clear view with explanation. 'As easy as possible', 'with a single tap', 'hand over physical cash', 'recommendation systems', 'end up buying', 'self-control' and 'shop impulsively' show a wide, accurate range.",
      },
      {
        q: "What can people do with items they no longer use?",
        tip: "Suggest two or three options and explain them.",
        ideas: ["sell second-hand", "donate to charity", "swap events, give to family"],
        sample: "There are plenty of options nowadays. Second-hand selling apps make it very easy to sell almost anything, from furniture to electronics, and you get some of your money back. Donating to charity shops or local organisations is another good choice, especially for clothes and books. Some communities also organise swap events, where people exchange things they no longer need, which is both sociable and good for the environment.",
        sample2: "I think the best first step is to ask friends and family. Something sitting unused in your cupboard might be exactly what a relative needs, and giving it to someone you know means you can be sure it'll actually be used rather than thrown away.",
        why: "Both answers suggest practical options with reasons. 'Plenty of options', 'second-hand selling apps', 'get some of your money back', 'swap events', 'both sociable and good for the environment' and 'rather than thrown away' are natural and precise.",
      },
      {
        q: "Do you think people will buy fewer things in the future?",
        tip: "Make a prediction and give reasons.",
        ideas: ["renting and sharing", "rising incomes in developing countries", "fewer but better things"],
        sample: "In wealthier countries, possibly. More young people are choosing to rent or share things like cars, tools and even clothes rather than own them, partly to save money and partly because of environmental concerns. However, in many developing countries, incomes are rising quickly, and people who can finally afford comfortable lives are understandably keen to buy more, so I doubt total consumption will fall any time soon.",
        sample2: "I think people will buy fewer but better things. As awareness of waste grows, I expect more shoppers to choose durable, repairable products that last for years, instead of cheap items that break quickly and end up in landfill.",
        why: "The answers make reasoned predictions with contrast. 'Rent or share', 'environmental concerns', 'understandably keen to', 'total consumption', 'any time soon', 'durable, repairable products' and 'end up in landfill' show a wide, precise range.",
      },
    ],
    part3Study: {
      grammar: [
        ["'as… as possible'", "make buying as easy as possible", "Means to the greatest degree that can be done."],
        ["'end up' + -ing", "people end up buying far more than they planned", "Shows an unplanned result."],
        ["'both… and'", "which is both sociable and good for the environment", "Joins two positive points."],
      ],
      vocab: [
        ["glamorous", "attractive and exciting"],
        ["impulsively", "suddenly, without thinking carefully"],
        ["durable", "able to last a long time"],
        ["landfill", "a place where rubbish is buried"],
      ],
      phrases: ["miss out", "cheer themselves up", "get some of your money back", "any time soon"],
      idioms: [["a big part of it", "one of the main reasons"]],
      sentences: ["Many people shop to cheer themselves up after a stressful day, and the pleasure of buying something new often matters more than the object itself."],
    },
  },
];
