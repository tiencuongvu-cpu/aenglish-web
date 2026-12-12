import type { Task2Prompt } from "../types";

export const TASK2_DISCUSSION_C: Task2Prompt[] = [
  {
    id: "t2-discussion-16",
    task: 2,
    type: "discussion",
    topic: "society",
    title: "Nature or nurture?",
    prompt: "Some people believe that a person's character is mainly determined by the genes they inherit. Others argue that upbringing and environment are more important.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        "View 1: genes (temperament, twin studies, siblings with different personalities). View 2: environment (parents, culture, friends, education, experiences).",
        "A precise opinion: genes give tendencies; environment decides how they develop. Avoid claiming scientific numbers you cannot support.",
      ],
      thesis: "Genes provide a starting temperament, but upbringing and experience largely decide what kind of person someone becomes.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "Genes: babies differ from birth; siblings differ.", develop: ["Example: a naturally shy or energetic child."] },
        { role: "Body 2", idea: "Environment + opinion.", develop: ["Values, habits, language and confidence are learned.", "Example: a shy child encouraged by a teacher becomes a confident speaker."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["inherit", "temperament", "upbringing", "shape someone's character", "role models", "predisposition", "interact"],
    },
    samples: [
      {
        approach: "Opinion: environment matters more, genes set tendencies",
        text: `The question of whether our character comes from our genes or from the way we are raised has been debated for centuries. While there is good evidence that we inherit certain tendencies, I believe upbringing and environment play the greater role in shaping who we become.

Those who emphasise genes point out that children show distinct personalities from a very early age. Parents with more than one child often notice that one baby is calm and easily satisfied while another is restless and demanding, even though both are raised in the same home by the same people. Some children seem naturally sociable and others naturally cautious long before they have had much opportunity to learn from their surroundings. For supporters of this view, such differences suggest that much of our character is fixed before we are even born.

However, in my view, genes provide only a starting point. A child may be born with a cautious temperament, but whether that caution becomes crippling shyness or thoughtful care depends largely on the people around them. A shy pupil whose teacher gently encourages them to speak in small groups, and praises every attempt, may grow into a confident adult who enjoys public speaking; the same child, mocked or ignored, may withdraw further. Moreover, many of the qualities we value most in people, such as honesty, generosity and a willingness to work hard, are learned largely through example. Children absorb the values of their families and communities, which is why attitudes towards punctuality, respect for elders or the expression of emotion differ so much between cultures. Our inherited tendencies, in other words, are shaped and directed by experience.

In conclusion, although people clearly inherit certain traits, I believe that upbringing and environment are more important, since they determine how those traits develop and teach us the values that define our character.`,
        notes: {
          ta: "Both views are presented with relevant, specific support (siblings with different personalities; a shy child shaped by a teacher). The writer's opinion is clear, nuanced (genes as a starting point) and consistent from introduction to conclusion.",
          cc: "Logical progression with clear paragraphing. 'For supporters of this view…' closes Body 1; Body 2 develops the opinion through contrast ('whether… depends largely on…'), example, 'Moreover' and a summarising 'in other words'.",
          lr: "Precise and sophisticated: 'distinct personalities', 'restless and demanding', 'naturally cautious', 'crippling shyness', 'withdraw further', 'absorb the values', 'inherited tendencies'.",
          gra: "Wide range used accurately: noun clause with 'whether' as subject, reduced clause ('the same child, mocked or ignored, may withdraw further'), relative clause with 'whose', 'which is why'. Error-free.",
        },
        study: {
          grammar: [
            ["'whether' clause as subject", "whether that caution becomes crippling shyness or thoughtful care depends largely on the people around them", "A whole yes/no question becomes the subject of the verb 'depends'."],
            ["Reduced clause with past participles", "the same child, mocked or ignored, may withdraw further", "'mocked or ignored' = 'if they are mocked or ignored'. Compact and vivid."],
            ["'which is why' to give a consequence", "Children absorb the values of their families and communities, which is why attitudes… differ so much between cultures", "Links a cause to a result in one sentence."],
          ],
          vocab: [
            ["distinct", "clearly different"],
            ["restless", "unable to stay still or relax"],
            ["temperament", "a person's natural character"],
            ["crippling", "so severe that it stops you doing things"],
            ["absorb", "take in and learn gradually"],
          ],
          phrases: ["distinct personalities", "restless and demanding", "a starting point", "crippling shyness", "learned largely through example", "inherited tendencies"],
          sentences: ["However, in my view, genes provide only a starting point.", "Our inherited tendencies, in other words, are shaped and directed by experience."],
        },
      },
      {
        approach: "Opinion: both interact, so the question is misleading",
        text: `People have long argued about whether personality is mainly inherited or mainly the result of upbringing. In my opinion, asking which is more important is somewhat misleading, because genes and environment constantly influence each other, and neither can explain character on its own.

Those who believe environment is decisive argue that we learn almost everything that makes us who we are. Children copy the language, manners and attitudes of their parents, and they are strongly influenced by teachers, friends and the culture in which they grow up. A child raised in a loving, stable home is more likely to become a secure and trusting adult than one who has experienced neglect, and people who move abroad often find that their habits and opinions change significantly over time. These observations show that character is not simply fixed at birth.

At the same time, there is clear evidence that some traits are partly inherited. Brothers and sisters raised together can be strikingly different, and some people seem to be naturally more anxious, energetic or curious than others regardless of their circumstances. In my view, however, the most important point is that these two influences interact. An energetic child may seek out sport and adventure, and these experiences then strengthen their confidence; a naturally anxious child may avoid new situations unless adults help them to face their fears. In this sense, our genes influence the environments we choose, while our environments determine how our genetic tendencies are expressed. A musical gift, for instance, means little without lessons and practice, yet lessons alone rarely produce an exceptional musician.

In conclusion, while some people stress upbringing and others inheritance, I believe that character develops from a continual interaction between the two, which is why neither can be called more important on its own.`,
        notes: {
          ta: "Both views are fully explained, and the writer's opinion (interaction) is clearly stated, developed with well-chosen examples and maintained throughout. Challenging the premise of the question is done logically and still answers it directly.",
          cc: "View 2 (environment) is presented first, followed by View 1 and the writer's opinion, which emerges naturally. Cohesion is achieved through 'These observations show…', 'At the same time', 'In this sense' and a balancing 'yet'.",
          lr: "Varied and precise: 'somewhat misleading', 'decisive', 'secure and trusting', 'neglect', 'strikingly different', 'regardless of their circumstances', 'seek out', 'genetic tendencies are expressed'.",
          gra: "Accurate, complex: gerund as subject ('asking which is more important is…'), comparative with 'than one who…', 'unless' clause, and balanced clauses with 'while'. No errors.",
        },
        study: {
          grammar: [
            ["Gerund phrase with an indirect question as subject", "asking which is more important is somewhat misleading", "Challenges the question politely and clearly."],
            ["Comparison with 'than one who …'", "is more likely to become a secure and trusting adult than one who has experienced neglect", "'one' replaces 'a child' to avoid repetition."],
            ["'In this sense' to explain an idea", "In this sense, our genes influence the environments we choose, while our environments determine how our genetic tendencies are expressed", "Introduces a clear statement of what your example means."],
          ],
          vocab: [
            ["misleading", "giving a wrong idea"],
            ["neglect", "not being looked after properly"],
            ["strikingly", "in a very noticeable way"],
            ["interact", "affect each other"],
            ["exceptional", "much better than usual"],
          ],
          phrases: ["somewhat misleading", "fixed at birth", "strikingly different", "regardless of their circumstances", "seek out", "face their fears"],
          idioms: [["face their fears", "deal with things that make you afraid"]],
          sentences: ["A musical gift, for instance, means little without lessons and practice, yet lessons alone rarely produce an exceptional musician.", "In this sense, our genes influence the environments we choose, while our environments determine how our genetic tendencies are expressed."],
        },
      },
    ],
  },
  {
    id: "t2-discussion-17",
    task: 2,
    type: "discussion",
    topic: "work",
    title: "Success: hard work or luck?",
    prompt: "Some people believe that success in life comes mainly from hard work and determination. Others think that factors such as money, family background and luck are more important.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        "View 1: effort, determination, persistence. View 2: money, connections, education quality, timing and luck.",
        "Define 'success' briefly if helpful. A careful opinion: effort is necessary but not sufficient; background affects how far effort can take you.",
      ],
      thesis: "Hard work is essential, but background and luck largely decide where people start and how far their effort can take them.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "Hard work: examples of persistence; few succeed without it.", develop: [] },
        { role: "Body 2", idea: "Background/luck + opinion.", develop: ["Tutoring, unpaid internships, contacts; health; being in the right place at the right time.", "Effort is necessary but not sufficient."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["determination", "persistence", "privileged background", "connections", "a level playing field", "necessary but not sufficient", "luck"],
    },
    samples: [
      {
        approach: "Opinion: effort is necessary but background matters more",
        text: `Whether success is earned through effort or largely determined by circumstances is a question that touches on deep beliefs about fairness. Although hard work is essential, I believe that money, family background and luck often have a greater influence on how successful a person becomes.

Many people are convinced that determination is the key to success. They point to entrepreneurs who built companies from nothing, athletes who trained for years before winning a medal and students from poor families who studied late into the night and won scholarships. It is certainly true that very few people achieve anything significant without sustained effort; talent and opportunity are wasted if a person is not prepared to work. This view is also encouraging, because it suggests that anyone can improve their situation.

However, I believe that hard work is necessary but not sufficient. Consider two equally hard-working students. One attends a well-funded school, receives private tutoring and has parents who can introduce her to professionals in her chosen field; the other attends an overcrowded school, has no quiet place to study and must take a part-time job to support his family. Both may work equally hard, but the first is far more likely to reach a top university and a well-paid career. Background shapes not only resources but also expectations and confidence, as children whose parents have succeeded often assume that they will too. Luck also plays a role that is easy to overlook: good health, meeting the right mentor or entering the job market during an economic boom rather than a recession can change the course of a career. The success stories that people quote are memorable precisely because they are exceptions.

In conclusion, while determination is vital and makes success possible, I believe that money, background and luck are more important, because they decide where people start and how far their effort can take them.`,
        notes: {
          ta: "Both views are presented fairly, and the writer's opinion is precise ('necessary but not sufficient') and consistently maintained. The comparison of two equally hard-working students is a highly effective way to support the opinion.",
          cc: "Clear structure, with a strong logical move in Body 2: claim → comparison → explanation → additional factor → insight ('memorable precisely because they are exceptions'). Reference and linking are natural.",
          lr: "Precise and natural: 'touches on deep beliefs about fairness', 'built companies from nothing', 'sustained effort', 'well-funded', 'overcrowded', 'easy to overlook', 'an economic boom rather than a recession'.",
          gra: "Accurate, varied: noun clause subject ('Whether success is earned… is a question'), imperative ('Consider two…'), semicolon contrast, 'not only… but also', 'whose', ellipsis ('that they will too'). Error-free.",
        },
        study: {
          grammar: [
            ["Imperative to start an example", "Consider two equally hard-working students.", "Invites the reader to think with you; very effective in argument."],
            ["Ellipsis with 'too'", "children whose parents have succeeded often assume that they will too", "'they will too' = 'they will succeed too'."],
            ["'precisely because' for emphasis", "The success stories that people quote are memorable precisely because they are exceptions.", "Turns the opposing evidence into support for your view."],
          ],
          vocab: [
            ["sustained", "continuing for a long time"],
            ["sufficient", "enough"],
            ["overcrowded", "with too many people"],
            ["overlook", "fail to notice"],
            ["recession", "a period when the economy gets smaller and jobs are lost"],
          ],
          phrases: ["touches on deep beliefs about fairness", "built companies from nothing", "sustained effort", "necessary but not sufficient", "easy to overlook", "change the course of a career"],
          idioms: [["from nothing", "starting with no money or advantages"]],
          sentences: ["However, I believe that hard work is necessary but not sufficient.", "The success stories that people quote are memorable precisely because they are exceptions."],
        },
      },
      {
        approach: "Opinion: hard work matters more, though not equally rewarded",
        text: `There is ongoing debate about what truly leads to success. Some people credit hard work and determination, while others believe that wealth, family connections and good fortune matter more. In my view, although background clearly affects opportunities, hard work is the more important factor, since it is the one element that individuals can control and the one that turns opportunity into achievement.

Those who stress background and luck have a strong case. Children from wealthy families usually have access to better schools, extra lessons and travel, and their parents' contacts can open doors to internships and jobs. In many fields, such as business and politics, family names and networks still matter. Luck is also undeniable: a single chance meeting or a sudden illness can transform someone's prospects. From this perspective, telling disadvantaged people simply to work harder ignores the obstacles they face.

However, I believe hard work remains more important for two reasons. First, advantages are worthless without effort. Many children from privileged homes fail to fulfil their potential because they lack motivation, while many people from modest backgrounds achieve remarkable things through persistence. A medical degree, a skilled trade or a successful small business all require years of disciplined work, whatever a person's starting point. Second, effort tends to create its own luck. A person who keeps learning, takes on extra responsibilities and builds relationships at work is far more likely to be noticed when an opportunity arises. In this way, hard work does not remove the influence of background, but it greatly increases a person's chances of overcoming it. Recognising this is not unfair to the disadvantaged; it is the reason why access to education and fair hiring are so important, so that their effort can be properly rewarded.

In conclusion, while money, background and luck all influence success, I believe hard work and determination are more important, because they turn whatever opportunities people have into lasting achievement.`,
        notes: {
          ta: "Both views are well developed, with the background/luck view given a strong and fair case. The writer's opinion is clear, justified by two well-explained reasons, and nuanced by acknowledging that society must ensure effort is rewarded.",
          cc: "Logical structure with 'First… Second…' in Body 2. Cohesion through reference ('From this perspective', 'In this way', 'Recognising this…') and a careful final sentence that anticipates an objection.",
          lr: "Natural and idiomatic: 'credit hard work', 'open doors', 'a single chance meeting', 'fulfil their potential', 'modest backgrounds', 'whatever a person's starting point', 'effort tends to create its own luck'.",
          gra: "Accurate range: gerund subjects ('telling disadvantaged people… ignores…', 'Recognising this is not unfair'), relative clauses, 'whatever' clause, 'so that' clause of purpose. Error-free.",
        },
        study: {
          grammar: [
            ["'whatever' + noun phrase", "all require years of disciplined work, whatever a person's starting point", "= 'it doesn't matter what a person's starting point is'."],
            ["Gerund as subject", "telling disadvantaged people simply to work harder ignores the obstacles they face", "A gerund phrase lets you judge an action directly."],
            ["Parallel 'the one … and the one …'", "it is the one element that individuals can control and the one that turns opportunity into achievement", "Repeating 'the one' gives emphasis and rhythm."],
          ],
          vocab: [
            ["credit", "say that something is the cause of a good result"],
            ["prospects", "chances of success in the future"],
            ["privileged", "having advantages because of wealth or status"],
            ["modest", "not rich or large"],
            ["disciplined", "controlled and regular"],
          ],
          phrases: ["have a strong case", "open doors", "a single chance meeting", "fulfil their potential", "modest backgrounds", "effort tends to create its own luck"],
          idioms: [["open doors", "create opportunities"], ["create its own luck", "make good things more likely to happen through effort"]],
          sentences: ["First, advantages are worthless without effort.", "Second, effort tends to create its own luck."],
        },
      },
    ],
  },
  {
    id: "t2-discussion-18",
    task: 2,
    type: "discussion",
    topic: "transport",
    title: "Should public transport be free?",
    prompt: "Some people think that public transport should be free for everyone, paid for by taxes. Others believe that passengers should pay the full cost of their journeys.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        "View 1 (free): fewer cars, less pollution and congestion, fairness for low-income people. View 2 (users pay): cost to taxpayers, overcrowding, money better spent on quality.",
        "A sensible opinion: low, subsidised fares + free for groups who need it, invest in quality.",
      ],
      thesis: "Public transport should be heavily subsidised and free for some groups, but not free for all, because reliable service matters more than zero fares.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "Free: environment, congestion, fairness.", develop: ["Example: a city that removed fares and saw more riders."] },
        { role: "Body 2", idea: "Users pay + opinion.", develop: ["Cost, quality, people choose transport for speed/reliability not price.", "Subsidised fares + free for students/elderly/low-income."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["fares", "subsidise", "congestion", "taxpayers", "reliable service", "low-income households", "commuters"],
    },
    samples: [
      {
        approach: "Opinion: subsidised, free for some groups",
        text: `As cities struggle with traffic and pollution, some people have proposed making public transport free for everyone, funded through taxation, while others insist that passengers should cover the cost of their own journeys. In my view, public transport should be heavily subsidised and free for certain groups, but not entirely free, since the money is better spent on improving the service itself.

Supporters of free public transport argue that it would encourage many people to leave their cars at home. Fewer cars on the road would mean less congestion, cleaner air and lower carbon emissions, benefits that everyone enjoys whether or not they use buses and trains. Free travel would also help low-income households, for whom daily fares can take up a significant part of their budget, and make it easier for people without cars to reach jobs, schools and hospitals.

On the other hand, those who believe passengers should pay point out that running buses, trains and metro systems is extremely expensive. If fares were abolished, taxpayers would have to fund the entire cost, including people who never use public transport. I partly share this concern, but my main reason for opposing completely free transport is different: price is often not the main factor that keeps people in their cars. Commuters choose to drive because buses are slow, crowded or unreliable, or because there is no convenient route. A city that removes fares without improving the service may simply end up with overcrowded buses and a large hole in its budget. It would be more effective to keep low, subsidised fares for most passengers, make travel free for students, older people and those on low incomes, and invest the fare revenue in more frequent, reliable services.

In conclusion, while free public transport has clear environmental and social appeal, I believe a better approach is affordable, subsidised fares with free travel for those who need it most, combined with investment in a service that people actually want to use.`,
        notes: {
          ta: "Both views are clearly presented and the writer's position (subsidised, free for some) is precise and consistent. The key argument (price is not the main reason people drive) is insightful and well supported, leading to a practical recommendation.",
          cc: "Logical organisation; Body 2 moves skilfully from the opposing view to the writer's own reason ('I partly share this concern, but my main reason… is different'). The final recommendation follows naturally.",
          lr: "Precise, topic-specific vocabulary: 'funded through taxation', 'cover the cost', 'congestion', 'carbon emissions', 'take up a significant part of their budget', 'abolished', 'a large hole in its budget', 'fare revenue'.",
          gra: "Accurate, varied structures: appositive ('benefits that everyone enjoys…'), relative clause 'for whom', second conditional with passive ('If fares were abolished…'), and a list of parallel infinitives. Error-free.",
        },
        study: {
          grammar: [
            ["Relative clause with 'for whom'", "low-income households, for whom daily fares can take up a significant part of their budget", "Formal relative clause with a preposition before 'whom'."],
            ["Appositive noun phrase after a list", "less congestion, cleaner air and lower carbon emissions, benefits that everyone enjoys whether or not they use buses", "Sums up a list and adds a new point about it."],
            ["Partial agreement then your own reason", "I partly share this concern, but my main reason for opposing completely free transport is different", "Shows a fair, mature argument."],
          ],
          vocab: [
            ["subsidised", "partly paid for by the government"],
            ["congestion", "too much traffic"],
            ["abolished", "officially ended"],
            ["commuters", "people who travel regularly to work or school"],
            ["revenue", "money that an organisation receives"],
          ],
          phrases: ["funded through taxation", "cover the cost", "leave their cars at home", "take up a significant part of their budget", "a large hole in its budget", "fare revenue"],
          idioms: [["a large hole in its budget", "a big shortage of money"]],
          sentences: ["Commuters choose to drive because buses are slow, crowded or unreliable, or because there is no convenient route.", "A city that removes fares without improving the service may simply end up with overcrowded buses and a large hole in its budget."],
        },
      },
      {
        approach: "Opinion: free for all",
        text: `Public transport is usually funded partly by fares and partly by government money, but some argue that it should be completely free and financed by taxes, while others believe users should pay the full price. I strongly support free public transport, as its benefits to society as a whole far outweigh its costs.

Those who oppose free transport make two main arguments. First, they say that it is unfair to ask taxpayers who rarely use buses or trains, such as people in rural areas, to pay for other people's journeys. Second, they fear that free services would become overcrowded and poorly maintained, because there would be no direct link between the people using them and the money funding them. These are legitimate concerns that any free system would need to address.

Nevertheless, I believe the case for free transport is stronger. Public transport is not only a service for passengers; it benefits everyone. Every person who takes a bus instead of driving reduces traffic for drivers, cuts pollution for residents and frees up space in city centres. In this respect, it resembles roads and street lighting, which are also paid for by taxes even though not everyone uses them equally. Removing fares also saves money in ways that are often forgotten: ticket machines, inspectors and payment systems are expensive to run, and a significant share of fare income can be spent simply on collecting it. Furthermore, fares fall most heavily on the poorest workers, who often live far from city centres and cannot afford to drive. Making transport free would give them equal access to jobs and services. The problem of overcrowding should be solved by expanding the network, not by pricing people out of it.

In conclusion, although free public transport raises questions about cost and quality, I believe it should be free for everyone, because it benefits the whole of society, much as other essential public services do.`,
        notes: {
          ta: "Both views are presented, with the opposing view summarised fairly. The writer's strong position is clear and well justified through several distinct arguments (public good, collection costs, fairness), with a direct response to the overcrowding objection.",
          cc: "Clear structure: opposing view with 'First… Second…', then 'Nevertheless' and the writer's case. Ideas are linked through reference ('In this respect', 'These are legitimate concerns') and logical additions ('Furthermore').",
          lr: "Varied and precise: 'far outweigh', 'poorly maintained', 'legitimate concerns', 'frees up space', 'resembles roads and street lighting', 'fall most heavily on', 'pricing people out of it'.",
          gra: "Accurate, varied: '-ing' subject ('Removing fares also saves money…'), relative clauses ('which are also paid for by taxes even though…'), passive structures, and contrastive 'not… but'. Error-free.",
        },
        study: {
          grammar: [
            ["Comparison with 'resembles' + relative clause", "it resembles roads and street lighting, which are also paid for by taxes even though not everyone uses them equally", "A strong argument by analogy."],
            ["Gerund subject", "Making transport free would give them equal access to jobs and services", "Puts your proposal at the start of the sentence as the subject."],
            ["'should be solved by … not by …'", "The problem of overcrowding should be solved by expanding the network, not by pricing people out of it", "Rejects a solution and offers a better one."],
          ],
          vocab: [
            ["legitimate", "reasonable and acceptable"],
            ["maintained", "kept in good condition"],
            ["resembles", "is similar to"],
            ["inspectors", "people who check tickets or quality"],
            ["outweigh", "be more important than"],
          ],
          phrases: ["society as a whole", "far outweigh", "legitimate concerns", "frees up space", "fall most heavily on", "pricing people out of it"],
          idioms: [["pricing people out of it", "price someone out of something = make it too expensive for them to use"]],
          sentences: ["Public transport is not only a service for passengers; it benefits everyone.", "The problem of overcrowding should be solved by expanding the network, not by pricing people out of it."],
        },
      },
    ],
  },
  {
    id: "t2-discussion-19",
    task: 2,
    type: "discussion",
    topic: "society",
    title: "Rent or buy a home?",
    prompt: "In some countries, most people prefer to buy their own home. In others, renting is more common.\n\nDiscuss the advantages of each and give your own opinion about which is better.",
    plan: {
      thinking: [
        "Buying: security, freedom to decorate, an asset, no rent increases. Renting: flexibility, no large deposit, no repair costs, can move for work.",
        "Opinion may depend on stage of life; give a clear judgement.",
      ],
      thesis: "Renting suits young people early in their careers, but buying is better in the long term for those who can afford it, because it offers security and an asset.",
      paragraphs: [
        { role: "Introduction", idea: "Both + opinion.", develop: [] },
        { role: "Body 1", idea: "Renting: flexibility, low initial cost, landlord repairs.", develop: [] },
        { role: "Body 2", idea: "Buying + opinion.", develop: ["Security, asset, freedom; mortgage like forced saving."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["a mortgage", "a deposit", "a landlord", "flexibility", "an asset", "property prices", "security of tenure"],
    },
    samples: [
      {
        approach: "Opinion: rent when young, buy in the long term",
        text: `Attitudes towards housing vary widely between countries: in some, owning a home is seen as a central life goal, while in others most people rent for much of their lives. Both choices have clear advantages, but I believe that renting suits people early in their careers, whereas buying is the better option in the long term for those who can afford it.

The main advantage of renting is flexibility. Young people often need to move for study or work, and a tenant can usually leave a flat with a month or two's notice, whereas selling a house can take many months and involves considerable costs. Renting also requires far less money at the start. Instead of saving for years to pay a large deposit, a renter needs only a modest sum in advance. In addition, the landlord is generally responsible for major repairs, so a broken boiler or a leaking roof does not become an unexpected financial burden for the tenant.

Buying a home, on the other hand, offers security and the chance to build wealth. Homeowners cannot be asked to leave because a landlord decides to sell, and their monthly payments are not subject to sudden rent increases. Over time, each mortgage payment increases the share of the property that they own, so that by retirement many owners live without housing costs and have a valuable asset to pass on to their children. In my opinion, these long-term benefits outweigh the convenience of renting once people have settled into a career and a place they want to live. Renting for a lifetime can mean paying a landlord a sum equal to the value of a home several times over, without ever owning anything. Ownership also gives people the freedom to decorate, renovate and put down roots in a community.

In conclusion, while renting offers valuable flexibility for young people, I believe buying a home is preferable in the long run, since it provides stability, freedom and financial security in later life.`,
        notes: {
          ta: "The advantages of both renting and buying are clearly explained with specific details, and the writer's opinion (depends on life stage, buying better long term) is clear and justified. All parts of the question are fully addressed.",
          cc: "Each option has its own paragraph with clear topic sentences ('The main advantage of renting is flexibility', 'Buying a home, on the other hand, offers…'). The opinion is integrated naturally in Body 2 with 'In my opinion, these long-term benefits…'.",
          lr: "Accurate, topic-specific vocabulary: 'tenant', 'notice', 'deposit', 'landlord', 'financial burden', 'not subject to sudden rent increases', 'mortgage payment', 'put down roots'.",
          gra: "Accurate range: possessive time phrase ('a month or two's notice'), passive ('cannot be asked to leave'), result clause with 'so that', and gerund subject ('Renting for a lifetime can mean…'). Error-free.",
        },
        study: {
          grammar: [
            ["Possessive with time expressions", "a tenant can usually leave a flat with a month or two's notice", "Use 's with time: a week's holiday, a month's notice."],
            ["Result clause with 'so that'", "each mortgage payment increases the share of the property that they own, so that by retirement many owners live without housing costs", "Shows the long-term result of a process."],
            ["'be subject to' + noun", "their monthly payments are not subject to sudden rent increases", "= can be affected by. Formal and precise."],
          ],
          vocab: [
            ["tenant", "a person who rents a home"],
            ["deposit", "money paid at the start when buying or renting"],
            ["burden", "something difficult or expensive to deal with"],
            ["mortgage", "a loan from a bank to buy a home"],
            ["renovate", "repair and improve a building"],
          ],
          phrases: ["a central life goal", "an unexpected financial burden", "build wealth", "pass on to their children", "settled into a career", "put down roots"],
          idioms: [["put down roots", "settle in a place and feel you belong there"]],
          sentences: ["The main advantage of renting is flexibility.", "Renting for a lifetime can mean paying a landlord a sum equal to the value of a home several times over, without ever owning anything."],
        },
      },
      {
        approach: "Opinion: renting is often the wiser choice today",
        text: `In many countries, owning a home is regarded as a sign of success, whereas elsewhere renting is the norm. Although home ownership brings undeniable benefits, I believe that, in today's economy, renting is often the wiser choice, particularly in large cities.

The case for buying is well known. A home of one's own provides stability: owners can stay as long as they wish, make changes to suit their tastes and feel part of a neighbourhood over many years. Property has also traditionally been a sound investment, and in many places house prices have risen faster than wages, making owners considerably wealthier. For many families, paying off a mortgage is also the main way they save for retirement.

Nevertheless, renting has advantages that are often underestimated. Most importantly, it allows people to live where opportunities are rather than where they can afford to buy. In expensive cities, a young professional might need a deposit equal to several years' salary to buy even a small flat, which would mean either delaying the purchase for a decade or moving far from their workplace. Renting allows them to live near good jobs immediately and to move again if a better position appears in another city. Furthermore, buying ties up a huge amount of money in a single asset. If property prices fall or interest rates rise, homeowners can find themselves paying more than their home is worth, as happened to many families during past financial crises. A renter who invests their savings elsewhere avoids this concentrated risk, and is free from the costs of maintenance, insurance and property taxes. Finally, in countries where tenants are well protected by law, renting can offer much of the security that people associate with ownership.

In conclusion, although buying a home provides stability and has historically built wealth, I believe renting is often the more sensible option today, as it offers flexibility, access to opportunities and protection from financial risk.`,
        notes: {
          ta: "The advantages of both options are fully presented, and the writer gives a clear, well-reasoned opinion with a specific scope ('in today's economy… particularly in large cities'). Each supporting point is explained with realistic detail.",
          cc: "Clear organisation and logical sequencing in Body 2 ('Most importantly', 'Furthermore', 'Finally'). Ideas are linked through cause and consequence ('which would mean either… or…').",
          lr: "Precise, idiomatic vocabulary: 'the norm', 'a sound investment', 'paying off a mortgage', 'underestimated', 'ties up a huge amount of money', 'concentrated risk', 'well protected by law'.",
          gra: "Accurate and varied: 'either… or…', conditional with 'find themselves + -ing', 'as happened to many families' (relative 'as'), contrast 'where opportunities are rather than where…'. Error-free.",
        },
        study: {
          grammar: [
            ["'rather than' contrasting two clauses", "it allows people to live where opportunities are rather than where they can afford to buy", "A neat parallel structure: 'where … rather than where …'."],
            ["'as happened to …' to refer to a real event", "homeowners can find themselves paying more than their home is worth, as happened to many families during past financial crises", "Supports a possibility with history."],
            ["'either … or …' for two bad options", "which would mean either delaying the purchase for a decade or moving far from their workplace", "Shows a dilemma clearly."],
          ],
          vocab: [
            ["norm", "what is usual or expected"],
            ["sound", "safe and reliable (for investment)"],
            ["underestimated", "thought to be less important than it really is"],
            ["concentrated", "focused in one place"],
            ["maintenance", "work to keep something in good condition"],
          ],
          phrases: ["a sign of success", "a sound investment", "paying off a mortgage", "ties up a huge amount of money", "concentrated risk", "well protected by law"],
          idioms: [["ties up a huge amount of money", "tie up money = put money somewhere it cannot easily be used"]],
          sentences: ["Most importantly, it allows people to live where opportunities are rather than where they can afford to buy.", "Nevertheless, renting has advantages that are often underestimated."],
        },
      },
    ],
  },
  {
    id: "t2-discussion-20",
    task: 2,
    type: "discussion",
    topic: "technology",
    title: "Does technology bring people together?",
    prompt: "Some people believe that modern communication technology has made people more sociable. Others argue that it has made people more isolated.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        "More sociable: keep in touch across distance, find communities of interest, support groups. More isolated: replaces face-to-face time, superficial contacts, phones at meals.",
        "Opinion: it depends on how it is used; give a clear judgement and what makes the difference.",
      ],
      thesis: "Technology makes people more connected when it supports real relationships but more isolated when it replaces them, so the outcome depends on use.",
      paragraphs: [
        { role: "Introduction", idea: "Both + opinion.", develop: [] },
        { role: "Body 1", idea: "More sociable.", develop: ["Example: grandparents video-calling grandchildren abroad; hobby groups."] },
        { role: "Body 2", idea: "More isolated + opinion.", develop: ["Example: family at dinner on phones; scrolling instead of meeting.", "Key: complement, not substitute."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["keep in touch", "face-to-face interaction", "superficial", "online communities", "isolated", "a substitute for", "screen time"],
    },
    samples: [
      {
        approach: "Opinion: depends on whether it supports or replaces contact",
        text: `Smartphones, messaging apps and social media have transformed the way people communicate, but there is disagreement about whether these tools have brought us closer together or pushed us apart. In my view, technology makes people more sociable when it supports real relationships, but more isolated when it replaces them.

Those who believe technology has made us more sociable point to how easily we can now stay in touch. Families separated by migration can see and talk to each other every day through free video calls, and old friends who would once have lost contact can follow each other's lives for decades. Technology also helps people to find others who share their interests or experiences. A teenager who is the only person in their school passionate about astronomy, or a parent caring for a child with a rare illness, can join online communities that offer friendship, advice and a sense of belonging that might not exist locally.

On the other hand, many people feel that these tools are making us lonelier. It has become common to see friends sitting together in a café, each looking at their own phone, or families eating dinner in silence while scrolling through social media. Online contacts can be numerous but superficial, and liking someone's photo is not the same as having a meaningful conversation. In my opinion, the crucial difference lies in how technology is used. When it is a bridge to real relationships, such as a group chat used to arrange a weekly football game or a call to an elderly relative, it strengthens human connection. When it becomes a substitute for face-to-face contact, filling every spare moment with passive scrolling, it leaves people more isolated, even if they have hundreds of online 'friends'.

In conclusion, while technology has the power both to connect and to isolate, I believe its effect depends on whether people use it to complement their relationships or to replace them.`,
        notes: {
          ta: "Both views are fully discussed with relevant, specific examples, and the writer's position (depends on use) is clearly stated and explained through a clear criterion: bridge vs substitute. The conclusion restates this precisely.",
          cc: "Logical progression with clear paragraphing. The pivot 'In my opinion, the crucial difference lies in how technology is used' leads into two balanced sentences beginning 'When it is a bridge…' and 'When it becomes a substitute…', which give the argument excellent cohesion.",
          lr: "Sophisticated, natural vocabulary: 'pushed us apart', 'separated by migration', 'lost contact', 'a sense of belonging', 'numerous but superficial', 'a bridge to real relationships', 'passive scrolling', 'complement'.",
          gra: "Accurate range: modal perfect in a relative clause ('who would once have lost contact'), absolute phrase ('each looking at their own phone'), gerund subjects, parallel 'When…' clauses. Error-free.",
        },
        study: {
          grammar: [
            ["Modal perfect in a relative clause", "old friends who would once have lost contact can follow each other's lives for decades", "Compares what used to happen with what happens now."],
            ["Absolute phrase with 'each'", "friends sitting together in a café, each looking at their own phone", "Adds a vivid detail about every person in the group."],
            ["Parallel 'When …' sentences for a clear criterion", "When it is a bridge to real relationships… it strengthens human connection. When it becomes a substitute for face-to-face contact… it leaves people more isolated", "Two matching sentences make your opinion very clear."],
          ],
          vocab: [
            ["superficial", "not deep or serious"],
            ["numerous", "many"],
            ["passive", "not active; just receiving"],
            ["substitute", "something used instead of another thing"],
            ["complement", "add to something and make it better"],
          ],
          phrases: ["pushed us apart", "stay in touch", "lost contact", "a sense of belonging", "numerous but superficial", "passive scrolling"],
          idioms: [["pushed us apart", "push apart = make people less close"]],
          sentences: ["In my opinion, the crucial difference lies in how technology is used.", "Online contacts can be numerous but superficial, and liking someone's photo is not the same as having a meaningful conversation."],
        },
      },
      {
        approach: "Opinion: more isolated overall",
        text: `Modern communication technology allows us to contact almost anyone, anywhere, at any time. Some people believe this has made us more sociable, while others claim that it has left us more isolated than ever. Although technology has clear social benefits, I believe that, overall, it has made many people more isolated.

There is no doubt that technology can strengthen relationships. Students studying abroad can share their daily lives with their families through photos and video calls, and colleagues working in different cities can collaborate as if they were in the same room. Social media also allows people to reconnect with old classmates and to organise events quickly, from birthday parties to community clean-ups. For people who are shy or who have difficulty leaving home, online communication can be a valuable way to make friends.

However, I believe these benefits are outweighed by the ways in which technology reduces genuine human contact. Firstly, digital communication is designed to be convenient, and convenience often replaces effort. Sending a quick message is easier than visiting a friend, and many people now go days without a real conversation, even though they exchange dozens of messages. Secondly, social media encourages comparison rather than connection. Users see carefully selected images of other people's holidays, parties and achievements, which can make their own lives seem dull and leave them feeling excluded. Research in several countries has linked heavy social media use among teenagers to higher levels of loneliness and anxiety. Finally, the constant presence of phones weakens the quality of time spent together. A conversation that is repeatedly interrupted by notifications is rarely as deep or warm as one in which people give each other their full attention.

In conclusion, while communication technology can help people keep in touch and find communities, I believe it has, on balance, made people more isolated by replacing face-to-face contact and weakening the quality of their relationships.`,
        notes: {
          ta: "Both views are presented with relevant examples, and the writer's position (more isolated overall) is clear and well supported by three distinct, well-explained reasons. The reference to research is phrased cautiously and appropriately.",
          cc: "Clear organisation with 'Firstly… Secondly… Finally…' in Body 2. Each reason is explained and developed before the next. 'However, I believe these benefits are outweighed by…' provides a clear turning point.",
          lr: "Varied and precise: 'as if they were in the same room', 'community clean-ups', 'convenience often replaces effort', 'comparison rather than connection', 'carefully selected images', 'leave them feeling excluded', 'on balance'.",
          gra: "Accurate range: 'as if' + past tense, passive ('is designed to be'), comparison ('as deep or warm as one in which…'), present perfect for research findings. Error-free.",
        },
        study: {
          grammar: [
            ["'as if' + past simple for an unreal comparison", "colleagues working in different cities can collaborate as if they were in the same room", "Use the past form ('were') after 'as if' for something not true."],
            ["Comparison with 'as … as one in which …'", "is rarely as deep or warm as one in which people give each other their full attention", "'one' replaces 'a conversation'."],
            ["Present perfect passive for research", "Research in several countries has linked heavy social media use among teenagers to higher levels of loneliness", "A cautious, accurate way to refer to evidence."],
          ],
          vocab: [
            ["reconnect", "make contact again after a long time"],
            ["genuine", "real and sincere"],
            ["dull", "boring"],
            ["excluded", "left out"],
            ["notifications", "messages on a phone telling you something new has happened"],
          ],
          phrases: ["keep in touch", "convenience often replaces effort", "comparison rather than connection", "leave them feeling excluded", "full attention", "on balance"],
          idioms: [["on balance", "after considering everything"]],
          sentences: ["Sending a quick message is easier than visiting a friend, and many people now go days without a real conversation, even though they exchange dozens of messages.", "Secondly, social media encourages comparison rather than connection."],
        },
      },
    ],
  },
];
