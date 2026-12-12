import type { Task2Prompt } from "../types";

const TWO_PART =
  "A two-part question asks two DIFFERENT questions. Give each one its own body paragraph and answer it directly in the first sentence of that paragraph. Missing or half-answering one question limits Task Response to Band 5–6.";

export const TASK2_TWOPART_C: Task2Prompt[] = [
  {
    id: "t2-twopart-13",
    task: 2,
    type: "two-part",
    topic: "education",
    title: "Adults going back to study",
    prompt:
      "More and more adults are returning to education later in life, for example by taking university courses in their forties or fifties.\n\nWhy is this happening? Is it a positive or negative development?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1: changing job market (automation, new skills), longer working lives, online courses make it easy, personal fulfilment after children grow up.",
        "Q2: clearly positive for individuals, employers and society; mention a small challenge (cost, time) and why it does not change the judgement.",
      ],
      thesis: "Adults return to study because jobs change faster and courses are easier to access, and this is a very positive development.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both.", develop: [] },
        { role: "Body 1", idea: "Why: job market, longer careers, online access, fulfilment.", develop: [] },
        { role: "Body 2", idea: "Positive: adaptability, experience in class, wellbeing.", develop: [] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["lifelong learning", "retrain", "automation", "online courses", "career change", "personal fulfilment", "keep the mind active"],
    },
    samples: [
      {
        approach: "Changing job market → strongly positive",
        text: `In the past, education was something most people completed in their teens or early twenties, but today it is increasingly common to see students in their forties and fifties in lecture halls and online classes. This trend is driven mainly by rapid changes in the job market and the easier availability of courses, and I believe it is a highly positive development for individuals and society.

The most important reason for this trend is that careers no longer follow a predictable path. Technology and automation are changing many industries so quickly that skills learned twenty years ago may now be out of date, and some jobs have disappeared altogether. An accountant whose routine tasks are now done by software, for instance, may decide to study data analysis to remain employable. In addition, people are living and working longer, so a person of fifty may still have fifteen or more years of work ahead and see real value in retraining. Online learning has also made returning to education far more practical, as adults can now study in the evenings or at weekends without giving up their jobs or moving to a university town. Finally, some people return to study for personal reasons, such as pursuing a subject they always loved but never had the chance to study when they were younger.

I believe this is an extremely positive trend. For individuals, further study can open up new careers, increase earnings and provide the satisfaction of achieving a long-held goal. Learning new things in middle age also keeps the mind active, which may benefit mental health in later life. For employers and the economy, a workforce that can retrain is far more adaptable to technological change than one that relies only on what it learned at school. Even universities benefit, because mature students bring real-world experience to class discussions and often show great motivation. The main challenges, such as the cost of courses and the difficulty of balancing study with work and family, are real, but they are reasons to make adult education more flexible and affordable, not to discourage it.

In conclusion, adults are returning to education because the job market is changing rapidly and courses have become easier to access, and I believe this is a very positive development that benefits learners, employers and society as a whole.`,
        notes: {
          ta: "Both questions are answered fully and directly. Four reasons are given in Body 1, and the clear positive judgement in Body 2 is supported from several perspectives (individuals, economy, universities), with a challenge acknowledged and answered.",
          cc: "Clear signposting in Body 1 ('The most important reason…', 'In addition…', 'also…', 'Finally…') and organisation by beneficiary in Body 2 ('For individuals…', 'For employers and the economy…', 'Even universities benefit…').",
          lr: "Precise, natural vocabulary: 'lecture halls', 'a predictable path', 'out of date', 'remain employable', 'giving up their jobs', 'a long-held goal', 'keeps the mind active', 'mature students', 'real-world experience'.",
          gra: "Accurate range: 'so quickly that…', relative clause with 'whose', gerund subject ('Learning new things in middle age also keeps…'), comparative with 'than one that…', and 'not to…' contrast. Error-free.",
        },
        study: {
          grammar: [
            ["'so + adverb + that' for result", "Technology and automation are changing many industries so quickly that skills learned twenty years ago may now be out of date", "Shows a cause and its result."],
            ["Relative clause with 'whose'", "An accountant whose routine tasks are now done by software", "'whose' + noun shows possession."],
            ["'reasons to … not to …'", "they are reasons to make adult education more flexible and affordable, not to discourage it", "Turns a problem into support for your view."],
          ],
          vocab: [
            ["predictable", "able to be known in advance"],
            ["employable", "having skills that employers want"],
            ["retraining", "learning new skills for a different job"],
            ["mature", "older (mature students = adult students)"],
            ["adaptable", "able to change to suit new conditions"],
          ],
          phrases: ["a predictable path", "out of date", "remain employable", "a long-held goal", "keeps the mind active", "real-world experience"],
          sentences: ["The most important reason for this trend is that careers no longer follow a predictable path.", "For employers and the economy, a workforce that can retrain is far more adaptable to technological change than one that relies only on what it learned at school."],
        },
      },
      {
        approach: "Personal and economic reasons → positive, with support needed",
        text: `A growing number of adults are going back to college or university, sometimes decades after they left school. The reasons for this are both economic and personal, and although returning to study can be challenging, I believe it is a positive development, as long as adult learners receive the right support.

One reason why adults are returning to education is economic insecurity. In many industries, permanent jobs are less common than before, and workers know that they may need to change careers several times. A degree, diploma or professional qualification can help them move into a growing field, such as healthcare or information technology, or gain promotion in their current job. Another reason is that many adults missed the chance to study when they were young, perhaps because their families needed them to earn money or because university places were limited. Now that their children have grown up and their finances are more stable, they finally have the opportunity to fulfil this ambition. Universities have also become more welcoming to older students, offering part-time and online programmes designed for people with jobs and families.

In my view, this trend is clearly positive. Adults who return to education often find renewed confidence and purpose, particularly if they have felt stuck in unsatisfying jobs. Their success can also inspire their children, who see that learning does not end with school and that effort is valued at any age. Society gains from a better-educated population that can fill skills shortages and adapt to economic change. Nevertheless, adult learners face particular difficulties, including fees, the challenge of studying after years away from education and the pressure of combining classes with work and family responsibilities. If governments provide financial help, such as loans or grants for mature students, and employers allow flexible hours for study, more adults will be able to benefit.

In conclusion, adults are returning to education for career security and to fulfil long-held ambitions, and I believe this is a positive trend that deserves practical support from governments and employers.`,
        notes: {
          ta: "Both questions are fully answered. The reasons are well explained with realistic detail, and the positive judgement is supported with benefits for individuals, families and society; the difficulties are acknowledged with practical suggestions.",
          cc: "Clear organisation with 'One reason why…', 'Another reason is…', 'also'; Body 2 moves from individual benefits to family and society, then to difficulties ('Nevertheless…') and solutions ('If governments…').",
          lr: "Accurate, varied vocabulary: 'economic insecurity', 'move into a growing field', 'gain promotion', 'fulfil this ambition', 'renewed confidence and purpose', 'felt stuck in unsatisfying jobs', 'fill skills shortages'.",
          gra: "Accurate range: 'Now that…' clause, reduced relative clause ('programmes designed for people with jobs'), relative clause with 'who', first conditional, and 'perhaps because… or because…'. Error-free.",
        },
        study: {
          grammar: [
            ["'Now that' + clause", "Now that their children have grown up and their finances are more stable, they finally have the opportunity", "'Now that' = because now. Shows a change in situation."],
            ["Two reasons with 'perhaps because … or because …'", "perhaps because their families needed them to earn money or because university places were limited", "Gives possible reasons without being too certain."],
            ["First conditional for a policy", "If governments provide financial help… and employers allow flexible hours for study, more adults will be able to benefit", "Shows the realistic result of a solution."],
          ],
          vocab: [
            ["insecurity", "a lack of safety or certainty"],
            ["diploma", "a qualification from a college"],
            ["renewed", "felt again with new strength"],
            ["unsatisfying", "not giving pleasure or a sense of achievement"],
            ["fees", "money paid for a course"],
          ],
          phrases: ["economic insecurity", "move into a growing field", "gain promotion", "fulfil this ambition", "renewed confidence and purpose", "fill skills shortages"],
          idioms: [["felt stuck", "feel stuck = feel unable to change or improve your situation"]],
          sentences: ["Their success can also inspire their children, who see that learning does not end with school and that effort is valued at any age.", "In my view, this trend is clearly positive."],
        },
      },
    ],
  },
  {
    id: "t2-twopart-14",
    task: 2,
    type: "two-part",
    topic: "health",
    title: "The rise of plant-based diets",
    prompt:
      "In many countries, more people are choosing to eat less meat or to follow a vegetarian or vegan diet.\n\nWhat are the reasons for this? Do you think this trend will continue in the future?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1: health, environment (emissions, land, water), animal welfare, more and better plant-based products, social media.",
        "Q2 is a PREDICTION, not 'good or bad'. Say yes/no clearly with reasons (younger generations, technology, price) and limits (culture, taste, cost).",
      ],
      thesis: "People eat less meat for health, environmental and ethical reasons, and the trend will probably continue, although meat will remain part of most diets.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both.", develop: [] },
        { role: "Body 1", idea: "Reasons.", develop: [] },
        { role: "Body 2", idea: "Prediction with reasons and limits.", develop: [] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["plant-based", "animal welfare", "carbon footprint", "meat alternatives", "dietary habits", "cultural traditions", "ethical concerns"],
    },
    samples: [
      {
        approach: "Health, environment, ethics → likely to continue",
        text: `Restaurants and supermarkets in many countries now offer a wide range of vegetarian and vegan options, reflecting a growing number of people who are reducing the amount of meat they eat. This change is motivated mainly by concerns about health, the environment and animal welfare, and I believe it is likely to continue, although meat will probably remain part of most people's diets.

Health is one of the most common reasons people give for eating less meat. Medical advice in many countries recommends limiting red and processed meat, and many people find that a diet rich in vegetables, beans and whole grains helps them control their weight and feel more energetic. Environmental concerns are equally important, particularly among younger people. Raising livestock requires large amounts of land, water and animal feed, and it produces a significant share of global greenhouse gas emissions, so reducing meat consumption is seen as one of the most effective ways an individual can lower their carbon footprint. Ethical concerns also play a role, as documentaries and social media have made more people aware of the conditions in which many farm animals are kept. Finally, eating less meat has simply become easier: plant-based burgers, milks and ready meals are now widely available and much tastier than they were a decade ago.

In my opinion, this trend will continue to grow. Younger generations, who are the most concerned about climate change and animal welfare, will become the main consumers in the coming decades, and their habits are likely to shape the food industry. Technology will also make plant-based and laboratory-grown alternatives cheaper and more similar to meat, removing one of the main reasons people hesitate to switch. Governments may encourage the change too, for example by promoting plant-based meals in schools and hospitals to improve public health and meet climate targets. However, I do not expect meat to disappear. In many cultures, meat dishes are central to family meals and celebrations, and taste and tradition change slowly. The more likely outcome is that people will eat meat less often, treating it as an occasional food rather than a daily one.

In conclusion, people are eating less meat for health, environmental and ethical reasons, and I believe this trend will continue, leading to diets in which meat plays a smaller, though still important, role.`,
        notes: {
          ta: "Both questions are answered directly, including the second question as a clear prediction (not an evaluation). Reasons are well developed, and the prediction is supported with three reasons and a sensible limitation.",
          cc: "Clear organisation: reasons sequenced from health to environment to ethics to convenience ('Finally, eating less meat has simply become easier'). Body 2 gives reasons for continuation, then a qualified view ('However, I do not expect meat to disappear').",
          lr: "Precise, topic-specific vocabulary: 'red and processed meat', 'whole grains', 'livestock', 'greenhouse gas emissions', 'carbon footprint', 'laboratory-grown alternatives', 'hesitate to switch', 'meet climate targets'.",
          gra: "Accurate range: participle clauses ('reflecting a growing number…', 'removing one of the main reasons…', 'treating it as an occasional food…'), relative clauses ('in which many farm animals are kept'), passive, future forms. Error-free.",
        },
        study: {
          grammar: [
            ["Relative clause with 'in which'", "made more people aware of the conditions in which many farm animals are kept", "Formal relative clause with a preposition."],
            ["Participle clause showing result", "Technology will also make plant-based and laboratory-grown alternatives cheaper…, removing one of the main reasons people hesitate to switch", "The '-ing' clause shows the effect of the change."],
            ["Future predictions with 'is likely to' / 'will probably'", "their habits are likely to shape the food industry", "Hedged language makes predictions sound careful and academic."],
          ],
          vocab: [
            ["processed", "changed by adding chemicals or cooking in a factory"],
            ["livestock", "farm animals"],
            ["documentaries", "factual films about real events or issues"],
            ["hesitate", "pause before doing something because you are unsure"],
            ["occasional", "happening sometimes, not often"],
          ],
          phrases: ["red and processed meat", "whole grains", "carbon footprint", "hesitate to switch", "meet climate targets", "an occasional food"],
          sentences: ["Health is one of the most common reasons people give for eating less meat.", "The more likely outcome is that people will eat meat less often, treating it as an occasional food rather than a daily one."],
        },
      },
      {
        approach: "Changing values → will continue only if prices fall",
        text: `Over the last decade, vegetarian and vegan diets have moved from the margins into the mainstream in many countries, and even people who still eat meat often have several meat-free days a week. This shift reflects changing values and greater awareness of where food comes from, but whether it continues will depend largely on price and convenience.

There are several reasons why people are turning away from meat. Many have become more aware of the environmental impact of meat production, including deforestation to create grazing land and the large quantities of water and grain needed to raise animals. For people who want to act on climate change, changing their diet is a practical step they can take every day. Others are motivated by compassion for animals, especially after seeing images of intensive farming, in which animals may be kept in small, crowded spaces. Health also matters: some people find that eating more vegetables and pulses makes them feel better, and doctors often recommend reducing processed meat. In addition, food trends spread quickly on social media, where attractive plant-based recipes and well-known vegan athletes and chefs make the diet seem modern and appealing.

I think this trend will continue, but its growth will depend on economics as much as on values. At present, many plant-based substitutes for meat and dairy are more expensive than the products they replace, which limits their appeal to wealthier, urban consumers. Most families, particularly those on lower incomes, choose food based on cost and familiarity rather than environmental or ethical concerns. If plant-based products become as cheap and convenient as meat, and if traditional dishes based on vegetables, beans and tofu are promoted, the change could become widespread. If not, it may remain mainly a lifestyle choice for a minority. Given the investment that food companies are making in new products, and the growing pressure on governments to cut emissions from farming, I expect prices to fall and the trend to continue gradually.

In conclusion, people are eating less meat for environmental, ethical and health reasons, and I believe this trend will continue, especially if plant-based food becomes as affordable and convenient as meat.`,
        notes: {
          ta: "Both questions are answered fully. The prediction is clear and thoughtfully conditional (economics as well as values), and the writer reaches a definite conclusion ('I expect prices to fall and the trend to continue gradually').",
          cc: "Logical progression: reasons are signalled clearly ('Many have become…', 'Others are motivated by…', 'Health also matters', 'In addition…'). Body 2 explains the condition and uses contrasting conditionals ('If…', 'If not…') before a final judgement.",
          lr: "Varied, precise vocabulary: 'from the margins into the mainstream', 'meat-free days', 'grazing land', 'compassion', 'intensive farming', 'pulses', 'substitutes for meat and dairy', 'cost and familiarity'.",
          gra: "Accurate range: noun clause with 'whether' as subject, relative clause with 'in which', conditionals including 'If not…', and the participle phrase 'Given the investment that…'. Error-free.",
        },
        study: {
          grammar: [
            ["'whether' clause as subject", "whether it continues will depend largely on price and convenience", "A yes/no question becomes the subject of the sentence."],
            ["'If not, …' as a short conditional", "If not, it may remain mainly a lifestyle choice for a minority", "'If not' = if this does not happen."],
            ["'Given …' to introduce evidence", "Given the investment that food companies are making in new products…, I expect prices to fall", "'Given' = considering. Introduces the reason for a prediction."],
          ],
          vocab: [
            ["mainstream", "accepted by most people; normal"],
            ["compassion", "sympathy and concern for others' suffering"],
            ["intensive", "producing a lot from a small space"],
            ["pulses", "seeds such as beans, lentils and peas"],
            ["familiarity", "knowing something well"],
          ],
          phrases: ["from the margins into the mainstream", "meat-free days", "act on climate change", "intensive farming", "cost and familiarity", "a lifestyle choice"],
          idioms: [["into the mainstream", "accepted by most people"]],
          sentences: ["I think this trend will continue, but its growth will depend on economics as much as on values.", "Most families, particularly those on lower incomes, choose food based on cost and familiarity rather than environmental or ethical concerns."],
        },
      },
    ],
  },
  {
    id: "t2-twopart-15",
    task: 2,
    type: "two-part",
    topic: "society",
    title: "Renting things instead of owning",
    prompt:
      "Today, many people pay to use things rather than own them, for example by subscribing to music and film services, renting clothes or using car-sharing schemes.\n\nWhy is this happening? Is it a positive or negative development?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1: technology and apps, lower upfront cost, less space in city homes, flexibility, environmental awareness.",
        "Q2: positive (less waste, access, flexibility) vs negative (never own anything, subscription costs add up, companies control access). Give a clear judgement.",
      ],
      thesis: "People choose access over ownership for convenience, cost and space; it is mostly positive, but consumers should watch the long-term cost and control.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both.", develop: [] },
        { role: "Body 1", idea: "Why.", develop: [] },
        { role: "Body 2", idea: "Judgement.", develop: [] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["subscription services", "the sharing economy", "upfront cost", "ownership", "access", "resources", "add up"],
    },
    samples: [
      {
        approach: "Convenience and space → mostly positive",
        text: `Instead of buying CDs, DVDs or even cars, many people now pay monthly fees to stream music and films, or rent a car for an hour through an app. This move from owning to accessing is driven by technology, cost and changing lifestyles, and I believe it is mostly a positive development, although it has some drawbacks that consumers should be aware of.

The main reason for this change is that technology has made access easier than ownership. With a smartphone, a person can listen to millions of songs, watch thousands of films or unlock a shared car parked on the next street within seconds, which would have been unimaginable twenty years ago. Cost is another important factor. Paying a small monthly subscription feels more affordable than buying a large collection of music or a new car, which requires a large sum at once and loses value quickly. In addition, many people in big cities live in small flats with little storage space, so they have little room for shelves full of books and DVDs, and parking a private car can be expensive and difficult. Finally, some consumers, especially younger ones, value experiences and flexibility more than possessions, and they prefer to try different products rather than commit to a single one.

In my view, this trend is largely positive. Sharing makes far more efficient use of resources. A private car is parked for most of the day, while a shared car may be used by many people, which means fewer vehicles need to be built and fewer parking spaces are needed. Renting clothes for special occasions reduces the number of expensive outfits worn only once and then thrown away. Access-based services also allow people on limited budgets to enjoy a wide range of products. However, there are disadvantages. Subscriptions can add up to a surprisingly large monthly cost, and users may end up paying for years without owning anything. Moreover, when a company removes a film or song from its service, customers lose access to it. These risks can be managed if people review their subscriptions regularly and buy items they truly value.

In conclusion, people are choosing to pay for access rather than ownership because of technology, lower upfront costs and limited space, and I believe this is a positive trend overall, as long as consumers keep track of the costs and their lack of control.`,
        notes: {
          ta: "Both questions are answered fully and directly. The reasons are varied and well explained, and the judgement is clear ('largely positive'), with advantages explained in detail and disadvantages acknowledged and managed.",
          cc: "Clear organisation with sequencing ('The main reason…', 'Cost is another important factor', 'In addition…', 'Finally…'). Body 2 moves from benefits to 'However, there are disadvantages' and ends with practical advice.",
          lr: "Precise, natural vocabulary: 'stream music and films', 'unimaginable', 'loses value quickly', 'storage space', 'commit to a single one', 'efficient use of resources', 'outfits worn only once', 'add up to', 'keep track of'.",
          gra: "Accurate range: relative clauses with 'which' referring to whole clauses, passive ('fewer vehicles need to be built'), reduced relative clause ('outfits worn only once'), modal perfect ('would have been unimaginable'). Error-free.",
        },
        study: {
          grammar: [
            ["Modal perfect in a relative clause", "unlock a shared car parked on the next street within seconds, which would have been unimaginable twenty years ago", "Compares today with the past."],
            ["Reduced relative clause", "reduces the number of expensive outfits worn only once and then thrown away", "'worn only once' = 'which are worn only once'."],
            ["'while' for contrast", "A private car is parked for most of the day, while a shared car may be used by many people", "Compares two situations clearly."],
          ],
          vocab: [
            ["stream", "watch or listen online without downloading"],
            ["unimaginable", "impossible to imagine"],
            ["possessions", "things you own"],
            ["outfits", "sets of clothes worn together"],
            ["upfront", "paid at the beginning"],
          ],
          phrases: ["stream music and films", "loses value quickly", "storage space", "commit to a single one", "efficient use of resources", "keep track of"],
          idioms: [["keep track of", "pay attention so you know what is happening"], ["add up", "become a large total"]],
          sentences: ["The main reason for this change is that technology has made access easier than ownership.", "Sharing makes far more efficient use of resources."],
        },
      },
      {
        approach: "Companies' interests → negative for consumers",
        text: `Many people now subscribe to services for music, films, software and even furniture or cars, paying regularly for access instead of buying products outright. Although this trend is partly driven by consumers' desire for convenience, I believe it mainly serves the interests of companies and is, on balance, a negative development for consumers.

There are understandable reasons why people choose to pay for access. Subscriptions are convenient: a single payment gives instant access to a huge library of content, with no need to store physical objects or replace them when they break. They also spread costs into small monthly amounts, which makes expensive products such as cars and software seem more affordable. However, an important reason for the trend lies with businesses. Companies have discovered that regular subscriptions provide a steady, predictable income, which is far more profitable than selling a product once. As a result, many have stopped selling some products outright or made buying them less attractive, encouraging or even forcing customers to subscribe.

In my opinion, this shift is mostly negative for consumers. First, the long-term cost is often much higher. A person who pays a monthly fee for software, music and films over many years may spend far more than if they had bought those items once, and the small amounts make it easy to forget how much is being spent in total. Second, ownership gives people security and control that subscriptions do not. When a company raises its prices, changes its terms or goes out of business, subscribers can lose access to music, films, documents or tools they have used for years. Third, these services collect large amounts of data about users' habits, which companies can use for targeted advertising. While sharing schemes such as car clubs can reduce waste, many subscription models simply replace one-off purchases with permanent payments. Consumers would be wise to subscribe only to services they use regularly and to buy items they intend to keep.

In conclusion, people increasingly pay for access because it is convenient and companies promote it, but I believe this is largely negative, since it often costs more in the long run and reduces consumers' control over the things they use.`,
        notes: {
          ta: "Both questions are fully answered with an original perspective (the role of companies). The negative judgement is clear and supported by three well-developed reasons, with a fair acknowledgement of the benefits of some sharing schemes.",
          cc: "Clear structure: Body 1 moves from consumer reasons to business reasons ('However, an important reason for the trend lies with businesses'); Body 2 is organised with 'First… Second… Third…' and ends with practical advice.",
          lr: "Precise, varied vocabulary: 'outright', 'a steady, predictable income', 'goes out of business', 'targeted advertising', 'one-off purchases', 'in the long run', 'would be wise to'.",
          gra: "Accurate range: third conditional ('than if they had bought those items once'), passive ('is being spent'), relative clauses, 'When…' clause with three verbs. Error-free.",
        },
        study: {
          grammar: [
            ["Comparison with a third conditional", "may spend far more than if they had bought those items once", "Compares reality with an unreal past alternative."],
            ["Present continuous passive", "the small amounts make it easy to forget how much is being spent in total", "Shows something happening continuously, without naming who."],
            ["'lie with' to show responsibility", "an important reason for the trend lies with businesses", "'lie with' = belong to; be the responsibility of."],
          ],
          vocab: [
            ["outright", "completely, all at once (buy outright = buy fully)"],
            ["predictable", "able to be known in advance"],
            ["profitable", "making a lot of money"],
            ["targeted", "aimed at a particular group of people"],
            ["one-off", "happening only once"],
          ],
          phrases: ["buying products outright", "a steady, predictable income", "goes out of business", "targeted advertising", "one-off purchases", "in the long run"],
          idioms: [["goes out of business", "go out of business = stop trading because the company has failed"], ["in the long run", "over a long period of time"]],
          sentences: ["Second, ownership gives people security and control that subscriptions do not.", "Consumers would be wise to subscribe only to services they use regularly and to buy items they intend to keep."],
        },
      },
    ],
  },
  {
    id: "t2-twopart-16",
    task: 2,
    type: "two-part",
    topic: "media",
    title: "Distrust of experts",
    prompt:
      "In some countries, many people no longer trust experts, such as scientists and doctors, and prefer to rely on information from friends or social media.\n\nWhy is this happening? What can be done to rebuild trust in experts?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1: social media spreads confident but false claims; experts sometimes disagree or change advice; past mistakes and conflicts of interest; experts seen as distant elite.",
        "Q2 (solutions): clearer communication, honesty about uncertainty, transparency of funding, media literacy in schools, local trusted voices.",
      ],
      thesis: "Trust in experts has fallen because of social media and poor communication of uncertainty; experts must communicate openly and schools must teach people to judge evidence.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both.", develop: [] },
        { role: "Body 1", idea: "Why.", develop: [] },
        { role: "Body 2", idea: "Solutions matched.", develop: [] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["misinformation", "scientific consensus", "uncertainty", "transparency", "conflicts of interest", "media literacy", "credible sources"],
    },
    samples: [
      {
        approach: "Social media and uncertainty → honest communication and education",
        text: `In recent years, it has become common for people to question the advice of scientists and doctors and to trust instead what they read online or hear from friends. This loss of trust has several causes, including the influence of social media and the way scientific uncertainty is communicated, and rebuilding it will require better communication from experts and better education for the public.

One major cause is the way information spreads on social media. Online, a confident claim from an unqualified person can reach millions of viewers, while a careful explanation from a scientist may attract little attention. Platforms tend to promote content that is emotional or surprising, so misleading stories often spread faster than accurate ones. People also tend to trust those who seem similar to them, such as friends or popular personalities, more than distant professionals they have never met. A second cause is that the nature of science is often misunderstood. Scientific knowledge develops as new evidence appears, so advice sometimes changes, and experts may disagree about new problems. To members of the public, however, these changes can look like confusion or incompetence. Finally, past cases in which experts were wrong, or were paid by companies with an interest in the results, have made some people suspicious of all expert advice.

Because these problems relate to communication and understanding, the solutions must address both. Experts and public institutions should explain their advice in clear, simple language and be honest about uncertainty, saying what they know, what they do not yet know and why their advice may change. This openness makes later changes less surprising and therefore less damaging to trust. Research funding should be transparent, so that people can see who has paid for a study. In addition, schools should teach students how science works and how to evaluate information online, for example by checking sources and recognising emotional manipulation. Finally, experts can work with trusted local figures, such as family doctors, teachers and community leaders, who can explain scientific advice to people who may never listen to a national expert.

In conclusion, trust in experts has declined because social media amplifies misleading voices and scientific uncertainty is poorly understood, and it can be rebuilt through honest communication, transparency and education in evaluating information.`,
        notes: {
          ta: "Both questions are answered fully, with causes explained in depth and solutions explicitly matched to them ('Because these problems relate to communication and understanding, the solutions must address both'). The ideas are insightful and well supported.",
          cc: "Excellent organisation: 'One major cause…', 'A second cause…', 'Finally…' in Body 1; Body 2 gives solutions in a logical order and explains how each works ('This openness makes later changes less surprising…').",
          lr: "Precise, sophisticated vocabulary: 'unqualified', 'platforms tend to promote', 'misleading stories', 'incompetence', 'suspicious', 'transparent', 'emotional manipulation', 'trusted local figures', 'amplifies'.",
          gra: "Accurate range: comparative structures ('spread faster than accurate ones', 'more than distant professionals they have never met'), relative clauses with 'in which', passive, 'so that' clause, and noun clauses ('what they know, what they do not yet know and why…'). Error-free.",
        },
        study: {
          grammar: [
            ["Series of noun clauses", "saying what they know, what they do not yet know and why their advice may change", "Three clauses in parallel make the advice clear and memorable."],
            ["Relative clause with 'in which' and a passive", "past cases in which experts were wrong, or were paid by companies with an interest in the results", "Formal relative clause describing examples."],
            ["Comparative of adverb", "misleading stories often spread faster than accurate ones", "'ones' replaces 'stories'."],
          ],
          vocab: [
            ["unqualified", "without the right training or qualifications"],
            ["incompetence", "lack of the ability to do something well"],
            ["suspicious", "not trusting someone"],
            ["transparent", "open and easy to check"],
            ["amplifies", "makes louder or stronger"],
          ],
          phrases: ["an unqualified person", "misleading stories", "the nature of science", "be honest about uncertainty", "emotional manipulation", "trusted local figures"],
          sentences: ["Online, a confident claim from an unqualified person can reach millions of viewers, while a careful explanation from a scientist may attract little attention.", "This openness makes later changes less surprising and therefore less damaging to trust."],
        },
      },
      {
        approach: "Inequality and distance → listening and involvement",
        text: `Surveys in several countries suggest that a significant proportion of the public no longer trusts scientists, doctors and other experts as much as previous generations did. In my view, this trend reflects not only the spread of misinformation but also a growing sense that experts are distant from ordinary people, and rebuilding trust will require experts to listen as well as explain.

Part of the problem is the overwhelming amount of information now available. Anyone can find articles, videos and posts that support almost any opinion, and it can be difficult for non-specialists to tell the difference between reliable research and convincing-looking nonsense. When people are faced with conflicting claims, they often trust the source that matches their existing beliefs or comes from someone they know personally. However, I believe there is a deeper cause. Many people feel that experts belong to a privileged group who are highly educated, live in big cities and rarely understand the concerns of ordinary families. When experts make recommendations that affect people's jobs, health or daily routines without explaining the reasons or acknowledging the costs, people may feel that they are being lectured rather than respected, and they may reject the advice simply because of who is giving it.

To rebuild trust, experts and institutions need to change the way they relate to the public. Instead of simply announcing conclusions, they should explain the evidence behind their advice and openly acknowledge any difficulties it may cause. Public meetings, question-and-answer sessions and online forums where citizens can raise concerns directly would show that experts are willing to listen. Scientists can also involve the public in research, for example through community projects that collect local environmental or health data, which helps people see how evidence is gathered. Furthermore, universities and research institutes should recruit and promote experts from a wider range of backgrounds and regions, so that more people see experts who share their experiences. In the long term, teaching young people how to judge sources of information will also make them less vulnerable to misinformation.

In conclusion, trust in experts has fallen because of information overload and a feeling that experts are distant from ordinary life, and it can be rebuilt if experts communicate openly, listen to public concerns and become more representative of society.`,
        notes: {
          ta: "Both questions are answered fully. The writer identifies a surface cause and a 'deeper cause', and the solutions respond directly to both, especially to the sense of distance (listening, involvement, diversity). The position is original and convincing.",
          cc: "Logical, cohesive development: 'Part of the problem is…', 'However, I believe there is a deeper cause'; Body 2 opens with a clear statement ('experts and institutions need to change the way they relate to the public') and develops several connected solutions.",
          lr: "Precise and varied vocabulary: 'non-specialists', 'convincing-looking nonsense', 'conflicting claims', 'a privileged group', 'being lectured rather than respected', 'raise concerns directly', 'information overload', 'representative of society'.",
          gra: "Accurate range: comparative with 'as much as previous generations did', passive continuous ('they are being lectured rather than respected'), relative clauses with 'where', 'so that' clause, and conditional in the conclusion. Error-free.",
        },
        study: {
          grammar: [
            ["Passive continuous with 'rather than'", "people may feel that they are being lectured rather than respected", "Describes how people feel they are being treated."],
            ["'not only … but also …' in a thesis", "this trend reflects not only the spread of misinformation but also a growing sense that experts are distant from ordinary people", "Shows there are two causes, the second more interesting."],
            ["'tell the difference between X and Y'", "it can be difficult for non-specialists to tell the difference between reliable research and convincing-looking nonsense", "A useful phrase for comparing two things that look similar."],
          ],
          vocab: [
            ["overwhelming", "very great in amount; too much"],
            ["non-specialists", "people without expert knowledge"],
            ["conflicting", "disagreeing with each other"],
            ["lectured", "told what to do in a long, serious, often annoying way"],
            ["representative", "typical of a larger group"],
          ],
          phrases: ["tell the difference between", "conflicting claims", "a privileged group", "being lectured rather than respected", "raise concerns directly", "information overload"],
          sentences: ["However, I believe there is a deeper cause.", "To rebuild trust, experts and institutions need to change the way they relate to the public."],
        },
      },
    ],
  },
];
