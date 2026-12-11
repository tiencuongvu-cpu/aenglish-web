import type { Task2Prompt } from "../types";

export const TASK2_OPINION_A: Task2Prompt[] = [
  {
    id: "t2-opinion-01",
    task: 2,
    type: "opinion",
    topic: "education",
    title: "Typing instead of handwriting at school",
    prompt:
      "Some people think that schools should stop teaching children to write by hand and should teach them to type on a keyboard instead.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Key words: 'stop teaching handwriting' AND 'teach typing instead'. The proposal is to replace one skill with the other, not simply to add typing.",
        "You can disagree with the replacement while still accepting that typing matters. That is a clear, partly-agreeing position, but it must be stated in the introduction and kept the same to the end.",
        "Find ONE strong reason for each body paragraph: (1) handwriting helps young children learn and remember; (2) typing is essential, but it can be added without removing handwriting.",
      ],
      thesis:
        "Typing should be taught in every school, but it should be added to handwriting rather than replace it, because writing by hand supports early learning in a way a keyboard cannot.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase the proposal and give a clear position: mostly disagree.", develop: ["stop teaching handwriting → abandon handwriting lessons", "Position: typing yes, replacement no."] },
        { role: "Body 1", idea: "Handwriting helps young children learn (the main reason to keep it).", develop: ["Explain: forming letters by hand makes the brain attend to each shape and word.", "Example: a child copying new spelling words remembers them better than one tapping keys.", "Result: removing handwriting could slow reading and spelling.", "Link back: so handwriting is a learning tool, not just an old habit."] },
        { role: "Body 2", idea: "Typing is necessary, but it can sit beside handwriting (concession + answer).", develop: ["Explain: most adult writing is digital; slow typists are disadvantaged at work and in online exams.", "Example: teach touch-typing from around age nine, once handwriting is secure.", "Result: children gain both skills without losing either.", "Link: so the choice is not 'either/or'."] },
        { role: "Conclusion", idea: "Restate the position in new words.", develop: ["Keep handwriting in early years; add typing later."] },
      ],
      language: ["form letters by hand", "fine motor skills", "retain information", "touch-typing", "a digital workplace", "complement rather than replace", "an either/or choice"],
    },
    samples: [
      {
        approach: "Mostly disagree: add typing, keep handwriting",
        text: `In an age when most writing is done on screens, some argue that schools should abandon handwriting lessons and teach keyboard skills in their place. While I accept that typing is now an essential skill, I disagree that it should replace handwriting, because writing by hand plays a valuable role in how young children learn.

The strongest reason to keep handwriting is its effect on early learning. When a child forms each letter with a pencil, they have to pay close attention to its shape and to the order of the letters in a word, and this slow, physical process helps the word stay in their memory. A seven-year-old who copies out a list of new spelling words is therefore likely to remember them better than one who simply taps them on a tablet, where every letter appears with the same effortless touch. If schools dropped handwriting, then, they would be removing one of the tools that helps children learn to read and spell, not merely an old-fashioned habit.

Admittedly, it would be unrealistic to ignore typing. Almost all writing in adult life, from emails to reports, is produced on a keyboard, and many examinations are now taken on computers, so a child who types slowly will be at a real disadvantage later on. However, this is an argument for adding typing to the curriculum, not for removing handwriting. Children could learn to write by hand in their first years at school and then, from around the age of nine, be taught touch-typing as well. In this way, they would leave school with both skills rather than having to sacrifice one for the other.

In conclusion, although keyboard skills are indispensable today, they should complement handwriting rather than replace it, since writing by hand supports the learning that every other skill depends on.`,
        notes: {
          ta: "The position (disagree with replacing handwriting, but agree typing matters) is stated in the first paragraph, developed in both body paragraphs and repeated in the conclusion, so it is clear throughout. Each body paragraph has ONE idea that is fully extended: Body 1 explains why handwriting helps memory, gives a concrete example (the seven-year-old) and states the result. The concession in Body 2 is answered, not left hanging.",
          cc: "Every paragraph has a clear central topic ('The strongest reason…', 'Admittedly…'). Cohesion is achieved through reference and logic rather than a list of linkers: 'this slow, physical process', 'this is an argument for…', 'In this way'. 'therefore' and 'then' are placed inside sentences, which reads naturally.",
          lr: "Precise, natural collocations: 'abandon handwriting lessons', 'stay in their memory', 'effortless touch', 'at a real disadvantage', 'touch-typing', 'complement rather than replace', 'indispensable'. No forced rare words.",
          gra: "A wide range of structures used accurately: conditional ('If schools dropped handwriting, then, they would be removing…'), relative clauses ('where every letter appears…'), comparison ('likely to remember them better than one who…'), passive ('are now taken on computers'). No errors.",
        },
      },
      {
        approach: "Disagree: handwriting still has a place",
        text: `It has been suggested that, since computers are now everywhere, schools no longer need to teach children to write by hand and should focus on typing instead. In my view, this would be a mistake, because handwriting remains a practical skill that children will continue to need throughout their lives.

The main problem with the proposal is that it assumes keyboards are always available, which is far from true. In many everyday situations, people still rely on a pen: filling in a form at a bank or hospital, writing a quick note for a colleague, or taking notes in a meeting where opening a laptop would seem rude. Even in schools that have invested heavily in technology, devices run out of battery, networks fail and some families cannot afford a computer at home. A pupil who could only type would therefore be helpless in exactly the moments when technology is not there. Handwriting, by contrast, requires nothing more than a pen and a piece of paper, which makes it the most reliable form of writing we have.

It is true that typing is quicker for long documents and that employers expect it. Yet children growing up today usually become confident with keyboards through daily use, often before they are formally taught. What they will not pick up so easily outside school is neat, fluent handwriting, which takes years of guided practice to develop. For this reason, it makes more sense for schools to concentrate their time on the skill that children cannot learn on their own, while offering short typing courses to build speed and accuracy.

To conclude, I believe that handwriting should remain part of the curriculum. Typing is important, but it is not a complete replacement for a skill that works anywhere, at any time, without electricity.`,
        notes: {
          ta: "A clear, fully disagreeing position, developed with a different main idea from Sample 1: reliability and practicality rather than learning. The body paragraph gives three short, relevant examples and then draws the conclusion ('A pupil who could only type would therefore be helpless…'). The counter-argument is acknowledged and answered with a logical point (children learn typing anyway).",
          cc: "Progression is logical: problem with the proposal → acknowledging the other side → why the school's time is better spent on handwriting. Referencing is skilful ('exactly the moments when technology is not there', 'the skill that children cannot learn on their own'). Linkers are varied and not overused ('by contrast', 'Yet', 'For this reason').",
          lr: "Natural, less common phrases used precisely: 'far from true', 'invested heavily in technology', 'run out of battery', 'pick up', 'guided practice', 'without electricity'. The language is idiomatic but not showy.",
          gra: "Complex sentences are controlled: a colon introducing a list, non-defining relative clauses ('which makes it…', 'which takes years…'), 'What they will not pick up… is…' (cleft sentence), and a range of modals. Punctuation is accurate.",
        },
      },
    ],
  },
  {
    id: "t2-opinion-02",
    task: 2,
    type: "opinion",
    topic: "technology",
    title: "Will AI replace human translators?",
    prompt:
      "Translation software powered by artificial intelligence is improving quickly. Some people believe that, as a result, there will soon be no need for human translators or for learning foreign languages.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "There are TWO claims: no need for translators AND no need to learn languages. A Band 7+ answer must address both, even if not equally.",
        "Agreeing or disagreeing completely is fine. Disagree is easier to develop deeply: machines handle meaning, but not trust, culture or relationships.",
        "One paragraph per claim keeps each idea clear.",
      ],
      thesis:
        "AI will take over much routine translation, but people will still need human translators for high-stakes texts and will still benefit from learning languages themselves.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both claims; position: disagree with both.", develop: ["no need → become unnecessary / obsolete"] },
        { role: "Body 1", idea: "Translators: machines lack responsibility for high-stakes meaning.", develop: ["Explain: a small error in a contract or medical leaflet can be costly or dangerous.", "Example: a mistranslated dosage instruction.", "Result: organisations will pay a human to check and take responsibility.", "Link: the job changes (editing) rather than disappears."] },
        { role: "Body 2", idea: "Language learning: it builds relationships that software cannot.", develop: ["Explain: speaking someone's language shows respect and builds trust.", "Example: a business partner who makes the effort to speak Vietnamese at dinner.", "Result: learning a language gives access to culture and friendship, not just information."] },
        { role: "Conclusion", idea: "Restate: AI is a tool that changes these needs but does not remove them.", develop: [] },
      ],
      language: ["machine translation", "high-stakes documents", "take responsibility for", "a costly misunderstanding", "build rapport", "cultural nuance", "obsolete"],
    },
    samples: [
      {
        approach: "Disagree with both claims",
        text: `Thanks to artificial intelligence, translation apps can now turn a page of text into another language in seconds. This has led some people to predict that professional translators, and even language learning itself, will soon become obsolete. Although I agree that machines will take over a great deal of routine work, I disagree with both of these predictions.

Firstly, human translators will remain necessary wherever a mistake would be costly or dangerous. A machine can produce a fluent translation, but it cannot take responsibility for it, and it may misread an ambiguous phrase without any sign that something has gone wrong. Consider a leaflet explaining how much of a medicine to give a child: if a single figure or word is translated incorrectly, the consequences could be serious, and no pharmaceutical company would accept the excuse that the software made the error. For legal contracts, medical documents and official records, organisations will therefore continue to employ qualified people, even if those people increasingly spend their time checking and correcting machine output rather than translating from scratch. The profession is likely to change, in other words, rather than disappear.

Secondly, learning a foreign language offers far more than the ability to understand information. When someone speaks to another person in that person's own language, they show respect and effort, and this builds a kind of trust that no app can create. A foreign manager who can chat in Vietnamese with local colleagues over lunch, for example, will understand their jokes, their concerns and their way of doing things far better than one who communicates through a phone screen. Language learning, then, is a way of entering another culture, and that is not something software can do on our behalf.

In conclusion, AI translation is a powerful tool, but it will reshape the work of translators rather than replace them, and it will never make the personal value of learning a language disappear.`,
        notes: {
          ta: "Both parts of the claim are addressed in separate paragraphs, which is essential here: many candidates discuss only translators. The position is nuanced (agree machines take routine work; disagree with the predictions) and consistent. Each paragraph is developed with explanation, a concrete example and a result.",
          cc: "'Firstly' and 'Secondly' signal the two claims clearly, but most cohesion comes from referencing ('those people', 'this builds a kind of trust', 'that is not something software can do'). The paragraph-final sentences ('The profession is likely to change, in other words, rather than disappear') link each idea back to the question.",
          lr: "Topic vocabulary is precise and natural: 'routine work', 'ambiguous phrase', 'take responsibility for it', 'checking and correcting machine output', 'translating from scratch', 'reshape the work'. Collocations are accurate throughout.",
          gra: "A full range of structures with complete control: conditional inside a colon sentence, relative clauses, 'even if…', comparative structures ('far better than one who…'), and 'no company would accept the excuse that…'. No errors in grammar or punctuation.",
        },
      },
      {
        approach: "Partly agree: routine work yes, people no",
        text: `Artificial intelligence has made translation faster and cheaper than ever before, and some people now claim that human translators and foreign language learning will soon be unnecessary. In my opinion, this is true only for simple, everyday tasks; for anything that matters, human understanding will remain essential.

It must be admitted that, for ordinary purposes, machine translation is already good enough. A tourist reading a restaurant menu or a student checking the meaning of an online article no longer needs a dictionary, let alone a professional, and companies are already using software to translate routine emails and product descriptions. In this narrow sense, demand for human translation will certainly fall, and fewer people may choose to study a language purely in order to read basic information.

However, language is about much more than information, which is why the wider claim is mistaken. Meaning often depends on tone, humour and cultural background, and these are exactly the areas in which software is weakest. A novel translated by a machine might be accurate word by word, yet lose the jokes and the voice that made the original worth reading. In the same way, a diplomat who negotiates through an app will miss the hesitation in a reply or the polite refusal hidden behind a 'maybe'. People who learn another language gain the ability to notice such signals for themselves, and skilled translators are paid precisely because they can carry them from one language to another. As long as human communication remains subtle, these abilities will remain valuable.

In conclusion, while AI will replace much of the low-level translation that people once did, it will not make translators or language learning unnecessary, because the most important part of communication lies beyond the literal meaning of words.`,
        notes: {
          ta: "A clearly 'partly agree' position stated in the introduction and held throughout: agree for routine tasks (Body 1), disagree for anything subtle (Body 2). Both translators and language learners are covered. Ideas are extended with precise examples (the novel, the diplomat).",
          cc: "The two body paragraphs mirror the position: 'It must be admitted that…' then 'However, language is about much more…, which is why the wider claim is mistaken.' 'In this narrow sense' and 'In the same way' link ideas precisely. Paragraphing is logical.",
          lr: "Skilful and natural: 'let alone a professional', 'word by word', 'the voice that made the original worth reading', 'the polite refusal hidden behind a maybe', 'low-level translation', 'literal meaning'.",
          gra: "Varied complex structures: 'It must be admitted that…', 'which is why…', 'these are exactly the areas in which software is weakest', 'are paid precisely because…', 'As long as…'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-opinion-03",
    task: 2,
    type: "opinion",
    topic: "environment",
    title: "Ban single-use plastic",
    prompt:
      "The use of single-use plastic items, such as bags, bottles and straws, is causing serious harm to the environment. Some people think that governments should ban these products completely.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "'Ban completely' is a strong proposal. Agreeing completely is possible, but a careful writer may agree with bans for most items while noting exceptions (e.g. medical use).",
        "Pick ONE powerful reason for a ban: voluntary measures do not change habits fast enough.",
        "Second paragraph: answer the main objection (cost and convenience) to strengthen the position.",
      ],
      thesis:
        "Governments should ban most single-use plastics, because only a law changes habits quickly enough, and the objections about cost can be managed.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; position: largely agree.", develop: ["single-use plastic → disposable plastic items"] },
        { role: "Body 1", idea: "Voluntary approaches are too slow; a ban works at once.", develop: ["Explain: individuals keep using plastic because it is free and convenient.", "Example: plastic bag charges/bans that reduced use dramatically in many countries.", "Result: less waste in rivers and seas within a few years."] },
        { role: "Body 2", idea: "The main objection (cost, convenience, medical needs) can be handled.", develop: ["Explain: alternatives (paper, reusable bottles) exist and become cheaper with demand.", "Exception: hospitals keep sterile plastic.", "Result: small inconvenience vs lasting damage."] },
        { role: "Conclusion", idea: "Restate: ban with sensible exceptions.", develop: [] },
      ],
      language: ["disposable", "end up in rivers and oceans", "break down", "voluntary measures", "change consumer habits", "sterile equipment", "a modest inconvenience"],
    },
    samples: [
      {
        approach: "Agree: only a ban changes habits fast enough",
        text: `Disposable plastic items are cheap and convenient, but millions of tonnes of them end up in rivers and oceans every year. For this reason, some people argue that governments should prohibit them altogether. I largely agree with this view, as a ban is the only measure that changes behaviour quickly enough, although sensible exceptions will be needed.

The main argument for a ban is that softer approaches have proved too slow. For decades, people have been asked to recycle and to carry their own bags, yet the amount of plastic waste has continued to rise, simply because disposable items are free at the point of use and require no thought. A law, by contrast, removes the choice entirely. Where countries and cities have banned thin plastic bags, shoppers adapted within weeks, bringing reusable bags or buying paper ones, and the number of bags found on beaches fell sharply. If the same approach were extended to bottles, cups and straws, the flow of plastic into the environment could be reduced in a few years rather than over several generations.

Opponents claim that a ban would raise costs for businesses and make daily life less convenient. These concerns are real, but they are manageable. Alternatives such as paper straws, refillable bottles and glass containers already exist, and their prices tend to fall as demand grows. Moreover, a ban does not need to be absolute: hospitals, for instance, could continue to use sterile plastic equipment where hygiene genuinely depends on it. Compared with plastic that remains in the sea for hundreds of years, the inconvenience of carrying a water bottle seems a modest price to pay.

In conclusion, I believe governments should ban most single-use plastics, while allowing a small number of exceptions for essential uses such as healthcare.`,
        notes: {
          ta: "The position ('largely agree… although sensible exceptions will be needed') is precise and stays the same in every paragraph. Body 1 develops ONE idea (voluntary measures are too slow, laws work) with explanation, a real-world example and a projected result. Body 2 answers the strongest objection rather than just listing it.",
          cc: "Each paragraph opens with a clear topic sentence. Contrast is signalled precisely ('A law, by contrast,…'), and referencing ties ideas together ('These concerns are real, but they are manageable', 'the same approach'). Linking is natural, never mechanical.",
          lr: "Accurate topic vocabulary and collocations: 'free at the point of use', 'removes the choice entirely', 'the flow of plastic into the environment', 'sterile plastic equipment', 'a modest price to pay'. No repetition of 'plastic' without variation ('disposable items', 'single-use').",
          gra: "Range and control: present perfect for the time span ('have proved', 'has continued'), second conditional ('If the same approach were extended…'), 'Where countries… have banned…', 'Compared with…'. Error-free.",
        },
      },
      {
        approach: "Agree completely: the polluter should not decide",
        text: `Plastic bags, bottles and straws are often used for only a few minutes before being thrown away, yet they can pollute the natural world for centuries. I completely agree that governments should ban these products, because the damage they cause is paid for by everyone, not by the people who choose to use them.

The heart of the problem is that the true cost of single-use plastic is invisible to the buyer. When a customer accepts a free plastic bag, they enjoy all the benefit, while the cost of cleaning beaches, protecting wildlife and dealing with tiny plastic particles in drinking water falls on society as a whole, including future generations. In situations like this, where individual choices create shared harm, it is unreasonable to expect personal responsibility alone to solve the problem. Governments already ban harmful products such as leaded petrol for exactly this reason, and few people would now argue that this was the wrong decision. Single-use plastic should be treated in the same way.

Furthermore, a complete ban would push businesses to innovate. As long as cheap plastic is allowed, manufacturers have little reason to invest in alternatives, since any company that switches to more expensive packaging risks losing customers to its competitors. Once plastic is prohibited for all of them, however, the competition moves to finding the best substitute. Companies would then develop and mass-produce materials such as plant-based packaging, which would quickly become cheaper and better. In this way, a firm law would not only reduce pollution but also create new industries.

In conclusion, because single-use plastic harms everyone while benefiting only the user for a moment, I am convinced that a complete ban is both fair and effective.`,
        notes: {
          ta: "A fully agreeing position, consistent and well supported. The ideas are different from Sample 1 (shared cost, and innovation), showing that a Band 9 answer does not need a concession if the argument is complete. Each idea is extended to a clear conclusion ('Single-use plastic should be treated in the same way').",
          cc: "Logical progression within paragraphs: problem → why individuals won't fix it → precedent → conclusion. Body 2 uses a cause-and-effect chain ('As long as… since… Once… Companies would then…'). Referencing ('In situations like this', 'for exactly this reason') is skilful.",
          lr: "Sophisticated but natural: 'the true cost… is invisible to the buyer', 'falls on society as a whole', 'shared harm', 'leaded petrol', 'mass-produce', 'plant-based packaging'.",
          gra: "Wide range: participle phrase ('before being thrown away'), relative clause with 'where', 'it is unreasonable to expect…', 'As long as…', 'Once…', and 'not only… but also…'. All accurate.",
        },
      },
    ],
  },
  {
    id: "t2-opinion-04",
    task: 2,
    type: "opinion",
    topic: "health",
    title: "Tax unhealthy food",
    prompt:
      "Some people think that the best way to improve public health is to put a high tax on unhealthy foods and drinks, such as sugary drinks and fast food.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Key words: 'the BEST way'. You can agree that a tax helps but disagree that it is the best way. That is a precise position.",
        "Body 1: what a tax can do (price changes behaviour, raises money).",
        "Body 2: why it is not enough on its own (poorer families, habits, education and access to healthy food matter more).",
      ],
      thesis:
        "A tax on unhealthy food is a useful tool, but it is not the best way to improve public health, because making healthy choices easier matters more than punishing bad ones.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; partly agree: useful but not the best.", develop: [] },
        { role: "Body 1", idea: "A tax works because price changes behaviour.", develop: ["Example: sugar taxes led companies to reduce sugar in drinks.", "Result: the money can fund health programmes."] },
        { role: "Body 2", idea: "Not the best way: it punishes the poor and ignores access/habits.", develop: ["Explain: low-income families pay more of their income and may still lack cheap fresh food.", "Better: affordable fruit and vegetables, school meals, cooking lessons.", "Result: change lasts because people want it, not because they are forced."] },
        { role: "Conclusion", idea: "Restate: part of a wider strategy, not the best single way.", develop: [] },
      ],
      language: ["a levy on sugary drinks", "reformulate products", "price-sensitive", "low-income households", "a disproportionate burden", "affordable fresh produce", "long-term habits"],
    },
    samples: [
      {
        approach: "Partly agree: useful, but not the best way",
        text: `Rising rates of obesity and diabetes have led some people to argue that the most effective way to improve public health would be to tax sugary drinks and fast food heavily. Although I believe such a tax can be a useful tool, I do not think it is the best way to make a population healthier.

There is good evidence that higher prices change what people buy. Many shoppers are sensitive to small differences in price, so if a can of soft drink costs noticeably more than a bottle of water, some of them will switch. Perhaps more importantly, the threat of a tax can force manufacturers to act: when several countries introduced a levy on drinks with a high sugar content, many companies quickly reduced the amount of sugar in their products to avoid it. The money raised can also be spent on health campaigns or sports facilities. For these reasons, a tax certainly has a role to play.

However, it should be only one part of a wider strategy, because on its own it punishes unhealthy choices without making healthy ones any easier. Families on low incomes spend a larger proportion of their money on food, so they would feel the tax most, yet they often live in areas where fresh fruit and vegetables are expensive or hard to find. Making them pay more for fast food does not teach them to cook or put a cheap, healthy meal on their table. Measures such as free healthy school lunches, subsidies for fresh produce and practical cooking classes would tackle these deeper causes, and the habits they create are more likely to last, because people adopt them willingly rather than under financial pressure.

In conclusion, taxing unhealthy food can encourage better choices and fund useful programmes, but improving access to healthy food and education is a more effective and fairer way to improve public health.`,
        notes: {
          ta: "The writer notices the key words 'the best way' and gives a precise, partly agreeing position: useful, but not the best. Both sides of the position are developed in depth, and the conclusion matches the introduction exactly. Ideas are supported with a realistic example (manufacturers reducing sugar).",
          cc: "Body 1 ends with a summary sentence ('For these reasons, a tax certainly has a role to play'), and Body 2 begins by turning the argument ('However, it should be only one part of a wider strategy…'). Within paragraphs, ideas are linked through cause and effect ('so they would feel the tax most, yet…').",
          lr: "Precise topic vocabulary: 'levy', 'high sugar content', 'subsidies for fresh produce', 'tackle these deeper causes', 'under financial pressure'. Collocations are natural ('play a role', 'feel the tax most').",
          gra: "Accurate complex sentences: conditionals, relative clauses ('where fresh fruit… are expensive'), gerund subjects ('Making them pay more… does not teach…'), comparatives ('more likely to last'). No errors.",
        },
      },
      {
        approach: "Agree: price is the strongest signal",
        text: `Diet-related illnesses now place a heavy burden on health systems in many countries, and one proposed solution is to impose high taxes on unhealthy foods and drinks. I agree that this is the best available approach, because it changes the behaviour of both consumers and companies at the same time, which education campaigns alone have failed to do.

The first advantage of a tax is that it influences people at the exact moment they make a decision. Most people already know that sugary drinks and fried food are bad for them, yet health warnings and advertising campaigns have done little to reduce consumption, because knowledge is easily forgotten when someone is hungry and in a hurry. A price, on the other hand, is impossible to ignore. If a burger and chips cost considerably more than a sandwich and fruit, the healthier option becomes the sensible one for anyone watching their budget, especially young people with limited money. Over time, these everyday decisions add up to significant changes in a nation's diet.

The second, and perhaps greater, advantage is the effect on the food industry. Companies spend enormous sums making unhealthy products cheap, tasty and attractive, and individual consumers cannot compete with this. A tax changes the companies' calculations: to protect their sales, they have a strong reason to reduce sugar, salt and fat in their recipes and to promote healthier lines. Moreover, the revenue can be used to make healthy food cheaper, for example by funding free fruit in schools, so that the policy not only discourages bad choices but actively supports good ones.

In conclusion, although no single measure can solve the problem of poor diet, I believe a high tax on unhealthy food is the most effective because it reaches consumers, producers and public funds all at once.`,
        notes: {
          ta: "A clear, fully agreeing answer to 'the best way', supported by two well-chosen reasons: its effect on consumers at the moment of choice, and its effect on companies. The writer also addresses why the alternative (education) is weaker, which makes the 'best' claim convincing.",
          cc: "'The first advantage…' and 'The second, and perhaps greater, advantage…' structure the argument clearly while also ranking the ideas. Cohesive devices are used precisely ('on the other hand', 'Over time, these everyday decisions…', 'Moreover'). Paragraphing is ideal.",
          lr: "A wide, accurate range: 'place a heavy burden on', 'impossible to ignore', 'anyone watching their budget', 'add up to', 'changes the companies' calculations', 'healthier lines', 'revenue'.",
          gra: "Varied and accurate: present perfect ('have done little'), conditional, 'so that…', 'not only… but…', and a well-controlled colon. All sentences are error-free.",
        },
      },
    ],
  },
  {
    id: "t2-opinion-05",
    task: 2,
    type: "opinion",
    topic: "work",
    title: "A four-day working week",
    prompt:
      "Some people think that all employees should work four days a week instead of five, for the same pay.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Key words: 'ALL employees' and 'for the same pay'. 'All' is very broad: hospitals, shops and schools are open every day. That suggests a partly agreeing answer.",
        "Body 1: why it works for many office jobs (productivity, well-being).",
        "Body 2: why it cannot apply to all (services that run continuously; small businesses).",
      ],
      thesis:
        "A four-day week would benefit many office-based workers, but it cannot be applied to all employees, because many essential services need people every day.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; partly agree, focusing on 'all'.", develop: [] },
        { role: "Body 1", idea: "For many desk jobs, it raises productivity and well-being.", develop: ["Explain: people work more efficiently when rested; fewer unnecessary meetings.", "Example: trials where companies kept output the same.", "Result: lower stress, fewer sick days."] },
        { role: "Body 2", idea: "It cannot work for all jobs.", develop: ["Explain: hospitals, shops, transport run seven days; same pay with fewer days means hiring more staff.", "Example: a small café cannot pay extra staff.", "Result: should be encouraged, not imposed on everyone."] },
        { role: "Conclusion", idea: "Restate: promote it where possible, not as a universal rule.", develop: [] },
      ],
      language: ["productivity", "output", "burnout", "work-life balance", "essential services", "round-the-clock", "staffing costs", "impose / mandate"],
    },
    samples: [
      {
        approach: "Partly agree: good for many, impossible for all",
        text: `In recent years, several companies have experimented with a four-day working week, and some people now believe that every employee should work four days instead of five without any reduction in salary. While I agree that this change would benefit many workers, I do not believe it could be applied to all employees.

For many office-based jobs, a shorter week has clear advantages. Much of the work done in offices depends on concentration rather than hours spent at a desk, and people who are well rested tend to work faster and make fewer mistakes. A shorter week also encourages companies to cut unnecessary meetings and focus on what really matters. In several trials, firms that moved to a four-day week found that their output stayed the same, while their staff reported lower stress and took fewer days off sick. For employers in these sectors, the change could therefore pay for itself through higher productivity and better staff retention.

However, the word 'all' is where the proposal breaks down. Hospitals, public transport, care homes and shops must operate every day, and in many cases around the clock. A nurse cannot simply complete five days of patient care in four, because patients need attention whenever they are ill. To give such workers an extra day off on the same pay, employers would have to hire additional staff, which would be extremely expensive for public services and might force small businesses, such as a family-run café, to close altogether. A rule that suits a software company could therefore be damaging when imposed on a restaurant or a hospital.

In conclusion, I believe a four-day week should be encouraged in jobs where it can raise productivity, but it would be unrealistic to make it compulsory for every employee.`,
        notes: {
          ta: "The answer focuses on the exact wording of the question ('all employees', 'same pay'), which produces a precise, well-justified partly agreeing position. Body 1 and Body 2 each develop one idea fully with explanation, evidence and consequence. The conclusion restates the same position.",
          cc: "The sentence 'However, the word all is where the proposal breaks down' is a highly effective topic sentence that links Body 2 to the question. Referencing ('these sectors', 'such workers', 'A rule that suits…') makes the text flow without overusing linkers.",
          lr: "Natural, precise collocations: 'well rested', 'cut unnecessary meetings', 'pay for itself', 'staff retention', 'around the clock', 'family-run café', 'make it compulsory'.",
          gra: "A broad range of structures with full control: comparatives, infinitive of purpose ('To give such workers…'), relative clauses, 'might force… to close', and a cleft-like sentence ('the word all is where…'). Error-free.",
        },
      },
      {
        approach: "Agree: work less, achieve more",
        text: `The five-day working week was designed more than a century ago for factories, and some people now argue that it should be replaced by a four-day week with no loss of pay. I agree with this proposal, because a shorter week would make workers more productive and would also give them time to live healthier and more balanced lives.

The most persuasive argument is that working longer does not mean achieving more. When people know they have only four days to complete their work, they tend to plan more carefully, avoid distractions and refuse tasks that add little value. Studies of companies that have tried a shorter week have found that, in many cases, their output remained stable or even improved, because tired employees who spent the fifth day half-focused were replaced by rested employees who were fully engaged for four. Employers would also gain in other ways: staff who feel trusted are less likely to resign, which saves the considerable cost of recruiting and training replacements. Even services that never close, such as hospitals, already organise their staff in shifts, so they could move to four-day rotas, and part of the cost of the extra staff needed would be recovered through lower sick leave.

A longer weekend would also have benefits beyond the workplace. Many employees currently spend their two days off catching up on housework and errands, leaving little time for rest, exercise or their families. An extra free day would allow them to see a doctor, care for children or elderly parents, or simply recover from the week. In the long run, this could reduce stress-related illness, which already costs economies billions in lost working days. A society in which people are less exhausted is likely to be both healthier and happier.

In conclusion, although round-the-clock services such as hospitals would need to reorganise their rotas, I believe all employees should work four days a week on full pay, as this would improve both their productivity and their quality of life.`,
        notes: {
          ta: "A clear, agreeing position supported by two distinct, well-developed ideas: productivity at work, and benefits to health and family life. The conclusion briefly acknowledges the practical difficulty (some industries must adapt) without changing the position, which shows a mature response.",
          cc: "Paragraphs are clearly organised by idea. Body 1 uses a contrast that makes the logic vivid ('tired employees who spent the fifth day half-focused were replaced by rested employees who were fully engaged for four'). Linking ('also', 'In the long run', 'this could reduce…') is varied and accurate.",
          lr: "Idiomatic and precise: 'add little value', 'half-focused', 'fully engaged', 'catching up on housework and errands', 'stress-related illness', 'lost working days'.",
          gra: "Complex sentences are flexible and accurate, including passive voice ('were replaced by'), relative clauses ('which saves the considerable cost…'), participle clause ('leaving little time for rest'), and 'A society in which…'. No errors.",
        },
      },
    ],
  },
  {
    id: "t2-opinion-06",
    task: 2,
    type: "opinion",
    topic: "work",
    title: "Older people should keep working",
    prompt:
      "In many countries, people are living longer. Some people think that the retirement age should be raised so that older people continue to work for more years.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Topic: raising the retirement age. Think of the reasons governments propose it (pension costs, labour shortages) and the people it affects (manual workers vs office workers).",
        "A strong, nuanced position: agree with raising it gradually, but with flexibility for physically demanding jobs.",
        "Body 1 = why it is necessary; Body 2 = how to make it fair.",
      ],
      thesis:
        "The retirement age should rise gradually because longer lives make current pensions unaffordable, but the rule must allow flexibility for people in physically demanding jobs.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; agree, with a condition.", develop: [] },
        { role: "Body 1", idea: "Pensions are unaffordable when retirement lasts decades.", develop: ["Explain: fewer workers support more retirees.", "Example: someone retiring at 60 may draw a pension for 25 years.", "Result: higher taxes on the young or lower pensions; working longer is fairer."] },
        { role: "Body 2", idea: "Fairness: a builder at 67 is not an office worker at 67.", develop: ["Explain: physical jobs wear the body out.", "Solution: earlier retirement or lighter roles for them; part-time options.", "Result: the change is accepted because it is fair."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["life expectancy", "the pension system", "the working-age population", "draw a pension", "physically demanding", "phased retirement", "part-time"],
    },
    samples: [
      {
        approach: "Agree, with flexibility",
        text: `As life expectancy continues to rise, a growing number of people are arguing that the age at which workers retire should also be raised. I agree that this is necessary, but I believe the change must be introduced gradually and with flexibility for people whose jobs are physically demanding.

The main reason for raising the retirement age is that current pension systems were designed for much shorter lives. When many state pensions were introduced, people typically lived for only a few years after they stopped working, whereas today someone who retires at sixty may draw a pension for twenty-five years or more. At the same time, birth rates have fallen, so there are fewer people of working age paying taxes to support each retired person. Unless people work for longer, governments will be forced either to raise taxes on younger workers or to reduce pensions, both of which would cause hardship. Asking healthy older people to work a few more years is, in my view, the fairer way to share the cost.

Nevertheless, a single retirement age for everyone would be unjust. An accountant can usually continue working comfortably into their late sixties, but a construction worker or a nurse who has spent forty years lifting and standing may be physically worn out long before then. A fair system would therefore allow people in such occupations to retire earlier, or to move into lighter roles such as training younger staff. Offering part-time work in the final years before retirement would also help, as it allows older employees to contribute their experience without the strain of a full-time job.

In conclusion, the retirement age should be raised to keep pensions affordable, but the policy must take account of the different demands that different jobs place on the human body.`,
        notes: {
          ta: "A clear, conditional agreement stated at the start and maintained. Body 1 explains the financial logic in depth (longer lives + fewer workers → two bad options → working longer is fairer). Body 2 develops the condition with specific, realistic solutions rather than vague ideas.",
          cc: "Ideas progress logically and each paragraph has a single clear topic. 'At the same time', 'Unless…', 'Nevertheless', 'therefore' are used precisely. Referencing ('both of which', 'such occupations', 'before then') connects sentences smoothly.",
          lr: "Accurate topic-specific vocabulary: 'life expectancy', 'draw a pension', 'birth rates', 'cause hardship', 'physically worn out', 'lighter roles', 'without the strain of'. Natural collocations throughout.",
          gra: "A wide range of complex structures, all accurate: 'whereas', 'Unless…', 'either to… or to…', 'both of which would…', gerund subject ('Asking healthy older people… is…'). No errors.",
        },
      },
      {
        approach: "Disagree: choice, not compulsion",
        text: `Because people are living longer, some governments plan to raise the age at which citizens can retire and receive a pension. Although I understand the financial pressures behind this idea, I disagree with it, because a higher official retirement age would harm both the workers who are least able to continue and the young people who are trying to start their careers.

My first concern is that life expectancy is not the same for everyone. Average figures hide large differences between social groups: people in well-paid professional jobs tend to live considerably longer and stay healthier than those in low-paid manual work. If the retirement age is raised for all, the people who have worked hardest physically will spend more of their remaining healthy years at work and enjoy fewer years of retirement. In effect, the policy would ask the poorest workers to pay the highest price for a problem they did not create, which seems deeply unfair.

A second problem is the effect on younger generations. When older employees are required to stay in their jobs for longer, fewer senior positions become available, and promotions for younger staff are delayed. In countries where youth unemployment is already high, this could make it even harder for graduates to find secure work. A better approach would be to keep the current retirement age but make it easier for those who want to continue working to do so, for instance through part-time contracts and tax benefits. Many healthy older people would gladly accept, and their decision would be a choice rather than an obligation.

In conclusion, while pensions must be made affordable, I believe that forcing everyone to work longer is the wrong solution; encouraging voluntary later retirement would be both fairer and more effective.`,
        notes: {
          ta: "A fully disagreeing position, clearly presented and supported with two different, well-developed ideas (unequal life expectancy, and the impact on young workers). Proposing a realistic alternative strengthens the argument without changing the position.",
          cc: "'My first concern…' and 'A second problem…' introduce the two ideas. Inside paragraphs, cohesion comes from logical chains ('If… will… In effect…'; 'When… fewer… and…'). Referencing ('this could make it even harder', 'their decision') is accurate.",
          lr: "Precise and sophisticated: 'hide large differences between social groups', 'pay the highest price', 'senior positions', 'youth unemployment', 'secure work', 'a choice rather than an obligation'.",
          gra: "Controlled complex structures: passive ('are required to stay'), conditional, relative clauses ('a problem they did not create'), 'make it easier for those who want… to do so', and contrast ('while…'). Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-opinion-07",
    task: 2,
    type: "opinion",
    topic: "government",
    title: "Prison and young offenders",
    prompt:
      "Some people believe that sending young people who commit crimes to prison is not the best way to stop them from offending again. They think there are better alternatives.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "The statement says prison is not the best way, so AGREE = support alternatives; DISAGREE = support prison. Be careful not to confuse the direction.",
        "Body 1: why prison can make young offenders worse (criminal contacts, lost education, record).",
        "Body 2: what works better (community service, education, mentoring), with a limit: violent crimes may still need custody.",
      ],
      thesis:
        "For most young offenders, alternatives such as education and community work are more effective than prison, although custody is still necessary for serious violent crimes.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; agree (with a limit).", develop: [] },
        { role: "Body 1", idea: "Prison often teaches crime instead of preventing it.", develop: ["Explain: mixing with experienced criminals; losing school and jobs.", "Example: a 17-year-old shoplifter who leaves with new contacts and no qualifications.", "Result: high rates of reoffending."] },
        { role: "Body 2", idea: "Alternatives address the causes.", develop: ["Explain: community service repairs harm; education and mentoring give a future.", "Example: repairing a vandalised park, meeting the victims.", "Limit: violent offenders may need custody to protect the public."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["young offenders", "reoffend", "a criminal record", "rehabilitation", "community service", "mentoring", "custody", "protect the public"],
    },
    samples: [
      {
        approach: "Agree: alternatives work better for most",
        text: `When teenagers break the law, many people's first reaction is to demand that they be locked up. However, others argue that prison is not the most effective way to stop young offenders from committing further crimes. I agree with this view for most cases, although I accept that custody remains necessary for those who commit serious violent offences.

The main problem with sending young people to prison is that it often teaches crime rather than preventing it. Inside, a teenager who has been caught shoplifting may spend months alongside older, more experienced criminals, and some of these people become role models or useful contacts. At the same time, the young person loses their place at school or in training, and leaves with a criminal record that makes employers reluctant to hire them. Faced with few legal ways to earn a living, many return to crime, which explains why rates of reoffending among young people released from prison are often very high. In other words, prison can turn a minor offender into a career criminal.

Alternative punishments are more likely to address the reasons why young people offend. Community service, for example, makes them repair the damage they have caused, such as cleaning up a vandalised park, and helps them understand the effect of their actions on real people. Combined with education, job training and regular meetings with a mentor, it gives them both a sense of responsibility and a realistic future. That said, a small number of young offenders are a genuine danger to others, and in such cases prison may be the only way to protect the public.

In conclusion, I believe that for the majority of young offenders, community-based punishments and education are far more effective than prison, which should be reserved for the most serious crimes.`,
        notes: {
          ta: "The writer correctly reads the direction of the statement and agrees, with a precise limit (violent offenders). Body 1 develops one idea in depth through a clear chain of cause and effect, ending with a memorable summary ('prison can turn a minor offender into a career criminal'). Body 2 explains the alternative and states the limit.",
          cc: "The chain of ideas in Body 1 is very clear: inside prison → loses school → criminal record → few legal options → reoffending. 'In other words' and 'That said' are used accurately. Each paragraph has one clear purpose.",
          lr: "Accurate topic language: 'locked up', 'custody', 'role models', 'criminal record', 'reoffending', 'career criminal', 'community-based punishments'. Collocations are natural ('makes employers reluctant to hire them').",
          gra: "Sophisticated control: subjunctive ('demand that they be locked up'), participle clause ('Faced with few legal ways…'), 'Combined with…', relative clause ('which explains why…'). No errors.",
        },
      },
      {
        approach: "Agree completely: focus on the causes",
        text: `It is often assumed that the threat of prison is the strongest way to deter crime. When it comes to young offenders, however, I completely agree that there are better alternatives, because most young people who break the law can be changed far more effectively through support than through punishment.

To understand why, it is necessary to consider why many young people offend in the first place. A large proportion come from difficult backgrounds: they may have left school early, have no stable family support or be influenced by older friends who are already involved in crime. Prison does nothing to change any of these conditions. A sixteen-year-old who spends a year in a detention centre returns to the same neighbourhood and the same friends, but now with an interrupted education and fewer opportunities. Unsurprisingly, punishment that ignores the causes of crime rarely prevents it.

Rehabilitation programmes, on the other hand, aim directly at these causes. A young offender might be required to finish their education, attend counselling and work with a trained mentor who helps them find an apprenticeship. Some schemes also bring offenders face to face with their victims, which forces them to see the real harm they have done and often produces genuine regret. Because such programmes give young people skills, a sense of responsibility and a way out of their old lifestyle, they tend to reduce reoffending more than prison does, and they are usually cheaper for taxpayers as well.

In conclusion, I firmly believe that young people who commit crimes should be given education and supervision rather than a prison sentence, since only by changing their circumstances can society stop them from offending again.`,
        notes: {
          ta: "A fully agreeing position, consistently argued. The ideas go deeper than a list of alternatives: the writer first analyses WHY young people offend, then shows why prison fails to address it and why rehabilitation does. This analytical thinking is exactly what 'fully developed position' means.",
          cc: "The opening of Body 1 ('To understand why, it is necessary to consider…') creates an elegant link from the thesis. 'Rehabilitation programmes, on the other hand, aim directly at these causes' links the two body paragraphs. Referencing is precise throughout.",
          lr: "Topic vocabulary is rich and accurate: 'deter crime', 'detention centre', 'interrupted education', 'rehabilitation programmes', 'counselling', 'apprenticeship', 'genuine regret', 'supervision'.",
          gra: "Inversion in the final sentence ('only by changing their circumstances can society stop them…'), passive ('be required to finish'), 'Because such programmes…, they…', and accurate punctuation throughout. Error-free.",
        },
      },
    ],
  },
];
