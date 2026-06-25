// top level await - we can use await outside async functions but only in modules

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

import cloneDeep from './node_modules/lodash-es/cloneDeep.js';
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
const stateDeepClone = cloneDeep(state);

state.user.loggedIn = false;

console.log(stateClone);
console.log(stateDeepClone);
