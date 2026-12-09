require("dotenv").config();

const express= require("express");
const cors = require("cors");
const pool = require("./config/db");
const recipeRoutes = require("./routes/recipeRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

//the middleware 
app.use(cors({origin: "http://localhost:5173", credentials: true}));

app.use(express.json());

//testing routes
app.get("/api/health", (req,  res)=> {res.status(200).json({message: "MyMealPrep API is running."});});

//database connection test
app.get("/api/db-test", async (req, res)=> {
    try{
        const result = await pool.query("SELECT NOW() AS current_time");

        res.status(200).json({message: "Database connection successful.", current_time: result.rows[0].current_time});
    }
    catch(error){
        console.error("Database error:", error.message);

        res.status(500).json({message: "Database connection failed."});
    }
});

app.use("/api/recipes", recipeRoutes);

//starting the server
app.listen(PORT, ()=> {console.log(`MyMealPrep server is running on port ${PORT}`);});

