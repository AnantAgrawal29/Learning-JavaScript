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
