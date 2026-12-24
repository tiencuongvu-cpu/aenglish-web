/** C2 Unit 1, "What do we know?". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C2_01: CourseUnit = {
  level: "C2",
  no: 1,
  code: "C2-01",
  title: "What do we know?",
  theme: "Knowledge",
  topic: "science",
  ielts: "C2 Proficiency Writing: essay and article; C2 Proficiency Speaking: long turn and collaborative task; C2 Proficiency Reading Parts 5 and 7: recognising distractors and the writer's views; C2 Proficiency Listening Parts 2 and 3",
  goals: [
    "read a dense academic text on knowledge and evidence and see through Band 8–9 distractors",
    "use modal verbs, reporting verbs and stance adverbials to make a claim exactly as strong as the evidence",
    "follow a public lecture on trust and testimony and note precise details",
    "move sentence stress to sharpen or change what you mean",
    "discuss pictures of how people gain knowledge with a partner, then speak for two minutes on a question card with natural precision (C2 Proficiency Speaking)",
    "write a C2 Proficiency essay that summarises and evaluates two texts on expertise, and an article about a belief you changed",
  ],

  warmup: {
    intro: "Work in small groups. Think about the facts you feel completely sure of.",
    questions: [
      "Name one thing you are certain is true. How, exactly, do you know it?",
      "Which sources of information do you trust most, and what have they done to earn that trust?",
      "Can you remember a 'fact' you once believed that turned out to be false?",
    ],
  },

  reading: {
    title: "Knowing, believing and the space between",
    lead: "We are surrounded by claims that something has been 'proven'. An old philosophical question, how we know what we think we know, has rarely been more practical.",
    paras: [
      "Ask a room of educated adults whether they know that the Earth orbits the Sun, and almost every hand will go up. Ask them how they know, and the hands come down rather more slowly. Very few people have observed the evidence directly; fewer still could reconstruct the reasoning that persuaded astronomers centuries ago. What most of us possess, on reflection, is not knowledge in the strict sense but well-placed trust: we accept the claim because people we have good reason to rely on assert it. This is not a scandal. It is simply how knowledge works in a complex society, and it may well be the only way it could work. It does mean, however, that the line between knowing and believing is far less sharp than everyday language suggests.",
      "Philosophers have argued over that line for more than two thousand years. One classical answer holds that to know something, three conditions must be met: the claim must be true, you must believe it, and your belief must be justified. Each condition sounds modest, yet each conceals difficulties. Truth is not something we can inspect directly; we only ever have access to our reasons for thinking a claim true. Justification, meanwhile, comes in degrees. A belief supported by a single anecdote and one supported by decades of careful measurement are both 'justified' in a loose sense, but it would be odd to say that they amount to the same kind of knowledge. It is in this grey zone of partial justification that most practical decisions are made.",
      "The difficulty is compounded by the fact that human beings are poor judges of their own certainty. In one experiment, a team of psychologists in Hà Nội asked volunteers to answer general-knowledge questions and to rate how confident they felt about each answer. When participants declared themselves 'completely certain', they turned out to be right only about four times in five. More striking still, the gap between confidence and accuracy was widest among those who had just read a short, persuasive article on the subject. A little information, it seems, does less to improve what we know than to inflate how sure we feel.",
      "Experts are not immune. Indeed, there is some evidence that expertise brings its own characteristic blind spots. Specialists are, quite rightly, better than amateurs at answering questions inside their field, but they tend to carry the same confidence across its borders, where their advantage largely disappears. A senior engineer may speak about economics with an assurance that her training in materials science does nothing to justify. None of this means that expert opinion should be discounted; on questions within their competence, experts remain far more reliable than the alternatives. It does suggest, however, that we ought to ask not merely whether someone is an expert, but what precisely they are an expert in.",
      "Science is often presented as a machine for producing certainty, but this description would surprise most working scientists. The strength of scientific method lies less in any single result than in the habit of checking results again. When findings are repeated by independent teams using different samples, confidence in them rises; when repeated attempts fail, confidence ought to fall. In recent decades, several fields have discovered that a worrying proportion of their published findings could not be reproduced. Critics have seized on this as proof that science is unreliable. A fairer reading would be the reverse: the failures came to light precisely because scientists went back and checked. The process is slow and untidy, but it corrects itself, which is more than can be said for most other ways of forming beliefs.",
      "How, then, should a careful reader treat the claims that reach them every day? One useful habit is to distinguish between the strength of a claim and the strength of the evidence behind it. Headlines prefer strong verbs: a food 'causes' illness, a habit 'proves' a personality type. The research underneath is usually more modest. It may show only that two things tend to occur together in a particular group, which is consistent with one causing the other but equally consistent with a third factor driving both. Readers who learn to translate 'proves' back into 'suggests', and 'causes' back into 'is associated with', will rarely be misled, although they may find the news rather less exciting.",
      "A second habit is to notice what kind of source is speaking. Testimony is not all of a kind. A claim made by someone who has nothing to gain from it, who states it in a form that others can check, and who has been right about similar matters before deserves more weight than one that lacks these features. This is not a formula that guarantees the truth; it is a way of allocating trust in proportion to the reasons for it. Such allocation is unavoidable. No one can personally verify more than a tiny fraction of what they believe, so the real choice is not whether to trust others, but whom, and how far.",
      "Some commentators conclude from all this that certainty is an illusion and that every opinion is therefore as good as any other. The conclusion does not follow, and it would be dangerous if it did. That we cannot be absolutely certain of a claim does not mean we have no reason to prefer it. A weather forecast that gives a seventy per cent chance of rain is not useless because it might be wrong; it is useful precisely because it tells us how wrong it might be. The aim is not to abolish confidence but to calibrate it, so that we are as sure as the evidence allows and no surer.",
      "Perhaps the most valuable intellectual virtue, then, is not cleverness but a particular kind of honesty: the willingness to say 'I don't know' when that is the case, and 'I was wrong' when the evidence turns. It is an uncomfortable virtue, because it is rarely rewarded in debate or online, where conviction is easily mistaken for competence. Yet a society in which more people could say those two sentences without embarrassment would, in all likelihood, be both wiser and kinder. Knowledge, after all, is not a possession to be defended but a position to be revised.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text. Each wrong option uses words from the text: find the exact sentence and check that the option says the same thing, no more and no less.",
        items: [
          {
            q: "According to paragraph A, most people's belief that the Earth orbits the Sun is based on",
            options: ["evidence they have observed for themselves.", "reasoning they could reconstruct if asked.", "trust in people they have good reason to rely on.", "lessons they remember clearly from school."],
            answer: 2,
          },
          {
            q: "What does the writer say about justification in paragraph B?",
            options: ["It can be stronger or weaker.", "It matters less than truth in practical decisions.", "It requires decades of careful measurement.", "It is the easiest of the three conditions to meet."],
            answer: 0,
          },
          {
            q: "What did the experiment described in paragraph C find?",
            options: [
              "Participants who felt completely certain were right about nine times in ten.",
              "A short persuasive article raised confidence more than it raised accuracy.",
              "Reading about a subject made participants less accurate than before.",
              "Experts were no more accurate than volunteers.",
            ],
            answer: 1,
          },
          {
            q: "What is the writer's main point about experts in paragraph D?",
            options: [
              "Their opinions should generally be treated with suspicion.",
              "Their confidence often extends beyond the area in which they are skilled.",
              "Outside their own field they are less reliable than amateurs.",
              "They rarely admit that they are uncertain.",
            ],
            answer: 1,
          },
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
            q: "In which paragraph does the writer point out that few people could explain the evidence for something they claim to know?",
            answer: 0,
          },
          {
            q: "outline a traditional definition of knowledge?",
            answer: 1,
          },
          {
            q: "describe an experiment on how confident people feel about their answers?",
            answer: 2,
          },
          {
            q: "suggest that specialists may be overconfident outside their own field?",
            answer: 3,
          },
          {
            q: "argue that the real strength of science lies in repeated checking?",
            answer: 4,
          },
          {
            q: "advise readers to compare a claim with the evidence that supports it?",
            answer: 5,
          },
          {
            q: "list features that make a source more trustworthy?",
            answer: 6,
          },
          {
            q: "reject the idea that all opinions are equally valid?",
            answer: 7,
          },
          {
            q: "praise the honesty to admit ignorance or error?",
            answer: 8,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary of paragraphs F to H. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "A careful reader separates the strength of a claim from the strength of the [[evidence]] behind it.",
          "Two things that occur together may both be driven by a [[third factor]].",
          "Trust in a source should be given in [[proportion]] to the reasons for it.",
          "The aim is not to abolish confidence but to [[calibrate]] it.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["well-placed", "adj", "sensible and justified, because it rests on good reasons", "Her confidence in the new manager turned out to be well-placed."],
      ["conceal", "verb", "hide; keep something from being seen or known", "The calm tone of the report conceals some worrying figures."],
      ["compound", "verb", "make a problem or difficulty worse", "Heavy rain compounded the delays on the motorway."],
      ["inflate", "verb", "make something seem bigger or more important than it really is", "Vivid news stories can inflate our fear of rare events."],
      ["immune (to)", "adj", "not affected or influenced by something", "No researcher is immune to the wish for an exciting result."],
      ["blind spot", "noun", "an area in which someone fails to notice or understand something", "Many talented engineers have a blind spot when it comes to costs."],
      ["discount", "verb", "treat something as unimportant or not worth believing", "We shouldn't discount her view simply because she is young."],
      ["seize on", "phrasal verb", "eagerly use something, often to support your own argument", "Rival firms seized on the delay as proof of poor management."],
      ["come to light", "phrase", "become known, often after being hidden", "The mistake only came to light during the final audit."],
      ["anecdote", "noun", "a short personal story, not systematic evidence", "One anecdote about a patient who recovered is not evidence that a treatment works."],
      ["testimony", "noun", "what other people tell us is true; evidence given by a witness", "Most of what we know about history rests on the testimony of others."],
      ["verify", "verb", "check that something is true or accurate", "The journalist phoned three sources to verify the figures."],
      ["calibrate", "verb", "adjust something so that it matches a standard accurately", "Good forecasters calibrate their predictions against their past results."],
      ["conviction", "noun", "a strong belief, or the quality of seeming very sure", "He spoke with such conviction that nobody thought to ask for evidence."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The shortage of nurses was [[compounded]] by a sudden rise in winter illnesses.",
          "Months after publication, serious errors in the calculations [[came to light]].",
          "Journalists were quick to [[seize on]] the minister's careless remark.",
          "Even the most experienced judges have [[blind spots]] when a case falls outside their usual work.",
          "It is simply impossible to [[verify]] every claim we read online.",
          "A single dramatic story can [[inflate]] our sense of how common a danger really is.",
        ],
      },
    ],
  },

  grammar: {
    title: "Precise modality and stance",
    notice:
      "Find these phrases in the text. Which show that the writer is fairly sure, which show caution, and which describe what should happen in principle? it may well be the only way / it seems / confidence ought to fall / quite rightly / would, in all likelihood, be",
    rules: [
      ["may well / might well / could well + infinitive", "it may well be the only way it could work", "A strong possibility, more likely than may alone. Well adds weight here; it has nothing to do with quality."],
      ["ought to / should for logical expectation", "when repeated attempts fail, confidence ought to fall", "What we expect to happen if the reasoning is sound, or what is right in principle."],
      ["would for a tentative judgement", "this description would surprise most working scientists", "A softened claim: the writer is confident but avoids sounding absolute or rude."],
      ["Stance adverbials (hedges and boosters)", "Specialists are, quite rightly, better than amateurs", "Short comments that show attitude or certainty: quite rightly, arguably, admittedly, in all likelihood, indeed."],
      ["Reporting verbs and limiters", "It may show only that two things tend to occur together", "Match the verb to the evidence: prove / demonstrate (strong), suggest / indicate (moderate), hint at (weak). Only and tend to narrow the claim further."],
    ],
    signals: {
      head: ["Weaker", "Moderate", "Stronger"],
      rows: [
        ["might, could", "may, it seems, appears to", "may well, will almost certainly"],
        ["hint at, raise the possibility", "suggest, indicate, point to", "show, demonstrate, establish"],
        ["conceivably, arguably", "probably, in all likelihood", "undoubtedly, clearly, indeed"],
      ],
    },
    trap: [
      {
        wrong: "Too much screen time can be the reason for her headaches.",
        right: "Too much screen time could be (or may be) the reason for her headaches.",
        why: "can describes what is generally possible (Screen time can cause headaches). For one particular case, use could, may or might.",
      },
      {
        wrong: "This survey proves that young people trust social media.",
        right: "This survey suggests that many young people trust social media.",
        why: "One survey rarely proves anything. At C2 level the strength of the verb and the quantifier must match the evidence; overclaiming counts as imprecision.",
      },
      {
        wrong: "The results may well to change our view.",
        right: "The results may well change our view.",
        why: "may well, might well and could well are modals, so the bare infinitive follows, with no to.",
      },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the most precise option",
        instruction: "Choose the option that matches the evidence in the sentence.",
        items: [
          { q: "Given the tiny sample, the study ___ a link between diet and sleep, nothing more.", options: ["proves", "hints at", "demonstrates"], answer: 1 },
          { q: "If the bridge has been designed correctly, it ___ carry forty tonnes without difficulty.", options: ["ought to", "might", "can't"], answer: 0 },
          { q: "The results have been repeated by five independent teams, so they ___ reliable.", options: ["may possibly be", "are almost certainly", "could conceivably be"], answer: 1 },
          { q: "The fall in sales ___ partly explained by the weather, but we need more data to be sure.", options: ["must be", "will be", "may be"], answer: 2 },
          { q: "She ___ be at the conference; her name is on the list of speakers.", options: ["might well", "can", "needn't"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. One word for precise stance",
        instruction: "Complete each sentence with ONE word.",
        items: [
          "The new drug may [[well]] become the standard treatment within a decade.",
          "Critics argue, quite [[rightly]], that the sample was far too small.",
          "These results, it [[seems|appears]], are less robust than first thought.",
          "Most researchers would, in all [[likelihood]], accept the revised figures.",
          "The data [[suggest|suggests|indicate|indicates]] a link, although they do not prove one.",
        ],
      },
      {
        kind: "open",
        title: "C. Make the claim match the evidence",
        instruction: "Rewrite each sentence so that the claim is no stronger than the evidence in brackets.",
        items: [
          {
            q: "Eating fish makes children cleverer. (One study found that children who ate fish scored slightly higher on tests.)",
            answer: "One study suggests that eating fish may be associated with slightly higher test scores in children.",
          },
          {
            q: "The new metro line will definitely reduce traffic. (Planners expect this, but the line has not opened yet.)",
            answer: "The new metro line ought to reduce traffic, although this remains to be seen.",
          },
          {
            q: "Social media is the reason why trust in newspapers fell. (Trust fell during the same years that social media grew.)",
            answer: "The fall in trust in newspapers may be linked to the growth of social media, although other factors could also be involved.",
          },
          {
            q: "All experts are overconfident. (Some evidence shows that experts are overconfident outside their own field.)",
            answer: "There is some evidence that experts tend to be overconfident outside their own field.",
          },
        ],
      },
    ],
  },

  listening: {
    title: "Public lecture: Second-hand knowledge",
    context:
      "You will hear part of a public lecture at a university in Hà Nội. A philosopher, Dr Eleanor Marsh, talks about how we decide whom to trust, and then answers a question from the audience.",
    speakers: {
      Chair: "female, Vietnamese accent, chair of the evening, brief and formal",
      "Dr Marsh": "female, British, philosopher, calm, precise and slightly dry",
      "Khôi": "male, Vietnamese accent, postgraduate student, confident",
    },
    script: [
      ["Chair", "Good evening, everyone, and thank you for coming. Tonight's speaker is Dr Eleanor Marsh, who works on the philosophy of knowledge. Her lecture is called 'Second-hand knowledge'. Dr Marsh."],
      ["Dr Marsh", "Thank you. Well, let me start with a small confession. I've never seen a virus. I've never measured the distance to the Moon, and I've certainly never counted the population of Brazil. And yet I'd say I know quite a lot about all three. So the question I want to look at tonight is a simple one, at least on the surface: what entitles us to call that knowledge, when almost all of it is second-hand?"],
      ["Dr Marsh", "Now, for a long time philosophers rather looked down on what they called testimony, that is, knowledge we get from other people. The ideal knower, so the story went, was someone who checked everything for themselves. I'd suggest that picture isn't just unrealistic; it's actually misleading. If you really tried to verify everything you believed, you'd get through perhaps a dozen facts before you died. Dependence on others isn't a weakness in human knowledge. It's the very thing that makes it possible."],
      ["Dr Marsh", "But, and this is the crucial point, dependence has to be intelligent. So how do we tell good testimony from bad? I want to suggest three questions. The first is about track record: has this source been right before, on similar questions? Notice the word similar. A brilliant heart surgeon has an excellent track record on hearts. On interest rates, she's just another voice in the room."],
      ["Dr Marsh", "The second question is about incentives. Does the source gain anything if I believe them? That doesn't automatically disqualify them, by the way. A company selling a medicine obviously has an incentive, but it may well be telling the truth. It simply means I should look for confirmation from someone without that interest."],
      ["Dr Marsh", "And the third, which I think is the most neglected, is about checkability. Is the claim made in a form that someone, somewhere, could test? 'This bridge can carry forty tonnes' is checkable. 'This bridge has a wonderful spirit' isn't. Sources that expose their claims to testing deserve more trust, precisely because they're taking a risk."],
      ["Dr Marsh", "Let me finish with a warning. In a small survey my team ran last year, we asked about two hundred students where they'd learned a set of facts. Nearly half couldn't remember the source of a claim they were sure was true. We call this source amnesia, and it matters, because once we forget where a belief came from, we can no longer judge how far to trust it. So my practical advice is rather unglamorous: when you learn something that matters, make a note of where it came from. Thank you."],
      ["Chair", "Thank you, Dr Marsh. We have time for one question. Yes, at the front."],
      ["Khôi", "Thanks. I'm Khôi, I'm doing a master's in public health. You said a source with an incentive might still be telling the truth. But in practice, isn't it safer just to ignore those sources altogether?"],
      ["Dr Marsh", "That's a fair challenge. It might feel safer, but I don't think it is. If you ignore everyone with an interest, you'll often be left with nobody at all, because nearly everyone has some stake in what they say. The better strategy, I'd argue, is to treat the incentive as a reason to look for independent confirmation, not as a verdict. Suspicion should send you looking for more evidence. It shouldn't replace the search."],
      ["Khôi", "So, trust, but check where you can."],
      ["Dr Marsh", "Exactly. Though I'd add: and remember where you checked."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          {
            q: "What is Dr Marsh's main point about depending on other people for knowledge?",
            options: ["It is a weakness that we should try to reduce.", "It is what makes most human knowledge possible.", "It is acceptable only for trained experts.", "It is becoming less common in the age of the internet."],
            answer: 1,
          },
          {
            q: "What does the example of the heart surgeon show?",
            options: ["A good track record counts only on similar questions.", "Experts are often wrong about their own field.", "Doctors should not comment on the economy.", "Surgeons are more careful than other experts."],
            answer: 0,
          },
          {
            q: "According to Dr Marsh, if a source has an incentive, we should",
            options: ["ignore what it says.", "assume it is not telling the truth.", "look for confirmation from someone without that interest.", "ask the source to explain its interest."],
            answer: 2,
          },
          {
            q: "In her answer to Khôi, Dr Marsh says that ignoring every source with an interest would",
            options: ["often leave us with no sources at all.", "be the safest strategy in practice.", "be the usual approach in public health.", "make most decisions much simpler."],
            answer: 0,
          },
        ],
      },
      {
        kind: "gaps",
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "The first question to ask is about the source's [[track record]] on similar questions.",
          "The most neglected of the three questions concerns [[checkability]].",
          "One example of a checkable claim is that a bridge can carry [[forty tonnes|40 tonnes]].",
          "The survey involved about [[two hundred|200]] students.",
          "Forgetting where a belief came from is called [[source amnesia]].",
          "The speaker advises making a [[note]] of where important information came from.",
        ],
      },
    ],
  },

  pron: {
    title: "Subtle stress for meaning",
    explain: [
      "In a neutral sentence, the main stress falls on the last important word. Moving it to another word adds meaning: contrast, correction or an unspoken 'but'.",
      "Compare: I didn't say she was WRONG (I said something milder). I didn't say SHE was wrong (someone else was). I didn't SAY she was wrong (but I may have implied it).",
      "Stress on a modal or auxiliary often shows stance: It MAY be true (but I have my doubts). It IS true (whatever you may think).",
    ],
    drill: [
      "The study SUGGESTS a link; it doesn't PROVE one.",
      "I didn't say the data were WRONG. I said they were INCOMPLETE.",
      "She MIGHT be right, I suppose.",
      "We DO know a great deal, despite what the critics say.",
      "Experts in MEDICINE are reliable. On ECONOMICS, it's another story.",
      "It's not WHETHER we trust others, but WHOM.",
      "I was SURE. I just wasn't RIGHT.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the main stress?",
        instruction: "Read the meaning in brackets. Choose the word that should carry the main stress.",
        items: [
          { q: "She might be right. (but I doubt it)", options: ["She", "might", "right"], answer: 1 },
          { q: "I didn't say the data were wrong. (someone else said it)", options: ["I", "say", "wrong"], answer: 0 },
          { q: "I didn't say the data were wrong. (I said they were incomplete)", options: ["I", "say", "wrong"], answer: 2 },
          { q: "The study suggests a link. (it does not prove one)", options: ["study", "suggests", "link"], answer: 1 },
          { q: "We do know a great deal. (whatever the critics claim)", options: ["We", "do", "deal"], answer: 1 },
          { q: "Most people trust doctors. (but not all of them do)", options: ["Most", "trust", "doctors"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C2 Proficiency",
    part1: [
      "Where do you usually get your news from?",
      "Do you ever check whether something you read online is true?",
      "Is there a subject you would like to know much more about?",
      "Did you enjoy science at school? Why or why not?",
    ],
    pictures: [
      "A doctor is pointing to a scan on a screen while a patient and her husband listen closely.",
      "A teenager is following a video on a phone to repair the chain of a bicycle in a garage.",
      "An elderly farmer is showing a group of students how to read the clouds before rain.",
      "A contestant on a television quiz show is thinking hard, with the audience watching in silence.",
      "Two researchers are disagreeing in front of a whiteboard covered with graphs.",
    ],
    collab: {
      first: "How much do these people need to trust the source of their information?",
      task: "Now look at all the pictures. Imagine that a science museum is planning an exhibition called “How do we know?”, and these pictures show some ideas for it.",
      question: "Talk together about what each picture suggests about the different ways people gain knowledge.",
      decide: "decide which picture would make the most thought-provoking poster for the exhibition.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "How far should people rely on experts when making decisions about their own lives?",
      ideas: ["health", "money", "information online"],
      partner: "Is it ever right to ignore expert advice?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "I'd say we should rely on experts a good deal more than we sometimes admit, but not unconditionally, and the extent depends very much on the area.\n\nHealth is the clearest case. Most of us simply aren't in a position to interpret a blood test or weigh up the risks of a treatment, so deferring to a doctor isn't naive; it's rational. That said, a good doctor will explain the options rather than dictate, and patients are entitled to ask questions, or to seek a second opinion when something doesn't add up.\n\nMoney is murkier. Financial advisers do have expertise, but they may also have an interest in selling particular products, so trust there ought to be conditional on knowing how the adviser is paid. In other words, it isn't only a question of competence but of incentives.\n\nThe internet complicates all of this, because it gives everyone the impression that the answer is a few clicks away. Reading a dozen articles on nutrition can make someone feel well informed, when in reality they've merely encountered a dozen opinions, some of them by people with no expertise whatsoever. Ironically, judging which online sources to trust is itself a kind of expertise.\n\nSo on balance, I'd argue that the sensible position lies somewhere between blind deference and reflexive suspicion. We should rely on experts where their knowledge is genuine and their interests are transparent, while keeping enough independence of mind to notice when something doesn't ring true.",
    },
    part4: [
      "Why do people sometimes go on believing information that has clearly been shown to be false?",
      "Should schools teach students how to judge the reliability of a source? How might they do it?",
      "Are experts trusted more or less than they were a generation ago? Why might that be?",
    ],
    phrases: [
      "it depends very much on the area",
      "deferring to … isn't naive; it's rational",
      "when something doesn't add up",
      "it isn't only a question of … but of …",
      "Ironically, …",
      "somewhere between blind deference and reflexive suspicion",
      "Wouldn't you say that …?",
      "I take your point, but surely …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C2 Proficiency Part 1 (essay)",
        task: 2,
        prompt: "Read the two texts below on the value of expert knowledge.",
        texts: [
          {
            title: "The end of the expert?",
            text: "For most of history, knowledge was scarce and guarded by those who had spent years acquiring it. That world has gone. Anyone with a phone can now consult the same research papers, lectures and data that were once reserved for specialists. Experts, moreover, have hardly covered themselves in glory: economists failed to foresee financial crises, and dietary advice has reversed itself more than once. Collective intelligence, in which thousands of ordinary users check and correct one another, may now be a more reliable guide than the pronouncements of a few authorities.",
          },
          {
            title: "Why expertise still matters",
            text: "Access to information is not the same as understanding it. A research paper is of little use to a reader who cannot judge its methods or tell a strong finding from a weak one. It is precisely this judgement, built up over years of training and practice, that experts possess. That experts are sometimes wrong is undeniable, but their errors are usually exposed by other experts, not by the crowd. Online communities, for their part, are just as capable of spreading a confident mistake as of correcting one.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "The question both texts address", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["information now open to all; experts' failures; collective checking", "fair on access, but overstates the crowd"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["information is not understanding; experts correct experts", "persuasive, though a little defensive"] },
          { role: "Own view", idea: "Expertise has changed, not disappeared", develop: ["experts must now explain, not just pronounce"] },
        ],
        model:
          "Whether expert knowledge has lost its value in an age of freely available information is the question at the heart of both texts, although they reach opposing conclusions.\n\nThe first text contends that the monopoly specialists once held over knowledge has been broken, since research and data are now within everyone's reach. It reinforces this claim by pointing to well-known failures of expert prediction and suggests that large online communities, correcting one another, may prove more dependable. The point about access is hard to dispute. However, the argument rests on a questionable assumption: that thousands of people checking a claim are necessarily better at it than a few who understand it deeply.\n\nThe second text exposes precisely this weakness. It distinguishes between having access to information and being able to interpret it, arguing that the capacity to evaluate evidence is what training provides. It concedes that experts make mistakes but observes that these are generally detected by other specialists rather than by the public, while online groups can amplify errors as easily as correct them. This is, to my mind, the more convincing case, although its tone is somewhat defensive and it says little about how experts might regain public trust.\n\nIn my view, expertise has not become less valuable, but the conditions under which it is accepted have changed. Experts can no longer expect to be believed simply because of their credentials; they must explain their reasoning openly and acknowledge uncertainty. Paradoxically, the more information people have, the more they need someone who can help them make sense of it.",
        trap: "A C2 summary uses your own words. Change the structure of the original as well as the vocabulary: \"Anyone with a phone can now consult…\" becomes \"research and data are now within everyone's reach\".",
      },
      {
        label: "Writing 2 · C2 Proficiency Part 2 (article)",
        task: 2,
        prompt:
          "An international magazine is running a series called “I was wrong”. Readers are invited to send in articles describing a belief they once held firmly and later changed. Your article should explain what you believed and why, what made you change your mind, and what the experience taught you about how we form opinions.\n\nWrite your article.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Title and hook", idea: "A confident belief, stated as it once felt", develop: [] },
          { role: "The belief", idea: "Why it seemed obvious", develop: ["family, newspapers, the comfort of certainty"] },
          { role: "The change", idea: "A specific moment", develop: ["a conversation and the evidence behind it"] },
          { role: "The lesson", idea: "About opinions in general", develop: ["certainty is a feeling, not proof"] },
        ],
        model:
          "The day I lost an argument and won something better\n\nUntil I was nineteen, I was absolutely certain that people who were poor were, in most cases, simply not working hard enough. It wasn't a view I had reasoned my way into. I had absorbed it, the way you absorb an accent, from relatives who had built small businesses from nothing and from a steady diet of success stories in the media. If they could do it, the logic went, anyone could.\n\nThe belief survived for years largely because I never put it to the test. It felt like common sense, and common sense, by its very nature, doesn't invite investigation.\n\nWhat finally shook it was not a book or a lecture but a conversation with a classmate at university. She had grown up in a village where the only secondary school was a two-hour walk away, and she described, without a trace of self-pity, how her older sisters had left school at thirteen to earn money for the family. When I trotted out my usual line about hard work, she didn't argue. She simply asked me how many hours a day I thought her sisters had worked. I had no answer.\n\nOver the following months, I began reading properly about social mobility, and the evidence was far more complicated than the stories I had grown up with. Effort matters, of course, but so do health, schooling, connections and plain luck.\n\nWhat the experience taught me is that certainty is a feeling, not a proof. The opinions I held most confidently were often the ones I had examined least, precisely because they had never been challenged. These days, whenever I notice that a view seems too obvious to question, I treat that as a sign that I probably should.",
      },
    ],
  },

  study: {
    grammar: [
      ["may well + infinitive", "it may well be the only way it could work", "a strong possibility; more confident than may alone"],
      ["ought to for logical expectation", "when repeated attempts fail, confidence ought to fall", "what should happen if the reasoning is sound"],
      ["stance adverbial", "would, in all likelihood, be both wiser and kinder", "a cautious but confident prediction"],
      ["concession frame", "The point about access is hard to dispute", "accept part of the other side before you develop your own view"],
    ],
    vocab: [
      ["well-placed", "sensible and justified"],
      ["compound", "make a problem worse"],
      ["inflate", "make something seem bigger than it is"],
      ["blind spot", "an area someone fails to notice or understand"],
      ["testimony", "what other people tell us is true"],
      ["calibrate", "adjust something to match a standard accurately"],
    ],
    phrases: [
      "well-placed trust",
      "in a loose sense",
      "a grey zone",
      "come to light",
      "in proportion to",
      "seize on something as proof",
      "without a shred of evidence",
      "defer to specialists",
    ],
    sentences: [
      "A little information, it seems, does less to improve what we know than to inflate how sure we feel.",
      "The aim is not to abolish confidence but to calibrate it, so that we are as sure as the evidence allows and no surer.",
      "Knowledge, after all, is not a possession to be defended but a position to be revised.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use ONE word in each gap.",
      items: [
        "The new findings may [[well]] change how doctors treat the condition.",
        "Nobody is [[immune]] to overconfidence, not even experts.",
        "If the theory is correct, the temperature [[ought]] to rise by two degrees.",
        "Problems with the data only came to [[light]] years later.",
        "We should trust a source in [[proportion]] to the evidence it offers.",
        "The study [[suggests|indicates]] a link between sleep and memory, but it does not prove one.",
      ],
    },
  ],

  vnTip:
    "Ở mức Band 8–9, phương án sai thường dùng lại đúng từ trong bài nhưng đổi mức độ chắc chắn (may → will, some → all, suggests → proves, largely disappears → less reliable). Khi làm bài, hãy gạch chân các từ chỉ mức độ (may, tend to, largely, only, some) trong câu gốc rồi so sánh từng phương án với chúng.",
};
