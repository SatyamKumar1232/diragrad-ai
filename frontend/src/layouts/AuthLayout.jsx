import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Logo from "../components/ui/Logo";

const AuthLayout = ({ title, subtitle, children }) => (
  <div className="grid min-h-screen lg:grid-cols-2">
    <div className="relative hidden flex-col justify-between bg-gradient-brand p-12 text-white lg:flex">
      <Logo dark />
      <div>
        <h2 className="font-display text-4xl font-bold leading-tight">
          Your career, planned by AI.
        </h2>
        <p className="mt-4 max-w-sm text-white/80">
          Join thousands of students using Diragrad to close skill gaps and land real offers.
        </p>
      </div>
      <p className="text-sm text-white/60">© {new Date().getFullYear()} Diragrad</p>
    </div>

    <div className="flex items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
      >
        <div className="mb-8 lg:hidden">
          <Logo />
        </div>
        <h1 className="font-display text-2xl font-bold text-dark dark:text-white">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
        <div className="mt-8">{children}</div>
      </motion.div>
    </div>
  </div>
);

export default AuthLayout;
