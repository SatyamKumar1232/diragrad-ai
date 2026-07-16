import { HiOutlineUser, HiOutlineChartSquareBar, HiOutlineMap, HiOutlineBriefcase } from "react-icons/hi";
import Reveal from "../ui/Reveal";

const steps = [
  { icon: HiOutlineUser, title: "Build Your Profile", description: "Tell us your goals, skills and background." },
  { icon: HiOutlineChartSquareBar, title: "Get Your Analysis", description: "AI maps your skill gaps against your target role." },
  { icon: HiOutlineMap, title: "Follow Your Roadmap", description: "A step-by-step plan built around your timeline." },
  { icon: HiOutlineBriefcase, title: "Apply to Jobs", description: "Match with real internships and roles that fit." },
];

const HowItWorks = () => (
  <section className="bg-white py-24 dark:bg-dark">
    <div className="container-app">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="section-eyebrow">The process</span>
        <h2 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
          How it works
        </h2>
      </Reveal>

      <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="absolute top-8 left-0 hidden h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent lg:block" />
        {steps.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.1} className="relative text-center">
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-soft">
              <step.icon size={26} />
              <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-dark text-xs font-bold text-white dark:bg-white dark:text-dark">
                {i + 1}
              </span>
            </div>
            <h3 className="mt-5 font-display font-semibold text-dark dark:text-white">{step.title}</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{step.description}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
