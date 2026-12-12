import type { Task1Prompt } from "../types";

export const TASK1_MAP_C: Task1Prompt[] = [
  {
    id: "t1-map-09",
    task: 1,
    type: "map",
    topic: "energy",
    title: "A farm becomes a solar and nature park",
    prompt: "The maps below show a farm in 2010 and the same site in 2025, after it became an energy and nature park.",
    visuals: [
      {
        kind: "map",
        title: "Greenacre Farm",
        maps: [
          {
            label: "2010",
            features: [
              { type: "road", x: 0, y: 0, w: 100, h: 4, label: "Lane" },
              { type: "building", x: 4, y: 8, w: 14, h: 10, label: "Farmhouse" },
              { type: "building", x: 20, y: 8, w: 16, h: 10, label: "Barns" },
              { type: "field", x: 4, y: 24, w: 44, h: 40, label: "Wheat field" },
              { type: "field", x: 52, y: 8, w: 44, h: 30, label: "Cattle pasture" },
              { type: "water", x: 56, y: 44, w: 14, h: 10, label: "Pond" },
              { type: "trees", x: 74, y: 44, w: 22, h: 20, label: "Orchard" },
            ],
          },
          {
            label: "2025",
            features: [
              { type: "road", x: 0, y: 0, w: 100, h: 4, label: "Lane" },
              { type: "building", x: 4, y: 8, w: 14, h: 10, label: "Visitor centre" },
              { type: "building", x: 20, y: 8, w: 16, h: 10, label: "Battery storage" },
              { type: "area", x: 4, y: 24, w: 44, h: 40, label: "Solar panels" },
              { type: "path", x: 49, y: 8, w: 2, h: 56, label: "Nature trail" },
              { type: "field", x: 52, y: 8, w: 44, h: 30, label: "Wildflower meadow" },
              { type: "water", x: 52, y: 42, w: 20, h: 14, label: "Lake" },
              { type: "trees", x: 74, y: 44, w: 22, h: 20, label: "Orchard" },
            ],
          },
        ],
      },
    ],
    plan: {
      thinking: [
        "Almost every feature kept its position and size, but its USE changed. That is the key point for the overview.",
        "West: farmhouse → visitor centre; barns → battery storage; wheat field → solar panels (same area).",
        "East: cattle pasture → wildflower meadow; pond enlarged into a lake; orchard and the lane unchanged.",
        "New: a nature trail running north to south between the solar panels and the meadow.",
      ],
      thesis: "The farm stopped producing food and became a site for clean energy and wildlife: most features kept their size and position but changed their use, a nature trail was added, and only the orchard and the lane stayed the same.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["in 2010 and 2025 → 'over fifteen years'"] },
        { role: "Overview", idea: "Farming → energy and nature; same layout, new uses.", develop: ["No crops or cattle.", "Same footprint for most features.", "Orchard and lane unchanged."] },
        { role: "Body 1", idea: "Western half: energy.", develop: ["Wheat field → solar panels.", "Barns → battery storage.", "Farmhouse → visitor centre."] },
        { role: "Body 2", idea: "Eastern half: nature.", develop: ["Pasture → wildflower meadow.", "Pond → larger lake.", "New trail between the two halves.", "Orchard kept."] },
      ],
      language: ["was converted into", "was given over to", "the same footprint", "was enlarged into", "runs from north to south", "was left untouched"],
    },
    samples: [
      {
        approach: "Energy in the west, nature in the east",
        text: `The maps illustrate how Greenacre Farm was transformed into an energy and nature park between 2010 and 2025.

Overall, the site stopped being used for farming and was instead devoted to producing clean energy and supporting wildlife. Interestingly, most features kept the same size and position but were given a new purpose. The only parts of the site that did not change at all were the orchard and the lane along the northern edge.

The western half of the site is now focused on energy. The large wheat field that once covered most of this area has been replaced by solar panels occupying exactly the same space. To the north of it, the two farm buildings beside the lane were also converted: the barns now house battery storage, while the farmhouse has become a visitor centre.

The eastern half, by contrast, was given over to nature. The cattle pasture was turned into a wildflower meadow, and the small pond to the south of it was enlarged into a lake. A new nature trail was created along the dividing line between the solar panels and the meadow, running from the lane to the southern edge of the site. Finally, the orchard in the south-east corner was left untouched.`,
        notes: {
          ta: "Every change is covered accurately, and the overview makes a perceptive point: the layout stayed almost the same while the uses changed. Details such as 'exactly the same space' and 'enlarged into a lake' reflect a careful reading of both maps.",
          cc: "The body paragraphs follow a clear west/east split (energy vs nature) that is announced in the approach and supported by 'by contrast'. Within paragraphs, the description moves logically from the biggest change to the smaller ones.",
          lr: "'Devoted to producing clean energy', 'given a new purpose', 'given over to nature', 'house battery storage', 'along the dividing line' and 'left untouched' are precise and idiomatic.",
          gra: "Past and present perfect passives for change, present simple for the current use, participle phrases ('occupying exactly the same space', 'running from the lane') and a colon to list two conversions. Error-free.",
        },
        study: {
          grammar: [
            ["Participle phrase to describe position", "solar panels occupying exactly the same space", "Adds where or how a new feature sits, without a relative clause."],
            ["'house' as a verb", "the barns now house battery storage", "house = contain or provide space for. Elegant in map writing."],
            ["Colon to list two conversions", "the two farm buildings beside the lane were also converted: the barns now house battery storage, while the farmhouse has become a visitor centre", "The colon introduces the details of a general statement."],
          ],
          vocab: [
            ["devoted to", "used only for"],
            ["purpose", "the reason something is used"],
            ["converted", "changed to a new use"],
            ["enlarged", "made bigger"],
            ["dividing line", "the line between two areas"],
          ],
          phrases: ["stopped being used for farming", "given a new purpose", "occupying exactly the same space", "given over to nature", "left untouched"],
          idioms: [["given over to nature", "be given over to = be used completely for"]],
          sentences: ["Interestingly, most features kept the same size and position but were given a new purpose."],
        },
      },
      {
        approach: "Changes of use, then new and unchanged features",
        text: `The two maps compare a farm in 2010 with the same site in 2025, after it had been redeveloped as an energy and nature park.

It is clear that agricultural activity came to an end and the land was put to new uses. The most notable feature of the change is that the basic layout was preserved: almost every building and field remained in the same place, with only one new feature added.

Most of the site was simply converted to a different use. In the south-west, the wheat field, which was the largest area on the farm, is now covered by solar panels. The barns in the north became a facility for battery storage, and the farmhouse next to them was turned into a visitor centre. Across the site, the cattle pasture in the north-east was replaced by a wildflower meadow of the same size.

There were also a few changes in scale and some new additions. The pond in the south of the site was expanded to form a lake roughly twice as large, and a nature trail now runs from north to south through the middle of the park. The orchard in the south-east corner and the lane at the top of the map, however, were not altered in any way.`,
        notes: {
          ta: "All features are reported accurately. The overview highlights the end of farming and the preserved layout. The size comparison ('roughly twice as large', 14×10 to 20×14) is careful and correct.",
          cc: "Paragraphs group the changes by type (change of use; change of scale and additions) and the overview prepares both. Location phrases ('In the south-west', 'Across the site', 'in the south of the site') guide the reader.",
          lr: "'Agricultural activity came to an end', 'put to new uses', 'the basic layout was preserved', 'changes in scale', 'not altered in any way' show sophisticated, accurate control.",
          gra: "A past perfect passive ('after it had been redeveloped'), non-defining relative clauses, 'with' + noun + past participle ('with only one new feature added'), and infinitive of result ('expanded to form'). Error-free.",
        },
        study: {
          grammar: [
            ["Past perfect passive for an earlier change", "after it had been redeveloped as an energy and nature park", "The redevelopment happened before 2025."],
            ["'with' + noun + past participle", "with only one new feature added", "Adds a final detail compactly."],
            ["'expanded to form'", "The pond in the south of the site was expanded to form a lake roughly twice as large", "Infinitive of result after a passive."],
          ],
          vocab: [
            ["agricultural", "connected with farming"],
            ["preserved", "kept as it was"],
            ["notable", "important and worth mentioning"],
            ["facility", "a building for a special purpose"],
            ["altered", "changed"],
          ],
          phrases: ["came to an end", "put to new uses", "the basic layout was preserved", "changes in scale", "not altered in any way"],
          idioms: [["put to new uses", "put something to use = start using it for a purpose"]],
          sentences: ["It is clear that agricultural activity came to an end and the land was put to new uses."],
        },
      },
    ],
  },
  {
    id: "t1-map-10",
    task: 1,
    type: "map",
    topic: "culture",
    title: "A public library before and after renovation",
    prompt: "The plans below show the ground floor of a public library in 2015 and after its renovation in 2025.",
    visuals: [
      {
        kind: "map",
        title: "Ground floor of a public library (entrance at the front, bottom of the plan)",
        maps: [
          {
            label: "2015",
            features: [
              { type: "area", x: 4, y: 4, w: 60, h: 38, label: "Bookshelves" },
              { type: "area", x: 68, y: 4, w: 28, h: 38, label: "Reading room" },
              { type: "area", x: 4, y: 48, w: 30, h: 18, label: "Newspapers" },
              { type: "building", x: 40, y: 48, w: 20, h: 8, label: "Front desk" },
              { type: "area", x: 66, y: 48, w: 30, h: 18, label: "Storeroom" },
              { type: "path", x: 44, y: 62, w: 12, h: 8, label: "Entrance" },
            ],
          },
          {
            label: "2025",
            features: [
              { type: "area", x: 4, y: 4, w: 32, h: 38, label: "Bookshelves" },
              { type: "area", x: 38, y: 4, w: 26, h: 38, label: "Children's corner" },
              { type: "area", x: 68, y: 4, w: 28, h: 38, label: "Quiet study room" },
              { type: "area", x: 4, y: 48, w: 30, h: 18, label: "Café" },
              { type: "building", x: 40, y: 48, w: 20, h: 8, label: "Self-service machines" },
              { type: "area", x: 66, y: 48, w: 30, h: 18, label: "Computer room" },
              { type: "path", x: 44, y: 62, w: 12, h: 8, label: "Entrance" },
            ],
          },
        ],
      },
    ],
    plan: {
      thinking: [
        "A floor plan, not a town map: use 'at the back', 'at the front', 'on the left/right', 'beside the entrance' instead of only north/south.",
        "Front: entrance unchanged; front desk → self-service machines; newspapers (front left) → café; storeroom (front right) → computer room.",
        "Back: bookshelves cut to about half (left); the right part → children's corner; reading room → quiet study room.",
        "Overview: from a place mainly for books to a multi-purpose space for families, study, technology and socialising; the entrance and the room layout stayed.",
      ],
      thesis: "The renovation turned a traditional, book-centred library into a multi-purpose space, adding a café, a computer room and a children's corner and replacing staff at the desk with machines, while the entrance and basic room layout stayed the same.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["ground floor in 2015 and after renovation → 'how the ground floor was redesigned'"] },
        { role: "Overview", idea: "Book-centred → multi-purpose; layout kept.", develop: ["Less space for books.", "New uses: café, computers, children.", "Entrance unchanged."] },
        { role: "Body 1", idea: "Back of the library.", develop: ["Bookshelves about halved.", "Children's corner in the freed space.", "Reading room → quiet study room."] },
        { role: "Body 2", idea: "Front of the library.", develop: ["Front desk → self-service machines.", "Newspapers → café.", "Storeroom → computer room.", "Entrance in the same place."] },
      ],
      language: ["at the back of the building", "to the right of the entrance", "was halved", "was converted into", "has been repurposed as", "multi-purpose"],
    },
    samples: [
      {
        approach: "The back, then the front",
        text: `The plans compare the ground floor of a public library in 2015 with its layout after a renovation in 2025.

Overall, the renovation changed the library from a place focused mainly on books into a multi-purpose space for families, study, technology and socialising. Although the entrance and the basic arrangement of rooms stayed the same, every area was given a new or modified function.

At the back of the building, the most significant change was the reduction in the space for books. In 2015, bookshelves filled a large area on the left, but this was roughly halved, and the right-hand part became a children's corner. Next to it, the reading room in the back right-hand corner was converted into a quiet study room of the same size.

The front of the library was also completely redesigned. The front desk, which faced visitors as they came in, has been replaced by self-service machines. To the left of the entrance, the newspaper area has been turned into a café, while the storeroom on the right has been repurposed as a computer room. The entrance itself, in the middle of the front wall, remained in the same position.`,
        notes: {
          ta: "All six areas are described accurately, and the overview identifies the change in the library's role (book-centred → multi-purpose) as well as what was kept. 'Roughly halved' is an accurate reading of the plan.",
          cc: "Organisation by location (back, then front) suits a floor plan. Location phrases appropriate for a building ('At the back of the building', 'in the back right-hand corner', 'To the left of the entrance') make every change easy to locate.",
          lr: "'Multi-purpose space', 'modified function', 'the reduction in the space for books', 'repurposed as' and 'faced visitors as they came in' show precise and flexible vocabulary.",
          gra: "A concession clause ('Although the entrance … stayed the same'), relative clauses, present perfect passives and past simple used appropriately. Error-free.",
        },
        study: {
          grammar: [
            ["Concession with 'Although'", "Although the entrance and the basic arrangement of rooms stayed the same, every area was given a new or modified function.", "Balances what stayed with what changed in an overview."],
            ["Noun phrase instead of a verb", "the most significant change was the reduction in the space for books", "Nouns ('reduction') sound more academic than 'the space was reduced'."],
            ["Present perfect passive: 'has been repurposed as'", "the storeroom on the right has been repurposed as a computer room", "Describes the new use now visible."],
          ],
          vocab: [
            ["renovation", "repairing and improving a building"],
            ["multi-purpose", "used for many different things"],
            ["modified", "changed slightly"],
            ["repurposed", "given a new use"],
            ["arrangement", "the way things are placed"],
          ],
          phrases: ["a multi-purpose space", "a new or modified function", "the reduction in the space for books", "in the back right-hand corner", "repurposed as a computer room"],
          sentences: ["Overall, the renovation changed the library from a place focused mainly on books into a multi-purpose space for families, study, technology and socialising."],
        },
      },
      {
        approach: "Fewer books, more services",
        text: `The two plans show how the ground floor of a public library was redesigned between 2015 and 2025.

It is clear that the library shifted its focus away from books towards a wider range of services. Book storage was cut back, staff at the front desk were replaced by machines, and new facilities for children, computer users and café customers were introduced. Only the entrance at the front and the outline of the rooms remained unaltered.

The first major change concerns the collection. The bookshelves, which had occupied most of the back of the building, were reduced to about half of their former area, on the left-hand side. The freed space was turned into a children's corner, and the reading room beside it now serves as a quiet study room.

The other changes are near the entrance. Visitors who walk in are now greeted by self-service machines rather than a front desk. On their left, where newspapers used to be, there is now a café, and on their right, the former storeroom has been fitted out as a computer room. These changes suggest that the library is now intended as a place where people stay and spend time, not just a place to borrow books.`,
        notes: {
          ta: "All the changes are covered and grouped by purpose. The overview names the three new facilities and the unaltered features. The final interpretation is hedged ('suggest') and clearly based on the plans.",
          cc: "'The first major change concerns the collection' and 'The other changes are near the entrance' are clear topic sentences. Describing the front from the visitor's point of view ('On their left… on their right') is a creative and very clear technique.",
          lr: "'Shifted its focus away from… towards', 'cut back', 'the freed space', 'now serves as', 'fitted out as', 'greeted by' are varied and natural.",
          gra: "Past perfect ('which had occupied'), 'used to be' in a 'where' clause, passive with 'rather than', and 'suggest that' + clause. Fully controlled.",
        },
        study: {
          grammar: [
            ["'shifted its focus away from … towards …'", "the library shifted its focus away from books towards a wider range of services", "A strong overview frame for a change of purpose."],
            ["'where … used to be'", "On their left, where newspapers used to be, there is now a café", "Contrasts the old and new use of the same space."],
            ["'suggest that' for careful interpretation", "These changes suggest that the library is now intended as a place where people stay and spend time", "Interpret the plan without overclaiming."],
          ],
          vocab: [
            ["collection", "all the books a library owns"],
            ["unaltered", "not changed"],
            ["freed", "made available"],
            ["greeted", "welcomed when arriving"],
            ["fitted out", "given the equipment needed"],
          ],
          phrases: ["shifted its focus away from books", "a wider range of services", "The freed space", "now serves as a quiet study room", "fitted out as a computer room"],
          idioms: [["Book storage was cut back", "cut back = reduce"]],
          sentences: ["Visitors who walk in are now greeted by self-service machines rather than a front desk."],
        },
      },
    ],
  },
  {
    id: "t1-map-11",
    task: 1,
    type: "map",
    topic: "society",
    title: "Plans for a neighbourhood in 2035",
    prompt: "The maps below show a neighbourhood as it is now and the changes planned for 2035.",
    visuals: [
      {
        kind: "map",
        title: "Eastfield neighbourhood",
        maps: [
          {
            label: "Now",
            features: [
              { type: "building", x: 4, y: 4, w: 38, h: 20, label: "Shopping mall" },
              { type: "car", x: 4, y: 28, w: 38, h: 18, label: "Car park" },
              { type: "building", x: 4, y: 50, w: 38, h: 16, label: "Houses" },
              { type: "road", x: 46, y: 0, w: 6, h: 70, label: "Main Street" },
              { type: "building", x: 56, y: 4, w: 18, h: 16, label: "Old cinema (closed)" },
              { type: "area", x: 78, y: 4, w: 18, h: 16, label: "Empty lot" },
              { type: "building", x: 56, y: 26, w: 20, h: 12, label: "Petrol station" },
              { type: "field", x: 56, y: 42, w: 40, h: 24, label: "Grassland" },
            ],
          },
          {
            label: "Planned for 2035",
            features: [
              { type: "building", x: 4, y: 4, w: 38, h: 20, label: "Shopping mall" },
              { type: "building", x: 4, y: 28, w: 18, h: 18, label: "Health centre" },
              { type: "trees", x: 24, y: 28, w: 18, h: 18, label: "Pocket park" },
              { type: "building", x: 4, y: 50, w: 38, h: 16, label: "Houses" },
              { type: "road", x: 46, y: 0, w: 6, h: 70, label: "Main Street" },
              { type: "path", x: 53, y: 0, w: 2, h: 70, label: "Tram line" },
              { type: "building", x: 56, y: 4, w: 18, h: 16, label: "Community centre" },
              { type: "building", x: 78, y: 4, w: 18, h: 16, label: "Apartments" },
              { type: "car", x: 56, y: 26, w: 20, h: 12, label: "EV charging station" },
              { type: "building", x: 56, y: 42, w: 20, h: 24, label: "Primary school" },
              { type: "sport", x: 78, y: 42, w: 18, h: 24, label: "Playground" },
            ],
          },
        ],
      },
    ],
    plan: {
      thinking: [
        "This is a FUTURE map: use 'will be', 'is to be', 'is planned to', 'it is proposed that'. Do not write 'was replaced'.",
        "Main Street divides the area: west and east. A new tram line will run beside it, on the east side.",
        "West: shopping mall and houses stay; the car park → health centre + pocket park.",
        "East: closed cinema → community centre; empty lot → apartments; petrol station → EV charging station; grassland → primary school + playground.",
        "Overview: more services for residents, greener transport (tram, EV charging), less space for cars; the mall, houses and Main Street stay.",
      ],
      thesis: "By 2035 the neighbourhood is planned to become more community-focused and environmentally friendly, with new public services, homes and a tram line, while the mall, the houses and Main Street will remain.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["as it is now and the changes planned for 2035 → 'the current layout and the proposed development'"] },
        { role: "Overview", idea: "Services + greener transport; some unchanged.", develop: ["School, health centre, community centre.", "Tram + EV charging; car park goes.", "Mall, houses, Main Street stay."] },
        { role: "Body 1", idea: "West of Main Street + tram.", develop: ["Car park → health centre + pocket park.", "Mall and houses unchanged.", "Tram line along the east side of Main Street."] },
        { role: "Body 2", idea: "East of Main Street.", develop: ["Cinema → community centre.", "Empty lot → apartments.", "Petrol → EV charging.", "Grassland → school + playground."] },
      ],
      language: ["is set to be", "will be replaced by", "is due to be converted", "will make way for", "is to be built", "will remain"],
    },
    samples: [
      {
        approach: "West of Main Street, then east",
        text: `The maps show the current layout of Eastfield and the changes that are planned for the neighbourhood by 2035.

Overall, the plans aim to make the area more community-focused and environmentally friendly. Several new public services and homes are to be built, and transport will become greener, with a tram line and electric car charging replacing facilities designed for petrol cars. The shopping mall, the houses and Main Street, however, will remain as they are.

To the west of Main Street, the only proposed change concerns the large car park in the middle. This is set to be divided in two, with a health centre on its western half and a small pocket park on its eastern half. The shopping mall to the north and the houses to the south will not be affected. In addition, a new tram line will be laid along the eastern side of Main Street, running the full length of the neighbourhood.

East of Main Street, every site will be redeveloped. The old cinema, which is currently closed, will be converted into a community centre, and apartments are planned on the empty lot beside it. Further south, the petrol station is to be replaced by a charging station for electric vehicles. Finally, the grassland in the south-east will make way for a primary school with a playground next to it.`,
        notes: {
          ta: "Every proposed change is reported accurately, and the overview identifies the purpose of the plan (community services, greener transport) and what will not change. The future reference is correct throughout.",
          cc: "Main Street organises the description (west, then east), and each paragraph moves from north to south. 'This is set to be divided in two' and 'beside it' link details clearly.",
          lr: "A wide range of future expressions ('are to be built', 'is set to be', 'will make way for', 'are planned') avoids repeating 'will'. 'Community-focused', 'pocket park' and 'running the full length of' are precise.",
          gra: "Future passives ('will be converted', 'is to be replaced'), 'with' + noun phrases, a non-defining relative clause and a participle phrase. Error-free.",
        },
        study: {
          grammar: [
            ["'be to' + passive for official plans", "the petrol station is to be replaced by a charging station for electric vehicles", "Formal future for planned changes."],
            ["'be set to' for expected change", "This is set to be divided in two", "Means 'is planned and expected to'."],
            ["Future passive with 'will be'", "The old cinema, which is currently closed, will be converted into a community centre", "The basic future form for map changes."],
          ],
          vocab: [
            ["community-focused", "designed for the needs of local people"],
            ["proposed", "suggested as a plan"],
            ["redeveloped", "rebuilt for a new purpose"],
            ["vehicles", "cars, buses, trucks and similar machines"],
            ["affected", "changed by something"],
          ],
          phrases: ["more community-focused and environmentally friendly", "will remain as they are", "the only proposed change concerns", "running the full length of the neighbourhood", "will make way for a primary school"],
          idioms: [["will make way for a primary school", "make way for = be removed so that something new can be built"]],
          sentences: ["Several new public services and homes are to be built, and transport will become greener"],
        },
      },
      {
        approach: "Services, homes and transport",
        text: `The two maps compare the present layout of a neighbourhood called Eastfield with the plans for its development by the year 2035.

It is clear that the area will become better equipped for the people who live there, with new facilities for health, education and community life, as well as additional housing. There will also be a shift away from car use towards cleaner transport. Despite these changes, Main Street, the shopping mall and the existing houses will stay the same.

Most of the planned buildings will provide public services. A health centre is proposed on the western half of the car park beside the mall, and the closed cinema on the opposite side of Main Street is due to reopen as a community centre. In the largest single development, the grassland in the south-east will be used for a primary school, with a playground occupying its eastern part. Meanwhile, the empty lot in the north-east corner will be filled with apartments.

The transport changes are equally significant. A tram line is to be built alongside Main Street, and the petrol station will be replaced by an electric vehicle charging station. Since the car park will also disappear, partly to make room for a pocket park, the neighbourhood will clearly offer less space for conventional cars.`,
        notes: {
          ta: "All proposals are reported accurately and grouped by purpose (services and housing; transport). The overview identifies the main aims and the unchanged features. The final inference (less space for conventional cars) follows directly from the plans.",
          cc: "Topic sentences ('Most of the planned buildings will provide public services.', 'The transport changes are equally significant.') link to the overview. 'Meanwhile', 'Since' and location phrases connect ideas logically.",
          lr: "'Better equipped for the people who live there', 'is due to reopen as', 'the largest single development', 'conventional cars' are natural and precise; future forms are varied.",
          gra: "Varied future forms ('is proposed', 'is due to', 'is to be built', 'will be replaced'), a reason clause with 'Since', 'with' + participle phrase and an infinitive of purpose. Error-free.",
        },
        study: {
          grammar: [
            ["'be due to' for scheduled plans", "the closed cinema on the opposite side of Main Street is due to reopen as a community centre", "Planned for a certain time."],
            ["'is proposed' for a suggestion", "A health centre is proposed on the western half of the car park beside the mall", "Formal way to say 'they plan to build'."],
            ["'Since' + reason, then a conclusion", "Since the car park will also disappear, partly to make room for a pocket park, the neighbourhood will clearly offer less space for conventional cars.", "A logical comment based on the map."],
          ],
          vocab: [
            ["equipped", "having what is needed"],
            ["additional", "extra; more"],
            ["conventional", "ordinary; the usual type"],
            ["alongside", "next to and along"],
            ["existing", "already there now"],
          ],
          phrases: ["better equipped for the people who live there", "a shift away from car use towards cleaner transport", "the largest single development", "equally significant", "to make room for a pocket park"],
          sentences: ["There will also be a shift away from car use towards cleaner transport."],
        },
      },
    ],
  },
];
