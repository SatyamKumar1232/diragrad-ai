import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

const SettingsPage = () => {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <DashboardLayout>
      <h1 className="font-display text-2xl font-bold text-dark dark:text-white">Settings</h1>

      <div className="mt-8 max-w-2xl space-y-6">
        <div className="rounded-card border border-slate-100 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display font-semibold text-dark dark:text-white">Account</h3>
          <div className="mt-4 space-y-2 text-sm">
            <p className="text-slate-500 dark:text-slate-400">
              Name: <span className="text-dark dark:text-white">{user?.name}</span>
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              Email: <span className="text-dark dark:text-white">{user?.email}</span>
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              Email verified: <span className="text-dark dark:text-white">{user?.isVerified ? "Yes" : "No"}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-card border border-slate-100 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h3 className="font-display font-semibold text-dark dark:text-white">Appearance</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Toggle light or dark mode.</p>
          </div>
          <button
            onClick={toggleTheme}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary"
          >
            {isDark ? <HiOutlineSun size={20} /> : <HiOutlineMoon size={20} />}
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
