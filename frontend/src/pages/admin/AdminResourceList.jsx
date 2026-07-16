import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiOutlineTrash } from "react-icons/hi";
import AdminLayout from "../../layouts/AdminLayout";

/**
 * Generic read + delete table for admin content resources.
 * `columns` = [{ key, label, render? }], `fetchAll` = () => Promise<{data:{data:[]}}>
 */
const AdminResourceList = ({ title, columns, fetchAll, onDelete, emptyHint }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetchAll()
      .then(({ data }) => setItems(data.data || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this item?")) return;
    try {
      await onDelete(id);
      load();
      toast.success("Deleted");
    } catch {
      toast.error("Could not delete");
    }
  };

  return (
    <AdminLayout>
      <h1 className="font-display text-2xl font-bold text-dark dark:text-white">{title}</h1>

      <div className="mt-6 overflow-x-auto rounded-card border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-100 text-xs uppercase text-slate-400 dark:border-slate-800">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-5 py-4">
                  {col.label}
                </th>
              ))}
              <th className="px-5 py-4" />
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={columns.length + 1} className="px-5 py-8 text-center text-slate-400">
                  Loading...
                </td>
              </tr>
            )}
            {!loading && items.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="px-5 py-8 text-center text-slate-400">
                  {emptyHint || "Nothing here yet."}
                </td>
              </tr>
            )}
            {!loading &&
              items.map((item) => (
                <tr key={item._id} className="border-b border-slate-50 last:border-0 dark:border-slate-800">
                  {columns.map((col) => (
                    <td key={col.key} className="px-5 py-4 text-slate-600 dark:text-slate-300">
                      {col.render ? col.render(item) : item[col.key]}
                    </td>
                  ))}
                  <td className="px-5 py-4 text-right">
                    <button onClick={() => handleDelete(item._id)} className="text-slate-400 hover:text-rose-500">
                      <HiOutlineTrash />
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default AdminResourceList;
