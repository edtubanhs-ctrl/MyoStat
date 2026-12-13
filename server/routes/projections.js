import {Router} from 'express';
import {body,validationResult} from 'express-validator';
import Projection from '../models/Projection.js';
import auth from '../middleware/auth.js';
import {calculate} from '../utils/calculate.js';
const router=Router();router.use(auth);
router.post('/',[body('input').isObject()],async(req,res)=>{
 const errors=validationResult(req);if(!errors.isEmpty())return res.status(400).json({message:'Projection input is required.'});
 try{const result=calculate(req.body.input);const projection=await Projection.create({userId:req.user._id,...result});res.status(201).json({projection});}
 catch(e){res.status(400).json({message:e.message});}
});
router.get('/',async(req,res)=>{const projections=await Projection.find({userId:req.user._id}).sort({createdAt:-1});res.json({projections});});
router.get('/:id',async(req,res)=>{const projection=await Projection.findOne({_id:req.params.id,userId:req.user._id});if(!projection)return res.status(404).json({message:'Projection not found.'});res.json({projection});});
router.put('/:id',async(req,res)=>{try{const result=calculate(req.body.input);const projection=await Projection.findOneAndUpdate({_id:req.params.id,userId:req.user._id},result,{new:true,runValidators:true});if(!projection)return res.status(404).json({message:'Projection not found.'});res.json({projection});}catch(e){res.status(400).json({message:e.message});}});
router.delete('/:id',async(req,res)=>{const projection=await Projection.findOneAndDelete({_id:req.params.id,userId:req.user._id});if(!projection)return res.status(404).json({message:'Projection not found.'});res.json({message:'Projection deleted.'});});
export default router;
