// const arr = ['a', 'b', 'c', 'd', 'e'];

// SLICE - doesn't change the original object value

// console.log(arr.slice(2));
// console.log(arr.slice(2, 4));
// console.log(arr.slice(-2));
// console.log(arr.slice(-1));
// console.log(arr.slice(1, -2));
// console.log(arr.slice());

// SPLICE METHOD - changes the object value

// console.log(arr.splice(2));
// console.log(arr.splice(-1));
// console.log(arr);

// console.log(arr.at(0));
// console.log(arr.at(-1));

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
console.log(movements);
// iterators for array
// Loops

// for (const [i, movement] of movements.entries()) {
//   if (movement > 0)
//     console.log(`Movement ${i + 1} : You deposited ${movement}`);
//   else console.log(`Movement ${i + 1} : You withdrew ${Math.abs(movement)}`);
// }

// for each - cannot break out of using break or continue
// console.log('----------- FOR EACH -----------');
// movements.forEach((movement, i) =>
//   movement > 0
//     ? console.log(`Movement ${i + 1} : You deposited ${movement}`)
//     : console.log(`Movement ${i + 1} : You withdrew ${Math.abs(movement)}`),
// );

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

// console.log('------------- MAP ------------');
// currencies.forEach((value, key, map) => console.log(`${key}: ${value}`));

// console.log('------------- SET ------------');
// const currenciesUnique = new Set(['USD', 'GBP', 'USD', 'EUR', 'EUR']);
// currenciesUnique.forEach((value, _, map) => console.log(`${value}: ${value}`));

const eurToUsd = 1.1;

// function chaining is a bad practice for functions that mutate object, array, it should'nt be used often
const movementsUSD = movements
  .filter(mov => mov > 0)
  .map((mov, _, ar) => {
    // console.log(ar);
    return Math.trunc(mov * eurToUsd);
  })
  .reduce((acc, mov) => acc + mov, 0);
// .map(movement => Math.trunc(movement * eurToUsd));
// console.log(movementsUSD);

const movementDescriptions = movements.map((movement, i) =>
  movement > 0
    ? `Movement ${i + 1} : You deposited ${movement}`
    : `Movement ${i + 1} : You withdrew ${Math.abs(movement)}`,
);

// console.log(movementDescriptions);

const deposits = movements.filter(movement => movement > 0);
const withdrawals = movements.filter(movement => movement < 0);

// console.log(deposits);
// console.log(withdrawals);

//accumulator -> reduce method to reduce the values in array to one value
// const balance = movements.reduce((acc, cur, i) => {
//   console.log('Iteration ' + i + ': ' + acc);
//   return acc + cur;
// }, 0); // 0 is the initial value
// console.log('Total: ' + balance);

const maxValue = movements.reduce((acc, cur) => (cur > acc ? cur : acc), 0);
// console.log(maxValue);

// find method - only returns the first matching element
const firstWithdraw = movements.find(mov => mov < 0);
// console.log(firstWithdraw);

// findIndex method
const firstIndex = movements.findIndex(mov => mov > 400);
// console.log(firstIndex);

// findLast method
const lastwithdraw = movements.findLast(mov => mov < 0);
// console.log(lastwithdraw);

// findLastIndex method
const lastWithdrawIndex = movements.findLastIndex(mov => mov < 0);
// console.log(lastWithdrawIndex);

// like or gate "some function" checks if any value matches condition then retruns true/false
const anyDeposit = movements.some(mov => mov > 1500);
// console.log(anyDeposit);

// like and gate "every function" checks if all values matche the  condition then retruns true/false
const allDeposit = movements.every(mov => mov > 100);
// console.log(allDeposit);

// flat(n) method - remove n layer of nested structure for array
const arr = [[1, 2, 3], [4, 5, 6], 7, 8];
const arr1 = [[1, 2, 3, [9, 10]], [4, 5, 6], 7, 8];
// console.log(arr.flat()); // default n=1
// console.log(arr1.flat()); // doesn't flatten the [9,10] array
// console.log(arr1.flat(2)); // now it flattens the [9,10] array

// flatMap function - for when using map and flatg methods together
// flatMap method doesn't go more than one level deep , so if we want to go more deep then use map and flat separately
// console.log(arr.flatMap(i => i.length ?? 0));

// sort function - a and b, return > 0 if you want b, a else return < 0 if you want a, b

//ascending
// movements.sort((a, b) => a - b);
// console.log('Ascending Order\n', movements);

//descending
// movements.sort((a, b) => b - a);
// console.log('Descending Order\n', movements);

// Array Grouping - creates an object of array by grouping from conditions
const { deposit, withdrawal } = Object.groupBy(movements, movement =>
  movement > 0 ? 'deposit' : 'withdrawal',
);
// console.log(deposit);
// console.log(withdrawal);

const x = new Array(7);
// console.log(x);
// console.log(x.map(e => e * 2));

// fill method when creating array
x.fill(1, 3, 5); // number, start, end
x.fill(1);
// console.log(x.map(e => e * 2));
// console.log(x);

const nr = arr.flat().fill(23, 2, 6);
// console.log(nr);

// from method
const y = Array.from({ length: 7 }, () => 1);
// console.log(y);

const z = Array.from({ length: 7 }, (_, i) => i + 1);
// console.log(z);

// reverse method, slice used to create a copy so original array is not mutated
// const reversedMov = movements.slice().reverse();

// toReversed() - doesn't mutate the original array
const reversedMov = movements.toReversed();

// with function to change the value of the given index provided
const newMovements = movements.with(1, 2000);

// reverse - non destructive - toReversed
// sort - non destructive - toSorted
// splice - non destructive - toSpliced

console.log(reversedMov);
console.log(newMovements);
