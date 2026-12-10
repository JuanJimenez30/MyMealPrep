const pool = require("../config/db");

async function findOrCreateUser(githubId, username, email){
    const result = await pool.query("INSERT INTO user (github_id, username) VALUES ($1, $2) ON CONFLICT (github_id) DO UPDATE SET username = EXCLUDED.username RETURNING *", [github_id, username]);

    return result.rows[0];
}

async function getUserById(id){
    const result = await pool.query("SELECT * FROM user WHERE id = $1", [id]);

    return result.rows[0];
}

module.exports = {
    findOrCreateUser,
    getUserById
};