import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

const Pagination = ({ page, pages, onChange }) => {
  if (pages <= 1) return null;

  const pageNumbers = Array.from({ length: pages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === pages || Math.abs(n - page) <= 1
  );

  return (
    <div className="mt-12 flex items-center justify-center gap-2">
      <button
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 disabled:opacity-40 dark:border-slate-700"
      >
        <HiChevronLeft />
      </button>

      {pageNumbers.map((n, i) => (
        <span key={n} className="flex items-center gap-2">
          {i > 0 && n - pageNumbers[i - 1] > 1 && <span className="text-slate-400">…</span>}
          <button
            onClick={() => onChange(n)}
            className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition-colors ${
              n === page ? "bg-gradient-brand text-white" : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            {n}
          </button>
        </span>
      ))}

      <button
        disabled={page >= pages}
        onClick={() => onChange(page + 1)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 disabled:opacity-40 dark:border-slate-700"
      >
        <HiChevronRight />
      </button>
    </div>
  );
};

export default Pagination;
