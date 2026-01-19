const BASE_URL = "https://api-recipe.vercel.app/";

const END_POINTS = {
  recipes: "recipes",
  recipeId: "recipes/17",
};

// All Recipes
export async function fetchRecipes() {
  const url = `${BASE_URL}${END_POINTS.recipes}`;
  const response = await fetch(url);
  if (!response.ok) {
    console.log("Response Failed");
  }
  console.log("All Recipes:", response);
  console.log(await response.json());
}


// Recipe By ID
export async function fetchRecipesById() {
  const url = `${BASE_URL}${END_POINTS.recipeId}`;
  const response = await fetch(url);
  if (!response.ok) {
    console.log("Response Failed");
    return;
  }
  const data = await response.json();
  console.log("Recipe By ID:", data);
}

// fetchRecipes(getAllRecipes);
// fetchRecipes(getRecipeById);
