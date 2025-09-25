import mongoose from "mongoose";


const userSchema=new mongoose.Schema({
    fullname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true 
    },
    password:{ 
        type:String,
    },
    mobile:{
        type:String,
        required:true, 
        unique:true
    },
    role:{
        type:String,
        enum:["user","owner","deliveryBoy"],
        default:"user",   
        required:true
    },
    resetOpt:{
        type:String,
    },
    isOtpverified:{
        type:Boolean,
        default:false
    },
    otpExpiry:{
        type:Date
    },
    rating:{
        average:{type:Number,default:0},
        count:{type:Number,default:0}
    }

},{timestamps:true})


const User=mongoose.model("User",userSchema);

export default User;