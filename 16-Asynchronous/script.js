'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');

///////////////////////////////////////
function renderError(msg) {
  countriesContainer.insertAdjacentText('beforeend', msg);
}

function renderCountry(data, className = '') {
  const html = `
  <article class="country ${className}">
          <img class="country__img" src="${data.flag['url_png']}" />
          <div class="country__data">
            <h3 class="country__name">${data.names['common']}</h3>
            <h4 class="country__region">${data.region}</h4>
            <p class="country__row"><span>👫</span>${(+data.population / 1000000).toFixed(1)} million people</p>
            <p class="country__row"><span>🗣️</span>${data.languages.map(lang => lang.name).slice(0, 2)}</p>
            <p class="country__row"><span>💰</span>${data.currencies[0].code}</p>
          </div>
  </article>`;

  countriesContainer.insertAdjacentHTML('beforeend', html);
  countriesContainer.style.opacity = 1;
}

function getJSON(url, errorMsg = 'Something went wrong') {
  return fetch(url, {
    headers: {
      Authorization: 'Bearer rc_live_d6a053bcea9e494a9f22aa73a25dbf62',
    },
  }).then(response => {
    if (!response.ok) throw new Error(errorMsg);
    return response.json();
  });
}

function getCountryData(country) {
  getJSON(
    `https://api.restcountries.com/countries/v5?q=${country}`,
    'Country not found',
  )
    .then(data => {
      // getting country card
      console.log(data.data.objects.slice(-1)[0]);
      renderCountry(data.data.objects.slice(-1)[0]);

      // getting neighbour
      const neighbour = data.data.objects.slice(-1)[0].borders[0];
      if (!neighbour) throw new Error('No neighbour found');
      return getJSON(
        `https://api.restcountries.com/countries/v5/code?q=${neighbour}`,
        'Country not found',
      );
    })
    .then(data => renderCountry(data.data.objects.slice(-1)[0], 'neighbour'))
    .catch(err => {
      console.error(`${err} 💥💥💥`);
      renderError(`Something went wrong 💥💥 ${err.message}, Try again!`);
    })
    .finally(() => {
      countriesContainer.style.opacity = 1;
    });
}

btn.addEventListener('click', function () {
  getCountryData('india');
  btn.style.opacity = 0;
});

// getCountryData('australia');

///////////////////////////////////////
// Coding Challenge #1

/* 
In this challenge you will build a function 'whereAmI' which renders a country ONLY based on GPS coordinates. For that, you will use a second API to geocode coordinates.

Here are your tasks:

PART 1
1. Create a function 'whereAmI' which takes as inputs a latitude value (lat) and a longitude value (lng) (these are GPS coordinates, examples are below).
2. Do 'reverse geocoding' of the provided coordinates. Reverse geocoding means to convert coordinates to a meaningful location, like a city and country name. Use this API to do reverse geocoding: https://geocode.xyz/api.
The AJAX call will be done to a URL with this format: https://geocode.xyz/52.508,13.381?geoit=json. Use the fetch API and promises to get the data. Do NOT use the getJSON function we created, that is cheating 😉
3. Once you have the data, take a look at it in the console to see all the attributes that you recieved about the provided location. Then, using this data, log a messsage like this to the console: 'You are in Berlin, Germany'
4. Chain a .catch method to the end of the promise chain and log errors to the console
5. This API allows you to make only 3 requests per second. If you reload fast, you will get this error with code 403. This is an error with the request. Remember, fetch() does NOT reject the promise in this case. So create an error to reject the promise yourself, with a meaningful error message.

PART 2
6. Now it's time to use the received data to render a country. So take the relevant attribute from the geocoding API result, and plug it into the countries API that we have been using.
7. Render the country and catch any errors, just like we have done in the last lecture (you can even copy this code, no need to type the same code)

TEST COORDINATES 1: 52.508, 13.381 (Latitude, Longitude)
TEST COORDINATES 2: 19.037, 72.873
TEST COORDINATES 2: -33.933, 18.474

GOOD LUCK 😀
*/

// function whereAmI() {
//   getPosition()
//     .then(pos =>
//       fetch(
//         `https://geocode.xyz/${pos.coords.latitude},${pos.coords.longitude}?geoit=json&auth=588591051784361395877x50350`,
//       ),
//     )
//     .then(response => {
//       console.log(response);
//       if (!response.ok)
//         throw new Error('Something went wrong', response.status);
//       return response.json();
//     })
//     .then(r => {
//       console.log(r);
//       if (r.error) throw new Error(r.error.description);
//       console.log(`You are in ${r.city}, ${r.country}`);
// return fetch(`https://api.restcountries.com/countries/v5?q=${r.country}`,
// {
//   headers: {
//     Authorization: 'Bearer rc_live_d6a053bcea9e494a9f22aa73a25dbf62',
//   },
// });
//     })
//     .then(response => {
//       if (!response.ok) throw new Error(errorMsg);
//       return response.json();
//       3;
//     })
//     .then(data => {
//       // getting country card
//       console.log(data.data.objects.slice(-1)[0]);
//       renderCountry(data.data.objects.slice(-1)[0]);
//     })
//     .catch(err => console.error(err.message));
// }

// whereAmI(-33.933, 18.474);

// console.log('Test start'); // call stack
// setTimeout(() => console.log('0 sec timer'), 0); // callback queue
// Promise.resolve('Resolved promise 1').then(res => console.log(res)); // microtasks queue
// console.log('Test end'); // call stack
// priority -> call stack > microtasks queue > callback queue

// const lotteryPromise = new Promise(function (resolve, reject) {
//   // console.log('Lottery draw is happening');
//   setTimeout(function () {
//     if (Math.random() >= 0.5) {
//       resolve('You WIN');
//     } else {
//       reject(new Error('You lost your money'));
//     }
//   }, 2000);
// });

// lotteryPromise.then(res => console.log(res)).catch(err => console.error(err));

// Promisifying setTimeout
const wait = seconds =>
  new Promise(resolve => {
    setTimeout(resolve, 1000 * seconds);
  });

// wait(2)
//   .then(() => {
//     console.log('I waited for 2 seconds');
//     return wait(1);
//   })
//   .then(() => console.log('I waited for 1 second'));

// Promise.resolve('abc').then(x => console.log(x));

// navigator.geolocation.getCurrentPosition(
//   position => {
//     console.log(position);
//   },
//   err => console.error(err),
// );

// Promisfying the above function
function getPosition() {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
}

// getPosition().then(pos => console.log(pos));
// upgraded whereAmI function
// whereAmI();

///////////////////////////////////////
// Coding Challenge #2

/* 
Build the image loading functionality that I just showed you on the screen.

Tasks are not super-descriptive this time, so that you can figure out some stuff on your own. Pretend you're working on your own 😉

PART 1
1. Create a function 'createImage' which receives imgPath as an input. This function returns a promise which creates a new image (use document.createElement('img')) and sets the .src attribute to the provided image path. When the image is done loading, append it to the DOM element with the 'images' class, and resolve the promise. The fulfilled value should be the image element itself. In case there is an error loading the image ('error' event), reject the promise.

If this part is too tricky for you, just watch the first part of the solution.

PART 2
2. Comsume the promise using .then and also add an error handler;
3. After the image has loaded, pause execution for 2 seconds using the wait function we created earlier;
4. After the 2 seconds have passed, hide the current image (set display to 'none'), and load a second image (HINT: Use the image element returned by the createImage promise to hide the current image. You will need a global variable for that 😉);
5. After the second image has loaded, pause execution for 2 seconds again;
6. After the 2 seconds have passed, hide the current image.

TEST DATA: Images in the img folder. Test the error handler by passing a wrong image path. Set the network speed to 'Fast 3G' in the dev tools Network tab, otherwise images load too fast.

GOOD LUCK 😀
*/

const imgContainer = document.querySelector('.images');
let currentImg;

function createImage(imgPath) {
  return new Promise(function (resolve, reject) {
    const img = document.createElement('img');
    img.src = imgPath;
    img.addEventListener('load', function () {
      imgContainer.append(img);
      resolve(img);
    });

    img.addEventListener('error', function () {
      reject(new Error('Image not found'));
    });
  });
}

function imageChanger(res, num) {
  currentImg = res;
  console.log(`Image ${num} loaded`);
  return wait(2);
}

// createImage('img/img-1.jpg')
//   .then(res => imageChanger(res, 1))
//   .then(() => {
//     currentImg.style.display = 'none';
//     return createImage('img/img-2.jpg');
//   })
//   .then(res => imageChanger(res, 2))
//   .then(() => {
//     currentImg.style.display = 'none';
//     return createImage('img/img-2.jpg');
//   })
//   .catch(err => console.error(err));

async function whereAmI() {
  // await is just like consuming promise using then method
  try {
    const pos = await getPosition();
    const { latitude: lat, longitude: lng } = pos.coords;
    console.log(lat, lng);

    const geo = await fetch(
      `https://geocode.xyz/${lat},${lng}?geoit=json&auth=588591051784361395877x50350`,
    );
    if (!geo.ok) throw new Error('Problem getting location data');

    console.log(geo);
    const dataGeo = await geo.json();
    console.log(dataGeo.country);

    const response = await fetch(
      `https://api.restcountries.com/countries/v5?q=${dataGeo.country}`,
      {
        headers: {
          Authorization: 'Bearer rc_live_d6a053bcea9e494a9f22aa73a25dbf62',
        },
      },
    );

    if (!response.ok) throw new Error('Proble getting country');

    const data = await response.json();
    console.log(response);
    console.log(data.data.objects.slice(-1)[0]);
    renderCountry(data.data.objects.slice(-1)[0]);
    return `You are in ${dataGeo.city}, ${dataGeo.country}`;
  } catch (err) {
    console.error(err);
    renderError(`💥 ${err.message}`);

    // rejecting promise returned from async function;
    throw err;
  }
}

// iffies
// (async function () {
//   try {
//     const city = await whereAmI();
//     console.log(city);
//   } catch (err) {
//     console.error(err.message);
//   }
// })();

async function getCountries(c1, c2, c3) {
  try {
    // const { data: data1 } = await getJSON(
    //   `https://api.restcountries.com/countries/v5?q=${c1}`,
    // );
    // const { data: data2 } = await getJSON(
    //   `https://api.restcountries.com/countries/v5?q=${c2}`,
    // );
    // const { data: data3 } = await getJSON(
    //   `https://api.restcountries.com/countries/v5?q=${c3}`,
    // );

    // Promise combinator all - rejects if any one promise rejects
    const data = await Promise.all([
      getJSON(`https://api.restcountries.com/countries/v5?q=${c1}`),
      getJSON(`https://api.restcountries.com/countries/v5?q=${c2}`),
      getJSON(`https://api.restcountries.com/countries/v5?q=${c3}`),
    ]);
    // console.log(
    //   data1.objects.slice(-1)[0].capitals[0].name,
    //   data2.objects.slice(-1)[0].capitals[0].name,
    //   data3.objects.slice(-1)[0].capitals[0].name,
    // );
    console.log(data.map(d => d.data.objects.slice(-1)[0].capitals[0].name));
  } catch (err) {
    console.error(err.message);
  }
}

// getCountries('portugal', 'canada', 'tanzania');

// Promise combinator race - only one element(fastest)
// (async function () {
//   const res = await Promise.race([
//     getJSON(`https://api.restcountries.com/countries/v5?q=italy`),
//     getJSON(`https://api.restcountries.com/countries/v5?q=egypt`),
//     getJSON(`https://api.restcountries.com/countries/v5?q=mexico`),
//   ]);
//   console.log(res.data.objects[0]);
// })();

// Promise combinator allSettled - returns all settled and rejected promises
Promise.allSettled([
  Promise.resolve('success'),
  Promise.reject('ERROR'),
  Promise.resolve('Another success'),
])
  .then(res => console.log(res))
  .catch(err => console.error(err.message));

// Promise combinator any - returns first fulfilled promise and ignore rejected promises
Promise.any([
  Promise.resolve('success'),
  Promise.reject('ERROR'),
  Promise.resolve('Another success'),
])
  .then(res => console.log(res))
  .catch(err => console.error(err.message));

///////////////////////////////////////
// Coding Challenge #3

/* 
PART 1
Write an async function 'loadNPause' that recreates Coding Challenge #2, this time using async/await (only the part where the promise is consumed). Compare the two versions, think about the big differences, and see which one you like more.
Don't forget to test the error handler, and to set the network speed to 'Fast 3G' in the dev tools Network tab.

PART 2
1. Create an async function 'loadAll' that receives an array of image paths 'imgArr';
2. Use .map to loop over the array, to load all the images with the 'createImage' function (call the resulting array 'imgs')
3. Check out the 'imgs' array in the console! Is it like you expected?
4. Use a promise combinator function to actually get the images from the array 😉
5. Add the 'paralell' class to all the images (it has some CSS styles).

TEST DATA: ['img/img-1.jpg', 'img/img-2.jpg', 'img/img-3.jpg']. To test, turn off the 'loadNPause' function.

GOOD LUCK 😀
*/

// PART 1

async function loadNPause() {
  try {
    const img1 = await createImage('img/img-1.jpg');
    await imageChanger(img1, 1);
    currentImg.style.display = 'none';
    const img2 = await createImage('img/img-2.jpg');
    await imageChanger(img2, 2);
    currentImg.style.display = 'none';
    const img3 = await createImage('img/img-3.jpg');
    await imageChanger(img3, 3);
    currentImg.style.display = 'none';
  } catch (err) {
    console.error(err.message);
  }
}

// PART 2
const imgPaths = ['img/img-1.jpg', 'img/img-2.jpg', 'img/img-3.jpg'];

async function loadAll(imgArr) {
  try {
    const imgs = imgArr.map(async (imgPath, i) => await createImage(imgPath));
    console.log(imgs);
    const imgEL = await Promise.all(imgs);
    console.log(imgEL);
    imgEL.forEach(img => img.classList.add('parallel'));
  } catch (err) {
    console.error(err.message);
  }
}

loadAll(imgPaths);
