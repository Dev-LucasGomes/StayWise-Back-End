import sql from "../database/postgres.js"

export default abstract class Model {
    protected entity: string

    constructor(entity: string) {
        this.entity = entity
    }

    public async find(terms?: string) {
        const query = `SELECT * FROM ${this.entity}` + (terms ? ` WHERE ${terms}` : "")

        console.log(query)

        const res = await sql`${query}`
        return res
    }
}