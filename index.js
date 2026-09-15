const express=require("express");
const app=express();
app.get("/login",function(req,res){
    res.json({
        msg:"you are login"
    })
})
app.get("/",function(req,res){
res.send("hello babe")
})
app.get("/send",function(req,res){
    res.json({
        msg:"hi i am keshav"
    })
})


app.listen(3000,()=>{
    console.log("the port is starting");
})
