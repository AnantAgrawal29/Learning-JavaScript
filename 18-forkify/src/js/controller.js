import icons from 'url:../img/icons.svg';

// polyfilling
import 'core-js/stable';
import 'regenerator-runtime/runtime';

import '../js/model';
import * as model from '../js/model';
import recipeView from '../js/views/recipeView';

const recipeContainer = document.querySelector('.recipe');
const apiKey = '5317d3ee-422d-4bda-bcb8-c52d9c050ea4';

async function controlRecipes() {
  try {
    const id = window.location.hash.slice(1);
    if (!id) return;
    recipeView.renderSpinner();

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
  window.addEventListener(event, controlRecipes),
);
