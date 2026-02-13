import React from "react";
import "./recipeList.scss";

const RecipeList = ({ recipes = [] }) => {
  return (
    <div className="recipeList">
      <div>
        <h3>Check out these Recipes</h3>
      </div>

      <div>
        {recipes.map((item) => (
          <div key={item.id}>
            <p>{item.title}</p>

            <p> {item.level} </p>
            <p> {item.time} </p>

            {/* codi ?  "true"  : "fal"*/}

            <p> {item.isVeg ? "Veg" : "Non-Veg"  } </p>

           <img src={item.image} alt={item.title}  width={'15%'}/>
           


          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipeList;
