import { useRef, useState } from "react";
import axiosInstance from '../../utils/AxiosInstances.js'
import { useEffect } from "react";
import { toast } from 'react-toastify';
function Blog(){
 const [title, setTitle] = useState('');
 const [description, setDescription] = useState('');
 const [content, setContent] = useState('');
 const [category, setCategory] = useState('');
 const [published, setPublished] = useState(false);
 const [blogImage, setBlogImage] = useState(null);
  const fileInputRef = useRef(null);
 const handleSubmit=async(e)=>{
  try {
    e.preventDefault();
     const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("content", content);
    formData.append("isPublished", published);
    formData.append("category", category);
  if (blogImage) {
  formData.append("blogImage", blogImage);
}
    const response=await axiosInstance.post("/blogs/create-blog",formData,
      {
        headers: {
        "Content-Type": "multipart/form-data",
      },
      withCredentials:true
    }
     )
console.log("Blog created:", response.data);
 toast.success("blog created successfully!"); 
  setTimeout(() => {
    setTitle('');
setDescription('');
setContent('');
setCategory('');
setPublished(false);
setBlogImage(null);
if (fileInputRef.current) {
      fileInputRef.current.value = ""; 
    }
  },3000);

  } catch (err) {
    console.error("Error creating blog:", err.response?.data || err.message);
      if (err.response?.data?.message) {
          toast.error(err.response.data.message); 
        } else {
          toast.error("blog not created"); 
        }
         setTimeout(() => {
    setTitle('');
setDescription('');
setContent('');
setCategory('');
setPublished(false);
setBlogImage(null);
if (fileInputRef.current) {
      fileInputRef.current.value = ""; 
    }
  },3000);
  
  }
 }
  return (
    <div className="px-6 py-8  text-white h-full overflow-y-auto">
      <h2 className="text-3xl font-semibold mb-6 border-b border-white/10 pb-2">
        Create New Blog
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
        <div>
          <label className="block mb-1 text-sm text-white/80">Blog Title</label>
          <input
            type="text"
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            placeholder="Enter your blog title"
            className="w-full p-3 rounded-md bg-[#1a2639] border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm text-white/80">Short Description</label>
          <input
            type="text"
             value={description}
            onChange={(e)=>setDescription(e.target.value)}
            placeholder="A brief intro to your blog..."
            className="w-full p-3 rounded-md bg-[#1a2639] border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm text-white/80">Blog Content</label>
          <textarea
            rows="8"
             value={content}
            onChange={(e)=>setContent(e.target.value)}
            placeholder="Write your blog here..."
            className="w-full p-3 rounded-md bg-[#1a2639] border border-white/10 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm text-white/80">Thumbnail Image</label>
          <input
          ref={fileInputRef}
            type="file"
            accept="image/*"
             onChange={(e) => setBlogImage(e.target.files[0])}
            className="w-full p-2 rounded-md bg-[#1a2639] border border-white/10 text-white file:bg-blue-600 file:text-white file:rounded file:px-4 file:py-1 file:border-0"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm text-white/80">Category</label>
          <select
          value={category}
          onChange={(e)=>setCategory(e.target.value)}
            className="w-full p-3 rounded-md bg-[#1a2639] border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <option value="">Select a category</option>
            <option value="Technology">Technology</option>
            <option value="Fitness">Fitness</option>
            <option value="Food">Food</option>
            <option value="Sports">Sports</option>
            <option value="Education">Education</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Travel">Travel</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            value={published}
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
          />
          <label  className="text-white/80">
            Publish immediately (otherwise saved as draft)
          </label>
        </div>

        <button
          type="submit"
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-blue-500 text-white font-semibold py-2 px-6 rounded-md transition"
        >
          {published ? "Publish Blog" : "Save as Draft"}
        </button>
      </form>
    </div>
  );
}

export default Blog;