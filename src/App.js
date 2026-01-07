import React from 'react'

const App = () => {


  // https://api-recipe.vercel.app/recipes
  // https://api-recipe.vercel.app/recipes/1


  const getAllRecipes = "https://api-recipe.vercel.app/recipes"
  const getRecipeById = "https://api-recipe.vercel.app/recipes/5"

//   fetch(getAllRecipes).then(
//     res => res.json()
//   ).then(res => (console.log("All Recipes:", res))
//   .catch(err => console.log(err))
// )



 async function fetchRecipes(url) {
  try{
    const response = await fetch(url)
    console.log("All Recipes:", response)
  }catch(err){
    console.log(err)
  }
}

fetchRecipes(getAllRecipes)
fetchRecipes(getRecipeById)


// async , await, try , catch











  return (
    <div>App </div>
  )
}

export default App