import { useEffect, useState } from "react";
import {
  HiOutlineDocumentText,
  HiOutlineChartBar,
  HiOutlineMap,
  HiOutlineBriefcase,
} from "react-icons/hi";
import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardCard from "../../components/dashboard/DashboardCard";
import { useAuth } from "../../context/AuthContext";
import { profileService } from "../../services/contentService";

const DashboardHome = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    profileService
      .getMine()
      .then(({ data }) => setProfile(data.data))
      .catch(() => {});
  }, []);

  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold text-dark dark:text-white">
        Welcome back, {user?.name?.split(" ")[0]} 👋
      </h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Here's where your career plan stands today.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Resume Score"
          value={`${profile?.resumeScore ?? 0}/100`}
          icon={HiOutlineDocumentText}
        />
        <DashboardCard title="Skills Tracked" value={profile?.skills?.length ?? 0} icon={HiOutlineChartBar} />
        <DashboardCard
          title="Active Roadmaps"
          value={profile?.roadmapProgress?.length ?? 0}
          icon={HiOutlineMap}
        />
        <DashboardCard title="Saved Jobs" value="—" icon={HiOutlineBriefcase} />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-card border border-slate-100 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          <h3 className="font-display font-semibold text-dark dark:text-white">Roadmap Progress</h3>
          {profile?.roadmapProgress?.length ? (
            <div className="mt-5 space-y-5">
              {profile.roadmapProgress.map((rp) => (
                <div key={rp._id}>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-dark dark:text-white">{rp.roadmap?.title}</span>
                    <span className="text-slate-400">{rp.progressPercent}%</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-2 rounded-full bg-gradient-brand"
                      style={{ width: `${rp.progressPercent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-400">
              You haven't started a roadmap yet. Browse roadmaps to get a personalized plan.
            </p>
          )}
        </div>

        <div className="rounded-card border border-slate-100 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display font-semibold text-dark dark:text-white">Recommended Courses</h3>
          <p className="mt-4 text-sm text-slate-400">
            Complete your profile to get personalized course recommendations.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardHome;
