const express = require("express");

const app = express();

app.use("/test",(req,res)=>{
    res.send("This is the test page")
})

app.use("/", (req,res)=>{
    res.send("Welcome to the home screen!")
})



let port = 7777;

app.listen(port,()=>{
    console.log("Server has started!");
    
})