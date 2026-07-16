import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiCheck } from "react-icons/hi";
import MainLayout from "../layouts/MainLayout";
import PageTransition from "../components/ui/PageTransition";
import Reveal from "../components/ui/Reveal";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Everything you need to get started.",
    features: ["1 active roadmap", "Basic resume builder", "Community support", "Internship listings"],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Pro",
    price: "₹499",
    period: "/month",
    description: "For students serious about landing offers.",
    features: [
      "Unlimited roadmaps",
      "AI resume + ATS checker",
      "Unlimited mock interviews",
      "Skill gap analysis",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Campus",
    price: "Custom",
    period: "",
    description: "For colleges and bootcamps at scale.",
    features: ["Bulk student accounts", "Cohort analytics", "Dedicated success manager", "API access"],
    cta: "Contact Sales",
    highlight: false,
  },
];

const PricingPage = () => (
  <MainLayout>
    <PageTransition>
      <section className="container-app py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Pricing</span>
          <h1 className="mt-4 font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="mt-4 text-slate-500 dark:text-slate-300">
            Start free. Upgrade when you're ready to move faster.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className={`flex h-full flex-col rounded-card p-8 ${
                  plan.highlight
                    ? "bg-gradient-brand text-white shadow-soft"
                    : "border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900"
                }`}
              >
                <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
                <p className={`mt-1 text-sm ${plan.highlight ? "text-white/80" : "text-slate-500"}`}>
                  {plan.description}
                </p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-4xl font-bold">{plan.price}</span>
                  <span className={`text-sm ${plan.highlight ? "text-white/70" : "text-slate-400"}`}>
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <HiCheck className={plan.highlight ? "mt-0.5 text-white" : "mt-0.5 text-primary"} />
                      <span className={plan.highlight ? "text-white/90" : "text-slate-600 dark:text-slate-300"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/register"
                  className={`mt-8 w-full text-center ${plan.highlight ? "rounded-full bg-white px-7 py-3.5 font-semibold text-primary" : "btn-gradient"}`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>
    </PageTransition>
  </MainLayout>
);

export default PricingPage;
