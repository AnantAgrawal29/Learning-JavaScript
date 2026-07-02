// polyfilling
import 'core-js/stable';
import 'regenerator-runtime/runtime';

import * as model from '../js/model';

import recipeView from '../js/views/recipeView';
import searchView from '../js/views/searchView';
import resultView from '../js/views/resultsView';

async function controlRecipes() {
  try {
    const id = window.location.hash.slice(1);
    if (!id) return;
    recipeView.renderSpinner();

    // 1) Loading recipe
    await model.loadRecipe(id);
    const recipe = model.state.recipe;

    // 2) Rendering recipe
    recipeView.render(model.state.recipe);
  } catch (err) {
    recipeView.renderError();
  }
}

async function controlSearchResults() {
  try {
    resultView.renderSpinner();
    const query = searchView.getQuery();
    if (!query) return;
    await model.loadSearchResults(query);
    resultView.render(model.state.search.results);
  } catch (err) {
    console.error(err);
  }
}

function init() {
  recipeView.addHandlerRender(controlRecipes);
  searchView.addHandlerSearch(controlSearchResults);
}

init();
