import { API_URL } from './config';
import { getJSON } from './helpers';

export const state = {
  recipe: {},
  search: {},
  bookmarks: [],
};

export async function loadRecipe(id) {
  try {
    const { data } = await getJSON(`${API_URL}/${id}`);
    let { recipe } = data;

    recipe = {
      id: recipe.id,
      title: recipe.title,
      servings: recipe.servings,
      publisher: recipe.publisher,
      ingredients: recipe.ingredients,
      cookingTime: recipe.cooking_time,
      sourceUrl: recipe.source_url,
      image: recipe.image_url,
    };
    state.recipe = recipe;
  } catch (err) {
    console.error(err);
  }
}
