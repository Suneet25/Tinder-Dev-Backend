const mongoose = require("mongoose")
const DB_CONNECTION_SECRET = process.env.DB_CONNECTION_SECRET

const connectDB = async()=>{
   await mongoose.connect(DB_CONNECTION_SECRET)
}

module.exports={connectDB}