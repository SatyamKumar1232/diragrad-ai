import { NavLink, useNavigate } from "react-router-dom";
import {
  HiOutlineViewGrid,
  HiOutlineUsers,
  HiOutlineAcademicCap,
  HiOutlineMap,
  HiOutlineBriefcase,
  HiOutlineNewspaper,
  HiOutlineChatAlt,
  HiOutlineLogout,
} from "react-icons/hi";
import Logo from "../ui/Logo";
import { useAuth } from "../../context/AuthContext";

const links = [
  { label: "Dashboard", to: "/admin", icon: HiOutlineViewGrid, end: true },
  { label: "Users", to: "/admin/users", icon: HiOutlineUsers },
  { label: "Courses", to: "/admin/courses", icon: HiOutlineAcademicCap },
  { label: "Roadmaps", to: "/admin/roadmaps", icon: HiOutlineMap },
  { label: "Internships", to: "/admin/internships", icon: HiOutlineBriefcase },
  { label: "Blogs", to: "/admin/blogs", icon: HiOutlineNewspaper },
  { label: "Testimonials", to: "/admin/testimonials", icon: HiOutlineChatAlt },
];

const AdminSidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="hidden h-screen w-64 flex-col border-r border-slate-100 bg-white p-6 dark:border-slate-800 dark:bg-dark lg:flex">
      <Logo />
      <span className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary">Admin</span>

      <nav className="mt-8 flex flex-1 flex-col gap-1">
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

export default AdminSidebar;
