import icons from 'url:../img/icons.svg';

// polyfilling
import 'core-js/stable';
import 'regenerator-runtime/runtime';

import '../js/model';
import * as model from '../js/model';
import recipeView from '../js/views/recipeView';

const recipeContainer = document.querySelector('.recipe');
const apiKey = '5317d3ee-422d-4bda-bcb8-c52d9c050ea4';

const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};

// https://forkify-api.herokuapp.com/v2

///////////////////////////////////////

function renderSpinner(parentEl) {
  const markup = `
  <div class="spinner">
      <svg>
        <use href="${icons}#icon-loader"></use>
      </svg>
  </div>
  `;
  parentEl.insertAdjacentHTML('afterbegin', markup);
}

async function showRecipe() {
  try {
    const id = window.location.hash.slice(1);
    if (!id) return;
    renderSpinner(recipeContainer);

    // 1) Loading recipe
    await model.loadRecipe(id);
    const recipe = model.state.recipe;

    // 2) Rendering recipe
    recipeView.render(model.state.recipe, icons);
  } catch (err) {
    console.error(err.message);
  }
}

['hashchange', 'load'].forEach(event =>
  window.addEventListener(event, showRecipe),
);
