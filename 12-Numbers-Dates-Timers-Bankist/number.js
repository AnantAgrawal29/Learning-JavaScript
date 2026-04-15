// 0.1 results an infinte expression
// console.log(0.1 + 0.2); // 0.30000000000000004

// Conversion using +
// console.log(Number('23'), +'23');

// Parsing
// console.log(Number.parseInt('30px', 10));
// console.log(Number.parseInt('e23', 10)); // NaN
// console.log(Number.parseFloat('2.5rem'));
// console.log(Number.parseFloat('   2.5rem   '));

// console.log(Number.isNaN(Number.parseInt('e23', 10)));
// console.log(Number.isNaN('23'));
// console.log(Number.isNaN(23));
// console.log(Number.isNaN(23 / 0));

// checking if value is a number
// console.log(Number.isFinite(Number.parseInt('e23', 10)));
// console.log(Number.isFinite(23 / 0));
// console.log(Number.isFinite('20'));
// console.log(Number.isFinite(+'20X'));
// console.log(Number.isFinite(23));

// console.log(Math.sqrt(25));
// console.log(25 ** (1 / 2)); // square root
// console.log(125 ** (1 / 3)); // cubic root
// console.log(Math.max(5, 18, 23, 11, 2));
// console.log(Math.max(5, 18, '23', 11, 2));
// console.log(Math.max(5, 18, '23px', 11, 2));

// console.log(Math.min(5, 18, 23, 11, 2));
// console.log(Math.PI * Number.parseInt('10px') ** 2);
// console.log(Math.random()); // random number between 0 and 1

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1) + min);
// console.log(randomInt(10, 20));

// Rounding Integers
// console.log(Math.round(23.4));
// console.log(Math.round(23.5));
// console.log(Math.round(23.6));

// console.log(Math.floor(23.4));
// console.log(Math.floor(23.5));
// console.log(Math.floor(23.6));
// console.log(Math.floor(-23.6)); /** imp */

// Fixing decimal places
// console.log((2.7).toFixed(0));
// console.log((2.7).toFixed(3));
// console.log(typeof (2.734).toFixed(2), (2.734).toFixed(2));
// console.log(typeof +(2.734).toFixed(2), +(2.734).toFixed(2));

// Numeric Separators
const diameter = 287_460_000_000;
const price = 345_99;

const transferFee1 = 15_00;
const transferFee2 = 1_500;

// console.log(diameter);
// console.log(price);
// console.log(transferFee1);
// console.log(transferFee2);

// BigInt
// console.log(52348767293649872456325435234234234n);
// console.log(BigInt(34535533454543));

// Operations
// console.log(13433225778628766437822245n * 10002342n);

const huge = 463524657612979782374594869n;
const num = 23;
// console.log(huge * BigInt(num));
// console.log(20n > 15);
// console.log(20n === 20); // exception, doesn't work
// console.log(20n == 20);
// console.log(typeof 20n);

// console.log(huge + ' is Really big!!'); // exception, doesn't work
// console.log(10n / 3n); // cuts of decimal part
// console.log(10 / 3);

// Dates
const now = new Date();
const future = new Date(2037, 10, 19, 15, 23, 5);

// console.log(now);
// console.log(new Date('Aug 02 2020 18:05:41'));
// console.log(new Date('December 24, 2015'));

// console.log(future); // 0 based indexing for months - 10 means november
// console.log(new Date(2037, 10, 31)); // november 31 -> december 1
// console.log(new Date(2037, 10, 33));

// console.log(new Date(0));
// console.log(new Date(3 * 24 * 60 * 60 * 1000)); // days to milliseconds

// Methods
// console.log(future);
// console.log('Date:', future.getDate());
// console.log('Year:', future.getFullYear());
// console.log('Day:', future.getDay());
// console.log('Month:', future.getMonth());
// console.log('Hours:', future.getHours());
// console.log('Minutes:', future.getMinutes());
// console.log('Seconds:', future.getSeconds());
// console.log('ISO String:', future.toISOString());
// console.log('Locale Date String:', future.toLocaleDateString());
// console.log('Timestamp:', future.getTime());
// console.log('Now Timestamp: ', Date.now());

// console.log(+future);

const calcDaysPassed = (date1, date2) =>
  Math.round(Math.abs(date2 - date1) / (24 * 60 * 60 * 1000));
const days1 = calcDaysPassed(new Date(2037, 3, 14), new Date(2037, 3, 4));
// console.log(days1);

// finding bowser locale
const options = {
  hour: 'numeric',
  minute: 'numeric',
  day: 'numeric',
  month: '2-digit',
  year: 'numeric',
  weekday: 'short', // short, narrow
};

const optionsNum = {
  style: 'unit',
  unit: 'mile-per-hour',
};
// console.log(navigator.language);
// console.log(
//   new Intl.DateTimeFormat(navigator.language, options).format(new Date()),
// );
// console.log(
//   Intl.NumberFormat(navigator.language, optionsNum).format(332678482.48),
// );
const ingredients = ['olives', 'spinach'];
const pizzaTimer = setTimeout(
  (ing1, ing2) => console.log(`Here is your pizza with ${ing1} and ${ing2} 🍕`),
  3000,
  ...ingredients,
);

// console.log('Waiting...');
// if (ingredients.includes('spinach')) clearTimeout(pizzaTimer);

setInterval(function () {
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();
  const second = now.getSeconds();
  console.log(`${hour}:${minute}:${second}`);
  setTimeout(() => console.clear(), 500);
}, 1000);
