"use client";
import { PaginationProps } from "@/types/props";

export default function Pagination({
  onLoadMore,
  hasMore,
  loading,
}: PaginationProps) {
  if (!hasMore) return null;

  return (
    <div className="flex justify-center mt-16">
      <button
        onClick={onLoadMore}
        disabled={loading}
        className="group relative px-8 py-4 bg-white border-2 border-slate-200 rounded-2xl font-black text-slate-900 uppercase tracking-widest text-xs hover:border-emerald-500 hover:text-emerald-600 transition-all disabled:opacity-50"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            Loading...
          </span>
        ) : (
          "Load More Products"
        )}
      </button>
    </div>
  );
}
