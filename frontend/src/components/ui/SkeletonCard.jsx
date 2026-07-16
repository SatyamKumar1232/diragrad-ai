const SkeletonCard = () => (
  <div className="animate-pulse rounded-card border border-slate-100 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
    <div className="h-5 w-20 rounded-full bg-slate-100 dark:bg-slate-800" />
    <div className="mt-4 h-5 w-3/4 rounded bg-slate-100 dark:bg-slate-800" />
    <div className="mt-3 h-4 w-1/2 rounded bg-slate-100 dark:bg-slate-800" />
    <div className="mt-5 flex gap-2">
      <div className="h-6 w-16 rounded-full bg-slate-100 dark:bg-slate-800" />
      <div className="h-6 w-16 rounded-full bg-slate-100 dark:bg-slate-800" />
    </div>
    <div className="mt-6 h-10 w-full rounded-full bg-slate-100 dark:bg-slate-800" />
  </div>
);

export default SkeletonCard;
