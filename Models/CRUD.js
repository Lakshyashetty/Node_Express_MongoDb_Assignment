const { Timestamp } = require("mongodb");
const mongoose=require("mongoose");
  const {connectDb}= require("./db")
const studSchema= mongoose.Schema({
    name:{
     type:String,
     lowercase:true,
     required:true,
    },
    email:{
        type:String,
        required:true,
    },
    course:{
        type:String,
        enum:["Python","java","C++","Web Development"],
        required:true
    },
    age:{
        type:Number,
        required:true
    }
},
{timestamps:true},
);
const studModel=mongoose.model("student",studSchema);
connectDb();

const express=require("express");
const app= express();
app.use(express.json());
app.get("/showemp",async(req,res)=>{
    try {
        const result=await studModel.find();
        res.json(result);
    } catch (error) {
        console.log(error);
        
    }
});
app.post("/insertemp",async(req,res)=>{
    const data =new studModel({
        name:req.body.name, 
        email:req.body.email,
        course:req.body.course,
        age:req.body.age
    });
const result=await data.save();
res.json(result)
});
app.patch("/updateemp/:id", async(req,res)=>{
    try {
       const result =await studModel.findByIdAndUpdate(req.params.id,req.body,
        {new:true}
    ) ;
    res.json(result)  
    } catch (error) {
        console.log(error);
        
    }
   
});
app.delete("/deleteemp/:id",async (req,res) => {
    try {
        const result=await studModel.findByIdAndDelete(req.params.id)
        res.json(result);
    } catch (error) {
        console.log(error);
        
    } 
});
app.listen(3000,()=>{
    console.log("Running....");
    
    
});
