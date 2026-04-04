'use strict';

// Data needed for a later exercise
const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

// Data needed for first part of the section
const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],
  order: function (starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },
  openingHours: {
    thu: {
      open: 12,
      close: 22,
    },
    fri: {
      open: 11,
      close: 23,
    },
    sat: {
      open: 0, // Open 24 hours
      close: 24,
    },
  },
  orderDelivery: function ({
    starterIndex = 1,
    mainIndex = 0,
    time = '20:00',
    address,
  }) {
    console.log(
      `Order received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to ${address} at ${time}`,
    );
  },
  orderPasta: function (ing1, ing2, ing3) {
    console.log(
      `Here is your declicious pasta with ${ing1}, ${ing2} and ${ing3}`,
    );
  },
  orderPizza: function (mainIngredient, ...otherIngredient) {
    // otherIngredient is a rest parameter
    console.log(mainIngredient);
    console.log(otherIngredient);
  },
};

const arr = [2, 3, 4];
const a = arr[0];
const b = arr[1];
const c = arr[2];

// Destructuring of Array

const [x, y, z] = arr;
// console.log(x, y, z);
// console.log(arr);

let [main, , secondary] = restaurant.categories;
// console.log(main, secondary);

// Switching variables
// [main, secondary] = [secondary, main];
// console.log(main, secondary);

const [starter_dish, main_dish] = restaurant.order(2, 0);
// console.log(starter_dish, main_dish);

// Destructuring of Objects

// restaurant.orderDelivery({
//   time: '22:30',
//   address: 'Via del Sole, 21',
//   mainIndex: 2,
//   starterIndex: 2,
// });

const { name, openingHours, categories } = restaurant;
// console.log(name, openingHours, categories);
// renaming values
const {
  name: restaurantName,
  openingHours: hours,
  categories: tags,
} = restaurant;
// console.log(restaurantName, hours, tags);

// default values
const { menu = [], starterMenu: starters = [] } = restaurant;
// console.log(menu, starters);

// Mututaing variables
let a1 = 111;
let b1 = 999;
const obj = { a: 23, b: 7, c: 14 };

// use of parenthesis is important as {} braces indicate code block and code block cannot be assigned to something
({ a1, b1 } = obj);
// console.log(obj);

// Nested Objects
const {
  fri: { open, close },
} = openingHours;
// console.log(open, close);
// check restaurant orderDelivery function

// Spread Operator - Unpacking - ... on RIGHT
// the big difference between spread operator and destructuring is that the spread operator takes all the elements from the array and it also doesn't create new variables and as a consequence, we can only use it in places where we would otherwise write values separated by commas.

const ar = [7, 8, 9];

// const badNewsArr = [1, 2, ar[0], ar[1], ar[2]];
const badNewsArr = [1, 2, ...ar];
// console.log(badNewsArr);

const newMenu = [...restaurant.mainMenu, 'Gnocci'];
// console.log(newMenu);

// Copy Array
const mainMenuCopy = [...restaurant.mainMenu];
// Join 2 arrays

const menu1 = [...restaurant.starterMenu, ...restaurant.mainMenu];
// console.log(menu1);

// Iterables
const str = 'abcde';
const letters = [...str, 'f', 'g'];
// console.log(letters);
// console.log(...letters);
// console.log(...str);

//  multiple values separated by a comma are usually only expected when we pass arguments into a function, or when we build a new array.

// console.log(`${...str} something`); // Unexpected Token Error

// const ingredients = [
//   prompt("Let's make pasta! Ingredient 1?"),
//   prompt('Ingredient 2?'),
//   prompt('Ingredient 3?'),
// ];
// console.log(ingredients);
// restaurant.orderPasta(...ingredients);

// Objects
const newRestaurant = {
  foudation: 1998,
  ...restaurant,
  fouder: 'Guiseppe',
};
// console.log(newRestaurant);

const restaurantCopy = { ...restaurant }; // makes a deep copy
restaurantCopy.name = 'Ristorante Roma';
// console.log(restaurantCopy.name);
// console.log(restaurant.name);

// Rest arguments as on LEFT
// Objects
const { sat, ...weekdays } = restaurant.openingHours;
// console.log(weekdays);

// Functions
const add = function (...numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) sum += numbers[i];
  console.log(sum);
};

// add(2, 3);
// add(4, 5, 6, 7);
// add(8, 9, 1, 3, 5, 6, 2);
// const x1 = [23, 5, 7];
// add(...x1);

// restaurant.orderPizza('cheese', 'onion', 'capsicum');

// Spread operator - where we would write values separated by commas
// REST Parameter - where we would write variables separated by commas

// Short circuiting or short circuit evaluation - logical operators

// OR operator - truthy value - set default values
// console.log(3 || 'Jonas');
// console.log('' || 'Jonas');
// console.log(true || 0);
// console.log(undefined || null);
// console.log(undefined || 0 || '' || 'Hello' || 23 || null);

// AND Operator - falsy values - execute code in second operand if first is true
// console.log(0 && 'Jonas');
// console.log('Hello' && 23 && null && 'Jonas');

// if (restaurant.orderPizza) {
//   restaurant.orderPizza('mushrooms', 'spinach');
// }

// restaurant.orderPizza && restaurant.orderPizza('mushrooms', 'spinach');

// Nullish Coalescing Operator ??
restaurant.numGuests = null;

// only for null or undefined
const guessCorrect = restaurant.numGuests ?? 10;
// console.log(guessCorrect);

// Logical Assignment Operator
const rest1 = {
  name: 'Sagar Ratna',
  numGuests: 20,
};

const rest2 = {
  name: 'El Chico',
  owner: 'Me',
};

rest1.numGuests ||= 10; // rest1.numGuests = rest1.numGuests || 10;
rest2.numGuests ||= 10; // rest2.numGuests = rest2.numGuests || 10;

rest1.numGuests ??= 10; // rest1.numGuests = rest1.numGuests ?? 10;
rest2.numGuests ??= 10; // rest2.numGuests = rest2.numGuests ?? 10;

rest1.owner &&= 'Anonymous'; // && returns the first falsy value, here rest1.owner is undefined so it is returned, but &&= only assigns value if it is truthy
rest2.owner &&= 'Anonymous'; // && returns the first falsy value, here rest2.owner is defined so the last value is returned

// console.log(rest2);
// console.log(rest1);

// Looping Arrays
// for (const element of menu1.entries()) {
//   // entries function Returns an iterable of key, value pairs for every entry in the array containing index and value
//   console.log(`${element[0] + 1} : ${element[1]}`);
// }

// for (const [index, item] of menu1.entries()) {
//   console.log(`${index + 1} : ${item}`);
// }

// Enhanced Object literals
const o = {
  name: 'something',
  // ES6 Enhanced object literal
  openingHours, // automatically assigns name to the property with name of variable
  add, // automatically assigns predefined function without writing property name
  subtract(num1, num2) {
    // we don't need to write the function keyword for defining a method in object
    return num1 - num2;
  },
};

// Optional Chaining (?.)
// console.log(openingHours.sat?.close); // returns the property
// console.log(openingHours.s?.close); // returns undefined as s is not defined
// console.log(openingHours.s.close); // returns error , result of not using optional chaining

const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
// for (const day of days) {
//   const open = openingHours[day]?.open;
//   console.log(
//     `On day ${day} we ${open ? `open at ${open} hour` : 'are closed'}`,
//   );
// }

// console.log(restaurant.order?.(0, 1) ?? ''); // optional chaining for checking if method exists
// console.log(restaurant.o?.(0, 1) ?? "method doesn't exist"); // optional chaining for checking if method exists
// console.log(days[0]?.open ?? 'days array empty'); // check if element of array has method/property

// Looping through Objects

// Properties
const properties = Object.keys(openingHours);
let openStr = `We are open on ${properties.length} days - `;
for (const day of properties) {
  openStr += `${day}, `;
}
// console.log(openStr);

// Values

const values = Object.values(openingHours);
// console.log(values);
// console.log(Object.entries(openingHours)); // returns an array of property and value pairs in array form

// for (const [key, { open, close }] of Object.entries(openingHours))
//   console.log(`We open on ${key} at ${open} and close at ${close}`);

// Sets - unique values
const ordersSet = new Set([
  'Pizza',
  'Pasta',
  'Pasta',
  'Burger',
  'Pizza',
  'Noodles',
]);

// Basic Functions
// console.log(ordersSet);
// console.log(new Set('Jonas')); // set of characters in string
// console.log(new Set()); // empty set
// console.log(ordersSet.size);
// console.log(ordersSet.has('Bread'));
// console.log(ordersSet.has('Pizza'));
// ordersSet.add('Garlic Bread');
// ordersSet.add('Garlic Bread');
// ordersSet.delete('Pizza');
// ordersSet.delete('Bread'); // was not inside but didn't return any error
// console.log(ordersSet);

// for (const order of ordersSet) {
//   console.log(order);
// }

const staff = ['Waiter', 'Chef', 'Waiter', 'Manager', 'Chef', 'Waiter'];
let staffSet = new Set(staff);
// console.log(staffSet);
staffSet = [...new Set(staff)];
// console.log(staffSet);

// New operators on set

const italianFoods = new Set([
  'pasta',
  'gnocchi',
  'tomatoes',
  'olive oil',
  'garlic',
  'basil',
]);

const mexicanFoods = new Set([
  'tortillas',
  'beans',
  'rice',
  'tomatoes',
  'avocado',
  'garlic',
]);

const commonFoods = italianFoods.intersection(mexicanFoods);
// console.log(commonFoods);
// console.log([...commonFoods]); // set to array

const italianMexicanUnion = italianFoods.union(mexicanFoods);
// console.log([...italianMexicanUnion]); // set to array
// console.log([...new Set([...italianFoods, ...mexicanFoods])]); // what union function does

const uniqueItalianFoods = italianFoods.difference(mexicanFoods);
// console.log(uniqueItalianFoods); // removes mexicanFoods elements from italianFoods set

const uniqueMexicanFoods = mexicanFoods.difference(italianFoods);
// console.log(uniqueMexicanFoods);

const uniqueItalianMexicanFoods =
  italianFoods.symmetricDifference(mexicanFoods); // removes intersection elements
// console.log(uniqueItalianMexicanFoods);

// Maps
// key value pairs, keys can have any type

const rest = new Map();
rest
  .set('name', 'Classico Italiano')
  .set(1, 'Firenze Italy')
  .set(2, 'Lisbon Portugal')
  .set('categories', ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'])
  .set('open', 11)
  .set('close', 23)
  .set(true, 'We are open :D')
  .set(false, 'We are closed :(');
// console.log(rest.get('name'));
// console.log(rest.get(true));
// console.log(rest.get(1));

const time = 21;
// console.log(rest.get(time > rest.get('open') && time < rest.get('close')));
// console.log(rest.has('categories'));
// console.log(rest.size);
// rest.clear();
const array = [1, 2];
rest.set(array, 'Test');
// console.log(rest.get(array));

// console.log(Object.entries(openingHours));
const hoursMap = new Map(Object.entries(openingHours));
// console.log(hoursMap);

const ques = new Map([
  ['question', 'What is the best programming language in the world?'],
  [1, 'C'],
  [2, 'Java'],
  [3, 'JavaScript'],
  ['correct', 3],
  [true, 'Correct 🎉'],
  [false, 'Try again!'],
]);
// console.log(ques);

// for (const [index, value] of ques) {
//   if (typeof index == 'number') console.log(`Answer ${index}: ${value}`);
// }

// const answer = Number(prompt('Your answer'));
// console.log(ques.get(answer == ques.get('correct')));
// console.log([...ques]); // Map to array
// console.log([...ques.keys()]);
// console.log([...ques.values()]);

// Working with Strings
const airline = 'TAP Air Portugal';
const plane = 'A320';

// console.log(plane[0]);
// console.log(plane[1]);
// console.log(plane[2]);
// console.log('B737'[0]);

// console.log(airline.length);

// console.log(airline.indexOf('r'));
// console.log(airline.indexOf('portugal'));
// console.log(airline.lastIndexOf('r'));

// console.log(airline.slice(4)); // substring , returns new string
// console.log(airline.slice(4, 7));

// console.log(airline.slice(0, airline.indexOf(' ')));
// console.log(airline.slice(airline.lastIndexOf(' ') + 1));
// console.log(airline.slice(-2));
// console.log(airline.slice(1, -1));

function checkMiddleSeat(seat) {
  // B and E are middle seats
  if (seat.indexOf('B') > -1 || seat.indexOf('E') > -1)
    console.log(seat, 'is Middle Seat');
  else console.log(seat, 'is not Middle seat');
}

// checkMiddleSeat('11B');
// checkMiddleSeat('23C');
// checkMiddleSeat('3E');

const passenger = 'jOnAS';
const passengerLower = passenger.toLowerCase();
const passengerCorrect =
  passengerLower[0].toUpperCase() + passengerLower.slice(1);
// console.log(passengerCorrect);

// Comparing emails
const email = 'hello@jonas.io';
const loginEmail = '   Hello@Jonas.Io \n';
const correctEmail = loginEmail.toLowerCase().trim();
// console.log(correctEmail === email);

const priceGB = '288,97£';
const priceUS = priceGB.replace('£', '$').replace(',', '.');
// console.log(priceUS);

const announcement =
  'All passengers come to boarding door 23. Boarding door 23!';
// console.log(announcement.replace('door', 'gate'));
// console.log(announcement.replaceAll('door', 'gate'));

// REGULAR EXPRESSION
// console.log(announcement.replace(/door/g, 'gate')); //g stands for global

const p = 'Airbus A320neo';
// console.log(p.includes('A320'));
// console.log(p.includes('Boeing'));
// console.log(p.startsWith('Airb'));
// console.log(p.endsWith('neo'));

function checkBaggage(items) {
  const baggage = items.toLowerCase();
  if (baggage.includes('knife') || baggage.includes('gun'))
    console.log('You are NOT allowed on board');
  else console.log('Welcome aboard!');
}

// checkBaggage('I have a laptop, some Food and a pocket Knife');
// checkBaggage('Socks and camera');
// checkBaggage('Got some snacks and a gun for protection');

// creates an array of strings with divider given
// console.log('a+very+nice+string'.split('+'));
// console.log('Jonas Schmedtmann'.split(' '));
const [firstName, lastName] = 'Jonas Schmedtmann'.split(' ');
const newName = ['Mr.', firstName, lastName.toUpperCase()].join(' ');
// console.log(firstName, lastName, newName);

function capitalizeName(name) {
  const names = name.split(' ');
  const nameUpper = [];
  for (const name of names)
    // nameUpper.push(name[0].toUpperCase() + name.slice(1));
    nameUpper.push(name.replace(name[0], name[0].toUpperCase()));
  console.log(nameUpper.join(' '));
}
// capitalizeName('jessica ann');
// capitalizeName('anant agrawal');

// Padding
const meesage = 'Go to gate 23';
// console.log(meesage.padStart(25, '+').padEnd(30, '+')); // 25 is desired length

function maskCreditCard(number) {
  const str = number + '';
  console.log(str.slice(-4).padStart(str.length, '*'));
}

// maskCreditCard(743726468632646);

const message2 = 'Bad weather... All Departures Delayed... ';
// console.log(message2.repeat(5));

const planesInLine = function (n) {
  console.log(`There are ${n} planes in line ${'🛩'.repeat(n)}`);
};
// planesInLine(5);
// planesInLine(3);
// planesInLine(12);

const flight =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

const flight1 = flight.split('+');
const data = [];
for (const f of flight1) data.push(f.split(';'));
let formStr = '';
for (const d of data) {
  let start =
    (d[0].startsWith('_Delayed') ? '🔴' : ' ') + d[0].replaceAll('_', ' ');
  formStr =
    formStr +
    (
      start +
      ' from ' +
      d[1].slice(0, 3).toUpperCase() +
      ' to ' +
      d[2].slice(0, 3).toUpperCase() +
      ' (' +
      d[3].split(':').join('h') +
      ')\n'
    ).padStart(45, ' ');
}
// console.log(formStr);
