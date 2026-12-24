import type { Part2Card } from "../types";

/** More Part 2 cards added 24 Dec 2026 for mocks 51+ (original, Academic IELTS style). */
export const PART2_Q: Part2Card[] = [
  {
    id: "p2-creative-person",
    part: 2,
    topic: "people",
    title: "A creative person you admire",
    cue: "Describe a creative person that you admire.",
    points: ["who this person is", "how you know them", "what creative things they do"],
    explain: "and explain why you admire this person.",
    thinking: [
      "Creative doesn't only mean artists: a cook, a teacher, a designer, a relative who fixes things.",
      "Give one or two concrete examples of what they made or did.",
      "Your reasons: original ideas, skill, using little money, helping others.",
    ],
    samples: [
      {
        approach: "An uncle who makes things from scrap",
        notes: ["my uncle Tuan, a mechanic", "family, visit him at weekends", "lamps and furniture from old bike parts", "sells some, teaches kids in the village", "turns rubbish into beauty, patient, generous"],
        text: `The person I'd like to talk about is my uncle Tuan, who runs a small motorbike repair shop in a town about an hour from where I grew up. He isn't a famous artist, but he's one of the most creative people I know.

I've known him all my life, of course, and when I was a child I spent part of every summer holiday at his house. His workshop was full of broken engines, chains and wheels, and I always thought of it as a messy, rather boring place. It was only when I got older that I noticed what he did in the evenings.

He makes beautiful objects out of scrap metal. For example, he turned an old bicycle wheel and some chains into a ceiling lamp, which now hangs in his living room. He's also made coffee tables from engine parts and little figures of animals from nuts and bolts. Over the last few years, people have started ordering pieces from him through social media, and a café in the city bought a whole set of lamps.

There are several reasons why I admire him. First of all, he sees possibilities where other people see rubbish. Where I'd see a rusty chain, he'd see the tail of a dragon. Secondly, he's incredibly patient. A single lamp can take him weeks, because he cleans and shapes every part by hand.

But what I admire most is how generous he is with his skills. Every Sunday afternoon, he lets children from the neighbourhood come to his workshop, and he shows them how to build simple toys from old materials. He says he wants them to understand that you don't need much money to make something beautiful.`,
        why: {
          fc: "Moves logically from who he is to how the speaker's view changed, then examples and three reasons building to the strongest. Very coherent and natural.",
          lr: "Precise vocabulary: 'workshop', 'scrap metal', 'nuts and bolts', 'sees possibilities where other people see rubbish', 'rusty', 'shapes every part by hand', 'generous with his skills'.",
          gra: "Varied, accurate grammar: present perfect ('I've known him all my life', 'He's also made'), 'It was only when ... that', parallel conditional contrast ('Where I'd see ..., he'd see ...'), 'lets' + object + verb.",
          pr: "To imitate: emphasis in the contrast 'rusty chain ... tail of a dragon', and warm, slower delivery in the final reason.",
        },
        study: {
          grammar: [
            ["'It was only when ... that'", "It was only when I got older that I noticed what he did in the evenings.", "Stresses the moment something became clear."],
            ["Parallel 'would' for contrast", "Where I'd see a rusty chain, he'd see the tail of a dragon.", "Contrasts how two people typically see things."],
            ["'let' + object + verb", "he lets children from the neighbourhood come to his workshop", "Allows someone to do something."],
          ],
          vocab: [
            ["scrap metal", "old metal that is thrown away"],
            ["rusty", "covered with a red-brown layer caused by water"],
            ["possibilities", "things that could happen or be done"],
            ["generous", "happy to give time, money or help"],
            ["workshop", "a room where things are made or repaired"],
          ],
          phrases: ["all my life", "out of scrap metal", "by hand", "what I admire most"],
          idioms: [["sees possibilities where other people see rubbish", "finds value in things others ignore"]],
          sentences: ["you don't need much money to make something beautiful"],
        },
      },
      {
        approach: "A teacher who made lessons creative",
        notes: ["Ms Mai, my literature teacher", "high school, two years", "turned poems into plays, songs, comics", "students who hated literature began to enjoy it", "original, brave, changed how I want to teach"],
        text: `I'd like to describe Ms Mai, who taught me literature for my last two years of high school. When people think of creative people, they usually imagine painters or musicians, but for me she's the best example of creativity I've seen.

Literature was one of the least popular subjects in my school. Most lessons involved copying the teacher's analysis of a poem into our notebooks and memorising it for the exam, and a lot of students found it deadly dull. Ms Mai refused to teach that way.

Instead, she found different ways to bring every text to life. When we studied a famous poem about soldiers saying goodbye to their families, she divided us into groups and asked us to turn it into a short play. Another time, we had to rewrite a classic story as a comic strip, and one group even turned a poem into a rap song, which she recorded and played at the school festival. She also invited an elderly writer from our town to talk about how he wrote, which made the subject feel real rather than something from a textbook.

What I admire most is that she took risks. Some parents and even other teachers thought her methods were a waste of time, because they didn't look like exam preparation. But she was confident that if students understood and enjoyed the texts, the results would follow. And she was right: our class got some of the best literature results in the school that year.

She's also a big reason why I decided to become a teacher. Whenever I plan a lesson now, I ask myself how Ms Mai would make it more interesting. I hope one day my own students will remember me the way I remember her.`,
        why: {
          fc: "Very coherent: a framing point about creativity, the problem, specific creative methods, the risk she took and the result, then the personal impact. Excellent use of 'Instead', 'Another time', 'What I admire most', 'And she was right'.",
          lr: "Precise, natural vocabulary: 'analysis', 'memorising', 'deadly dull', 'bring every text to life', 'comic strip', 'took risks', 'a waste of time', 'the results would follow'.",
          gra: "Wide range: superlatives, 'refused to', 'asked us to turn it into', relative clauses, reported belief with a conditional ('confident that if students understood ..., the results would follow'), 'the way I remember her'.",
          pr: "To imitate: lively intonation for the list of activities, clear contrastive stress on 'refused', and a confident tone for 'And she was right'.",
        },
        study: {
          grammar: [
            ["'refuse to' + verb", "Ms Mai refused to teach that way.", "Says someone would not do something."],
            ["Conditional inside reported belief", "she was confident that if students understood and enjoyed the texts, the results would follow", "Reports someone's belief about cause and effect."],
            ["'the way' + clause", "remember me the way I remember her", "Means 'in the same manner as'."],
          ],
          vocab: [
            ["analysis", "a careful study of something to understand it"],
            ["memorising", "learning something so you can remember it exactly"],
            ["comic strip", "a story told in a series of drawings"],
            ["methods", "ways of doing something"],
            ["creativity", "the ability to make new and original things"],
          ],
          phrases: ["bring every text to life", "took risks", "a waste of time", "a big reason why"],
          idioms: [["deadly dull", "extremely boring"]],
          sentences: ["Some parents and even other teachers thought her methods were a waste of time"],
        },
      },
    ],
    language: ["all my life", "by hand", "bring to life", "took risks", "deadly dull", "a waste of time"],
    part3: [
      {
        q: "Do you think creativity is something people are born with, or can it be learned?",
        tip: "Give a balanced view.",
        ideas: ["some natural talent", "practice and environment", "schools can help"],
        sample: "I think everyone is born with some creativity, but how much it develops depends on the environment. Children naturally invent games and stories, but if they're always told there's only one right answer, they gradually stop trying new ideas. With encouragement and practice, most people can become much more creative. I think the right conditions matter a lot. People tend to be most creative when they feel safe to make mistakes and have some free time, rather than being constantly busy and under pressure.",
        sample2: "Some people clearly have a special talent, like children who draw brilliantly at five. But creativity is also a habit: asking questions, trying things and not being afraid to fail. Those habits can definitely be taught.",
        why: "Both answers give a balanced, reasoned view with examples. 'Depends on the environment', 'only one right answer', 'gradually stop trying new ideas' and 'creativity is also a habit' show sophisticated reasoning and range.",
      },
      {
        q: "Which jobs need creativity the most?",
        tip: "Name a few, including some surprising ones.",
        ideas: ["designers, writers", "engineers, scientists", "teachers, doctors"],
        sample: "The obvious ones are artists, designers, writers and people in advertising. But I think creativity matters in almost every job. Engineers have to find new solutions to technical problems, and scientists need original ideas to design experiments. In business too, creativity is essential, because companies that only copy what others do rarely last, whereas those that find new ways to serve customers keep growing.",
        sample2: "I'd include jobs you might not expect, like teaching and nursing. A good teacher constantly invents new ways to explain things, and nurses often have to solve problems quickly with limited resources. Creativity isn't only about making beautiful things; it's about finding better ways to do things.",
        why: "The answers move from obvious to less obvious examples and explain each. 'Technical problems', 'original ideas', 'with limited resources' and the contrast 'isn't only about ...; it's about ...' show precise, flexible language.",
      },
      {
        q: "How can schools encourage children to be more creative?",
        tip: "Suggest practical ideas.",
        ideas: ["projects, open questions", "art, music, drama", "less memorising"],
        sample: "Schools could give students more open-ended projects, where there isn't a single correct answer. For example, instead of copying notes about a story, students could write a different ending or turn it into a short film. Subjects like art, music and drama should also be treated as seriously as maths. Teachers also need to praise original ideas, even when they're not perfect, because students quickly learn whether the school really values creativity or only the right answers in exams.",
        sample2: "Above all, teachers need time and freedom. If they're under pressure to cover a huge syllabus for exams, they'll stick to memorising. Reducing the amount of content would give both teachers and students more space to experiment.",
        why: "Both answers give practical suggestions with examples. 'Open-ended projects', 'a single correct answer', 'treated as seriously as', 'cover a huge syllabus' and 'stick to memorising' are precise and natural.",
      },
      {
        q: "Is technology making people more or less creative?",
        tip: "Consider both sides.",
        ideas: ["tools for creating, sharing", "copying, passive watching", "AI tools"],
        sample: "In some ways, more. Anyone with a phone can now edit videos, compose music or design graphics, and they can share their work with the world instantly. Many young people have discovered creative talents this way that they might never have found otherwise. Overall, I think technology is a tool, and whether it makes us more or less creative depends on whether we use it to make things or only to watch what others have made.",
        sample2: "In some ways less, because a lot of people mostly consume content rather than make it, scrolling for hours without creating anything. And AI tools can produce essays or images in seconds, so there's a risk that people stop developing their own ideas.",
        why: "The answers consider both sides with specific examples. 'Compose music', 'share their work with the world instantly', 'might never have found otherwise', 'consume content rather than make it' and 'there's a risk that' show sophisticated vocabulary.",
      },
    ],
    part3Study: {
      grammar: [
        ["'depends on' + noun", "how much it develops depends on the environment", "Says one thing changes with another."],
        ["'treated as seriously as'", "Subjects like art, music and drama should also be treated as seriously as maths.", "A passive with an equal comparison."],
        ["Unreal past with 'otherwise'", "that they might never have found otherwise", "Says what would not have happened without something."],
      ],
      vocab: [
        ["environment", "the conditions around you"],
        ["encouragement", "words or actions that give someone confidence"],
        ["syllabus", "the list of topics in a course"],
        ["consume", "use or watch, rather than make"],
      ],
      phrases: ["only one right answer", "with limited resources", "open-ended projects", "there's a risk that"],
      idioms: [["stick to", "continue doing something and not change"]],
      sentences: ["Creativity isn't only about making beautiful things; it's about finding better ways to do things."],
    },
  },
  {
    id: "p2-public-facility",
    part: 2,
    topic: "society",
    title: "A public place in your area that many people use",
    cue: "Describe a public facility in your area that many people use.",
    points: ["what the facility is", "where it is", "who uses it and how"],
    explain: "and explain why it is important to the local community.",
    thinking: [
      "Choose a park, sports centre, library, community hall or outdoor gym.",
      "Describe a typical day there: morning, afternoon and evening.",
      "Its importance: health, meeting people, free space, safety for children.",
    ],
    samples: [
      {
        approach: "A neighbourhood park through the day",
        notes: ["a small park with an outdoor gym", "between apartment blocks, near my home", "old people at 5 am, kids after school, teenagers at night", "free exercise, meeting place", "green space in a crowded city"],
        text: `The public facility I'd like to describe is a small park with an outdoor gym, right in the middle of the apartment blocks where my family lives.

It isn't very big, maybe the size of two football pitches, but it's used by an amazing number of people. There's a path around the edge, a children's playground, a few badminton courts and a row of simple exercise machines, which were installed by the city a few years ago.

What I find interesting is how the park changes throughout the day. At five in the morning, it's full of older people. Some walk quickly around the path, others do tai chi in groups, and a few play badminton before the heat starts. By eight o'clock, they've all gone home, and it's quiet for most of the day. Then, after school, it fills up with children on bikes and scooters, while their parents or grandparents chat on the benches. In the evening, teenagers use the exercise machines or just sit and talk, and you often hear music from someone's phone.

I think it's important to the community for several reasons. The most obvious one is health. Many people can't afford a gym membership, so having free equipment nearby encourages them to exercise regularly. It's also a safe place for children to play away from traffic, which is rare in a crowded city.

But I'd say its biggest value is social. In big apartment blocks, people often don't know their neighbours at all. In the park, they meet every day, and friendships form naturally. My grandmother, for example, has a whole group of friends she met there while walking in the mornings. Without the park, I think the neighbourhood would feel much lonelier.`,
        why: {
          fc: "Clear and well organised: what and where, a time-based description through the day, then reasons ending with the strongest. Time markers make it very easy to follow.",
          lr: "Precise, natural vocabulary: 'apartment blocks', 'playground', 'installed', 'tai chi', 'fills up', 'gym membership', 'friendships form naturally', 'lonelier'.",
          gra: "Accurate passives ('it's used by', 'were installed'), present perfect ('they've all gone home'), cleft 'What I find interesting is', contrasts with 'while', and a second conditional ending.",
          pr: "To imitate: a clear rhythm through the times of day, and stress on 'social' and 'lonelier' at the end.",
        },
        study: {
          grammar: [
            ["Present passive with 'by'", "it's used by an amazing number of people", "Focuses on the place, not the people."],
            ["Cleft with 'What I find'", "What I find interesting is how the park changes throughout the day.", "Introduces your main point."],
            ["Second conditional with 'Without'", "Without the park, I think the neighbourhood would feel much lonelier.", "Imagines the situation without something."],
          ],
          vocab: [
            ["facility", "a place or building provided for a purpose"],
            ["playground", "an outdoor area with equipment for children"],
            ["installed", "put in place, ready to use"],
            ["membership", "being a paying member of a club"],
            ["neighbourhood", "the area around your home"],
          ],
          phrases: ["right in the middle of", "throughout the day", "fills up with children", "away from traffic"],
          idioms: [["friendships form naturally", "people become friends without trying"]],
          sentences: ["Many people can't afford a gym membership, so having free equipment nearby encourages them to exercise regularly."],
        },
      },
      {
        approach: "A district library and community centre",
        notes: ["district library with a community room", "near the market, ten minutes' walk", "students study, retired people read newspapers, free classes", "free, quiet, air-conditioned, computers", "equal chances, brings generations together"],
        text: `I'd like to talk about the district library near my home, which is also used as a small community centre.

It's in a three-storey building next to the local market, about ten minutes' walk from my house. The ground floor has newspapers and magazines, the first floor is a reading room with long desks and a few computers, and the top floor has a community room that can be booked for free classes and meetings.

The library is used by very different groups of people. In the mornings, it's mostly retired people who come to read the newspapers and chat quietly, often with a cup of tea from the market. In the afternoons and evenings, especially before exams, the reading room is packed with secondary school and university students, because many of them don't have a quiet place to study at home. Upstairs, there are free activities almost every day, like computer classes for older people, English clubs for children and health talks run by local doctors.

I think it plays a really important role in the community. First of all, it gives everyone equal access to books, computers and the internet, whatever their income. For students from small, crowded homes, having a quiet, air-conditioned room can make a real difference to their results.

Secondly, it brings different generations together. I've helped with the computer classes a few times, and it was lovely to see teenagers patiently showing grandparents how to send photos to their families.

Finally, it's one of the few places in the city where you can spend hours without having to buy anything. Cafés and shopping centres all expect you to spend money, so a free, welcoming space like this is quite rare and, in my opinion, very valuable.`,
        why: {
          fc: "Logically ordered: location and layout, who uses it at different times, then three numbered reasons with a personal example. Signposting is clear and natural.",
          lr: "Precise vocabulary: 'district', 'three-storey', 'retired people', 'packed', 'equal access', 'whatever their income', 'make a real difference', 'generations', 'welcoming'.",
          gra: "Accurate passives ('is used as', 'can be booked', 'run by local doctors'), cleft 'it's mostly retired people who', 'whatever' + noun, present perfect for experience, 'without having to'.",
          pr: "To imitate: steady pacing for the layout description, and stress on 'equal access' and 'without having to buy anything'.",
        },
        study: {
          grammar: [
            ["Passive with a modal", "a community room that can be booked for free classes and meetings", "Says what is possible without naming who does it."],
            ["Cleft 'it's ... who'", "it's mostly retired people who come to read the newspapers", "Focuses on who does something."],
            ["'without having to' + verb", "you can spend hours without having to buy anything", "Says something is not necessary."],
          ],
          vocab: [
            ["district", "an area of a city"],
            ["retired", "no longer working because of age"],
            ["generations", "groups of people of about the same age"],
            ["access", "the chance to use something"],
            ["welcoming", "friendly to visitors"],
          ],
          phrases: ["ten minutes' walk", "packed with", "whatever their income", "make a real difference"],
          idioms: [["brings different generations together", "helps young and old people meet and connect"]],
          sentences: ["Cafés and shopping centres all expect you to spend money, so a free, welcoming space like this is quite rare"],
        },
      },
    ],
    language: ["right in the middle of", "fills up with", "away from traffic", "packed with", "whatever their income", "make a real difference"],
    part3: [
      {
        q: "Who should pay for public facilities like parks and libraries?",
        tip: "Give a view, maybe mixing sources.",
        ideas: ["government through taxes", "businesses can sponsor", "small fees for some services"],
        sample: "Mainly the government, through taxes. Parks and libraries benefit everyone, including people who couldn't afford to pay, so they should be free to use. If they depended on entrance fees, the people who need them most would be the first to be excluded. Local communities could also help to run some facilities, for example with volunteers keeping a library open in the evening, which lowers the cost and builds a sense of ownership.",
        sample2: "Mainly the government, but private companies could help, for example by sponsoring a playground or a reading room. That's fine as long as the facility stays free and the company doesn't control how it's used. Local residents can also contribute by volunteering or looking after the space.",
        why: "Both answers give a clear view with reasons and conditions. 'Benefit everyone', 'the first to be excluded', 'sponsoring', 'as long as the facility stays free' and 'looking after the space' are precise and natural.",
      },
      {
        q: "What public facilities do cities need more of?",
        tip: "Name a few and explain why.",
        ideas: ["green spaces", "public toilets, benches", "sports facilities"],
        sample: "Most big cities in my country need far more green space. Many neighbourhoods have almost nowhere for children to play or for people to walk safely. Parks also help cool the city down in summer, which is becoming more important as temperatures rise. I'd also like to see more public libraries and community centres, especially in new housing areas, where thousands of families move in but there's often nothing apart from shops and cafés.",
        sample2: "Often it's simple things that are missing, like clean public toilets, shaded benches and safe pavements. They're not exciting, but they make a big difference to elderly people and families with young children, who often avoid going out because of them.",
        why: "The answers name needs and justify them with clear reasons. 'Far more green space', 'almost nowhere', 'cool the city down', 'shaded benches' and 'make a big difference' show precise vocabulary and good reasoning.",
      },
      {
        q: "Why do some public facilities become run-down?",
        tip: "Give reasons and possible solutions.",
        ideas: ["no money for maintenance", "vandalism", "nobody responsible"],
        sample: "Often there's money to build something new, but not enough to maintain it afterwards. Equipment breaks, nobody repairs it, and people stop using the place. Sometimes it's also unclear which department is responsible, so complaints go nowhere. Poor design is another reason. A park with no shade or a sports field in an area nobody can reach easily will be used less and less, until nobody wants to spend money on it.",
        sample2: "Poor maintenance is one reason, and vandalism and littering play a part as well. When people don't feel a facility belongs to them, they don't look after it. Involving local residents, for example through neighbourhood groups that report problems, can help keep places in good condition.",
        why: "Both answers give developed reasons and a solution. 'Maintain it afterwards', 'complaints go nowhere', 'Vandalism and littering play a part', 'belongs to them' and 'keep places in good condition' are precise and natural.",
      },
      {
        q: "How do public facilities affect people's quality of life?",
        tip: "Talk about health, social life and equality.",
        ideas: ["exercise, health", "social contact", "fairness between rich and poor"],
        sample: "They make a huge difference. Free parks and sports areas encourage people to exercise, which improves both physical and mental health. Libraries and community centres give people places to learn and meet others, which helps reduce loneliness, especially among older people. In my own neighbourhood, a small park opened a few years ago, and it completely changed evening life there, with older people doing exercises and children playing where there used to be only traffic.",
        sample2: "Most of all, they make life fairer. Wealthy families can pay for private gyms and tutors, but public facilities give everyone similar opportunities. In that sense, a good park or library is one of the best signs of how much a city cares about its residents.",
        why: "The answers explain several effects with clear reasoning. 'Physical and mental health', 'reduce loneliness', 'make life fairer', 'similar opportunities' and 'In that sense' show sophisticated vocabulary and coherent argument.",
      },
    ],
    part3Study: {
      grammar: [
        ["Second conditional", "If they depended on entrance fees, the people who need them most would be the first to be excluded.", "Imagines a situation and its result."],
        ["'as long as' condition", "as long as the facility stays free", "Means 'only if'."],
        ["'In that sense'", "In that sense, a good park or library is one of the best signs", "Explains how your conclusion follows."],
      ],
      vocab: [
        ["excluded", "not allowed or not able to take part"],
        ["sponsoring", "paying for something in return for publicity"],
        ["vandalism", "deliberately damaging public property"],
        ["loneliness", "the sad feeling of being alone"],
      ],
      phrases: ["benefit everyone", "far more green space", "complaints go nowhere", "make life fairer"],
      idioms: [["play a part as well", "are also one of the causes"]],
      sentences: ["When people don't feel a facility belongs to them, they don't look after it."],
    },
  },
];
