
import jwt from "jsonwebtoken"

export const generateToken = ({id,username,email})=>{
  return jwt.sign({ id, username, email }, process.env.MY_SECRET,
    {expiresIn:"30d"}
  );
}