import dotenv from 'dotenv'
dotenv.config({
  path:'./.env'
})

import { v2 as cloudinary } from "cloudinary";
import fs from 'fs'

 cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET
    });

const uploadOnCloudinary=async(localFilePath)=>{
 try{
     if(!localFilePath) return null;
  const response = await cloudinary.uploader.upload(localFilePath,{
    resource_type:'auto'
  })
  console.log('file is uploaded on cloudinary ',response.url);
   fs.unlinkSync(localFilePath)
  return response
 } catch (error) {
  console.error("Cloudinary Upload Error:", error); 
    fs.unlinkSync(localFilePath)
    return null
 }
}

const deleteImageOnCloudinary=async(oldPublicId)=>{
  try {
    await cloudinary.uploader.destroy(oldPublicId,{
      resource_type:'image'
    }).then(result=>console.log(result));
    console.log("file deleted from cloudinary");
    
  } catch (error) {
    console.log("while deleting the file from cloudinary error ouccered ",error);
    
  }
}
const deleteVideoOnCloudinary=async(oldPublicId)=>{
  try {
    await cloudinary.uploader.destroy(oldPublicId,{
      resource_type:'video'
    }).then(result=>console.log(result));
    console.log("file deleted from cloudinary");
    
  } catch (error) {
    console.log("while deleting the file from cloudinary error ouccered ",error);
    
  }
}

export{uploadOnCloudinary,deleteImageOnCloudinary,deleteVideoOnCloudinary};