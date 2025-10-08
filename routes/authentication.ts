import express from "express"
import { login } from "../controllers/authentication.js"

const authRouter = express.Router()

authRouter.post("/login", login)

export default authRouter