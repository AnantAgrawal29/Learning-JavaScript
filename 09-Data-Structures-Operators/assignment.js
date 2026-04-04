// link for assignments -  https://jonas.io/assignments/

// Destructuring Arrays
const books = [
  {
    title: 'Algorithms',
    author: ['Robert Sedgewick', 'Kevin Wayne'],
    publisher: 'Addison-Wesley Professional',
    publicationDate: '2011-03-24',
    edition: 4,
    keywords: [
      'computer science',
      'programming',
      'algorithms',
      'data structures',
      'java',
      'math',
      'software',
      'engineering',
    ],
    pages: 976,
    format: 'hardcover',
    ISBN: '9780321573513',
    language: 'English',
    programmingLanguage: 'Java',
    onlineContent: true,
    thirdParty: {
      goodreads: {
        rating: 4.41,
        ratingsCount: 1733,
        reviewsCount: 63,
        fiveStarRatingCount: 976,
        oneStarRatingCount: 13,
      },
    },
    highlighted: true,
  },
  {
    title: 'Structure and Interpretation of Computer Programs',
    author: [
      'Harold Abelson',
      'Gerald Jay Sussman',
      'Julie Sussman (Contributor)',
    ],
    publisher: 'The MIT Press',
    publicationDate: '2022-04-12',
    edition: 2,
    keywords: [
      'computer science',
      'programming',
      'javascript',
      'software',
      'engineering',
    ],
    pages: 640,
    format: 'paperback',
    ISBN: '9780262543231',
    language: 'English',
    programmingLanguage: 'JavaScript',
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 4.36,
        ratingsCount: 14,
        reviewsCount: 3,
        fiveStarRatingCount: 8,
        oneStarRatingCount: 0,
      },
    },
    highlighted: true,
  },
  {
    title: "Computer Systems: A Programmer's Perspective",
    author: ['Randal E. Bryant', "David Richard O'Hallaron"],
    publisher: 'Prentice Hall',
    publicationDate: '2002-01-01',
    edition: 1,
    keywords: [
      'computer science',
      'computer systems',
      'programming',
      'software',
      'C',
      'engineering',
    ],
    pages: 978,
    format: 'hardcover',
    ISBN: '9780130340740',
    language: 'English',
    programmingLanguage: 'C',
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 1010,
        reviewsCount: 57,
        fiveStarRatingCount: 638,
        oneStarRatingCount: 16,
      },
    },
    highlighted: true,
  },
  {
    title: 'Operating System Concepts',
    author: ['Abraham Silberschatz', 'Peter B. Galvin', 'Greg Gagne'],
    publisher: 'John Wiley & Sons',
    publicationDate: '2004-12-14',
    edition: 10,
    keywords: [
      'computer science',
      'operating systems',
      'programming',
      'software',
      'C',
      'Java',
      'engineering',
    ],
    pages: 921,
    format: 'hardcover',
    ISBN: '9780471694663',
    language: 'English',
    programmingLanguage: 'C, Java',
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 3.9,
        ratingsCount: 2131,
        reviewsCount: 114,
        fiveStarRatingCount: 728,
        oneStarRatingCount: 65,
      },
    },
  },
  {
    title: 'Engineering Mathematics',
    author: ['K.A. Stroud', 'Dexter J. Booth'],
    publisher: 'Palgrave',
    publicationDate: '2007-01-01',
    edition: 14,
    keywords: ['mathematics', 'engineering'],
    pages: 1288,
    format: 'paperback',
    ISBN: '9781403942463',
    language: 'English',
    programmingLanguage: null,
    onlineContent: true,
    thirdParty: {
      goodreads: {
        rating: 4.35,
        ratingsCount: 370,
        reviewsCount: 18,
        fiveStarRatingCount: 211,
        oneStarRatingCount: 6,
      },
    },
    highlighted: true,
  },
  {
    title: 'The Personal MBA: Master the Art of Business',
    author: 'Josh Kaufman',
    publisher: 'Portfolio',
    publicationDate: '2010-12-30',
    keywords: ['business'],
    pages: 416,
    format: 'hardcover',
    ISBN: '9781591843528',
    language: 'English',
    thirdParty: {
      goodreads: {
        rating: 4.11,
        ratingsCount: 40119,
        reviewsCount: 1351,
        fiveStarRatingCount: 18033,
        oneStarRatingCount: 1090,
      },
    },
  },
  {
    title: 'Crafting Interpreters',
    author: 'Robert Nystrom',
    publisher: 'Genever Benning',
    publicationDate: '2021-07-28',
    keywords: [
      'computer science',
      'compilers',
      'engineering',
      'interpreters',
      'software',
      'engineering',
    ],
    pages: 865,
    format: 'paperback',
    ISBN: '9780990582939',
    language: 'English',
    thirdParty: {
      goodreads: {
        rating: 4.7,
        ratingsCount: 253,
        reviewsCount: 23,
        fiveStarRatingCount: 193,
        oneStarRatingCount: 0,
      },
    },
  },
  {
    title: 'Deep Work: Rules for Focused Success in a Distracted World',
    author: 'Cal Newport',
    publisher: 'Grand Central Publishing',
    publicationDate: '2016-01-05',
    edition: 1,
    keywords: ['work', 'focus', 'personal development', 'business'],
    pages: 296,
    format: 'hardcover',
    ISBN: '9781455586691',
    language: 'English',
    thirdParty: {
      goodreads: {
        rating: 4.19,
        ratingsCount: 144584,
        reviewsCount: 11598,
        fiveStarRatingCount: 63405,
        oneStarRatingCount: 1808,
      },
    },
    highlighted: true,
  },
];

const [firstBook, secondBook] = books;
const [, , thirdBook] = books;
// console.log(firstBook);
// console.log(secondBook);
// console.log(thirdBook);

const ratings = [
  ['rating', 4.19],
  ['ratingsCount', 144584],
];

const [[, rating], [, ratingsCount]] = ratings;
// console.log(rating, ratingsCount);

const ratingStars = [63405, 1808];
const [fiveStarRatings, oneStarRating, threeStarRating = 0] = ratingStars;
// console.log(fiveStarRatings, oneStarRating, threeStarRating);

// Destructuring Objects

const { title, author, ISBN } = books[0];
const { keywords: tags } = books[0];
// console.log(title, author, ISBN, tags);

const { language, programmingLanguage = 'unknown' } = books[6];
// console.log(language, programmingLanguage);

let bookTitle = 'unknown';
let bookAuthor = 'unknown';

({ title: bookTitle, author: bookAuthor } = books[0]);
// console.log(bookTitle, bookAuthor);

const {
  thirdParty: {
    goodreads: { rating: bookRating },
  },
} = books[0];
// console.log(bookRating);

function printBookInfo({ title, author, year = 'year unknown' }) {
  console.log(`${title} by ${author}, ${year}`);
}

// printBookInfo({
//   title: 'Algorithms',
//   author: 'Robert Sedgewick',
//   year: '2011',
// });

// Spread Operator
bookAuthors = [...books[0].author, ...books[1].author];
// console.log(bookAuthors);

function spellWord(str) {
  console.log(...str);
}
// spellWord('JavaScript');

const [mainKeyword, ...rest] = books[0].keywords;
// console.log(mainKeyword);
// console.log(rest);

const { publisher: bookPublisher, ...restOfTheBook } = books[1];
// console.log(bookPublisher);
// console.log(restOfTheBook);

// Rest parameter
function printBookAuthorsCount(title, ...authors) {
  console.log(`The book ${title} has ${authors.length} authors`);
}
// printBookAuthorsCount('Algorithms', 'Robert Sedgewick', 'Kevin Wayne');

// Short Circuiting
function hasExamplesInJava(book) {
  return book.programmingLanguage == 'Java' || 'no data available';
}
// console.log(hasExamplesInJava(books[1]));

// for (b in books) {
//   books[b].onlineContent &&
//     console.log(`${books[b].title} provides online content.`);
// }

// Nullish Coalescing Operator
// for (b in books) {
//   books[b].onlineContent ??
//     console.log(`${books[b].title} provides no data about its online content.`);
// }

// Logical assignment operators
// for (b in books) {
//   books[b].edition ??= 1;
// }

// for (b in books) {
//   books[b].highlighted &&= books[b].thirdParty.goodreads.rating > 4.2;
// }

// Looping Arrays
let pageSum = 0;
for (b of books) pageSum += b.pages;
const allAuthors = [];
for (b of books)
  typeof b.author == 'object'
    ? allAuthors.push(...b.author)
    : allAuthors.push(b.author);

// for (const [index, author] of allAuthors.entries()) {
//   console.log(`${index + 1}. ${author}`);
// }

// Object Literals
const bookData = [
  ['title', 'Computer Networking: A Top-Down Approach'],
  ['author', ['James F. Kurose', 'Keith W. Ross']],
  ['publisher', 'Addison Wesley'],
];

const newBook = {
  [bookData[0][0]]: bookData[0][1],
  [bookData[1][0]]: bookData[1][1],
  [bookData[2][0]]: bookData[2][1],
};
// console.log(newBook);

//Optional Chaining
function getFirstKeyword(books) {
  return books.keywords?.[0];
}

// Looping Objects
const entries = [];

for (const property of Object.keys(books[0].thirdParty.goodreads))
  entries.push([property]);
// console.log(entries);

for (const [index, value] of Object.values(
  books[0].thirdParty.goodreads,
).entries())
  entries[index].push(value);
// console.log(entries);

const entries2 = Object.entries(books[0].thirdParty.goodreads);
// console.log(entries2);

// Sets

let allKeywords = [];
for (const b of books) allKeywords.push(...b.keywords);
// console.log(allKeywords);

const uniqueKeywords = new Set(allKeywords);
// console.log(uniqueKeywords);

uniqueKeywords.add('coding');
uniqueKeywords.add('science');
uniqueKeywords.delete('business');
// console.log(uniqueKeywords);

const uniquesKeywordsArr = [...uniqueKeywords];
// console.log(uniquesKeywordsArr);
uniqueKeywords.clear();
// console.log(uniqueKeywords);

// Maps
const bookMap = new Map([
  ['title', 'Clean Code'],
  ['author', 'Robert C. Martin'],
]);
// bookMap.set('pages', 464);
// console.log(bookMap);
// console.log(`${bookMap.get('title')} by ${bookMap.get('author')}`);
// console.log(bookMap.size);
// console.log(bookMap.has('author') && 'The author of the book is known');

// Map Iteration
const firstBookMap = new Map(Object.entries(books[0]));
// console.log(firstBookMap);

// for (const [key, value] of firstBookMap)
//   if (typeof value == 'number') console.log(key);

// Working with strings
const isbn = books[0].ISBN;
// console.log(isbn[6], isbn[4], isbn[9], isbn[8]);
const quote =
  'A computer once beat me at chess, but it was no match for me at kick boxing';
// console.log(quote.indexOf('chess'));
// console.log(quote.slice(-6));

function isContributor(author) {
  if (author.includes('Contributor')) return true;
  return false;
}

// console.log(isContributor(books[1].author[2]));
// console.log(isContributor(books[1].author[1]));

function normalizeAuthorName(author) {
  return isContributor(author)
    ? author.slice(0, author.lastIndexOf(' '))
    : author;
}
// console.log(normalizeAuthorName(books[1].author[2]));
// console.log(normalizeAuthorName(books[1].author[1]));

const bookCategories =
  'science;computing;computer science;algorithms;business;operating systems;networking;electronics';

function logBookCategories(categories) {
  for (const category of categories.split(';')) console.log(category);
}

// logBookCategories(bookCategories);

function getKeywordsAsString(books) {
  const keys = [];
  for (const key of books) keys.push(...key.keywords);
  console.log([...new Set(keys)].join(';'));
}
// getKeywordsAsString(books);
const bookChapters = [
  ['The Basics', 14],
  ['Sorting', 254],
  ['Searching', 372],
  ['Graphs', 526],
  ['Strings', 706],
];

function logBookChapters(chapters) {
  for (const [name, number] of chapters)
    console.log(`${name.padEnd(20, '_')} ${number}`);
}
logBookChapters(bookChapters);
