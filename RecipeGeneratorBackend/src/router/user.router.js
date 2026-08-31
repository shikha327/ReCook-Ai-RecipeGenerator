import express from "express"
import {
    signup,
    signin,
    signout,
    getProfile,
    uploadProfileImage,
    removeProfileImage
} from "../controller/user.controller.js"
import auth from "../auth/auth.js"
import upload from "../middleware/upload.js"

const router = express.Router()

router.post("/auth/signup", signup)
router.post("/auth/signin", signin)
router.post("/auth/signout", auth, signout)

router.get("/profile", auth, getProfile)
router.post("/profile/image", auth, upload.single("image"), uploadProfileImage)
router.delete("/profile/image", auth, removeProfileImage)

export default router
