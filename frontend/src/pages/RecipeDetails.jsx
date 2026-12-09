// recipe page

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function RecipeDetails() {
    const { id } = useParams();

    const [recipe, setRecipe] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchRecipe() {
            setLoading(true);
            setError("");
            setRecipe(null);

            try {
                const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(id)}`);

                if (!response.ok) {
                    throw new Error("Failed to load recipe.");
                }

                const data = await response.json();

                if (!data.meals || data.meals.length === 0) {
                    throw new Error("Recipe was not found.");
                }

                setRecipe(data.meals[0]);
            }
            catch (error) {
                setError(error.message);
            }
            finally {
                setLoading(false);
            }
        }

        fetchRecipe();
    }, [id]);

    if (loading) {
        return <p>Loading...</p>
    }

    if (error) {
        return (
            <div className="error-message">
                <p>{error}</p>;
                <Link to="/discover">Back to Discover</Link>
            </div>
        );
    }

    if (!recipe) {
        return <p>Recipe was not found.</p>;
    }

    const ingredients = [];

    for (let i = 1; i <= 20; i++) {
        const ingredient = recipe[`strIngredient${i}`];
        const measure = recipe[`strMeasure${i}`];

        if (ingredient && ingredient.trim() !== "") {
            ingredients.push(`${measure || ""}  ${ingredients}`.trim());
        }
    }

    return (
        <div className="recipe-details-page">
            <Link to="/discover" className="back-link">Back to Discover Page</Link>

            <section className="recipe-overview">
                <img src={recipe.strMealThumb} alt={recipe.strMeal} className="recipe-detail=img"></img>

                <div className="recipe-info">
                    <h1>{recipe.strMeal}</h1>

                    <p>Category: {recipe.strCategory}</p>
                    <p>Cuisine: {recipe.strArea}</p>

                    <button className="save-recipe-bttn">Save Recipe</button>
                </div>
            </section>

            <div className="recipe-detail-content">
                <section className="ingredients-section">
                    <h2>Instructions</h2>

                    <ul>
                        {ingredients.map((ingredient, index) => (<li key={index}>{ingredients}</li>))}
                    </ul>
                </section>

                <section className="instructions-section">
                    <h2>Instructions</h2>

                    <p>{recipe.strInstructions}</p>
                </section>
            </div>
        </div>
    );
}
export default RecipeDetails;