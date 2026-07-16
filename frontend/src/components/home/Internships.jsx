import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiOutlineCurrencyRupee, HiOutlineCalendar } from "react-icons/hi";
import Reveal from "../ui/Reveal";
import { internshipsData } from "../../data/homeData";

const Internships = () => (
  <section id="internships" className="bg-white py-24 dark:bg-dark">
    <div className="container-app">
      <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="section-eyebrow">Fresh opportunities</span>
          <h2 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
            Latest internships
          </h2>
        </div>
        <Link to="/internships" className="text-sm font-semibold text-primary hover:underline">
          View all internships →
        </Link>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {internshipsData.map((job, i) => (
          <Reveal key={`${job.company}-${job.role}`} delay={(i % 3) * 0.08}>
            <motion.div
              whileHover={{ y: -6 }}
              className="flex h-full flex-col rounded-card border border-slate-100 p-6 shadow-sm dark:border-slate-800"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 font-display font-bold text-primary">
                  {job.company[0]}
                </span>
                <div>
                  <h3 className="font-display font-semibold text-dark dark:text-white">{job.company}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{job.role}</p>
                </div>
              </div>

              <div className="mt-5 space-y-2 text-sm text-slate-500 dark:text-slate-400">
                <p className="flex items-center gap-2">
                  <HiOutlineCurrencyRupee className="text-primary" /> {job.salary}
                </p>
                <p className="flex items-center gap-2">
                  <HiOutlineCalendar className="text-primary" /> Apply by {job.deadline}
                </p>
              </div>

              <button className="btn-outline mt-6 w-full !py-2.5 text-sm">Apply Now</button>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Internships;
