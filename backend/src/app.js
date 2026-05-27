import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors'
import { ApiError } from "./utils/ApiError.js";
const app=express();

app.use(cors({
    origin:process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials:true
}))



app.use(express.json({limit:'16kb'}))
app.use(express.urlencoded({limit:'16kb',extended:true}))
app.use(cookieParser())


import userRouter from './routes/user.routes.js'
import blogRouter from './routes/blog.routes.js'

app.use("/api/users",userRouter)
app.use("/api/blogs",blogRouter)

app.use((err, req, res, next) => {
  console.error("Error handler caught:", err);

  if (err instanceof ApiError) {
    return res.status(err.stautscode || 500).json({
      success: false,
      message: err.message,
      errors: err.errors || []
    });
  }

  return res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});


export default app;