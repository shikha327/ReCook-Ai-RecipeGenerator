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
    let prompt = `
    Create a simple recipe using only these ingredients:

    ${ingredients.join(", ")}

    Return only JSON.

    Requirements:
    - Title: short (3-6 words)
    - Description: simple, maximum 2 sentences
    - Ingredients: only required items with name and quantity
    - Steps: easy instructions, maximum 6 steps
    - Use simple cooking language

    JSON format:

    {
        "recipeTitle":"",
        "recipeDescription":"",
        "ingredients":[
            {
                "name":"",
                "quantity":""
            }
        ],
        "steps":[
            ""
        ],
        "preparationTime":0,
        "cookingTime":0,
        "difficulty":"Easy",
        "calories":0
    }
    `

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
