import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstances from "../utils/AxiosInstances";

function SingleBlog() {
  const { blogId } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    getSingleBlog();
  }, [blogId]);

  const getSingleBlog = async () => {
    try {
      const response = await axiosInstances.get(`/blogs/blog/${blogId}`, {
        withCredentials: true,
      });
      setBlog(response.data.data);
    } catch (error) {
      console.error("Error fetching blog:", error.response?.data || error.message);
    }
  };

  if (!blog) return <div className="text-white p-10">Loading...</div>;

  const formattedDate = new Date(blog.createdAt).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="min-h-screen px-4 py-10 bg-gradient-to-b from-[#0f172a] to-[#141e30]">
      <div className="max-w-4xl mx-auto bg-[#1e293b] p-6 sm:p-8 rounded-2xl shadow-md border border-white/10 text-white">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3 leading-tight">
          {blog.title}
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg italic text-white/90 mb-4">
          {blog.description}
        </p>

        {/* Metadata */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-white/60 mb-6 gap-2">
          <span>
            Written by: <span className="text-white/80">{blog.owner?.username}</span>
          </span>
          <span>
            Published on: <span className="text-white/80">{formattedDate}</span>
          </span>
        </div>

        {/* Blog Image */}
        {blog.blogImage && (
          <img
            src={blog.blogImage}
            alt={blog.title}
            className="w-full h-60 sm:h-80 object-cover rounded-lg mb-8 border border-white/10"
          />
        )}

        {/* Content */}
        <div className="text-base sm:text-lg leading-relaxed text-white/90 whitespace-pre-line">
          {blog.content}
        </div>
      </div>
    </div>
  );
}

export default SingleBlog;



