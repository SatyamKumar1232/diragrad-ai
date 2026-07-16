const DashboardCard = ({ title, value, subtitle, icon: Icon, accent = "primary" }) => (
  <div className="rounded-card border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
    <div className="flex items-center justify-between">
      <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-${accent}/10 text-${accent}`}>
        <Icon size={20} />
      </span>
    </div>
    <p className="mt-4 font-display text-2xl font-bold text-dark dark:text-white">{value}</p>
    <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
    {subtitle && <p className="mt-1 text-xs text-slate-400">{subtitle}</p>}
  </div>
);

export default DashboardCard;
