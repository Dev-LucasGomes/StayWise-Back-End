import type { Request, Response } from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import ManagerModel from "../models/crud_manager.js"

const instance = new ManagerModel()
const JWT_SECRET = process.env.JWT_SECRET;

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body

    try {
        const employee = await instance.findByEmail(email)

        if (!employee) {
            res.status(404).json({
                success: false,
                statusCode: 404,
                body: {
                    text: "Funcionário não encontrado."
                }
            })

            return
        }

        const checkPassword = await bcrypt.compare(password, employee.senha_hash!)

        if (!checkPassword) {
            res.status(422).json({
                success: false,
                statusCode: 422,
                body: {
                    text: "Senha incorreta."
                }
            })

            return
        }

        const token = jwt.sign({ id: employee.id_funcionario }, JWT_SECRET!, { expiresIn: "7d" })

        const { senha_hash, ...employeeRest } = employee

        res.status(201).json({
            success: true,
            statusCode: 201,
            body: {
                employee: employeeRest,
                token
            }
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            statusCode: 500,
            body: error
        })
    }
}