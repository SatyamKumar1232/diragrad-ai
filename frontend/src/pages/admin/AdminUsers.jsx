import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiOutlineTrash, HiOutlineSearch } from "react-icons/hi";
import AdminLayout from "../../layouts/AdminLayout";
import Pagination from "../../components/ui/Pagination";
import { adminService } from "../../services/adminService";
import { useDebounce } from "../../hooks/useDebounce";

const AdminUsers = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(search);

  const load = () => {
    setLoading(true);
    adminService
      .getUsers({ search: debouncedSearch, page, limit: 15 })
      .then(({ data }) => setData(data))
      .catch(() => setData({ data: [] }))
      .finally(() => setLoading(false));
  };

  useEffect(load, [debouncedSearch, page]);

  const toggleRole = async (user) => {
    try {
      await adminService.updateUser(user._id, { role: user.role === "admin" ? "student" : "admin" });
      load();
    } catch {
      toast.error("Could not update role");
    }
  };

  const toggleActive = async (user) => {
    try {
      await adminService.updateUser(user._id, { isActive: !user.isActive });
      load();
    } catch {
      toast.error("Could not update status");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this user permanently?")) return;
    try {
      await adminService.deleteUser(id);
      load();
      toast.success("User deleted");
    } catch {
      toast.error("Could not delete user");
    }
  };

  return (
    <AdminLayout>
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="font-display text-2xl font-bold text-dark dark:text-white">Manage Users</h1>
        <div className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm dark:border-slate-700">
          <HiOutlineSearch className="text-slate-400" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search users..."
            className="w-48 bg-transparent outline-none dark:text-white"
          />
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-card border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-100 text-xs uppercase text-slate-400 dark:border-slate-800">
            <tr>
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Email</th>
              <th className="px-5 py-4">Role</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Verified</th>
              <th className="px-5 py-4"></th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-slate-400">
                  Loading...
                </td>
              </tr>
            )}
            {!loading &&
              data?.data?.map((user) => (
                <tr key={user._id} className="border-b border-slate-50 last:border-0 dark:border-slate-800">
                  <td className="px-5 py-4 font-medium text-dark dark:text-white">{user.name}</td>
                  <td className="px-5 py-4 text-slate-500 dark:text-slate-400">{user.email}</td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => toggleRole(user)}
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                        user.role === "admin" ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {user.role}
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => toggleActive(user)}
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        user.isActive ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-600"
                      }`}
                    >
                      {user.isActive ? "Active" : "Deactivated"}
                    </button>
                  </td>
                  <td className="px-5 py-4 text-slate-500 dark:text-slate-400">
                    {user.isVerified ? "Yes" : "No"}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button onClick={() => handleDelete(user._id)} className="text-slate-400 hover:text-rose-500">
                      <HiOutlineTrash />
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {!loading && data?.pages > 1 && (
        <Pagination page={data.page} pages={data.pages} onChange={setPage} />
      )}
    </AdminLayout>
  );
};

export default AdminUsers;
