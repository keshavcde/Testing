const express=require("express");
const app=express();
app.post("/login",function(req,res){
    res.json({
        msg:"you are login"
    })
})
app.listen(3000,()=>{
    console.log("the port is starting");
})