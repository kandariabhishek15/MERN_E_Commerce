import express from 'express'
import mongoose from 'mongoose';
import userRouter from "./Routers/user.js";
import bodyParser from "express";
import productRouter from "./Routers/product.js";
import cartRouter from "./Routers/cart.js";
import addressRouter from "./Routers/address.js";
import cors from "cors";
import { config } from 'dotenv';
 
const app = express();

app.use(bodyParser.json())

//.env setup
config({path:'.env'})

app.use(cors({
  origin:true,
  methods:["GET","POST","PUT","DELETE"],
  credentials:true
}))

//home
app.get("/",(req,res)=>{
  res.json({message:"this is home route"})
})

//user router
app.use('/api/user',userRouter)

//product router
app.use('/api/product',productRouter)

//cart router
app.use('/api/cart',cartRouter)

//address router
app.use("/api/address",addressRouter)



mongoose.connect(process.env.MONGOO_URI
  ,{
    dbName:"MERN_E_Commerce"
  }
).then(()=>console.log("MongoDB Connected Succssfully...!")).catch((err)=>console.log(err));

const port = process.env.PORT;
app.listen(port,()=>console.log(`Server is running on port ${port}`))
