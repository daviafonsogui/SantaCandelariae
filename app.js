import express from "express";
import private_routers from "./src/routers/private.router.js"
const app = express()
app.use(express.json())

app.use("/common_user", private_routers)



app.listen(3000, ()=>{
    console.log("Server rodando")
})