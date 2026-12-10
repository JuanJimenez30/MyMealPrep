const pool = require("../config/db");

async function getRecipes(userId){
    const result = await pool.query("SELECT  * FROM saved_recipes WHERE user_id = $1 ORDER BY id DESC", [userId]);

    return result.rows;
}

async function createRecipe(userId, mealId, mealName, imageUrl) {
    const result = await pool.query("INSERT INTO saved_recipes (user_id, meal_id, meal_name, image_url) VALUES ($1, $2, $3, $4) RETURNING *",[userId, mealId, mealName, imageUrl]);

    return result.rows[0];
}

async function updateRecipe(id, userId, rating, notes){
    const result = await pool.query("UPDATE saved_recipes SET rating = $1, notes = $2 WHERE id = $3 AND user_id = $4 RETURNING *", [rating, notes, id, userId]);

    return result.rows[0];
}

async function deleteRecipe(id, userId){
    const result = await pool.query("DELETE FROM saved_recipes WHERE id = $1 AND user_id = $2 RETURNING *", [id, userId]);

    return result.rows[0];
}

module.exports={
    getRecipes,
    createRecipe,
    updateRecipe,
    deleteRecipe
};