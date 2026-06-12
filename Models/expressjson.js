const { log } = require("console");
const express=require("express");
const message = require("../utils/message");

const app=express();
app.use(express.json());
app.get("/",(req,res)=>{
    res.end(message);
})
app.post("/add",(req,res)=>{
    const data=req.body
    console.log(data);
    res.json({
        mess:message,
        data});
    
});
app.listen(3000,()=>{
    console.log("Running");
    
})