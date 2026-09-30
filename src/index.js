const express = require("express");
const { adminAuth } = require("./middlewares/auth.js");

const app = express();

// app.use("/tes+t",(req,res)=>{
//     // console.log("QUERY",req.query);
//     // console.log("PARAMS",req.params);
    
//     res.send("This is the test page")
// })

// app.use("/", (req,res,next)=>{
//     // res.send("Welcome to the home screen!")
//     console.log("Run First!");
//      next()
    
// })

app.use("/user", (req,res,next)=>{
    // res.send("Welcome to the home screen!")
    console.log("Run Second!");
    next()
    
})
app.use("/user", (req,res,next)=>{
     res.send("Welcome to the home screen!")
    console.log("Run Third!");
    // next()
    
})

app.use("/admin",adminAuth)

app.get("/admin/getAllData",(req,res)=>{
    // try {
    //     // res.send("Sent All Data")
        throw error("jasd")
    // } catch (error) {
    //     res.status(500).send("Something went wrong!")
    // }
})


app.use("/",(err,req,res,next)=>{
    if(err){

        res.status(500).send("Bhaari Mistake!")
    }
})

let port = 7777;

app.listen(port,()=>{
    console.log("Server has started!");
    
})