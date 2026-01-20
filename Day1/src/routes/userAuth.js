const express=require('express');
const authRouter= express.Router();
const {register,login,logout,adminRegister}=require('../controllers/userAuthent');

//Register
const userMiddleware=require('../middleware/userMiddleware');
const adminMiddleware=require('../middleware/adminMiddleware');
authRouter.post('/register',register);
authRouter.post('/login',login);
authRouter.post('/logout',userMiddleware,logout);
authRouter.post('/admin/register',adminMiddleware,adminRegister);
// authRouter.get('/getprofile',getProfile);

module.exports=authRouter;

//Login

//Logout

//get user profile