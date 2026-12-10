// saved users meals page

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function MyMeals() {

    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [unauthorized, setUnauthorized] = useState(false);

    const [editingId, setEditingId] = useState(null);
    const [rating, setRating] = useState(1);
    const [notes, setNotes] = useState("");

    const [updating, setUpdating] = useState(false);
    const [updateError, setUpdateError] = useState("");

    const [deletingId, setDeletingId] = useState(null);
    const [deleteError, setDeleteError] = useState("");

    useEffect(() => {
        async function fetchSavedRecipes() {
            setLoading(true);
            setError("");
            setUnauthorized(false);

            try {
                const response = await fetch("/api/recipes");

                if (response.status === 401) {
                    setUnauthorized(true);
                    setRecipes([]);
                    return;
                }

                if (!response.ok) {
                    throw new Error("Failed to retrieve saved recipes.");
                }

                const data = await response.json();
                setRecipes(data);
            }
            catch (error) {
                setError(error.message);
            }
            finally {
                setLoading(false);
            }
        }

        fetchSavedRecipes();
    }, []);

    const handleEdit = (recipe) => {
        setUpdateError("");
        setEditingId(recipe.id);
        setRating(recipe.rating);
        setNotes(recipe.notes);
    }

    async function handleUpdate(event, id) {
        event.preventDefault();

        setUpdating(true);
        setUpdateError("");

        try {
            const response = await fetch(`/api/recipes/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    rating: rating,
                    notes: notes
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to update recipe."
                );
            }

            setRecipes(previousRecipes =>
                previousRecipes.map(recipe =>
                    recipe.id === id ? data : recipe
                )
            );

            setEditingId(null);
        }
        catch (error) {
            setUpdateError(error.message);
        }
        finally {
            setUpdating(false);
        }
    }

    async function handleDelete(id) {
        if (!window.confirm("Are you sure you want to remove this recipe?")) {
            return;
        }

        setDeletingId(id);
        setDeleteError("");

        try {
            const response = await fetch(`/api/recipes/${id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to remove recipe."
                );
            }

            setRecipes(previousRecipes =>
                previousRecipes.filter(recipe => recipe.id !== id)
            );
        }
        catch (error) {
            setDeleteError(error.message);
        }
        finally {
            setDeletingId(null);
        }
    }

    if (loading) {
        return (
            <div className="my-meals-page">
                <p>Loading saved meals...</p>
            </div>
        );
    }

    if (unauthorized) {
        return (
            <div className="my-meals-page">
                <section className="my-meals-header">
                    <h1>My Meals</h1>
                    <p>Please log in to view your saved meals.</p>

                    <button
                        className="save-recipe-bttn"
                        onClick={() => {
                            window.location.href = "/auth/github";
                        }}
                    >
                        Login with GitHub
                    </button>
                </section>
            </div>
        );
    }

    if (error) {
        return (
            <div className="my-meals-page">
                <p className="error-message">{error}</p>
            </div>
        );
    }

    return (
        <div className="my-meals-page">
            <section className="my-meals-header">
                <h1>My Meals</h1>

                <p>My personal saved collection of meals</p>
            </section>

            <section className="saved-meals">
                <h2>Saved Meals ({recipes.length})</h2>

                {deleteError && (
                    <p className="error-message">{deleteError}</p>
                )}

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

                                    <button type="submit" disabled={updating}>
                                        {updating ? "Saving..." : "Save Changes"}
                                    </button>

                                    <button type="button" onClick={() => setEditingId(null)} disabled={updating}>Cancel</button>

                                    {updateError && (
                                        <p className="error-message">{updateError}</p>
                                    )}

                                </form>
                            ) : (<div className="saved-meal-info">
                                <p>Rating: {recipe.rating}/5</p>

                                <p>Notes: {recipe.notes || "No notes added."}</p>

                                <button type="button" onClick={() => handleEdit(recipe)} disabled={updating || deletingId !== null} >Edit Recipe</button>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(recipe.id)}
                                    disabled={deletingId !== null || updating}
                                >
                                    {deletingId === recipe.id ? "Removing..." : "Remove"}
                                </button>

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