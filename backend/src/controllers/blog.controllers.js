import asynhandler from '../utils/asynhandler.js';
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import { Blog } from '../models/blog.models.js';
import {uploadOnCloudinary,deleteImageOnCloudinary} from '../utils/Cloudinary.js'


const createBlog=asynhandler(async(req,res)=>{
  const userId=req.user?._id;
    const{title,  description,category, content,isPublished}=req.body;
    console.log(req.body);
    
    if(!title && !  description && !category &&!content){
        throw new ApiError(400,"fields are required")
    }
    const blogLocalFilePath=req.file?.path 
    if(!blogLocalFilePath){
        throw new ApiError(400,"blog is required")
    }
    const blogFile= await uploadOnCloudinary(blogLocalFilePath);
    if(!blogFile){
         throw new ApiError(400 ,"blog is required")
       
    }
  const createdBlog= await Blog.create({
    title,
    description,
    category,
    isPublished:String(isPublished).toLowerCase() === "true",
    blogImage:blogFile.url,
    owner:userId,
    content,
   })
   if(!createdBlog){
     throw new ApiError(500,"something went wrong while creating Blog")
   }
   return res
   .status(200)
   .json(new ApiResponse(200,createdBlog,"Blog created successfuly"))

})

const deleteBlog=asynhandler(async(req,res)=>{
    const {blogId} =req.params;
   const Userblog = await Blog.findByIdAndDelete(blogId);
    if(!Userblog){
        throw new ApiError(404,"blog not found")
    }
     return res
    .status(200)
    .json(new ApiResponse(200,{},"blog deleted successfully"))
})

const getBlogs = asynhandler(async (req, res) => {
  const { search = "", category } = req.query;

  const matchStage = { isPublished: true };

  if (search) {
    matchStage.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { content: { $regex: search, $options: "i" } },
    ];
  }
  if (category && category !== "All") {
    matchStage.category = category;
  }


  const blogs = await Blog.aggregate([
    { $match: matchStage },
    {
      $project: {
        title: 1,
        description: 1,
        category: 1,
        content: 1,
        blogImage: 1,
        createdAt: 1,
      },
    },
    { $sort: { createdAt: -1 } },
  ]);

  return res.status(200).json(
    new ApiResponse(
      200,
      blogs, 
      blogs.length > 0 ? "Blogs fetched successfully" : "No blogs found for this filter"
    )
  );
});

const getSingleBlog=asynhandler(async(req,res)=>{
  const {blogId}=req.params;
  if(!blogId){
    throw new ApiError(400,"blogId required")
  }
 const blog= await Blog.findById(blogId).populate("owner","username");
  if(!blog){
    throw new ApiError(404,"blog not found")
  }
  return res
  .status(200)
  .json(new ApiResponse(200,blog,"blog fetched successfully"))
})

const getUserBlogs=asynhandler(async(req,res)=>{
  const userId=req.user?._id;
  const blog = await Blog.find({owner:userId})
if(!blog){
  throw new ApiError(404,"blog not found")
}
  
   return res
   .status(200)
   .json(new ApiResponse(200,blog,"Blog fetched successfully"))
})

const updateBlogStauts=asynhandler(async(req,res)=>{
  const {blogId}=req.params;
  if(!blogId){
    throw new ApiError(400,"blogId required")
  }
  const blog=await Blog.findById(blogId)
  if(!blog){
    throw new ApiError(404,"blog not found")
  }
  blog.isPublished=!blog.isPublished;
  await blog.save({validateBeforeSave:false})
  return res
  .status(200)
  .json(new ApiResponse(200,blog,"stauts updated successfully"))
})

export{createBlog,deleteBlog,getBlogs,getUserBlogs,updateBlogStauts,getSingleBlog}