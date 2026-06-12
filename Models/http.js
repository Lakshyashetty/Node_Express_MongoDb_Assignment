const fs=require("fs");
const http=require("http");
const path = require("path");
const server=http.createServer((req,res)=>{
   let path="./views/";
    switch (req.url) {
        case "/":
            path+="home.html"

            break;

          case "/about":
            path+="about.html"
            
            break;
        default:
            path+="default.html"   
            break;
    }
    fs.readFile(path, (err, data) => {
        if (err) {
          console.log(err);
        } else {
          res.end(data);
        }
      });
});
server.listen(3000,()=>{
    console.log("connected running on port 3000");
    
})