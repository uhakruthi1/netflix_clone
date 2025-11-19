import express, { json } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from "bcrypt";
import {user} from "../models/users.js"
import bodyParser from 'body-parser';
import { loginLimiter } from '../middleware/loginLimiter.js';

const router=express.Router();
var jsonParser = bodyParser.json()

// Signuppppppppppp

router.post("/signup",jsonParser, async (req,res)=>{
   console.log("✅ BACKEND RECEIVED SIGNUP");

    const {email, name, password}= req.body;
    const exists = await user.findOne({email})
    
    if(exists){
        console.log("already exists")
        res.json({"message":"already exists"})
    }

    const hashed = await bcrypt.hash(password,10);
    await user.create({name, email, password: hashed});

    return res.json({"message":"successfull"})

})



// Loginnnnn

router.post("/login",loginLimiter, jsonParser, async (req,res)=>{
    console.log("listening")
    const {email,password}=req.body


    console.log(email)
    const exists= await user.findOne({email});
    
    if(!exists) return res.json({"message":"User doesnot exist"});
    const match=bcrypt.compare(password,exists.password);

    if(!match) return res.json({"message":"incorrect password"});

    const token =jwt.sign({email}, process.env.JWT_SECRET);
    console.log("successfull")
    return res.json({"message":"Login succesfull",token})

})

export default router;