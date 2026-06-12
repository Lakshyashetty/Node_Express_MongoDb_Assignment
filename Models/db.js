
const mongoose=require("mongoose");
const connectDb=()=>{
    mongoose.connect("mongodb://localhost:27017/CRUD3_Db")
    .then((result) => {
        console.log("Connected...");
        
    }).catch((err) => {
        console.log(err);
        
    });

}
connectDb();
module.exports={connectDb}