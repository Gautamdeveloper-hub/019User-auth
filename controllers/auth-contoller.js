import { users } from "../model/mongoose.js";
import bcrypt from "bcryptjs"
import { generateToken } from "../services/auth-service.js";
export const home =  async (req,res) =>{
  try {  
    const token = req.cookies.access_token;
    res.status(200).send("hey gautam", { token });
  } catch (error) {
    console.log(error)
  }
}

export const register = async (req,res) =>{
  try {
    res .status(200).send("Please Registration ");
  } catch (error) {
    res.status(500).send("Interal server error")
  }
}

export const login = async (req,res)=>{
const { username, password, email } = req.body;

 const passwordHashing = await hashPassword(password)
 const user = await users.create({
   username,
   password: passwordHashing,
   email,
 });

 const token = generateToken({
   id:user._id,
   username:user.username,
   email:user.email
 })

 res.cookie("access_token", token
 )
//  console.log(token);
//  console.log(users)
 res.status(200).send({message: "user create successfully"})

}



const hashPassword = async(passowrd) =>{
  return  await bcrypt.hash(passowrd , 12)
}


