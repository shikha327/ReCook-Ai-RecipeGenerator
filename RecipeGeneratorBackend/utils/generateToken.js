import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

const generateToken = (dbUser) => {
    let token = jwt.sign({
        id: dbUser._id,
        email: dbUser.email
    }, process.env.SECRET_KEY, { expiresIn: "7d" })

    return token
}

export default generateToken
