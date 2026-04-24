'use strict';

// prettier-ignore
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const form = document.querySelector('.form');
const containerWorkouts = document.querySelector('.workouts');
const inputType = document.querySelector('.form__input--type');
const inputDistance = document.querySelector('.form__input--distance');
const inputDuration = document.querySelector('.form__input--duration');
const inputCadence = document.querySelector('.form__input--cadence');
const inputElevation = document.querySelector('.form__input--elevation');

let map,
  mapEvent,
  type = 'running-popup';

// Geolocation API
navigator.geolocation.getCurrentPosition(
  function (position) {
    // console.log(position);
    // console.log(new Date(position.timestamp).toDateString());
    // console.log(position.coords);
    const { latitude, longitude, accuracy } = position.coords;
    const coords = [latitude, longitude];
    // console.log(latitude, longitude);
    // console.log(
    //   `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`,
    // );
    map = L.map('map').setView(coords, 13);
    // console.log(map);

    L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    //on -> addEventListener
    map.on('click', function (mapE) {
      mapEvent = mapE;
      form.classList.remove('hidden');
      inputDistance.focus();
    });
  },
  function () {
    alert('could not get your specific location');
  },
);

form.addEventListener('submit', function (e) {
  e.preventDefault();
  // Display Marker
  // getting latitude and longitude on clicked place on map
  const { lat, lng } = mapEvent.latlng;
  inputCadence.value =
    inputDistance.value =
    inputElevation.value =
    inputDuration.value =
      '';
  // making markers on clicked place
  L.marker([lat, lng])
    .addTo(map)
    .bindPopup(
      L.popup({
        maxWidth: 250,
        minWidth: 100,
        autoClose: false,
        closeOnClick: false,
        className: type,
      }),
    )
    .setPopupContent('Workout')
    .openPopup();
});

inputType.addEventListener('change', function (e) {
  type = e.target.value + '-popup';

  const divEl = inputElevation.closest('.form__row');
  divEl.classList.toggle('form__row--hidden');
  const divCad = inputCadence.closest('.form__row');
  divCad.classList.toggle('form__row--hidden');
});
