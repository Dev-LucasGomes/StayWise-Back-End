import type postgres from "postgres";

export interface IConnection {
    connection: () => void,
    sql: postgres.Sql<{}> | undefined
}