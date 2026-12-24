/** C1 Unit 11, "Truth and trust". Original material, written to the CEFR. All people, stories, studies and figures are invented. */
import type { CourseUnit } from "../types";

export const C1_11: CourseUnit = {
  level: "C1",
  no: 11,
  code: "C1-11",
  title: "Truth and trust",
  theme: "Media",
  topic: "society",
  ielts: "C1 Advanced Writing: essay and report; C1 Advanced Speaking: long turn and collaborative task; C1 Advanced Reading Parts 5 and 8: the writer's purpose and opinion; C1 Advanced Listening Parts 2 and 3",
  goals: [
    "read an opinion article critically and identify the writer's purpose, attitude and views",
    "report and evaluate sources precisely with verbs such as claim, contend, maintain and concede, and adverbs such as allegedly",
    "follow a tutorial in which students evaluate three sources, and complete C1 Advanced Listening Part 3 tasks",
    "use intonation (fall, fall-rise, rise-fall) to show certainty, doubt and surprise",
    "compare pictures of people dealing with news, and discuss with a partner how far different sources can be trusted (C1 Advanced Speaking)",
    "write a C1 Advanced essay on who should stop false information online and a report on how students get their news",
  ],

  warmup: {
    intro: "Work in small groups. Think about the news and information you saw on your phone this week.",
    questions: [
      "Where do you get most of your news? How much do you trust it?",
      "Have you ever shared something online and later found out it was wrong? What happened?",
      "What makes a news story believable: the source, the details, the photos or the number of people who share it?",
    ],
  },

  reading: {
    title: "Believe it or not: why the way we report evidence matters",
    lead: "False stories spread quickly, but the bigger problem, this writer argues, may be how ordinary news reports describe evidence, and how readers respond to it.",
    paras: [
      "Last spring, a short video began circulating on Vietnamese social media. In it, a strawberry farmer from Đà Lạt claimed that playing traditional music to his plants had doubled his harvest. Within a week, the clip had reportedly been viewed several million times, and a number of news websites had picked it up, one under the headline \"Music makes fruit grow faster, study finds\". The study that allegedly proved this, it later emerged, was a secondary-school science project involving twelve plants and no comparison group. The farmer himself was later quoted as saying that he had no idea how his remarks had grown into a scientific finding. By the time a correction appeared, the original story had been shared far more widely than the correction ever would be.",
      "It would be easy to treat this as a story about gullible audiences or careless influencers. I would contend, however, that the strawberry story is a fairly typical example of how evidence is reported every day, even by careful journalists. The farmer did not lie, exactly; he sincerely believed his plants were healthier. The problem lay in the chain of reporting, in which a personal impression became a claim, the claim became a finding, and the finding became a fact.",
      "Consider the language involved. Reporters have a rich set of verbs for describing what sources say, and each carries a different degree of confidence. To write that a scientist \"states\" something is neutral. To write that she \"claims\" it introduces a note of doubt, while \"contends\" or \"maintains\" suggests a position held against opposition. \"Allegedly\" and \"reportedly\" signal that the writer is not taking responsibility for the truth of what follows. These distinctions are subtle, and most readers, understandably, do not notice them. As a result, a cautious word in the sixth paragraph has little chance against a confident headline, especially since many people read only the headline before sharing a story.",
      "Then there is the phrase \"experts say\". It is, in my view, one of the most overused expressions in modern journalism. Which experts? How many? Were they asked about this specific question, or about a related one? A story that quotes a named specialist, explains how she reached her conclusion and acknowledges what she does not know is far more useful than one that hides behind an anonymous crowd of authorities. Vagueness of this kind does not merely fail to inform. Over time, it teaches readers that all expert opinions are interchangeable, which makes every one of them easier to dismiss.",
      "It is often claimed that the solution is simply to trust less. A widespread response to misinformation has been to encourage scepticism: question everything, and believe nothing until you have checked it yourself. The instinct is understandable, but in its extreme form it is as unhelpful as blind trust. Nobody has the time or the expertise to verify every claim about medicine, engineering or the economy. Readers who decide that every source is equally unreliable do not become better informed; they simply fall back on whatever they already believed. Cynicism, in other words, is not the opposite of gullibility. It is often its partner.",
      "What, then, should we do instead? I would suggest three habits. The first is to ask where a claim originally came from, rather than who repeated it most recently: a viral post that quotes a news site that quotes another post may have no original source at all. The second is to notice how much uncertainty a report admits. Paradoxically, a source that tells you what it does not know is usually more trustworthy than one that claims to know everything. The third is to give corrections the same attention we give to original stories, something that news organisations could make easier by placing them as prominently as the errors they correct.",
      "Schools have a part to play, too. In several Vietnamese cities, secondary teachers have begun to run short lessons in which students trace a viral story back to its origins. Teachers involved in one such programme report that students enjoy the detective work and that, after a term, they are noticeably more likely to ask \"How do we know?\" before sharing something. I concede that it is not yet clear whether these effects last into adulthood, but the approach seems to me far more promising than lectures about the dangers of the internet.",
      "As for the strawberry farmer, he has reportedly taken his sudden fame in good humour. He still plays music to his plants, he maintains, simply because he enjoys it, and his customers seem to like the story. There is nothing wrong with that. The lesson of the episode is not that the farmer was foolish, or that journalists are dishonest, but that trust is built, and lost, in the small choices of language that most of us barely notice.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "C1 Advanced Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          { q: "Why does the writer describe the strawberry video in paragraph A?", options: ["to criticise the farmer's growing methods", "to show how easily a weak claim can become news", "to argue that videos should be removed from social media", "to suggest that music can improve harvests"], answer: 1 },
          { q: "What is the main purpose of paragraph C?", options: ["to explain how reporting verbs signal different levels of confidence", "to complain that journalists use too many difficult words", "to teach readers how to write a news report", "to show that scientists rarely speak clearly"], answer: 0 },
          { q: "In paragraph E, the writer suggests that extreme scepticism is", options: ["a sensible response to misinformation", "as unhelpful as believing everything", "the best way to become well informed", "more common among young readers"], answer: 1 },
          { q: "Which best summarises the writer's overall argument?", options: ["Journalists are mainly responsible for false stories.", "Readers should trust nothing they read online.", "Trust depends on careful choices about how evidence is described and read.", "Schools should replace news with lessons on research methods."], answer: 2 },
        ],
      },
      {
        kind: "match",
        title: "C1 Advanced Reading Part 8: Multiple matching",
        instruction: "For questions 1–8, choose from the paragraphs (A–H). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        items: [
          {
            q: "In which paragraph does the writer describe a claim that spread quickly online?",
            answer: 0,
          },
          {
            q: "argue that the story is typical of how evidence is usually reported?",
            answer: 1,
          },
          {
            q: "explain how the choice of reporting verb can suggest doubt?",
            answer: 2,
          },
          {
            q: "criticise a phrase that does not say who the source is?",
            answer: 3,
          },
          {
            q: "argue that doubting everything is not the answer?",
            answer: 4,
          },
          {
            q: "suggest some habits readers could develop?",
            answer: 5,
          },
          {
            q: "describe lessons in which students find out where a story began?",
            answer: 6,
          },
          {
            q: "return to the person mentioned at the start of the article?",
            answer: 7,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary of the writer's three habits. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "First, find out where a claim originally came from, not who repeated it [[most recently]].",
          "Second, notice how much [[uncertainty]] a report admits.",
          "Third, pay attention to [[corrections]], which news organisations could place as prominently as the original errors.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["circulate", "verb", "move or be passed from person to person", "A rumour about a typhoon circulated in the class group chat."],
      ["viral", "adj", "spreading very quickly online", "Her cooking video went viral overnight."],
      ["emerge", "verb", "become known, often in the pattern it emerged that …", "It later emerged that the photo had been edited."],
      ["gullible", "adj", "too ready to believe what people tell you", "Don't be so gullible: that offer is far too good to be true."],
      ["sincerely", "adv", "honestly, really meaning what you say or believe", "He sincerely believed that he was helping."],
      ["anonymous", "adj", "with a name that is not known or not given", "The report was based on an anonymous survey of 500 teachers."],
      ["interchangeable", "adj", "able to replace each other with no difference", "In this sentence, big and large are interchangeable."],
      ["dismiss", "verb", "decide that something is not worth thinking about", "She dismissed the idea as completely unrealistic."],
      ["misinformation", "noun", "false information, often spread by people who think it is true", "During the storm, misinformation spread faster than the official warnings."],
      ["scepticism", "noun", "an attitude of doubting whether something is true", "Doctors greeted the new diet with scepticism."],
      ["verify", "verb", "check that something is true", "A good journalist verifies a story before publishing it."],
      ["paradoxically", "adv", "in a way that is surprising because it seems the opposite of what you expect", "Paradoxically, the busiest people often reply to emails the fastest."],
      ["prominently", "adv", "in a place where it is easily seen", "The opening hours were displayed prominently on the door."],
      ["trace", "verb", "find the origin of something by following it back", "We traced our family history back to a village in Nam Định."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "Before you share a story, take a minute to [[verify]] it on an official website.",
          "It later [[emerged]] that the photo had been taken in a different country.",
          "The video went [[viral]] and was shared by thousands of people in a single day.",
          "Only a very [[gullible]] person would believe that a drink can cure every illness.",
          "The correction was printed [[prominently]] on the front page.",
          "The scientists' warning was [[dismissed]] as exaggeration, but they turned out to be right.",
        ],
      },
    ],
  },

  grammar: {
    title: "Reporting and evaluating sources",
    notice:
      "Writers do not only report what a source says; they show how far they believe it. Find these words in the article: claimed (paragraph A), allegedly (A), contend (B), it is often claimed (E), concede (G), maintains (H). Which ones show doubt? Which one shows that the writer admits a weakness in their own argument?",
    rules: [
      ["claim / allege + that-clause", "a strawberry farmer from Đà Lạt claimed that playing traditional music to his plants had doubled his harvest", "Reports an idea but suggests the writer does not take responsibility for it; claim often signals doubt. Neutral alternatives: state, report, explain."],
      ["contend / maintain / insist + that", "I would contend, however, that the strawberry story is a fairly typical example", "A firm position, often held against opposition. I would contend is a polite, academic way to give your own view."],
      ["concede / acknowledge + that", "I concede that it is not yet clear whether these effects last into adulthood", "Admits a weakness or limitation, usually before a but-clause that defends the main argument."],
      ["allegedly / reportedly + verb", "The study that allegedly proved this", "The writer passes on a report without confirming it. allegedly is used especially for claims of wrongdoing or proof."],
      ["passive reporting: It is claimed that … / X is said to …", "It is often claimed that the solution is simply to trust less.", "Reports a common view without naming who holds it. With to: The video is said to have been filmed in 2023."],
    ],
    signals: {
      head: ["Stance", "Verbs and adverbs"],
      rows: [
        ["neutral", "state, report, note, explain, describe, according to"],
        ["doubtful", "claim, allege, allegedly, reportedly, supposedly"],
        ["firm position", "contend, maintain, insist, assert, argue"],
        ["admitting a weakness", "concede, acknowledge, admit, accept"],
      ],
    },
    trap: [
      { wrong: "According to the article said that sugar is addictive.", right: "According to the article, sugar is addictive. / The article said that sugar is addictive.", why: "According to already means 'the article says'. Do not add another reporting verb." },
      { wrong: "She suggested me to check the source.", right: "She suggested that I (should) check the source. / She suggested checking the source.", why: "suggest is not followed by object + to-infinitive." },
      { wrong: "He denied to share the video.", right: "He denied sharing the video.", why: "deny is followed by an -ing form (or a that-clause), never by to + verb." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the verb that fits the stance",
        instruction: "Choose the best answer.",
        items: [
          { q: "The company ___ that its drink improves memory, but it has published no evidence.", options: ["states", "claims", "acknowledges"], answer: 1 },
          { q: "The researcher ___ that her sample was small, which is why she calls her results 'early'.", options: ["acknowledges", "insists", "alleges"], answer: 0 },
          { q: "Despite strong criticism, the author ___ that her figures are correct.", options: ["concedes", "admits", "maintains"], answer: 2 },
          { q: "The singer ___ copied the melody from an older song, but nothing has been proven.", options: ["allegedly", "undoubtedly", "clearly"], answer: 0 },
          { q: "___ the survey, most teenagers now get their news from video platforms.", options: ["As claimed", "According to", "Reportedly by"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Rewrite the report",
        instruction: "Complete the second sentence so that it means the same as the first. Use the word in brackets if one is given.",
        items: [
          "People say that the farmer is very proud of his plants. → The farmer is said [[to be]] very proud of his plants.",
          "People believe that the video was filmed in 2023. → The video is believed [[to have been]] filmed in 2023.",
          "Reporters claim that the actor has left the country. → It [[is claimed]] that the actor has left the country.",
          "\"I didn't share the false story,\" said the influencer. → The influencer denied [[sharing|having shared]] the false story. (share)",
          "\"Let's check the original source before we publish,\" said the editor. → The editor suggested [[checking]] the original source before publishing. (check)",
        ],
      },
      {
        kind: "open",
        title: "C. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "According to the report said that most people trust television news.", answer: "According to the report, most people trust television news. (or: The report said that most people trust television news.)" },
          { q: "She suggested me to read the full report.", answer: "She suggested that I (should) read the full report. (or: She suggested reading the full report.)" },
          { q: "The video is said to be filmed last year.", answer: "The video is said to have been filmed last year." },
          { q: "He denied to post the photo.", answer: "He denied posting the photo." },
        ],
      },
    ],
  },

  listening: {
    title: "Tutorial: following a claim back to its source",
    context:
      "You will hear a tutorial. Two students, Lily and Raj, are writing an essay about whether music helps students remember. They discuss three sources with their tutor, Dr Wells.",
    speakers: {
      "Dr Wells": "male, British, university tutor, dry sense of humour",
      Lily: "female, Vietnamese, media studies student, fluent and careful",
      Raj: "male, British Indian, media studies student, enthusiastic",
    },
    script: [
      ["Dr Wells", "Right, Lily, Raj, you've been looking at sources for your essay on music and memory. What have you found?"],
      ["Lily", "Three main ones. First, a blog post that's been shared everywhere. It claims that listening to classical music while you study improves your memory by forty per cent."],
      ["Dr Wells", "Forty per cent. That's quite a claim. Who wrote it?"],
      ["Raj", "That's the problem. There's no author's name, just the name of the website, and the website sells study playlists."],
      ["Dr Wells", "So there's a commercial interest. That doesn't automatically make it wrong, but…"],
      ["Lily", "But it's a reason to be careful. And the post doesn't link to any research. It just says, \"scientists have found\"."],
      ["Dr Wells", "Ah, the famous anonymous scientists. Okay. Second source?"],
      ["Raj", "A newspaper article from last year. It's much better. It reports on a study by a university team and quotes the lead researcher by name."],
      ["Dr Wells", "And does the article say forty per cent?"],
      ["Raj", "No, and that's what's interesting. The article says students who studied with quiet instrumental music did slightly better on a memory test. It says the researcher maintains the effect is real, but it also says she concedes the sample was small."],
      ["Dr Wells", "So the newspaper is more cautious than the blog. Good. And the third?"],
      ["Lily", "We found the original report. It was quite hard to read, honestly, but we got through it. The study had sixty-four participants, all university students."],
      ["Dr Wells", "Sixty-four. And what exactly did they find?"],
      ["Lily", "Students who listened to instrumental music remembered about six per cent more words than students who studied in silence. But students who listened to music with lyrics did worse than both groups."],
      ["Raj", "Which nobody mentions! The blog just says music. It doesn't make any distinction at all."],
      ["Dr Wells", "That's a really important detail. So where do you think the forty per cent came from?"],
      ["Raj", "We're not sure. Our best guess is that someone misread a graph. There's one chart in the report where the scale starts at sixty, so a small difference looks huge."],
      ["Dr Wells", "Plausible. You can't prove that, though, so in your essay you'd write something like \"the figure appears to come from\", rather than stating it as a fact."],
      ["Lily", "Right. Should we leave the blog out completely, then?"],
      ["Dr Wells", "Not necessarily. Actually, I'd keep it, but use it differently. It's a good example of how a claim changes as it travels. Your essay could follow the claim backwards: the blog, then the newspaper, then the original study."],
      ["Raj", "Oh, I like that. That could be our structure."],
      ["Dr Wells", "One more thing. The original study: who funded it?"],
      ["Lily", "Um, I think it said a university research grant."],
      ["Dr Wells", "Check that, and say so in the essay. Funding is one of the first things a careful reader looks for. And have you looked for any studies that tried to repeat the experiment?"],
      ["Lily", "Not yet."],
      ["Dr Wells", "Then that's your next step. One study with sixty-four students is a starting point, not a conclusion. If two or three other teams have found something similar, you can write with more confidence."],
      ["Raj", "So, to sum up: keep all three sources, compare how each one reports the result, and look for repeat studies."],
      ["Dr Wells", "Exactly. And watch your own reporting verbs. If you write that the blog proves anything, I'll be very disappointed."],
      ["Lily", "We'll stick to claims."],
      ["Dr Wells", "Good. Let's meet again in two weeks, on the fourteenth."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C1 Advanced Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "What does Dr Wells say about the website's commercial interest?", options: ["It shows that the claim is false.", "It is not important for the essay.", "It does not by itself prove the claim is wrong.", "It should be mentioned in the introduction."], answer: 2 },
          { q: "Where do the students think the figure of forty per cent came from?", options: ["a mistake in the newspaper article", "a misreading of a chart", "a different study", "a figure invented by the blogger"], answer: 1 },
          { q: "What does Dr Wells suggest they do with the blog post?", options: ["use it to show how a claim changes as it spreads", "leave it out of the essay", "contact the owner of the website", "quote it as their main source"], answer: 0 },
          { q: "What is the students' next step?", options: ["find out who funded the newspaper", "look for studies that repeated the experiment", "interview the lead researcher", "rewrite their introduction"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "C1 Advanced Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "The blog post claims that memory improves by [[40|forty]] per cent.",
          "The blog post has no author, and the website sells study [[playlists]].",
          "In the newspaper article, the researcher concedes that the [[sample]] was small.",
          "The original report had [[64|sixty-four]] participants, all university students.",
          "Music with [[lyrics]] gave worse results than studying in silence.",
          "The next tutorial is in two weeks, on the [[fourteenth|14th]].",
        ],
      },
    ],
  },

  pron: {
    title: "Attitude through intonation",
    explain: [
      "A fall (↘) sounds certain and complete: It's a good study ↘. A fall-rise (↘↗) sounds doubtful or incomplete, as if a 'but' is coming: It's a good study ↘↗ (but the sample is small).",
      "When we report a claim we do not believe, the reporting word often carries a fall-rise: He CLAIMS ↘↗ it works. / ALLEGEDLY ↘↗.",
      "A rise-fall (↗↘), starting low, going high and then falling, shows strong feeling such as surprise or disbelief: Forty per CENT ↗↘!",
    ],
    drill: [
      "It's TRUE ↘. (I'm sure.)",
      "It's TRUE ↘↗ … (but it's not the whole story.)",
      "She SAYS ↘↗ it's safe.",
      "He CLAIMS ↘↗ it doubled his harvest.",
      "ALLEGEDLY ↘↗.",
      "Forty per CENT ↗↘!",
      "Well, it's POSsible ↘↗ …",
      "The study was SMALL ↘, but the result is INteresting ↘↗.",
    ],
    practice: [
      {
        kind: "choice",
        title: "What does the speaker mean?",
        instruction: "Say each sentence with the tone shown. What does the speaker probably mean?",
        items: [
          { q: "It's a good study ↘.", options: ["The speaker fully accepts it.", "The speaker has some doubts."], answer: 0 },
          { q: "It's a good study ↘↗ …", options: ["The speaker fully accepts it.", "The speaker has a reservation."], answer: 1 },
          { q: "She SAYS ↘↗ it's safe.", options: ["She is certainly right.", "The speaker is not sure she is right."], answer: 1 },
          { q: "ALLEGEDLY ↘↗.", options: ["The speaker doubts the claim.", "The speaker is reporting a proven fact."], answer: 0 },
          { q: "Forty per CENT ↗↘!", options: ["The speaker is surprised or doesn't believe it.", "The speaker is bored by the figure."], answer: 0 },
          { q: "Well, it's POSsible ↘↗ …", options: ["The speaker strongly agrees.", "The speaker is not convinced."], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C1 Advanced",
    part1: [
      "Where do you usually get your news?",
      "Do you prefer to read the news or watch it? Why?",
      "Do you ever share news stories with your friends?",
      "Is there a kind of news that you always follow?",
    ],
    pictures: [
      "A woman is reading a message on her phone with a worried expression. The screen shows a photo with the word \"BREAKING\".",
      "A journalist is interviewing a witness in the street, holding a microphone and taking notes at the same time.",
      "Students are learning how to check whether a news story is true, comparing websites in a school computer room.",
    ],
    longTurn: {
      task: "Your pictures show people dealing with news and information. Look at two of the pictures.",
      question: "Why might these people need to be careful about the information they receive? How might they check it?",
      partner: "Where do you usually get your news? Do you trust it?",
    },
    collab: {
      task: "Here are some sources of news that people use, and a question for you to discuss.",
      question: "How far can people trust these sources of news?",
      prompts: ["social media posts", "television news", "newspaper websites", "friends and family", "videos made by individuals"],
      decide: "Which source should young people be most careful about?",
    },
    model: {
      band: "C1 Advanced: a strong answer (Grade A)",
      text:
        "I'm going to compare the woman reading the message and the students in the computer room. The woman has apparently received a \"breaking news\" message, possibly from a group chat. Messages like that are often designed to provoke a strong reaction, so she ought to be wary of sharing it before she knows where it came from. The fact that it's a photo with a dramatic word on it makes me even more sceptical, since images are easy to take out of context.\n\nThe students, on the other hand, are being taught to check information systematically. They seem to be comparing how different websites report the same story, which is probably the most reliable way to verify something quickly. If reputable sources don't mention it at all, that's usually a warning sign.\n\nSo while the woman needs to be careful, the students are learning the skills that would protect her. I suspect that kind of lesson is far more effective than simply telling people not to be gullible.",
    },
    part4: [
      "Why do false stories often spread faster than true ones?",
      "Whose job is it to stop false information: news organisations, technology companies or ordinary users?",
      "How can young people learn to judge whether a source is reliable?",
    ],
    phrases: [
      "designed to provoke a strong reaction",
      "she ought to be wary of …",
      "makes me even more sceptical",
      "easy to take out of context",
      "that's usually a warning sign",
      "According to …, but I'd question that.",
      "I'm not sure I'd go that far.",
      "Let's say … needs the most caution.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C1 Advanced Part 1 (essay)",
        task: 2,
        prompt:
          "Your class has attended a panel discussion on false information online. You have made the notes below.\n\nWho should be responsible for stopping the spread of false information online?",
        notes: ["individual users", "technology companies", "governments"],
        opinions: [
          "Nobody forces people to share things they haven't checked.",
          "The companies' own systems decide what millions of people see.",
          "Laws against false information could be used to silence critics.",
        ],
        instruction:
          "Write an essay discussing two of the groups in your notes. You should explain which group you think should take the greater responsibility, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
        target: "Write your essay in 220–260 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Scale of the problem; users and companies", develop: [] },
          { role: "Group 1", idea: "Users", develop: ["could check before sharing; but most lack time and skills"] },
          { role: "Group 2", idea: "Companies", develop: ["algorithms promote what provokes reactions; they have the tools"] },
          { role: "Which greater responsibility", idea: "Companies, with reporting verbs", develop: ["critics argue…; companies claim…"] },
          { role: "Conclusion", idea: "Companies first; users still careful", develop: [] },
        ],
        model:
          "False information now spreads faster than ever, with consequences ranging from minor embarrassment to real harm during elections and health crises. Opinion is divided as to whether the main responsibility for stopping it lies with ordinary users or with the technology companies whose platforms carry it.\n\nThose who place the responsibility on individuals argue, with some justification, that nobody is forced to share a message they have not checked. A few seconds spent looking at the source, or searching for the same story on a reputable news site, would stop much misinformation circulating. The difficulty is that most people lack the time, and often the skills, to verify everything they see, particularly when a message comes from a friend they trust.\n\nTechnology companies, by contrast, have both the power and the resources to act. Their algorithms determine which posts millions of people see, and critics have long argued that these systems promote content that provokes strong emotions, regardless of whether it is accurate. The companies themselves claim to be tackling the problem, yet false stories continue to be displayed prominently.\n\nIn my view, technology companies should bear the greater responsibility, since they shape the information environment in which individuals make their choices. Expecting each user to resist a system designed to capture their attention is unrealistic. This does not mean individuals are free of responsibility; they should still think before sharing. However, meaningful change is far more likely to come from altering the design of the platforms than from appealing to the good sense of billions of users.",
        trap: "Reporting verbs show how far you accept a source: \"claim\" suggests doubt, \"show\" suggests proof. Choose them deliberately, not just for variety.",
      },
      {
        label: "Writing 2 · C1 Advanced Part 2 (report)",
        task: 2,
        prompt:
          "The director of your college is concerned about how students get their news. You have been asked to write a report. In your report, you should describe how students at the college get their news, explain why this might be a problem, and recommend what the college could do.\n\nWrite your report.",
        target: "Write your answer in 220–260 words in an appropriate style.",
        plan: [
          { role: "Introduction", idea: "Purpose; survey", develop: [] },
          { role: "How students get news", idea: "Findings", develop: ["social media 80%, video platforms, rarely news sites"] },
          { role: "Why a problem", idea: "Evaluate", develop: ["short clips, no source; shared a false story last term"] },
          { role: "Recommendations", idea: "Two", develop: ["workshop on checking sources; free access to a quality news site"] },
        ],
        model:
          "Report on how students get their news\n\nIntroduction\nThis report outlines how students at the college obtain news and recommends steps to help them become more critical readers. It is based on a questionnaire answered by 150 students and on informal discussions with several class groups.\n\nCurrent habits\nThe findings suggest that around eighty per cent of students rely mainly on social media for news, with short video platforms being particularly popular. Fewer than one in ten regularly visit a newspaper website or watch television news. Many students reported that they rarely read beyond a headline or the first few seconds of a video.\n\nWhy this is a concern\nThe main problem is not the platforms themselves but the absence of context. News encountered in this way often appears without any indication of its source, and the most widely shared stories are frequently the most sensational rather than the most accurate. This is not merely a theoretical risk: last term, a false story about exam cancellations circulated widely among students and caused considerable confusion before staff were able to correct it.\n\nRecommendations\nIt is recommended that the college introduces a short workshop in the first term, showing students how to check the source of a story and compare it with reliable outlets. In addition, the college could arrange free student access to a quality news website, which would remove one practical barrier to using more reliable sources.\n\nConclusion\nThese measures would cost little, yet would equip students with skills that will remain valuable long after they leave the college.",
      },
    ],
  },

  study: {
    grammar: [
      ["claim + that (the writer keeps a distance)", "a strawberry farmer from Đà Lạt claimed that playing traditional music to his plants had doubled his harvest", "report an idea without accepting it as true"],
      ["I would contend that … (your own firm view)", "I would contend, however, that the strawberry story is a fairly typical example", "a polite, academic way to argue a point"],
      ["concede + that (admit a weakness)", "I concede that it is not yet clear whether these effects last into adulthood", "admit a limit, then defend your main point with but"],
      ["passive reporting", "It is often claimed that the solution is simply to trust less.", "report a common view without naming who holds it"],
    ],
    vocab: [
      ["circulating", "passing from person to person"],
      ["gullible", "too ready to believe things"],
      ["misinformation", "false information that people spread"],
      ["scepticism", "an attitude of doubt"],
      ["verify", "check that something is true"],
      ["prominently", "where it is easily seen"],
    ],
    phrases: [
      "it later emerged",
      "a note of doubt",
      "hides behind an anonymous crowd of authorities",
      "fall back on whatever they already believed",
      "trace a viral story back to its origins",
      "taken his sudden fame in good humour",
      "without thinking twice",
      "a starting point, not a conclusion",
    ],
    sentences: [
      "Cynicism, in other words, is not the opposite of gullibility. It is often its partner.",
      "Paradoxically, a source that tells you what it does not know is usually more trustworthy than one that claims to know everything.",
      "One study with sixty-four students is a starting point, not a conclusion.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "[[According]] to the report, most adults over fifty trust television news.",
        "The photo is said to [[have]] been taken in another country.",
        "He denied [[sharing|having shared]] the video, but his name was on the post.",
        "The researcher [[concedes|acknowledges|admits]] that her sample was small, but she maintains that the effect is real.",
        "Always [[verify]] a story on an official website before you forward it.",
        "Too much [[scepticism]] can be as unhelpful as believing everything you read.",
      ],
    },
  ],

  vnTip:
    "Người Việt hay viết \"According to the report said that…\" vì dịch thẳng \"Theo báo cáo nói rằng…\". Hãy chọn một: \"According to the report, …\" hoặc \"The report said that …\". Khi đọc báo tiếng Anh, gạch chân các động từ tường thuật (claim, maintain, concede, allegedly) và tự hỏi: người viết có tin điều này không?",
};
