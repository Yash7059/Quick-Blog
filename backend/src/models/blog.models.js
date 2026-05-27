import mongoose from 'mongoose';
import aggregatePaginate from 'mongoose-aggregate-paginate-v2';

const blogSchema= new mongoose.Schema({
   blogImage:{
    type:String,
    required:true
   },
   title:{
    type:String,
    required:true
   },
   description:{
    type:String,
    required:true
   },
   category:{
    type:String,
    required:true,
    enum:["Technology","Fitness","Food","Sports","Education","Lifestyle","Travel"],
   },
   content:{
    type:String,
    required:true
   },
   isPublished:{
      type:Boolean,
      default:false
   },
   owner:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
   }
},{timestamps:true})

blogSchema.plugin(aggregatePaginate);
export const Blog = mongoose.model('Blog',blogSchema)