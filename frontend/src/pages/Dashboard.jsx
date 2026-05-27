import React from "react";
import { useEffect, useState } from "react";
import axiosInstance from '../utils/AxiosInstances.js'

function Dashboard() {

const[publishedCount,setPublishedCount]=useState(0);
const[blogs,setBlogs]=useState([])
const[allBlogs,setAllBlogs]=useState([])
const[draft,setDraft]=useState([])
const getBlogs=async()=>{
  try {
    const response=await axiosInstance.get("/blogs/user-blog",
      {withCredentials:true}
    )
   console.log(response.data.data);
   
    const allBlogs = response.data.data;
    const published = [];
    const drafts = [];
    let count = 0;
    allBlogs.forEach((blog) => {
      if (blog.isPublished) {
        published.push(blog);
        count++;
      } else {
        drafts.push(blog);
      }
    });
    setAllBlogs(allBlogs)
    setBlogs(published);
    setDraft(drafts);
    setPublishedCount(count);

  } catch (error) {
    console.error("error:", error.response?.data || error.message);
  }
}
const updateBlogStauts=async(blogId)=>{
try {
  await axiosInstance.patch(`/blogs/update-blog-status/${blogId}`,{},
    {withCredentials:true}
  )
  getBlogs()
} catch (error) {
   console.error("Error updating blog status:", error.response?.data || error.message);
}
}
const deleteblog=async(blogId)=>{
  try {
    await axiosInstance.delete(`/blogs/delete-blog/${blogId}`,{withCredentials:true})
    getBlogs();
  } catch (error) {
     console.error("Error while deleting the blog:", error.response?.data || error.message);
  }
}
useEffect(()=>{
 getBlogs();
},[])
  return (
    <div className="p-6 text-white min-h-screen overflow-y-auto ">
      <h2 className="text-3xl font-semibold mb-6 border-b border-white/10 pb-2">
        Dashboard
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-[#1a2639] p-6 rounded-lg border border-white/10">
          <h3 className="text-xl font-semibold">Total Blogs</h3>
          <p className="text-3xl mt-2 font-bold text-blue-400">{allBlogs.length}</p>
        </div>
        <div className="bg-[#1a2639] p-6 rounded-lg border border-white/10">
          <h3 className="text-xl font-semibold">Published</h3>
          <p className="text-3xl mt-2 font-bold text-green-400">{publishedCount}</p>
        </div>
        <div className="bg-[#1a2639] p-6 rounded-lg border border-white/10">
          <h3 className="text-xl font-semibold">Drafts</h3>
          <p className="text-3xl mt-2 font-bold text-yellow-400">{draft.length}</p>
        </div>
      </div>

  
      <div className="bg-[#1a2639] p-6 rounded-lg border border-white/10">
        <h3 className="text-2xl font-semibold mb-4">Your Blogs</h3>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left border-collapse">
            <thead className="bg-[#141e30] text-white/80 text-sm">
              <tr>
                <th className="py-2 px-4 border-b border-white/10">Title</th>
                <th className="py-2 px-4 border-b border-white/10">Category</th>
                <th className="py-2 px-4 border-b border-white/10">Status</th>
                <th className="py-2 px-4 border-b border-white/10">Created</th>
                <th className="py-2 px-4 border-b border-white/10">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allBlogs.map((blog) => (
                <tr key={blog._id} className="hover:bg-white/5 transition">
                  <td className="py-3 px-4 border-b border-white/10">{blog.title}</td>
                  <td className="py-3 px-4 border-b border-white/10">{blog.category}</td>
                  <td className="py-3 px-4 border-b border-white/10">
                    <button
                    onClick={()=>updateBlogStauts(blog._id)}
                      className={`px-2 py-1 rounded-full cursor-pointer text-xs font-medium ${
                        blog.isPublished
                          ? "bg-green-500/20 text-green-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {blog.isPublished ? "Published" : "Draft"}
                    </button>
                  </td>
                  <td className="py-3 px-4 border-b border-white/10">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </td>
                 <td className="py-3 px-4 border-b border-white/10 ">
                 <button onClick={()=>deleteblog(blog._id)}
                  className="bg-red-500 hover:bg-red-700 text-white cursor-pointer text-xs px-3 py-1 rounded transition">Delete</button>
                 </td>
                </tr>
              ))}
              {allBlogs.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-white/50">
                    No blogs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard;
