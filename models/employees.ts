import Postgres from "../database/postgres.js"
import type { IEmployee } from "../types/employee.js"
import Model from "./model.js"

export default class EmployeeModel extends Model {
    private data: IEmployee | IEmployee[] | undefined

    constructor() {
        super("Funcionarios")
    }

    async getUserByEmail(email: string) {
        const res = await this.find(`Email = '${email}'`)

        // console.log(res)

        this.data = res as IEmployee
        return this
    }
    
    fetch() {
        return this.data
    }
}