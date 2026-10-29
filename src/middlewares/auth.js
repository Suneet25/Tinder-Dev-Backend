
const jwt = require("jsonwebtoken");
const User = require("../models/user")
const JWT_PRIVATE_KEY = process.env.JWT_PRIVATE_KEY;

 async function userAuth (req,res,next){
    try {
        
        let {token} = await req.cookies;
        if(!token) return res.status(401).send("Please Login!")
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