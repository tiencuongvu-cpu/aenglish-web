import type { Part2Card } from "../types";

export const PART2_D: Part2Card[] = [
  {
    id: "p2-film",
    part: 2,
    topic: "media",
    title: "A film that made an impression",
    cue: "Describe a film that made a strong impression on you.",
    points: ["what the film was", "when and where you watched it", "what it was about"],
    explain: "and explain why it made a strong impression on you.",
    thinking: [
      "Keep the plot to three or four sentences; examiners want your reaction, not a full summary.",
      "Mention one scene in detail: it gives natural, vivid language.",
      "'Impression' can be emotional (it moved you) or intellectual (it changed how you think).",
    ],
    samples: [
      {
        approach: "Short plot → key scene → lasting effect",
        notes: ["Pixar film about memory & death (Mexico)", "cinema with family, Tet, 2018", "boy, music, family ancestors", "song for grandma scene, whole cinema cried", "talk about grandparents"],
        text: `I'd like to talk about an animated film called "Coco", which I saw at the cinema with my whole family during Tet a few years ago.

It's set in Mexico and tells the story of a twelve-year-old boy called Miguel who dreams of becoming a musician, even though his family has banned music for generations. On the Day of the Dead, he accidentally ends up in the land of the dead, where he meets his ancestors and discovers the real reason for the ban.

On the surface, it's a colourful, funny children's film, but it deals with some quite deep ideas, mainly memory and what happens to people after they die. In the story, the dead only continue to exist as long as someone in the living world remembers them.

The scene that made the strongest impression on me is near the end, when Miguel sings an old song to his great-grandmother, who is very old and has almost lost her memory. As he sings, she slowly starts to recognise the song and sing along. I remember that the whole cinema went completely silent, and then I could hear people crying, including my dad, who I'd never seen cry before.

I think it affected me so much because it connected directly to our own culture. In Vietnam we also have a strong tradition of honouring our ancestors, with altars and death anniversaries, but I'd never really thought about the meaning behind it. After the film, I started asking my grandparents more about their parents and their childhood, and I even recorded some of their stories on my phone. So in a way, a children's cartoon made me take my own family history much more seriously.`,
        why: {
          fc: "Efficient summary followed by an in-depth reaction; a clear focus on one scene and a meaningful personal consequence. Fluent and well paced.",
          lr: "Precise film vocabulary: 'animated film', 'set in', 'deals with', 'ancestors', 'recognise', 'sing along', 'honouring our ancestors', 'death anniversaries'.",
          gra: "Range and accuracy: passive ('It's set in'), relative clauses ('who I'd never seen cry before'), 'as long as' condition, past perfect.",
          pr: "To imitate: soft, slower delivery in the emotional scene, a pause after 'went completely silent', and clear stress on 'a CHILDREN'S cartoon'.",
        },
      },
      {
        approach: "Documentary that changed behaviour",
        notes: ["documentary on plastic in the ocean", "school screening, Grade 11", "plastic in whales, birds", "shocking images", "reduced plastic, school campaign"],
        text: `The film that made the strongest impression on me wasn't a blockbuster but a documentary about plastic pollution in the oceans. We watched it at school in Grade 11, as part of an environmental awareness week.

The documentary followed a team of journalists and scientists who travelled around the world to investigate where plastic waste ends up. They showed beaches in Asia completely covered in rubbish, and they explained how plastic breaks down into tiny pieces that fish eat, which means it eventually ends up in our food.

What really shocked me was one scene filmed on a remote island in the Pacific. Scientists were examining the bodies of young seabirds that had died, and their stomachs were full of bottle caps, lighters and pieces of plastic bags. Their parents had fed them the plastic, thinking it was food. The images were genuinely disturbing, and I remember that nobody in our class said a word for a few minutes after it finished.

It made such a strong impression because it turned something abstract into something concrete. I'd always known that plastic was bad for the environment, but I'd never really connected it with my own everyday habits, like the plastic cups from bubble tea shops.

After watching it, a few of my classmates and I started a small campaign at school to reduce single-use plastic. We persuaded the canteen to stop selling bottled water and encouraged students to bring their own bottles. It wasn't a huge change, but it was the first time I'd felt that I could actually do something about a global problem rather than just worrying about it.`,
        why: {
          fc: "Coherent progression from content to shocking detail to explanation to action. Ideas are linked logically, and the conclusion is thoughtful.",
          lr: "Precise topic vocabulary: 'blockbuster', 'documentary', 'environmental awareness', 'breaks down', 'remote', 'disturbing', 'abstract… concrete', 'single-use plastic'.",
          gra: "Wide range: relative clauses, participle clauses ('thinking it was food'), past perfect ('had died', 'I'd always known'), cleft ('What really shocked me was…').",
          pr: "To imitate: serious, measured tone for the disturbing scene, and stress on the contrast 'ABSTRACT… CONCRETE'.",
        },
      },
    ],
    language: ["it's set in", "it deals with", "on the surface", "made a strong impression on me", "genuinely disturbing", "abstract vs concrete"],
    part3: [
      { q: "Why do people enjoy watching films?", tip: "Several reasons, then the main one.", sample: "For most people it's escape: for two hours you can live in a completely different world and forget your own problems. Films are also social, something to share with friends or family. And the best ones help us understand other people's lives and feelings, which is something we can't easily do in daily life. For me personally, it's also a way to relax after a long week. A good film is one of the few things that holds my full attention without me checking my phone." },
      { q: "Is it better to watch films at the cinema or at home?", tip: "Compare and choose.", sample: "It depends on the film. Big action films or animations are much better on a huge screen with powerful sound, and there's something special about laughing or crying with a whole audience. But for quieter films, home is more comfortable, cheaper and you can pause whenever you like. Streaming has made home viewing the normal option for most people. That said, I think cinemas will survive as long as they offer something special, like premium seats or special events, because people still want a night out, not just a film." },
      { q: "Should governments support their national film industry?", tip: "Cultural argument + economic argument.", sample: "I think some support is worthwhile. Without it, cinemas might show only Hollywood films, and local stories, languages and actors would struggle to compete. Films also promote a country's culture abroad, which can encourage tourism. But the support should go to quality projects, not just to anyone with connections. South Korea is a good example: years of support for its film industry helped create films that are now famous worldwide, and that has boosted interest in Korean food, music and language too." },
      { q: "Can films teach us about history?", tip: "Yes, but with a limitation.", sample: "They can make history feel alive and encourage people to learn more. A good historical film can make you care about events you'd otherwise only see as dates in a textbook. The risk is that films change facts to make the story more dramatic, so viewers should treat them as a starting point rather than an accurate record. For instance, after watching a film about the war, I remember reading several books to find out what really happened, so in that sense, even an inaccurate film can be a useful first step." },
    ],
  },
  {
    id: "p2-job",
    part: 2,
    topic: "work-study",
    title: "A job you would like to do",
    cue: "Describe a job you would like to do in the future.",
    points: ["what the job is", "what the job involves", "what skills or qualities it needs"],
    explain: "and explain why you would like to do this job.",
    thinking: [
      "Use future and conditional forms: 'I'd like to', 'I hope to', 'If I became…'.",
      "'What it involves': describe a typical day, not just the job title.",
      "Your reasons should connect to your personality or experience.",
    ],
    samples: [
      {
        approach: "Typical day → qualities → personal reasons",
        notes: ["English teacher, secondary school", "lessons, planning, marking, clubs", "patience, clear explaining, creativity", "teacher in Grade 7 changed me", "make English less scary"],
        text: `The job I'd like to do in the future is to be an English teacher at a secondary school, which is what I'm studying for at the moment.

A teacher's job involves much more than standing in front of a class. On a typical day, a secondary teacher might teach four or five lessons to different age groups, so you have to adjust your language and activities for each one. Outside lessons, there's a lot of planning, marking homework and giving feedback, and many teachers also run clubs or meet parents. I'd especially like to run an English speaking club, because many students learn a lot of grammar but rarely get a chance to actually speak.

It needs several qualities. Patience is probably the most important, because students learn at very different speeds and some need the same thing explained five times in five different ways. You also need to be good at explaining things clearly and simply, and to be creative, because a lesson that bores teenagers is a lesson they'll forget immediately.

There are a few reasons I'd like to do it. The biggest one is my own Grade 7 English teacher. Before her class, I was terrified of speaking English, because I'd been laughed at for my pronunciation in primary school. She created a classroom where making mistakes was completely normal, and within a year I'd gone from refusing to speak to volunteering to answer. I'd love to do the same for other shy students.

I also simply enjoy the moment when someone suddenly understands something. I've had that experience tutoring younger students, and it's one of the most satisfying feelings I know. The salary isn't high, but I think it's one of the few jobs where you can see the difference you make every day.`,
        why: {
          fc: "Fully developed and coherent, covering every point with detail and moving naturally into a personal story. Speaks at length without strain.",
          lr: "Precise vocabulary: 'adjust', 'run clubs', 'terrified', 'laughed at', 'volunteering to answer', 'satisfying', 'the difference you make'.",
          gra: "Accurate range: passive ('I'd been laughed at'), past perfect ('within a year I'd gone from… to…'), conditionals, relative and reduced clauses.",
          pr: "To imitate: steady rhythm, stress on contrast ('REFUSING to speak… VOLUNTEERING to answer'), and clear /θ/ in 'something' and 'think'.",
        },
      },
      {
        approach: "Unusual job → research → motivation",
        notes: ["museum guide / education officer", "tours, workshops for children, write signs", "history knowledge, storytelling, English", "visited Vietnam Museum of Ethnology, great guide", "make history alive, tourists"],
        text: `A job I'd really like to do one day is to work as an education officer at a museum, ideally a history or culture museum here in Hanoi.

I think many people imagine museum work as quietly looking after old objects, but an education officer's job is very active. It involves designing activities and workshops for school groups, leading guided tours in different languages, writing the information panels next to exhibits so that they're interesting rather than dry, and sometimes organising special events, such as festival days for families.

To do it well, you'd need a few different skills. Obviously, good historical knowledge is essential, but storytelling is just as important, because people remember stories much more than dates. You'd also need strong English, since many visitors are international tourists, and the ability to adapt your explanation for a six-year-old or a university professor.

The idea came from a visit to the Museum of Ethnology when I was about fifteen. Our school group was given a tour by a young guide who brought every object to life. When she showed us a traditional house of one of the ethnic minority groups, she explained who had lived in it, how they cooked and what their children played, and suddenly it wasn't just an old house but somebody's home. It was the most memorable school trip I've ever had.

I'd like to do this job because it would combine three things I love: history, teaching and English. And I think museums are becoming more important, not less. In a world where everything is on a screen, a place where people can see and touch real things from the past is quite special, and I'd love to help people, especially children, feel that connection.`,
        why: {
          fc: "Clear, logical progression from duties to skills to inspiration to reasons, with an insightful final point. Sustained fluently with natural transitions.",
          lr: "Precise and less common vocabulary: 'education officer', 'information panels', 'exhibits', 'dry', 'ethnic minority', 'brought every object to life'.",
          gra: "Range: passive ('was given a tour'), conditionals ('you'd need'), relative clauses, comparatives ('more important, not less'), noun clauses ('who had lived in it').",
          pr: "To imitate: lively, enthusiastic tone in the museum story, and stress on the three things ('HISTORY, TEACHING and ENGLISH').",
        },
      },
    ],
    language: ["it involves", "on a typical day", "patience is essential", "bring something to life", "satisfying", "make a difference"],
    part3: [
      { q: "What do young people consider when choosing a career?", tip: "Several factors, then compare generations.", sample: "Salary and job security are still important, but many young people now also look for meaning and work-life balance. Their parents often chose stable jobs for life, whereas young people today are more willing to change careers or work freelance if they're unhappy. Technology plays a part too, because young people can see online how others live and work all over the world, and that makes them more aware of the choices they have." },
      { q: "Should parents influence their children's career choices?", tip: "Balanced opinion.", sample: "Parents can give useful advice, because they know their children well and have more experience of the working world. But the final decision should be the child's. If someone spends forty years in a job they chose only to please their parents, they're unlikely to be happy or particularly successful. In my own family, my parents worried at first about my choice, but they came round once they saw how committed I was, so I think a bit of patience on both sides helps." },
      { q: "Is it better to have one job for life or several different jobs?", tip: "Compare and conclude.", sample: "One job for life offers security and the chance to become a real expert. But changing jobs can help you learn more skills, find work that suits you and often earn more. In today's economy, where industries change quickly, I think most people will have several careers whether they plan to or not. So rather than looking for one perfect job, I think young people should focus on building skills that transfer easily from one field to another, like communication and problem-solving." },
      { q: "Which jobs do you think will disappear in the future?", tip: "Predict with reasons.", sample: "Jobs with repetitive, predictable tasks are most at risk, like data entry, some factory work and basic customer service, because machines and AI can already do them. Jobs that need empathy, creativity or complex physical skills, like nursing or plumbing, are much harder to automate. So I think the challenge for governments is to help people retrain in time, because losing a job to a machine at fifty can be very hard if nobody helps you find a new path." },
    ],
  },
  {
    id: "p2-goal",
    part: 2,
    topic: "work-study",
    title: "A goal you want to achieve",
    cue: "Describe an important goal you want to achieve.",
    points: ["what the goal is", "when you set this goal", "how you plan to achieve it"],
    explain: "and explain why this goal is important to you.",
    thinking: [
      "Choose a concrete goal with a time frame: a band score, a scholarship, a marathon, saving for something.",
      "The plan should have steps: this lets you use future forms and sequencing.",
      "Explain the deeper reason behind the goal.",
    ],
    samples: [
      {
        approach: "Goal → origin → step-by-step plan → why",
        notes: ["scholarship for master's in UK (TESOL)", "set after 2nd year, lecture by visiting professor", "IELTS 7.5, GPA, research, apply 2028", "learn new methods, bring back, family proud"],
        text: `One goal that's really important to me is to win a scholarship to do a master's degree in teaching English abroad, ideally in the UK.

I set this goal at the end of my second year at university, after a guest lecture by a professor from a British university. She talked about research on how children learn languages and about teaching methods I'd never heard of, and I remember thinking that I wanted to study at that level and then bring those ideas back to Vietnam.

I've broken the plan down into several steps. The first is my IELTS score: most scholarships require at least 7.0 overall, so I'm aiming for 7.5 to be safe, and I'm practising every day, especially speaking and writing. The second is keeping my grades high, because scholarship committees look closely at academic records. Thirdly, I'm trying to get some research experience, so I've joined a project with one of my lecturers on student motivation. Finally, I'm planning to apply in the autumn of my final year, which still gives me time to draft my personal statement properly and get feedback on it from my lecturers.

It's important to me for both professional and personal reasons. Professionally, I believe that studying in a different education system would make me a much better teacher, and I'd like to help train other teachers when I come back. Personally, nobody in my family has ever studied abroad. My parents grew up in a small village and left school quite young, so achieving this would mean a lot to them as well as to me. Even if I don't succeed the first time, I know that working towards it is already making me more disciplined and focused.`,
        why: {
          fc: "Well organised with clear sequencing ('The first… The second… Thirdly… Finally…') and well-developed reasons. Fluent, confident delivery of a complex plan.",
          lr: "Precise vocabulary: 'guest lecture', 'broken the plan down', 'aiming for', 'scholarship committees', 'academic records', 'personal statement', 'disciplined'.",
          gra: "Wide range of future forms ('I'm aiming for', 'I'm planning to apply'), present perfect, conditionals ('Even if I don't succeed…'), gerund subjects.",
          pr: "To imitate: clear, confident signposting stress, and say numbers carefully ('SEVEN point FIVE', 'eighteen MONTHS').",
        },
      },
      {
        approach: "Personal goal with a setback",
        notes: ["swim 1 km without stopping", "set last summer, nearly panicked at beach", "lessons, 3x week, pool", "progress 25m → 400m, fear of deep water", "safety, overcome fear, teach students"],
        text: `My goal might sound quite small compared with some people's, but it matters a lot to me: I want to be able to swim one kilometre without stopping by the end of next summer.

I set this goal last summer after a frightening experience at the beach in Sam Son. I'd gone into the sea with some friends, and the water suddenly got deeper than I expected. I can't swim properly, so I panicked and swallowed a lot of water before a friend pulled me back. I was fine, but I felt really embarrassed and quite shaken, because I'd always told myself that not being able to swim wasn't a big deal.

As soon as I got home, I signed up for adult swimming lessons at a public pool near my university. I go three times a week, early in the morning before classes. At first I could only manage about twenty-five metres, and I was still afraid of putting my face in the water. Now, after six months, I can swim about four hundred metres. My plan is to add fifty metres every few weeks, and next spring I want to start practising in open water with my instructor, because swimming in a pool is quite different from swimming in the sea.

This goal is important to me for a few reasons. The obvious one is safety. Vietnam has a long coastline and lots of rivers, and drowning is a serious problem, especially among children. The second reason is that I want to prove to myself that I can overcome a fear. And finally, as a future teacher, I'd like to be able to take students on school trips near water and feel confident that I could help if anything went wrong.`,
        why: {
          fc: "A clear narrative (incident → action → progress → plan) and three well-explained reasons. Sustained, natural flow with no loss of coherence.",
          lr: "Precise vocabulary: 'frightening', 'panicked', 'swallowed', 'shaken', 'not a big deal', 'open water', 'coastline', 'drowning', 'overcome a fear'.",
          gra: "Accurate range: past perfect, 'I can't swim properly, so…', future plans, comparison ('quite different from'), conditional ('if anything went wrong').",
          pr: "To imitate: tense, faster delivery in the beach story, then calm, slower delivery for the plan; clear stress on numbers.",
        },
      },
    ],
    language: ["I set this goal", "break it down into steps", "I'm aiming for", "working towards", "overcome a fear", "it would mean a lot to me"],
    part3: [
      { q: "Is it important for young people to set goals?", tip: "Benefits + a caution.", sample: "Yes, because goals give direction and help people decide how to spend their time. Without them, it's easy to drift. But goals should be realistic and flexible; if they're too ambitious or set by someone else, they can create a lot of stress and a sense of failure. Personally, I find that writing a goal down and telling a friend about it makes me far more likely to stick to it, because I don't want to admit that I gave up." },
      { q: "Why do people often fail to achieve their goals?", tip: "Several causes.", sample: "Often the goal is too vague, like 'get fit', with no clear steps. People also expect quick results and give up when progress is slow. And sometimes life simply gets in the way, with work, family or money problems. Breaking a goal into small, measurable steps helps a lot. Another trick is to focus on habits rather than results, such as walking for twenty minutes a day instead of aiming to lose ten kilos, because habits are things we can control every day." },
      { q: "Should schools teach students how to set goals?", tip: "Opinion + how.", sample: "I think it would be very useful. Many students only have one goal, passing the exam, and don't know how to plan for anything else. Teaching them to set short-term targets, track progress and reflect would help them become independent learners, which is useful long after school. In fact, some schools in other countries already ask students to keep a learning journal, and I think something similar would work well in Vietnam, especially in the last years of secondary school." },
      { q: "Do you think success is mainly about hard work or luck?", tip: "Balanced, with an example.", sample: "Both play a part. Hard work is usually necessary, but it isn't always enough, because people start with very different opportunities, like family income or where they're born. I'd say hard work increases your chances of being ready when luck comes along. My own view is shaped by my cousin, who failed an important exam twice and then succeeded on the third try, so I've seen how much persistence can change a result that seemed fixed." },
    ],
  },
  {
    id: "p2-tradition",
    part: 2,
    topic: "society",
    title: "A tradition in your country",
    cue: "Describe a tradition in your country that you like.",
    points: ["what the tradition is", "when it happens", "what people do"],
    explain: "and explain why you like it.",
    thinking: [
      "Explain the tradition as if to a foreign friend: define unfamiliar words.",
      "Mix general description with your own family's version.",
      "Your reason can be about family, meaning, food or memory.",
    ],
    samples: [
      {
        approach: "Explain to an outsider → my family → meaning",
        notes: ["making banh chung before Tet", "few days before Lunar New Year", "wrap rice, pork, beans in leaves, boil 10 hours overnight", "family sits by fire, stories", "togetherness, gratitude"],
        text: `I'd like to talk about the tradition of making banh chung, which is a square sticky rice cake that Vietnamese families traditionally prepare for Tet, our Lunar New Year.

It usually happens two or three days before Tet. The cake is made of glutinous rice, mung beans and fatty pork, wrapped tightly in green dong leaves and tied with bamboo string to keep its square shape. The square is said to represent the Earth, and according to legend, the cake was first made by a prince as a gift for his father, the king, to show gratitude for the land and its food.

In my family, it's a whole-day event at my grandparents' house. In the morning, the adults wash the leaves and soak the rice, and then everyone sits on the floor wrapping the cakes. My grandmother is incredibly fast and neat, whereas my cakes are always a bit lopsided, which everyone teases me about. In the evening, we put about twenty cakes into a huge pot over a wood fire, and they have to boil for around ten hours, so someone has to stay awake to add water and wood. That's always the best part: the cousins stay up late around the fire, eating snacks and listening to my grandfather's stories about Tet when he was young.

I like this tradition mainly because it brings everyone together. These days we're all busy, and it's much easier to buy banh chung at the market, but making it ourselves forces us to slow down and spend a whole day together. It's also a reminder of gratitude, for our ancestors and for having enough food, which is something my grandparents never take for granted.`,
        why: {
          fc: "Explains a cultural tradition clearly and in a logical order (what → legend → family version → meaning). Long turn sustained fluently with vivid detail.",
          lr: "Precise vocabulary: 'glutinous rice', 'mung beans', 'wrapped tightly', 'represent', 'according to legend', 'soak', 'lopsided', 'take for granted'.",
          gra: "Accurate use of passives ('is made of', 'is said to represent', 'was first made'), contrast ('whereas'), relative clauses, 'have to' for obligation.",
          pr: "To imitate: say Vietnamese names clearly then continue in natural English rhythm; warm intonation in the family part; stress on 'BRINGS everyone TOGETHER'.",
        },
      },
      {
        approach: "Lesser-known tradition, with personal memory",
        notes: ["Mid-Autumn Festival", "15th day of 8th lunar month", "lanterns, mooncakes, lion dances, children", "childhood: star lantern with dad", "now: volunteer for poor children"],
        text: `A tradition I really love is the Mid-Autumn Festival, which in Vietnam is mainly a celebration for children.

It takes place on the fifteenth day of the eighth month of the lunar calendar, when the moon is supposed to be at its fullest and brightest, so it's usually in September. Traditionally, it was a time when parents, who had been busy with the harvest, made up for lost time with their children.

On the night of the festival, children carry colourful lanterns, often in the shape of stars, fish or rabbits, and walk around the neighbourhood in groups. There are lion dances in the streets, with drums so loud you can feel them in your chest, and families sit together to eat mooncakes, which are round cakes filled with things like lotus seeds, beans or salted egg yolk, and drink tea while looking at the moon.

My favourite memories are from when I was about seven or eight. Every year my dad made me a star lantern by hand, using bamboo and red cellophane, with a candle inside. Other children had plastic lanterns that played music, and I was a bit jealous at the time, but now I realise his were much more special.

I like this tradition for two reasons. Firstly, it's one of the few celebrations that is completely centred on children, and it reminds adults to make time for them. Secondly, it's become a tradition of giving. For the last two years, I've volunteered with a student group that organises Mid-Autumn parties for children in a hospital in Hanoi, bringing lanterns and mooncakes. Seeing their faces when the lion dance comes in is one of the best feelings I know.`,
        why: {
          fc: "Coherent, detailed and engaging; the talk moves from facts to sensory description to personal memory to present-day meaning without hesitation.",
          lr: "Precise, culturally rich vocabulary: 'lunar calendar', 'harvest', 'made up for lost time', 'lion dances', 'lotus seeds', 'salted egg yolk', 'cellophane', 'centred on'.",
          gra: "Range: passive and 'supposed to be', relative clauses, participle phrases ('using bamboo…', 'bringing lanterns…'), present perfect ('it's become', 'I've volunteered').",
          pr: "To imitate: vivid, energetic delivery for the lion dance, clear pronunciation of 'lunar', 'harvest', 'cellophane', and a gentle, reflective tone at the end.",
        },
      },
    ],
    language: ["according to legend", "it is said to represent", "it brings everyone together", "make up for lost time", "centred on", "take for granted"],
    part3: [
      { q: "Why is it important to keep traditions alive?", tip: "Identity, connection, values.", sample: "Traditions connect us to previous generations and give us a sense of who we are, which matters more as the world becomes more global and similar. They also carry values, like respect for elders or gratitude, that might otherwise be forgotten. Without them, festivals would just be days off work. In Vietnam, for example, visiting relatives during Tet reminds young people where their families come from, and I think that sense of roots gives people a kind of stability in a fast-changing world." },
      { q: "Are young people less interested in traditions than older people?", tip: "Nuanced answer.", sample: "In some ways, yes, because they're busier and more influenced by global culture. But many young people are rediscovering traditions in new ways, like wearing the ao dai for photos at Tet or sharing traditional recipes online. So the form changes, but the interest hasn't disappeared. Social media has actually helped a lot here, because when young influencers show traditional crafts or clothes in a fresh way, their followers start to see these things as cool rather than old-fashioned." },
      { q: "Should traditions change over time?", tip: "Yes, with limits.", sample: "I think they have to, or they become irrelevant. Some old customs, like very expensive weddings or certain rules for women, deserve to change. The important thing is to keep the meaning, such as family unity, while adapting the form to modern life. Tet greetings are a good example: many families now send wishes by video call to relatives abroad, which is a new form, but the meaning, staying close to family, is exactly the same." },
      { q: "How does tourism affect traditional culture?", tip: "Positive and negative.", sample: "Tourism can help by giving communities money and a reason to preserve their crafts, festivals and buildings. But it can also turn culture into a performance, where traditions are simplified or done only for visitors. The best approach is when local people stay in control of how their culture is presented. In Hoi An, for instance, the lantern-making tradition has survived partly because tourists buy the lanterns, so in that case tourism has clearly helped a local craft stay alive." },
    ],
  },
  {
    id: "p2-good-news",
    part: 2,
    topic: "experiences",
    title: "Good news you received",
    cue: "Describe a time when you received some good news.",
    points: ["what the news was", "when and how you received it", "who you told first"],
    explain: "and explain how you felt about it.",
    thinking: [
      "Exam results, a job offer, a family member's news, a competition result all work.",
      "Build up the suspense: what you were doing, how you were waiting.",
      "Feelings: relief, disbelief, excitement, and how they changed over time.",
    ],
    samples: [
      {
        approach: "Suspense → news → reaction → feelings",
        notes: ["passed university entrance, ULIS", "July, results online, midnight", "website crashed, refreshed 1 hour", "told mum first, she cried", "relief, pride, then nervous"],
        text: `I'd like to describe the night I got my national exam results, which was when I found out I'd be able to study at the university I'm at now.

It was in July, after the national high school exam. The results were due to be published online at midnight, and I'd been waiting for weeks, going over every answer in my head and imagining the worst. That night I couldn't sit still. I sat in front of my laptop from about half past eleven, and when midnight came, the website crashed because hundreds of thousands of students were trying to log in at the same time. I must have refreshed the page a hundred times over the next hour.

At about ten past one, the page finally loaded. I typed in my candidate number, and my scores appeared. They were higher than I'd dared to hope, especially in English, and well above what I needed for my first-choice course. At first I just stared at the screen, because I genuinely didn't believe it. I checked my candidate number three times to make sure it was really mine.

The first person I told was my mum. She'd pretended to go to bed but was obviously still awake, because she came out of her room the second I called her. When she saw the screen she started crying, and then I started crying, and we woke up my dad, who was very confused.

My feelings changed over the next few days. First, there was just enormous relief that all the hard work had paid off. Then I felt proud, especially when I saw how happy my grandparents were. And after a week or so, I started feeling a bit nervous about moving to Hanoi and starting a completely new life, but in a good, exciting way.`,
        why: {
          fc: "Excellent narrative control: suspense builds naturally, the climax is clear, and the feelings are developed in time order. Fluent with natural discourse markers.",
          lr: "Natural, precise language: 'due to be published', 'imagining the worst', 'couldn't sit still', 'crashed', 'higher than I'd dared to hope', 'paid off'.",
          gra: "Wide range: past perfect passive ('I'd been accepted'), past perfect continuous ('I'd been waiting'), modal perfect ('I must have refreshed'), comparatives.",
          pr: "To imitate: build tension with pace (faster as midnight approaches), a pause before 'the page finally loaded', and natural humour in 'who was very confused'.",
        },
      },
      {
        approach: "Good news about someone else",
        notes: ["sister got scholarship to Japan", "phone call at work, last March", "couldn't speak, then shouted", "told parents together on video", "proud, worried, miss her"],
        text: `The good news I'd like to talk about wasn't actually about me; it was about my younger sister, Mai, who won a full scholarship to study engineering in Japan last March.

She'd applied about six months earlier, and the process was very long: an application, two exams and an online interview in English. She'd tried to stay calm, but we all knew how much she wanted it, because she'd been learning Japanese on her own for three years.

I was at my part-time job in a bookshop when she phoned me. I could hardly hear her at first, because she was speaking very fast and half laughing, half crying. When I finally understood that she'd got the scholarship, including tuition, accommodation and a monthly allowance, I shouted so loudly that a customer dropped the book she was holding. I had to apologise and go outside to finish the call.

That evening, we told our parents together on a video call, because they were visiting relatives in the countryside. My dad, who doesn't usually show much emotion, just kept repeating "I knew it, I knew it".

My feelings were quite mixed. Mostly I was incredibly proud of her, because I'd watched how hard she'd worked while still helping at home. I was also a bit worried, because she'd never lived away from home and Japan is a big change. And, if I'm honest, I felt a little sad, because we're very close and I knew I'd miss her. But that sadness was nothing compared with the happiness of seeing her dream come true.`,
        why: {
          fc: "Coherent story focused on another person, with a lively central scene and a nuanced, honest description of mixed feelings.",
          lr: "Precise vocabulary: 'full scholarship', 'tuition', 'accommodation', 'monthly allowance', 'half laughing, half crying', 'doesn't show much emotion', 'dream come true'.",
          gra: "Accurate range: past perfect simple and continuous, 'so loudly that…', reported meaning ('When I finally understood that she'd got…'), comparison ('nothing compared with').",
          pr: "To imitate: excited, faster pace for the phone call, then a slower, softer tone for 'if I'm honest, I felt a little sad'.",
        },
      },
    ],
    language: ["it was due to be published", "higher than I'd dared to hope", "it paid off", "half laughing, half crying", "mixed feelings", "a dream come true"],
    part3: [
      { q: "Why do people like sharing good news on social media?", tip: "Several motives.", sample: "Partly to reach everyone at once, especially family and friends who live far away. There's also the pleasure of receiving congratulations and likes, which makes the moment feel bigger. For some people, it's about how they want others to see them, which can turn into showing off. I think it's perfectly natural to want to share happy moments, but it's worth remembering that not everyone reading is having a good time, so a bit of modesty goes a long way." },
      { q: "Do the news media focus too much on bad news?", tip: "Opinion + reason.", sample: "I think they do, because bad news attracts more attention and clicks. Disasters and conflicts are important to report, of course, but constant negative news can make people anxious and give a false picture of the world, where things are actually improving in many areas, like health and poverty. That's why I appreciate news sites that include a section on solutions or positive stories. They don't hide the problems, but they remind readers that change is actually possible." },
      { q: "How should people deliver bad news to others?", tip: "Practical advice.", sample: "Honestly, but kindly. It's usually better in person or at least by phone rather than by message, and you should choose a private, calm moment. Giving the news clearly instead of hinting is kinder in the end, and offering support or next steps helps the other person cope. For example, when a doctor gives a patient difficult news, the best ones explain what happens next straight away, because uncertainty is often what frightens people most." },
      { q: "Has technology changed the way we receive important news?", tip: "Then vs now.", sample: "Completely. In the past, important news came by letter, phone call or newspaper, and it took time. Now we get exam results, job offers or even breaking world news instantly on our phones. That's convenient, but it also means news can arrive at bad moments, like in the middle of work. I think we've also lost a bit of the ceremony: opening an envelope with exam results used to be a real moment with family around you, whereas now it's just another notification." },
    ],
  },
  {
    id: "p2-nature-place",
    part: 2,
    topic: "nature",
    title: "A natural place you visited",
    cue: "Describe a beautiful natural place you have visited.",
    points: ["where it is", "when you went there", "what you did there"],
    explain: "and explain why you think it is beautiful.",
    thinking: [
      "Use descriptive language for landscape: limestone cliffs, emerald water, terraced fields, mist.",
      "Organise the description spatially (from where you stood, what you saw first, then further away).",
      "'Why beautiful' can include feelings of peace, scale or contrast with city life.",
    ],
    samples: [
      {
        approach: "Arrival → spatial description → feeling",
        notes: ["Ba Be Lake, Bac Kan", "last October, class trip", "boat, cave, waterfall, homestay", "calm green water, forest, mist", "peace, no phone signal"],
        text: `I'd like to describe Ba Be Lake, which is in Bac Kan province in the mountains of northern Vietnam. I went there last October on a three-day trip with my university class.

It's the largest natural lake in Vietnam, surrounded by a national park with thick tropical forest and limestone mountains. We arrived late in the afternoon after a long bus ride, and my first view of it was from the hillside above our homestay. The water was a very deep, calm green, almost like glass, and it reflected the mountains perfectly. A thin layer of mist was rising off the surface as the air cooled down.

The next morning we took a small wooden boat across the lake. Our guide was a local woman from the Tay ethnic group, who told us legends about the lake's origins as we went. We stopped at a cave that the river runs right through, which was cool and echoey inside, and then at a waterfall where some of my friends swam, although I only dared to put my feet in. In the evening we ate grilled fish from the lake and sticky rice cooked in bamboo tubes.

I think it's beautiful for a few reasons. Visually, it's the combination of water, forest and mountains, and the way the light changes throughout the day, from misty in the morning to bright green at midday and almost gold at sunset. But it's also the atmosphere. There's no traffic, very little phone signal and the only sounds are birds and the boat engines. Coming from Hanoi, where it's never really quiet, I found the silence almost strange at first, and then incredibly relaxing. It made me realise how rarely I'm somewhere truly peaceful.`,
        why: {
          fc: "Coherent description that moves naturally from arrival to activities to reflection; a long, fluent turn with good balance between detail and explanation.",
          lr: "Rich descriptive vocabulary: 'surrounded by', 'limestone', 'almost like glass', 'reflected', 'mist rising off the surface', 'echoey', 'bamboo tubes'.",
          gra: "Range: relative clauses ('that the river runs right through'), passives, 'as' time clauses, participle phrases, comparisons ('how rarely I'm somewhere truly peaceful').",
          pr: "To imitate: slower, calmer delivery for description, and clear stress on contrast ('NEVER really quiet… the SILENCE').",
        },
      },
      {
        approach: "Simple local place, carefully described",
        notes: ["rice fields near grandparents' village, Thai Binh", "every summer, harvest", "walk at sunset, fly kites, help harvest", "golden fields to horizon, storks", "childhood, open space"],
        text: `The natural place I find most beautiful isn't famous at all. It's the rice fields around my grandparents' village in Thai Binh province, which I've visited almost every summer since I was a small child.

The village is in the Red River Delta, so the land is completely flat, and the fields stretch as far as you can see, divided into small squares by narrow paths and irrigation channels. The best time to visit is in early summer, just before the harvest, when the rice has turned from green to gold.

When I'm there, I usually go for a walk along the paths at sunset, when it's cooler. When I was younger, my cousins and I used to fly kites made from newspaper and bamboo, and we'd chase dragonflies. Now I sometimes help my grandparents with the harvest, although I'm much slower than them and my back hurts after an hour.

There are a few things that make it beautiful to me. The first is the colour: at sunset, the whole landscape turns golden, and when the wind blows, the rice moves in waves, like the sea. There are often white storks standing in the fields, which makes it look like a painting. The second is the sense of space. In Hanoi, you can hardly ever see the horizon because of buildings, but there you can see for kilometres in every direction, and the sky feels enormous.

But I suppose the real reason is personal. That landscape is connected with all my childhood summers, so when I walk through it, I feel relaxed in a way that I don't feel anywhere else. It reminds me where my family comes from.`,
        why: {
          fc: "Clear, well-paced description with good organisation ('The first… The second… But the real reason…'). Personal and authentic, which helps fluency.",
          lr: "Precise vocabulary: 'Red River Delta', 'stretch as far as you can see', 'irrigation channels', 'harvest', 'dragonflies', 'storks', 'horizon'.",
          gra: "Accurate past habits ('used to fly', 'we'd chase'), present perfect, relative and participle clauses, comparison ('much slower than them').",
          pr: "To imitate: smooth linking in 'turns golden', 'moves in waves', and a calm, warm, slowing pace at the end.",
        },
      },
    ],
    language: ["surrounded by", "stretch as far as you can see", "almost like glass", "the sense of space", "truly peaceful", "breathtaking"],
    part3: [
      { q: "Why do people like to spend time in nature?", tip: "Physical and mental benefits.", sample: "Mostly because it's a break from the noise and pressure of modern life. Many studies suggest that time in green spaces lowers stress and improves mood. Nature also puts things in perspective: standing in front of a mountain makes everyday worries seem smaller. For people who grew up in the countryside, like my parents, it's also a way of returning to something familiar, so being in nature can feel like going home." },
      { q: "Does tourism damage natural places?", tip: "Yes, but it can be managed.", sample: "It often does, through litter, pollution and too many visitors, as we've seen at some beaches and caves in Vietnam. But tourism also gives governments and local people a financial reason to protect these places. Limiting visitor numbers and charging entry fees for conservation can balance the two. Ha Long Bay is a good example, where there are now rules on boats and waste. It isn't perfect, but it shows that managing tourism is possible when the government takes it seriously." },
      { q: "Should cities have more green spaces?", tip: "Opinion + benefits.", sample: "Definitely. Parks reduce heat and air pollution, give children space to play and give older people a place to exercise and socialise. In very dense cities like Hanoi, even small parks or tree-lined streets make a big difference to quality of life. There's an economic argument too: people are more likely to walk or cycle when streets are shaded and pleasant, which in turn reduces traffic and keeps people healthier." },
      { q: "How can children be taught to appreciate nature?", tip: "Practical ideas.", sample: "The best way is to take them outside regularly, not just to learn facts from books. School trips to farms or national parks, gardening projects and simple activities like counting birds help children feel connected to nature, and people tend to protect what they love. Parents can play a big part as well, simply by switching off screens at the weekend and taking their children to a park or the countryside, so that nature becomes a normal part of family life." },
    ],
  },
];
