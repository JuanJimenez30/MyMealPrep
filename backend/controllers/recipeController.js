const recipeModel = require("../models/recipeModel");

async function getRecipes(req, res){
    try{
        const  recipes = await recipeModel.getRecipes(req.user.id);

        res.status(200).json(recipes);
    }
    catch(error){
        console.error(error);

        res.status(500).json({message: "Failed to retrieve saved recipes"});
    }
}

async function createRecipe(req, res){
    try{
        const {meal_id, meal_name, image_url} = req.body;

        if(!meal_id || !meal_name || !image_url){
            return res.status(400).json({message: "All recipe fields are required"});
        }

        const recipe= await recipeModel.createRecipe(req.user.id, meal_id, meal_name, image_url);

        res.status(201).json(recipe);
    }
    catch(error){
        if(error.code === "23505"){
            return res.status(409).json({message: "The recipe has already been saved"});
        }

        console.error(error);
        res.status(500).json({message: "Failed to save the recipe"});
    }
}

async function updateRecipe(req, res){
    try{
        const id = Number(req.params.id);
        const {rating, notes} = req.body;

        if(!Number.isInteger(id) || id <= 0){
            return res.status(400).json({message: "Invalid recipe ID"});
        }

        if(!Number.isInteger(rating) || rating < 1 || rating > 5){
            return res.status(400).json({message: "Rating must be an integer between 1 and 5."});
        }

        if(typeof notes !== "string"){
            return res.status(400).json({message: "Notes must be a string."});
        }

        const recipe = await recipeModel.updateRecipe(id, req.user.id, rating, notes);

        if(!recipe){
            return res.status(404).json({message: "Recipe not found."});
        }

        res.status(200).json(recipe);
    }
    catch(error){
        console.error(error);

        res.status(500).json({message: "Failed to update the recipe."});
    }
}

async function deleteRecipe(req, res){
    try{
        const id = Number(req.params.id);

        if(!Number.isInteger(id) || id <= 0){
            return res.status(400).json({message: "Invalid recipe ID."});
        }

        const recipe = await recipeModel.deleteRecipe(id, req.user.id);

        if(!recipe){
            return res.status(404).json({message: "Saved Recipe not found."});
        }

        res.status(200).json({message: "Recipe deleted successfully."});
    }
    catch(error){
        console.error(error);

        res.status(500).json({message: "Failed to delete the recipe."});
    }
}

module.exports ={
    getRecipes,
    createRecipe,
    updateRecipe,
    deleteRecipe
}