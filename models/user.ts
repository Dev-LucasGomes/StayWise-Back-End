import Postgres from "../database/postgres.js"
import Model from "./model.js"

const { sql } = Postgres

export default class UserModel extends Model {
    constructor() {
        super("users")
    }

    async getUserByEmail(email: string) {
        const res = await this.find(`email = '${email}'`)
        return res
    }
}