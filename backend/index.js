import express from "express";
import dotenv from "dotenv";
import connection from "./config/db.js";
dotenv.config();

const app=express();
const port=process.env.PORT

connection();

app.get('/',(req,res)=>{
    res.send("WELCOME")
})

app.listen(port,()=>{
    console.log(`server is running on port: ${port}`);
    
});