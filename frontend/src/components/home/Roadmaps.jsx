import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiOutlineClock, HiOutlineChartBar } from "react-icons/hi";
import Reveal from "../ui/Reveal";
import { roadmapsData } from "../../data/homeData";

const difficultyColor = {
  Beginner: "bg-emerald-100 text-emerald-700",
  Intermediate: "bg-amber-100 text-amber-700",
  Advanced: "bg-rose-100 text-rose-700",
};

const Roadmaps = () => (
  <section id="roadmaps" className="py-24">
    <div className="container-app">
      <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="section-eyebrow">Career paths</span>
          <h2 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
            Top career roadmaps
          </h2>
        </div>
        <Link to="/roadmaps" className="text-sm font-semibold text-primary hover:underline">
          View all roadmaps →
        </Link>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {roadmapsData.map((r, i) => (
          <Reveal key={r.title} delay={(i % 4) * 0.08}>
            <motion.div
              whileHover={{ y: -6 }}
              className="flex h-full flex-col rounded-card border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${difficultyColor[r.difficulty]}`}>
                {r.difficulty}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-dark dark:text-white">{r.title}</h3>

              <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <HiOutlineClock /> {r.duration}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {r.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <Link
                to={`/roadmaps/${r.category}`}
                className="btn-gradient mt-6 w-full !py-2.5 text-sm"
              >
                Apply Roadmap
              </Link>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Roadmaps;
