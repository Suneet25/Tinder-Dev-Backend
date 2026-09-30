 function adminAuth (req,res,next){
    let token = "xyz";
    if("xyz"===token){
        next()
    }else{
     res.status(401).send("Not Authorized")
    }

}

module.exports = {adminAuth}