import { useCountUp } from "../../hooks/useCountUp";

const stats = [
  { label: "Students", target: 10000, suffix: "+" },
  { label: "Internships", target: 500, suffix: "+" },
  { label: "Courses", target: 1000, suffix: "+" },
  { label: "Success Rate", target: 95, suffix: "%" },
  { label: "Partners", target: 50, suffix: "+" },
];

const StatItem = ({ label, target, suffix }) => {
  const { ref, value } = useCountUp(target);
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl font-bold text-dark dark:text-white sm:text-5xl">
        {value.toLocaleString()}
        <span className="text-primary">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
};

const Stats = () => (
  <section className="border-y border-slate-100 bg-white py-16 dark:border-slate-800 dark:bg-dark">
    <div className="container-app grid grid-cols-2 gap-8 sm:grid-cols-5">
      {stats.map((stat) => (
        <StatItem key={stat.label} {...stat} />
      ))}
    </div>
  </section>
);

export default Stats;
