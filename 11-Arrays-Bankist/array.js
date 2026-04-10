// const arr = ['a', 'b', 'c', 'd', 'e'];
// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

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
