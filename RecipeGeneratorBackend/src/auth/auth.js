import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

const auth = async (req, res, next) => {
    try {
        if (req.headers.authorization) {
            let token = req.headers.authorization.split(" ")[1]
            let decode = jwt.verify(token, process.env.SECRET_KEY)
            req.user = decode

            next()
        }
        else {
            return res.status(401).json({ message: "No token provided" });
        }

    }
    catch (err) {
        console.log(err)
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}
export default auth
