import { Outlet } from "react-router-dom";
import AdminFooter from "./adminFooter";
import AdminHeader from "./adminHeader";

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      <AdminHeader />
      <main className="admin-main">
        <Outlet />
      </main>
      <AdminFooter />
    </div>
  );
};

export default AdminLayout;
