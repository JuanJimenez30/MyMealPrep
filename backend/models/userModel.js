const pool = require("../config/db");

async function findOrCreateUser(githubId, username, email){
    const result = await pool.query("INSERT INTO users (github_id, username) VALUES ($1, $2) ON CONFLICT (github_id) DO UPDATE SET username = EXCLUDED.username RETURNING *", [githubId, username]);

    return result.rows[0];
}

async function getUserById(id){
    const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);

    return result.rows[0];
}

module.exports = {
    findOrCreateUser,
    getUserById
};