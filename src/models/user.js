const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { Schema } = mongoose;
const JWT_PRIVATE_KEY = process.env.JWT_PRIVATE_KEY;

const userSchema = new Schema(
  {
    firstName: {type:String,required:true,trim:true,index:true,minLength:4,maxLength:50},
    lastName: String,
    emailId: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      trim: true,
      required: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Invalid email address ", value);
        }
      },
    },
    password: {
      type:String,
      required:true,
      validate(value){
        if(!validator.isStrongPassword(value)){
          throw new Error("Please enter a strong password ", value);
          
        }
      }
    },
    isPremium:{type:Boolean,default:false},
      membershipType:{type:String},
    age: {type:Number,min:18},
    gender: String,
    hobbies:{type:[String],default:[]}
  },
  { timestamps: true },
);

userSchema.methods.getJWT = async function () {
  const user = this;
  const token = await jwt.sign({ _id:user._id }, JWT_PRIVATE_KEY , { expiresIn:"8d" });
   return token;
}

userSchema.methods.validatePassword = async function(passwordInputByUser){
  const user = this ;
  const passwordHash = user.password;
  const isPasswordValid  = await bcrypt.compare(passwordInputByUser,passwordHash);
  return isPasswordValid;
}

module.exports = mongoose.model("User", userSchema);
