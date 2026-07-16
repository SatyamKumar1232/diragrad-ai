import { HiOutlineSearch } from "react-icons/hi";

const SearchFilterBar = ({ search, onSearchChange, filters = [], placeholder = "Search..." }) => (
  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
    <div className="flex flex-1 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900">
      <HiOutlineSearch className="text-slate-400" />
      <input
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none dark:text-white"
      />
    </div>

    {filters.map((filter) => (
      <select
        key={filter.label}
        value={filter.value}
        onChange={(e) => filter.onChange(e.target.value)}
        className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
      >
        <option value="">{filter.label}</option>
        {filter.options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    ))}
  </div>
);

export default SearchFilterBar;
