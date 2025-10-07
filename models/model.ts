import Postgres from "../database/postgres.js"

const { sql } = Postgres

export default abstract class Model {
    protected entity: string

    constructor(entity: string) {
        this.entity = entity
    }

    public async find(terms?: string) {
        const query = `SELECT * FROM ${this.entity}` + terms ? ` WHERE ${terms}` : ""

        try {
            if (sql) {
                const res = await sql`${query}`
                return res
            }
        } catch (error) {
            console.error(error)
        }
    }
}