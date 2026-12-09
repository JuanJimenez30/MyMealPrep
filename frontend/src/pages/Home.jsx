// home page

import {Link} from "react-router-dom";

function Home() {
    return(
        <div className="home-page">
            <section className="hero">
                <h1>Welcome to MyMealPrep</h1>

                <p>Discover delicious recipes, save your favorite recipes, and simplify your meal preparations</p>

                <Link to="/discover" className="hero-bttn">Explore Recipes</Link>
            </section>

            <section className="feature">
                <h2>Why Choose MyMealPrep?</h2>

                <div className="feature-grid">
                    
                    <article className="feature-card">
                        <h3>Discover Meals</h3>
                        <p>Explore from a wide variety of recipes from all over the world. To your tastes and dietary needs.</p>
                    </article>

                    <article className="feature-card">
                        <h3>Personalize Recipes</h3>
                        <p>Add your personal notes and ratings to the recipes you've saved.</p>
                    </article>
                </div>
            </section>
        </div>
    );
}
export default Home;