"use client";
import { SearchProps } from "@/types/props";

export default function SearchHeader({
  query,
  setQuery,
  barcode,
  setBarcode,
  onEnter,
}: SearchProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-100">
      {/* Name Search */}
      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
          Search by Name
        </label>
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onEnter()}
            placeholder="e.g. Nutella, Oats..."
            className="w-full bg-slate-50 border border-slate-200 p-4 pl-12 rounded-2xl text-sm font-bold text-slate-900 placeholder-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
          />
          <svg
            className="w-5 h-5 absolute left-4 top-4 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Barcode Search */}
      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
          Search by Barcode
        </label>
        <div className="relative">
          <input
            type="text"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onEnter()}
            placeholder="e.g. 737628064502"
            className="w-full bg-slate-50 border border-slate-200 p-4 pl-12 rounded-2xl text-sm font-bold text-slate-900 placeholder-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
          />
          <svg
            className="w-5 h-5 absolute left-4 top-4 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
