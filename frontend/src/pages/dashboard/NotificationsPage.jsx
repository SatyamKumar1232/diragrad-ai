import { useEffect, useState } from "react";
import { HiOutlineBell, HiOutlineCheck } from "react-icons/hi";
import DashboardLayout from "../../layouts/DashboardLayout";
import { notificationService } from "../../services/contentService";

const typeColor = {
  info: "bg-blue-100 text-blue-600",
  success: "bg-emerald-100 text-emerald-600",
  warning: "bg-amber-100 text-amber-600",
  job: "bg-primary/10 text-primary",
  course: "bg-purple-100 text-purple-600",
};

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    notificationService
      .getAll()
      .then(({ data }) => setNotifications(data.data))
      .catch(() => setNotifications([]))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const markAllRead = async () => {
    await notificationService.markAllAsRead();
    load();
  };

  const markRead = async (id) => {
    await notificationService.markAsRead(id);
    load();
  };

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-dark dark:text-white">Notifications</h1>
        {notifications.some((n) => !n.isRead) && (
          <button onClick={markAllRead} className="text-sm font-semibold text-primary hover:underline">
            Mark all as read
          </button>
        )}
      </div>

      <div className="mt-6 space-y-3">
        {loading && <p className="text-slate-400">Loading...</p>}
        {!loading && notifications.length === 0 && (
          <div className="rounded-card border border-dashed border-slate-200 p-12 text-center dark:border-slate-700">
            <HiOutlineBell className="mx-auto text-3xl text-slate-300" />
            <p className="mt-3 text-sm text-slate-400">You're all caught up — no notifications yet.</p>
          </div>
        )}
        {notifications.map((n) => (
          <div
            key={n._id}
            className={`flex items-start justify-between gap-4 rounded-card border p-5 dark:border-slate-800 ${
              n.isRead ? "border-slate-100 bg-white dark:bg-slate-900" : "border-primary/20 bg-primary/5"
            }`}
          >
            <div className="flex gap-3">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${typeColor[n.type] || typeColor.info}`}>
                <HiOutlineBell size={16} />
              </span>
              <div>
                <p className="text-sm font-semibold text-dark dark:text-white">{n.title}</p>
                <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{n.message}</p>
                <p className="mt-1 text-xs text-slate-400">{new Date(n.createdAt).toLocaleString()}</p>
              </div>
            </div>
            {!n.isRead && (
              <button onClick={() => markRead(n._id)} className="shrink-0 text-primary" aria-label="Mark as read">
                <HiOutlineCheck />
              </button>
            )}
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default NotificationsPage;
