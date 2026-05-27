import { Outlet } from "react-router";
import Sidebar from "./SideBar";

function AdminLayout() {
  return (
    <div className="flex max-h-screen"> 
     <div><Sidebar/></div>     
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
