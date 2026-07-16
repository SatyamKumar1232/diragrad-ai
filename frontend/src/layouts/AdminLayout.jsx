import AdminSidebar from "../components/admin/AdminSidebar";

const AdminLayout = ({ children }) => (
  <div className="flex min-h-screen bg-surface dark:bg-dark">
    <AdminSidebar />
    <main className="flex-1 p-6 sm:p-8">{children}</main>
  </div>
);

export default AdminLayout;
