const mongoose = require("mongoose")
const DB_CONNECTION_SECRET = "mongodb+srv://suneetpanigrahi53_db_user:6kz0xjIosX2RxqaQ@cluster0.b9rffpy.mongodb.net/TinderDev?appName=Cluster0"
const connectDB = async()=>{
   await mongoose.connect(DB_CONNECTION_SECRET)
}

module.exports={connectDB}