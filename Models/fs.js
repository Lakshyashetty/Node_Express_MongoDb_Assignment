const fs=require("fs");
// fs.readFile("./file.txt",(err,data)=>{
//     if (err) {
//        console.log(err);
        
//     }
//     else{
//         console.log(data.toString());
        
//     }
// });
const data=" hello...";
fs.writeFile("./file.txt",data,(err)=>{
    if (data) {
        console.log(data);
    }else{
        console.log(err); 
    }
});

// fs.appendFile("./file.txt",data,(err)=>{
//     if (data) {
//         console.log(data);
        
//     }
//     else{
//         console.log(err);   
//     }
// });
// fs.unlink("./file.txt",(err)=>{
//     if (err) {
//         console.log(err);
        
//     }
//     else{
//         console.log("file Deleted...");
        
//     }
// })