import { Link, useNavigate } from "react-router-dom";
import axiosInstance from '../../utils/AxiosInstances.js'
import { toast } from 'react-toastify';


function Sidebar() {
  const navigate=useNavigate();
   const logout=async()=>{
    try {
      const response=await axiosInstance.post("/users/logout",{},{
        withCredentials:true
      })
    localStorage.removeItem("token");
       console.log('User logged out successfully',response.data.data);
        toast.success("User logged out"); 
       navigate("")
       
   } catch (err) {
     console.error("logout error:", err.response?.data || err.message);
     if (err.response?.data?.message) {
                toast.error(err.response.data.message); 
              } else {
                toast.error("logout failed. Please try again."); 
              }
   }
  }
  return (
    <>
      <div className=" px-4 py-4 relative bg-[#141e30]">
        <h1
          className="text-3xl text-white"
          style={{ fontFamily: "'Gloria Hallelujah', cursive" }}
        >
          Quick Blog
        </h1>
        
        <div className="absolute bottom-0 left-0 w-full h-0.5 border-b-2 border-b-white/5" />
      </div>

      <div className="w-60 h-[calc(100vh-70px)] bg-[#141e30] px-4 py-6 text-white relative">
        <nav className="space-y-3">
          <Link
            to="/"
            className="block py-2 px-3 rounded-md transition bg-[#1a2639] hover:bg-[#1d2b44] border border-white/5"
          >
           Home
          </Link>
          <Link
            to="/dashboard"
            className="block py-2 px-3 rounded-md transition bg-[#1a2639] hover:bg-[#1d2b44] border border-white/5"
          >
            Dashboard
          </Link>
          <Link
            to="/add-blog"
            className="block py-2 px-3 rounded-md transition bg-[#1a2639] hover:bg-[#1d2b44] border border-white/5"
          >
            Create Blog
          </Link>
          <Link
            to="/profile"
            className="block py-2 px-3 rounded-md transition bg-[#1a2639] hover:bg-[#1d2b44] border border-white/5"
          >
            Profile
          </Link>
           <button
          onClick={logout}
           className="block py-2 px-3 w-full text-start rounded-md transition bg-[#1a2639] hover:bg-[#1d2b44] border border-white/5"
        >
          Logout
        </button>
        </nav>

        <div className="absolute top-0 right-0 w-[1px] h-full bg-white/10" />
      </div>
    </>
  );
}

export default Sidebar;


