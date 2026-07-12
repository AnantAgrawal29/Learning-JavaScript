// polyfilling
import 'core-js/stable';
import 'regenerator-runtime/runtime';

import * as model from '../js/model';

import recipeView from '../js/views/recipeView';
import searchView from '../js/views/searchView';
import resultView from '../js/views/resultsView';
import paginationView from './views/paginationView';

async function controlRecipes() {
  try {
    const id = window.location.hash.slice(1);
    if (!id) return;
    recipeView.renderSpinner();

    // 0) Update Results view to mark selected search result
    resultView.update(model.getSearchResultsPage());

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

    // 1) get search query
    const query = searchView.getQuery();
    if (!query) return;

    // 2) load search results
    await model.loadSearchResults(query);

    // 3) render results
    resultView.render(model.getSearchResultsPage());

    // 4) render initial pagination buttons
    paginationView.render(model.state.search);
  } catch (err) {
    console.error(err);
  }
}

function controlPagination(nextPage) {
  // render new results
  resultView.render(model.getSearchResultsPage(nextPage));

  // render new pagination buttons
  paginationView.render(model.state.search);
}

function controlServings(newServings) {
  model.updateServings(newServings);
  recipeView.update(model.state.recipe);
}

function init() {
  recipeView.addHandlerRender(controlRecipes);
  recipeView.addHandlerUpdateServings(controlServings);
  searchView.addHandlerSearch(controlSearchResults);
  paginationView.addHandlerClick(controlPagination);
}

init();
