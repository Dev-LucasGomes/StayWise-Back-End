import express from "express"
import cors from "cors"
import employeeRouter from "./routes/employees.js"
import managerRouter from "./routes/manager.js"

const app = express()
const hostname = "http://localhost"
const port = 3000

app.use(express.json())
app.use(cors())

app.get("/", (_, response) => {
    response.status(200).json({
        success: true,
        statusCode: 200,
        body: {
            message: "Bem-vindo ao StayWise API!"
        }
    })
})

// app.use("/employees", employeeRouter)
app.use("/manager", managerRouter)

app.listen(port, () => {
    console.log(`API rodando em ${hostname}:${port}`)
})