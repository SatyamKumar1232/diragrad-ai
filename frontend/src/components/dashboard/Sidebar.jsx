import { NavLink, useNavigate } from "react-router-dom";
import {
  HiOutlineViewGrid,
  HiOutlineUser,
  HiOutlineDocumentText,
  HiOutlineClipboardCheck,
  HiOutlineChatAlt2,
  HiOutlineBriefcase,
  HiOutlineBookmark,
  HiOutlineBell,
  HiOutlineCog,
  HiOutlineLogout,
} from "react-icons/hi";
import Logo from "../ui/Logo";
import { useAuth } from "../../context/AuthContext";

const links = [
  { label: "Overview", to: "/dashboard", icon: HiOutlineViewGrid, end: true },
  { label: "Profile", to: "/dashboard/profile", icon: HiOutlineUser },
  { label: "Resume Builder", to: "/dashboard/resume-builder", icon: HiOutlineDocumentText },
  { label: "Career Test", to: "/dashboard/career-test", icon: HiOutlineClipboardCheck },
  { label: "Mock Interview", to: "/dashboard/mock-interview", icon: HiOutlineChatAlt2 },
  { label: "Job Tracker", to: "/dashboard/job-tracker", icon: HiOutlineBriefcase },
  { label: "Bookmarks", to: "/dashboard/bookmarks", icon: HiOutlineBookmark },
  { label: "Notifications", to: "/dashboard/notifications", icon: HiOutlineBell },
  { label: "Settings", to: "/dashboard/settings", icon: HiOutlineCog },
];

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="hidden h-screen w-64 flex-col border-r border-slate-100 bg-white p-6 dark:border-slate-800 dark:bg-dark lg:flex">
      <Logo />
      <nav className="mt-10 flex flex-1 flex-col gap-1">
        {links.map(({ label, to, icon: Icon, end }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-slate-500 hover:bg-slate-50 hover:text-dark dark:text-slate-400 dark:hover:bg-slate-800"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={() => {
          logout();
          navigate("/");
        }}
        className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-500"
      >
        <HiOutlineLogout size={18} /> Log Out
      </button>
    </aside>
  );
};

export default Sidebar;
