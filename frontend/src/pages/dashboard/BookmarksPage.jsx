import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiOutlineBookmark, HiTrash } from "react-icons/hi";
import DashboardLayout from "../../layouts/DashboardLayout";
import { bookmarkService } from "../../services/contentService";

const BookmarksPage = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    bookmarkService
      .getAll()
      .then(({ data }) => setBookmarks(data.data))
      .catch(() => setBookmarks([]))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleRemove = async (id) => {
    try {
      await bookmarkService.remove(id);
      setBookmarks((prev) => prev.filter((b) => b._id !== id));
      toast.success("Removed");
    } catch {
      toast.error("Could not remove bookmark");
    }
  };

  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold text-dark dark:text-white">Bookmarks</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Roadmaps, internships and courses you've saved for later.
      </p>

      <div className="mt-8 space-y-3">
        {loading && <p className="text-slate-400">Loading...</p>}
        {!loading && bookmarks.length === 0 && (
          <div className="rounded-card border border-dashed border-slate-200 p-12 text-center dark:border-slate-700">
            <HiOutlineBookmark className="mx-auto text-3xl text-slate-300" />
            <p className="mt-3 text-sm text-slate-400">Nothing saved yet. Bookmark items as you browse.</p>
          </div>
        )}
        {bookmarks.map((b) => (
          <div
            key={b._id}
            className="flex items-center justify-between rounded-card border border-slate-100 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium capitalize text-primary">
                {b.itemType}
              </span>
              <p className="mt-2 text-sm font-medium text-dark dark:text-white">
                {b.itemId?.title || b.itemId?.name || "Saved item"}
              </p>
            </div>
            <button onClick={() => handleRemove(b._id)} className="text-slate-400 hover:text-rose-500">
              <HiTrash />
            </button>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default BookmarksPage;
