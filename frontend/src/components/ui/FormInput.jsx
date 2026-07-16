const FormInput = ({ label, error, ...props }) => (
  <div className="mb-5">
    <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{label}</label>
    <input
      {...props}
      className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary dark:bg-slate-900 dark:text-white ${
        error ? "border-rose-400" : "border-slate-200 dark:border-slate-700"
      }`}
    />
    {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
  </div>
);

export default FormInput;
