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

// ES6 Classes
// class declaration
class PersonCl {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }

  // Methods will be added to .prototype property
  calcAge() {
    console.log(2037 - this.birthYear);
  }

  // setter
  set fullName(name) {
    if (name.includes(' ')) this._fullName = name;
    else alert(`${name} is not a full name!`);
  }

  // getter
  get fullName() {
    return this._fullName;
  }

  // static method
  static hey() {
    console.log('Hey there 👋');
  }
}
const jessica = new PersonCl('Jessica Davis', 1996);
// console.log(jessica);
// jessica.calcAge();

// console.log(jessica.__proto__ === PersonCl.prototype);

PersonCl.prototype.greet = function () {
  console.log(`Hey, ${this.fullName}`);
};

// jessica.greet();

// Classes are NOT hoisted
// class is first class citizens
// classes are executed in strict mode

// Getters and Setters
const account = {
  owner: 'Jonas',
  movements: [200, 530, 120, 300],

  get latest() {
    return this.movements.slice(-1).pop();
  },

  set latest(mov) {
    this.movements.push(mov);
  },
};

// console.log(account.latest); // get
account.latest = 100; // set
// console.log(account.movements);

// Static methods
// console.log(Array.from(document.querySelectorAll('h1')));

// here from method is attached to constructor Array and not to any object made from array prototype

// same for the hey function below
// PersonCl.hey();
// jessica.hey(); // gives an error

// Object.create()

const PersonProto = {
  calcAge() {
    console.log(2037 - this.birthYear);
  },

  init(name, birthYear) {
    this.name = name;
    this.birthYear = birthYear;
  },
};

const steven = Object.create(PersonProto);
// console.log(steven);
steven.init('Steven', 2002);
// steven.calcAge();
// console.log(steven.__proto__); // PersonProto

const sarah = Object.create(PersonProto);
sarah.init('Sarah', 1979);
// console.log(sarah);

// Inheritance
const Student = function (firstName, birthYear, course) {
  Person.call(this, firstName, birthYear);
  this.course = course;
};

// Creating connection, Linking Prototypes
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.introduce = function () {
  console.log(`My name is ${this.firstName} and I study ${this.course}`);
};

const mike = new Student('Mike', 1989, 'Science');
// console.log(mike);

// Prototype Chain
// console.log(mike instanceof Object);
// console.log(mike instanceof Person);
// console.log(mike instanceof Student);

// console.log(mike.__proto__); // Student, wrongly showed as Person on chrome
// console.log(mike.__proto__.__proto__); // Object

// console.dir(Student.prototype.constructor); // Person
// mike.introduce();
// mike.calcAge();

// Inheritance in ES6 Classes
class StudentCl extends PersonCl {
  // constructor should be defined when you need to add more properties to the child class otherwise no need for constructor
  constructor(fullName, birthYear, course) {
    super(fullName, birthYear);
    this.course = course;
  }

  introduce() {
    console.log(`My name is ${this.fullName} and I study ${this.course}`);
  }

  calcAge() {
    console.log(
      `I'm ${2037 - this.birthYear} years old, but as a student feel more like ${2037 - this.birthYear + 10}`,
    );
  }
}

const john = new StudentCl('John Maverick', 2020, 'Medical');
// console.log(john);
// console.log(john.__proto__);
// john.introduce();
// john.calcAge();

const StudentProto = Object.create(PersonProto);

StudentProto.init = function (name, birthYear, course) {
  PersonProto.init.call(this, name, birthYear);
  this.course = course;
};

StudentProto.introduce = function () {
  console.log(`My name is ${this.name} and I study ${this.course}`);
};

const jay = Object.create(StudentProto);
jay.init('Jay', 1990, 'Computer Science');
// console.log(jay);
// jay.introduce();
// jay.calcAge();

// Bankist app example class

// Encapsulation : ES2022 onwards
// Public fields
// Private fields
// Public methods
// Private methods

class Account {
  // Public fields
  locale = navigator.language;
  bank = 'Bankist';

  // Private Fields
  #movements = []; // use # for making private
  #pin;

  constructor(owner, currency, pin) {
    this.owner = owner;
    this.currency = currency;

    // Private Field
    this.#pin = pin;

    // this.movements = [];
    // this.locale = navigator.language;

    // console.log(`Thanks for opening an account, ${owner}`);
  }

  // Public interface API, public method
  getMovements() {
    return this.#movements;
  }

  deposit(val) {
    this.#movements.push(val);
    return this;
  }

  get balance() {
    return this.#movements.reduce((acc, mov) => acc + mov, 0);
  }

  withdraw(val) {
    this.deposit(-val);
    return this;
  }

  // Private Method
  #approveLoan(val) {
    return val <= 0.1 * this.balance;
  }

  requestLoan(val) {
    if (this.#approveLoan(val)) {
      this.deposit(val);
      console.log('Loan approved');
    } else console.log('Loan not approved');
    return this;
  }
}

const acc1 = new Account('Jonas', 'EUR', 1111);
acc1.deposit(250);
acc1.withdraw(140);
// console.log(acc1);
// console.log(acc1.balance);
// console.log(acc1.#movements); // error
// acc1.requestLoan(1000);
// acc1.requestLoan(10);
// acc1.#approveLoan(1000); // error

// Method Chaining
// return this at end of function which you want to be chainable
const movements = acc1
  .deposit(100)
  .withdraw(250)
  .deposit(1000)
  .deposit(205)
  .withdraw(1000)
  // .requestLoan(1000)
  .getMovements(); // getMovements is not chainable
// console.log(movements);
