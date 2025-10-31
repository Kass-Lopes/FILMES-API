
import express from "express"
import { Route } from "./routes/routes"

const app = express()
app.use(express.json())
app.use(Route)

app.listen("8000", ()=>{ console.log("servidor rodando") })