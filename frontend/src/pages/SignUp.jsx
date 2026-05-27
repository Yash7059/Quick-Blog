import React, { useState } from "react";
import axiosInstance from '../utils/AxiosInstances.js';
import { toast } from 'react-toastify';
import { Link, useNavigate } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();
  const [fullname, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const response = await axiosInstance.post("/users/signup", {
        fullname,
        username,
        email,
        password
      }, {
        withCredentials: true
      });

      setFullName('');
      setUsername('');
      setEmail('');
      setPassword('');
     localStorage.setItem("token", response.data.data.accesstoken);
      console.log('User register successfully', response.data.data);
      toast.success("Registered successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      console.error("Registration error:", err.response?.data || err.message);
      if (err.response?.data?.message) {
        toast.error(err.response.data.message);
      } else {
        toast.error("Registration failed. Please try again.");
      }
    }
  };

  return (
    <div className="w-full min-h-screen  flex flex-col items-center justify-start py-10">
      <h1
        className="font-bold text-3xl text-center text-white mb-8"
        style={{ fontFamily: "'Gloria Hallelujah', cursive" }}
      >
        Quick Blog
      </h1>

      <div className="w-[90%] sm:w-4/5 md:w-2/3 lg:w-2/5 bg-[#141e30] p-6 rounded-lg border border-white/10 shadow-md">
        <form onSubmit={handleSubmit}>
          <h2 className="text-center text-2xl font-semibold mb-6 text-white">
            Sign Up
          </h2>

          {/* Full Name */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mb-4">
            <label className="sm:w-24 text-white font-medium">Full Name:</label>
            <input
              type="text"
              value={fullname}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full sm:flex-1 bg-transparent border border-white/20 px-4 py-2 rounded text-white placeholder-gray-400 focus:outline-none focus:ring focus:ring-blue-500/30"
            />
          </div>

          {/* Username */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mb-4">
            <label className="sm:w-24 text-white font-medium">Username:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full sm:flex-1 bg-transparent border border-white/20 px-4 py-2 rounded text-white placeholder-gray-400 focus:outline-none focus:ring focus:ring-blue-500/30"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mb-4">
            <label className="sm:w-24 text-white font-medium">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full sm:flex-1 bg-transparent border border-white/20 px-4 py-2 rounded text-white placeholder-gray-400 focus:outline-none focus:ring focus:ring-blue-500/30"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mb-6">
            <label className="sm:w-24 text-white font-medium">Password:</label>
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
            className="mx-auto my-4 block bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded transition duration-200"
          >
            Create Account
          </button>

          {/* Link to Login */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8">
            <p className="text-white font-medium text-center">Already have an account?</p>
            <Link to="/login">
              <button className="bg-purple-600 hover:bg-purple-700 text-white py-3 px-10 rounded transition duration-200">
                Login
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;


