import {Router} from 'express';
import {body,validationResult} from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import auth from '../middleware/auth.js';
const router=Router();
const tokenFor=user=>jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'});
router.post('/register',[body('name').trim().notEmpty(),body('email').isEmail().normalizeEmail(),body('password').isLength({min:8})],async(req,res)=>{
 const errors=validationResult(req);if(!errors.isEmpty())return res.status(400).json({message:'Provide a name, valid email and password of at least 8 characters.'});
 try{const {name,email,password}=req.body;if(await User.findOne({email}))return res.status(409).json({message:'Email is already registered.'});const user=await User.create({name,email,password:await bcrypt.hash(password,12)});res.status(201).json({token:tokenFor(user),user:{id:user._id,name:user.name,email:user.email}});}
 catch(e){res.status(500).json({message:'Could not register account.'});}
});
router.post('/login',[body('email').isEmail(),body('password').notEmpty()],async(req,res)=>{
 try{const user=await User.findOne({email:req.body.email.toLowerCase()});if(!user||!await bcrypt.compare(req.body.password,user.password))return res.status(401).json({message:'Incorrect email or password.'});res.json({token:tokenFor(user),user:{id:user._id,name:user.name,email:user.email}});}
 catch{res.status(500).json({message:'Could not log in.'});}
});
router.get('/me',auth,(req,res)=>res.json({user:{id:req.user._id,name:req.user.name,email:req.user.email}}));
export default router;
