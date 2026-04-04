//Variables
let js = 'amazing';
alert(40 + 8 + 23 - 10);
console.log(js);

const firstName = 'Anant';
console.log(firstName);

//1st excersize
const country = 'India';
const continent = 'Asia';
let population = 13;

console.log(country);
console.log(continent);
console.log(population);

//Data Types
let isPrime = true;
console.log(isPrime);
console.log(typeof isPrime);

isPrime = 'Yes!';
console.log(isPrime);
console.log(typeof isPrime);
console.log(typeof null);

//2nd excersize
const isIsland = false;
let language;

console.log(typeof isIsland);
console.log(typeof population);
console.log(typeof country);
console.log(typeof language);

//let, const and var
// let age;
// // Error
// //const birthYear;
// // const needs to be initialized no matter what
// const birthYear = 1991;
// console.log(birthYear);
const lastName = 'Agrawal';
// console.log(lastName);

//3rd excersize
language = 'Hindi';

//Basic Operators
const d = new Date();
const currentYear = d.getFullYear();
const ageAnant = currentYear - 2004;
const ageManan = currentYear - 2005;
console.log(ageAnant);
console.log(ageAnant * 2, ageAnant / 10, 2 ** 3);
console.log(firstName + ' ' + lastName);
// rest are basic operations of +, -, *, /, **, %, ++, --, +=, -=, *=, /=

//4th excersize

const halfPopulation = population / 2;
//population++;
console.log(population);
console.log(population > 6);
console.log(population < 33);
const description = `${country} is in ${continent} and its ${population} million people speak ${language}`;
console.log(description);

//Operator Precedence
let x, y;
x = y = 25 - 10 + 5;
console.log(x, y);
let avgAge = (ageAnant + ageManan) / 2;
console.log(avgAge);

//Coding Challenge #1
massMark = 95;
heightMark = 1.88;
massJohn = 85;
heightJohn = 1.76;

const BMIMark = massMark / heightMark ** 2;
const BMIJohn = massJohn / heightJohn ** 2;
console.log(BMIMark, BMIJohn);

//Strings and Template Literals
const job = 'student';
const birthYear = 2004;
const anant =
  "I'm " +
  firstName +
  ', a ' +
  (currentYear - birthYear) +
  ' years old ' +
  job +
  '!';
console.log(anant);
const anantNew = `I'm ${firstName}, a ${
  currentYear - birthYear
} years old ${job}!`;
console.log(`Just a regular string...`);
console.log(`String
    multiple
    lines
    `);

const age = 21;
if (age >= 18) console.log(`Anant can start driving 🚗`);
else console.log(`Anant is too young. Wait another ${18 - age} years`);

//Coding Challenge #2
if (BMIJohn > BMIMark)
  console.log(`John's BMI (${BMIJohn}) is higher than Mark's (${BMIMark})`);
else console.log(`Mark's BMI (${BMIMark}) is higher than John's (${BMIJohn})`);

//5th excersize
if (population < 33)
  console.log(
    `${country}'s population is ${33 - population} million below average`,
  );
else console.log(`${country}'s population is above average`);

//Type Coversion and Coercion
let inputYear = '2004';
console.log(Number(inputYear), inputYear);
console.log(Number('Jonas'));
console.log(typeof NaN);
console.log(String(23), 23);

console.log('23' - '10' - 3);
console.log('1' + 1); // + is a special operator

//6th excersize
console.log('9' - '5'); // -> ?
console.log('19' - '13' + '17'); // -> ?
console.log('19' - '13' + 17); // -> ?
console.log('123' < 57); // -> ?
console.log(5 + 6 + '4' + 9 - 4 - 2); // -> ?

//Truthy and falsy values
// 0, undefined,'', NaN, null are the only falsy values
console.log(
  Boolean(0),
  Boolean(undefined),
  Boolean(null),
  Boolean(NaN),
  Boolean(''),
  Boolean({}),
);

// Equality operator
console.log(18 == '18', 18 === '18');
// ==(loose) does type conversion and ===(strict) does not
// const favourite = Number(prompt("What's your favourite number?"));
// if(favourite !== 23)
//     console.log("Why not 23?");

//7th excersize
// const numNeighbours = Number(prompt('How many neighbour countries does your contry have?'));
// if(numNeighbours == 1)
//     console.log('Only 1 border');
// else if(numNeighbours > 1) // relative operators do type conversion
//     console.log('More than 1 border');
// else
//     console.log('No borders');

//Logical Operators
const hasDriversLicense = true; // A
const hasGoodVision = true; // B

console.log(hasDriversLicense && hasGoodVision);
console.log(hasDriversLicense || hasGoodVision);
console.log(!hasDriversLicense);

if (hasDriversLicense && hasGoodVision) {
  console.log('Sarah is able to drive!');
} else {
  console.log('Someone else should drive...');
}

const isTired = false;
console.log(hasDriversLicense && hasGoodVision && isTired);

if (hasDriversLicense && hasGoodVision && !isTired) {
  console.log('Sarah is able to drive!');
} else {
  console.log('Someone else should drive...');
}

//8th excersize
if (language == 'english' && population < 50 && !isIsland) {
  console.log(`You should live in ${country} :)`);
} else {
  console.log(`${country} does not meet your criteria :(`);
}

//Coding Challenge #3
let Dolphins = [96, 108, 89];
let Koalas = [89, 91, 110];
let scoreDophins = 0;
let scoreKoalas = 0;
for (let x = 0; x < 3; x++) {
  scoreDophins += Dolphins[x];
  scoreKoalas += Koalas[x];
}
scoreDophins /= 3;
scoreKoalas /= 3;
console.log(scoreDophins, scoreKoalas);
if (scoreDophins > scoreKoalas) console.log('Dolphins win the trophy');
else if (scoreDophins < scoreKoalas) console.log('Koalas win the trophy');
else console.log('Both win the trophy');
