import { useEffect, useState } from "react";
import axiosInstance from '../../utils/AxiosInstances.js'
import { toast } from "react-toastify";

function UserProfile() {
  const [editMode,setEditMode]=useState(false)
 const[fullname,setFullName]=useState('')
 const[username,setUserName]=useState('')
 const[email,setEmail]=useState('')
 const[currentPassword,setCurrentPassword]=useState('')
 const[newPassword,setNewPassword]=useState('')
 const[confirmPassword,setConfirmPassword]=useState('')
 useEffect(()=>{
  getUser()
 },[])

 const getUser=async()=>{
  try {
   const user= await axiosInstance.get("/users/profile",{withCredentials:true}); 
   setFullName(user.data.data.fullname)
   setUserName(user.data.data.username)
   setEmail(user.data.data.email)
   
  } catch (err) {
     console.error("Error while fetching user:", err.response?.data || err.message);
  }
 }

 const handelEditSubmit=async(e)=>{
 try {
  e.preventDefault();
  const response=await axiosInstance.patch("/users/update-profile",
    {
      fullname,
      username,
      email
    },
    {withCredentials:true}
  )
  console.log('User details updated  successfully',response.data.data);
 toast.success("User profile updated");
   setEditMode(false);
 } catch (err) {
   console.error("Error while updating user:", err.response?.data || err.message);
     if (err.response?.data?.message) {
         toast.error(err.response.data.message);
       } else {
         toast.error("profile not updated"); 
       }
 }
 }

 const handelPasswordSubmit=async(e)=>{
  try {
    e.preventDefault();
    const response=await axiosInstance.patch("/users/change-password",
      {
        currentPassword,
        newPassword,
        confirmPassword
      },
      {withCredentials:true}
    )
    console.log('password changed successfully',response.data.data);
 toast.success("Password changed");
 setCurrentPassword('')
 setNewPassword('')
 setConfirmPassword('')
  } catch (err) {
     console.error("Error while updating user password:", err.response?.data || err.message);
      setCurrentPassword('')
 setNewPassword('')
 setConfirmPassword('')
     if (err.response?.data?.message) {
         toast.error(err.response.data.message);
       } else {
         toast.error("password not changed"); 
       }
  }
 }
  return (
    <div className="p-6 text-white min-h-screen bg-[#1a2639]">
      <h2 className="text-3xl font-semibold mb-6 border-b border-white/10 pb-2">
        User Profile
      </h2>

      <div className="max-w-xl mx-auto bg-[#141e30] p-6 rounded-lg border border-white/10 shadow-md ">
        <div className="max-w-xl mx-auto bg-[#141e30] p-6 rounded-lg border border-white/10 shadow-md mb-10">
        <h3 className="text-xl font-semibold mb-4">Profile Info</h3>
       {/* Wrap only input fields in form and keep edit/save/cancel buttons outside */}

  <div className="mb-4">
    <label className="block text-sm mb-1">Full Name</label>
    <input
      type="text"
      value={fullname}
      onChange={(e) => setFullName(e.target.value)}
      readOnly={!editMode}
      className="w-full bg-transparent border border-white/20 px-4 py-2 rounded focus:outline-none focus:ring focus:ring-blue-500/30"
    />
  </div>

  <div className="mb-4">
    <label className="block text-sm mb-1">Username</label>
    <input
      type="text"
      readOnly={!editMode}
      value={username}
      onChange={(e) => setUserName(e.target.value)}
      className="w-full bg-transparent border border-white/20 px-4 py-2 rounded focus:outline-none focus:ring focus:ring-blue-500/30"
    />
  </div>

  <div className="mb-4">
    <label className="block text-sm mb-1">Email</label>
    <input
      type="email"
      readOnly={!editMode}
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className="w-full bg-transparent border border-white/20 px-4 py-2 rounded focus:outline-none focus:ring focus:ring-blue-500/30"
    />
  </div>

{editMode ? (
  <div className="flex justify-end gap-4">
    <button
      type="button"
      onClick={handelEditSubmit}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
    >
      Save Changes
    </button>
    <button
      type="button"
      onClick={() => setEditMode(false)}
      className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
    >
      Cancel
    </button>
  </div>
) : (
  <div className="text-right  ">
    <button
      type="button"
      onClick={() => setEditMode(true)}
      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
    >
      Edit Profile
    </button>
  </div>
)}
</div>

      <div className="max-w-xl mx-auto bg-[#141e30] p-6 rounded-lg border border-white/10 shadow-md">
        <h3 className="text-xl font-semibold mb-4">Change Password</h3>
        <form onSubmit={handelPasswordSubmit}>
          <div className="mb-4">
            <label className="block text-sm mb-1">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e)=>setCurrentPassword(e.target.value)}
              className="w-full bg-transparent border border-white/20 px-4 py-2 rounded focus:outline-none focus:ring focus:ring-blue-500/30"
              placeholder="Enter current password"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm mb-1">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e)=>{setNewPassword(e.target.value)}}
              className="w-full bg-transparent border border-white/20 px-4 py-2 rounded focus:outline-none focus:ring focus:ring-blue-500/30"
              placeholder="Enter new password"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm mb-1">Confirm New Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e)=>{setConfirmPassword(e.target.value)}}
              className="w-full bg-transparent border border-white/20 px-4 py-2 rounded focus:outline-none focus:ring focus:ring-blue-500/30"
              placeholder="Confirm new password"
              required
            />
          </div>

          <div className="text-right">
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
            >
              Change Password
            </button>
          </div>
        </form>
      </div>
    </div>
    
      </div>
  );
}

export default UserProfile;


