// recipe search page

import { useState, useEffect } from "react";
import RecipeCard from "../components/RecipeCard";

function Discover() {
    const [search, setSearch] = useState("");
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [submittedSearch, setSubmittedSearch] = useState("chicken");

    useEffect(() => {
        async function fetchRecipes() {
            try {
                const response = await fetch(
                    `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(submittedSearch)}`
                );

                if (!response.ok) {
                    throw new Error("Failed to retrieve recipes.");
                }

                const data = await response.json();

                setRecipes(data.meals || []);
            }
            catch (error) {
                setError(error.message);
                setRecipes([]);
            }
            finally {
                setLoading(false);
            }
        }

        fetchRecipes();
    }, [submittedSearch]);

    function handleSearch(event) {
        event.preventDefault();

        const searchTerm = search.trim();

        if (searchTerm === submittedSearch) {
            return;
        }

        setLoading(true);
        setError("");
        setSubmittedSearch(searchTerm);
    }

    return (
        <div className="discover-page">
            <section className="discover-header">
                <h1>Discover Recipes</h1>

                <p>Search for delicious meals from all over the world.</p>

                <form className="search-form" onSubmit={handleSearch}>
                    <input type="text"
                        placeholder="search for a meal..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}></input>

                    <button type="submit">Search</button>
                </form>
            </section>

            <section className="recipe-result">
                <h2>Search Result</h2>

                {/* conditional rendering */}
                {loading && <p>Loading...</p>}

                {error && <p className="error-message">{error}</p>}

                {!loading && !error && recipes.length === 0 && (<p>No recipes found.</p>)}

                {/* display the recipe grid if loading is false and there is no error */}
                {!loading && !error && (<div className="recipe-grid">
                    {recipes.map((recipe) => (<RecipeCard key={recipe.idMeal} recipe={recipe} />))}
                </div>)}

            </section>
        </div>
    );
}

export default Discover;