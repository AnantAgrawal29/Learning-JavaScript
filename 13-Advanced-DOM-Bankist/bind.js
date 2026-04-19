// bind method explaination
const lufthansa = {
  airline: 'Lufthansa',
  iataCode: 'LH',
  bookings: [],
  book(flightNum, name) {
    console.log(
      `${name} booked a seat on ${this.airline} flight ${this.iataCode}${flightNum}`,
    );
    this.bookings.push({
      flight: `${this.iataCode}${flightNum}`,
      name,
    });
  },
};

// lufthansa.book(239, 'Jonas');
const book = lufthansa.book;
const eurowings = {
  airline: 'Eurowings',
  iataCode: 'EW',
  bookings: [],
  // book,
};

// eurowings.book(144, 'Anant'); // different method for doing the same as below

// Does not work because this is undefined
// book(23, 'Sarah Williams');

// IMPORTANT - call, apply and bind method
// book.call(lufthansa, 23, 'Sarah Williams'); // mentions the object to define the this keyword

// book.apply(eurowings, [144, 'Anant']); // takes array of arguments

// book.bind(lufthansa)(26, 'Steven'); // binds returns a function with this defined to the mentioned object

const bookLH = book.bind(lufthansa);
const bookEW = book.bind(eurowings);
const bookEW23 = book.bind(eurowings, 23); // partial application - a part of the function arguments is already applied
// bookEW23('Martha');
// bookEW23('Manan');
