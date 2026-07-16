import Sidebar from "../components/dashboard/Sidebar";
import { useAuth } from "../context/AuthContext";
import { HiOutlineBell, HiOutlineSearch } from "react-icons/hi";

const DashboardLayout = ({ children }) => {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen bg-surface dark:bg-dark">
      <Sidebar />
      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4 dark:border-slate-800 dark:bg-dark">
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-400 sm:flex dark:border-slate-700">
            <HiOutlineSearch />
            <input placeholder="Search..." className="w-48 bg-transparent outline-none" />
          </div>
          <div className="ml-auto flex items-center gap-4">
            <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800">
              <HiOutlineBell size={20} />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
            </button>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-brand text-sm font-semibold text-white">
                {user?.name?.[0]?.toUpperCase() || "U"}
              </span>
              <span className="hidden text-sm font-medium text-dark dark:text-white sm:block">{user?.name}</span>
            </div>
          </div>
        </header>
        <main className="p-6 sm:p-8">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
