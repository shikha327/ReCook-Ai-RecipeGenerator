import mongoose from "mongoose";

const ingredientSchema = new mongoose.Schema({
    name: String,
    quantity: String
}, { _id: false })

const recipeSchema = new mongoose.Schema({
    recipeTitle: {
        type: String,
        require: true
    },
    recipeDescription: {
        type: String
    },
    ingredients: [ingredientSchema],
    steps: [String],
    preparationTime: {
        type: Number
    },
    cookingTime: {
        type: Number
    },
    difficulty: {
        type: String,
        enum: ["Easy", "Medium", "Hard"]
    },
    calories: {
        type: Number
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        require: true
    }
}, { timestamps: true })

const Recipe = mongoose.model("recipes", recipeSchema)
export default Recipe
