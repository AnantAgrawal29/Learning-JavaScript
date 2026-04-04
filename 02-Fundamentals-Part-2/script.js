'use strict';

let hasDriverLicense = false;
const passTest = true;

if (passTest) hasDriverLicense = true;
if (hasDriverLicense) console.log('I can drive');

// Function Declaration
function logger() {
  console.log('My name is Jonas');
}

logger();
logger();
logger();

function fruitProcessor(apples, oranges) {
  console.log(apples, oranges);
  const juice = `Juice with ${apples} apples and ${oranges} oranges.`;
  return juice;
}
console.log(fruitProcessor(5, 0));

// Function Expression
const calcAge2 = function (birthyear) {
  return 2037 - birthyear;
};
console.log(calcAge2(1991));

// Arrow Function
const calcAge3 = birthYear => 2037 - birthYear;
console.log(calcAge3(1991));

// Arrays

const friend1 = 'Michael';
const friend2 = 'Steven';
const friend3 = 'Peter';

// const friends = [friend1, friend2, friend3];
const friends = Array(friend1, friend2, friend3);
console.log(friends);
console.log(friends.length);
console.log(friends[2]);

// push adds element to last
console.log(friends.push('Jay'), friends); // returns the length of array
// unshift adds element to first pos
console.log(friends.unshift('John'), friends); // returns the length of array
console.log(friends.pop(), friends); // removes last element and returns it
console.log(friends.shift(), friends); // removes first element and returns it
console.log(friends.indexOf('Michael'));
console.log(friends.includes('Michael'));
console.log(friends.includes('john'));

// Objects

const jonas = {
  firstName: 'Jonas',
  lastName: 'Schmedtmann',
  age: 2037 - 1991,
  birthYear: 1991,
  job: 'teacher',
  friends: ['Michael', 'Peter', 'Steven'],
  hasDriversLicense: true,

  // Object Methods
  calcAge: function () {
    console.log(this);
    return 2037 - this.birthYear;
  },

  getSummary: function () {
    return `${this.firstName} is a ${this.calcAge()}-year old ${
      this.job
    }, and he has ${this.hasDriversLicense ? 'a' : 'no'} driver's license.`;
  },
};

console.log(jonas);
console.log(jonas.lastName);
console.log(jonas['lastName']);

const name_key = 'Name';
console.log(jonas['first' + name_key]);
console.log(jonas['last' + name_key]);

// const interestedIn = prompt(
//   "What do you want to know about Jonas? Choose between firstName, lastName, age, job, or friends?"
// );

// if (jonas[interestedIn]) console.log(jonas[interestedIn]);
// else
//   console.log(
//     "Wrong request! Choose between firstName, lastName, age, job, and friends"
//   );

jonas.location = 'Portugal';
jonas['twitter'] = '@jonasschemdtmann';
console.log(jonas);

console.log(jonas.calcAge());
console.log(jonas['calcAge']());
console.log(jonas.getSummary());

// loops

for (let i = 0; i < 5; i++) {
  console.log(i);
}

let jonasArray = [
  'jonas schemdtmann',
  46,
  'teacher',
  ['Michael', 'Peter', 'Steven'],
  true,
];

let types = [];

for (let i = 0; i < jonasArray.length; i++) {
  types[i] = typeof jonasArray[i];
}
console.log(jonasArray);
console.log(types);

let dice = Math.trunc(Math.random() * 6) + 1;
console.log(dice);
while (dice != 6) {
  //   debugger;
  console.log('You rolled a', dice);
  dice = Math.trunc(Math.random() * 6) + 1;
}
