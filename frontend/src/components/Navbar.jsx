import { Link } from "react-router-dom";

function Navbar() {
   const isAuthenticated = localStorage.getItem("token");
  return (
    <div className="px-4 py-4 flex flex-col sm:flex-row sm:justify-between items-center ">
      <h1 className="text-3xl text-white font-bold mb-2 sm:mb-0" style={{ fontFamily: "'Gloria Hallelujah', cursive" }}>
        Quick Blog
      </h1>
     <div>
       {
        isAuthenticated?<Link to={"/dashboard"}><button className="bg-white mx-3 px-4 py-2 rounded-2xl hover:bg-gray-300 text-blue-950 font-bold transition">
          Dashboard
        </button></Link>:""
      }
      <Link to={isAuthenticated?'/add-blog':'/signup'}>
        <button className="bg-white px-4 py-2 rounded-2xl hover:bg-gray-300 text-blue-950 font-bold transition">
          Create Blog
        </button>
      </Link>
     </div>
    </div>
  );
}

export default Navbar;
