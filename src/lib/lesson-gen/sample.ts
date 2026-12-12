/**
 * A ready-made AI answer for demo mode (no AI key): lets the generator be clicked through and
 * tested end to end. Used only when NEXT_PUBLIC_DEMO_MODE=1 and no AI key is set.
 */
import type { Practice, Reading, Story } from "./format";

export const SAMPLE_STORY: Story = {
  title: "Little libraries on every street",
  excerpt: "A wooden box, a few shelves and a simple rule: take a book, leave a book. Why are tiny street libraries popping up in cities around the world?",
  paragraphs: [
    "Imagine walking to school and finding a small wooden box on a post by the road. Inside, there are twenty or thirty books, and a sign says: \"Take a book, leave a book.\" There is no librarian, no card and no fee. This is a little free library, and there are now thousands of them in towns and cities around the world.",
    "The idea is very simple. A family, a school or a café builds a box with a door to keep out the rain. Neighbours put in books that they have finished, and anyone can take one home. Some people bring the book back later, but many keep it and leave a different one instead. In this way, the books move slowly around the neighbourhood.",
    "Supporters say these tiny libraries help children to read more. In many homes there are very few books, and the nearest public library may be far away or closed in the evening. A box on the street is open all day and all night. Children can choose a book by themselves, without asking an adult or paying any money.",
    "Little libraries also bring people together. Neighbours who have never spoken start to chat while they look through the shelves. Some boxes have a notebook where readers write a short review or a thank-you message. Others share seeds, puzzles or toys as well as books, and a few even have a small bench next to them.",
    "However, not everyone is happy with the idea. Some librarians worry that city councils will use street boxes as an excuse to spend less money on real libraries, which offer computers, classes and expert help. Other people point out that the boxes are often found in rich areas, where families already own a lot of books.",
    "So, are little free libraries a good thing? Most people agree that they cannot replace a public library. But as a friendly way to share stories and meet the neighbours, a wooden box on a post can make a big difference to a street.",
  ],
  vocab: [
    { word: "librarian", meaning: "a person who works in a library and helps people find books", example: "There is no librarian, no card and no fee" },
    { word: "fee", meaning: "money that you pay for a service", example: "no card and no fee" },
    { word: "neighbourhood", meaning: "the area around your home and the people who live there", example: "the books move slowly around the neighbourhood" },
    { word: "supporter", meaning: "a person who agrees with an idea and wants it to succeed", example: "Supporters say these tiny libraries help children to read more" },
    { word: "review", meaning: "a short piece of writing that says what you think of something", example: "readers write a short review" },
    { word: "worry", meaning: "to feel that something bad may happen", example: "Some librarians worry that city councils will use street boxes" },
    { word: "excuse", meaning: "a reason that you give to explain or hide something", example: "as an excuse to spend less money" },
    { word: "replace", meaning: "to take the place of something", example: "they cannot replace a public library" },
  ],
  quiz: [
    { question: "What is the rule of a little free library?", correct: "Take a book, leave a book.", wrong: ["Pay one dollar for each book.", "Only children can take books.", "Return every book in a week."] },
    { question: "How do the books move around the neighbourhood?", correct: "People take books home and leave different ones.", wrong: ["A librarian carries them.", "The city council moves the boxes.", "Children post them to friends."] },
    { question: "Why can a street library help children?", correct: "It is open all the time and free.", wrong: ["It has computers and classes.", "Teachers choose the books.", "It is always next to a school."] },
    { question: "What do some boxes have for readers' messages?", correct: "a notebook", wrong: ["a computer", "a phone", "a radio"] },
    { question: "What do some librarians worry about?", correct: "Councils may spend less on real libraries.", wrong: ["The boxes will be too heavy.", "People will steal the wood.", "Children will read too much."] },
  ],
};

export const SAMPLE_READING: Reading = {
  tfng: [
    { statement: "You need a library card to use a little free library.", answer: "FALSE" },
    { statement: "Some readers keep the book they take.", answer: "TRUE" },
    { statement: "The first little free library was built in a school.", answer: "NOT GIVEN" },
    { statement: "Street libraries are always found in poor areas.", answer: "FALSE" },
  ],
  ynng: [],
  headings: [
    { paragraph: "B", correct: "How the system works", wrong: ["A problem with the weather", "Why councils love the idea", "Books for sale"] },
    { paragraph: "D", correct: "More than just books", wrong: ["Closed at night", "A new kind of school", "The cost of a box"] },
    { paragraph: "E", correct: "Some reasons for concern", wrong: ["A great success everywhere", "How to build a box", "Children's favourite books"] },
  ],
  completion: [
    { sentence: "Neighbours leave books that they have ___.", answer: "finished" },
    { sentence: "A public library may be far away or ___ in the evening.", answer: "closed" },
    { sentence: "Some boxes also share seeds, puzzles or ___.", answer: "toys" },
    { sentence: "Real libraries offer computers, classes and ___.", answer: "expert help" },
  ],
};

export const SAMPLE_PRACTICE: Practice = {
  grammar: {
    title: "can / cannot for possibility and ability",
    examples: ["Anyone **can** take one home.", "Children **can** choose a book by themselves.", "They **cannot** replace a public library."],
    tip: "Use *can* + verb (no *to*) to say that something is possible or allowed, and *cannot* (or *can't*) for the negative. Try it: \"In my town, people ____ borrow books from ____.\"",
  },
  talk: [
    "Do you like reading books? What was the last book you read?",
    "Are there libraries near your home in Vietnam? How often do you go?",
    "Would a little free library work on your street? Why or why not?",
    "Do you think people will still read paper books in twenty years?",
  ],
  write: "Would you like a little free library on your street? Explain why or why not, and say which books you would put in it.",
  task1: {
    intro: "The table below shows the number of little free libraries in four towns and the average number of books taken from each box per week",
    columns: ["Town", "Number of boxes", "Books taken per box per week"],
    rows: [
      ["Northfield", "12", "35"],
      ["Riverside", "40", "18"],
      ["Hillview", "25", "22"],
      ["Lakeside", "6", "41"],
    ],
  },
  task2: "Some people think that free street libraries are a good way to encourage reading. Others think governments should spend more money on public libraries instead. Discuss both views and give your own opinion.",
};

export const SAMPLE_TOPICS = [
  "Why people collect things: stamps, cards and memories",
  "Night markets: how cities change after dark",
  "Should homework be banned in primary schools?",
  "The science of laughing: why we laugh with friends",
  "Repair cafés: fixing things instead of throwing them away",
  "Learning a musical instrument as an adult",
];
