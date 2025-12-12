import mongoose from "mongoose";

const userSchema =mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true,
        length:8
    },
    refreshToken:{
        type:String,default:""
    }
})

export const UserModel =mongoose.model("User",userSchema)