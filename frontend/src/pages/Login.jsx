import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosInstance from "../utils/AxiosInstances.js";
import { toast } from "react-toastify";

function Login() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post(
        "/users/login",
        { identifier, password },
        { withCredentials: true }
      );
      localStorage.setItem("token", response.data.data.accesstoken);
      setIdentifier("");
      setPassword("");
      toast.success("User logged in");
      navigate("/dashboard");
    } catch (err) {
      setIdentifier("");
      setPassword("");
      console.error("login error:", err.response?.data || err.message);
      if (err.response?.data?.message) {
        toast.error(err.response.data.message);
      } else {
        toast.error("Login failed. Please try again.");
      }
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start py-10">
      <h1
        className="font-bold text-3xl text-center text-white mb-8"
        style={{ fontFamily: "'Gloria Hallelujah', cursive" }}
      >
        Quick Blog
      </h1>

      <div className="w-[90%] sm:w-4/5 md:w-2/3 lg:w-2/5 bg-[#141e30] p-6 rounded-lg border border-white/10 shadow-md">
        <form onSubmit={handleSubmit}>
          <h2 className="text-center text-2xl font-semibold mb-6 text-white">
            Login
          </h2>

          {/* Username or Email */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mb-4">
            <label className="sm:w-32 text-white font-medium">
             Username/Email:
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
              className="w-full sm:flex-1 bg-transparent border border-white/20 px-3 py-2 rounded text-white placeholder-gray-400 focus:outline-none focus:ring focus:ring-blue-500/30"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mb-6">
            <label className="sm:w-32 text-white font-medium">Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full sm:flex-1 bg-transparent border border-white/20 px-4 py-2 rounded text-white placeholder-gray-400 focus:outline-none focus:ring focus:ring-blue-500/30"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="mx-auto my-4 block bg-blue-600 hover:bg-blue-700 text-white py-3 px-10 rounded transition duration-200"
          >
            Login
          </button>

          {/* Link to Signup */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8">
            <p className="text-white font-medium text-center">
              Don’t have an account?
            </p>
            <Link to="/signup">
              <button className="bg-purple-600 hover:bg-purple-700 text-white py-3 px-10 rounded transition duration-200">
                Sign Up
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
