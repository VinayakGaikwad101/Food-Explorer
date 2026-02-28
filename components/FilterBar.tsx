"use client";
import { FilterProps } from "@/types/props";

export default function FilterBar({
  categories,
  categoriesLoading,
  categoriesError,
  onCategoryChange,
  onSortChange,
  onRetryCategories,
}: FilterProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      <div className="flex gap-2 w-full">
        <select
          onChange={(e) => onCategoryChange(e.target.value)}
          className="flex-1 bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500 transition-all cursor-pointer disabled:opacity-60"
          disabled={categoriesLoading || categoriesError}
        >
          <option value="">
            {categoriesLoading
              ? "Loading Categories..."
              : categoriesError
                ? "Category Load Failed"
                : "All Categories"}
          </option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name} ({cat.products.toLocaleString()})
            </option>
          ))}
        </select>

        {/* The Retry Button - Only shows if there is an error */}
        {categoriesError && (
          <button
            onClick={onRetryCategories}
            disabled={categoriesLoading}
            title="Retry loading categories"
            className="px-4 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 border border-red-200 rounded-xl transition-all flex items-center justify-center disabled:opacity-50"
          >
            <svg
              className={`w-5 h-5 ${categoriesLoading ? "animate-spin" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </button>
        )}
      </div>

      <select
        onChange={(e) => onSortChange(e.target.value)}
        className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500 transition-all cursor-pointer"
      >
        <option value="name-asc">Name (A-Z)</option>
        <option value="name-desc">Name (Z-A)</option>
        <option value="grade-asc">Grade (Best to Worst)</option>
        <option value="grade-desc">Grade (Worst to Best)</option>
      </select>
    </div>
  );
}
