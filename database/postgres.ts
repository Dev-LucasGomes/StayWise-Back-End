import postgres from "postgres"
import type { IConnection } from "../types/db-connection.js"

const Postgres: IConnection = {
    sql: undefined,

    connection() { 
        try {
            const connectionStatement = postgres(
                process.env.DATABASE_URL ?? "",
                {ssl: "require"}
            )

            this.sql = connectionStatement
            console.log("Conexão com o banco de dados bem sucedida!")
        } catch (error) {
            console.error(`Falha na conexão com o banco de dados: ${error}`)
        }
    }
}

export default Postgres