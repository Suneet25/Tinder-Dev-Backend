const mongoose = require("mongoose");
const {Schema} = mongoose;
const connectionRequestSchema =  new Schema({
    fromUserId:{
        type: Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    toUserId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    status:{
        type:String,
        required:true,
        enum:{
            values:["ignored","interested","accepted","rejected"],
            message:`{VALUE} is incorrect status type`
        }
    }
},{
    timestamps:true
})

//Compound index
connectionRequestSchema.index({fromUserId:1,toUserId:1})

connectionRequestSchema.pre("save",function(){
   const connectionRequest = this;
   //check if the from and to user id are same
   if(connectionRequest.fromUserId.equals(connectionRequest.toUserId)){
     throw new Error("Cannot send the request to yourself!")
   }
})


module.exports=mongoose.model("Connection",connectionRequestSchema)