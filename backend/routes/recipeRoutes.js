const express = require("express");
const recipeController = require("../controllers/recipeController");
const requireAuth = require("../middleware/authMiddleware");

const router = express.Router();

router.use(requireAuth);

router.get("/", recipeController.getRecipes);

router.post("/", recipeController.createRecipe);

router.put("/:id", recipeController.updateRecipe);

router.delete("/:id", recipeController.deleteRecipe);

module.exports = router;