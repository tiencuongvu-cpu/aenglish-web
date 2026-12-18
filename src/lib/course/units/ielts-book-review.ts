/**
 * Academic IELTS courses: section E of each review and of the end-of-course test, on the units of the
 * Academic IELTS Grammar and Vocabulary books set for self-study (src/lib/course/ielts-language.ts):
 * R1 = the Starter unit, Units 1–6 and the Review 1 book units; R2 = Units 7–12 and the Review 2 book units;
 * T = the whole course. Each question names, in brackets, the book unit it tests, so students know what to re-read.
 * Original material.
 */
import type { Exercise } from "../types";

const E = (title: string, items: { q: string; options: string[]; answer: number }[]): Exercise => ({
  kind: "choice",
  title: `E. Grammar and Vocabulary books: ${title}`,
  instruction: "These questions test the units of the Grammar and Vocabulary books you studied at home. Choose the best answer, A, B or C.",
  items,
});

export const BOOK_REVIEW: Record<string, Exercise[]> = {
  "I5-R1": [
    E("Starter unit to Unit 6", [
      { q: "Which is a complete sentence? (G-26)", options: ["Because many students now study online.", "Many students now study online.", "Many students who now study online."], answer: 1 },
      { q: "Choose the correct punctuation. (G-50)", options: ["Prices rose, sales fell.", "Prices rose; sales fell.", "Prices rose sales fell."], answer: 1 },
      { q: "Since 2015, the number of international students ___ steadily. (G-06)", options: ["rose", "has risen", "is rising"], answer: 1 },
      { q: "Choose the correct sentence. (G-02)", options: ["Research shows that the exercise improves the memory.", "A research shows that exercise improves memory.", "Research shows that exercise improves memory."], answer: 2 },
      { q: "The library, ___ opened in 2010, now has 50,000 visitors a year. (G-32)", options: ["which", "that", "who"], answer: 0 },
      { q: "The government introduced a new tax. ___ led to higher prices. (G-05)", options: ["It", "This", "These"], answer: 1 },
      { q: "Choose the correct dependent preposition: the impact ___ young people. (V-06)", options: ["on", "to", "for"], answer: 0 },
      { q: "Which is the most precise and formal verb? 'Cities need to ___ better public transport.' (V-08)", options: ["get", "make", "provide"], answer: 2 },
    ]),
  ],
  "I5-R2": [
    E("Units 7 to 12", [
      { q: "About a quarter of the students ___ living with their parents. (G-11)", options: ["is", "are", "was"], answer: 1 },
      { q: "If tourists ___ more about local customs, there would be fewer problems. (G-36)", options: ["know", "knew", "had known"], answer: 1 },
      { q: "___ energy prices rose, demand for solar panels increased. (G-34)", options: ["Despite", "Because of", "As"], answer: 2 },
      { q: "___ the high cost, many families still travel abroad every year. (G-16)", options: ["Although", "Despite", "However"], answer: 1 },
      { q: "It is often argued ___ social media spreads false news more quickly than newspapers. (G-38)", options: ["that", "what", "whether"], answer: 0 },
      { q: "Choose the best noun phrase for a map description. (G-17)", options: ["a car park new big", "a new car park to the north of the library", "a car park which is new, near the library north"], answer: 1 },
      { q: "Choose the most precise adjective: 'The change had a ___ effect on traffic.' (V-09)", options: ["big", "very big", "significant"], answer: 2 },
      { q: "Which sentence paraphrases 'Governments should spend more on public transport'? (V-13)", options: ["Increased government spending on public transport is needed.", "Governments should spend more money on public transport.", "Public transport should spend more on governments."], answer: 0 },
    ]),
  ],
  "I5-T": [
    E("the whole course", [
      { q: "Which is a compound-complex sentence? (G-29)", options: ["Prices rose and sales fell.", "Although prices rose, sales fell, and many shops closed.", "Prices rose because demand was high."], answer: 1 },
      { q: "Choose the correct sentence. (G-50)", options: ["The data is clear, crime fell.", "The data is clear: crime fell.", "The data is clear crime fell."], answer: 1 },
      { q: "In the diagram, the paper ___ into small pieces before it is washed. (G-09)", options: ["cuts", "is cut", "has cut"], answer: 1 },
      { q: "The number of visitors is expected ___ by 2030. (G-08)", options: ["doubling", "to double", "double"], answer: 1 },
      { q: "In 2020, cars accounted for twice ___ journeys as buses. (G-41)", options: ["as many", "as much", "more"], answer: 0 },
      { q: "Choose the correct collocation. (V-05)", options: ["make a research", "do research", "take research"], answer: 1 },
      { q: "Which word belongs to a formal Task 2 essay? (V-07)", options: ["kids", "children", "youngsters like us"], answer: 1 },
      { q: "Choose the best phrase to give your view in Task 2. (V-24)", options: ["I personally think in my opinion", "I would argue that", "Me, I think that"], answer: 1 },
    ]),
  ],
  "I7-R1": [
    E("Starter unit to Unit 6", [
      { q: "Choose the sentence with the clearest structure for Task 2. (G-28)", options: ["Cities that invest in parks, residents are healthier.", "Residents of cities that invest in parks tend to be healthier.", "Cities invest in parks, residents healthier."], answer: 1 },
      { q: "Choose the verb pattern. 'Many governments have decided ___ the retirement age.' (G-10)", options: ["raising", "to raise", "raise"], answer: 1 },
      { q: "The rise in water prices, along with longer droughts, ___ farmers to change crops. (G-11)", options: ["have forced", "has forced", "are forcing"], answer: 1 },
      { q: "Choose the sentence with parallel structure. (G-45)", options: ["The scheme aims to cut costs, improving safety and to reduce waste.", "The scheme aims to cut costs, improve safety and reduce waste.", "The scheme aims cutting costs, to improve safety and reducing waste."], answer: 1 },
      { q: "___ in 1998, the tower now houses over 400 older residents. (G-22)", options: ["Building", "Built", "Having building"], answer: 1 },
      { q: "Choose the correct collocation. (V-05)", options: ["pose a threat", "make a threat to", "do a threat"], answer: 0 },
      { q: "Choose the correct dependent preposition: 'Young people are increasingly reliant ___ their phones.' (V-06)", options: ["of", "on", "to"], answer: 1 },
      { q: "Which hedges the claim appropriately? (V-10)", options: ["Advertising always changes behaviour.", "Advertising tends to change behaviour.", "Advertising may perhaps possibly change behaviour."], answer: 1 },
    ]),
  ],
  "I7-R2": [
    E("Units 7 to 12", [
      { q: "Rarely ___ such a rapid change in consumer habits. (G-43)", options: ["we have seen", "have we seen", "we saw"], answer: 1 },
      { q: "Choose the linking adverbial with the right punctuation. (G-54)", options: ["Tuition is free. However many students still work.", "Tuition is free; however, many students still work.", "Tuition is free, however many students still work."], answer: 1 },
      { q: "The question is ___ automation will create more jobs than it destroys. (G-38)", options: ["that", "whether", "what"], answer: 1 },
      { q: "The city, ___ history goes back a thousand years, attracts millions of visitors. (G-33)", options: ["which", "whose", "its"], answer: 1 },
      { q: "By 2040, the number of workers over 60 ___ by a third. (G-07)", options: ["will have grown", "will grow up", "has grown"], answer: 0 },
      { q: "Choose the most precise verb: 'The report ___ three causes of the decline.' (V-08)", options: ["gets", "identifies", "does"], answer: 1 },
      { q: "Choose the abstract noun that fits: 'Public ___ of the policy fell sharply.' (V-11)", options: ["approve", "approval", "approving"], answer: 1 },
      { q: "Which word fits best? 'Online news is ___ more popular than print among young adults.' (V-09)", options: ["very", "considerably", "hugely big"], answer: 1 },
    ]),
  ],
  "I7-T": [
    E("the whole course", [
      { q: "Which sentence has no error? (G-50)", options: ["Many experts agree, the policy has failed.", "Many experts agree that the policy has failed.", "Many experts agree the policy failed it."], answer: 1 },
      { q: "___ is regular practice that makes the difference. (G-42)", options: ["It", "What", "There"], answer: 0 },
      { q: "If farmers had been warned earlier, they ___ fewer crops now. (G-36)", options: ["would lose", "would have lost", "had lost"], answer: 0 },
      { q: "The ___ of new roads has done little to reduce congestion. (G-18)", options: ["construct", "construction", "constructive"], answer: 1 },
      { q: "Choose the correct phrase for data. (G-14)", options: ["rose to 40% in 2020", "rose at 40% in 2020", "rose in 40% at 2020"], answer: 0 },
      { q: "Choose the correct collocation for Task 2. (V-25)", options: ["Admittedly, … Nevertheless, …", "Admitted, … Never the less, …", "To admit, … But nevertheless, …"], answer: 0 },
      { q: "Which is the best paraphrase of 'many people'? (V-12)", options: ["a large number of people", "a large amount of people", "a lot people"], answer: 0 },
      { q: "Choose the word that fits the register of an academic essay. (V-07)", options: ["loads of", "a great deal of", "tons of"], answer: 1 },
    ]),
  ],
  "I8-R1": [
    E("Starter unit to Unit 6", [
      { q: "Which sentence shows full control of a long noun phrase? (G-17)", options: ["The rapid growth of cities in coastal regions has increased flood risk.", "The rapid growth of cities in coastal regions have increased flood risk.", "The cities rapid growth in coastal regions has increased flood risk."], answer: 0 },
      { q: "Choose the parallel structure. (G-45)", options: ["not only to save money but also protecting the climate", "not only to save money but also to protect the climate", "not only saving money but also to protect the climate"], answer: 1 },
      { q: "Not until the data were published ___ the scale of the problem. (G-43)", options: ["the public understood", "did the public understand", "the public did understand"], answer: 1 },
      { q: "Choose the best stance for a Band 9 essay. (G-57)", options: ["This is certainly the only solution.", "This is arguably the most practical solution, at least in the short term.", "This could maybe be a solution, possibly."], answer: 1 },
      { q: "Choose the variety that improves the paragraph. (G-58)", options: ["three short simple sentences in a row", "a complex sentence followed by a short simple sentence for emphasis", "one sentence of 90 words"], answer: 1 },
      { q: "Choose the precise verb. 'Higher fuel taxes would ___ people to use public transport.' (V-08)", options: ["make", "get", "encourage"], answer: 2 },
      { q: "Choose the abstract noun. 'There is growing ___ that the policy has failed.' (V-11)", options: ["recognise", "recognition", "recognised"], answer: 1 },
      { q: "Which synonym really matches 'reduce' in 'reduce emissions'? (V-12)", options: ["cut", "shrink", "minimise down"], answer: 0 },
    ]),
  ],
  "I8-R2": [
    E("Units 7 to 12", [
      { q: "Were it not for public funding, many museums ___ . (G-37)", options: ["would close", "will close", "had closed"], answer: 0 },
      { q: "Choose the sentence that puts new information at the end. (G-44)", options: ["A 40% rise was recorded by the survey.", "The survey recorded a 40% rise.", "There was by the survey a 40% rise recorded."], answer: 1 },
      { q: "Choose the correct appositive. (G-24)", options: ["Hội An, a UNESCO World Heritage Site, receives millions of visitors.", "Hội An a UNESCO World Heritage Site receives millions of visitors.", "Hội An, which a UNESCO World Heritage Site, receives millions of visitors."], answer: 0 },
      { q: "Choose the correct punctuation. (G-47)", options: ["Three factors matter: cost, access and quality.", "Three factors matter; cost, access and quality.", "Three factors matter, cost; access and quality."], answer: 0 },
      { q: "Choose the substitution that avoids repetition. 'Some cities have cut car use; others have not ___.' (G-55)", options: ["cut it", "done so", "made it"], answer: 1 },
      { q: "Choose the most natural phrase for an essay. (V-63)", options: ["It is a double-edged sword.", "It has clear benefits as well as real costs.", "It is raining cats and dogs for the economy."], answer: 1 },
      { q: "Choose the paraphrase with a change of word class. (V-13)", options: ["'Prices increased' → 'There was an increase in prices.'", "'Prices increased' → 'Prices went up.'", "'Prices increased' → 'Prices increased a lot.'"], answer: 0 },
      { q: "Choose the precise degree word. 'Solar costs fell ___ , from $1.00 to $0.98.' (G-41)", options: ["dramatically", "marginally", "considerably"], answer: 1 },
    ]),
  ],
  "I8-T": [
    E("the whole course", [
      { q: "Which sentence has a dangling modifier? (G-52)", options: ["Walking to work, I noticed the new cycle lane.", "Walking to work, the new cycle lane was noticed.", "While I was walking to work, I noticed the new cycle lane."], answer: 1 },
      { q: "Choose the sentence with no slip. (G-53)", options: ["The number of graduates has increased significantly.", "The number of graduate have increased significantly.", "The numbers of graduates has increase significantly."], answer: 0 },
      { q: "Only when the costs are shared fairly ___ support the policy. (G-43)", options: ["the public will", "will the public", "the public would"], answer: 1 },
      { q: "Choose the clearest reduced relative clause. (G-33)", options: ["The bridge, opened in 2019, carries 20,000 vehicles a day.", "The bridge, which opened in 2019, it carries 20,000 vehicles a day.", "The bridge opening in 2019 carries 20,000 vehicles a day which."], answer: 0 },
      { q: "Choose the correct dash use. (G-48)", options: ["One group — the over-75s — grew fastest.", "One group — the over-75s, grew fastest.", "One group, the over-75s — grew fastest."], answer: 0 },
      { q: "Which phrase hedges at expert level? (V-10)", options: ["It is beyond doubt that", "The evidence points, albeit tentatively, to", "Everybody knows that"], answer: 1 },
      { q: "Choose the attested collocation. (V-05)", options: ["a heavy debate", "a heated debate", "a hot debate"], answer: 1 },
      { q: "Choose the precise word: 'The policy had a ___ effect on rural incomes.' (V-09)", options: ["negligible", "very small little", "tiny small"], answer: 0 },
    ]),
  ],
};
