/** C1 Unit 7, "Saving species". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C1_07: CourseUnit = {
  level: "C1",
  no: 7,
  code: "C1-07",
  title: "Saving species",
  theme: "Conservation",
  topic: "nature",
  ielts: "C1 Advanced Writing: essay and report; C1 Advanced Speaking: long turn and collaborative task",
  goals: [
    "follow a long article about conservation choices and complete a summary with words from the text",
    "choose strong collocations and the right register: formal for essays, informal for conversation",
    "follow a nature documentary that mixes formal narration with informal interviews",
    "hear and use connected speech: linking, lost sounds and extra sounds between words",
    "compare pictures of people protecting wildlife, using precise collocations, and discuss with a partner which measures work best (C1 Advanced Speaking)",
    "write a C1 Advanced essay in a formal register on protecting endangered species and a report for future conservation volunteers",
  ],

  warmup: {
    intro: "Work in small groups. Make a quick list of animals or plants that live in Vietnam and are now rare.",
    questions: [
      "Why do you think these species have become rare?",
      "If you had money to save only one species, which would you choose, and why?",
      "Who should pay to protect wildlife: governments, companies, tourists or local people?",
    ],
  },

  reading: {
    title: "Which species do we save?",
    lead: "With limited money and time, conservationists are being forced to make choices that once seemed unthinkable.",
    paras: [
      "Biologists estimate that species are now disappearing at a rate far higher than the natural background level, and few experts doubt that human activity is the main cause. The list of threats is familiar: forests cleared for farmland, rivers dammed and polluted, a warming climate that shifts the range in which plants and animals can survive, and an illegal wildlife trade that continues to flourish despite international bans. What is less often discussed is the uncomfortable fact that the resources available to tackle these threats are nowhere near sufficient to address them all.",
      "Conservation has traditionally operated on a simple principle: every species matters, and every species should be saved. In practice, however, funds are allocated unevenly. A small number of large, appealing animals, such as tigers, elephants and pandas, attract a disproportionate share of public donations, while thousands of insects, amphibians and plants that face an equally serious threat of extinction receive almost nothing. Some ecologists argue that this pattern reflects public sentiment rather than scientific priority, and that it is time to make the choices explicit rather than leaving them to chance.",
      "This is the thinking behind what has become known as \"conservation triage\", a term borrowed from emergency medicine, where doctors must decide which patients to treat first when they cannot treat everyone at once. Applied to wildlife, it means ranking species according to three factors: how close they are to extinction, how much it would cost to protect them and how likely that protection is to succeed. A species that is critically endangered but could be saved cheaply would come near the top of the list; one that would require enormous sums with little prospect of success might, controversially, be left to its fate.",
      "Critics find this approach deeply troubling. They point out that predicting the success of a conservation programme is notoriously difficult. Even the most careful calculations, they note, rest on incomplete data about how many individuals survive and how quickly their numbers are changing. Several species once written off as hopeless have recovered after determined, long-term efforts, sometimes from a few dozen surviving individuals. There is also a risk, they argue, that the language of triage could be used to justify cutting budgets further, presenting the abandonment of species as a rational, scientific decision rather than a failure of commitment.",
      "A different response to the problem of limited resources is to shift attention from individual species to the ecosystems they depend on. Protecting a single stretch of forest may benefit hundreds of species at once, including many that have never been formally described. In a limestone forest reserve in northern Vietnam, rangers originally employed to protect one rare monkey found that their patrols had also reduced the trapping of birds, the cutting of rare orchids and the illegal collection of medicinal plants. Here, the appealing animal served as what conservationists call a \"flagship\": a species whose popularity raises the funds and awareness that protect an entire habitat.",
      "Perhaps the most significant change in recent decades, however, has been the recognition that conservation rarely succeeds without the support of the people who live alongside wildlife. Early protected areas were often created by excluding local communities, who lost access to land, firewood and fishing grounds and, understandably, felt little loyalty to rules imposed on them. More recent schemes have tried to ensure that local people benefit directly. In one coastal district of the Mekong Delta, fishing families receive a small annual payment for each hectare of mangrove forest they help to protect, and they retain the right to harvest crabs and shellfish sustainably within it.",
      "The results of such schemes are mixed but promising. In the Mekong district, the area of mangrove has expanded steadily, and illegal cutting has declined sharply since the payments began. Elsewhere, payments have been too small to compete with the income from clearing land, or have been captured by a few influential households rather than shared fairly. In some villages, too, the money arrived so late that families had already gone back to cutting trees to meet their immediate needs. What seems to matter most is not the size of the payment but whether communities have a genuine say in how the protected area is managed.",
      "None of these approaches offers a complete answer, and the most effective programmes tend to combine them: protecting whole habitats, working closely with local communities and, where resources are scarce, making transparent decisions about priorities. Choosing which species to put first may be unavoidable, but such choices should be made openly and reviewed regularly as new evidence emerges. What all of them require is long-term commitment. A species that has taken millions of years to evolve can be lost within a single generation, and once it has gone, no amount of money can bring it back.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "C1 Advanced Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          { q: "According to paragraph B, why do some animals receive more money than others?", options: ["They are closer to extinction.", "The public finds them more appealing.", "Scientists consider them more important.", "They are easier to protect in the wild."], answer: 1 },
          { q: "The term \"conservation triage\" was originally used in", options: ["economics.", "forestry.", "emergency medicine.", "education."], answer: 2 },
          { q: "What did the rangers in the limestone forest reserve find?", options: ["Their patrols also protected many other species.", "The rare monkey had left the reserve.", "Local people were collecting the monkey for medicine.", "The reserve was too small to protect the monkey."], answer: 0 },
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
            q: "In which paragraph does the writer list the main causes of species loss?",
            answer: 0,
          },
          {
            q: "point out that money for conservation is not shared equally between species?",
            answer: 1,
          },
          {
            q: "explain where a term for deciding priorities originally comes from?",
            answer: 2,
          },
          {
            q: "report doubts about how reliable predictions of success can be?",
            answer: 3,
          },
          {
            q: "suggest protecting whole areas rather than single species?",
            answer: 4,
          },
          {
            q: "describe how local people were once treated when protected areas were created?",
            answer: 5,
          },
          {
            q: "give examples of payments that were too small to change people's behaviour?",
            answer: 6,
          },
          {
            q: "recommend combining several different approaches?",
            answer: 7,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary. Choose ONE WORD ONLY from the text for each answer.",
        items: [
          "Instead of protecting individual species, some conservationists focus on the [[ecosystems]] those species depend on.",
          "A popular animal can act as a [[flagship]], raising money and awareness for a whole habitat.",
          "In the Mekong Delta, families are paid for each [[hectare]] of mangrove they help to protect.",
          "They are still allowed to harvest crabs and [[shellfish]] within the forest.",
          "Schemes seem to work best when communities have a genuine [[say]] in how the area is managed.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["biodiversity", "noun", "the variety of plants and animals living in a place", "Coral reefs have some of the highest biodiversity on Earth."],
      ["extinction", "noun", "the situation when a species no longer exists anywhere", "Without protection, the frog could face extinction within twenty years."],
      ["critically endangered", "adj phrase", "at extremely high risk of disappearing completely", "Fewer than fifty of these critically endangered turtles survive in the wild."],
      ["habitat", "noun", "the natural place where a plant or animal lives", "Draining the marsh destroyed the habitat of several rare birds."],
      ["flourish", "verb", "grow or develop successfully", "Wild orchids flourish in the damp, shady valleys."],
      ["allocate", "verb", "officially give money or resources for a purpose", "The province allocated extra funds to train new rangers."],
      ["disproportionate", "adj", "too large or too small compared with something else", "A disproportionate amount of rubbish ends up in the river."],
      ["explicit", "adj", "stated clearly so that there is no doubt", "The rules make it explicit that no trees may be cut."],
      ["prospect", "noun", "the possibility that something will happen", "There is little prospect of the lake recovering without help."],
      ["write off", "phrasal verb", "decide that something is a failure and not worth attention", "Many people wrote off the project, but it succeeded in the end."],
      ["ecosystem", "noun", "all the living things in an area and how they affect each other", "Removing one predator can upset the whole ecosystem."],
      ["sustainably", "adv", "in a way that can continue without harming the environment", "The village manages its bamboo forest sustainably."],
      ["transparent", "adj", "open and clear, so that people can see how decisions are made", "Donors want a transparent account of how their money is spent."],
      ["poaching", "noun", "illegally catching or killing wild animals", "Poaching has fallen since cameras were placed along the forest paths."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "This mountain tortoise is now [[critically endangered]], with only a few hundred left in the wild.",
          "The new dam will flood the [[habitat]] of several rare fish species.",
          "Experts had [[written off]] the island's bird population, but numbers have doubled since 2015.",
          "Rangers have increased patrols to stop the [[poaching]] of elephants for their ivory.",
          "The government has [[allocated]] two million dollars to restore the wetland.",
          "Fishing families are allowed to catch crabs, provided they do so [[sustainably]].",
        ],
      },
    ],
  },

  grammar: {
    title: "Collocation and register: formal and informal",
    notice: "Find the formal phrases in the reading that mean: deal with these problems (A) / is given out (B) / is in great danger of dying out (C) / given up on as hopeless (D) / gone down a lot (G). Then listen to the documentary again: which phrases do the ranger and the biologist use to say the same things in a more informal way?",
    rules: [
      ["verb + noun collocation", "the resources available to tackle these threats", "Formal writing relies on fixed pairs: tackle / address a threat, allocate funds, raise awareness, impose rules, face extinction. Learn the pair, not the single word."],
      ["adverb / adjective + adjective collocation", "A species that is critically endangered", "Some words go together: critically endangered, deeply troubling, notoriously difficult, a disproportionate share. Other intensifiers (very, really) sound weaker or wrong here."],
      ["formal single verb vs informal phrasal verb", "illegal cutting has declined sharply", "Formal: decline, eliminate, establish, tolerate. Informal: go down, get rid of, find out, put up with. Use the formal verb in essays."],
      ["formal noun phrase vs informal clause", "the abandonment of species", "Formal writing often uses a noun (abandonment, recognition, protection) where speech uses a verb (they just give up on species)."],
      ["impersonal and hedged vs personal", "few experts doubt that human activity is the main cause", "Formal: impersonal subjects and careful claims. Informal: I think, you know, they're in real trouble."],
    ],
    signals: {
      head: ["Informal (speech, messages)", "Formal (essays, reports)"],
      rows: [
        ["the numbers went down a lot", "numbers declined sharply"],
        ["get rid of the nets", "eliminate / remove the nets"],
        ["they're in real trouble", "they face a serious threat of extinction"],
        ["give up on a species", "abandon / write off a species"],
        ["a lot of money", "a substantial sum / considerable funding"],
        ["find out why", "establish / determine why"],
      ],
    },
    trap: [
      { wrong: "Scientists made a research on the turtles.", right: "Scientists conducted research on the turtles.", why: "research is uncountable (no a) and collocates with conduct, carry out or do, not make." },
      { wrong: "The number of tigers went down a lot in the last century.", right: "The number of tigers declined sharply in the last century.", why: "In an essay or a report, use the formal verb and a precise adverb instead of a phrasal verb and a lot." },
      { wrong: "Governments should do more efforts to protect wildlife.", right: "Governments should make greater efforts to protect wildlife.", why: "We make an effort, not do an effort. Check verb–noun pairs in a collocation dictionary." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct collocation",
        instruction: "Choose the word that forms the strongest collocation.",
        items: [
          { q: "Plastic waste ___ a serious threat to sea turtles.", options: ["makes", "poses", "does"], answer: 1 },
          { q: "The campaign aims to ___ awareness of the illegal wildlife trade.", options: ["raise", "rise", "lift"], answer: 0 },
          { q: "Several frog species now ___ extinction.", options: ["meet", "suffer", "face"], answer: 2 },
          { q: "The bird is ___ endangered: fewer than thirty remain.", options: ["critically", "heavily", "strongly"], answer: 0 },
          { q: "Governments must take ___ action before it is too late.", options: ["drastic", "hard", "big"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Make it formal",
        instruction: "Replace the informal words in brackets with ONE formal word.",
        items: [
          "The number of wild elephants has (gone down) [[declined|decreased|fallen]] by half since 1990.",
          "Rangers are trying to (get rid of) [[eliminate|remove]] illegal nets from the mudflats.",
          "Scientists have not yet (found out) [[established|determined|discovered]] why the fish are dying.",
          "Local people should not have to (put up with) [[tolerate]] damage to their crops.",
          "The reserve (needs) [[requires]] long-term funding to survive.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite in a formal register",
        instruction: "Rewrite each sentence so that it is suitable for an academic essay.",
        items: [
          { q: "Loads of animals are in real trouble because people keep cutting down forests.", answer: "Many species are under serious threat as a result of continued deforestation." },
          { q: "The government should give more money to fixing this problem.", answer: "The government should allocate more funding to tackling this problem." },
          { q: "I think it's pretty obvious that poaching is a big deal.", answer: "It is widely accepted that poaching poses a significant threat." },
          { q: "They gave up on the project because it cost too much.", answer: "The project was abandoned because of its high cost." },
        ],
      },
      {
        kind: "open",
        title: "D. Correct the collocation",
        instruction: "Each sentence has one wrong word in a collocation. Write the correct sentence.",
        items: [
          { q: "The new law has made a big impact on the number of birds.", answer: "The new law has had a big impact on the number of birds." },
          { q: "Conservationists are doing a campaign to save the mangroves.", answer: "Conservationists are running a campaign to save the mangroves." },
          { q: "The report gave a strong criticism of the plan.", answer: "The report made a strong criticism of the plan. / The report strongly criticised the plan." },
        ],
      },
    ],
  },

  listening: {
    title: "Documentary: the last stopover",
    context: "You will hear part of a nature documentary about a coastal wetland in northern Vietnam. The narrator speaks with Peter, a ranger, and Claire, a field biologist.",
    speakers: {
      Narrator: "female, British, documentary narrator, calm and formal",
      "Peter": "male, Vietnamese accent, reserve ranger in his forties, relaxed and informal",
      Claire: "female, Irish accent, field biologist, energetic",
    },
    script: [
      ["Narrator", "At first light, the mudflats at the mouth of the river look empty. But look more closely, and the shoreline is moving. Thousands of small wading birds are feeding at the water's edge, refuelling on a journey of more than eight thousand kilometres. This wetland is one of the most important stopping points on their route, and for one species in particular, it may be the difference between survival and extinction."],
      ["Peter", "When I started here, we'd count maybe four hundred of them every winter. Last year, we counted fewer than ninety. So yeah, they're in real trouble."],
      ["Narrator", "Peter has worked as a ranger at the reserve since 2010. He believes the birds face three main threats. The first is habitat loss. Over the past two decades, large areas of mudflat have been enclosed by sea walls and turned into shrimp ponds."],
      ["Peter", "The birds need soft mud to feed. Once you build a wall and fill it up with water, that's it. For them, it's gone."],
      ["Narrator", "The second threat is trapping. Fine nets, almost invisible, are stretched across the mudflats to catch birds for local restaurants. Poaching of this kind is illegal, but it is difficult to stop."],
      ["Peter", "Most of the guys putting up nets aren't criminals, you know. They're just trying to make a bit of extra money in the winter, when there isn't much fishing."],
      ["Narrator", "The third threat lies thousands of kilometres away, on the birds' breeding grounds in the Arctic, where a warming climate is changing the timing of the insects the chicks depend on. No ranger here can control that. But Claire, a field biologist who has studied the birds for six years, says local action still matters."],
      ["Claire", "People sometimes write off small sites like this one. They think, well, the real problem's climate change, so what's the point? But if the birds can't feed properly here, they won't have enough fat to reach the Arctic. So every site along the route counts. Lose one, and you've lost the whole chain."],
      ["Narrator", "Over the past three years, the reserve has tried a different approach. Instead of simply removing nets and fining the people who set them, rangers now pay former trappers to work as bird counters during the migration season."],
      ["Peter", "It was Claire's idea, actually. We've got twelve of them now. They know the mudflats better than anyone. They know exactly where the birds feed at every tide."],
      ["Narrator", "The reserve has also persuaded several shrimp farmers to leave a strip of mudflat outside their ponds unenclosed, in return for a small payment and a \"wetland-friendly\" label that allows them to sell their shrimp at a higher price."],
      ["Claire", "It's not a perfect solution. Some farmers dropped out after the first year. But for a species like this, every metre of mud makes a difference."],
      ["Narrator", "And the benefits for biodiversity go well beyond one species. Since the nets were removed, rangers have recorded more than forty other kinds of bird returning to the mudflats. Local schools now bring children to the reserve every spring to help with the counts."],
      ["Peter", "That's what gives me hope, honestly. When those kids grow up, they'll see these birds as something worth protecting, not something for dinner."],
      ["Narrator", "Whether it will be enough, nobody yet knows. But on these mudflats, at least, the numbers stopped falling last winter, for the first time in a decade."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C1 Advanced Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "What does Peter say about most of the people who set nets?", options: ["They are part of a criminal gang.", "They want extra income in a season with little fishing.", "They sell the birds to buyers abroad.", "They do not know that trapping is illegal."], answer: 1 },
          { q: "Why does Claire believe small sites are important?", options: ["Birds must feed well at each site to have enough energy for the journey.", "They are easier to protect than the Arctic breeding grounds.", "They attract more visitors than large reserves.", "They are where most birds spend the winter."], answer: 0 },
          { q: "What happened at the reserve last winter?", options: ["The number of birds rose sharply.", "Several shrimp farmers left the scheme.", "Bird numbers did not fall for the first time in ten years.", "The rangers stopped counting the birds."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "C1 Advanced Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "The birds' journey is more than [[8,000|eight thousand]] km long.",
          "Peter has been a ranger at the reserve since [[2010]].",
          "One threat is that mudflats are enclosed and turned into [[shrimp]] ponds.",
          "Another threat is a warming climate on the breeding grounds in the [[Arctic]].",
          "Former trappers are now paid to work as bird [[counters]].",
          "Farmers who leave a strip of mudflat receive a payment and a special [[label]].",
          "Since the nets were removed, more than [[40|forty]] other kinds of bird have been recorded.",
        ],
      },
    ],
  },

  pron: {
    title: "Connected speech",
    explain: [
      "In natural speech, words are not said one by one. A final consonant links to a following vowel: look_at → /lʊkət/, turned_into → /tɜːndɪntə/, fill_it_up → /fɪlɪtʌp/.",
      "Some sounds disappear. A /t/ or /d/ between two consonants is often lost: las(t) year, firs(t) light, nex(t) week, an(d) then. Some sounds change: ten birds → /tem bɜːdz/, that kind → /ðæk kaɪnd/.",
      "Some sounds are added between two vowels: a /w/ after oo-type vowels (go_(w)out, do_(w)it) and a /j/ after ee-type vowels (they_(j)are, see_(j)it). You do not need to copy every change, but you need to recognise them to follow fast speech.",
    ],
    drill: [
      "At first light, the mudflats look empty.",
      "Last year, we counted fewer than ninety.",
      "Once you build a wall and fill it up with water, that's it.",
      "They're just trying to make a bit of extra money.",
      "Lose one, and you've lost the whole chain.",
      "It's not a perfect solution.",
      "Go out and see it for yourself.",
    ],
    practice: [
      {
        kind: "choice",
        title: "What happens between the words?",
        instruction: "Say each phrase quickly. Choose what usually happens in natural speech.",
        items: [
          { q: "last year", options: ["the /t/ disappears", "a /w/ is added", "the /s/ disappears"], answer: 0 },
          { q: "fill it up", options: ["a /j/ is added", "the consonants link to the vowels", "the /l/ disappears"], answer: 1 },
          { q: "go out", options: ["the /g/ disappears", "a /j/ is added", "a /w/ is added"], answer: 2 },
          { q: "they are", options: ["a /j/ is added", "a /w/ is added", "the /ð/ disappears"], answer: 0 },
          { q: "next week", options: ["a /j/ is added", "the /t/ disappears", "the /k/ disappears"], answer: 1 },
          { q: "ten birds", options: ["/n/ changes to /m/", "/b/ disappears", "a /w/ is added"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C1 Advanced",
    part1: [
      "Are there many wild animals or birds in the area where you live?",
      "Have you ever visited a national park or a nature reserve?",
      "Did you learn much about nature when you were at school?",
      "Do you think people who live in cities care about wildlife?",
    ],
    pictures: [
      "Volunteers are planting mangrove seedlings in thick mud along a coastline at low tide.",
      "A wildlife ranger is checking a camera trap attached to a tree in a dense tropical forest.",
      "A family is looking at a rare bird in a zoo, reading an information board about the species.",
    ],
    longTurn: {
      task: "Your pictures show people involved in protecting wildlife. Look at two of the pictures.",
      question: "Why might the people be doing these things? How much difference might their efforts make?",
      partner: "Which of these activities would you most like to take part in? Why?",
    },
    collab: {
      task: "Here are some ways of protecting endangered animals and plants, and a question for you to discuss.",
      question: "How effective are these ways of protecting endangered animals and plants?",
      prompts: ["national parks", "banning the trade in wildlife", "breeding animals in zoos", "teaching children about nature", "paying farmers to protect land"],
      decide: "Which way should receive the most money?",
    },
    model: {
      band: "C1 Advanced: a strong answer (Grade A)",
      text:
        "I'll focus on the mangrove planting and the ranger. The volunteers are probably trying to restore a habitat that's been destroyed, perhaps for shrimp farms. Mangroves act as a kind of natural sea wall, so they're protecting the coastline as well as the birds and fish that live there. Their efforts could make a substantial difference, provided the seedlings survive, which apparently isn't always the case.\n\nThe ranger's work is quite different. Camera traps record which animals are still living in the forest, so he's gathering evidence rather than taking direct action. Without that kind of data, though, it's almost impossible to know which species are in danger, so in a sense his work is the foundation for everything else.\n\nIf I had to say which makes more difference, I'd probably say the volunteers, simply because they're physically bringing back a habitat. But to be honest, the two kinds of work depend on each other.",
    },
    part4: [
      "What are the main reasons why some animals are in danger of disappearing?",
      "Should governments spend money on protecting wildlife when there are other urgent problems to solve?",
      "Is it mainly the responsibility of individuals or of governments to protect the natural world?",
    ],
    phrases: [
      "restore a habitat that's been destroyed",
      "act as a kind of natural sea wall",
      "a substantial difference, provided …",
      "gathering evidence rather than taking direct action",
      "the two depend on each other",
      "We shouldn't write off …",
      "I'm inclined to agree.",
      "On reflection, I'd go for …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C1 Advanced Part 1 (essay)",
        task: 2,
        prompt:
          "Your class has attended a panel discussion on endangered species. You have made the notes below.\n\nWhich measures are most effective in protecting endangered species?",
        notes: ["creating protected areas", "banning the trade in wild animals", "educating the public"],
        opinions: [
          "A park on paper protects nothing without rangers.",
          "As long as people will pay for rare animals, someone will sell them.",
          "Children who love nature become adults who protect it.",
        ],
        instruction:
          "Write an essay discussing two of the measures in your notes. You should explain which measure you think is more effective, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
        target: "Write your essay in 220–260 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Formal register; habitat loss and trade", develop: [] },
          { role: "Measure 1", idea: "Protected areas", develop: ["tackle the biggest cause: habitat loss", "only if enforced: rangers, funding"] },
          { role: "Measure 2", idea: "Trade bans", develop: ["pangolins, ivory", "bans can push prices up"] },
          { role: "Which more effective", idea: "Protected areas", develop: ["no habitat, no species"] },
          { role: "Conclusion", idea: "Protected areas first, trade bans alongside", develop: [] },
        ],
        model:
          "The current rate of extinction is widely regarded as one of the most serious environmental problems of our time. Among the measures proposed to slow it, protected areas and bans on the wildlife trade are perhaps the most frequently discussed.\n\nProtected areas address what scientists consider the single greatest threat to wildlife: the loss of habitat. By setting aside forests, wetlands and coastlines where development is prohibited, governments can safeguard entire ecosystems rather than individual species. The weakness of this approach lies in enforcement. A national park that exists only on a map offers little protection if there are too few rangers to prevent illegal logging and hunting.\n\nTrade bans target a different threat. Species such as pangolins and elephants are hunted not for food but because their scales or tusks fetch high prices abroad, and international bans have helped to reduce this trade considerably. However, bans can have unintended consequences. When legal supply disappears, prices may rise, making illegal trading even more profitable for criminal networks.\n\nIn my judgement, protected areas are the more effective measure, for a simple reason: a species cannot survive without somewhere to live. Even if every form of trade were stopped tomorrow, animals would continue to disappear as their forests were cleared. Trade bans remain an important complement, particularly for the most heavily targeted species, but they can only succeed if there is still a habitat for those species to return to. Governments should therefore prioritise properly funded and properly guarded protected areas.",
        trap: "Keep the register formal throughout. \"Loads of animals are dying out\" in an essay that otherwise uses \"habitat loss\" and \"enforcement\" is a register slip that examiners notice.",
      },
      {
        label: "Writing 2 · C1 Advanced Part 2 (report)",
        task: 2,
        prompt:
          "You recently spent two weeks as a volunteer on a conservation project. The organisation that runs the project has asked you to write a report for future volunteers. In your report, you should describe the work you did, explain what you found most and least rewarding, and give advice to people who are thinking of volunteering.\n\nWrite your report.",
        target: "Write your answer in 220–260 words in an appropriate style.",
        plan: [
          { role: "Introduction", idea: "Purpose; the project", develop: ["sea turtle project, Côn Đảo"] },
          { role: "The work", idea: "What volunteers do", develop: ["night patrols, moving nests, beach clean-ups"] },
          { role: "Rewarding / less rewarding", idea: "Balance", develop: ["first hatchlings; repetitive cleaning, heat"] },
          { role: "Advice", idea: "Practical", develop: ["fitness, sleep pattern, expectations"] },
        ],
        model:
          "Report for future volunteers: sea turtle project, Côn Đảo\n\nIntroduction\nThe purpose of this report is to give prospective volunteers a realistic picture of the sea turtle conservation project, based on the two weeks I spent there in June.\n\nThe work\nVolunteers' main responsibility is to patrol the nesting beaches at night, recording each turtle that comes ashore to lay eggs. Where nests are at risk from high tides, volunteers help rangers to move the eggs to a protected hatchery. Daytime duties include maintaining the hatchery and collecting plastic from the beaches.\n\nThe most and least rewarding aspects\nWithout doubt, the highlight of my stay was watching the first hatchlings make their way to the sea, an experience that made every sleepless night worthwhile. Working alongside the rangers was also extremely rewarding, as they shared a great deal of knowledge about the islands' wildlife. By contrast, the beach cleaning could feel repetitive, particularly in the midday heat, and it was occasionally discouraging to see new rubbish arrive on every tide.\n\nAdvice\nAnyone considering the project should be aware that it is physically demanding. Patrols involve walking several kilometres on soft sand, often until three in the morning, so a reasonable level of fitness is essential. It is also advisable to adjust your sleeping pattern before arriving. Finally, volunteers should not expect to see turtles every night; patience is very much part of the job.\n\nConclusion\nDespite its challenges, I would strongly recommend the project to anyone with a genuine interest in conservation.",
      },
    ],
  },

  study: {
    grammar: [
      ["verb + noun collocation", "the resources available to tackle these threats", "tackle / address a threat; learn verbs and nouns as pairs"],
      ["adverb + adjective collocation", "A species that is critically endangered", "critically endangered, deeply troubling, notoriously difficult"],
      ["formal verb + precise adverb", "illegal cutting has declined sharply", "formal alternative to went down a lot"],
      ["formal noun phrase", "the abandonment of species", "a noun instead of a verb (they abandon species) in formal writing"],
    ],
    vocab: [
      ["extinction", "when a species no longer exists"],
      ["habitat", "the natural home of a plant or animal"],
      ["disproportionate", "too large compared with something else"],
      ["prospect", "the possibility that something will happen"],
      ["write off", "decide that something is a failure"],
      ["transparent", "open and clear about how decisions are made"],
    ],
    phrases: [
      "face an equally serious threat of extinction",
      "attract a disproportionate share",
      "little prospect of success",
      "left to its fate",
      "raises the funds and awareness",
      "a genuine say",
      "long-term commitment",
      "strike a balance between",
    ],
    sentences: [
      "None of these approaches offers a complete answer",
      "A species that has taken millions of years to evolve can be lost within a single generation",
      "The weakness of this approach lies in enforcement.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "Plastic in the ocean [[poses]] a serious threat to sea turtles.",
        "This rare monkey is critically [[endangered]], with fewer than a hundred animals left.",
        "The number of wild tigers has [[declined|decreased|fallen]] sharply over the past century.",
        "Many species now [[face]] extinction because their forests have been cleared.",
        "The campaign aims to raise [[awareness]] of the illegal wildlife trade.",
        "Local people should have a genuine [[say]] in how the reserve is managed.",
      ],
    },
  ],

  vnTip:
    "Đừng học từ đơn lẻ, hãy học cả cụm: pose a threat, face extinction, raise awareness, take drastic action. Người Việt hay dịch từng chữ (\"make a research\", \"do an effort\") nên sai kết hợp từ. Khi viết bài luận hoặc báo cáo, gạch chân mọi cụm \"go down\", \"a lot of\", \"get rid of\" và thay bằng từ trang trọng hơn. Khi nghe, chú ý âm nối: \"last year\" thường nghe như \"las' year\".",
};
