import express from "express"
import {
    detectIngredients,
    generateRecipe,
    saveRecipe,
    getSavedRecipes,
    getRecipeById,
    deleteRecipe
} from "../controller/recipe.controller.js"
import auth from "../auth/auth.js"
import upload from "../middleware/upload.js"

const router = express.Router()

router.post("/detect-ingredients", auth, upload.single("image"), detectIngredients)
router.post("/generate", auth, generateRecipe)
router.post("/save", auth, saveRecipe)
router.get("/", auth, getSavedRecipes)
router.get("/:id", auth, getRecipeById)
router.delete("/:id", auth, deleteRecipe)

export default router
