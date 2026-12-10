# MyMealPrep

## Project Overview

MyMealPrep is a full-stack web application that allows users
to discover recipes, view ingredients and cooking instructions,
and create their own personal collection of saved meals.

Users can authenticate through GitHub, save recipes, assign
ratings, write personal notes, and remove recipes from their
collection.

This application was developed as a final project for CSC 372
at the University of North Carolina at Greensboro.

## Live Deployment

- Website: https://mymealprep.onrender.com
- GitHub: https://github.com/JuanJimenez30/MyMealPrep

## Features

- Responsive website for desktop and mobile devices.
- Search for recipes using TheMealDB API.
- View recipe images, ingredients, and cooking instructions.
- Login and logout using GitHub OAuth.
- Save recipes to a personal meal collection.
- View previously saved recipes.
- Update recipe ratings and personal notes.
- Remove saved recipes.
- Persistent data storage using PostgreSQL.
- Authentication-protected recipe management.
- Duplicate recipe prevention.
- Loading indicators and error handling.

## Technologies Used

### Frontend

- HTML
- CSS
- JavaScript
- React
- React Router
- Vite

### Backend

- Node.js
- Express.js
- Passport.js
- GitHub OAuth
- Express Session
- connect-pg-simple
- node-postgres (pg)
- dotenv
- CORS

### Database

- PostgreSQL
- Neon

### External API

- TheMealDB API

### Development and Deployment

- Visual Studio Code
- Git
- GitHub
- Render
- ESLint
- npm

## Application Architecture

MyMealPrep uses a full-stack architecture that separates the
frontend, backend, and database.

The React frontend handles the user interface, navigation,
recipe discovery, and communication with the backend.

The Express backend handles authentication, API requests,
data validation, and database operations.

PostgreSQL stores user information, saved recipes, and
authentication sessions.

TheMealDB provides external recipe information, including
meal names, images, ingredients, and cooking instructions.

In production, Express serves both the React production
build and the backend API through a single Render web service.

## Project Structure

    MyMealPrep/
    ├── backend/
    │   ├── config/
    │   │   ├── db.js
    │   │   └── passport.js
    │   ├── controllers/
    │   │   ├── authController.js
    │   │   └── recipeController.js
    │   ├── db/
    │   │   └── schema.sql
    │   ├── middleware/
    │   ├── models/
    │   │   ├── recipeModel.js
    │   │   └── userModel.js
    │   ├── routes/
    │   │   ├── authRoutes.js
    │   │   └── recipeRoutes.js
    │   ├── .env.example
    │   ├── package.json
    │   └── server.js
    ├── frontend/
    │   ├── src/
    │   │   ├── components/
    │   │   │   ├── Navbar.jsx
    │   │   │   ├── RecipeCard.jsx
    │   │   │   └── Footer.jsx
    │   │   ├── pages/
    │   │   │   ├── Home.jsx
    │   │   │   ├── Discover.jsx
    │   │   │   ├── RecipeDetails.jsx
    │   │   │   └── MyMeals.jsx
    │   │   ├── App.jsx
    │   │   ├── App.css
    │   │   ├── index.css
    │   │   └── main.jsx
    │   ├── package.json
    │   └── vite.config.js
    ├── .gitignore
    └── README.md

## Database Schema

The PostgreSQL database contains two main application tables:
users and saved_recipes.

### users

| Column | Data Type | Description |
|--------|-----------|-------------|
| id | SERIAL | Primary key |
| github_id | VARCHAR(100) | Unique GitHub user ID |
| username | VARCHAR(255) | GitHub username |

### saved_recipes

| Column | Data Type | Description |
|--------|-----------|-------------|
| id | SERIAL | Primary key |
| user_id | INTEGER | Foreign key referencing users |
| meal_id | VARCHAR(50) | TheMealDB recipe ID |
| meal_name | VARCHAR(255) | Recipe name |
| image_url | TEXT | Recipe image URL |
| rating | INTEGER | Personal rating from 1 to 5 |
| notes | TEXT | Personal recipe notes |

### Database Relationships and Constraints

- One user can have many saved recipes.
- Each saved recipe belongs to one user.
- The user_id column is a foreign key referencing users.
- Ratings must be between 1 and 5.
- A combination of user_id and meal_id must be unique.
- Deleting a user also deletes their saved recipes.

A separate session table is managed by connect-pg-simple
to provide persistent authentication sessions.

## REST API Endpoints

### Recipe Endpoints

All recipe endpoints require authentication.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/recipes | Retrieve saved recipes |
| POST | /api/recipes | Save a new recipe |
| PUT | /api/recipes/:id | Update rating and notes |
| DELETE | /api/recipes/:id | Remove a saved recipe |

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /auth/github | Begin GitHub authentication |
| GET | /auth/github/callback | Handle GitHub OAuth callback |
| GET | /auth/user | Retrieve authenticated user |
| POST | /auth/logout | End the user's session |

### Server Testing Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Verify server status |
| GET | /api/db-test | Verify database connection |

### HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Successful request |
| 201 | Recipe successfully created |
| 400 | Invalid request or input |
| 401 | Authentication required |
| 404 | Requested resource not found |
| 409 | Duplicate saved recipe |
| 500 | Internal server error |

## Third-Party API Integration

MyMealPrep uses TheMealDB API to retrieve recipe information.

Search recipes by name:

    https://www.themealdb.com/api/json/v1/1/search.php?s=chicken

Retrieve a recipe by its ID:

    https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772

The frontend uses asynchronous fetch requests to retrieve
recipe information and display it dynamically.

Recipe information is provided by TheMealDB, while personal
ratings, notes, and saved recipe records are stored in
PostgreSQL.

## Authentication and Security

MyMealPrep uses GitHub OAuth through Passport.js.

Users authenticate using their GitHub accounts instead of
creating separate usernames and passwords.

Express Session and connect-pg-simple maintain authentication
sessions using PostgreSQL.

Authentication middleware protects the recipe API endpoints.

Parameterized SQL queries are used to help prevent SQL
injection. Database queries also verify recipe ownership
to prevent users from modifying another user's saved recipes.

Environment variables protect sensitive information such as
database credentials, GitHub credentials, and session secrets.

Production session cookies use HTTPS.

## Local Installation

### Prerequisites

- Node.js (version 24.24.0 or a compatible newer version)
- npm
- Git
- Neon PostgreSQL database
- GitHub OAuth application

### 1. Clone the Repository

```bash
git clone https://github.com/JuanJimenez30/MyMealPrep.git
cd MyMealPrep
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm ci
```

### 3. Install Backend Dependencies

```bash
cd ../backend
npm ci
```

### 4. Configure the Database

Create a PostgreSQL database using Neon.

Execute the SQL statements located in:

    backend/db/schema.sql

### 5. Configure Environment Variables

Create a .env file inside the backend directory using
.env.example as a reference.

```env
PORT=3000
DATABASE_URL=your_neon_database_connection_string
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_CALLBACK_URL=http://localhost:3000/auth/github/callback
SESSION_SECRET=your_session_secret
FRONTEND_URL=http://localhost:5173
```

Register the following callback URL in your GitHub OAuth
application:

    http://localhost:3000/auth/github/callback

Do not commit the .env file or share sensitive credentials.

### 6. Start the Backend

Open a terminal inside the backend directory.

```bash
npm run dev
```

The backend will run at:

    http://localhost:3000

### 7. Start the Frontend

Open a separate terminal inside the frontend directory.

```bash
npm run dev
```

The frontend will run at:

    http://localhost:5173

Open the frontend URL in your browser.

## Deployment

MyMealPrep is deployed using a Render web service.

The React frontend is compiled into production files using
Vite, and Express serves these files alongside the REST API.

### Build Command

```bash
npm ci --include=dev --prefix frontend && npm run build --prefix frontend && npm ci --prefix backend
```

### Start Command

```bash
npm start --prefix backend
```

Production environment variables are configured through the
Render dashboard.

The production GitHub OAuth callback URL is:

    https://mymealprep.onrender.com/auth/github/callback

## Testing

The application was tested locally and after deployment.

Testing included:

- Responsive desktop and mobile layouts.
- Recipe searches and recipe details.
- GitHub login and logout.
- Authentication-protected endpoints.
- All four CRUD operations.
- Database persistence after refreshing.
- Duplicate recipe prevention.
- Invalid API routes.
- Production builds.
- ESLint code quality checks.
- npm dependency security audits.

## Design Decisions

I decided to use React for the frontend because it allowed
me to create reusable components and dynamically update
the user interface using state.

I used Express for the backend because it provides a
straightforward way to create REST API endpoints and
organize the application into routes, controllers, and models.

PostgreSQL was selected because the application requires
persistent data storage and relationships between users
and their saved recipes.

I chose TheMealDB because it provides recipe information
that can be retrieved dynamically instead of requiring me
to manually create a large recipe database.

I implemented GitHub OAuth because it allows users to
authenticate without requiring the application to store
their passwords.

I deployed the frontend and backend together using Render
to simplify communication between the two parts of the
application and make authentication easier to manage.

## Development Challenges

One challenge I encountered was connecting the React
frontend to the Express backend. I resolved this by
configuring a Vite proxy during local development and
using relative API URLs.

Another challenge was implementing persistent CRUD
operations. Initially, recipe modifications only existed
in React state. I connected these operations to the backend
so that changes would be permanently stored in PostgreSQL.

I also encountered an ESLint error involving synchronous
state updates inside a React effect. I resolved this by
restructuring the recipe search functionality and using
a separate state variable for submitted searches.

During deployment, Render initially failed to build the
frontend because Vite was not installed when NODE_ENV was
set to production. I resolved this by including development
dependencies in the frontend build command.

Another deployment challenge involved GitHub authentication.
A misspelled environment variable caused the application
to redirect users to localhost instead of the production
website. I used Render's logs to identify and correct
the environment variable.

## Lessons Learned

Throughout this project, I gained a better understanding
of how frontend and backend technologies communicate
within a full-stack web application.

I learned how to use React components, state, effects,
and routing to create a dynamic user interface.

I also learned how to create REST API endpoints using
Express, organize backend code into separate modules,
and execute parameterized SQL queries using PostgreSQL.

Implementing authentication helped me understand OAuth,
sessions, cookies, and protected API endpoints.

Deploying the application helped me understand the
differences between development and production environments,
including environment variables, production builds,
and HTTPS configuration.

This project also improved my debugging and problem-solving
skills by requiring me to identify and resolve issues
across multiple parts of the application.

## Future Improvements

Possible future improvements include:

- Weekly meal planning.
- Automatically generated grocery lists.
- Recipe filtering by category or cuisine.
- Nutritional information for recipes.
- Additional authentication providers.
- User-created recipes.
- Improved accessibility.
- Automated frontend and backend testing.
- Additional security improvements.

## Acknowledgments

Recipe information and images are provided by TheMealDB.

- TheMealDB: https://www.themealdb.com/
- React: https://react.dev/
- Express: https://expressjs.com/
- Neon: https://neon.tech/
- Render: https://render.com/

## Author

Juan Jimenez

University of North Carolina at Greensboro

CSC 372 - Web Development

Fall 2026