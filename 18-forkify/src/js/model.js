import { API_URL } from './config';
import { getJSON } from './helpers';

export const state = {
  recipe: {},
  search: {
    query: '',
    results: [],
  },
  bookmarks: [],
};

export async function loadRecipe(id) {
  try {
    const { data } = await getJSON(`${API_URL}/${id}`);
    let { recipe } = data;

    state.recipe = {
      id: recipe.id,
      title: recipe.title,
      publisher: recipe.publisher,
      image: recipe.image_url,
      sourceUrl: recipe.source_url,
      ingredients: recipe.ingredients,
      cookingTime: recipe.cooking_time,
      servings: recipe.servings,
    };
  } catch (err) {
    console.error(err);
    throw err;
  }
}

export async function loadSearchResults(query) {
  try {
    state.search.query = query;

    const { data } = await getJSON(`${API_URL}?search=${query}`);
    state.search.results = data.recipes.map(recipe => ({
      id: recipe.id,
      title: recipe.title,
      publisher: recipe.publisher,
      image: recipe.image_url,
    }));
    console.log(state.search);
  } catch (err) {
    console.error(err);
    throw err;
  }
}

export async function getSearchResultsPage(params) {}
