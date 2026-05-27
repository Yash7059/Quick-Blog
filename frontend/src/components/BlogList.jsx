import { useEffect, useState } from "react";
import axiosInstances from "../utils/AxiosInstances.js";
import { Link } from "react-router-dom";
import { X } from "lucide-react"; // cross icon

function BlogList() {
  const categories = ["All", "Technology", "Fitness", "Food", "Sports", "Education", "Lifestyle", "Travel"];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState('');
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    getBlogs();
  }, [selectedCategory]);

  const getBlogs = async () => {
    try {
      const queryParams = [];

      if (selectedCategory !== "All") {
        queryParams.push(`category=${selectedCategory}`);
      }

      if (search.trim() !== "") {
        queryParams.push(`search=${search}`);
      }

      const queryString = queryParams.length > 0 ? `?${queryParams.join("&")}` : "";

      const response = await axiosInstances.get(`/blogs${queryString}`, {
        withCredentials: true,
      });

      setBlogs(response.data.data);
    } catch (error) {
      console.error("Error fetching blogs:", error.response?.data || error.message);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    getBlogs();
  };

  const handleClearSearch = () => {
    if (search.trim() === "") return; // ❌ do nothing if search is already empty

    setSearch("");
    setSelectedCategory("All");

    // fetch all blogs again
    axiosInstances.get("/blogs", { withCredentials: true })
      .then((res) => setBlogs(res.data.data))
      .catch((err) => console.error("Error fetching blogs:", err.response?.data || err.message));
  };

  return (
    <>
      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="px-4">
        <div className="my-6 flex flex-col sm:flex-row justify-center items-center gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search blogs"
              className="px-4 py-2 w-full bg-white text-black rounded-md pr-10"
            />
            {/* show ❌ only when there is search text */}
            {search && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                <X size={18} />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="bg-white px-6 py-2 rounded-2xl hover:bg-gray-300 text-blue-950 font-bold transition"
          >
            Search
          </button>
        </div>
      </form>

      <div className="min-h-screen text-white p-4 md:p-6">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4 border-b border-white/10 pb-2">
          All Blogs
        </h2>

        {/* Category Buttons */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                if (cat === "All" && search === "") {
                  getBlogs(); // reload all when "All" clicked and no search active
                }
              }}
              className={`px-4 py-2 rounded-full text-sm border transition ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-[#141e30] text-white border-white/20 hover:bg-blue-500/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <Link to={`/blog/${blog._id}`} key={blog._id}>
              <div className="bg-[#141e30] p-4 rounded-lg border border-white/10 shadow hover:shadow-lg transition h-full flex flex-col">
                <img
                  src={blog.blogImage}
                  alt={blog.title}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="text-lg sm:text-xl font-semibold mb-2">{blog.title}</h3>
                <p className="text-sm text-white/70 mb-3">{blog.description}</p>
                <span className="text-xs bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full self-start">
                  {blog.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default BlogList;




