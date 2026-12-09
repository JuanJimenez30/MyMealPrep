// saved users meals page

import { useState } from "react";
import { Link } from "react-router-dom";

function MyMeals() {
    //temp info
    const [recipes, setRecipes] = useState([
        {
            id: 1,
            meal_id: "52772",
            meal_name: "Teriyaki Chicken Casserole",
            image_url: "https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg",
            rating: 5,
            notes: "Add extra vegetables next time."
        }
    ]);

    const [editingId, setEditingId] = useState(null);
    const [rating, setRating] = useState(1);
    const [notes, setNotes] = useState("");

    const handleEdit = (recipe) => {
        setEditingId(recipe.id);
        setRating(recipe.rating);
        setNotes(recipe.notes);
    }

    function handleUpdate(event, id) {
        event.preventDefault();

        setRecipes((previousRecipes) => previousRecipes.map((recipe) => recipe.id === id ? { ...recipe, rating, notes } : recipe));

        setEditingId(null);
    }

    function handleDelete(id) {
        if (window.confirm("Remove this recipe?")) {
            setRecipes((previousRecipes) => previousRecipes.filter((recipe) => recipe.id !== id));
        }
    }

    return (
        <div className="my-meals-page">
            <section className="my-meals-header">
                <h1>My Meals</h1>

                <p>My personal saved collection of meals</p>
            </section>

            <section className="saved-meals">
                <h2>Saved Meals ({recipes.length})</h2>

                {recipes.length === 0 && (<div className="empty-recipes">
                    <p>No saved meals yet.</p>

                    <Link to="/discover">Discover Meals</Link>
                </div>)}

                <div className="saved-meals-grid">
                    {recipes.map((recipe) => (<article className="saved-meal-card" key={recipe.id}>
                        <img src={recipe.image_url} alt={recipe.meal_name}></img>
                        <div className="saved-meal-content">
                            <h2>{recipe.meal_name}</h2>

                            <Link to={`/recipe/${recipe.meal_id}`}>View Meal</Link>

                            {editingId === recipe.id ? (
                                <form className="edit-meal-form" onSubmit={(event) => handleUpdate(event, recipe.id)}>
                                    <label>
                                        Rating:
                                        <select value={rating} onChange={(event) => setRating(Number(event.target.value))}>
                                            <option value={1}>1</option>
                                            <option value={2}>2</option>
                                            <option value={3}>3</option>
                                            <option value={4}>4</option>
                                            <option value={5}>5</option>
                                        </select>
                                    </label>

                                    <label>
                                        Notes:
                                        <textarea 
                                        value={notes} 
                                        onChange={(event) => setNotes(event.target.value)}>
                                        </textarea>
                                    </label>

                                    <button type="submit">Save changes</button>

                                    <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
                                </form>
                            ) : (<div className="saved-meal-info">
                                <p>Rating: {recipe.rating}/5</p>

                                <p>Notes: {recipe.notes || "No notes added."}</p>
                                <button type="button" onClick={() => handleEdit(recipe)}>Edit Recipe</button>
                                <button type="button" onClick={() => handleDelete(recipe.id)}>Remove</button>
                            </div>
                            )}
                        </div>
                    </article>))}
                </div>
            </section>
        </div>
    );
}

export default MyMeals;