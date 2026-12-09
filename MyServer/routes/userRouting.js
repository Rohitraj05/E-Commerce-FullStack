import express from 'express'
import { signup,login, getUser, userLogout } from '../Controller/usercontroller.js';
import { authMiddleware } from '../middleware/jwt.js';

 
 


const userRouter= express.Router();

userRouter.post('/signup',signup)
userRouter.post('/login',login)
userRouter.get('/get-user-details',authMiddleware,getUser)
userRouter.get('/logout',authMiddleware,userLogout);


export default userRouter;
