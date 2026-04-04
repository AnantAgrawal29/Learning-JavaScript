'use strict';
// JS  - High Level,Garbage collected,Interpreted or jit compiled,Multi-Paradigm,Prototype based object oriented,dynamic,first class functions,single threaded,non blocking event loop.
// Paradigm - approach and structure of code - POP, OOP, FP(functional programming)
// JS Engine -> heap and call stack, call back queue and web apis
// heap for storing objects
// stack for execution contexts
// event loop causes jit(just in time) compilation which makes javascript fast
// code -> parsing -> ast(abstract syntax tree) -> compilation -> execution -> optimization-> compilation and process repeats
// web apis - like dom
// call back queue contains call back functions like addEventListener('click', function)

// execution contexts(EC) are environment in which a piece of javascript is executed
// compilation -> creation of global execution context -> execution of top level code -> execution of functions and waiting for callbacks
// one global EC
// one EC per function
// EC contains variable environment > let,const var | functions | arguments , scope chain and this keyword
// arguments and this keyword are not in arrow function
// Scoping - how program variables are arranged and accessed
// Lexical Scoping is controlled by placement of function and blocks in the code
// three types of scope -> global,function,block
// var is function scoped and let,const are block scoped
// every scope always has access to all the variables from its outer scopes -> Scope Chain
// when a variable not in current scope, engine looks up in the scope chain until it finds the variable it looking for - variable lookup
// Hoisting - Hoisting in JavaScript is the behavior where variable and function declarations are moved to the top of their containing scope during compilation, allowing them to be used before they are defined in code.
// var is using hoisting with primary value of undefined and let and const do not
// var is also stored in the window object
// Temporal Dead Zone," which is the period between entering a scope and the point where a variable declared with let or const is initialized—accessing it before initialization causes an error.

function calcAge(birthYear) {
  const age = 2037 - birthYear;

  function printAge() {
    let output = `${firstName}, you are ${age}, born in ${birthYear}`;
    console.log(output);

    if (birthYear >= 1981 && birthYear <= 1996) {
      var millenial = true;
      // Creating NEW variable with same name as outer scope's variable
      const firstName = 'Steven';

      // Reasssigning outer scope's variable
      output = 'NEW OUTPUT!';

      const str = `Oh, and you're a millenial, ${firstName}`;
      console.log(str);

      function add(a, b) {
        return a + b;
      }
    }
    // console.log(str);
    console.log(millenial);
    // console.log(add(2, 3));
    console.log(output);
  }
  printAge();

  return age;
}

const firstName = 'Jonas';
// calcAge(1991);
// console.log(age);
// printAge();

///////////////////////////////////////
// Hoisting and TDZ in Practice

// Variables
// console.log(me);
// console.log(job);
// console.log(year);

var me = 'Jonas';
let job = 'teacher';
const year = 1991;

// Functions
// console.log(addDecl(2, 3));
// console.log(addExprr(2, 3));
// console.log(addArrow);
// console.log(addArrow(2, 3));

function addDecl(a, b) {
  return a + b;
}

const addExprr = function (a, b) {
  return a + b;
};

var addArrow = (a, b) => a + b;

// Example
// console.log(undefined);
// if (!numProducts) deleteShoppingCart();

var numProducts = 10;

function deleteShoppingCart() {
  console.log('All products deleted!');
}

///////////////////////////////////////
// The this Keyword in Practice
// console.log(this);

// const calcAge = function (birthYear) {
//   console.log(2037 - birthYear);
//   console.log(this); // this is undefined as it os of this function
// };
// calcAge(1991);

const calcAgeArrow = birthYear => {
  console.log(2037 - birthYear);
  console.log(this); // lexical this - window object in arrow function
};
// calcAgeArrow(1980);

const jonas = {
  year: 1991,
  calcAge: function () {
    // calcAge is a method of an object while the above calcAgeArrow is a function
    console.log(this);
    console.log(2037 - this.year);
  },
};
// jonas.calcAge();

const matilda = {
  year: 2017,
};

matilda.calcAge = jonas.calcAge;
// matilda.calcAge(); // uses matilda's year property

const f = jonas.calcAge;
// f(); // cannot access the f.year as it doesn't exist

///////////////////////////////////////
// Regular Functions vs. Arrow Functions
// var firstName = 'Matilda';

const jonass = {
  firstName: 'Jonas',
  year: 1991,
  calcAge: function () {
    // console.log(this);
    console.log(2037 - this.year);

    // Solution 1
    // const self = this; // self or that
    // const isMillenial = function () {
    //   console.log(self);
    //   console.log(self.year >= 1981 && self.year <= 1996);
    // };

    // Solution 2
    const isMillenial = () => {
      // arrow function
      console.log(this);
      console.log(this.year >= 1981 && this.year <= 1996);
    };
    isMillenial(); // when regular function call then this is undefined
  },

  greet: () => {
    console.log(this);
    console.log(`Hey ${this.firstName}`);
  },
};
// jonass.greet();
// jonass.calcAge();

// arguments keyword - does not exist in arrow functions
const addExpr = function (a, b) {
  console.log(arguments);
  return a + b;
};
// addExpr(2, 5);
// addExpr(2, 5, 8, 12);

var addArrow = (a, b) => {
  console.log(arguments);
  return a + b;
};
// addArrow(2, 5, 8);

///////////////////////////////////////
// Primitives vs. Objects in Practice

// Primitive types
let lastName = 'Williams';
let oldLastName = lastName;
lastName = 'Davis';
// console.log(lastName, oldLastName);

// Reference types and memory allocation
// Memory cycle - allocate memory -> use memeory -> release memory
// stack stores primitive data type values and reference to non primitive data types or objects
// heap stores objects

const jessica = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
  family: ['Alice', 'Bob'],
};

// Shallow copy
// copying each property of an object with spread operator
const jessicaCopy = { ...jessica }; // spread operator
const jessicaCopy1 = jessica; // without spread operator
const jessicaCopy2 = Object.assign({}, jessica); // same as above

// Deep Copy
const jessicaClone = structuredClone(jessica); // correct way known as deep clone and stores different object address for family object of jessica

// spread operator causes problems when we have another object inside an object (like family array in jessica object) and when we change the properties of that object it changes on both spread one as well as original

jessica.lastName = 'Davis';
jessica.family.push('John');
jessica.family.push('Mary');

// console.log(jessica, jessicaCopy, jessicaCopy1, jessicaCopy2, jessicaClone);
