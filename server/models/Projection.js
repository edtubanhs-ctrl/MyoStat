import mongoose from 'mongoose';
const schema=new mongoose.Schema({userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},input:{type:mongoose.Schema.Types.Mixed,required:true},current:{type:mongoose.Schema.Types.Mixed,required:true},presets:{type:mongoose.Schema.Types.Mixed,required:true},custom:{type:mongoose.Schema.Types.Mixed,required:true}},{timestamps:true});
export default mongoose.model('Projection',schema);
