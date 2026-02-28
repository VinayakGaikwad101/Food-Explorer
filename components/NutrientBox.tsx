"use client";
import { NutrientBoxProps } from "@/types/props";

export default function NutrientBox({
  label,
  value,
  isDark,
}: NutrientBoxProps) {
  return (
    <div
      className={`p-5 rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
        isDark
          ? "bg-slate-800/50 border-slate-700 hover:border-emerald-500/50"
          : "bg-white border-slate-100 shadow-sm"
      }`}
    >
      <p
        className={`text-[9px] font-black uppercase tracking-widest mb-1 ${
          isDark ? "text-slate-500" : "text-slate-400"
        }`}
      >
        {label}
      </p>
      <p
        className={`text-xl font-black ${
          isDark ? "text-white" : "text-slate-900"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
