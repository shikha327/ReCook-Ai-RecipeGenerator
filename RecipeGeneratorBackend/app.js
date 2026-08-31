import express from "express"
import dotenv from "dotenv"
dotenv.config()
import cors from "cors"
import dns from "dns"

import mongoose_con from "./src/db/dbConfig.js"
import userRouter from "./src/router/user.router.js"
import recipeRouter from "./src/router/recipe.router.js"

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use("/uploads", express.static("uploads"))

app.use("/api", userRouter)
app.use("/api/recipes", recipeRouter)

const serverStart = async () => {
    try {
        await mongoose_con()

        app.listen(process.env.PORT || 3000, () => {
            console.log("server started")
        })
    }
    catch (err) {
        console.log(err)
    }
}
serverStart()
