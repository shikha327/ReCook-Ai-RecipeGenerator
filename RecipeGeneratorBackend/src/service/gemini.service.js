import { GoogleGenAI } from "@google/genai"
import dotenv from "dotenv"
import fs from "fs"
dotenv.config()

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

export const detectIngredientsFromImage = async (imagePath, mimeType) => {
    let imageBytes = fs.readFileSync(imagePath)

    let prompt = `
Detect all visible food ingredients.
Return ONLY JSON.
Example:
{
  "ingredients": [
    "Tomato",
    "Onion",
    "Potato"
  ]
}
`

    let response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
            { text: prompt },
            {
                inlineData: {
                    data: imageBytes.toString("base64"),
                    mimeType: mimeType
                }
            }
        ]
    })

    let text = response.text.trim()
    if (text.startsWith("```")) {
        text = text.replace("```json", "").replace("```", "").trim()
    }

    let result = JSON.parse(text)
    return result.ingredients
}

export const generateRecipeFromIngredients = async (ingredients) => {
    const prompt = `
You are a recipe generation assistant.

Create one realistic, practical, and edible recipe based on the available ingredients.

Available ingredients:
${ingredients.join(", ")}

Follow these rules carefully:

1. Use the available ingredients as the main ingredients.
2. You may add a small number of common basic ingredients such as salt, oil, water, spices, onion, garlic, or herbs when necessary to make the recipe practical.
3. Do NOT create a recipe by simply mixing ingredients together. The result should be a meaningful dish or snack.
4. Never recommend eating unsafe raw ingredients such as raw flour.
5. Do not invent unusual ingredients that are unlikely to be available.
6. If the available ingredients are limited, create the simplest useful recipe possible.
7. Give realistic quantities for every ingredient.
8. Give clear and practical cooking steps.
9. Preparation time and cooking time must be realistic and given in minutes.
10. Difficulty must be one of: "Easy", "Medium", or "Hard".
11. Calories should be a reasonable approximate value for one serving.
12. Keep the recipe suitable for a normal home kitchen.
13. Return ONLY valid JSON. Do not include markdown, explanations, or text outside the JSON.

Requirements:

- recipeTitle: short and meaningful, 3-6 words
- recipeDescription: maximum 2 sentences
- ingredients: required ingredients with name and quantity
- steps: clear instructions, maximum 6 steps
- preparationTime: number in minutes
- cookingTime: number in minutes
- difficulty: Easy, Medium, or Hard
- calories: approximate calories per serving

Return exactly this JSON structure:

{
    "recipeTitle": "",
    "recipeDescription": "",
    "ingredients": [
        {
            "name": "",
            "quantity": ""
        }
    ],
    "steps": [
        ""
    ],
    "preparationTime": 0,
    "cookingTime": 0,
    "difficulty": "Easy",
    "calories": 0
}
`;

    let response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json"
        }
    })

    let data = JSON.parse(response.text)
    return data
}
