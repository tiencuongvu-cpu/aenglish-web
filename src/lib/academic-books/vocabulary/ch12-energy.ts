/** Vocabulary book, Chapter 12: Energy and resources. */
import type { LangChapterBody } from "../types";

export const ENERGY: LangChapterBody = {
  kicker: "Part D · Topic vocabulary",
  intro: [
    "Energy appears in Task 1 charts (electricity by source, energy use per person) and in Task 2 questions about nuclear power, electric cars and climate. Resources (water, food, land) appear in charts of water use and in essays about hunger and waste. This topic rewards precise, technical-sounding words used correctly: the energy mix, renewables, supply and demand, yields.",
    "V-36 covers energy sources, supply and efficiency. V-37 covers water, food and materials. Speaking questions on this topic are usually about saving energy or electricity at home; the spoken forms are included in each unit.",
  ],
  covers: [
    "Energy sources: fossil fuels, renewables, nuclear power, the energy mix.",
    "Supply and demand: a steady supply, meet demand, a backup, storage.",
    "Electric cars: charging points, batteries, exhaust fumes, lower emissions.",
    "Water and food: agriculture, domestic use, yields, a staple food, food waste, hunger.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-06", "T1-24", "T1-25"] },
    { label: "Writing Task 2", codes: ["T2-13", "T2-54", "T2-55"] },
  ],
  units: [
    {
      code: "V-36",
      title: "Energy: sources, supply and efficiency",
      kicker: "Writing Tasks 1 and 2 · Energy",
      topic: "Energy",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Sort these into two groups: **coal · solar · gas · wind · oil · hydropower**." },
            { k: "p", text: "Fossil fuels: coal, gas, oil. Renewable sources (renewables): solar, wind, hydropower. Nuclear power is in neither group: it is low-carbon but not renewable." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "words",
              rows: [
                ["fossil fuels", "noun", "coal, oil and gas", "Over the next decade, all of the [[fossil fuels]] grew."],
                ["renewables", "noun", "energy from sources that do not run out", "[[renewables]] rose from a negligible share"],
                ["the energy mix", "noun", "the combination of sources a country uses", "a complete reversal in the country's [[energy mix]]"],
                ["generate", "verb", "produce electricity", "renewables [[generated]] 20 TWh more than coal"],
                ["supply", "noun / verb", "the amount available; provide", "a large and steady [[supply]] of electricity"],
                ["meet demand", "phrase", "provide as much as people need", "far more likely to [[meet]] growing [[demand]]"],
                ["storage", "noun", "keeping energy to use later", "renewables, [[storage]] and some nuclear power"],
                ["emit", "verb", "send out gas or heat", "it [[emits]] almost no carbon dioxide"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T1-06",
                  where: "A",
                  quote: "Overall, the period saw a complete reversal in the country's energy mix: coal went from being the main source of electricity to the least important, while renewables rose from a negligible share to become the largest.",
                  mark: ["a complete reversal in the country's energy mix", "a negligible share"],
                },
                {
                  code: "T2-13",
                  where: "A",
                  quote: "A nuclear power station produces a large and steady supply of electricity day and night, whatever the weather, and it emits almost no carbon dioxide while doing so.",
                  mark: ["a large and steady supply of electricity", "emits almost no carbon dioxide"],
                },
                {
                  code: "T2-13",
                  where: "B",
                  quote: "In practice, countries that have invested heavily in renewables still keep coal or gas plants running as a backup, which undermines the aim of cutting emissions.",
                  mark: ["invested heavily in renewables", "as a backup", "cutting emissions"],
                },
                {
                  code: "T2-55",
                  where: "A",
                  quote: "Battery prices have fallen sharply over the past decade, charging networks are expanding rapidly, and researchers are developing batteries that use fewer rare materials and can be recycled.",
                  mark: ["charging networks"],
                },
                {
                  code: "T2-55",
                  where: "A",
                  quote: "Electric cars produce no exhaust fumes, so as they replace petrol vehicles, the air in busy city streets becomes significantly cleaner.",
                  mark: ["exhaust fumes"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "colloc",
          title: "Collocations",
          body: [
            {
              k: "colloc",
              items: [
                { before: ["generate", "produce", "consume"], word: "electricity", after: ["from coal", "from renewable sources"] },
                { before: ["meet", "reduce", "growing"], word: "demand", after: ["for energy"] },
                { before: ["cut", "reduce"], word: "emissions", after: [] },
                { before: ["a steady", "a reliable", "a constant"], word: "supply", after: ["of electricity"] },
                { before: ["energy", "fuel"], word: "efficiency", after: [] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "idiom",
          title: "Written to spoken: say it naturally",
          body: [
            {
              k: "register",
              head: ["In writing", "In the Speaking test"],
              rows: [
                ["reduce household energy consumption", "use less electricity at home"],
                ["energy-efficient appliances", "appliances that don't use much power"],
                ["the supply could not meet demand", "there were power cuts"],
                ["renewable sources", "solar panels and wind turbines"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["renewable energies", "renewable energy / renewables", "energy is usually uncountable."],
                ["Nuclear is a renewable source.", "Nuclear power is a low-carbon source.", "Nuclear fuel is not renewable."],
                ["make electricity from the wind", "generate electricity from wind power", "Use the precise verb."],
                ["The demand of energy", "The demand for energy", "demand for."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "12.1",
              title: "Energy words",
              instr: "Complete each sentence with one word.",
              items: [
                "Coal, oil and gas are fossil __.",
                "Solar panels __ no electricity after dark.",
                "A country needs enough power stations to __ demand on cold nights.",
                "Batteries allow the __ of solar energy for use at night.",
                "Electric cars produce no exhaust __.",
              ],
              answers: ["fuels", "generate / produce", "meet", "storage", "fumes"],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Sentences to learn by heart",
          body: [
            {
              k: "learn",
              items: [
                { text: "A combination of renewables, storage and, where appropriate, some nuclear power is far more likely to meet growing demand.", code: "T2-13 A" },
                { text: "The central difficulty with relying on renewable energy is that its output depends on the weather.", code: "T2-13 B" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-37",
      title: "Resources: water, food and materials",
      kicker: "Writing Tasks 1 and 2 · Resources",
      topic: "Resources",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Find a more precise word for the words in bold: **“GM crops give more food from the same land, so maybe fewer people are hungry.”**" },
            { k: "p", text: "Model (T2-54 · Model B): **“Modified crops can produce higher yields on the same amount of land …”**" },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "words",
              rows: [
                ["yield", "noun", "the amount a crop produces", "produce higher [[yields]] on the same amount of land"],
                ["staple food", "noun", "the main food that people eat every day", "diets that depend on a single [[staple food]]"],
                ["malnutrition", "noun", "illness from not eating enough of the right food", "reduce [[malnutrition]] among children"],
                ["biodiversity", "noun", "the variety of plants and animals", "reduces [[biodiversity]]"],
                ["domestic", "adjective", "used in homes", "[[Domestic]] consumption was highest in South America."],
                ["scarce", "adjective", "not enough for the need", "Water is becoming [[scarce]] in many regions."],
                ["raw materials", "noun", "materials used to make products", "minerals such as lithium and cobalt"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T1-24",
                  where: "A",
                  quote: "Agriculture accounted for 70% of water use in South America, rising to 81% in Africa and as much as 91% in South Asia.",
                  mark: ["water use", "as much as"],
                },
                {
                  code: "T2-54",
                  where: "A",
                  quote: "In addition, crops can be modified to contain extra nutrients, such as varieties of rice enriched with vitamin A, which could reduce malnutrition among children whose diets depend heavily on a single staple food.",
                  mark: ["reduce malnutrition", "a single staple food"],
                },
                {
                  code: "T2-54",
                  where: "B",
                  quote: "However, I believe that the disadvantages of relying on GM crops outweigh their advantages, largely because hunger is caused less by a lack of food than by poverty and waste.",
                  mark: ["hunger is caused less by a lack of food than by poverty and waste"],
                },
                {
                  code: "T2-55",
                  where: "A",
                  quote: "In addition, producing batteries requires minerals such as lithium and cobalt, and mining these materials can damage the environment and, in some regions, involve poor working conditions.",
                  mark: ["minerals such as lithium and cobalt", "mining these materials"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["The water is lacking.", "There is a shortage of water. / Water is scarce.", "Use the natural phrase."],
                ["Farmers can harvest more productivity.", "Farmers can achieve higher yields.", "yield is the precise word."],
                ["water using for agriculture", "water used for agriculture / agricultural water use", "Use the past participle."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "12.2",
              title: "Resource words",
              instr: "Choose the correct word.",
              items: [
                "Rice is the (staple / main) food in Vietnam.",
                "Drought reduces crop (yields / products).",
                "Planting one crop everywhere reduces (biodiversity / variety).",
                "In Africa, (domestic / home) water use was only a small share.",
                "Poor diets lead to (malnutrition / hungry).",
              ],
              answers: ["staple", "yields", "biodiversity", "domestic", "malnutrition"],
            },
          ],
        },
      ],
    },
  ],
  review: [
    {
      k: "panel",
      tone: "try",
      title: "Chapter review",
      body: [
        {
          k: "exercise",
          id: "12.3",
          title: "Topic paragraph",
          instr: "Question: Should governments invest in renewable energy rather than nuclear power? Write a body paragraph using at least five words from this chapter. A model answer is in the key.",
          lines: true,
          items: ["Renewables or nuclear power"],
          answers: [
            "The strongest argument for investing in renewables is speed. A solar or wind farm can be built in a year or two, whereas a nuclear station often takes more than a decade, and the world needs to cut emissions now. The main weakness of renewables is that their output depends on the weather, but battery storage is becoming cheaper every year. A mix of renewables and storage could therefore meet growing demand for electricity without the long delays and high costs of nuclear power.",
          ],
        },
      ],
    },
  ],
};
