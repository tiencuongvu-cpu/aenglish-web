import type { Task1Prompt } from "../types";

export const TASK1_MAP_B: Task1Prompt[] = [
  {
    id: "t1-map-06",
    task: 1,
    type: "map",
    topic: "education",
    title: "A secondary school then and now",
    prompt: "The maps below show a secondary school in 2000 and in 2025.",
    visuals: [
      {
        kind: "map",
        title: "Hilltop Secondary School",
        maps: [
          {
            label: "2000",
            features: [
              { type: "road", x: 0, y: 0, w: 100, h: 5, label: "Main Road" },
              { type: "building", x: 10, y: 10, w: 30, h: 14, label: "Classrooms" },
              { type: "building", x: 44, y: 10, w: 12, h: 10, label: "Office" },
              { type: "car", x: 62, y: 8, w: 30, h: 16, label: "Car park" },
              { type: "field", x: 10, y: 30, w: 55, h: 34, label: "Playing field" },
              { type: "trees", x: 70, y: 30, w: 24, h: 34, label: "Garden" },
            ],
          },
          {
            label: "2025",
            features: [
              { type: "road", x: 0, y: 0, w: 100, h: 5, label: "Main Road" },
              { type: "building", x: 10, y: 10, w: 30, h: 14, label: "Classrooms" },
              { type: "building", x: 44, y: 10, w: 12, h: 10, label: "Office" },
              { type: "building", x: 62, y: 8, w: 30, h: 16, label: "Sports hall" },
              { type: "building", x: 10, y: 30, w: 22, h: 14, label: "Science block" },
              { type: "car", x: 10, y: 48, w: 22, h: 16, label: "Car park" },
              { type: "sport", x: 36, y: 30, w: 29, h: 34, label: "Football pitch" },
              { type: "trees", x: 70, y: 30, w: 24, h: 16, label: "Garden" },
              { type: "building", x: 70, y: 50, w: 24, h: 14, label: "Canteen" },
            ],
          },
        ],
      },
    ],
    plan: {
      thinking: [
        "North (by Main Road): classrooms and office unchanged; car park in the north-east → sports hall.",
        "Centre/south-west: the playing field lost its western part to a science block (north) and a new car park (south); the rest became a football pitch, roughly half the old field.",
        "East: garden halved; its southern half → canteen.",
        "Overview: more buildings, less open space; the car park was moved; the oldest buildings stayed.",
      ],
      thesis: "The school gained three new buildings and a relocated car park at the expense of its open space, while the classrooms, office and Main Road remained unchanged.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["in 2000 and in 2025 → 'over a 25-year period'"] },
        { role: "Overview", idea: "More built-up, less green; some unchanged.", develop: ["Sports hall, science block, canteen.", "Field and garden smaller.", "Classrooms, office unchanged."] },
        { role: "Body 1", idea: "Northern part.", develop: ["Classrooms and office unchanged.", "North-east car park → sports hall."] },
        { role: "Body 2", idea: "Southern part.", develop: ["West of field: science block + car park.", "Remaining field → football pitch (about half).", "Garden halved; canteen in the south-east."] },
      ],
      language: ["was replaced by", "was converted into", "make way for", "at the expense of", "was reduced to about half", "remained unchanged"],
    },
    samples: [
      {
        approach: "North, then south",
        text: `The maps compare the layout of Hilltop Secondary School in 2000 and in 2025.

Overall, the school became far more built up over the period, with three new buildings and a relocated car park, while its open green spaces were considerably reduced. The original classroom block, the office and Main Road, however, did not change.

Along the northern edge of the site, next to Main Road, the classroom block and the office remained exactly where they were. The only change in this part of the school was in the north-east corner, where the car park was replaced by a large sports hall.

The southern half of the site saw much more development. The western part of the playing field was built on: a science block now stands in its north-west corner, with a new car park directly to the south of it. What remains of the field has been turned into a football pitch, which is roughly half the size of the original field. To the east, the garden was also cut in half, and its southern section was cleared to make way for a canteen.`,
        notes: {
          ta: "Every change is reported accurately, including careful readings of size ('roughly half the size of the original field', 'cut in half'). The overview gives the main trend (more buildings, less open space), the relocated car park and what stayed the same.",
          cc: "Organised by area (north, then south) with clear topic sentences. Reference ('in this part of the school', 'What remains of the field', 'its southern section') links each change to the place being described.",
          lr: "'Far more built up', 'relocated', 'was built on', 'cleared to make way for' and accurate location language ('along the northern edge', 'directly to the south of it') are precise and natural.",
          gra: "Past passives for changes, present simple and present perfect for the current situation ('now stands', 'has been turned into'), a nominal relative clause ('What remains of the field') and a 'where' clause. Error-free.",
        },
        study: {
          grammar: [
            ["Nominal relative clause 'What remains of…'", "What remains of the field has been turned into a football pitch", "A neat subject for the part that was left."],
            ["Present simple for the new situation", "a science block now stands in its north-west corner", "Use 'now stands/is located' for what you see on the later map."],
            ["'where' after a place", "in the north-east corner, where the car park was replaced by a large sports hall", "Adds the change to the location."],
          ],
          vocab: [
            ["relocated", "moved to a new place"],
            ["considerably", "by a large amount"],
            ["built up", "covered with buildings"],
            ["section", "a part of something"],
            ["cleared", "had everything removed from it"],
          ],
          phrases: ["far more built up", "remained exactly where they were", "saw much more development", "was built on", "cleared to make way for a canteen"],
          idioms: [["cut in half", "cut in half = reduced to half the size"]],
          sentences: ["The southern half of the site saw much more development."],
        },
      },
      {
        approach: "What was added, what was lost",
        text: `The two maps show how Hilltop Secondary School changed between 2000 and 2025.

The most striking change is the construction of new facilities for sport, science and food. To accommodate them, both the playing field and the garden shrank, and the car park moved from the north-east to the south-west of the site. By contrast, the main buildings beside Main Road were untouched.

Three new buildings were added. The largest is a sports hall in the north-east corner, on the site of the original car park. A science block was built on the north-western part of the former playing field, and a canteen now occupies the southern half of what used to be the garden, in the south-east.

These additions came at the cost of open space. The playing field, which once covered most of the southern half of the school, lost its western part to the science block and a new car park, so only the eastern section is left, now marked out as a football pitch. The garden in the east has been reduced to half of its former size. Meanwhile, the classrooms and office along Main Road kept their original positions.`,
        notes: {
          ta: "All changes are covered by grouping them by type (additions, then losses), and every location is accurate. The overview identifies the three types of new facilities, the reduced green space and the moved car park.",
          cc: "'Three new buildings were added.' and 'These additions came at the cost of open space.' create a clear cause-and-effect link between the paragraphs. 'By contrast' and 'Meanwhile' are used purposefully.",
          lr: "'Facilities', 'to accommodate them', 'shrank', 'untouched', 'on the site of', 'marked out as' and 'came at the cost of' show a wide, natural range.",
          gra: "A range of tenses used correctly for maps (past simple for changes, present for the current layout, 'used to be' for the former use), relative clauses and an infinitive of purpose at the start of a sentence. Error-free.",
        },
        study: {
          grammar: [
            ["'what used to be' for former use", "a canteen now occupies the southern half of what used to be the garden", "Describes the old use of a place."],
            ["Infinitive of purpose at the start", "To accommodate them, both the playing field and the garden shrank", "Gives the reason before the change."],
            ["'lost … to …'", "lost its western part to the science block and a new car park", "Says what took the space."],
          ],
          vocab: [
            ["facilities", "buildings or rooms for a particular use"],
            ["accommodate", "provide space for"],
            ["shrank", "became smaller (shrink – shrank – shrunk)"],
            ["untouched", "not changed at all"],
            ["former", "earlier; previous"],
          ],
          phrases: ["The most striking change", "on the site of the original car park", "came at the cost of open space", "marked out as a football pitch", "kept their original positions"],
          idioms: [["came at the cost of open space", "come at the cost of = happen only by losing something"]],
          sentences: ["These additions came at the cost of open space."],
        },
      },
    ],
  },
  {
    id: "t1-map-07",
    task: 1,
    type: "map",
    topic: "health",
    title: "A growing hospital site",
    prompt: "The maps below show a hospital site in 2005 and in 2025.",
    visuals: [
      {
        kind: "map",
        title: "Riverside Hospital",
        maps: [
          {
            label: "2005",
            features: [
              { type: "building", x: 8, y: 6, w: 36, h: 20, label: "Main hospital" },
              { type: "field", x: 50, y: 6, w: 42, h: 20, label: "Lawn" },
              { type: "road", x: 0, y: 30, w: 100, h: 5, label: "Hospital Road" },
              { type: "car", x: 8, y: 40, w: 40, h: 24, label: "Car park" },
              { type: "building", x: 56, y: 40, w: 36, h: 12, label: "Staff houses" },
              { type: "trees", x: 56, y: 54, w: 36, h: 12, label: "Woods" },
            ],
          },
          {
            label: "2025",
            features: [
              { type: "building", x: 8, y: 6, w: 36, h: 20, label: "Main hospital" },
              { type: "building", x: 48, y: 6, w: 22, h: 20, label: "Children's wing" },
              { type: "field", x: 74, y: 6, w: 18, h: 20, label: "Healing garden" },
              { type: "road", x: 0, y: 30, w: 100, h: 5, label: "Hospital Road" },
              { type: "car", x: 8, y: 40, w: 20, h: 24, label: "Multi-storey car park" },
              { type: "building", x: 32, y: 40, w: 16, h: 24, label: "Cancer centre" },
              { type: "building", x: 56, y: 40, w: 36, h: 12, label: "Clinic & pharmacy" },
              { type: "trees", x: 56, y: 54, w: 36, h: 12, label: "Woods" },
            ],
          },
        ],
      },
    ],
    plan: {
      thinking: [
        "Hospital Road divides the site into north and south. Use it to organise the body paragraphs.",
        "North: main hospital unchanged; the lawn → children's wing (west part) + smaller healing garden (east).",
        "South: the surface car park → multi-storey car park (west half) + cancer centre (east half); staff houses → clinic & pharmacy; woods unchanged.",
        "Overview: the site was used more intensively for medical care; parking became multi-storey; the main hospital, road and woods stayed.",
      ],
      thesis: "Over twenty years, the hospital site was developed with three new medical buildings and a multi-storey car park, while the main hospital, Hospital Road and the woods were kept.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["2005 and 2025 → 'over a twenty-year period'"] },
        { role: "Overview", idea: "More medical buildings; parking stacked; some unchanged.", develop: ["Children's wing, cancer centre, clinic.", "Lawn reduced to a garden.", "Main hospital, road, woods unchanged."] },
        { role: "Body 1", idea: "North of Hospital Road.", develop: ["Main hospital unchanged.", "Children's wing on west of lawn.", "East of lawn → healing garden."] },
        { role: "Body 2", idea: "South of Hospital Road.", develop: ["Car park halved in area but multi-storey.", "Cancer centre east of it.", "Staff houses → clinic & pharmacy; woods remain."] },
      ],
      language: ["to the north of", "was divided between", "took over", "a multi-storey car park", "was retained", "made way for"],
    },
    samples: [
      {
        approach: "North of the road, then south",
        text: `The maps illustrate how the site of Riverside Hospital changed between 2005 and 2025.

Overall, the site was developed considerably, with three new medical buildings and a multi-storey car park replacing much of the open space and the staff housing. However, the main hospital building, Hospital Road and the woods in the south-east remained unchanged.

To the north of Hospital Road, the main hospital still occupies the north-west of the site. The lawn to the east of it, however, was largely built over. A children's wing now stands on its western half, directly next to the main hospital, and the remaining eastern section has been turned into a smaller healing garden.

South of the road, the changes were even more significant. The large surface car park in the south-west was divided between two uses: its western half is now a multi-storey car park, while a cancer centre was built on its eastern half. Further east, the staff houses were demolished and replaced by a clinic and pharmacy. Only the woods along the southern edge of the site were retained in their original form.`,
        notes: {
          ta: "Every change is reported accurately and the overview gives the overall direction (more medical buildings, multi-storey parking) and what was kept. Calling the new car park 'multi-storey' explains how half the area can still provide parking.",
          cc: "Hospital Road is used as the organising line, so the reader always knows where each change is. Comparatives across paragraphs ('the changes were even more significant') add logical progression.",
          lr: "'Built over', 'surface car park', 'divided between two uses', 'demolished', 'retained in their original form' are precise and appropriate.",
          gra: "Accurate mix of past passives ('was largely built over', 'were demolished'), present simple for the current layout, and a 'with' + noun + -ing structure in the overview. Error-free.",
        },
        study: {
          grammar: [
            ["'with' + noun + -ing in an overview", "with three new medical buildings and a multi-storey car park replacing much of the open space", "Summarises several changes in one phrase."],
            ["'still' + present simple for unchanged features", "the main hospital still occupies the north-west of the site", "Shows something did not change."],
            ["Colon to explain a division", "was divided between two uses: its western half is now a multi-storey car park", "Introduces the two parts."],
          ],
          vocab: [
            ["demolished", "knocked down"],
            ["retained", "kept"],
            ["built over", "covered with buildings"],
            ["significant", "large or important"],
            ["surface car park", "parking at ground level, not in a building"],
          ],
          phrases: ["developed considerably", "was largely built over", "divided between two uses", "demolished and replaced by", "retained in their original form"],
          sentences: ["South of the road, the changes were even more significant."],
        },
      },
      {
        approach: "New buildings, then space and parking",
        text: `The two maps show the development of a hospital site over a twenty-year period, from 2005 to 2025.

It is clear that the hospital expanded its medical services significantly. Three new treatment buildings were added, and parking was concentrated in a multi-storey building, whereas the green space shrank. The main hospital, the road through the site and the woods stayed the same.

The new buildings are spread across the site. North of Hospital Road, a children's wing was constructed on the western part of what had been a lawn, right beside the main hospital. On the other side of the road, a cancer centre took over the eastern half of the former car park, and a clinic and pharmacy replaced the staff houses in the east.

As a result of these developments, the amount of open land and surface parking fell. The lawn has been reduced to a small healing garden in the north-east corner. The car park now covers only half of its original area, but because it is multi-storey, it is likely to hold a similar number of cars or more. The woods in the south-east, by contrast, have been preserved.`,
        notes: {
          ta: "All features are included, grouped by purpose rather than location. The suggestion that a multi-storey car park 'is likely to hold a similar number of cars or more' is hedged ('likely') and reasonable, so it adds interpretation without inventing data.",
          cc: "The overview prepares both body paragraphs (new buildings; less open space), and 'As a result of these developments' links them by cause and effect. Location phrases keep each change easy to find.",
          lr: "'Expanded its medical services', 'treatment buildings', 'concentrated', 'took over', 'have been preserved' show a wide and accurate range.",
          gra: "A past perfect in a nominal clause ('what had been a lawn'), a cause clause inside a contrast ('but because it is multi-storey'), and present perfect passives. Fully controlled.",
        },
        study: {
          grammar: [
            ["'what had been' for a former feature", "on the western part of what had been a lawn", "Past perfect: it was a lawn before the change."],
            ["Hedging with 'is likely to'", "it is likely to hold a similar number of cars or more", "Interpret carefully; never state guesses as facts."],
            ["Present perfect passive for the result", "The woods in the south-east, by contrast, have been preserved.", "Describes the situation now as a result of the past."],
          ],
          vocab: [
            ["expanded", "became bigger"],
            ["concentrated", "brought together in one place"],
            ["preserved", "kept safe from change"],
            ["treatment", "medical care"],
            ["constructed", "built"],
          ],
          phrases: ["expanded its medical services significantly", "spread across the site", "took over the eastern half", "As a result of these developments", "have been preserved"],
          idioms: [["took over the eastern half", "take over = take control of or start using a place"]],
          sentences: ["The car park now covers only half of its original area, but because it is multi-storey, it is likely to hold a similar number of cars or more."],
        },
      },
    ],
  },
  {
    id: "t1-map-08",
    task: 1,
    type: "map",
    topic: "cities",
    title: "Regenerating the area around a station",
    prompt: "The maps below show the area around a railway station in 1990 and in 2025.",
    visuals: [
      {
        kind: "map",
        title: "Central Station area",
        maps: [
          {
            label: "1990",
            features: [
              { type: "building", x: 4, y: 4, w: 32, h: 14, label: "Warehouses" },
              { type: "building", x: 40, y: 8, w: 20, h: 10, label: "Station" },
              { type: "car", x: 62, y: 10, w: 14, h: 8, label: "Taxi rank" },
              { type: "path", x: 0, y: 20, w: 100, h: 4, label: "Railway line" },
              { type: "building", x: 4, y: 30, w: 40, h: 20, label: "Factory" },
              { type: "area", x: 50, y: 30, w: 46, h: 20, label: "Waste ground" },
              { type: "road", x: 0, y: 56, w: 100, h: 5, label: "Station Road" },
              { type: "building", x: 4, y: 63, w: 92, h: 6, label: "Shops" },
            ],
          },
          {
            label: "2025",
            features: [
              { type: "building", x: 4, y: 4, w: 28, h: 14, label: "Apartments" },
              { type: "building", x: 34, y: 6, w: 32, h: 12, label: "Station" },
              { type: "car", x: 70, y: 8, w: 26, h: 10, label: "Bike & taxi hub" },
              { type: "path", x: 0, y: 20, w: 100, h: 4, label: "Railway line" },
              { type: "path", x: 40, y: 18, w: 4, h: 12, label: "Footbridge" },
              { type: "building", x: 4, y: 30, w: 18, h: 20, label: "Office tower" },
              { type: "area", x: 24, y: 30, w: 20, h: 20, label: "Public square" },
              { type: "trees", x: 50, y: 30, w: 46, h: 20, label: "Park" },
              { type: "road", x: 0, y: 56, w: 100, h: 5, label: "Station Road" },
              { type: "building", x: 4, y: 63, w: 92, h: 6, label: "Shops" },
            ],
          },
        ],
      },
    ],
    plan: {
      thinking: [
        "The railway line divides the area into north and south. Station Road and the shops along the southern edge did not change.",
        "North: warehouses → apartments; the station was enlarged; the taxi rank became a bigger bike & taxi hub further east.",
        "South: factory → office tower + public square; waste ground → park; a new footbridge crosses the railway from the station to the square.",
        "Overview: from an industrial area to a mixed residential, business and leisure area, better connected for people on foot.",
      ],
      thesis: "Between 1990 and 2025, the industrial area around the station was transformed into a place to live, work and relax, with an enlarged station and a new footbridge across the railway.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["1990 and 2025 → 'over 35 years'"] },
        { role: "Overview", idea: "Industrial → mixed use; better links; some unchanged.", develop: ["No industry left.", "Homes, offices, park.", "Railway, Station Road, shops unchanged."] },
        { role: "Body 1", idea: "North of the railway.", develop: ["Warehouses → apartments.", "Station extended both sides.", "Taxi rank → larger bike & taxi hub."] },
        { role: "Body 2", idea: "South of the railway.", develop: ["Footbridge.", "Factory → office tower + square.", "Waste ground → park.", "Station Road and shops unchanged."] },
      ],
      language: ["was transformed into", "gave way to", "was extended", "a footbridge links", "was landscaped", "remained in place"],
    },
    samples: [
      {
        approach: "North of the railway, then south",
        text: `The maps show the changes that took place in the area around Central Station between 1990 and 2025.

Overall, the area was transformed from an industrial district into a mixed-use neighbourhood with housing, offices and green space. Access also improved, as the station was enlarged and a footbridge was built across the railway. The railway line itself, Station Road and the row of shops along the southern edge remained unchanged.

North of the railway, the warehouses in the north-west were replaced by apartments. The station was extended on both sides, making it considerably larger than before. To the east of it, the small taxi rank gave way to a much larger bike and taxi hub, which stretches almost to the eastern edge of the area.

South of the railway, all traces of industry have disappeared. The factory was knocked down, and its site is now shared by an office tower and a public square. A new footbridge connects the station directly with this square. Further east, the waste ground was turned into a park that occupies the same area. Beyond these, Station Road and the shops still run along the bottom of the map.`,
        notes: {
          ta: "Every change is covered accurately, including the new footbridge and the enlarged station. The overview summarises the change of character (industrial → mixed use), the better access and the unchanged features.",
          cc: "The railway line organises the description, and each paragraph moves from west to east. Reference ('its site', 'this square', 'Beyond these') and a participle clause of result link the details tightly.",
          lr: "'Mixed-use neighbourhood', 'gave way to', 'all traces of industry have disappeared', 'knocked down' and 'stretches almost to the eastern edge' are natural, precise and varied.",
          gra: "A participle clause of result ('making it considerably larger'), relative clauses, past passives and the present perfect for the overall result. Error-free.",
        },
        study: {
          grammar: [
            ["Participle clause of result", "The station was extended on both sides, making it considerably larger than before.", "Adds the effect of a change."],
            ["Present perfect for a complete change", "South of the railway, all traces of industry have disappeared.", "Stresses the result that can be seen now."],
            ["'is now shared by'", "its site is now shared by an office tower and a public square", "Describes one old space with two new uses."],
          ],
          vocab: [
            ["transformed", "changed completely"],
            ["mixed-use", "used for homes, work and leisure together"],
            ["access", "the way to reach or enter a place"],
            ["traces", "small signs that something existed"],
            ["extended", "made bigger"],
          ],
          phrases: ["transformed from an industrial district into a mixed-use neighbourhood", "gave way to a much larger bike and taxi hub", "all traces of industry have disappeared", "was knocked down", "still run along the bottom of the map"],
          idioms: [["gave way to a much larger bike and taxi hub", "give way to = be replaced by"]],
          sentences: ["Overall, the area was transformed from an industrial district into a mixed-use neighbourhood with housing, offices and green space."],
        },
      },
      {
        approach: "From industry to people",
        text: `The two maps compare the area surrounding Central Station in 1990 and 2025.

It is clear that the district changed from an industrial zone into an area designed for living, working and leisure. Every industrial building disappeared, and the new layout puts far more emphasis on pedestrians. Only the railway, Station Road and the shops along it stayed the same.

The industrial sites were all redeveloped. In the north-west, the warehouses beside the railway made way for a block of apartments. South of the tracks, the large factory was demolished and replaced by two features: an office tower on its western side and a public square on its eastern side. The empty waste ground further east became a park covering the same area.

Transport facilities were also improved. The station building was enlarged to roughly one and a half times its original width, and a footbridge was added, allowing people to walk straight from the station over the railway to the new square. In addition, the taxi rank to the east of the station was replaced by a bike and taxi hub almost twice as wide, reflecting a shift towards more sustainable ways of travelling.`,
        notes: {
          ta: "All changes are reported accurately and grouped by function (redevelopment of industrial sites; transport). The size comparisons ('one and a half times its original width', 'almost twice as wide') match the maps. The final interpretation is presented as a reflection of the change, not as a new fact.",
          cc: "Each body paragraph has a clear topic sentence that matches the overview. Ordering within paragraphs follows the map from west to east, and 'In addition' adds a separate transport change.",
          lr: "'Designed for living, working and leisure', 'puts far more emphasis on pedestrians', 'made way for', 'a shift towards more sustainable ways of travelling' are sophisticated but natural.",
          gra: "Multiples ('one and a half times its original width', 'almost twice as wide'), participle clauses ('allowing people to walk', 'reflecting a shift'), and a colon for two features. Fully accurate.",
        },
        study: {
          grammar: [
            ["Multiples for size", "enlarged to roughly one and a half times its original width", "Compare sizes on maps without numbers."],
            ["Participle clause of purpose/result: ', allowing…'", "a footbridge was added, allowing people to walk straight from the station over the railway to the new square", "Explains what a new feature makes possible."],
            ["', reflecting…' for interpretation", "reflecting a shift towards more sustainable ways of travelling", "Adds a careful comment on the trend."],
          ],
          vocab: [
            ["pedestrians", "people walking"],
            ["redeveloped", "rebuilt for a new use"],
            ["emphasis", "special importance"],
            ["sustainable", "able to continue without harming the environment"],
            ["leisure", "free time for relaxing"],
          ],
          phrases: ["designed for living, working and leisure", "puts far more emphasis on pedestrians", "made way for a block of apartments", "almost twice as wide", "a shift towards more sustainable ways of travelling"],
          idioms: [["made way for a block of apartments", "make way for = be removed so that something new can take its place"]],
          sentences: ["Every industrial building disappeared, and the new layout puts far more emphasis on pedestrians."],
        },
      },
    ],
  },
];
