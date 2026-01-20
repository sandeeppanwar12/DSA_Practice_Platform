

const jwt= require('jsonwebtoken');
const User = require('../models/user');
const redisClient = require('../config/redis');
const adminMiddleware=async(req,res,next)=>{
    try{
      const {token}=req.cookies;
        if(!token){
            throw new Error("Unauthorized");
        }
          const payload= jwt.verify(token,"process.env.JWT_SECRET");
          const{_id}=payload;
          if(!_id){
            throw new Error("Unauthorized");
          }
          const user=await User.findById(_id);
            if(!user){
                throw new Error("Unauthorized");
            }
            if(user.role !== 'admin')
    {
        throw new Error("Forbidden: Admins only");
    }
            //Radis ke blocklist m check karna padega kahi ye token blocklist me to nahi hai.
            const isBlocked=await redisClient.exists(`token:${token}`);
                   if(isBlocked){
                       throw new Error("Unauthorized");
                   }
                   console.log("User authenticated:",user);
                   req.result=user;
                 next();
    }
    catch(err){
        res.status(401).send({message:err.message});
    }
}

module.exports=adminMiddleware;

