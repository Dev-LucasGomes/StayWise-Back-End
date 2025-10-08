import express from "express"
import cors from "cors"
import managerRouter from "./routes/manager.js"
import roomRouter from "./routes/room.js"
import authRouter from "./routes/authentication.js"
import guestRoutes from "./routes/guest.js"
import reservationRoutes from "./routes/reservation.js"
import housekeepingRouter from "./routes/housekeeping.js"
import serviceRouter from "./routes/service.js"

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

app.use("/auth", authRouter)
app.use("/manager", managerRouter)
app.use("/room", roomRouter)
app.use("/guests", guestRoutes)
app.use("/reservations", reservationRoutes)
app.use("/housekeeping", housekeepingRouter)
app.use("/service", serviceRouter)
app.listen(port, () => {
    console.log(`API rodando em ${hostname}:${port}`)
})
