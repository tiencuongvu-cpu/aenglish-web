/** C2 Review 2 (after Unit 14). Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const C2_R2: CourseCheck = {
  level: "C2",
  kind: "review",
  code: "C2-R2",
  title: "Review 2: Units 7–14",
  covers: "Units 7–14",
  intro:
    "This review covers Units 7–14: refutation and counter-argument, paraphrase and summary at precision, lexical precision with near-synonyms, discourse markers in speech, evaluation and hedging at expert level, perfect infinitives for deduction and distance, the future for prediction and probability, and editing for accuracy and style, with the vocabulary of governance, science communication, privacy, creativity, climate justice, scientific error, rewilding and leadership. Work without the units, then check your answers and revisit any unit where you lost marks. Allow about 90 minutes: reading 20 minutes, language exercises 30 minutes and writing 40 minutes. Practise the speaking questions with a partner in class. The speaking and writing in this review use the IELTS format, as a bridge to the Academic IELTS courses.",

  reading: {
    title: "The app that knew too much",
    paras: [
      "When a provincial health department launched a free app to help residents book vaccinations, it was widely praised. Within a month, more than half the adult population had downloaded it, and waiting times at clinics had fallen sharply. Few users, however, read the privacy notice, which ran to some four thousand words and stated, in its eleventh section, that anonymised data might be shared with \"research partners\" for purposes connected with public health.",
      "The difficulty emerged when a university team, one of those partners, published a study on vaccination rates in different districts. The data had been stripped of names and phone numbers, but it still contained each user's age, district and the date and time of every appointment. A journalist demonstrated that, in smaller villages, these details were often sufficient to identify individuals. Aggregation, in other words, had achieved what no single piece of data could: it had made the anonymous identifiable.",
      "The health department's initial response was that users had consented. In a narrow legal sense, this was true. Critics countered that a box ticked beneath a document nobody reads is better described as acquiescence than as consent, and that the department, not its users, had been best placed to foresee the risk. The distinction matters. Consent implies an informed choice; acquiescence merely implies the absence of objection.",
      "What followed was, by the standards of such episodes, unusually constructive. Rather than defending its position, the department invited a panel of independent experts, including a lawyer, a statistician and two members of the public, to review its practices. Their report, published within three months, made a number of recommendations. The most significant was data minimisation: the app should collect only the information strictly necessary to book an appointment, and nothing should be retained once the appointment had taken place.",
      "The report was careful not to overstate the harm. It found no evidence that any individual had suffered as a result of the disclosure, and it acknowledged that the research had produced genuinely useful findings about which districts were being left behind. Its authors argued, nonetheless, that the absence of proven harm was a weak defence. People who suspect that their data may be shared tend to refrain from using public services, and this chilling effect, though difficult to measure, may plausibly cost more than any single breach.",
      "The episode has since been cited, in several countries, as an example of how a public body might respond to a mistake: acknowledging it, inviting outside scrutiny and changing its practices in proportion to the risk. Whether other institutions will follow that example is, of course, another matter. Admitting error demands precisely the kind of leadership that the trappings of office tend to discourage.",
    ],
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Reading Part 7: Multiple matching",
        instruction: "For each question, choose from the paragraphs (A–F). The paragraphs may be chosen more than once.",
        items: [
          { q: "a distinction between two ideas that are often confused", options: ["A", "B", "C", "D", "E", "F"], answer: 2 },
          { q: "an explanation of how separate details together revealed people's identities", options: ["A", "B", "C", "D", "E", "F"], answer: 1 },
          { q: "the suggestion that people may avoid services out of fear for their privacy", options: ["A", "B", "C", "D", "E", "F"], answer: 4 },
          { q: "a reference to the length of a document", options: ["A", "B", "C", "D", "E", "F"], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "Reading skills: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "The health department's response to criticism was more positive than is usual in such cases.", answer: "YES" },
          { q: "The expert panel found that several people had been harmed by the disclosure.", answer: "NO" },
          { q: "The university team should never have used the data.", answer: "NOT GIVEN" },
          { q: "It is uncertain whether other institutions will copy the department's response.", answer: "YES" },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Critics argued that ticking a box was closer to [[acquiescence]] than to real consent.",
          "The panel's main recommendation was data [[minimisation]].",
          "The authors called the absence of proven harm a [[weak defence]].",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Precision, argument and discourse: choose the best answer",
      instruction: "Choose the best answer.",
      items: [
        { q: "It is sometimes claimed that the policy failed. ___, the data tell a more complicated story.", options: ["In actual fact", "As a result", "Similarly"], answer: 0 },
        { q: "Which verb best fits a formal report? The company ___ its customers' location without their knowledge.", options: ["watched", "tracked", "looked at"], answer: 1 },
        { q: "Which is the most precise summary of \"the drug reduced symptoms in 62% of patients, compared with 58% on a placebo\"?", options: ["The drug worked very well.", "The drug was only slightly more effective than a placebo.", "The drug had no effect at all."], answer: 1 },
        { q: "In a spoken answer, which marker best signals that you are correcting yourself?", options: ["Furthermore,", "or rather,", "Consequently,"], answer: 1 },
        { q: "Which sentence hedges appropriately for an expert claim?", options: ["Rising seas will certainly destroy the delta by 2050.", "Rising seas could plausibly make parts of the delta uninhabitable within decades.", "Rising seas are maybe possibly a risk."], answer: 1 },
        { q: "Which version is best edited?", options: ["Creative people are curious, they tolerate failure, and having patience.", "Creative people are curious, tolerate failure and are patient.", "Creative people, they are curious, tolerant of failure and patience."], answer: 1 },
        { q: "To refute an argument politely in an essay, which is most appropriate?", options: ["This argument is stupid.", "This argument, however, overlooks a crucial point.", "Nobody could believe this argument."], answer: 1 },
        { q: "The levy is ___: it takes a larger share of income from poorer households.", options: ["regressive", "progressive", "proportionate"], answer: 0 },
        { q: "Three larger studies found no effect, so the original result is now thought ___ a fluke.", options: ["to be", "to have been", "having been"], answer: 1 },
        { q: "The money is in place and the council has voted, so the new nature reserve ___ open next spring.", options: ["is set to", "is on the point of", "might possibly"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "B. One word",
      instruction: "Complete each sentence with ONE word.",
      items: [
        "Users were advised to refrain [[from]] sharing their passwords.",
        "The burden of adaptation falls disproportionately [[on|upon]] the poorest communities.",
        "The so-called consensus, it [[turns]] out, was far weaker than reported.",
        "Good leaders give others the [[credit]] for shared success.",
        "Strict deadlines can stifle creativity, whereas a degree of freedom tends to [[nurture|foster]] it.",
        "[[Hardly|Scarcely|Barely]] had the report been published when the criticism began.",
        "Few, if [[any]], of the countries have met their targets.",
        "The study is, to put it [[mildly]], open to question.",
        "Some landowners are on the point [[of]] following the estate's example.",
        "The samples were sealed, so they [[can't|cannot]] have been contaminated.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 7–14",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: legitimacy, compliance, hypothesis, distortion, intrusive, discretion, serendipity, incubation, mitigation, vulnerable, delegate, accountability, dichotomy, graspable, spurious, habitat.",
      items: [
        "An international body loses [[legitimacy]] when powerful members ignore its rulings.",
        "[[Compliance]] with the new rules has been patchy.",
        "The headline was a [[distortion]] of what the study actually found.",
        "Many people find constant location tracking [[intrusive]].",
        "Doctors are expected to use [[discretion]] when discussing a patient's condition.",
        "Some of the greatest discoveries owe as much to [[serendipity]] as to planning.",
        "After a period of [[incubation]], the solution suddenly came to her.",
        "Coastal villages are especially [[vulnerable]] to rising sea levels.",
        "A good manager knows when to [[delegate]] and when to act alone.",
        "Public officials must accept [[accountability]] for how they spend taxpayers' money.",
        "The choice is often presented as a false [[dichotomy]] between growth and the environment.",
        "The scientist's job is to make complex findings [[graspable]] without oversimplifying them.",
        "The apparent link between the two trends turned out to be [[spurious]].",
        "Draining the marsh destroyed the [[habitat]] of several rare birds.",
      ],
    },
    {
      kind: "open",
      title: "D. Edit and correct",
      instruction: "Each sentence has one mistake in accuracy, precision or register. Write the correct sentence.",
      items: [
        { q: "The government spied on citizens' online purchases to improve its services.", answer: "The government monitored citizens' online purchases to improve its services. (spy is too emotive for a neutral report)" },
        { q: "The success of the reforms depend on public trust.", answer: "The success of the reforms depends on public trust." },
        { q: "The study proves that creativity is caused by mind-wandering.", answer: "The study suggests that mind-wandering may contribute to creativity." },
        { q: "Rich countries polluted the most, they should pay the most.", answer: "Rich countries polluted the most, so they should pay the most. (also: … the most; they should …)" },
        { q: "Having analysed the data, the conclusions were clear.", answer: "Having analysed the data, the researchers found the conclusions clear." },
        { q: "A lot of experts reckon the plan is kind of risky.", answer: "Many experts consider the plan to be risky." },
      ],
    },
  ],

  speaking: [
    "Part 1: How careful are you about sharing personal information online?",
    "Part 2: Describe a time when you had a creative idea that solved a problem. You should say what the problem was, how you got the idea and what you did, and explain how you felt about the result.",
    "Part 3: Should countries that polluted most in the past pay more to deal with climate change today?",
    "Part 3: Is it possible for international organisations to govern effectively without the support of the most powerful countries?",
    "Part 3: Whose responsibility is it to explain science to the public: scientists, journalists or governments?",
  ],

  writing: {
    prompt:
      "Governments and companies now collect large amounts of personal data, often in order to provide better services. Some people believe this is a fair price to pay for the convenience it brings, while others argue it is a serious threat to individual freedom. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (around Band 8 to 9: the model has about 320 words)",
    model:
      "Almost every digital service we use, from map apps to online banking, collects information about us. Some regard this as a reasonable exchange for the convenience these services provide, while others see it as a gradual erosion of personal freedom. In my view, data collection is not inherently harmful, but the terms on which it currently takes place are far too heavily weighted against the individual.\n\nThose who accept data collection as a fair price make a persuasive practical case. Personal data allows services to be tailored to individual needs: a health app can remind patients to take their medication, and a transport system can adjust its timetable to actual demand. Much of this information, they argue, is shared voluntarily, and the benefits are real and immediate, whereas the risks remain largely hypothetical.\n\nThis argument, however, rests on two questionable assumptions. The first is that sharing is genuinely voluntary. When the only way to use a public service is to accept terms that few people read and fewer understand, agreement is better described as acquiescence than as consent. The second is that the risks are hypothetical. Separate pieces of data that seem harmless in isolation can, once combined, reveal a great deal about a person's health, movements and beliefs, and such information can be misused by employers, criminals or governments themselves. Even when no misuse occurs, people who suspect that they are being monitored may begin to censor their own behaviour, which is itself a loss of freedom.\n\nThe solution, in my view, is not to abandon data-driven services but to change the rules under which they operate. Organisations should collect only what is strictly necessary, delete it when it is no longer needed and be held accountable when they fail to protect it.\n\nIn conclusion, the convenience of data collection is real, but it does not justify the current imbalance of power, which only clear limits and genuine accountability can correct.",
  },

  vnTip:
    "Dạng \"Discuss both views and give your own opinion\" ở band 8 đến 9 không chỉ trình bày hai phía rồi chọn một. Người viết giỏi chỉ ra giả định yếu trong lập luận phía bên kia (\"This argument rests on two questionable assumptions\") rồi đưa ra lập trường có điều kiện. Hãy luyện cụm này với các đề trong bộ sách Academic IELTS Writing.",
};
