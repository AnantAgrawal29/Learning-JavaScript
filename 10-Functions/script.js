'use strict';
// Default Parameters

const bookings = [];

function createBooking(flightNum, numPassengers = 1, price = 199) {
  const booking = {
    flightNum,
    numPassengers,
    price: price * numPassengers,
  };
  //   console.log(booking);
  bookings.push(booking);
}

const flight = 'LH123';
const anant = {
  name: 'Anant Agrawal',
  passport: 24739479284,
};

createBooking(flight);
createBooking(flight, 2, 800);
createBooking(flight, 2);
createBooking(flight, 5);
createBooking(flight, undefined, 1000);

function checkIn(flightNum, passenger) {
  flightNum = 'LH999';
  passenger.name = 'Mr. ' + passenger.name;
  if (passenger.passport === 24739479284) alert('Checked in');
  else alert('Wrong passport!');
}

// checkIn(flight, anant);
// console.log(flight); // string not changed
// console.log(anant); // object property changed
const newPassport = function (person) {
  person.passport = Math.trunc(Math.random() * Math.pow(10, 11));
  // console.log(person);
};
newPassport(anant);
// checkIn(flight, anant);

// Important
// JavaScript does not have pass by reference or call by reference
// We can store functions in variables, pass function as parameter and
// return function from functions
// call methods on functions

// First class functions
// first class citizens, simply values, type of object
// functions being treated as values which makes existence of higher order function possible

// Higher order functions
// function that receives another functions as an argument, that returns a new function or both
// Eg: addEventListener is a higher order function
// addEventListener('click', function()), here function is called as call back function

const oneWord = str => str.replace(/ /g, '').toLowerCase();

const upperFirstWord = function (str) {
  const [first, ...others] = str.split(' ');
  return [first.toUpperCase(), ...others].join(' ');
};

const transformer = function (str, fn) {
  console.log('Original String:', str);
  console.log('Transformed string:', fn(str));
  console.log('Transformed by:', fn.name); // provides name of function
};
// transformer('Javascript is the best!', upperFirstWord);
// transformer('Javascript is the best!', oneWord);

const greet = function (greeting) {
  return function (name) {
    console.log(`${greeting} ${name}`);
  };
};
const greetArr = greeting => name => console.log(`${greeting} ${name}`);

const greeterHey = greet('Hey');
// greeterHey('Jonas');
// greet('Hey')('Anant');

const lufthansa = {
  airline: 'Lufthansa',
  iataCode: 'LH',
  bookings: [],
  book(flightNum, name) {
    console.log(
      `${name} booked a seat on ${this.airline} flight ${this.iataCode}${flightNum}`,
    );
    this.bookings.push({
      flight: `${this.iataCode}${flightNum}`,
      name,
    });
  },
};

// lufthansa.book(239, 'Jonas');
const book = lufthansa.book;
const eurowings = {
  airline: 'Eurowings',
  iataCode: 'EW',
  bookings: [],
  // book,
};

// eurowings.book(144, 'Anant'); // different method for doing the same as below

// Does not work because this is undefined
// book(23, 'Sarah Williams');

// IMPORTANT - call, apply and bind method
// book.call(lufthansa, 23, 'Sarah Williams'); // mentions the object to define the this keyword

// book.apply(eurowings, [144, 'Anant']); // takes array of arguments

// book.bind(lufthansa)(26, 'Steven'); // binds returns a function with this defined to the mentioned object

const bookLH = book.bind(lufthansa);
const bookEW = book.bind(eurowings);
const bookEW23 = book.bind(eurowings, 23); // partial application - a part of the function arguments is already applied
// bookEW23('Martha');
// bookEW23('Manan');

// with event listeners
lufthansa.planes = 300;
lufthansa.buyPlane = function () {
  console.log(this);
  this.planes++;
  console.log(this.planes);
};

// document.querySelector('.buy').addEventListener('click', lufthansa.buyPlane); // this keyword pointing to caller not to lufthansa
document
  .querySelector('.buy')
  .addEventListener('click', lufthansa.buyPlane.bind(lufthansa)); // bind fixes the problem

// Partial Application as told before on line 124
const addTax = (rate, value) => value + value * rate;
// console.log(addTax(0.1, 200));

const addVat = addTax.bind(null, 0.23);
const addVatArr = value => addTax(0.23, value);

// console.log(addVat(100));
// console.log(addVatArr(100));
// console.log(addVat(23));

///////////////////////////////////////
// Coding Challenge #1

/* 
Let's build a simple poll app!

A poll has a question, an array of options from which people can choose, and an array with the number of replies for each option. This data is stored in the starter object below.

Here are your tasks:

1. Create a method called 'registerNewAnswer' on the 'poll' object. The method does 2 things:
  1.1. Display a prompt window for the user to input the number of the selected option. The prompt should look like this:
        What is your favourite programming language?
        0: JavaScript
        1: Python
        2: Rust
        3: C++
        (Write option number)
  
  1.2. Based on the input number, update the answers array. For example, if the option is 3, increase the value AT POSITION 3 of the array by 1. Make sure to check if the input is a number and if the number makes sense (e.g answer 52 wouldn't make sense, right?)
2. Call this method whenever the user clicks the "Answer poll" button.
3. Create a method 'displayResults' which displays the poll results. The method takes a string as an input (called 'type'), which can be either 'string' or 'array'. If type is 'array', simply display the results array as it is, using console.log(). This should be the default option. If type is 'string', display a string like "Poll results are 13, 2, 4, 1". 
4. Run the 'displayResults' method at the end of each 'registerNewAnswer' method call.

HINT: Use many of the tools you learned about in this and the last section 😉

BONUS: Use the 'displayResults' method to display the 2 arrays in the test data. Use both the 'array' and the 'string' option. Do NOT put the arrays in the poll object! So what shoud the this keyword look like in this situation?

BONUS TEST DATA 1: [5, 2, 3]
BONUS TEST DATA 2: [1, 5, 3, 9, 6, 1]

GOOD LUCK 😀
*/

const poll = {
  question: 'What is your favourite programming language?',
  options: ['0: JavaScript', '1: Python', '2: Rust', '3: C++'],
  // This generates [0, 0, 0, 0]. More in the next section 😃
  answers: new Array(4).fill(0),
  displayResults(type = 'array') {
    if (type?.toLowerCase() === 'array') console.log(this.answers);
    else if (type?.toLowerCase() === 'string')
      console.log(`Poll results are ${this.answers.join(', ')}`);
  },
  registerNewAnswer() {
    let num = Number(
      prompt(
        `${this.question}\n${this.options.join('\n')}(Write option number)`,
      ),
    );
    num < this.answers.length && typeof num == 'number' && this.answers[num]++;
    this.displayResults();
    this.displayResults('string');
  },
};

document
  .querySelector('.poll')
  .addEventListener('click', poll.registerNewAnswer.bind(poll));

// BONUS
// poll.displayResults.call({ answers: [5, 2, 3] }, 'string');
// poll.displayResults.call({ answers: [1, 5, 3, 9, 6, 1] }, 'string');

// Immediately Invoked Function Expressions (IIFE)
// Encapsulation and Privacy
// (function () {
//   const isPrivate = 23;
//   console.log('This will never run again');
// })();
// (() => console.log('This will never run again'))();
// not used anymore

// what people use instead ,let const inside block as they are block scoped
{
  const isPrivate = 23;
}

// Closures

const secureBooking = function () {
  let passengers = 0;
  return function () {
    passengers++;
    console.log(`${passengers} passengers`);
  };
};

const booker = secureBooking();
booker();
booker();
console.dir(booker); // check Scopes property

// the above lines are able to access the passengers variable inside secureBooking function
// this shouldn't be possible as the EC of secureBooking has already popped of from stack
// but it is possible because of the inside closure function accessing the variable
// so it is not garbage collected and lives in the heap indefinitely
// the booker function's variable environment(VE) contains th EC of secureBooking function

///////////////////////////////////////
// Coding Challenge #2

/* 
This is more of a thinking challenge than a coding challenge 🤓

Take the IIFE below and at the end of the function, attach an event listener that changes the color of the selected h1 element ('header') to blue, each time the BODY element is clicked. Do NOT select the h1 element again!

And now explain to YOURSELF (or someone around you) WHY this worked! Take all the time you need. Think about WHEN exactly the callback function is executed, and what that means for the variables involved in this example.

GOOD LUCK 😀
*/

(function () {
  const header = document.querySelector('h1');
  header.style.color = 'red';
  document.body.addEventListener('click', function () {
    header.style.color = 'blue';
  });
})();
