import { motion } from "framer-motion";
import { HiStar } from "react-icons/hi";
import Reveal from "../ui/Reveal";
import { testimonialsData } from "../../data/homeData";

const Testimonials = () => (
  <section id="success-stories" className="py-24">
    <div className="container-app">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="section-eyebrow">Success stories</span>
        <h2 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
          Loved by students who got hired
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonialsData.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -6 }}
              className="card-glass flex h-full flex-col p-7"
            >
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <HiStar key={idx} />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">"{t.message}"</p>

              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-brand font-display text-sm font-bold text-white">
                  {t.name[0]}
                </span>
                <div>
                  <p className="text-sm font-semibold text-dark">{t.name}</p>
                  <p className="text-xs text-slate-500">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
