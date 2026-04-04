'use strict';

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

function change(m) {
  if (score > 1) {
    displayMessage(m);
    score--;
    document.querySelector('.score').textContent = score;
  } else {
    displayMessage('💥 You lost the game!');
    document.querySelector('.score').textContent = 0;
  }
}

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);

  if (!guess) {
    displayMessage('⛔ No number');
  } else if (guess === secretNumber) {
    displayMessage('🎉 Correct Number!');

    if (score > document.querySelector('.highscore').textContent)
      document.querySelector('.highscore').textContent = score;

    document.querySelector('body').style.backgroundColor = '#539b3dff';
    document.querySelector('.number').textContent = secretNumber;
    document.querySelector('.number').style.width = '30rem';
  } else guess < secretNumber ? change('📉 Too low') : change('📈 Too high');
});

document.querySelector('.again').addEventListener('click', function () {
  score = 21;
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  change('Start guessing...');
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
});
