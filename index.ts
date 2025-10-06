import express from "express"
import cors from "cors"
import { config } from "dotenv"
import Postgres from "./database/postgres.js"

config()

const app = express()
const hostname = "http://localhost"
const port = 3000

app.use(express.json())
app.use(cors())

Postgres.connection()

app.get("/", (_, response) => {
    response.status(200).json({
        success: true,
        statusCode: 200,
        body: {
            message: "Bem-vindo ao StayWise API!"
        }
    })
})

app.listen(port, () => {
    console.log(`API rodando em ${hostname}:${port}`)
})