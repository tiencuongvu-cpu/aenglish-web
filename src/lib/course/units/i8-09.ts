/** Academic IELTS Band 8+, Unit 9, "Language and persuasion". Original material. The researchers, studies, people and all data are invented. */
import type { CourseUnit } from "../types";

export const I8_09: CourseUnit = {
  level: "I8",
  no: 9,
  code: "I8-09",
  title: "Language and persuasion",
  theme: "Communication",
  topic: "language",
  ielts: "Reading Passage 3 argument · Listening Part 4 · Task 2 opinion · Speaking Part 3",
  goals: [
    "follow the line of a complex Passage 3 argument and separate the writer's views from the views the writer reports",
    "answer Yes / No / Not Given and multiple-choice questions on argument without being caught by near-paraphrase",
    "create cohesion through reference, substitution, summary nouns and information order rather than stacked linking words",
    "follow a persuasive Part 4 talk, catch corrected figures and complete notes with exact words",
    "use spoken discourse markers with the pausing and tone that make a long answer easy to follow",
    "give developed, nuanced Part 3 answers and write a Band 9 opinion essay and a precise bar chart report",
  ],

  warmup: {
    intro: "Discuss these questions in small groups. Try to give a reason and a concrete example for each answer.",
    questions: [
      "Think of an advertisement or public notice that actually changed what you did. What made it work?",
      "Are you more easily persuaded by facts and figures or by a story about a real person? Why?",
      "Who is the most persuasive person you know, and what exactly do they do that others don't?",
    ],
  },

  reading: {
    title: "The listener decides",
    lead: "For centuries, persuasion was studied as something a speaker does. Recent research suggests that the real decisions are taken by the audience, and earlier than we think.",
    paras: [
      "Classical rhetoric divided persuasion into three appeals: to the character of the speaker, to the emotions of the audience and to the logic of the argument itself. For more than two thousand years the scheme has been taught, criticised and revived, and it remains a serviceable starting point. Its weakness is that it treats persuasion as something a speaker does to a listener, much as a carpenter shapes a piece of wood. The more recent study of discourse offers a less flattering picture of the speaker and a more active one of the audience. People are not simply moved by arguments; they negotiate with them, and they frequently decide whether to listen at all long before any argument has been made.",
      "That decision is made remarkably quickly. In a series of experiments described by the communication researcher Ines Calloway, volunteers listened to recorded talks on unfamiliar subjects and were asked, after only fifteen seconds, how far they expected to be convinced. Their early predictions turned out to be closely aligned with their final judgements, even when the strongest evidence appeared late in the talk. Calloway is careful not to overstate the finding: the talks were short, and the subjects were ones on which listeners held no prior opinions. Nevertheless, the implication is uncomfortable for anyone who believes that a well-constructed case will eventually win a fair hearing. By the time the case is made, the hearing may already be over.",
      "What listeners appear to be judging in those opening seconds is not the content of the argument but its manner. Register, the degree of formality a speaker adopts, signals whom the speaker takes the audience to be. A speaker who pitches the register too high is heard as distant; one who pitches it too low risks sounding as though the subject is not being taken seriously. Discourse markers do similar work on a smaller scale. Phrases such as 'admittedly', 'to put it bluntly' or 'the point is' tell the listener how to file what follows: as a concession, as a candid judgement, as the heart of the matter. Used well, they make an argument easy to follow. Used as ornament, they create the impression of structure without the substance, and attentive audiences notice the difference.",
      "It is often claimed that emotional appeals are inherently manipulative and that a responsible speaker should rely on evidence alone. This seems to me to misunderstand how evidence works on people. A statistic about road deaths is, strictly speaking, a statement about thousands of individual tragedies; to remind an audience of that is not to distort the figure but to restore its meaning. The objection to emotional appeals should be reserved for those that are disproportionate to the facts, or that are designed to stop an audience thinking rather than to prompt it. Fear, in particular, tends to narrow attention, and a frightened audience is more likely to accept a simple solution than a correct one.",
      "A study of public health posters in three Vietnamese provinces illustrates the point. Researchers compared three versions of a poster encouraging adults to have their blood pressure checked. One relied on alarming images of hospital wards; a second presented a short account of a named, ordinary local resident who had discovered a problem early; a third gave only figures. The alarming posters attracted the most attention but produced the smallest rise in clinic visits, about four per cent. The figures-only version did a little better, at six per cent, while the personal account raised visits by nineteen per cent over three months. The researchers concluded that the story worked not because it was emotional, but because it made the recommended action seem both possible and normal.",
      "Credibility, the first of the classical appeals, has proved the most durable. Yet credibility is not a fixed possession that a speaker carries onto the platform. It is conferred by the audience, and it can be withdrawn in a moment. Speakers who concede a weakness in their own case are, paradoxically, often judged more trustworthy than those who present an unblemished argument, presumably because the concession suggests that nothing is being concealed. The effect has limits. A concession that goes to the core of the argument does not enhance credibility; it simply loses the debate. The skill lies in conceding what is true but peripheral, and in doing so before an opponent can point it out.",
      "None of this amounts to a manual for manipulation, though it could be read as one. The distinction between persuasion and manipulation does not lie in the techniques themselves, almost all of which are available to honest and dishonest speakers alike. It lies in whether the speaker would be content for the audience to understand exactly how they were being persuaded. A speaker who uses a vivid example to make a true point loses nothing if the audience notices the device. A speaker who depends on the audience failing to notice it is doing something else entirely.",
      "This has consequences for the way persuasion is taught. Many schools still treat it as a matter of collecting devices: the rhetorical question, the list of three, the striking statistic. Students learn to deploy them and are rewarded according to how many they include. The result is writing that is dense with technique and curiously unconvincing. A more useful approach would begin with the audience: what they already believe, what they fear, and what would have to be true for them to change their minds. Devices chosen in answer to those questions tend to be few, and they tend to work.",
      "The study of persuasion has, then, shifted its attention from the speaker to the listener, and from the argument to the relationship within which the argument is heard. This is not to say that arguments do not matter. A weak case, however well presented, will usually be found out, particularly by an audience that has time to reflect. But that can take a long time, and in the meantime it is the manner of an argument, rather than its merit, that decides who is still listening.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given (argument)",
        instruction:
          "Do the following statements agree with the claims of the writer? Write YES, NO or NOT GIVEN. In a Passage 3 argument, first decide whose view each sentence gives: the writer's own, or a view the writer reports in order to reject it (\"It is often claimed that …\"). NO needs a clear contradiction; if the writer simply does not say, the answer is NOT GIVEN.",
        items: [
          { q: "The ancient division of persuasion into three appeals is still a useful place to begin.", answer: "YES" },
          { q: "Listeners in Calloway's experiments revised their first predictions once the strongest evidence had been presented.", answer: "NO" },
          { q: "Careful listeners are likely to recognise discourse markers that are used merely for decoration.", answer: "YES" },
          { q: "Speakers who wish to be seen as responsible should avoid appealing to the emotions.", answer: "NO" },
          { q: "Posters that use alarming images have since been withdrawn in the three provinces.", answer: "NOT GIVEN" },
          { q: "Students who are taught persuasion through rhetorical devices go on to be less successful in their careers.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction:
          "Choose the correct letter, a, b or c. In argument questions, the wrong options are often things the passage mentions but does not claim, or claims the writer reports and then rejects.",
        items: [
          {
            q: "According to the writer, what is the main weakness of the classical view of persuasion?",
            options: ["It gives too much weight to the logic of an argument.", "It presents the audience as largely passive.", "It was designed for written rather than spoken argument."],
            answer: 1,
          },
          {
            q: "Why, according to the researchers, was the personal account the most effective poster?",
            options: ["It made the advice seem achievable and ordinary.", "It produced a stronger emotional reaction than the other versions.", "It gave more precise information about blood pressure."],
            answer: 0,
          },
          {
            q: "What does the writer say about admitting a weakness in one's own case?",
            options: ["It is most effective after an opponent has raised the point.", "It improves credibility whatever the weakness concerns.", "It helps only when the weakness is not central to the argument."],
            answer: 2,
          },
          {
            q: "In paragraph G, the writer suggests that persuasion becomes manipulation when",
            options: ["the speaker chooses techniques that only dishonest speakers use.", "the method works only if the audience does not see it.", "the main point the speaker is making is untrue."],
            answer: 1,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "In the poster study, the alarming version raised clinic visits by only about [[four per cent]].",
          "The writer warns that fear tends to [[narrow attention]], so frightened audiences prefer simple solutions.",
          "The most credible speakers concede points that are true but [[peripheral]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["serviceable", "adj", "good enough to do the job, though not perfect", "The old projector is still serviceable for small classes."],
      ["overstate", "verb", "describe something as larger, stronger or more certain than it really is", "The report overstates the benefits of the scheme and ignores its costs."],
      ["win a fair hearing", "phrase", "be listened to properly before people make a judgement", "Even unpopular proposals deserve to win a fair hearing at the meeting."],
      ["register", "noun", "the level of formality chosen for a particular situation or audience", "Her email was accurate, but the register was far too casual for a job application."],
      ["pitch", "verb", "set something at a particular level, often of difficulty or formality", "The workshop was pitched at beginners, so the experienced staff were bored."],
      ["candid", "adj", "honest and direct, even when the truth is uncomfortable", "The manager gave a candid account of why the project had failed."],
      ["inherently", "adv", "as a basic, permanent part of something", "Working at heights is inherently risky, however good the equipment."],
      ["manipulative", "adj", "controlling or influencing people unfairly, often without their noticing", "Critics called the advert manipulative because it played on parents' guilt."],
      ["disproportionate", "adj", "too large or too small in relation to something else", "The fine was disproportionate to such a minor mistake."],
      ["durable", "adj", "lasting a long time without losing its strength or value", "Her reputation for fairness has proved remarkably durable."],
      ["confer", "verb", "give a right, title or quality to someone", "A university degree does not by itself confer good judgement."],
      ["unblemished", "adj", "with no faults or mistakes at all", "The company's unblemished safety record was broken last year."],
      ["peripheral", "adj", "not central or important to the main issue", "Let's leave the peripheral details and focus on the cost."],
      ["deploy", "verb", "use something, such as a skill or an argument, for a purpose", "She deployed humour carefully to calm a tense meeting."],
      ["euphemism", "noun", "a mild or vague word used to avoid saying something unpleasant directly", "\"Restructuring\" is often a euphemism for job losses."],
      ["resonate", "verb", "have a strong effect on people because it matches their experience or feelings", "The campaign resonated with young parents who were short of time."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The minister's speech was [[pitched]] at experts, so most of the audience lost interest after a few minutes.",
          "\"Letting staff go\" is a [[euphemism]] that fools nobody who has just lost a job.",
          "The slogan [[resonated]] with commuters because it described their mornings so exactly.",
          "Calling every advertisement [[manipulative]] ignores the many that simply give useful information.",
          "Our translation software is not perfect, but it is [[serviceable]] for everyday emails.",
          "The spokesperson [[deployed]] statistics skilfully to support a rather weak case.",
          "The punishment seemed [[disproportionate]] to the offence, and the public reacted angrily.",
          "Don't get distracted by [[peripheral]] issues: the real question is whether the plan is affordable.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that is accurate and natural at Band 9.",
        items: [
          { q: "The study's authors were careful not to ___ their conclusions.", options: ["overstate", "overstatement", "overstated"], answer: 0 },
          { q: "Membership of the committee ___ considerable influence on its members.", options: ["conveys", "confers", "contributes"], answer: 1 },
          { q: "Few public figures keep an entirely ___ record over a long career.", options: ["unflawed", "unspoiled", "unblemished"], answer: 2 },
          { q: "She was surprisingly ___ about her own mistakes during the interview.", options: ["candidly", "candour", "candid"], answer: 2 },
          { q: "The essay was well argued, but the ___ shifted from formal to chatty in the final paragraph.", options: ["register", "tone of voice", "registration"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Cohesion beyond linking words",
    notice:
      "Find these in the passage: That decision is made remarkably quickly. / Used well, they make an argument easy to follow. Used as ornament, they create the impression of structure without the substance / The effect has limits. / and in doing so before an opponent can point it out / Credibility, the first of the classical appeals, has proved the most durable. Which words point back to an idea in the previous sentence? Which sentences leave words out because the reader can recover them? Notice how few linking words such as Furthermore or Moreover the writer uses.",
    rules: [
      ["this / that / such + a summary noun", "That decision is made remarkably quickly.", "Sum up the previous idea in one noun (decision, trend, effect, approach). It links the sentences and shows the examiner precise control of reference, which is far more effective than Moreover."],
      ["substitution: do so, one / ones, the former / the latter", "The skill lies in conceding what is true but peripheral, and in doing so before an opponent can point it out.", "Replace a verb phrase with do so and a countable noun with one / ones, so that you avoid repeating words while keeping the meaning exact."],
      ["ellipsis: leave out what the reader can recover", "Used well, they make an argument easy to follow. Used as ornament, they create the impression of structure without the substance", "Parallel, shortened clauses (Used well … / Used as ornament …) make a contrast sharp and economical. Use them sparingly in Task 2 and naturally in Speaking."],
      ["lexical chains: a general word followed by a more specific one", "A statistic about road deaths is, strictly speaking, a statement about thousands of individual tragedies", "Link ideas by moving between a general word and precise related words (statistic → figure; posters → version). This builds Lexical Resource and Coherence together."],
      ["given before new: start with what the reader already knows", "Credibility, the first of the classical appeals, has proved the most durable.", "Begin a sentence with the idea already introduced and end with the new information. Paragraphs written this way need very few linking words."],
    ],
    signals: {
      head: ["Instead of …", "Try …"],
      rows: [
        ["Furthermore, this is a problem.", "This imbalance creates a further problem: …"],
        ["Moreover, people should do it.", "Those who do so, moreover, tend to …"],
        ["Firstly, … Secondly, … Thirdly, …", "The first objection … A more serious one … The last, and most persuasive, …"],
      ],
    },
    trap: [
      {
        wrong: "Many cities have banned cars from their centres. This is good.",
        right: "Many cities have banned cars from their centres. This restriction has made the streets quieter and the air cleaner.",
        why: "A bare This can point to several ideas and often leads to a vague comment. Add a summary noun (This restriction, This policy) and say something precise about it.",
      },
      {
        wrong: "Firstly, advertising informs consumers. Moreover, it is entertaining. Furthermore, it supports free media. In addition, it creates jobs.",
        right: "Advertising informs consumers, and the best of it entertains them too. Its less obvious benefit is financial: the revenue it brings in pays for much of the free media we take for granted.",
        why: "A chain of linking words at the start of every sentence is a typical Band 7 habit. Band 9 cohesion comes from reference and the order of ideas, so the links are felt rather than announced.",
      },
      {
        wrong: "Public campaigns can change behaviour. Public campaigns are also cheaper than new laws, and public campaigns can start quickly.",
        right: "Public campaigns can change behaviour. They are also cheaper than new laws, and they can be launched far more quickly.",
        why: "Repeating the full noun phrase sounds mechanical. Once the subject is clear, refer back with a pronoun, such + noun or a synonym.",
      },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. The most cohesive choice",
        instruction: "Choose the option that links the second sentence to the first most precisely and naturally.",
        items: [
          { q: "Several universities now record every lecture. ___ has changed how students take notes.", options: ["Furthermore, it", "This practice", "In addition, this"], answer: 1 },
          { q: "Some viewers trust newspapers; others trust television news. ___ tend to be older.", options: ["The former", "The formers", "These former"], answer: 0 },
          { q: "Governments could raise the tax on sugary drinks, but few have chosen to ___.", options: ["do it", "do so", "do"], answer: 1 },
          { q: "The first draft of the leaflet was long and technical. The second ___ was a single page.", options: ["one", "draft one", "ones"], answer: 0 },
          { q: "Online reviews strongly influence what people buy. ___ is open to abuse, since fake reviews are cheap to produce.", options: ["Such influences", "Moreover, it", "Such influence"], answer: 2 },
          { q: "The campaign used no statistics at all. ___, it relied on one family's story.", options: ["Moreover", "Instead", "Therefore"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Reference and substitution",
        instruction: "Complete each sentence with ONE word.",
        items: [
          "Some speakers admit a small weakness early. Those who [[do]] so are often trusted more.",
          "Two letters were tested. The shorter [[one]] produced far more replies.",
          "Many charities now use personal stories rather than statistics. This [[shift|change|approach|strategy]] reflects research on how audiences respond.",
          "Many viewers distrust advertisements aimed at children, and [[such]] concerns have led to new rules in several countries.",
          "Experts and ordinary users were both asked to judge the app. The [[latter]] found it far easier to use.",
        ],
      },
      {
        kind: "open",
        title: "C. Edit the candidate's paragraph",
        instruction: "Each sentence comes from a Band 7 candidate's essay. Rewrite it so that the cohesion is precise and natural. Keep the meaning.",
        items: [
          { q: "Social media companies collect data. Moreover, this is dangerous.", answer: "Social media companies collect vast amounts of personal data, and this practice exposes users to serious risks." },
          { q: "Some people prefer to read news online, others prefer printed newspapers, the latter they are usually older.", answer: "Some people prefer to read the news online, while others prefer printed newspapers; the latter tend to be older." },
          { q: "Firstly, persuasion is useful. Secondly, persuasion helps people get jobs. Thirdly, persuasion is important for leaders.", answer: "Persuasion is useful in everyday life, it can help people to find work, and it is indispensable for anyone in a position of leadership." },
          { q: "The government could ban junk food adverts and many parents want the government to do it.", answer: "The government could ban junk food advertisements, and many parents would like it to do so." },
          { q: "Advertisers use emotional stories. This makes people buy products. This is a problem because this is unfair.", answer: "Advertisers often use emotional stories to sell products, a tactic that seems unfair when it exploits feelings rather than informing choices." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 4: Why the plain style wins",
    context: "You will hear a guest lecture given to communication students by a writer who spent many years writing for public bodies. First you have some time to look at the notes and questions.",
    speakers: {
      "Dr Pryce": "male, British, former public-sector writer giving a guest lecture, warm, precise and persuasive",
    },
    script: [
      ["Dr Pryce", "Good afternoon, and thank you for having me. I'd like to start with a confession. For twelve years I wrote things that other people signed: speeches, letters, public notices. My first job was with a water company, and only later did I move to a national health agency. And the most useful thing I learned in all that time is something I'd have laughed at as a student, which is that in public communication the plain style almost always persuades better than the impressive one."],
      ["Dr Pryce", "Let me tell you how I learned it. In my second summer at the water company we had a drought, and I was asked to write a notice asking households to cut their water use. I was rather proud of it. It said things like, 'With immediate effect, customers are advised to refrain from non-essential usage.' It went out to a quarter of a million homes, and consumption barely moved. Now, my manager's first theory was that people simply hadn't seen it. They had. When we asked them, most remembered the notice perfectly well. What they couldn't tell us was what we actually wanted them to do."],
      ["Dr Pryce", "So what is the plain style? I'd pick out three features. The first is everyday vocabulary: 'use' rather than 'utilise', 'stop' rather than 'refrain from'. The second is concrete nouns. Not 'non-essential usage', but hoses, car washes, paddling pools: things people can actually picture. And the third, which is the one writers find hardest, is verbs that make it clear who is responsible for what. 'Supply may be subject to interruption' tells you nothing. 'We may have to turn off your water for up to six hours' tells you exactly who will do what, and to whom."],
      ["Dr Pryce", "That third feature brings me to euphemism. Public bodies love it, and I understand why: a softer phrase feels kinder, and it's certainly safer. But audiences aren't fooled for long. When people discover that a 'temporary interruption to supply' meant two days without running water, they don't just resent the two days. They resent the phrase. And the next time you write to them, they read you more suspiciously. Euphemism, in other words, spends trust that you'll need later."],
      ["Dr Pryce", "Now, a word about speech, because many of you will be presenting rather than writing. Spoken discourse markers do a different job from written ones. On the page, 'furthermore' and 'consequently' are perfectly serviceable, because a reader can glance back. A listener can't. So in speech you need markers that work as signposts in real time: 'Right, here's the problem', 'So what does that mean for us?', 'And this is the important bit.' They sound informal, but they're doing serious structural work, and the best speakers lean on them quite heavily."],
      ["Dr Pryce", "Let me give you some evidence, because you shouldn't just take my word for it. At the health agency we sent letters inviting people over sixty to return a home screening kit. The original letter was two pages long and opened with the agency's legal duties. Within a month, thirty-one per cent of the kits came back. Sorry, I've got that wrong: thirty-one was the figure after two months. Within one month, it was twenty-four. We rewrote the letter on a single page, led with what to do and why it mattered, and the one-month return rate rose to thirty-eight per cent."],
      ["Dr Pryce", "What surprised us wasn't the overall rise. It was which line made the difference. We'd tested several headlines, and we'd assumed the most alarming one would win. It didn't. The headline that resonated most was simply, 'It takes five minutes, and you can do it at home.' People weren't short of fear. They were short of a clear next step."],
      ["Dr Pryce", "So I'll leave you with the test I still apply to every sentence I write. I call it the doorstep test. Imagine you're standing on a neighbour's doorstep. Would you actually say this sentence to them? If not, rewrite it until you would."],
      ["Dr Pryce", "One last warning. Plain doesn't mean simple-minded. A plain sentence has to be precise, because it has nowhere to hide. If you write 'the policy may impact some residents', nobody can ever prove you wrong. If you write 'from March, two thousand families will pay more for water', you'd better have checked the figure. And that's exactly why plain writing persuades: the audience can see that you're willing to be held to what you say. Thank you."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. In Part 4 there is no pause in the middle, so read all the notes first and use the headings to keep your place. Expect the speaker to correct a figure.",
        items: [
          "Speaker's first employer: a [[water]] company",
          "Feature 2 of the plain style: [[concrete]] nouns, e.g. hoses and paddling pools",
          "Feature 3: verbs that show who is [[responsible]] for what",
          "Euphemism uses up [[trust]] that will be needed later",
          "Original screening letter: [[twenty-four|24]] per cent of kits returned within one month",
          "The speaker's own check on every sentence: the [[doorstep]] test",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 4: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          { q: "Why did the water-saving notice fail?", options: ["Most households never saw it.", "People did not understand what they were being asked to do.", "It was sent out too late in the summer."], answer: 1 },
          { q: "What does the speaker say about spoken discourse markers?", options: ["They should be as formal as written ones.", "They matter less when a speaker uses slides.", "They help listeners follow the structure as it unfolds."], answer: 2 },
          { q: "What surprised the team about the headlines they tested?", options: ["The most alarming headline was not the most effective.", "Shorter headlines performed worse than longer ones.", "The headline made little difference to the return rate."], answer: 0 },
          { q: "According to the speaker, why does plain writing persuade?", options: ["It avoids statements that could later be proved wrong.", "It shows that the writer is prepared to be held to precise claims.", "It is short enough to be read in full by most people."], answer: 1 },
        ],
      },
    ],
  },

  pron: {
    title: "Discourse markers in speech",
    explain: [
      "In speech, a discourse marker usually forms its own short tone unit: say it, then pause briefly (|) before the main idea. \"Admittedly, | it's expensive.\" Rushing the marker into the next words makes it sound like a memorised phrase.",
      "The tone carries the meaning. Markers that concede or contrast (admittedly, mind you, having said that) often take a fall-rise, which tells the listener that a \"but\" is coming. Markers that introduce the main point (the thing is, the point is, so) fall and lead into strong stress on the key word.",
      "Band 9 speakers use a small number of markers precisely; they do not decorate every sentence. One well-placed \"Having said that, |\" in a Part 3 answer is worth more than five uses of \"Actually\".",
    ],
    drill: [
      "Admittedly, | it's EXpensive. | But it WORKS.",
      "The thing is, | people weren't short of FEAR.",
      "Having said that, | I wouldn't BAN it.",
      "To put it bluntly, | the notice was USEless.",
      "Mind you, | that was TEN years ago.",
      "So what does that MEAN for us? | It means we start with the AUdience.",
      "Right, | here's the PROBlem.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which marker fits?",
        instruction: "Say each answer aloud with a short pause after the marker. Choose the marker that fits the speaker's purpose.",
        items: [
          { q: "Adverts aimed at children should be limited. ___, I don't think banning them altogether would work.", options: ["Having said that", "What's more", "In other words"], answer: 0 },
          { q: "People don't ignore health advice because they're careless. ___, they ignore it because it's unclear.", options: ["Admittedly", "Mind you", "More often than not"], answer: 2 },
          { q: "I think plain language is better. ___ the first notice was so formal that nobody understood it.", options: ["To put it another way,", "The thing is,", "On the whole,"], answer: 1 },
          { q: "The campaign was a success. ___, it cost twice what was planned.", options: ["Admittedly", "As a result", "For instance"], answer: 0 },
          { q: "She never told me what to do. ___, she let me reach the decision myself.", options: ["In contrast", "Instead", "Even so"], answer: 1 },
          { q: "Which version sounds most natural in Part 3?", options: ["\"Moreover, furthermore, it's useful.\"", "\"Mind you, | that depends on the age group.\"", "\"Firstly, in my opinion, I think that …\""], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you prefer to talk to people face to face or to send them messages? Why?",
      "Is there a phrase or saying in your language that you use a lot?",
      "Have you ever had to persuade a friend or family member to do something?",
      "Do you pay attention to advertisements when you're online?",
    ],
    card: {
      cue: "Describe a time when someone persuaded you to change your mind about an important decision.",
      points: ["what the decision was", "who persuaded you", "how they persuaded you"],
      explain:
        "and explain why their approach worked. In your minute, note only the decision, the turning point and one thing the person actually said, which you can quote. Spend most of your two minutes on how and why, because that is where the precise, less common language comes from. In Part 3, answer the question directly, then qualify it (It depends what we mean by …), give a reason and an example, and finish with a short conclusion of your own.",
    },
    notes: [
      "exchange semester in Osaka; email declining already drafted",
      "reasons: patchy Japanese, fear of falling behind",
      "tutor Dr Phương: agreed first, then two questions",
      "course list: two modules credited, no delay",
      "why it worked: concession → trust; questions, not a speech",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to talk about the time my university tutor talked me out of turning down a semester abroad, because, looking back, it was one of the better decisions I've made, and it wasn't really mine.\n\nIn my third year I was offered a place on an exchange programme in Osaka. I'd applied almost on impulse, and when the offer came through I panicked. My Japanese was frankly patchy, I was worried about falling behind on my degree, and I'd more or less drafted the email declining it.\n\nBefore I sent it, I mentioned it to my tutor, Dr Phương, mostly expecting her to agree with me. What struck me was that she didn't argue at all, at least not at first. She said, quite candidly, that my Japanese probably wasn't good enough yet and that the first month would be hard. That threw me, because I'd come in braced for a pep talk. Then she asked me two questions. What exactly would I be falling behind on? And if I didn't go now, when, realistically, would I go? I didn't have a good answer to either.\n\nThe last thing she did was very practical. She pulled up the course list there and then and showed me that two of the Osaka modules could be credited towards my degree, so the delay I'd been so worried about simply wasn't going to happen.\n\nI think her approach worked because she conceded the part of my argument that was true, and that made me trust her on the parts that weren't. She never actually told me what to do; she just took away the reasons I'd been hiding behind. I went, the first month was every bit as hard as she'd predicted, and I came back far more confident, and not only in Japanese. These days, when I'm trying to persuade someone, I try to do what she did: agree with what's true first, and then ask questions rather than make speeches.",
    },
    part3: [
      "Why are some advertisements far more persuasive than others?",
      "Should there be stricter limits on how companies try to persuade children? Why or why not?",
      "Do you think people today are easier or harder to persuade than in the past?",
      "Is it more important for someone in charge of a team to be a good speaker or a good listener?",
    ],
    phrases: [
      "It depends what we mean by …",
      "I'd draw a distinction between … and …",
      "That's partly true, but it overlooks …",
      "The more interesting question, I think, is …",
      "Where I'd part company with that view is …",
      "To put it another way, …",
      "If anything, the opposite is true: …",
      "Having said that, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Opinion",
        task: 2,
        prompt:
          "Some people believe that, in today's workplaces, the ability to persuade others has become more valuable than expert knowledge. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Acknowledge why the view is attractive; give a precise position", develop: ["decisions are shared, so ideas must win support", "position: largely disagree; persuasion matters because, and only when, there is something worth being persuaded of"] },
          { role: "Body 1", idea: "The strongest case for persuasion, stated fairly", develop: ["flatter organisations; specialists explain to non-specialists", "example: the engineer who cannot convince the finance director"] },
          { role: "Body 2", idea: "Why that case does not prove the claim", develop: ["persuasion amplifies whatever it is attached to, including mistakes", "authority in medicine or structural design rests on a record of being right"] },
          { role: "Body 3 and conclusion", idea: "What has really changed", develop: ["the cost of lacking either ability has risen", "persuasion = a complement to expertise, not a replacement"] },
        ],
        model:
          "It is easy to see why persuasion is so highly prized in modern workplaces. Few decisions are now taken by one person, and an idea that cannot win the support of colleagues, clients or investors rarely gets the chance to prove itself. Even so, I think the claim that persuasion has overtaken expertise confuses the means with the end. Persuasion is valuable largely because, and only when, there is something worth being persuaded of.\n\nThe case for persuasion deserves to be taken seriously. Organisations are flatter than they once were, and specialists increasingly have to explain their work to people who do not share their training. An engineer who cannot make a finance director understand why a cheaper material would fail may watch it being ordered anyway. In that situation the knowledge exists but has no effect, and it is tempting to conclude that the ability to communicate it is what really counts.\n\nThat conclusion, however, overlooks what happens in the opposite case. Had the engineer been less knowledgeable but more persuasive, the wrong material might still have been chosen, only with greater confidence. Persuasive skill amplifies whatever it is attached to: in the hands of someone who is mistaken, it simply spreads the mistake further and faster. This is why the most respected figures in fields such as medicine or structural design are seldom the most polished speakers. Their authority rests on a record of being right, and their colleagues know it.\n\nWhat has changed, I would argue, is not the relative value of the two abilities but the cost of lacking either. Expertise that cannot be explained is now more easily ignored, while fluency without substance is more quickly exposed, since claims can be checked in seconds.\n\nPersuasion, in short, has become a necessary complement to expertise rather than a replacement for it. An employer who hires for eloquence alone is likely to discover that it is a poor substitute for knowing what one is talking about.",
        trap: "\"More valuable than\" is a comparison, so a Band 9 answer must compare, not simply praise both abilities. State the strongest version of the view you reject, then show precisely where it fails. Notice that the model has almost no linking words at the start of sentences: the paragraphs are held together by reference (That conclusion, This is why, In that situation) and by the order of ideas.",
      },
      {
        label: "Writing Task 1 · Bar chart",
        task: 1,
        prompt:
          "The chart below shows the percentage of residents in four age groups who booked a free health check after receiving one of three versions of a letter from a city health office (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Residents who booked a health check after each letter (%)",
          head: ["Age group", "Warning letter", "Statistics letter", "Personal story letter"],
          rows: [
            ["18 to 34", "6", "9", "17"],
            ["35 to 54", "8", "12", "21"],
            ["55 to 74", "11", "13", "26"],
            ["75 and over", "9", "10", "15"],
          ],
        },
        target: "180–200 words",
        plan: [
          { role: "Introduction and overview", idea: "Paraphrase; story letter best in every group, warning letter worst; responses peak at 55 to 74", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "The personal story letter", develop: ["17 → 21 → 26, then 15; still at least five points ahead"] },
          { role: "Body 2", idea: "The statistics and warning letters", develop: ["statistics 9 to 13; warning 6 to 11, closest gap at 55 to 74"] },
        ],
        model:
          "The chart compares the proportion of residents in four age groups who booked a free health check after receiving one of three letters: a warning, a set of statistics or a personal story.\n\nOverall, the personal story was clearly the most effective version in every age group, while the warning letter was the least effective throughout. Response rates also tended to rise with age, peaking among those aged 55 to 74 before falling back in the oldest group.\n\nThe personal story prompted 17% of residents aged 18 to 34 to book a check, compared with 21% of those aged 35 to 54 and 26% of those aged 55 to 74, the highest figure in the chart. Even among residents aged 75 and over, where it dropped to 15%, it outperformed the other two versions by at least five percentage points.\n\nThe statistics letter produced more modest results, ranging from 9% in the youngest group to 13% among 55- to 74-year-olds, with 12% and 10% in the other two groups. The warning letter was the weakest in all four groups, at between 6% and 11%, although among 55- to 74-year-olds it came within two points of the statistics version.",
      },
    ],
  },

  study: {
    grammar: [
      ["that / this + summary noun", "That decision is made remarkably quickly.", "sums up the previous sentence in one precise noun"],
      ["substitution with do so", "and in doing so before an opponent can point it out", "replaces a verb phrase without repeating it"],
      ["ellipsis in parallel clauses", "Used well, they make an argument easy to follow. Used as ornament, they create the impression of structure without the substance", "a sharp, economical contrast"],
      ["reference instead of a linking word", "That conclusion, however, overlooks what happens in the opposite case.", "links a new paragraph to the last one through a summary noun"],
    ],
    vocab: [
      ["serviceable", "good enough to do the job"],
      ["overstate", "make something seem bigger or more certain than it is"],
      ["register", "the level of formality chosen for an audience"],
      ["candid", "honest and direct"],
      ["disproportionate", "too large in relation to something else"],
      ["confer", "give a quality or right to someone"],
      ["peripheral", "not central to the main issue"],
      ["euphemism", "a mild word used to avoid saying something unpleasant"],
    ],
    phrases: [
      "a serviceable starting point",
      "win a fair hearing",
      "pitches the register too high",
      "the heart of the matter",
      "disproportionate to the facts",
      "conceding what is true but peripheral",
      "dense with technique",
      "a necessary complement to expertise",
    ],
    sentences: [
      "By the time the case is made, the hearing may already be over.",
      "Persuasive skill amplifies whatever it is attached to: in the hands of someone who is mistaken, it simply spreads the mistake further and faster.",
      "People weren't short of fear. They were short of a clear next step.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use ONE word in each gap.",
      items: [
        "Several schools have dropped homework for young children. This [[policy|decision|change]] has divided parents.",
        "Few companies admit their mistakes, but those that [[do]] so are often forgiven.",
        "Two slogans were tested, and the shorter [[one]] was remembered far better.",
        "Readers and listeners process markers differently; the [[latter]] cannot glance back.",
        "The speech was [[pitched]] too high for an audience of school leavers.",
        "\"Downsizing\" is a [[euphemism]] for cutting jobs.",
        "A campaign that [[resonates]] with its audience describes their experience exactly.",
        "Fear is often [[disproportionate]] to the real level of risk.",
        "The researchers were careful not to [[overstate]] what their small study showed.",
      ],
    },
  ],

  vnTip:
    "Thí sinh Việt Nam ở Band 7.5–8 thường \"đánh dấu\" mạch lạc bằng cách đặt Firstly, Moreover, Furthermore ở đầu gần như mọi câu. Giám khảo Band 9 muốn thấy sự liên kết tự nhiên hơn: dùng danh từ tóm ý (This shift, Such concerns), thay thế (do so, one, the latter) và sắp xếp thông tin cũ trước, thông tin mới sau. Khi tự sửa bài, hãy gạch bỏ một nửa số từ nối và xem đoạn văn có còn rõ ràng không. Khi nói, đừng dùng \"Actually\" hay \"Basically\" ở mọi câu: một cụm như \"Having said that,\" kèm một khoảng ngừng ngắn có giá trị hơn nhiều.",
};
