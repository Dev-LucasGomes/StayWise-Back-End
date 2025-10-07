import type { Request, Response } from "express"
import UserModel from "../models/user.js"
import bcrypt from "bcryptjs"

const instance = new UserModel()

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body
    const user = await instance.getUserByEmail(email)

    if (!user) {
        res.status(404).json({
            success: false,
            statusCode: 404,
            body: {
                error: "Usuário não encontrado."
            }
        })

        return
    }

    const checkPassword = bcrypt.compare(password, user.password)

    if (!checkPassword) {
        res.status(422).json({
            success: false,
            statusCode: 422,
            body: {
                error: "Senha incorreta."
            }
        })

        return
    }

    res.status(201).json({
        success: true,
        statusCode: 201,
        body: {
            user,
            token: 0
        }
    })
}