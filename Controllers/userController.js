import { UserModel } from "../model/userModel.js";
import jwt, { decode } from 'jsonwebtoken'
import bcrypt from "bcrypt"
import { response } from "express";




export const RegisterUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const exists = await UserModel.findOne({ email });
        if (exists) {
            return res.json({
                message: " User already exists."
            })

        }
        const hassPassword = await bcrypt.hash(password, 10);
        const user = await UserModel.create({
            name,
            email,
            password: hassPassword
        })
        res.json({
            message: " User Register Successfully!",
            status: true,
            user
        })
    } catch (error) {

        res.json({
            message: `user not Register ${error.message}`,
            status: false

        })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.json({
                message: "User not found!"
            })
        }
        const Ismatch = await bcrypt.compare(password, user.password);

        if (!Ismatch) {
            return res.json({
                message: "Incorrect password!"
            })
        }

        const payload = { id: user._id, email: user.email }

        const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "1m" })

        const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "7d" })

        user.refreshToken = refreshToken;

        await user.save();

        res.json({
            message: "Login successfully",
            accessToken,
            refreshToken,
        })
    } catch (error) {
        res.json({
            message: error.message,
            status: false
        })
    }
}

export const RefreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.json({ message: "refresh token is required" })
        }
        const user = await UserModel.findOne({ refreshToken })
        if (!user) {
            return res.json({ message: "Invailid Refresh Token" })
        }
        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, async (err, decoded) => {

            if (err) {
                return res.json({ message: "Expire refresh token" })
            }

            const payload = { id: user._id, email: user.email }
            const newAccessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "1m" });
            const newrefreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "7d" })
            user.refreshToken = newrefreshToken;
            await user.save();

            res.json({
                message: "Refresh Token genreated.",
                accessToken: newAccessToken,
                refreshToken: newrefreshToken

            })
        })

    } catch (error) {
        res.json({
            message: error.message,
            status: false
        })

    }

}


