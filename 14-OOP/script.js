'use strict';

// Constructor function, arrow functions can't be used
const Person = function (firstName, birthYear) {
  this.firstName = firstName;
  this.birthYear = birthYear;

  // Never make a maethod in the constructor function
  this.calcAge = function () {
    console.log(2037 - this.birthYear);
  };
};

const jonas = new Person('Jonas', 1991);
const matilda = new Person('Matilda', 2017);
const jack = new Person('Jack', 1975);
// 1. New {} is created
// 2. function is called, this = {}
// 3. {} linked to prototype
// 4. function automatically return {}

// console.log(jonas);
// console.log(matilda, jack);
// console.log(jonas instanceof Person); // checks if jonas is an instance of Person

// Prototypes
// console.log(Person.prototype);
Person.prototype.calcAge = function () {
  console.log(2037 - this.birthYear);
};

// jonas.calcAge();
// matilda.calcAge();
// jack.calcAge();

// proto property to access prototype
// console.log(jonas.__proto__);
// console.log(jonas.__proto__ === Person.prototype);

// console.log(Person.prototype.isPrototypeOf(jonas));
// console.log(Person.prototype.isPrototypeOf(matilda));
// console.log(Person.prototype.isPrototypeOf(Person));
// Person.prototype is not the prototype of Person but the prototype of the objects from Person constructor

// Own properties
Person.prototype.species = 'Homo Sapiens';
// console.log(jonas.species, matilda.species);
// console.log(jonas.hasOwnProperty('firstName'));
// console.log(jonas.hasOwnProperty('species'));

// console.log(jonas.__proto__); // Person Prototype Constructor
// console.log(jonas.__proto__.__proto__); // Object Prototype Constructor
// console.log(jonas.__proto__.__proto__.__proto__); // null
// Object Prototype Constructor is the last thing in prototype chain
// console.dir(Person.prototype.constructor);

const arr = [3, 4, 7, 4, 5, 6, 7];
// console.log(arr.__proto__);
// console.log(arr.__proto__ === Array.prototype);
// console.log(arr.__proto__.__proto__);

// Don't do this
Array.prototype.unique = function () {
  return [...new Set(this)];
};

// console.log(arr.unique());
const h1 = document.querySelector('h1');
// console.dir(x => x + 1);
