import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiPlay, HiArrowRight } from "react-icons/hi";
import { HiOutlineChartBar, HiOutlineSparkles, HiOutlineMap, HiOutlineBriefcase } from "react-icons/hi";

const floatingCards = [
  { icon: HiOutlineChartBar, label: "Resume Score", value: "92/100", position: "top-4 left-0 sm:-left-6", delay: 0 },
  { icon: HiOutlineSparkles, label: "Skill Gap", value: "3 skills left", position: "top-24 right-0 sm:-right-8", delay: 0.4 },
  { icon: HiOutlineMap, label: "Roadmap", value: "Full Stack · 68%", position: "bottom-24 left-0 sm:-left-10", delay: 0.8 },
  { icon: HiOutlineBriefcase, label: "Top Internship", value: "Google · SDE", position: "bottom-4 right-4 sm:right-0", delay: 1.2 },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 sm:pt-20">
      {/* Ambient gradient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-brand opacity-20 blur-[120px]" />

      <div className="container-app relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-eyebrow"
          >
            AI Career OS for the next generation
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-5xl font-bold leading-[1.08] tracking-tight text-dark dark:text-white sm:text-6xl"
          >
            Plan Smarter.
            <br />
            <span className="bg-gradient-brand bg-clip-text text-transparent">Achieve Bigger.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-lg text-lg text-slate-500 dark:text-slate-300"
          >
            One platform to map your career, close your skill gaps, build a
            standout resume, and land the internship or job you actually want —
            guided by AI at every step.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link to="/register" className="btn-gradient">
              Get Started <HiArrowRight />
            </Link>
            <button className="btn-outline">
              <HiPlay /> Watch Demo
            </button>
          </motion.div>
        </div>

        <div className="relative mx-auto h-[420px] w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute inset-8 rounded-[32px] bg-gradient-brand shadow-soft"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="absolute inset-8 rounded-[32px] border border-white/30 bg-white/10 backdrop-blur-sm"
          />

          {floatingCards.map(({ icon: Icon, label, value, position, delay }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + delay * 0.15 }}
              className={`card-glass absolute w-44 animate-float p-4 ${position}`}
              style={{ animationDelay: `${delay}s` }}
            >
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="text-sm font-semibold text-dark">{value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
