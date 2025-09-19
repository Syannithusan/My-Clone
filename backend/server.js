// const express = require("express")
import express from "express"
import dotenv from "dotenv"

import authRoute from "./routes/auth.Route.js"

dotenv.config();
const app = express();
const PORT = process.env.PORT;

app.use("/api/auth" , authRoute);

app.get("/",(req , res)=>{
    res.send("Hello"); 
})

app.listen(PORT, ()=>{
    console.log(`server is running on ${PORT}`);
})