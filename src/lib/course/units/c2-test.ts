/** C2 End-of-level test (Units 1–12). Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const C2_TEST: CourseCheck = {
  level: "C2",
  kind: "test",
  code: "C2-T",
  title: "End-of-level test",
  covers: "Units 1–12",
  intro:
    "This is the final test of Aenglish Core English. It covers all twelve units of Level C2 and takes about 2 hours: Reading (30 minutes), Language in use (40 minutes) and Writing (40 minutes), followed by a full IELTS-style speaking test of about 14 minutes with your teacher. Work without a dictionary or your notes. The pass mark is 70%. The reading is at the level of IELTS Academic Passage 3, and the writing is marked with the four IELTS criteria. A learner who passes comfortably is ready to work through the Academic IELTS series towards Band 8 and 9.",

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
    "Part 1: Whose advice do you trust most when you have an important decision to make?",
    "Part 1: How do you usually check whether something you read online is true?",
    "Part 1: Has your idea of a good leader changed as you have got older?",
    "Part 2: Describe a time when you changed your mind about something important. You should say what you used to think, what made you change your mind and how long it took, and explain how you feel about the change now.",
    "Part 3: Should experts simplify their message to reach the public, even if it means leaving out important details?",
    "Part 3: Is public scepticism towards experts a healthy development or a dangerous one?",
    "Part 3: In the future, will people trust artificial intelligence more than human experts? What might be the consequences?",
  ],

  writing: {
    prompt:
      "Some people believe that experts, such as scientists and doctors, should be the ones to make important decisions for society. Others argue that ordinary people should have the final say, even on technical matters. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (Band 9: the model has about 330 words)",
    model:
      "As the problems that societies face become more technical, from pandemics to rising sea levels, the question of who should decide how to respond has become increasingly pressing. While I accept that expert knowledge is indispensable, I believe that final decisions on matters affecting the whole of society should remain with the public and its elected representatives.\n\nThe case for leaving decisions to experts rests on the complexity of the issues involved. Few citizens are in a position to evaluate epidemiological models or engineering reports, and decisions taken in ignorance of such evidence can be costly or even fatal. Experts, moreover, are less exposed to the short-term pressures that lead politicians to postpone unpopular measures. A flood-defence scheme designed by engineers is likely to protect a city more effectively than one shaped by whichever neighbourhood campaigns most loudly.\n\nThis argument, however, conflates two distinct questions: what is true, and what should be done. Experts are well placed to answer the first, but the second almost always involves choices between competing values, such as how much risk is acceptable, who should bear the cost and which groups should be protected first. On these questions, a hydrologist has no greater authority than a farmer or a teacher. Decisions imposed by experts, however well informed, also tend to lack legitimacy, and policies that the public does not accept are frequently undermined in practice.\n\nThe more defensible position, therefore, is a division of labour. Experts should set out, as clearly and honestly as possible, what the evidence shows, including its uncertainties, and what the likely consequences of each option would be. Elected representatives, accountable to the public, should then weigh those consequences against the values of the society they serve and take responsibility for the outcome.\n\nIn conclusion, expertise should inform public decisions at every stage, but it should not replace them, because the choices that matter most are ultimately about values rather than facts.",
  },

  vnTip:
    "Bài văn mẫu Band 9 này có một kỹ thuật bạn nên học thuộc: tách câu hỏi thành hai phần (\"what is true\" và \"what should be done\") để phản biện một lập luận nghe có vẻ hợp lý. Chúc mừng bạn đã đi hết chương trình Aenglish Core English. Bước tiếp theo là bộ sách Academic IELTS: làm một đề Writing và một đề Speaking mỗi tuần, tự chấm bằng bốn tiêu chí và sửa lỗi theo danh sách ở C2 Unit 12.",
};
