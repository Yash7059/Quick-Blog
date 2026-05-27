import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter,createRoutesFromElements,Route,RouterProvider} from 'react-router-dom'
import Home from './pages/Home.jsx'
import SignUp from './pages/SignUp.jsx'
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'
import AdminLayout from './components/Admin/AdminLayput.jsx'
import Blog from './components/Admin/Blog.jsx'
import UserProfile from './components/Admin/Profile.jsx'
import SingleBlog from './pages/SingleBlog.jsx'

const router=createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />}>
      <Route path='' element={<Home />} />
      <Route path='/signup' element={<SignUp />}/>
      <Route path='/login' element={<Login />}/>
      <Route path='/blog/:blogId' element={<SingleBlog />}/>
     <Route element={<ProtectedRoute><AdminLayout/></ProtectedRoute>}>
     <Route path='/dashboard' element={<Dashboard/>}/>
     <Route path='/add-blog' element={<Blog/>}/>
     <Route path='/profile' element={<UserProfile/>}/>
     </Route>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
 <RouterProvider router={router}/>
  </StrictMode>
)
