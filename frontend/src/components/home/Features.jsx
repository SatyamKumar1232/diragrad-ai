import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import Reveal from "../ui/Reveal";
import { featuresData } from "../../data/homeData";

const icons = [
  FaStar,
  FaStar,
  FaStar,
  FaStar,
  FaStar,
  FaStar,
  FaStar,
  FaStar,
  FaStar,
];

const Features = () => (
  <section id="features" className="py-24">
    <div className="container-app">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="section-eyebrow">Everything you need</span>
        <h2 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
          One platform, every career tool
        </h2>
        <p className="mt-4 text-slate-500 dark:text-slate-300">
          From your first roadmap to your first offer letter — Diragrad covers the full journey.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuresData.map((feature, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={feature.title} delay={(i % 3) * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="h-full rounded-card border border-slate-100 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-brand text-white">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-dark dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{feature.description}</p>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Features;
