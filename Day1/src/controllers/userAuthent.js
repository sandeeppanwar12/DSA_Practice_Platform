const User=require('../models/user');
const validate=require('../utils/validator');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const redisClient = require('../config/redis');

const register=async (req,res)=>{
  try{
    validate(req.body);
    const {firstName,emailId,password}=req.body;

    req.body.password=await bcrypt.hash(password,10);
    req.body.role="user";
    const user=await User.create(req.body);
    const token=jwt.sign({_id:user._id,emailId,role:'user'},"process.env.JWT_SECRET",{expiresIn:'1h'});
    res.cookie('token',token,{maxAge:3600000,httpOnly:true});
    res.status(201).send({message:"User registered successfully",userId:user._id});  
}
  catch(err){
    res.status(400).send({message:err.message})
  }
}


const login=async(req,res)=>{
    try{
        const {emailId,password}=req.body;
        if(!emailId || !password){
            throw new Error("EmailId and Password are required");
        }
     const user= await User.findOne({emailId});
     const match=bcrypt.compare(password,user.password);

     if(!match){
        throw new Error("Invalid credentials");
     }
    const token=jwt.sign({_id:user._id,emailId,role:user.role},"process.env.JWT_SECRET",{expiresIn:'1h'});
    res.cookie('token',token,{maxAge:3600000,httpOnly:true});
    res.status(200).send({message:"Login successful"});
    }
    catch(err){
        res.status(400).send({message:err.message});
    }
     
}

const logout=async(req,res)=>{
    try{
         const {token}=req.cookies;
        //Token add krr dunga Redis ke blocklist m.
        const payload= jwt.decode(token);

        await redisClient.set(`token:${token}`,'Blocked');
        await redisClient.expireAt(`token:${token}`,payload.exp);
        res.cookie('token','',{expires:new Date(0)});
        res.status(200).send({message:"Logout successful"});
        //cookies ko clear krr dena..
    }
    catch(err){
        res.status(501).send({message:err.message});
    }
}

const adminRegister = async(req,res) => {
   try{
     validate(req.body);
     console.log("sandy is an champ");

    const {firstName,emailId,password}=req.body;

    req.body.password=await bcrypt.hash(password,10);

    const user=await User.create(req.body);
    const token=jwt.sign({_id:user._id,emailId,role:user.role},"process.env.JWT_SECRET",{expiresIn:'1h'});
    res.cookie('token',token,{maxAge:3600000,httpOnly:true});
    res.status(201).send({message:"User registered successfully",userId:user._id});  
}
  catch(err){
    res.status(400).send({message:err.message})
  }
}

module.exports={register,login,logout,adminRegister};