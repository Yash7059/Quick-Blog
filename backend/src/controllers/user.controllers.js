import asynhandler from '../utils/asynhandler.js';
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import { User } from '../models/user.models.js';


const generateAccessRefreshToken=async(userId)=>{
  try {
    const user=  await User.findById(userId);
     const accesstoken= user.generateAccessToken()
      const refreshtoken=user.generateRefreshToken()
   user.refreshToken = refreshtoken
        await user.save({ validateBeforeSave: false })

        return {accesstoken:accesstoken, refreshtoken:refreshtoken}
  } catch (error) {
    throw new ApiError(500,"something went wrong while generating the tokens")
  }
}

const registerUser=asynhandler(async(req,res)=>{
 const{username,fullname,email,password}=req.body
 if(!username || !fullname || !email || !password){
    throw new ApiError(400,"fileds are required" )
 }
 if(!email.endsWith("@gmail.com")){
  throw new ApiError(400,"invalid email")
}
//  password validation (regex)
const passwordRegex = new RegExp(
  '^(?=.*[a-z])(?=.*\\d)(?=.*[!@#$%^&*()_+\\-=\\[\\]{};\'":\\\\|,.<>\\/?]).{8,}$'
);
if (!passwordRegex.test(password)) {
  throw new ApiError(
    400,
    "Password must be at least 8 characters, and include  lowercase, digit, and special character."
  );
}
 const existedUser = await User.findOne({
    $or:[{ username }, { email }]
})
if(existedUser){
    throw new ApiError(409,"User with email or username already exists")
}

const user =await User.create({
    fullname,
     username:username.toLowerCase(),
    email,
    password
})
const createdUser=await User.findById(user._id).select(
    "-password -refreshToken"
)
if(!createdUser){
    throw new ApiError(500,"something went wrong while registering the user")
}
   const {accesstoken,refreshtoken}=await generateAccessRefreshToken(user._id)
   const AuthenicatedUser =await User.findById(user._id).select("-password -refreshToken")
const options={
     httpOnly: true,
     secure: true
}
 return res
    .status(200)
    .cookie("accessToken", accesstoken, options)
    .cookie("refreshToken", refreshtoken, options)
    .json(
        new ApiResponse(
            200, 
            {
                user: AuthenicatedUser , accesstoken, refreshtoken
            },
           "User Register Successfully"
        )
    )
})

const loginUser=asynhandler(async(req,res)=>{
    const {identifier,password}= req.body;
    if(!identifier){
        throw new ApiError(400,"username or email is required")
    }

const user = await User.findOne({
    $or:[{username:identifier},{email:identifier}]
})
if(!user){
   throw new ApiError(404,"User with this username or email does not exists")
    }
    const isPasswordMatch= await user.isPasswordMatch(password);
    if(!isPasswordMatch){
        throw new ApiError(401,"invalid password")
    }
    const {accesstoken,refreshtoken}=await generateAccessRefreshToken(user._id)
   const loggedInUser =await User.findById(user._id).select("-password -refreshToken")
const options={
     httpOnly: true,
     secure: true
}
 return res
    .status(200)
    .cookie("accessToken", accesstoken, options)
    .cookie("refreshToken", refreshtoken, options)
    .json(
        new ApiResponse(
            200, 
            {
                user: loggedInUser, accesstoken, refreshtoken
            },
            "User logged In Successfully"
        )
    )
})

const logoutUser =asynhandler(async(req,res)=>{
await User.findByIdAndUpdate(
    req.user._id,
    {
     $unset:{
         refreshToken:1
     }
    },
    {
        new:true
    }
 )
 const options={
    httponly:true,
    secure:true
 }
 return res
 .status(200)
 .clearCookie("accessToken",options)
 .clearCookie("refreshToken",options)
 .json(new ApiResponse(200,{},"user logged out"))
})

const refreshAccessToken=asynhandler(async(req,res)=>{
  try {
      const incomingToken =req.cookies.refreshToken || req.body.refreshToken;
      if(!incomingToken){
          throw new ApiError(401,"unauthorized request")
      }
      const decodedToken =jwt.verify(incomingToken,process.env.REFRESH_TOKEN_SECRET);
      if(!decodedToken){
            throw new ApiError(401,"Invalid token")
      }
      const user =await User.findById(decodedToken._id);
      if(!user){
            throw new ApiError(401,"Invalid token")
      }
      if(incomingToken !== user?.refreshToken){
          throw new ApiError(401,"token is expired")
      }
      const options={
          httponly:true,
          secure:true
      }
     const {accessToken,newRefreshToken}=await  generateAccessRefreshToken(user._id)
     return res.
     status(200)
     .cookie("accessToken",accessToken,options)
     .cookie("refreshToken",newRefreshToken,options)
     .json(new ApiResponse(200
      ,{accessToken,refreshToken:newRefreshToken},
      "token refreshed"
     ))
  } catch (error) {
    throw new ApiError(401,error?.message || "invalid token ")
  }
})

const updateUser =asynhandler(async(req,res)=>{
    const userId= req.user._id;
    const {username,fullname,email}=req.body;
    if(!username && !fullname  && !email){
        throw new ApiError(400,"fields are required to update")
    }
    const updatedUser=await User.findByIdAndUpdate(userId,
        {
           $set:{
            fullname,
            email,
            username
           }
        },
        {
            new :true
        }
    ).select("-password -refreshToken")
    if(!updatedUser){
        throw new ApiError(404,"user not found")
    }
    return res
    .status(200)
    .json(new ApiResponse(200,updatedUser,"Account details updated successfully"))
})


const getCurrentUser=asynhandler(async(req,res)=>{
    const userId=req.user?._id;
    const currentUser=await User.findById(userId).select("-password -refreshToken");
    if(!currentUser){
        throw new ApiError(404,"user not found");
    }
    return res
    .status(200)
    .json(new ApiResponse(200,currentUser,"current user fetched"))
})

const changePassword =asynhandler(async(req,res)=>{
    const {currentPassword,newPassword,confirmPassword}= req.body;
    const userId=req.user?._id;
    if(!currentPassword && !newPassword && !confirmPassword){
        throw new ApiError(400,"passwords are required")
    }
     const user =await User.findById(userId)
     const isPasswordCorrect = await user.isPasswordMatch(currentPassword)
    if(!isPasswordCorrect){
        throw new ApiError(400,"password is incorrect")
    }
    //  password validation (regex)
const passwordRegex = new RegExp(
  '^(?=.*[a-z])(?=.*\\d)(?=.*[!@#$%^&*()_+\\-=\\[\\]{};\'":\\\\|,.<>\\/?]).{8,}$'
);
if (!passwordRegex.test(newPassword)) {
  throw new ApiError(
    400,
    "Password must be at least 8 characters, and include lowercase, digit, and special character."
  );
}
if(!(newPassword===confirmPassword)){
    throw new ApiError(400,"new and confirm password are not same")
}
 user.password=newPassword;
   await  user.save({validateBeforeSave:false})
   return res
   .status(200)
   .json(new ApiResponse(200,{},"password changed successfully"))
   
})

export{registerUser,loginUser,logoutUser,refreshAccessToken,
    updateUser,getCurrentUser,changePassword
}