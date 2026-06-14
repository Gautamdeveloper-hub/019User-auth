import mongoose from "mongoose";

export const connectDB =  async() =>{
  await mongoose.connect("mongodb://localhost:27017/mern-admin");
}

const newSchema = new mongoose.Schema({
  username:{type:String},
  email:{type:String},
  password:{type:String}
},{
  timestamps:true
}

)

export const users = mongoose.model("user" , newSchema)

