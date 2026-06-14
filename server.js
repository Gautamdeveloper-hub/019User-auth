import express from "express"
import { authRouter } from "./router/auth-router.js";
import { connectDB } from "./model/mongoose.js";
import cookieParser from "cookie-parser";
const app = express()
const PORT = 5000;

await connectDB()
app.use(cookieParser())
app.use(express.json())
app.use(authRouter);

app.listen(PORT, ()=>{
  console.log(`Server running on address http://localhost:${PORT}`)
})