import type { Task1Prompt } from "../types";

export const TASK1_MAP: Task1Prompt[] = [
  {
    id: "t1-map-01",
    task: 1,
    type: "map",
    topic: "globalisation",
    title: "A riverside village becomes a tourist spot",
    prompt: "The maps below show a riverside village in 2000 and in 2025.",
    visuals: [
      {
        kind: "map",
        title: "A riverside village",
        maps: [
          {
            label: "2000",
            features: [
              { type: "field", x: 2, y: 4, w: 44, h: 44, label: "Rice fields" },
              { type: "road", x: 48, y: 0, w: 4, h: 52, label: "Main road" },
              { type: "building", x: 56, y: 6, w: 14, h: 10, label: "Houses" },
              { type: "building", x: 74, y: 6, w: 14, h: 10, label: "Market" },
              { type: "trees", x: 56, y: 20, w: 40, h: 28, label: "Forest" },
              { type: "water", x: 0, y: 52, w: 100, h: 12, label: "River" },
              { type: "path", x: 80, y: 46, w: 5, h: 6, label: "Jetty" },
            ],
          },
          {
            label: "2025",
            features: [
              { type: "building", x: 4, y: 4, w: 20, h: 22, label: "Hotel" },
              { type: "car", x: 26, y: 4, w: 18, h: 12, label: "Car park" },
              { type: "field", x: 2, y: 30, w: 44, h: 17, label: "Rice fields" },
              { type: "road", x: 48, y: 0, w: 4, h: 52, label: "Main road" },
              { type: "building", x: 56, y: 6, w: 14, h: 10, label: "Houses" },
              { type: "building", x: 74, y: 6, w: 14, h: 10, label: "Restaurants" },
              { type: "building", x: 56, y: 20, w: 20, h: 10, label: "Homestays" },
              { type: "trees", x: 56, y: 33, w: 40, h: 13, label: "Forest" },
              { type: "path", x: 0, y: 48, w: 100, h: 3, label: "Riverside walk" },
              { type: "water", x: 0, y: 52, w: 100, h: 12 },
              { type: "water", x: 10, y: 54, w: 24, h: 8, label: "River" },
              { type: "road", x: 48, y: 52, w: 4, h: 18, label: "Bridge" },
              { type: "path", x: 80, y: 44, w: 6, h: 9, label: "Boat pier" },
            ],
          },
        ],
      },
    ],
    plan: {
      thinking: [
        "Compare the maps area by area: west of the main road, east of the road, and the river.",
        "The big change: the village became a tourist destination (hotel, car park, homestays, restaurants, pier, riverside walk, bridge).",
        "What stayed: the main road, the houses, the river and part of the rice fields and forest.",
        "Use passive verbs of change: was built, was replaced by, was converted into, was reduced, was extended.",
      ],
      thesis: "The village was transformed from a farming community into a tourist destination, with new tourist facilities replacing farmland and forest, although the road, houses and river remained.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["riverside village, 2000 and 2025 → 'over a 25-year period'"] },
        { role: "Overview", idea: "Farming → tourism; what stayed.", develop: ["Tourist facilities added.", "Rice fields and forest smaller.", "Road, houses, river unchanged."] },
        { role: "Body 1", idea: "West of the main road.", develop: ["Northern half of the rice fields → hotel and car park.", "Remaining rice fields in the south."] },
        { role: "Body 2", idea: "East of the road and the river.", develop: ["Market → restaurants; homestays built where forest was; forest reduced.", "Riverside walk; jetty → boat pier; bridge across the river."] },
      ],
      language: ["was replaced by / was converted into", "to the west of the main road", "made way for", "was extended across the river", "remained unchanged"],
    },
    samples: [
      {
        approach: "West of the road, then east and the river",
        text: `The maps illustrate the changes that took place in a riverside village between 2000 and 2025.

Overall, the village was transformed from a farming community into a tourist destination. A number of facilities for visitors were built, mainly on former farmland and forest, whereas the main road, the houses and the river itself remained unchanged.

The most significant changes occurred to the west of the main road. In 2000, this area was entirely covered by rice fields, but by 2025 the northern part had made way for a large hotel and a car park beside it. As a result, the rice fields were reduced to well under half their original size and now occupy only the southern part of this area.

To the east of the road, the houses in the north remained, but the market next to them was replaced by restaurants. A row of homestays was built to the south of the houses, on land that had previously been part of the forest, which was therefore considerably smaller in 2025. Along the river, a footpath called the riverside walk was created, the old fishing jetty was replaced by a larger boat pier, and the main road was extended across the river by a new bridge.`,
        notes: {
          ta: "The overview gives the big picture (farming → tourism) and what stayed the same, the two things examiners look for in map tasks. Every change on the maps is reported accurately, including the reduction of the rice fields 'to well under half their original size', which matches the maps.",
          cc: "Organisation by area (west of the road; east of the road and the river) is the clearest approach for maps. Location phrases at the start of each paragraph and sentence ('To the east of the road', 'Along the river') guide the reader like a map.",
          lr: "Accurate language of change and place: 'was transformed', 'made way for', 'occupy', 'was replaced by', 'was extended across the river', 'to the south of'.",
          gra: "Passive forms in the past simple, past perfect in a relative clause ('land that had previously been part of the forest'), and a result clause. Every sentence is accurate.",
        },
      },
      {
        approach: "What was added, what was lost, what stayed",
        text: `The two maps show how a village beside a river changed over the 25 years from 2000 to 2025.

It is clear that the village developed significantly for tourism during this period. Several new buildings and facilities for visitors appeared, while the areas used for farming and the forest both shrank. However, the basic layout of the village, with its main road running north to the river, stayed the same.

The main additions were related to tourism. A hotel and a car park were constructed in the north-west corner of the village, and homestays were built in the centre of the eastern half. The market in the north-east was converted into restaurants. Along the riverbank, a new riverside walk was laid out, a boat pier replaced the small jetty, and a bridge was built to extend the main road to the far side of the river.

These developments came at the expense of green space. The rice fields to the west of the road, which had covered the whole area in 2000, were cut back to the southern part only, and the forest to the east lost its northern section to the homestays. The houses in the north-east and the river remained exactly as they were.`,
        notes: {
          ta: "A thematic structure (additions, losses, what stayed) that covers every change accurately and clearly separates them. The overview's mention of the unchanged layout is an important key feature.",
          cc: "'The main additions were related to tourism.' and 'These developments came at the expense of green space.' are topic sentences that link the two paragraphs logically (the second is the consequence of the first).",
          lr: "'Laid out', 'riverbank', 'came at the expense of', 'were cut back', 'the far side of the river', 'basic layout' are precise and natural.",
          gra: "Varied passive forms, a non-defining relative clause with past perfect ('which had covered the whole area in 2000'), and a coordinated list of three clauses with correct punctuation.",
        },
      },
    ],
  },
  {
    id: "t1-map-02",
    task: 1,
    type: "map",
    topic: "education",
    title: "Changes to a university campus",
    prompt: "The maps below show a university campus in 2010 and in 2025.",
    visuals: [
      {
        kind: "map",
        title: "University campus",
        maps: [
          {
            label: "2010",
            features: [
              { type: "trees", x: 6, y: 4, w: 24, h: 22, label: "Woodland" },
              { type: "road", x: 0, y: 30, w: 32, h: 5, label: "Entrance road" },
              { type: "building", x: 34, y: 22, w: 16, h: 18, label: "Library" },
              { type: "building", x: 56, y: 6, w: 28, h: 12, label: "Lecture halls" },
              { type: "building", x: 56, y: 24, w: 14, h: 14, label: "Admin" },
              { type: "sport", x: 4, y: 42, w: 44, h: 24, label: "Sports field" },
              { type: "car", x: 56, y: 44, w: 32, h: 20, label: "Car park" },
            ],
          },
          {
            label: "2025",
            features: [
              { type: "building", x: 6, y: 4, w: 24, h: 10, label: "Science building" },
              { type: "trees", x: 6, y: 15, w: 24, h: 11, label: "Woodland" },
              { type: "road", x: 0, y: 30, w: 32, h: 5, label: "Entrance road" },
              { type: "building", x: 34, y: 18, w: 18, h: 24, label: "Learning centre" },
              { type: "building", x: 56, y: 6, w: 28, h: 12, label: "Lecture halls" },
              { type: "building", x: 56, y: 24, w: 14, h: 14, label: "Admin" },
              { type: "building", x: 73, y: 24, w: 11, h: 10, label: "Café" },
              { type: "car", x: 4, y: 42, w: 20, h: 24, label: "Car park" },
              { type: "sport", x: 26, y: 46, w: 24, h: 20, label: "Sports field" },
              { type: "building", x: 56, y: 44, w: 32, h: 20, label: "Student housing" },
            ],
          },
        ],
      },
    ],
    plan: {
      thinking: [
        "North-west: half the woodland → science building. Centre: library → larger learning centre. East: café added; car park → student housing.",
        "South-west: the car park moved onto half of the sports field, which was reduced.",
        "Unchanged: entrance road, lecture halls, admin building.",
      ],
      thesis: "The campus was developed with more academic and residential buildings, at the cost of woodland and sports space, while the entrance road, lecture halls and admin building were unchanged.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["2010 and 2025 → 'over a fifteen-year period'"] },
        { role: "Overview", idea: "More buildings, less green space; some unchanged.", develop: ["New buildings.", "Car park relocated; sports field and woodland reduced."] },
        { role: "Body 1", idea: "Northern and central changes.", develop: ["Science building on northern woodland.", "Library → learning centre (larger).", "Café east of admin."] },
        { role: "Body 2", idea: "Southern changes.", develop: ["Car park → student housing (south-east).", "New car park on western half of sports field.", "Sports field roughly halved."] },
      ],
      language: ["was relocated", "was replaced by a larger…", "occupies", "at the expense of", "the north-western corner", "remained in place"],
    },
    samples: [
      {
        approach: "North and centre, then south",
        text: `The maps compare the layout of a university campus in 2010 and 2025.

Overall, the campus became more densely built up, with new academic, social and residential buildings, while the amount of woodland and space for sport decreased. The entrance road, the lecture halls and the administration building, however, remained unchanged.

In the northern and central parts of the campus, several changes took place. Half of the woodland in the north-west corner was cleared to make way for a new science building. The library in the centre of the campus was replaced by a larger learning centre, which extends further to the north and south than the old library did. In addition, a café was built to the east of the administration building.

The southern half of the campus was also redeveloped. The car park in the south-east was replaced by student housing, and a new, smaller car park was created on the western part of what had been the sports field. As a result, the sports field was reduced to around half its original size and now occupies only the area to the east of the new car park.`,
        notes: {
          ta: "All changes are reported accurately, and the overview gives the general direction of change plus what stayed the same. The detail that the new car park is 'smaller' and the sports field 'around half its original size' is a careful reading of the maps.",
          cc: "Organisation by area (north and centre, then south) with clear topic sentences. 'In addition' is used once to add a separate change; 'As a result' explains the effect of the new car park on the sports field.",
          lr: "'Densely built up', 'cleared to make way for', 'redeveloped', 'occupies' and accurate compass terms ('north-west corner', 'to the east of') are natural and precise.",
          gra: "Passive forms ('was cleared', 'was replaced by'), comparative clause ('further… than the old library did'), and a nominal relative clause ('what had been the sports field'). Full control.",
        },
      },
      {
        approach: "Buildings added, spaces lost",
        text: `The two maps show how a university campus was developed between 2010 and 2025.

The most noticeable change is that several new buildings were added, especially for teaching and accommodation. To make room for them, the woodland and the sports field were both reduced in size and the car park was moved. The lecture halls, administration building and entrance road stayed in the same place.

Three new buildings were constructed. A science building now stands on the northern half of the former woodland in the north-west, and a café has been added next to the administration building in the east of the campus. The largest development is a block of student housing in the south-east, on the site of the old car park. In addition, the library in the centre was rebuilt as a larger learning centre.

These developments led to a loss of open space. Only the southern half of the woodland remains, and the sports field has been cut back considerably, because the western part of it is now used as the campus car park. The entrance road from the west still leads directly to the centre of the campus, where it ends beside the new learning centre.`,
        notes: {
          ta: "Groups the changes by type and still mentions each one accurately, including a subtle detail: the entrance road now ends beside the new learning centre. The overview names both the additions and the losses, plus what stayed.",
          cc: "'Three new buildings were constructed.' and 'These developments led to a loss of open space.' link the paragraphs by cause and effect. 'In addition' introduces a different type of change (a rebuild rather than a new building), which is logical.",
          lr: "'To make room for', 'on the site of', 'was rebuilt as', 'cut back considerably', 'open space' are accurate and natural.",
          gra: "Accurate use of the present perfect and present simple to describe the current situation ('has been added', 'now stands', 'remains'), with past passives for the changes. Error-free.",
        },
      },
    ],
  },
  {
    id: "t1-map-03",
    task: 1,
    type: "map",
    topic: "cities",
    title: "A town centre for people, not cars",
    prompt: "The maps below show the centre of a town in 2005 and in 2025.",
    visuals: [
      {
        kind: "map",
        title: "Town centre",
        maps: [
          {
            label: "2005",
            features: [
              { type: "building", x: 4, y: 10, w: 30, h: 16, label: "Shops" },
              { type: "building", x: 38, y: 10, w: 22, h: 16, label: "Bank" },
              { type: "building", x: 64, y: 10, w: 32, h: 16, label: "Department store" },
              { type: "road", x: 0, y: 30, w: 100, h: 6, label: "High Street (traffic)" },
              { type: "car", x: 4, y: 40, w: 40, h: 22, label: "Car park" },
              { type: "building", x: 50, y: 40, w: 22, h: 22, label: "Bus station" },
              { type: "building", x: 76, y: 40, w: 20, h: 22, label: "Offices" },
            ],
          },
          {
            label: "2025",
            features: [
              { type: "building", x: 4, y: 10, w: 30, h: 16, label: "Shops" },
              { type: "building", x: 38, y: 10, w: 22, h: 16, label: "Café" },
              { type: "building", x: 64, y: 10, w: 32, h: 16, label: "Flats and shops" },
              { type: "path", x: 0, y: 30, w: 100, h: 6, label: "High Street (pedestrians only)" },
              { type: "area", x: 4, y: 40, w: 40, h: 22, label: "Town square" },
              { type: "trees", x: 8, y: 44, w: 10, h: 8 },
              { type: "building", x: 50, y: 40, w: 22, h: 22, label: "Bus station" },
              { type: "car", x: 76, y: 40, w: 20, h: 22, label: "Multi-storey car park" },
              { type: "road", x: 0, y: 64, w: 100, h: 5, label: "New ring road" },
            ],
          },
        ],
      },
    ],
    plan: {
      thinking: [
        "The main idea: traffic was moved out of the centre. The High Street became pedestrian-only and a ring road was built to the south.",
        "Changes north of the High Street: bank → café; department store → flats and shops. South: car park → town square with trees; offices → multi-storey car park.",
        "Unchanged: the row of shops in the north-west and the bus station.",
      ],
      thesis: "The town centre was made more pedestrian-friendly: cars were removed from the High Street and diverted to a new ring road, and open car parking was replaced by a public square.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["town centre, 2005 and 2025"] },
        { role: "Overview", idea: "From cars to people; what stayed.", develop: ["Pedestrianised; ring road.", "Shops and bus station unchanged."] },
        { role: "Body 1", idea: "Roads and parking.", develop: ["High Street pedestrianised; ring road in the south.", "Car park → town square; offices → multi-storey car park."] },
        { role: "Body 2", idea: "Buildings north of the High Street.", develop: ["Shops unchanged.", "Bank → café; department store → flats and shops."] },
      ],
      language: ["was pedestrianised", "was diverted to", "a multi-storey car park", "was converted into", "a public square", "the southern edge"],
    },
    samples: [
      {
        approach: "Transport, then buildings",
        text: `The maps illustrate how the centre of a town changed between 2005 and 2025.

Overall, the town centre was redesigned to favour pedestrians rather than cars. Traffic was removed from the High Street and redirected to a new ring road, and much of the space used for parking became a public square. The row of shops and the bus station, however, remained unchanged.

The most important changes concerned transport and parking. In 2005, the High Street, which runs from west to east through the middle of the area, was open to traffic, but by 2025 it had been pedestrianised. A new ring road was built along the southern edge of the town centre to carry the traffic instead. The large car park to the south-west of the High Street was turned into a town square with trees, and the offices in the south-east were demolished to make way for a multi-storey car park.

North of the High Street, the shops in the west stayed the same, but the other two buildings changed their use. The bank was converted into a café, and the department store in the north-east was replaced by a mixed development of flats and shops. The bus station, south of the High Street, was the only other building that remained exactly as it was.`,
        notes: {
          ta: "The overview identifies the purpose-like pattern of change ('to favour pedestrians rather than cars') from the visual evidence and notes what stayed the same. Each change is accurately located and described.",
          cc: "Grouping by theme (transport and parking, then buildings north of the street) gives each paragraph a clear central topic. Location phrases ('North of the High Street', 'in the south-east') lead each sentence, which makes the description easy to map.",
          lr: "'Pedestrianised', 'redirected', 'a mixed development', 'changed their use', 'demolished to make way for' show a wide, precise range for describing urban change.",
          gra: "Past perfect passive ('had been pedestrianised'), present simple for permanent geography ('which runs from west to east'), purpose infinitive ('to carry the traffic'), and accurate past passives. Error-free.",
        },
      },
      {
        approach: "North side, then south side",
        text: `The two maps show the layout of a town centre in 2005 and the changes that had been made to it by 2025.

It is clear that the town centre became a more pleasant space for people on foot. The High Street was closed to vehicles, a ring road was built, and a large outdoor car park was converted into a town square, while some buildings were given new uses.

The High Street itself, which divides the town centre into northern and southern halves, was the focus of the redevelopment. In 2005 it carried traffic, but in 2025 it was for pedestrians only, with vehicles instead using a new ring road to the south of the town centre.

On the northern side of the High Street, the row of shops in the west was unchanged, whereas the bank became a café and the department store in the east was rebuilt as flats with shops below. On the southern side, the most striking change was the replacement of the car park in the west by a town square planted with trees. The bus station in the middle remained in place, but the offices to its east gave way to a multi-storey car park, which provided parking close to the centre.`,
        notes: {
          ta: "Covers every change with accurate locations and includes the key unchanged features. 'Flats with shops below' is a reasonable interpretation of 'flats and shops' on the map, and the purpose-free description avoids speculation.",
          cc: "Organised from the central feature (the High Street) outwards to its two sides: 'On the northern side…' / 'On the southern side…'. The noun phrase 'the replacement of the car park… by a town square' is a sophisticated cohesive device.",
          lr: "'The focus of the redevelopment', 'gave way to', 'planted with trees', 'were given new uses' are idiomatic and precise.",
          gra: "Past perfect in the introduction for changes completed by 2025, nominalisation, 'with + noun + -ing' ('with vehicles instead using a new ring road'), and relative clauses. Full control.",
        },
      },
    ],
  },
  {
    id: "t1-map-04",
    task: 1,
    type: "map",
    topic: "culture",
    title: "A city park redesigned",
    prompt: "The maps below show a city park in 1995 and in 2025.",
    visuals: [
      {
        kind: "map",
        title: "City park",
        maps: [
          {
            label: "1995",
            features: [
              { type: "trees", x: 4, y: 4, w: 22, h: 28, label: "Woodland" },
              { type: "building", x: 34, y: 6, w: 12, h: 9, label: "Bandstand" },
              { type: "trees", x: 64, y: 4, w: 32, h: 22, label: "Woodland" },
              { type: "water", x: 30, y: 20, w: 30, h: 22, label: "Lake" },
              { type: "field", x: 4, y: 36, w: 22, h: 28, label: "Lawn" },
              { type: "sport", x: 64, y: 30, w: 32, h: 14, label: "Tennis courts" },
              { type: "path", x: 28, y: 46, w: 34, h: 3, label: "Path" },
              { type: "building", x: 42, y: 58, w: 14, h: 9, label: "Main gate" },
            ],
          },
          {
            label: "2025",
            features: [
              { type: "trees", x: 4, y: 4, w: 22, h: 28, label: "Woodland" },
              { type: "building", x: 34, y: 6, w: 12, h: 9, label: "Bandstand" },
              { type: "building", x: 48, y: 6, w: 12, h: 9, label: "Café" },
              { type: "trees", x: 64, y: 4, w: 32, h: 10, label: "Woodland" },
              { type: "sport", x: 64, y: 16, w: 32, h: 12, label: "Playground" },
              { type: "water", x: 30, y: 20, w: 30, h: 22, label: "Lake" },
              { type: "sport", x: 4, y: 36, w: 22, h: 12, label: "Outdoor gym" },
              { type: "field", x: 4, y: 50, w: 22, h: 14, label: "Lawn" },
              { type: "sport", x: 64, y: 30, w: 32, h: 24, label: "Football pitch" },
              { type: "path", x: 28, y: 46, w: 34, h: 3, label: "Path" },
              { type: "building", x: 42, y: 56, w: 14, h: 9, label: "Main gate" },
              { type: "path", x: 0, y: 66, w: 100, h: 3, label: "Cycle path" },
            ],
          },
        ],
      },
    ],
    plan: {
      thinking: [
        "Unchanged: the lake in the centre, the western woodland, the bandstand, the main gate and the path.",
        "Changes: café next to the bandstand; eastern woodland reduced for a playground; tennis courts → larger football pitch; half the lawn → outdoor gym; new cycle path along the south.",
        "Big idea: more facilities for active leisure and families, less green space in the east.",
      ],
      thesis: "The park gained a range of new leisure facilities, mainly for sport and families, while its central lake, western woodland and main entrance stayed the same.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["city park, 1995 and 2025 → 'thirty years'"] },
        { role: "Overview", idea: "More facilities; core unchanged.", develop: ["Sport and family facilities added.", "Lake, west woodland, bandstand, gate unchanged."] },
        { role: "Body 1", idea: "East side.", develop: ["Woodland reduced; playground.", "Tennis courts → bigger football pitch."] },
        { role: "Body 2", idea: "North, west and south.", develop: ["Café next to bandstand.", "Outdoor gym on northern half of the lawn.", "Cycle path along the southern edge."] },
      ],
      language: ["was replaced by a larger…", "was added", "was reduced to make room for", "along the southern edge", "the centrepiece of the park"],
    },
    samples: [
      {
        approach: "East, then the rest",
        text: `The maps compare the layout of a city park in 1995 and in 2025.

Overall, the park was modernised with a range of new facilities for sport and leisure, particularly in its eastern half. Despite these changes, its central features, including the lake, the western woodland, the bandstand and the main gate, remained in place.

The eastern side of the park changed the most. In 1995, it consisted of a large area of woodland in the north-east with tennis courts to the south of it. By 2025, the woodland had been reduced to a narrow strip along the northern edge, and a children's playground had been built in the space created. The tennis courts were also replaced by a football pitch, which covers a considerably larger area.

There were also several smaller changes elsewhere. A café was opened next to the bandstand, to the north of the lake. In the south-west, the northern half of the lawn was turned into an outdoor gym, leaving a smaller lawn to the south. Finally, a cycle path was added along the southern boundary of the park, while the original path between the lawn and the lake was kept.`,
        notes: {
          ta: "Accurate and complete. The overview captures the type of change (new sport and leisure facilities, especially in the east) and lists the key unchanged features, which is essential for a Band 9 map description.",
          cc: "The area that changed most gets its own paragraph; 'There were also several smaller changes elsewhere' introduces the rest logically. 'Finally' is used once, appropriately, for the last item in a sequence of changes.",
          lr: "'Was modernised', 'a narrow strip along the northern edge', 'in the space created', 'southern boundary' are precise and natural.",
          gra: "Past perfect passive ('had been reduced', 'had been built'), a non-defining relative clause in the present ('which covers a considerably larger area'), and a participle of result ('leaving a smaller lawn'). Error-free.",
        },
      },
      {
        approach: "What was kept, what was added",
        text: `The two maps show how a park in a city was redesigned over a thirty-year period, from 1995 to 2025.

It is clear that the park became much better equipped for active leisure, with new sports and play facilities and a café. However, its basic character was preserved: the lake remained at its centre, and the woodland in the west, the bandstand and the main gate were all retained.

Several features stayed exactly the same. The lake still occupies the middle of the park, with the bandstand to its north and the main gate to the south. The woodland in the north-west and the path running south of the lake were also unchanged.

The new facilities were mostly added at the expense of green space. On the eastern side, the tennis courts gave way to a full-sized football pitch, and much of the woodland to the north of them was cleared for a children's playground. On the western side, an outdoor gym now takes up part of what used to be the lawn. Other additions include a café beside the bandstand and a cycle path that runs along the entire southern edge of the park.`,
        notes: {
          ta: "A kept/added structure that reports every change and every unchanged feature accurately. 'At the expense of green space' is a valid observation from the maps (woodland and lawn both shrank).",
          cc: "'Several features stayed exactly the same.' / 'The new facilities were mostly added at the expense of green space.' create a clear two-part structure. Reference to positions ('to its north', 'north of them') is precise and unambiguous.",
          lr: "'Better equipped', 'basic character was preserved', 'were retained', 'gave way to', 'takes up part of what used to be' show a wide, sophisticated and natural range.",
          gra: "Mixture of present simple for the current layout and past simple passive for changes, a nominal relative clause ('what used to be the lawn'), and 'with + noun' phrases. Full control.",
        },
      },
    ],
  },
  {
    id: "t1-map-05",
    task: 1,
    type: "map",
    topic: "cities",
    title: "From industrial site to neighbourhood",
    prompt: "The maps below show an industrial area beside a canal in 2000 and the same area after redevelopment in 2025.",
    visuals: [
      {
        kind: "map",
        title: "Canal-side area",
        maps: [
          {
            label: "2000",
            features: [
              { type: "road", x: 0, y: 3, w: 100, h: 4, label: "Railway" },
              { type: "building", x: 6, y: 14, w: 40, h: 24, label: "Factory" },
              { type: "building", x: 52, y: 14, w: 20, h: 24, label: "Warehouse" },
              { type: "car", x: 76, y: 14, w: 20, h: 24, label: "Lorry park" },
              { type: "water", x: 0, y: 43, w: 100, h: 6, label: "Canal" },
              { type: "area", x: 6, y: 54, w: 88, h: 12, label: "Empty land" },
            ],
          },
          {
            label: "2025",
            features: [
              { type: "road", x: 0, y: 3, w: 100, h: 4, label: "Railway" },
              { type: "building", x: 44, y: 7, w: 12, h: 5, label: "Station" },
              { type: "building", x: 6, y: 14, w: 20, h: 24, label: "Apartments" },
              { type: "building", x: 28, y: 14, w: 18, h: 10, label: "Shops" },
              { type: "building", x: 28, y: 26, w: 18, h: 12, label: "Health centre" },
              { type: "building", x: 52, y: 14, w: 20, h: 24, label: "Arts centre" },
              { type: "trees", x: 76, y: 14, w: 20, h: 24, label: "Park" },
              { type: "path", x: 0, y: 40, w: 100, h: 3, label: "Canal path" },
              { type: "water", x: 0, y: 43, w: 100, h: 6, label: "Canal" },
              { type: "building", x: 6, y: 56, w: 40, h: 10, label: "Houses" },
              { type: "building", x: 52, y: 56, w: 20, h: 10, label: "School" },
              { type: "sport", x: 76, y: 56, w: 18, h: 10, label: "Playing field" },
            ],
          },
        ],
      },
    ],
    plan: {
      thinking: [
        "The big change: an industrial area became a residential neighbourhood with services.",
        "North of the canal: factory → apartments, shops, health centre; warehouse → arts centre (converted, same building); lorry park → park; new station on the railway.",
        "South of the canal: empty land → houses, school, playing field. New canal path.",
        "Unchanged: railway line and canal.",
      ],
      thesis: "The area changed from an industrial zone into a residential neighbourhood with homes, services and green space, while the railway and canal remained.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["industrial area → 'factory district'; redevelopment"] },
        { role: "Overview", idea: "Industry → homes and services; what stayed.", develop: ["All industrial uses gone.", "Railway and canal kept."] },
        { role: "Body 1", idea: "North of the canal.", develop: ["Station added.", "Factory → apartments, shops, health centre.", "Warehouse → arts centre; lorry park → park."] },
        { role: "Body 2", idea: "Canal and south.", develop: ["Canal path along the north bank.", "Empty land → houses, school, playing field."] },
      ],
      language: ["was demolished", "was converted into", "redeveloped", "residential", "on the north bank", "was laid out"],
    },
    samples: [
      {
        approach: "North of the canal, then south",
        text: `The maps show how an industrial area beside a canal was redeveloped between 2000 and 2025.

Overall, the area was transformed from an industrial zone into a residential neighbourhood with housing, public services, a cultural venue and green space. The only features that remained unchanged were the railway line in the north and the canal itself.

North of the canal, all of the industrial sites were given new uses. The large factory was demolished and replaced by three buildings: apartments in the west, and shops and a health centre to the east of them. The warehouse was converted into an arts centre, while the lorry park in the north-east became a park with trees. In addition, a new station was opened on the railway line, roughly in the middle of the area.

The canal and the land to the south of it also changed considerably. A footpath was created along the northern bank of the canal, and the empty land on the southern side, which had not been used in 2000, was developed. It now contains a row of houses in the west, a school in the middle and a playing field in the east.`,
        notes: {
          ta: "The overview names the overall transformation and what stayed the same. Every change is accurately reported, and the distinction between buildings that were demolished (factory) and converted (warehouse) shows a precise reading of the maps.",
          cc: "Two paragraphs divided by the canal, which is the clearest geographical boundary. Within paragraphs, location phrases ('in the west', 'to the east of them', 'directly to the north of the new shops') sequence the information from west to east.",
          lr: "'Industrial zone', 'residential neighbourhood', 'cultural venue', 'were given new uses', 'was developed' are precise and natural.",
          gra: "Varied passive forms, a colon introducing a list, a non-defining relative clause with past perfect ('which had not been used in 2000'), and present simple for the current layout. Error-free.",
        },
      },
      {
        approach: "Housing, services, green space",
        text: `The two maps compare a canal-side industrial area in 2000 with the same area after it had been redeveloped by 2025.

It is evident that the area lost all of its industrial functions and became a place to live. Housing, community facilities and green spaces replaced the factory, the warehouse, the lorry park and the empty land, whereas the railway and the canal stayed as they were.

In terms of housing, apartments were built on the western part of the old factory site, north of the canal, and a row of houses was constructed on the formerly empty land to the south of it. Services for residents were also provided. Shops and a health centre occupy the eastern part of the former factory site, a school stands in the middle of the southern area, and a new station on the railway gives the neighbourhood its own transport link.

Green and leisure spaces were added as well. The lorry park in the north-east was turned into a park, and a playing field was laid out in the south-east, next to the school. The old warehouse was kept but converted into an arts centre, and a path was created along the northern side of the canal.`,
        notes: {
          ta: "A thematic organisation (housing, services, green and leisure spaces) that covers every feature accurately. The overview's 'lost all of its industrial functions and became a place to live' is a precise summary of the maps.",
          cc: "'In terms of housing', 'Services for residents were also provided', 'Green and leisure spaces were added as well' give each part a clear topic. Spatial references are always clear despite the thematic order.",
          lr: "'Industrial functions', 'community facilities', 'formerly empty land', 'its own transport link', 'was laid out' are natural and exact.",
          gra: "Past perfect passive in the introduction ('after it had been redeveloped'), accurate past passives, present simple for the current layout, and coordination of three clauses in one sentence. Full control.",
        },
      },
    ],
  },
];
