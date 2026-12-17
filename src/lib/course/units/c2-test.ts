/** C2 End-of-level test (Units 1–12). Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const C2_TEST: CourseCheck = {
  level: "C2",
  kind: "test",
  code: "C2-T",
  title: "End-of-level test",
  covers: "Units 1–12",
  intro:
    "This is the final test of Aenglish Core English. It covers all twelve units of Level C2 and takes about 2 hours: Reading (30 minutes), Language in use (40 minutes) and Writing (45 minutes), followed by a speaking test of about 16 minutes with a partner and your teacher. Work without a dictionary or your notes. The pass mark is 70%. The speaking and writing follow the Cambridge C2 Proficiency format, and the writing is marked for content, communicative achievement, organisation and language. The reading is at the level of Academic IELTS Passage 3. A learner who passes comfortably is ready to work through the Academic IELTS series towards Band 8 and 9.",

  reading: {
    title: "The expert's dilemma",
    paras: [
      "Few professions have been more thoroughly transformed by the internet than that of the expert. A generation ago, a doctor, an engineer or an economist could expect their pronouncements to be received, if not always with gratitude, then at least with a measure of deference. Today, any claim they make can be challenged within minutes by thousands of people, some of them genuinely knowledgeable, many of them not. It has become commonplace to speak of a crisis of trust in expertise, and to attribute it to a public that has grown impatient with complexity.",
      "That diagnosis is, at best, incomplete. Surveys in many countries suggest that trust in scientists, as a group, has remained fairly stable over several decades, even as trust in politicians, journalists and large companies has declined. What appears to have changed is not so much the public's willingness to trust experts as the conditions under which expert advice reaches them. Advice that once arrived through a handful of newspapers and broadcasters now arrives through countless channels, stripped of context, often in the form of a single striking sentence, and frequently alongside an equally confident claim to the contrary.",
      "In such an environment, experts face a genuine dilemma. If they express their findings with the caution that the evidence warrants, hedging every claim and acknowledging every uncertainty, they risk being drowned out by those who speak with unearned confidence. If, on the other hand, they simplify their message in order to be heard, they risk overstating what is known, and their credibility suffers badly if the simplified message later turns out to be wrong. Neither strategy is costless, and the choice between them is rarely discussed openly.",
      "Some researchers have argued that the dilemma is less acute than it appears. In a series of experiments, members of the public were shown news stories about scientific findings in which the level of uncertainty was either stated plainly or left out. Contrary to what many communicators had assumed, readers did not, on the whole, trust the findings less when the uncertainty was made explicit; in some cases they trusted them slightly more. What damaged trust was not the admission of uncertainty but the discovery, after the fact, that it had been concealed.",
      "These findings should be treated with some caution. Most of the experiments involved relatively uncontroversial topics, and readers who already hold strong views may respond quite differently to an expert's admission of doubt, seizing on it as evidence that the science is unsettled. Nonetheless, they point towards a conclusion that is both modest and important: honesty about the limits of knowledge need not be a weakness, provided that it is accompanied by a clear statement of what is known and what follows from it in practice.",
      "This places a considerable burden on experts themselves. It requires them to calibrate their language with unusual precision, distinguishing between what the evidence establishes, what it suggests and what it merely permits. It requires the humility to say \"we do not yet know\" and the confidence to say \"but this is the best available guidance.\" And it requires a willingness to correct themselves in public, promptly and without defensiveness, when new evidence emerges.",
      "None of this will, by itself, restore the deference that experts once enjoyed, and it is not obvious that it should. A public that questions expert advice is, in many respects, healthier than one that accepts it unquestioningly. The aim, rather, should be a relationship in which scepticism is directed at the quality of the evidence rather than at the motives of those who present it. Building that relationship is a slow process, and it depends as much on the conduct of experts as on the attitudes of the public they serve.",
    ],
    tasks: [
      {
        kind: "headings",
        title: "Questions 1–5: Matching headings",
        instruction: "Choose the correct heading for paragraphs B–F from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Evidence that openness about doubt need not reduce trust",
          "A choice between two imperfect approaches",
          "What has really changed is how advice is delivered",
          "Reasons to be careful about the research",
          "The skills that honest communication demands",
          "Why the public no longer trusts scientists",
          "A ban on simplified science reporting",
          "The decline of newspapers and broadcasters",
        ],
        items: [
          { para: "Paragraph B", answer: 2 },
          { para: "Paragraph C", answer: 1 },
          { para: "Paragraph D", answer: 0 },
          { para: "Paragraph E", answer: 3 },
          { para: "Paragraph F", answer: 4 },
        ],
      },
      {
        kind: "tfng",
        title: "Questions 6–10: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "The idea of a crisis of trust in experts explains the situation fully.", answer: "NO" },
          { q: "Simplifying a message carries a risk for an expert's reputation.", answer: "YES" },
          { q: "The experiments described in paragraph D were carried out in several countries.", answer: "NOT GIVEN" },
          { q: "People with strong existing opinions may react differently to an expert's uncertainty.", answer: "YES" },
          { q: "Experts should aim to regain the respect they used to receive without question.", answer: "NO" },
        ],
      },
      {
        kind: "gaps",
        title: "Questions 11–14: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "According to surveys, trust in scientists has remained fairly [[stable]].",
          "Experts who speak cautiously risk being drowned out by those with [[unearned confidence]].",
          "Trust was damaged when people discovered that uncertainty had been [[concealed]].",
          "The writer hopes public scepticism will focus on the [[quality]] of the evidence.",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar, stance and style: choose the best answer",
      instruction: "Choose the best answer.",
      items: [
        { q: "The panel recommended that the findings ___ before publication.", options: ["are reviewed", "be reviewed", "will be reviewed"], answer: 1 },
        { q: "___ the experts spoken more plainly, the public might not now be so confused.", options: ["If", "Had", "Should"], answer: 1 },
        { q: "The evidence establishes a correlation; it does not, ___, establish a cause.", options: ["however", "therefore", "similarly"], answer: 0 },
        { q: "Which is the most precise hedge for an expert summary?", options: ["This is definitely true.", "This is very likely, though not yet proven.", "This might maybe be sort of true."], answer: 1 },
        { q: "Which sentence uses end-weight effectively?", options: ["Hard to accept was the idea that the data had been concealed.", "It was hard to accept that the data had been concealed from the public for over a year.", "That the data had been concealed from the public for over a year was hard to accept."], answer: 1 },
        { q: "Which near-synonym best fits? The minister ___ the claims, calling them entirely false.", options: ["refuted", "rejected", "disproved"], answer: 1 },
        { q: "Choose the best-edited sentence.", options: ["The report, which was published last week, criticise the policy.", "The report, which was published last week, criticises the policy.", "The report which was published last week, criticises the policy."], answer: 1 },
        { q: "The new rules are ___ to the risk: strict where harm is likely, light where it is not.", options: ["intrusive", "proportionate", "conclusive"], answer: 1 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Open cloze: one word",
      instruction: "Complete each sentence with ONE word.",
      items: [
        "Not until the second study was published [[did]] the true picture emerge.",
        "The claims, [[however|while|though]] widely shared, were never verified.",
        "It is vital that the public [[be]] given accurate information.",
        "Little [[did]] they know how much their data revealed about them.",
        "The project went ahead, albeit [[on]] a much smaller scale.",
        "The so-called solution was, in effect, [[no]] solution at all.",
        "Such is the pace of change [[that]] laws struggle to keep up.",
        "He is, by all [[accounts]], a decisive but fair manager.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 1–12",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: calibrate, testimony, enhancement, comparability, curate, consensus, statistically, acquiescence, eccentric, levy, charisma, dissenting, compound, appraisal.",
      items: [
        "Small errors can [[compound]] over time until they become serious.",
        "Eyewitness [[testimony]] is less reliable than many juries assume.",
        "Gene editing for [[enhancement]], rather than treatment, raises difficult ethical questions.",
        "Differences in survey methods limit the [[comparability]] of the results.",
        "The museum asked local residents to help [[curate]] the new exhibition.",
        "There is a broad scientific [[consensus]] that the climate is warming.",
        "The difference between the two groups was not [[statistically]] significant.",
        "Silence is not consent; it may simply be [[acquiescence]].",
        "A carbon [[levy]] would raise the price of fossil fuels.",
        "Her [[charisma]] won people over, but it was her competence that kept them.",
        "The committee recorded two [[dissenting]] opinions.",
        "Experts must [[calibrate]] their confidence to the evidence.",
      ],
    },
    {
      kind: "gaps",
      title: "D. Word formation",
      instruction: "Use the word in capitals to form a word that fits the gap.",
      items: [
        "The [[irreversibility]] of some decisions makes caution essential. (REVERSE)",
        "The two sets of data are [[incompatible]]: they cannot both be correct. (COMPATIBLE)",
        "The report was criticised for its [[oversimplification]] of a complex issue. (SIMPLE)",
        "Constant monitoring can have a [[chilling]] effect on free expression. (CHILL)",
        "The costs of adaptation fall [[disproportionately]] on the poor. (PROPORTION)",
        "Her [[unwillingness]] to admit error damaged the team's trust. (WILL)",
      ],
    },
    {
      kind: "open",
      title: "E. Rewrite the sentences",
      instruction: "Complete the second sentence so that it means the same as the first. Use the words given.",
      items: [
        { q: "They only realised the scale of the problem when the second report appeared. → Only when …", answer: "Only when the second report appeared did they realise the scale of the problem." },
        { q: "It is important for every patient to give informed consent. → It is essential that every patient …", answer: "It is essential that every patient give informed consent." },
        { q: "The idea that the policy failed is not supported by the evidence. → What the evidence …", answer: "What the evidence shows is that the policy did not fail. (also: What the evidence does not support is the idea that the policy failed.)" },
        { q: "The city didn't invest in drainage, so the floods are much worse now. → Had …", answer: "Had the city invested in drainage, the floods would not be so much worse now." },
        { q: "Slightly fewer than 50% of the participants agreed. → Just …", answer: "Just under half of the participants agreed." },
        { q: "The data seem to show that the scheme definitely works. (Edit for precise stance.) → The data …", answer: "The data suggest that the scheme is likely to be effective. (also: The data indicate that the scheme appears to work.)" },
      ],
    },
    {
      kind: "open",
      title: "F. Edit for accuracy and style",
      instruction: "Each sentence has one weakness in accuracy, precision or style. Rewrite it.",
      items: [
        { q: "In my personal opinion I think that experts should be more honest.", answer: "In my view, experts should be more honest." },
        { q: "The scientists, they have found a link between sleep and memory.", answer: "The scientists have found a link between sleep and memory." },
        { q: "Being uncertain, the public did not trust the experts.", answer: "Because the experts sounded uncertain, the public did not trust them. (also: Because the public was uncertain, it did not trust the experts.)" },
        { q: "The policy was very extremely successful.", answer: "The policy was highly successful." },
        { q: "Neither the minister nor his advisers was willing to comment.", answer: "Neither the minister nor his advisers were willing to comment." },
        { q: "The results was proved wrong, which damaged the researchers credibility.", answer: "The results were shown to be wrong, which damaged the researchers' credibility." },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): Whose advice do you trust most when you have an important decision to make?",
    "Part 1 (interview): How do you usually check whether something you read online is true?",
    "Part 1 (interview): Has your idea of a good leader changed as you have got older?",
    "Part 2 (collaborative task, the pictures are described in words): Picture A shows a scientist answering questions from the public at a science fair; picture B shows a crowd reading a dramatic health headline on a big screen; picture C shows a citizens' panel discussing a new law; picture D shows a doctor and a patient deciding on a treatment together. First, talk together about pictures A and B for about a minute: How might these people decide what to believe? Then imagine that a television channel is making a programme called “Who should decide?”. Talk together for about three minutes about what each picture suggests about the role of experts, and decide which picture would make the best opening scene.",
    "Part 3 (long turn): Should experts simplify their message to reach the public, even if it means leaving out important details? Ideas you can use: health advice, the news, trust. Talk for about two minutes. Your partner then answers: Is public scepticism towards experts healthy or dangerous? (about one minute)",
    "Part 3 (discussion): Should ordinary people have the final say on technical questions, such as building a nuclear power station?",
    "Part 3 (discussion): What makes someone a leader that others genuinely want to follow?",
  ],

  writing: {
    prompt:
      "C2 Proficiency Part 1 (essay). Read the two texts below on experts and public decisions.\n\nLet the experts decide\nComplex decisions, from vaccine programmes to flood defences, depend on technical knowledge that most citizens do not have and cannot reasonably acquire. When such questions are settled by public opinion, the result is often delay, confusion or choices driven by fear rather than evidence. Societies already trust pilots to fly planes and surgeons to operate; it is consistent, and safer, to trust qualified experts with decisions in their own fields, while holding them accountable for the results.\n\nThe people must have the final say\nExperts can tell us what is likely to happen if we take a particular course of action, but they cannot tell us what we ought to value. Whether a community accepts a higher risk in exchange for cheaper energy, or a slower economy in exchange for cleaner air, is a question of priorities, not of science. Moreover, experts are not immune to error or to the interests of those who fund them. Decisions that affect everyone must, in the end, be made by those who will live with the consequences.\n\nWrite an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
    target: "240–280 words in about 45 minutes (C2 Proficiency Part 1: the model has about 270 words)",
    model:
      "Who should take decisions that combine technical complexity with wide public impact is a question on which the two texts adopt opposing positions.\n\nThe first writer argues that issues such as vaccination or flood protection demand specialist knowledge beyond the reach of ordinary citizens, and that leaving them to public opinion tends to produce hesitation, confusion or fear-driven choices. Drawing an analogy with the trust we already place in pilots and surgeons, the text concludes that experts should decide within their fields, provided they remain answerable for the outcomes. The point about specialist knowledge is undeniable; however, the analogy is somewhat misleading, since a surgeon operates on a consenting individual, whereas public policy affects millions who have not chosen the expert.\n\nThe second text exploits precisely this distinction. It contends that experts can predict consequences but cannot determine which consequences a society should prefer, as such trade-offs reflect values rather than evidence. It adds that experts may err or be swayed by their funders, and insists that those who bear the effects of a decision must ultimately make it. This is, to my mind, the more persuasive argument, although it says little about how citizens could weigh evidence they may not understand.\n\nIn my view, the most defensible arrangement assigns each group the role it is suited to. Experts should set out the options and their likely consequences as clearly and honestly as possible, including the uncertainties, while elected representatives or citizens' panels decide between them. Neither unquestioning deference nor popular rejection of expertise serves a society well; what matters is a clear division of responsibility between knowledge and judgement.",
  },

  vnTip:
    "Bài văn mẫu Band 9 này có một kỹ thuật bạn nên học thuộc: tách câu hỏi thành hai phần (\"what is true\" và \"what should be done\") để phản biện một lập luận nghe có vẻ hợp lý. Chúc mừng bạn đã đi hết chương trình Aenglish Core English. Bước tiếp theo là bộ sách Academic IELTS: làm một đề Writing và một đề Speaking mỗi tuần, tự chấm bằng bốn tiêu chí và sửa lỗi theo danh sách ở C2 Unit 12.",
};
