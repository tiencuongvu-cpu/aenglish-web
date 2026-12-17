/** C1 Unit 7, "Saving species". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C1_07: CourseUnit = {
  level: "C1",
  no: 7,
  code: "C1-07",
  title: "Saving species",
  theme: "Conservation",
  topic: "nature",
  ielts: "Writing Task 2: causes and solutions",
  goals: [
    "follow a long article about conservation choices and complete a summary with words from the text",
    "choose strong collocations and the right register: formal for essays, informal for conversation",
    "follow a nature documentary that mixes formal narration with informal interviews",
    "hear and use connected speech: linking, lost sounds and extra sounds between words",
    "talk about a natural place that should be protected, using precise collocations",
    "describe trends in a line graph, and write a causes-and-solutions essay in a formal register",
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
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "According to paragraph B, why do some animals receive more money than others?", options: ["They are closer to extinction.", "The public finds them more appealing.", "Scientists consider them more important."], answer: 1 },
          { q: "The term \"conservation triage\" was originally used in", options: ["economics.", "forestry.", "emergency medicine."], answer: 2 },
          { q: "What did the rangers in the limestone forest reserve find?", options: ["Their patrols also protected many other species.", "The rare monkey had left the reserve.", "Local people were collecting the monkey for medicine."], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Most experts believe that human activity is the main reason species are disappearing.", answer: "TRUE" },
          { q: "Conservation triage ranks species according to a single factor: the cost of protecting them.", answer: "FALSE" },
          { q: "Some species that were thought to be beyond saving have later recovered.", answer: "TRUE" },
          { q: "Early protected areas were usually created with the agreement of local communities.", answer: "FALSE" },
          { q: "The mangrove payment scheme in the Mekong Delta has been copied in other provinces.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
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
      { wrong: "The number of tigers went down a lot in the last century.", right: "The number of tigers declined sharply in the last century.", why: "In a Task 2 essay or a report, use the formal verb and a precise adverb instead of a phrasal verb and a lot." },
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
    context: "You will hear part of a nature documentary about a coastal wetland in northern Vietnam. The narrator speaks with Hùng, a ranger, and Claire, a field biologist.",
    speakers: {
      Narrator: "female, British, documentary narrator, calm and formal",
      "Hùng": "male, Vietnamese accent, reserve ranger in his forties, relaxed and informal",
      Claire: "female, Irish accent, field biologist, energetic",
    },
    script: [
      ["Narrator", "At first light, the mudflats at the mouth of the river look empty. But look more closely, and the shoreline is moving. Thousands of small wading birds are feeding at the water's edge, refuelling on a journey of more than eight thousand kilometres. This wetland is one of the most important stopping points on their route, and for one species in particular, it may be the difference between survival and extinction."],
      ["Hùng", "When I started here, we'd count maybe four hundred of them every winter. Last year, we counted fewer than ninety. So yeah, they're in real trouble."],
      ["Narrator", "Hùng has worked as a ranger at the reserve since 2010. He believes the birds face three main threats. The first is habitat loss. Over the past two decades, large areas of mudflat have been enclosed by sea walls and turned into shrimp ponds."],
      ["Hùng", "The birds need soft mud to feed. Once you build a wall and fill it up with water, that's it. For them, it's gone."],
      ["Narrator", "The second threat is trapping. Fine nets, almost invisible, are stretched across the mudflats to catch birds for local restaurants. Poaching of this kind is illegal, but it is difficult to stop."],
      ["Hùng", "Most of the guys putting up nets aren't criminals, you know. They're just trying to make a bit of extra money in the winter, when there isn't much fishing."],
      ["Narrator", "The third threat lies thousands of kilometres away, on the birds' breeding grounds in the Arctic, where a warming climate is changing the timing of the insects the chicks depend on. No ranger here can control that. But Claire, a field biologist who has studied the birds for six years, says local action still matters."],
      ["Claire", "People sometimes write off small sites like this one. They think, well, the real problem's climate change, so what's the point? But if the birds can't feed properly here, they won't have enough fat to reach the Arctic. So every site along the route counts. Lose one, and you've lost the whole chain."],
      ["Narrator", "Over the past three years, the reserve has tried a different approach. Instead of simply removing nets and fining the people who set them, rangers now pay former trappers to work as bird counters during the migration season."],
      ["Hùng", "It was Claire's idea, actually. We've got twelve of them now. They know the mudflats better than anyone. They know exactly where the birds feed at every tide."],
      ["Narrator", "The reserve has also persuaded several shrimp farmers to leave a strip of mudflat outside their ponds unenclosed, in return for a small payment and a \"wetland-friendly\" label that allows them to sell their shrimp at a higher price."],
      ["Claire", "It's not a perfect solution. Some farmers dropped out after the first year. But for a species like this, every metre of mud makes a difference."],
      ["Narrator", "And the benefits for biodiversity go well beyond one species. Since the nets were removed, rangers have recorded more than forty other kinds of bird returning to the mudflats. Local schools now bring children to the reserve every spring to help with the counts."],
      ["Hùng", "That's what gives me hope, honestly. When those kids grow up, they'll see these birds as something worth protecting, not something for dinner."],
      ["Narrator", "Whether it will be enough, nobody yet knows. But on these mudflats, at least, the numbers stopped falling last winter, for the first time in a decade."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "What does Hùng say about most of the people who set nets?", options: ["They are part of a criminal gang.", "They want extra income in a season with little fishing.", "They sell the birds to buyers abroad."], answer: 1 },
          { q: "Why does Claire believe small sites are important?", options: ["Birds must feed well at each site to have enough energy for the journey.", "They are easier to protect than the Arctic breeding grounds.", "They attract more visitors than large reserves."], answer: 0 },
          { q: "What happened at the reserve last winter?", options: ["The number of birds rose sharply.", "Several shrimp farmers left the scheme.", "Bird numbers did not fall for the first time in ten years."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Length of the birds' journey: more than [[8,000|eight thousand]] km",
          "Hùng has been a ranger at the reserve since [[2010]]",
          "Threat 1: mudflats enclosed and turned into [[shrimp]] ponds",
          "Threat 3: a warming climate on the breeding grounds in the [[Arctic]]",
          "New approach: former trappers paid to work as bird [[counters]]",
          "Farmers who leave a strip of mudflat receive a payment and a special [[label]]",
          "Since the nets were removed: more than [[40|forty]] other kinds of bird recorded",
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
    part1: [
      "Are there many wild animals or birds in the area where you live?",
      "Have you ever visited a national park or a nature reserve?",
      "Did you learn much about nature when you were at school?",
      "Do you think people who live in cities care about wildlife?",
    ],
    card: {
      cue: "Describe a natural place that you think should be protected.",
      points: ["where it is", "what it is like", "what threatens it"],
      explain: "and explain why you think it should be protected.",
    },
    notes: [
      "mangroves near grandparents' village, Cà Mau",
      "childhood: boat trips, crabs, birds, monkeys",
      "threats: shrimp farms, cutting for firewood",
      "now: fewer birds; coast washing away",
      "why: protects coast and livelihoods; can't bring it back",
    ],
    model: {
      band: "around Band 8",
      text:
        "The place I'd like to talk about is a stretch of mangrove forest near my grandparents' village in Cà Mau, right at the southern tip of the country.\n\nWhen I was a kid, I spent most of my summer holidays there, and my grandfather used to take me out on his little boat through the channels between the trees. It's a very special kind of environment, because it's half land and half sea. At low tide, the mud is covered in crabs, and if you're quiet, you can see herons standing completely still, waiting for fish. Occasionally we'd even spot monkeys in the branches.\n\nUnfortunately, the forest has been under threat for quite a long time. The biggest problem, as far as I know, is shrimp farming. Shrimp are very profitable, so over the years a lot of the mangroves were cleared to make ponds. Some people also cut the trees for firewood. When I went back last year, I was genuinely shocked by how much smaller the forest was, and there seemed to be far fewer birds.\n\nThe reason I think it really should be protected isn't only about the wildlife, although that matters a lot to me. Mangroves act as a kind of natural wall against storms and rising sea levels, so in a sense they protect the whole community. My grandparents have already watched part of the coastline being washed away. What worries me most is that once a forest like that has gone, you can't simply bring it back. So I think the government and local people need to strike a balance between earning a living and keeping the forest alive, before it's too late.",
    },
    part3: [
      "What are the main reasons why some animals are in danger of disappearing?",
      "Should governments spend money on protecting wildlife when there are other urgent problems to solve?",
      "Is it mainly the responsibility of individuals or of governments to protect the natural world?",
    ],
    phrases: [
      "… has been under threat for …",
      "The biggest problem, as far as I know, is …",
      "I was genuinely shocked by how …",
      "What worries me most is that …",
      "… act as a kind of natural …",
      "strike a balance between … and …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (line graph)",
        task: 1,
        prompt:
          "The graph shows the number of birds in three groups counted each winter at a coastal wetland in Vietnam between 1995 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Birds counted each winter at a coastal wetland, 1995–2025 (practice data)",
          head: ["Bird group", "1995", "2005", "2015", "2025"],
          rows: [
            ["Wading birds", "12,000", "9,500", "5,800", "4,100"],
            ["Ducks", "3,200", "3,600", "4,400", "5,000"],
            ["Herons and egrets", "2,000", "2,100", "2,000", "3,500"],
          ],
        },
        target: "170–200 words (the test asks for at least 150)",
        plan: [
          { role: "Intro", idea: "Paraphrase the graph", develop: ["shows the number → shows how many birds from three groups were counted …"] },
          { role: "Overview", idea: "Main trends", develop: ["wading birds: largest group for most of the period, but a dramatic fall", "ducks rose steadily and overtook them; herons and egrets rose only at the end"] },
          { role: "Body 1", idea: "Wading birds", develop: ["12,000 → 9,500 → 5,800 → 4,100", "about a third of the 1995 total"] },
          { role: "Body 2", idea: "Ducks; herons and egrets", develop: ["ducks 3,200 → 3,600 → 4,400 → 5,000, overtook waders", "herons and egrets flat at about 2,000, then 3,500"] },
        ],
        model:
          "The line graph shows how many birds from three groups were counted each winter at a coastal wetland in Vietnam between 1995 and 2025.\n\nOverall, wading birds were by far the most numerous group for most of the period, but their numbers declined dramatically, and by 2025 they had been overtaken by ducks. Ducks increased steadily throughout, while herons and egrets rose only in the final decade.\n\nIn 1995, around 12,000 wading birds were recorded, almost four times as many as ducks. This figure fell steadily to 9,500 in 2005 before dropping more steeply to 5,800 in 2015. By 2025, only 4,100 wading birds were counted, roughly a third of the original total.\n\nDucks, by contrast, showed a gradual but consistent increase, rising from 3,200 in 1995 to 3,600 in 2005 and 4,400 in 2015. They reached 5,000 in 2025, outnumbering wading birds for the first time. Herons and egrets remained almost unchanged at around 2,000 for twenty years, before rising sharply to 3,500 by the end of the period.",
        trap: "Choose verbs and adverbs that match the size of the change: \"fell steadily\" for 12,000 to 9,500, \"dropped more steeply\" for 9,500 to 5,800. Do not call a change of 100 birds (2,000 to 2,100) a rise; it is \"almost unchanged\".",
      },
      {
        label: "Writing 2 · IELTS Task 2 (causes and solutions)",
        task: 2,
        prompt:
          "Many species of animals and plants are now in danger of disappearing. What are the main causes of this problem, and what measures could be taken to solve it? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "270–320 words (the test asks for at least 250)",
        plan: [
          { role: "Introduction", idea: "Paraphrase; say what the essay will do", develop: ["examine the causes and suggest measures"] },
          { role: "Body 1", idea: "Causes", develop: ["habitat destruction: farming, housing, aquaculture", "illegal wildlife trade; climate change makes both worse"] },
          { role: "Body 2", idea: "Solutions", develop: ["enforce protected areas", "communities benefit: pay residents, employ former hunters", "cut demand: campaigns + penalties for buyers"] },
          { role: "Conclusion", idea: "Summarise causes and the best combination of measures", develop: ["no single measure; a combination"] },
        ],
        model:
          "Across the world, a growing number of animal and plant species are being pushed towards extinction. This essay will examine the main causes of this decline and suggest measures that governments and individuals could take to address it.\n\nThe most significant cause is undoubtedly the destruction of natural habitats. As populations grow, forests are cleared for agriculture, wetlands are drained for housing and coastlines are enclosed for fish and shrimp farming, leaving wildlife with nowhere to feed or breed. A second major factor is the illegal wildlife trade, which continues to flourish because the demand for rare animals, whether as pets, food or ingredients in traditional remedies, makes poaching highly profitable. Climate change compounds both problems, as rising temperatures force species to move into areas that may already be occupied or degraded.\n\nTackling these problems requires action on several levels. Firstly, governments should expand protected areas and, crucially, enforce the laws that apply within them, since a reserve that exists only on paper offers no real protection. Secondly, conservation is far more likely to succeed when local communities benefit from it. Schemes that pay residents to protect forests or employ former hunters as rangers give people a financial stake in the survival of wildlife rather than its destruction. Finally, reducing demand is as important as reducing supply. Sustained public awareness campaigns, combined with heavy penalties for buyers as well as sellers, could make the trade in endangered species both socially unacceptable and economically unattractive.\n\nIn conclusion, the loss of species is driven chiefly by habitat destruction and illegal trade, both intensified by a changing climate. While no single measure will reverse this trend, a combination of well-enforced protected areas, community involvement and efforts to cut demand offers the most realistic prospect of success.",
        trap: "A causes-and-solutions essay must answer both questions. Link each solution to a cause you have explained, and keep a formal register throughout: \"habitat destruction\", not \"people cutting down too many trees\".",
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
      "Tackling these problems requires action on several levels.",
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
    "Đừng học từ đơn lẻ, hãy học cả cụm: pose a threat, face extinction, raise awareness, take drastic action. Người Việt hay dịch từng chữ (\"make a research\", \"do an effort\") nên sai kết hợp từ. Khi viết Task 2, gạch chân mọi cụm \"go down\", \"a lot of\", \"get rid of\" và thay bằng từ trang trọng hơn. Khi nghe, chú ý âm nối: \"last year\" thường nghe như \"las' year\".",
};
