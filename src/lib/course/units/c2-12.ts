/** C2 Unit 12, "Getting it wrong". Original material, written to the CEFR. All people, studies and data are invented. */
import type { CourseUnit } from "../types";

export const C2_12: CourseUnit = {
  level: "C2",
  no: 12,
  code: "C2-12",
  title: "Getting it wrong",
  theme: "Science and error",
  topic: "science",
  ielts: "C2 Proficiency Writing: essay and article; C2 Proficiency Speaking: long turn and collaborative task; C2 Proficiency Reading Parts 5 and 7: writer's views; C2 Proficiency Listening Parts 2 and 3",
  goals: [
    "follow an essay on how science finds and corrects its own errors, and identify the writer's attitude to each claim",
    "use perfect infinitives and distancing structures (appears to have been, is thought to have, must have) to make careful claims about past events",
    "follow a radio interview with a scientist who withdrew her own paper, and note how she explains what went wrong",
    "divide long sentences into tone units so that a listener can follow a complex explanation",
    "discuss how far the public should trust new findings, then speak for two minutes on a question card (C2 Proficiency Speaking)",
    "write a C2 Proficiency essay on publishing failed experiments, a magazine article and a plain-English summary of a research finding",
  ],

  warmup: {
    intro: "Work in small groups. Think of a piece of health or science advice that you have heard change during your life.",
    questions: [
      "What was the advice at first, and what is it now? Who told you about the change?",
      "When a scientist says \"we were wrong\", does that make you trust science more or less?",
      "Should a newspaper report a surprising study as soon as it appears, or wait until someone has repeated it?",
    ],
  },

  reading: {
    title: "Getting it wrong: how science learns from its mistakes",
    lead: "An essay on why the most important sentence in science may be the one that scientists find hardest to say.",
    paras: [
      "The history of science is usually told as a procession of discoveries: the right idea, found by the right person, at the right moment. It could just as accurately be told as a history of errors, many of them made by brilliant people working carefully. What distinguishes science from other ways of knowing is not that it avoids mistakes but that it has a method for finding them. That method, however, is slower, messier and more dependent on luck than the textbooks tend to suggest, and the public is rarely shown how it works.",
      "Consider a case that is in no way unusual. In 2011, a small team at a university in the north of England reported that a ten-minute daily puzzle appeared to slow the decline of memory in older adults. The study was widely reported, a charity produced a booklet of puzzles, and several care homes added them to their routines. Ten years later, a much larger trial involving more than four thousand volunteers found no measurable effect at all. Nobody is thought to have behaved dishonestly. The original result is now believed to have arisen from a sample of just sixty people and from the many small choices that any analysis involves. Had anyone looked for a flaw in the design at the time, it would have been hard to find one: the study was small, but it had been carefully run.",
      "Episodes of this kind would matter less if they were rare. Over the past fifteen years, however, groups of researchers have set out to repeat large numbers of published experiments, in fields from psychology to cancer biology, and the results have been sobering. In some fields, only around half of the findings they examined could be reproduced with anything like their original strength. The phrase \"replication crisis\" has since entered the language, and it is not, on the whole, an exaggeration. Some of the original findings were probably spurious from the start, products of chance that happened to look like patterns; others may describe real effects that are simply much smaller than first reported.",
      "Part of the explanation lies in what gets published. Journals have long preferred results that are new and surprising, and an experiment that finds nothing is far less likely to appear in print than one that finds something. The effect is that failed experiments tend to remain in researchers' filing cabinets, while the occasional lucky success is published and cited. Over decades, the scientific record appears to have been tilted towards striking findings, not through any conspiracy but through thousands of individually reasonable decisions.",
      "A second cause is subtler. Any data set can be analysed in many defensible ways: which participants to exclude, which measures to compare, when to stop collecting. A researcher who tries several reasonable approaches and reports the one that works need not be dishonest, and may genuinely believe that the chosen analysis was the obvious one. Yet the result that reaches the journal is likely to have been the most impressive of many, and its apparent strength is, to that extent, an illusion.",
      "It is often assumed that peer review exists to catch problems of this sort. In reality, reviewers usually see the finished paper rather than the raw data, and they have neither the time nor the means to repeat the work. Peer review is good at spotting arguments that do not follow and methods that are plainly unsuitable; it was never designed to guarantee that a result is true. The puzzle study, it should be said, passed review without difficulty, and its reviewers can hardly be blamed for failing to detect a problem that only a larger study could reveal. The real scrutiny comes later, when other teams try to build on a finding and discover whether it holds.",
      "The response of the scientific community has been more constructive than the word \"crisis\" might imply. Researchers are increasingly expected to preregister their studies, stating in advance what they will measure and how they will analyse it, so that the forking paths of analysis are closed before the data arrive. Some journals now accept papers on the strength of their design alone, before any results exist, which removes the temptation to favour exciting outcomes. Early evidence suggests that such journals publish far more null results, which is exactly what one would expect if the earlier literature had been inflated. Large collaborations, in which dozens of laboratories run the same experiment at the same time, have also made it possible to test a claim with thousands of participants within a single year.",
      "There is, however, a danger in all this. The language of crisis can be borrowed by those who wish to dismiss inconvenient science altogether, as though the discovery that some findings were weak showed that all findings are worthless. The opposite is closer to the truth. A field that regularly discovers its own errors is a field whose corrective machinery is working; it is the fields that never revise anything that ought to worry us. The scandal would be a science that had no means of noticing it had gone wrong.",
      "What, then, should the rest of us take from this? Perhaps simply that a single study, however striking, is the beginning of a conversation rather than its conclusion, and that the most trustworthy findings are those that have survived repeated attempts to overturn them. A mature public understanding of science would expect error, reward those who expose it and value replication as highly as discovery. It would also accept that the most important words in science may well be the hardest ones to say: we were wrong.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          { q: "What is the writer's main point in the first paragraph?", options: ["Brilliant scientists rarely make serious mistakes.", "Science is defined by its ability to find errors, though the process is untidy.", "The textbook account of science is entirely false.", "The public is not interested in how science works."], answer: 1 },
          { q: "What does the writer suggest about the puzzle study in paragraph B?", options: ["Its authors deliberately exaggerated their results.", "Care homes should have waited for official approval.", "It was probably misled by its small size and the choices made in analysing it.", "Later researchers repeated it with the same number of volunteers."], answer: 2 },
          { q: "According to paragraph D, why has the scientific record become tilted?", options: ["because a few researchers have deliberately hidden their results", "because many reasonable choices together have favoured surprising results", "because journals refuse to publish any negative findings", "because scientists rarely cite the work of others"], answer: 1 },
          { q: "What is the writer's attitude to people who use the replication crisis to reject science?", options: ["The writer thinks their argument has the logic backwards.", "The writer accepts that they have a reasonable point.", "The writer believes they are right about some fields.", "The writer is unsure how to respond to them."], answer: 0 },
        ],
      },
      {
        kind: "match",
        title: "C2 Proficiency Reading Part 7: Multiple matching",
        instruction: "For questions 1–9, choose from the paragraphs (A–I). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H", "Paragraph I"],
        items: [
          { q: "In which paragraph does the writer contrast two ways of telling the story of science?", answer: 0 },
          { q: "describe a finding that was put into practice before it was tested on a larger scale?", answer: 1 },
          { q: "defend the use of a dramatic phrase?", answer: 2 },
          { q: "explain how unsuccessful experiments disappear from view?", answer: 3 },
          { q: "suggest that a researcher may honestly believe a selective choice was natural?", answer: 4 },
          { q: "explain what a checking process was and was not intended to do?", answer: 5 },
          { q: "describe changes that remove a temptation before results are known?", answer: 6 },
          { q: "warn that an argument about weak findings can be misused?", answer: 7 },
          { q: "recommend treating one study as a starting point?", answer: 8 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary of paragraphs D to G. Choose ONE WORD ONLY from the text for each answer.",
        items: [
          "Experiments that find nothing often stay in researchers' filing [[cabinets]] instead of being published.",
          "Reporting only the analysis that works makes a result's strength partly an [[illusion]].",
          "Reviewers usually see the finished paper rather than the [[raw]] data.",
          "When researchers [[preregister]] a study, they state in advance what they will measure.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["replicate / replication", "verb / noun", "repeat an experiment to see whether the same result appears; the act of doing this", "No one has managed to replicate the original finding with a larger group."],
      ["reproduce", "verb", "obtain the same result again by repeating a study", "The effect could not be reproduced in three other laboratories."],
      ["sobering", "adj", "making you serious and thoughtful, often because it shows a problem", "The latest figures on library closures make sobering reading."],
      ["inflate", "verb", "make something seem larger or more important than it really is", "Counting the same visitors twice inflated the museum's figures."],
      ["defensible", "adj", "able to be supported with good reasons", "Each of the three methods is defensible, but they give different answers."],
      ["peer review", "noun phrase", "the checking of research by other experts before it is published", "The paper is still going through peer review."],
      ["preregister", "verb", "publicly record the plan of a study before collecting the data", "The team preregistered its hypotheses on an open website."],
      ["null result", "noun phrase", "a finding that shows no effect or difference", "A null result can be just as informative as a positive one."],
      ["overturn", "verb", "show that an accepted idea or decision is wrong and replace it", "New evidence overturned the theory within a decade."],
      ["retract", "verb", "formally withdraw a published article because it is unreliable", "The journal retracted the paper after the error was confirmed."],
      ["flaw", "noun", "a mistake or weakness that makes something less effective or reliable", "A small flaw in the code changed every result in the table."],
      ["scrutiny", "noun (uncountable)", "careful and detailed examination", "The figures will not survive close scrutiny."],
      ["spurious", "adj", "false, though it may appear to be genuine or logical", "The link between the two trends turned out to be spurious."],
      ["corrective", "adj", "designed to put right something that is wrong", "Regular audits act as a corrective to careless accounting."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "After the error was confirmed, the authors asked the journal to [[retract]] their article.",
          "The apparent link between coffee and creativity turned out to be [[spurious]].",
          "A study that finds no effect is said to have produced a [[null result]].",
          "Several independent teams tried to [[replicate]] the experiment.",
          "The claims did not stand up to careful [[scrutiny]].",
          "Choosing only the best days [[inflated]] the average.",
        ],
      },
    ],
  },

  grammar: {
    title: "Deduction and distance: perfect infinitives",
    notice:
      "Science writers often need to talk about the past without claiming more certainty than they have. Find these phrases and decide who is making each claim and how sure they are: \"Nobody is thought to have behaved dishonestly\" (B); \"is now believed to have arisen from a sample of just sixty people\" (B); \"appears to have been tilted\" (D); \"is likely to have been the most impressive of many\" (E).",
    rules: [
      ["seem / appear + perfect infinitive", "the scientific record appears to have been tilted towards striking findings", "appear to have done / have been done: a cautious claim about the past, based on what we can see now. Compare it appears that the record has been tilted: same meaning, less compact."],
      ["Passive reporting + perfect infinitive", "The original result is now believed to have arisen from a sample of just sixty people", "be thought / believed / said / reported to have done: reports a past event as the view of others, not as a fact the writer guarantees. Common in formal and academic writing."],
      ["be likely / unlikely / bound to + perfect infinitive", "the result that reaches the journal is likely to have been the most impressive of many", "Expresses probability about something that has already happened: is likely to have been = probably was."],
      ["must / can't / may have done: deduction from evidence", "Something must have gone wrong in the code, because the effect was far too large.", "must have = I am almost certain it happened; can't have = I am almost certain it did not; may / might / could have = it is possible. Base the choice on the evidence you have."],
      ["Negative reporting: no one is thought to have", "Nobody is thought to have behaved dishonestly.", "Put the negative in the subject (Nobody, None of the authors) rather than in the infinitive: Nobody is thought to have cheated is more natural than Everybody is thought not to have cheated."],
    ],
    signals: {
      head: ["Meaning", "Typical structure"],
      rows: [
        ["almost certain it happened", "must have done, is bound to have done"],
        ["probably happened", "is likely to have done, will have done"],
        ["it looks as if it happened", "appears / seems to have done"],
        ["others say it happened", "is thought / believed / said / reported to have done"],
        ["almost certain it did not happen", "can't have done, cannot possibly have done"],
      ],
    },
    trap: [
      { wrong: "The data is believed to be collected in 2011.", right: "The data is believed to have been collected in 2011.", why: "For a past event, use the perfect infinitive (to have been collected). To be collected refers to now or the future." },
      { wrong: "The authors must cheat, because the numbers are too perfect.", right: "The authors may have made an error, because the numbers are too perfect. / The numbers seem too perfect to have arisen by chance.", why: "Must + infinitive is about the present, and the deduction is too strong for the evidence. Choose must have, may have or can't have to match how sure you really are." },
      { wrong: "It is said that the study is reported to have been flawed.", right: "The study is reported to have been flawed.", why: "One reporting structure is enough. Stacking two (It is said that … is reported to …) adds words but no meaning." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the structure that fits the evidence",
        instruction: "Choose the best option to complete each sentence.",
        items: [
          { q: "Three independent teams failed to find the effect, so the original result ___ a fluke.", options: ["must have been", "can't have been", "is being"], answer: 0 },
          { q: "The samples were sealed and stored at the correct temperature, so they ___ contaminated in the freezer.", options: ["must have been", "can't have been", "are said to be"], answer: 1 },
          { q: "The first measurements ___ taken by a student who had not been trained.", options: ["are thought to have been", "are thought to be", "think to have been"], answer: 0 },
          { q: "With only sixty participants, the study ___ some spurious results.", options: ["is likely to have produced", "is likely producing", "likely to have produced"], answer: 0 },
          { q: "None of the reviewers ___ the raw data.", options: ["appears to have seen", "appear seeing", "appears to see it before"], answer: 0 },
          { q: "The error ___ for years before anyone noticed it.", options: ["seems to go unnoticed", "seems to have gone unnoticed", "seemed having gone unnoticed"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the sentences",
        instruction: "Write ONE word in each gap.",
        items: [
          "The original result is now believed to [[have]] arisen from a small sample.",
          "Nobody is thought to have behaved [[dishonestly]].",
          "The figures appear to have [[been]] copied from an earlier report.",
          "Someone must have entered the numbers in the wrong column; it [[can't|cannot]] have been a coincidence.",
          "The experiment is said to have been repeated more [[than]] a dozen times.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite with distance",
        instruction: "Rewrite each sentence so that it reports the claim more carefully. Use the word in brackets and a perfect infinitive.",
        items: [
          { q: "The researchers made a mistake in the analysis. (appear)", answer: "The researchers appear to have made a mistake in the analysis." },
          { q: "People say that the experiment was first carried out in the 1950s. (said)", answer: "The experiment is said to have been first carried out in the 1950s." },
          { q: "It is probable that the effect was exaggerated by the small sample. (likely)", answer: "The effect is likely to have been exaggerated by the small sample." },
          { q: "I am sure that the results did not come from the same laboratory. (can't)", answer: "The results can't have come from the same laboratory." },
        ],
      },
    ],
  },

  listening: {
    title: "Radio interview: the day I withdrew my own paper",
    context: "You will hear part of a science programme on a British radio station. The presenter is talking to Dr Anna Price, a neuroscientist who withdrew one of her own published papers after finding an error.",
    speakers: {
      Presenter: "male, British radio presenter, warm and curious",
      "Dr Price": "female, British neuroscientist, thoughtful and candid",
    },
    script: [
      ["Presenter", "My guest today did something that many scientists dread. Two years ago, Dr Anna Price asked a journal to retract one of her own papers. Anna, thank you for coming in. Perhaps you could start by telling us what the paper claimed."],
      ["Dr Price", "Of course. We'd been looking at whether people sleep better after spending time outdoors in daylight, and we reported quite a strong effect: people who had spent at least two hours outside appeared to fall asleep around twenty minutes faster. It was a neat result, and, to be honest, it got rather more attention than it deserved."],
      ["Presenter", "And when did you realise something was wrong?"],
      ["Dr Price", "About eight months after it came out. A PhD student in another country, Daniel, emailed me. He'd downloaded our data, which we'd made public, and he couldn't get the same numbers. My first reaction, I'm slightly ashamed to say, was that he must have made a mistake himself."],
      ["Presenter", "But he hadn't."],
      ["Dr Price", "He hadn't. When I sat down with the code, it took me about an afternoon to find it. One line in our program had swapped two columns, so for a third of the participants, the times they went to bed had been recorded as the times they fell asleep. Once I corrected it, the effect shrank to something like four minutes, which is well within what you'd expect by chance. The whole headline finding had come from a single line of code."],
      ["Presenter", "That must have been an awful moment."],
      ["Dr Price", "It was. I remember feeling physically sick. You think about the people who cited the paper, the journalists who wrote about it, and, frankly, your own reputation. There's a strong temptation to tell yourself that the error can't have mattered very much, or that a correction would be enough. But a correction is for a mistake that leaves the conclusion intact. This one didn't."],
      ["Presenter", "So you asked for a retraction. How did your colleagues react?"],
      ["Dr Price", "Far better than I'd feared. I'd assumed that a retraction would be treated as a kind of disgrace, because historically it's been associated with fraud. In fact, most people were supportive, and several wrote to say that they'd had near misses of their own. The journal's editor told me that self-retractions for honest errors are still unusual, which I think says something about how afraid people are."],
      ["Presenter", "What about Daniel?"],
      ["Dr Price", "We've since written a paper together, which I think is the best possible outcome. He did exactly what science needs people to do. And none of it would have happened if we hadn't shared the data. That's the lesson I'd most like listeners to take away: openness is what made the error findable."],
      ["Presenter", "Has it changed the way your laboratory works?"],
      ["Dr Price", "Enormously. Every analysis is now checked by a second person who wasn't involved in writing the code. We preregister our studies, so we commit to the analysis before we see the results. And we have a rule that any finding which seems surprisingly large gets checked twice, because surprisingly large effects are more likely to have come from a mistake than from nature being unusually generous."],
      ["Presenter", "Would you encourage other scientists to do what you did?"],
      ["Dr Price", "Without hesitation. It is painful, but it's much less painful than living with a result you know to be wrong. And I'd say to the public: when you hear that a paper has been retracted for an honest mistake, that's not a sign that science is broken. It's a sign that somebody checked."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "How does Dr Price describe the attention her original paper received?", options: ["It was fully justified by the size of the effect.", "It was greater than the paper merited.", "It came mainly from other scientists.", "It was mostly critical."], answer: 1 },
          { q: "What was her first reaction to Daniel's email?", options: ["She assumed the fault was his.", "She immediately checked her own code.", "She asked the journal for advice.", "She ignored it for several months."], answer: 0 },
          { q: "Why did she decide that a correction would not be enough?", options: ["The journal did not allow corrections.", "The error affected only a third of the participants.", "The mistake changed the paper's main conclusion.", "Other researchers had already cited the paper."], answer: 2 },
          { q: "What does she see as the most important lesson of the episode?", options: ["Young researchers should be more cautious.", "Sharing data made it possible to find the mistake.", "Journals should check code before publication.", "Retractions should be kept confidential."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "People who spent time outside appeared to fall asleep around [[twenty|20]] minutes faster.",
          "Daniel contacted Dr Price about [[eight|8]] months after the paper came out.",
          "The error was caused by one line of code that had swapped two [[columns]].",
          "After the correction, the effect shrank to about [[four|4]] minutes.",
          "Historically, retraction has been associated with [[fraud]].",
          "Every analysis in her laboratory is now checked by a [[second person]].",
        ],
      },
    ],
  },

  pron: {
    title: "Chunking long sentences into tone units",
    explain: [
      "A long sentence is easier to follow when it is spoken in tone units: short groups of words, each with one main stress, separated by a slight pause (marked / here). Listeners use these chunks to work out the grammar of what they hear.",
      "Chunk by meaning, not by breath: keep a subject with its verb where possible, pause after a fronted phrase or a long subject, and put a short parenthetical phrase (\"to be honest\", \"it should be said\") in a chunk of its own, slightly lower and faster.",
      "Avoid pausing between words that belong tightly together, such as an adjective and its noun (\"a neat / result\") or a verb and its object. A pause in the wrong place can make a fluent speaker sound hesitant, or even change the meaning.",
    ],
    drill: [
      "The original RESult / is now believed to have ARisen / from a sample of just SIXty people.",
      "It was a neat reSULT, / and, to be HONest, / it got rather more atTENtion / than it deSERVED.",
      "When I sat down with the CODE, / it took me about an AFternoon / to FIND it.",
      "Peer REview / was never deSIGNED / to guarantee that a result is TRUE.",
      "A single STUdy, / however STRIking, / is the beGINning of a conversation.",
      "Openness / is what made the error FINDable.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where should the pause go?",
        instruction: "Say each sentence aloud. Choose the version with the most natural tone units.",
        items: [
          { q: "The study that reached the journal was the most impressive of many.", options: ["The study that reached the journal / was the most impressive of many.", "The study that / reached the journal was the most / impressive of many.", "The study / that reached / the journal was / the most impressive of many."], answer: 0 },
          { q: "To be honest, it got more attention than it deserved.", options: ["To be / honest, it got more attention than it / deserved.", "To be honest, / it got more attention / than it deserved.", "To be honest it got / more attention than / it deserved."], answer: 1 },
          { q: "In some fields, only around half of the findings could be reproduced.", options: ["In some / fields only around / half of the findings could be reproduced.", "In some fields only around half / of the / findings could be reproduced.", "In some fields, / only around half of the findings / could be reproduced."], answer: 2 },
          { q: "A field that discovers its own errors is a field whose machinery is working.", options: ["A field that discovers its own errors / is a field whose machinery is working.", "A field that / discovers its own errors is a / field whose machinery is working.", "A / field that discovers its own / errors is a field whose / machinery is working."], answer: 0 },
          { q: "When you hear that a paper has been retracted, that is not a sign that science is broken.", options: ["When you hear that a / paper has been retracted that is / not a sign that science is broken.", "When you hear that a paper has been retracted, / that is not a sign / that science is broken.", "When you / hear that a paper has / been retracted that is not a / sign that science is broken."], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C2 Proficiency",
    part1: [
      "How do you usually find out about new scientific discoveries?",
      "Was there a science subject at school that you particularly enjoyed? Why?",
      "Have you ever changed your mind about something because of new evidence?",
      "Do you check where a piece of health advice comes from before you follow it?",
    ],
    pictures: [
      "A researcher is looking at a computer screen full of numbers late at night, with her head in her hands.",
      "Two scientists in different countries are on a video call, comparing two tables of results.",
      "A newspaper headline announces that a common food is \"the secret to a long life\".",
      "A group of volunteers is taking part in a large study in a sports hall, wearing sleep monitors.",
      "A journal editor is reading a letter that asks for a paper to be withdrawn.",
    ],
    collab: {
      first: "How might the people in these situations be feeling?",
      task: "Now look at all the pictures. Imagine that a science museum is planning an exhibition called “How science corrects itself”, and these pictures show some of the stages it will include.",
      question: "Talk together about what each situation shows about the way scientific knowledge changes.",
      decide: "decide which situation would make the most effective opening for the exhibition.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "How far should the public trust new scientific findings?",
      ideas: ["single studies and repeated results", "the role of the media", "honest mistakes"],
      partner: "Should newspapers wait before reporting surprising studies?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "I think the honest answer is that it depends very much on what kind of finding we're talking about, and how long it's been around.\n\nA single study, however exciting, is really just the first step. It may well turn out to be right, but a great many striking results are later found to have been exaggerated, usually not through any dishonesty but because the original samples were small or the analysis was more flexible than anyone realised. So my instinct with a brand-new finding is to treat it with interest but a degree of caution, rather than to change my behaviour the next morning.\n\nThat's very different, though, from a conclusion that has been tested again and again by independent teams. Something like the link between smoking and lung disease has survived decades of scrutiny, and doubting it at this point isn't scepticism, it's simply ignoring the evidence.\n\nThe media play a large part in blurring this distinction. A headline rarely tells you whether you're reading about the first study of its kind or the fiftieth, and that's arguably the most useful thing a reader could know.\n\nAs for honest mistakes, I'd actually say they ought to increase our trust, at least when they're openly corrected. If scientists never admitted being wrong, that would be far more worrying, because it would suggest that nobody was checking.\n\nSo, in short: trust the pattern more than the single result, and trust the people who are willing to say they got it wrong.",
    },
    part4: [
      "Do you think scientists should be rewarded for repeating other people's experiments?",
      "Why do you think people sometimes continue to believe a finding after it has been shown to be wrong?",
      "Should ordinary people be able to see the data behind scientific studies?",
    ],
    phrases: [
      "I think the honest answer is that it depends …",
      "It may well turn out to be right, but …",
      "are later found to have been exaggerated",
      "treat it with interest but a degree of caution",
      "has survived decades of scrutiny",
      "That's arguably the most useful thing …",
      "I'd actually say they ought to …",
      "So, in short: …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C2 Proficiency Part 1 (essay)",
        task: 2,
        prompt: "Read the two texts below on publishing experiments that find nothing.",
        texts: [
          {
            title: "The missing half of science",
            text: "For every published study showing that a treatment works, there may be several unpublished ones showing that it does not. When failed experiments are left unpublished, other teams waste years repeating them, and the evidence that reaches doctors and policymakers is distorted in favour of success. Science can only correct itself if it can see its own failures. Journals, funders and universities should therefore treat a well-designed study that finds nothing as a contribution, not as an embarrassment, and publish it accordingly.",
          },
          {
            title: "Not every dead end deserves a map",
            text: "It is easy to call for every result to be published, but harder to say who will read them. Journals already receive far more papers than reviewers can properly examine, and filling them with experiments that went nowhere would make the important findings harder still to find. Many studies fail for dull reasons, such as faulty equipment or too few volunteers, and these tell us very little. A brief online record of what was attempted would serve the purpose far better than a full article.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "Why the question matters: a record of science that shows only success", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["distorted evidence; wasted effort; self-correction needs failures", "persuasive; but treats every failure as equally useful"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["reviewer overload; dull failures; short online record", "practical; risks keeping informative null results out of sight"] },
          { role: "Own view", idea: "Distinguish well-designed null results from failed attempts", develop: ["publish the first properly; record the second briefly"] },
        ],
        model:
          "Whether science should publish the experiments that find nothing may seem a technical question, but it goes to the heart of how far the scientific record can be trusted.\n\nThe first text argues that leaving failed studies unpublished does real harm. Not only do other researchers waste time repeating work that has already been done, but the evidence available to doctors and governments is skewed towards treatments that appear to work. Its central claim, that science cannot correct mistakes it cannot see, is compelling. Where it is less convincing is in implying that every unsuccessful study is equally worth reading.\n\nThe second text takes a more pragmatic line. It points out that reviewers are already overstretched and that many experiments fail for reasons of no wider interest, such as broken equipment or insufficient participants. Rather than full articles, it proposes a brief public record of what was tried. This is a sensible concern, yet the writer appears to have overlooked the difference between a study that collapsed and one that was carried out properly and simply found no effect. The latter is genuinely informative, and reducing it to a line in a database would risk keeping it out of sight.\n\nIn my view, the most defensible position combines the two. A carefully designed study that produces a null result deserves full publication, since it changes what we know. A study abandoned for practical reasons merits only a short record, enough to prevent duplication. Drawing that distinction would allow science to see its failures without burying its successes.",
        trap: "Summarise in your own words. \"Not only do other researchers waste time …\" reports Text 1 accurately without copying its sentences; lifting whole phrases from the texts loses marks for language.",
      },
      {
        label: "Writing 2 · C2 Proficiency Part 2 (article)",
        task: 2,
        prompt:
          "A popular science magazine has invited readers to submit articles with the title \"Why we should celebrate being wrong\". Write an article explaining why admitting errors is important in science and in everyday life, and suggesting how people and institutions could be encouraged to do it more often.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Hook", idea: "A familiar moment: the discomfort of saying \"I was wrong\"", develop: [] },
          { role: "Science", idea: "Retractions for honest errors show that checking works", develop: ["shared data made a mistake findable"] },
          { role: "Everyday life", idea: "Admitting mistakes builds trust at work and at home", develop: [] },
          { role: "Encourage it", idea: "Change the rewards", develop: ["credit for corrections", "no-blame reviews", "leaders who go first"] },
          { role: "Close", idea: "Return to the hook with a new meaning", develop: [] },
        ],
        model:
          "Few sentences are as uncomfortable to say as \"I was wrong\". We avoid them in meetings, in arguments with our families and, it turns out, in laboratories. Yet there is a strong case that these three words deserve not embarrassment but applause.\n\nConsider science. When a researcher discovers an honest error in her own published work and asks for the paper to be withdrawn, it is tempting to see a scandal. In fact, it is the system working exactly as it should. Somebody checked, the mistake was found and the record was put right. A science in which nobody ever admitted error would not be more reliable; it would simply be one in which errors went unnoticed.\n\nThe same is true closer to home. A manager who admits that a decision was misjudged is far more likely to be trusted the next time than one who insists that everything went to plan. Children who see their parents acknowledge mistakes learn that being wrong is survivable, which may be the most useful lesson of all.\n\nWhy, then, is it so rare? Largely because we reward the opposite. Careers are built on striking results rather than careful corrections, and many organisations treat any error as a failure of character rather than a source of information. Changing this need not be complicated. Universities could give formal credit to researchers who correct the record, including their own. Workplaces could hold reviews of what went wrong in which the aim is to learn rather than to blame. And above all, people in positions of authority could go first, because nothing makes admitting a mistake easier than seeing someone senior do it without disaster.\n\nThe next time you catch yourself defending a position you suspect is wrong, it may be worth remembering that the most respected people are not those who are never mistaken. They are those who can say so.",
        trap: "An article needs a voice that engages the reader. A direct question (\"Why, then, is it so rare?\") and a hook that returns at the end work in an article; they would be out of place in a formal report.",
      },
      {
        label: "Writing 3 · A plain-English summary of a research finding",
        task: 2,
        prompt:
          "Read this summary written for scientists: \"In a preregistered randomised trial (n = 4,212) of adults aged 65–80, a daily ten-minute puzzle intervention over 24 months produced no statistically significant difference in episodic memory scores relative to an active control (standardised mean difference 0.02; 95% CI −0.04 to 0.08). These findings do not support earlier reports of a protective effect.\" Rewrite it for the readers of a local newspaper. Explain what was tested, what was found and what it means, without technical terms, and with the right amount of caution.",
        target: "120–150 words",
        plan: [
          { role: "What was tested", idea: "A daily puzzle and memory in older people", develop: ["over 4,000 people, two years"] },
          { role: "How", idea: "A fair comparison", develop: ["plan published in advance", "a similar activity for the other group"] },
          { role: "What was found", idea: "No real difference", develop: [] },
          { role: "What it means", idea: "Earlier claims are unlikely to have been right; puzzles are still enjoyable", develop: [] },
        ],
        model:
          "Do daily puzzles protect our memory as we get older? A new study suggests that, sadly, they probably do not.\n\nResearchers followed more than 4,000 people aged between 65 and 80 for two years. Half were asked to do a ten-minute puzzle every day, while the other half spent the same time on a similar but less demanding activity. Crucially, the team published its plans before the study began, so it could not change its methods once the results were known.\n\nAt the end of the two years, the memory of the two groups was almost exactly the same. An earlier, much smaller study that found a benefit is now likely to have been misled by chance.\n\nNone of this means that puzzles are bad for you. They can be enjoyable and sociable, but on this evidence, they are not a way to keep your memory sharp.",
        trap: "Plain English is not careless English. Keep the caution of the original (\"probably do not\", \"is now likely to have been\"), but replace every technical term (randomised, n, confidence interval) with words a general reader would use.",
      },
    ],
  },

  study: {
    grammar: [
      ["appear + perfect infinitive", "the scientific record appears to have been tilted towards striking findings", "a cautious claim about the past from present evidence"],
      ["passive reporting + perfect infinitive", "The original result is now believed to have arisen from a sample of just sixty people", "reports others' view of a past event"],
      ["be likely to + perfect infinitive", "the result that reaches the journal is likely to have been the most impressive of many", "probability about the past"],
      ["can't have: negative deduction", "the error can't have mattered very much", "almost certain something did not happen"],
    ],
    vocab: [
      ["replicate", "repeat a study to check its result"],
      ["retract", "formally withdraw a published paper"],
      ["null result", "a finding that shows no effect"],
      ["spurious", "false, though it seems genuine"],
      ["scrutiny", "careful, detailed examination"],
      ["preregister", "record a study's plan before collecting data"],
    ],
    phrases: [
      "a procession of discoveries",
      "the results have been sobering",
      "not through any conspiracy but through thousands of individually reasonable decisions",
      "its apparent strength is, to that extent, an illusion",
      "the forking paths of analysis are closed before the data arrive",
      "corrective machinery",
      "the beginning of a conversation rather than its conclusion",
      "openness is what made the error findable",
    ],
    sentences: [
      "What distinguishes science from other ways of knowing is not that it avoids mistakes but that it has a method for finding them.",
      "The scandal would be a science that had no means of noticing it had gone wrong.",
      "It's a sign that somebody checked.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "The journal agreed to [[retract]] the paper after the error was confirmed.",
        "The first result is believed to [[have]] come from a very small sample.",
        "A study that finds no effect produces a [[null result]].",
        "Researchers now [[preregister]] their studies before collecting any data.",
        "The link between the two trends turned out to be [[spurious]].",
        "The figures did not survive close [[scrutiny]].",
      ],
    },
  ],

  vnTip:
    "Người Việt hay viết \"The study is believed to be done in 2011\": với sự việc đã xảy ra, phải dùng \"to have been done\" (is believed to have been done). Khi kể lại một kết quả nghiên cứu, hãy tự hỏi: mình chắc đến đâu? Chắc gần như chắc chắn: must have; có lẽ: is likely to have; người khác nói vậy: is said / thought to have. Chọn đúng mức này là điểm cộng lớn ở C2.",
};
