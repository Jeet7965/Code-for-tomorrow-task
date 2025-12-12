import express, { json } from "express"
import DbConnection from "./config/dbConnection.js"
import userRouter from "./routes/userRoutes.js"
const app =express()

DbConnection()

app.use(express.json());

const PORT=process.env.PORT || 3000

app.get("/",(req,res)=>{
    res.json({
        message:"Api connecetion make",
        status:true
    })
})

app.use("/api",userRouter);

app.listen(PORT,()=>{
    console.log(`This Port is running https://localhost:${PORT}`);
    
})
