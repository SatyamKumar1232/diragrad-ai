import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX, HiMoon, HiSun } from "react-icons/hi";
import Logo from "../ui/Logo";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Features", to: "/features" },
  { label: "Roadmaps", to: "/roadmaps" },
  { label: "Internships", to: "/internships" },
  { label: "Courses", to: "/courses" },
  { label: "Success Stories", to: "/#success-stories" },
  { label: "Pricing", to: "/pricing" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-dark/80 backdrop-blur-xl shadow-glass"
          : "bg-transparent"
      }`}
    >
      <nav className="container-app flex h-20 items-center justify-between">
        <Logo dark={isDark} />

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-primary ${
                  isActive ? "text-primary" : isDark ? "text-slate-200" : "text-slate-600"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="rounded-full p-2 text-slate-500 transition-colors hover:bg-primary/10 hover:text-primary"
          >
            {isDark ? <HiSun size={20} /> : <HiMoon size={20} />}
          </button>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="btn-outline !py-2.5 !px-5 text-sm">
                Dashboard
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="btn-gradient !py-2.5 !px-5 text-sm"
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-primary dark:text-slate-200">
                Login
              </Link>
              <Link to="/register" className="btn-gradient !py-2.5 !px-5 text-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          className="text-2xl text-dark dark:text-white lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-white dark:bg-dark lg:hidden"
          >
            <div className="container-app flex flex-col gap-4 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-slate-600 dark:text-slate-200"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 flex gap-3">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-outline flex-1 text-sm">
                  Login
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-gradient flex-1 text-sm">
                  Sign Up
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
