'use strict';
let number = 0;
let current = '0';
let current_score = 0;
let total_score_0 = 0;
let total_score_1 = 0;
let playing = true;

const player_0 = document.querySelector('.player--0');
const player_1 = document.querySelector('.player--1');

function winner() {
  if (total_score_0 >= 100 || total_score_1 >= 100) {
    playing = false;
    document
      .querySelector('.player--' + current)
      .classList.add('player--winner');
    document
      .querySelector('.player--' + current)
      .classList.remove('player--active');
    document.querySelector('.dice').style.display = 'none';
    return true;
  } else return false;
}

function updateScore(all = false) {
  if (!all)
    document.getElementById('current--' + current).textContent = current_score;
  else {
    document.getElementById('current--0').textContent = current_score;
    document.getElementById('current--1').textContent = current_score;
  }
  document.getElementById('score--0').textContent = total_score_0;
  document.getElementById('score--1').textContent = total_score_1;
}

function player() {
  if (playing) {
    if (!player_0.classList.contains('player--active')) {
      player_0.classList.add('player--active');
      player_1.classList.remove('player--active');
      if (number != 1) total_score_1 += current_score;
      if (!winner()) current = '0';
    } else {
      player_1.classList.add('player--active');
      player_0.classList.remove('player--active');
      if (number != 1) total_score_0 += current_score;
      if (!winner()) current = '1';
    }
    current_score = 0;
    updateScore(true);
  }
}

document.querySelector('.btn--roll').addEventListener('click', function () {
  if (playing) {
    number = Math.trunc(Math.random() * 6) + 1;
    document.querySelector('.dice').style.display = 'block';
    document.querySelector('.dice').attributes.src.value =
      'dice-' + number + '.png';
    if (number != 1) {
      current_score += number;
      updateScore();
    } else player();
  }
});

document.querySelector('.btn--hold').addEventListener('click', player);
document.querySelector('.btn--new').addEventListener('click', function () {
  document
    .querySelector('.player--' + current)
    .classList.remove('player--winner');
  current = '0';
  current_score = 0;
  total_score_0 = 0;
  total_score_1 = 0;
  playing = true;
  updateScore(true);
  if (!player_0.classList.contains('player--active'))
    player_0.classList.add('player--active');
  if (player_1.classList.contains('player--active'))
    player_1.classList.remove('player--active');
  document.querySelector('.dice').style.display = 'none';
});
