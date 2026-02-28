"use client";

import { useState } from "react";
import SearchHeader from "./SearchHeader";
import FilterBar from "./FilterBar";
import { ControlsProps } from "@/types/props";

export default function ControlsContainer({
  categories,
  categoriesLoading,
  categoriesError,
  onSearch,
  onBarcode,
  onCategoryChange,
  onSortChange,
  onRetryCategories,
  onTrigger,
  isLoading,
}: ControlsProps) {
  const [localQuery, setLocalQuery] = useState("");
  const [localBarcode, setLocalBarcode] = useState("");
  const [localCategory, setLocalCategory] = useState("");
  const [localSort, setLocalSort] = useState("name-asc");

  const [isDirty, setIsDirty] = useState(false);

  const handleFilterChange = (type: string, value: string) => {
    setIsDirty(true);
    if (type === "category") setLocalCategory(value);
    if (type === "sort") setLocalSort(value);
  };

  const handleManualTrigger = () => {
    onSearch(localQuery);
    onBarcode(localBarcode);
    onCategoryChange(localCategory);
    onSortChange(localSort);
    onTrigger();
    setIsDirty(false);
  };

  return (
    <div className="max-w-4xl mx-auto -mt-16 relative z-20 px-4">
      <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-200 transition-all">
        <SearchHeader
          query={localQuery}
          setQuery={(val) => {
            setLocalQuery(val);
            setIsDirty(true);
          }}
          barcode={localBarcode}
          setBarcode={(val) => {
            setLocalBarcode(val);
            setIsDirty(true);
          }}
          onEnter={handleManualTrigger}
        />

        <FilterBar
          categories={categories}
          categoriesLoading={categoriesLoading}
          categoriesError={categoriesError}
          onCategoryChange={(val) => handleFilterChange("category", val)}
          onSortChange={(val) => handleFilterChange("sort", val)}
          onRetryCategories={onRetryCategories}
        />

        <div className="mt-8">
          <button
            onClick={handleManualTrigger}
            disabled={isLoading}
            className={`w-full font-black py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-3 uppercase tracking-widest text-xs ${
              isDirty
                ? "bg-emerald-500 hover:bg-emerald-600 text-white animate-pulse shadow-emerald-500/30"
                : "bg-slate-900 hover:bg-slate-800 text-white"
            } disabled:opacity-80 disabled:cursor-not-allowed disabled:animate-none`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Fetching Data...
              </>
            ) : isDirty ? (
              "Click to Apply Search Filters"
            ) : (
              "Search Products"
            )}
          </button>

          <div className="h-6 mt-3 flex items-center justify-center">
            {isDirty && !isLoading && (
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                ↑ Press the button to update results ↑
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
