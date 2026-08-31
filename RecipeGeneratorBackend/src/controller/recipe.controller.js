import Recipe from "../model/recipe.model.js"
import { detectIngredientsFromImage, generateRecipeFromIngredients } from "../service/gemini.service.js"
import fs from "fs"

export const detectIngredients = async (request, response) => {
    try {
        if (!request.file) {
            return response.status(400).json({ message: "Image is required" })
        }
        let ingredients = await detectIngredientsFromImage(request.file.path, request.file.mimetype)
        fs.unlink(request.file.path, () => {})

        if (!ingredients || ingredients.length === 0) {
            return response.status(200).json({ message: "No ingredients detected", data: [] })
        }

        return response.status(200).json({ message: "Ingredients detected successfully", data: ingredients })
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ message: "Internal server error" })
    }
}

export const generateRecipe = async (request, response) => {
    try {
        let { ingredients } = request.body
        if (!ingredients || ingredients.length === 0) {
            return response.status(400).json({ message: "Ingredients are required" })
        }

        let recipe = await generateRecipeFromIngredients(ingredients)
        return response.status(200).json({ message: "Recipe generated successfully", data: recipe })
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ message: "Internal server error" })
    }
}

export const saveRecipe = async (request, response) => {
    try {
        let {
            recipeTitle,
            recipeDescription,
            ingredients,
            steps,
            preparationTime,
            cookingTime,
            difficulty,
            calories
        } = request.body

        let recipe = await Recipe.create({
            recipeTitle,
            recipeDescription,
            ingredients,
            steps,
            preparationTime,
            cookingTime,
            difficulty,
            calories,
            user: request.user.id
        })

        return response.status(201).json({ message: "Recipe saved successfully", data: recipe })
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ message: "Internal server error" })
    }
}

export const getSavedRecipes = async (request, response) => {
    try {
        let recipes = await Recipe.find({ user: request.user.id })
        return response.status(200).json({ message: "Recipes fetched successfully", data: recipes })
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ message: "Internal server error" })
    }
}

export const getRecipeById = async (request, response) => {
    try {
        let recipe = await Recipe.findById(request.params.id)
        if (!recipe) {
            return response.status(404).json({ message: "Recipe not found" })
        }
        return response.status(200).json({ message: "Recipe fetched successfully", data: recipe })
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ message: "Internal server error" })
    }
}

export const deleteRecipe = async (request, response) => {
    try {
        let recipe = await Recipe.findByIdAndDelete(request.params.id)
        if (!recipe) {
            return response.status(404).json({ message: "Recipe not found" })
        }
        return response.status(200).json({ message: "Recipe deleted successfully" })
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ message: "Internal server error" })
    }
}
