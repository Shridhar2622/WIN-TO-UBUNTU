const mongoose=require("mongoose")


const UserSchema=new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required:true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    tempOtp:{
        type: Number
    },
    profile: {
        type: String
    },
    image: {
        type: String
    },
    bio:{
        type: String,
        default: "Hey, Let's chat"
    },
    OTP: {type: Number},
    otpExpiresAt: Date
},{timestamps: true})


module.exports=mongoose.model("User",UserSchema)