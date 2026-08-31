import User from "../model/user.model.js"
import Recipe from "../model/recipe.model.js"
import bcrypt from "bcrypt"
import generateToken from "../../utils/generateToken.js"

export const signup = async (request, response) => {
    try {
        let { name, email, password } = request.body
        let saltKey = await bcrypt.genSalt(15)
        password = await bcrypt.hash(password, saltKey)
        await User.create({ name, email, password })
        return response.status(201).json({ message: "User signed up successfully" })
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ message: "Internal server error" })
    }
}

export const signin = async (request, response) => {
    try {
        let { email, password } = request.body
        let dbUser = await User.findOne({ email })
        if (!dbUser) {
            return response.status(400).json({ message: "Email is invalid" })
        }
        let status = await bcrypt.compare(password, dbUser.password)
        if (!status) {
            return response.status(400).json({ message: "Password is invalid" })
        }
        return response.status(200).json({
            message: "Signed in successfully",
            token: generateToken(dbUser),
            data: { id: dbUser._id, name: dbUser.name, email: dbUser.email }
        })
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ message: "Internal server error" })
    }
}

export const signout = async (request, response) => {
    return response.status(200).json({ message: "Signed out successfully" })
}

export const getProfile = async (request, response) => {
    try {
        let user = await User.findById(request.user.id)
        if (!user) {
            return response.status(404).json({ message: "User not found" })
        }
        let savedRecipeCount = await Recipe.countDocuments({ user: request.user.id })

        return response.status(200).json({
            message: "Profile fetched successfully",
            data: {
                name: user.name,
                email: user.email,
                profileImage: user.profileImage,
                savedRecipeCount,
                generatedRecipeCount: savedRecipeCount
            }
        })
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ message: "Internal server error" })
    }
}

export const uploadProfileImage = async (request, response) => {
    try {
        if (!request.file) {
            return response.status(400).json({ message: "Image is required" })
        }
        let imagePath = "/uploads/" + request.file.filename
        let user = await User.findByIdAndUpdate(
            request.user.id,
            { profileImage: imagePath },
            { new: true }
        )
        if (!user) {
            return response.status(404).json({ message: "User not found" })
        }
        return response.status(200).json({
            message: "Profile image uploaded successfully",
            data: { profileImage: user.profileImage }
        })
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ message: "Internal server error" })
    }
}

export const removeProfileImage = async (request, response) => {
    try {
        let user = await User.findByIdAndUpdate(
            request.user.id,
            { profileImage: null },
            { new: true }
        )
        if (!user) {
            return response.status(404).json({ message: "User not found" })
        }
        return response.status(200).json({ message: "Profile image removed successfully" })
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ message: "Internal server error" })
    }
}
