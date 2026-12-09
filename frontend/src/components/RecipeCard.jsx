// reusable card display for recipes

import {Link} from "react-router-dom";

// destruct the recipe properties from the recipe object passed in as a prop
function RecipeCard({recipe}){
    return(
        <article className="recipe-card">
            <img src={recipe.strMealThumb} alt={recipe.strMeal} className="recipe-img"></img>

            <div className="recipe-card-content">
                <h2>{recipe.strMeal}</h2>

                <p>Category: {recipe.strCategory || "Unknown"}</p>
                <p>Cuisine: {recipe.strArea || "Unknown"}</p>

                <Link to={`/recipe/${recipe.idMeal}`} className="recipe-bttn">View Recipe</Link>
            </div>
            
        </article>
    );
}
export default RecipeCard;