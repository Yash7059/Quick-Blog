import {Router} from "express";
import{verifyjwt} from '../middlewares/Auth.middlewares.js'
import {createBlog,deleteBlog,getBlogs,getUserBlogs,updateBlogStauts,getSingleBlog} from '../controllers/blog.controllers.js'
import {upload}from '../middlewares/Multer.middlewares.js'

const router=Router();



router.route("/").get(getBlogs)
router.route("/create-blog").post(verifyjwt,upload.single("blogImage"),createBlog)
router.route("/delete-blog/:blogId").delete(verifyjwt,deleteBlog)
router.route("/update-blog-status/:blogId").patch(verifyjwt,updateBlogStauts)
router.route("/user-blog").get(verifyjwt,getUserBlogs)
router.route("/blog/:blogId").get(getSingleBlog)

export default router