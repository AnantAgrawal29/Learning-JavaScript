// top level await - we can use await outside async functions but only in modules

// for polyfilling
import 'core-js/actual';
// for polyfiling async functions
import 'regenerator-runtime/runtime';

import { totalPrice, tq, addToCart } from './shoppingCart.js';
import * as ShoppingCart from './shoppingCart.js';

console.log('Importing module');
addToCart('soap', 5);
console.log(totalPrice);
console.log(tq);

console.log(ShoppingCart);
ShoppingCart.addToCart('brush', 2);

import add, { cart } from './shoppingCart.js';
add('buns', 5);
console.log(cart);

// console.log('start fetching');
// blocks execution of entire code, not asynchronous
// const res = await fetch('https://jsonplaceholder.typicode.com/posts');
// const data = await res.json();
// console.log(data);
// console.log('blocked code');

// async function getLastPost() {
//   const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//   const data = await res.json();
//   return { title: data.at(-1).title, text: data.at(-1).body };
// }

// const data = await getLastPost();
// console.log(data);

// import cloneDeep from './node_modules/lodash-es/cloneDeep.js';
// possible beacuse of parcel
import lodash from 'lodash-es';
const state = {
  cart: [
    { product: 'bread', quantity: 5 },
    { product: 'soap', quantity: 2 },
  ],
  user: {
    loggedIn: true,
  },
};

const stateClone = Object.assign({}, state);
const stateDeepClone = lodash.cloneDeep(state);

state.user.loggedIn = false;

console.log(stateClone);
console.log(stateDeepClone);

// maintains object states during page reload
if (module.hot) {
  module.hot.accept();
}

// Parcel@1 was transpiling your code automatically using Babel. You could configure it by creating the .babelrc file in your project, and putting Babel's settings there.

//  Parcel@2 ships with its own transpiler, and it doesn't transpile your code by default. To enable transpiling, you will need to include the browserlist property in the package.json file in your project. This new transpiler is meant to be faster than Babel. Parcel@2 also comes with default presets for JavaScript, TypeScript and React.

// Transpiling vs. polyfilling

// When we talk about transpiling in JavaScript, we usually mean a process of translating ES6+ code to the older standard supported by old browsers.

// For example, the class syntax that works in modern browsers doesn't work in Internet Explorer. Transpiling would translate the class syntax into a regular function that works in IE. You can try this yourself in Babel's playground. Although, the code produced by Babel isn't very readable for humans, you can probably see that the `class` syntax was replaced by a bunch of functions.

// Transpiling is concerned only about the syntax, but what about new built-in functions that are constantly added to JavaScript? For example, the Array's at() method was added to Chrome 92 in 2021. How to make it work in older browsers? That's the role of polyfilling.

//  A polyfill is a piece of code that implements this new functionality, for example, the at() method. You can include it in your code, and use the at() method even in older browsers that don't support it. The core-js library that we installed before is a collection of different polyfills.

// Usually, we need both transpiling and polyfilling to provide support for older browsers.

// Step-by-step guide

// To make transpiling and polyfilling work, follow these steps:

// 1) Install core-js  using the npm install core-js command in your Terminal to provide polyfills for your code (more on that later in this post).

// 2) Import core-js in your project. Put this line import 'core-js/actual'; somewhere at the top in your JavaScript file. For example, in Forkify (the project from section 18), you can put this line at the top of the controller.js file.

// 3) Add this line to the package.json file in your project

// "browserslist": "last 2 versions, > 0.5% and ie >= 11",

// You can change it according to the needs of your project. For example, I included support for Internet Explorer 11 just to show you that newer syntax like `class` will be transpiled because this browser doesn't support it.

// 4) Build your project with npm run build.

// class is not supported by older browsers so
class Person {
  greeting = 'Hey';
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log(`${this.greeting}, ${this.name}`);
  }
}

const jonas = new Person('Jonas');
jonas.greet();
