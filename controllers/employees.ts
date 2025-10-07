import type { Request, Response } from "express"
import bcrypt from "bcryptjs"
import EmployeeModel from "../models/employees.js"
import type { IEmployee } from "../types/employee.js"

const instance = new EmployeeModel()

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body

    try {
        const employee = (await instance.getUserByEmail(email)).fetch() as IEmployee

        console.log(email, password, employee)

        // if (!employee) {
        //     res.status(404).json({
        //         success: false,
        //         statusCode: 404,
        //         body: {
        //             text: "Funcionário não encontrado."
        //         }
        //     })

        //     return
        // }

        // const checkPassword = await bcrypt.compare(password, employee.Senha_Hash!)

        // if (!checkPassword) {
        //     res.status(422).json({
        //         success: false,
        //         statusCode: 422,
        //         body: {
        //             text: "Senha incorreta."
        //         }
        //     })

        //     return
        // }

        // res.status(201).json({
        //     success: true,
        //     statusCode: 201,
        //     body: {
        //         employee,
        //         token: 0
        //     }
        // })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            statusCode: 500,
            body: error
        })
    }
}