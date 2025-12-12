import express from "express"
import { RegisterUser,login,RefreshToken } from "../Controllers/userController.js"

const router=express.Router()


router.post("/register",RegisterUser)
router.post("/login",login);
router.post("/refresh-token",RefreshToken);

export default router