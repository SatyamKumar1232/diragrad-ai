import { useEffect, useState } from "react";
import {
  HiOutlineUsers,
  HiOutlineAcademicCap,
  HiOutlineMap,
  HiOutlineBriefcase,
  HiOutlineClipboardCheck,
  HiOutlineBadgeCheck,
} from "react-icons/hi";
import AdminLayout from "../../layouts/AdminLayout";
import DashboardCard from "../../components/dashboard/DashboardCard";
import { adminService } from "../../services/adminService";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    adminService
      .getAnalytics()
      .then(({ data }) => setStats(data.data))
      .catch(() => setStats(null));
  }, []);

  return (
    <AdminLayout>
      <h1 className="font-display text-2xl font-bold text-dark dark:text-white">Admin Dashboard</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Platform-wide overview and analytics.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <DashboardCard title="Total Users" value={stats?.totalUsers ?? "—"} icon={HiOutlineUsers} />
        <DashboardCard title="Verified Users" value={stats?.verifiedUsers ?? "—"} icon={HiOutlineBadgeCheck} />
        <DashboardCard title="Courses" value={stats?.totalCourses ?? "—"} icon={HiOutlineAcademicCap} />
        <DashboardCard title="Roadmaps" value={stats?.totalRoadmaps ?? "—"} icon={HiOutlineMap} />
        <DashboardCard title="Internships" value={stats?.totalInternships ?? "—"} icon={HiOutlineBriefcase} />
        <DashboardCard title="Applications" value={stats?.totalApplications ?? "—"} icon={HiOutlineClipboardCheck} />
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
