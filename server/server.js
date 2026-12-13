import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import projectionRoutes from './routes/projections.js';
import {calculate} from './utils/calculate.js';
dotenv.config();
const app=express();
app.use(cors({origin:process.env.CLIENT_ORIGIN?.split(',')||'http://localhost:5173'}));
app.use(express.json({limit:'1mb'}));
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'MyoStat API'}));
app.post('/api/calculator/calculate',(req,res)=>{
 try{const result=calculate(req.body);res.json({result});}
 catch(e){res.status(400).json({message:e.message});}
});
app.use('/api/auth',authRoutes);
app.use('/api/projections',projectionRoutes);
const port=process.env.PORT||5000;
mongoose.connect(process.env.MONGO_URI).then(()=>{console.log('MongoDB connected');app.listen(port,()=>console.log(`MyoStat API running on ${port}`));})
.catch(err=>{console.error('MongoDB connection failed:',err.message);process.exit(1);});
