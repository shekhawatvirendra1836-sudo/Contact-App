// For managing data and interaction with database
import mongoose from "mongoose";

 const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required : true
    },
    number:{
        type:Number,
        required : true
    },
    email:{
        type:String,
        required : true
    }
 })
  export default mongoose.model("Users", userSchema)