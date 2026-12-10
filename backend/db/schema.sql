CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    github_id VARCHAR(100) UNIQUE NOT NULL,
    username VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS saved_recipes(
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    meal_id VARCHAR(50) NOT NULL,
    meal_name VARCHAR(255) NOT NULL,
    image_url TEXT NOT NULL,
    rating INTEGER DEFAULT 1 NOT NULL,
    notes TEXT DEFAULT '' NOT NULL,

    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CHECK (rating BETWEEN 1 AND 5),
    UNIQUE (user_id, meal_id)
);