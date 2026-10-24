
const jwt = require("jsonwebtoken");
const User = require("../models/user")
const JWT_PRIVATE_KEY = "SUNEET@45";

 async function userAuth (req,res,next){
    try {
        
        let {token} = await req.cookies;
        if(!token) return res.status(400).send("Token is invalid!!")
        const {_id} = jwt.verify(token,JWT_PRIVATE_KEY) ;
        const user = await User.findOne({_id})
        if(!!user){            
            req.user = user;
            next()
        }
    } catch (error) {
         res.status(401).send("Not Authorized")
    }

}

module.exports = {userAuth}