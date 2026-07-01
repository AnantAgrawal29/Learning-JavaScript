export const state = {
  recipe: {},
};

export async function loadRecipe(id) {
  try {
    const res = await fetch(
      `https://forkify-api.jonas.io/api/v2/recipes/${id}`,
    );
    const resData = await res.json();
    if (!res.ok) throw new Error(`${resData.message} ${res.status}`);

    let { recipe } = resData.data;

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
