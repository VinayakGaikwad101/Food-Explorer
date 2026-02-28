"use client";
import Link from "next/link";
import { Product } from "@/types/food";
import { NUTRITION_GRADES } from "@/constants/theme";
import {
  cleanIngredients,
  formatGrade,
  getPrimaryCategory,
} from "@/utils/formatters";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const rawGrade = formatGrade(product.nutrition_grades);
  const gradeKey = (
    rawGrade in NUTRITION_GRADES ? rawGrade : "na"
  ) as keyof typeof NUTRITION_GRADES;

  const gradeStyle = NUTRITION_GRADES[gradeKey];

  const mainCategory = getPrimaryCategory(product.categories);
  const ingredients = cleanIngredients(product.ingredients_text);

  return (
    <Link href={`/product/${product.code}`} className="group block h-full">
      <div className="flex flex-col h-full bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:border-slate-300">
        <div className="relative aspect-4/3 w-full bg-slate-50 flex items-center justify-center p-6">
          {product.image_front_small_url ? (
            <img
              src={product.image_front_small_url}
              alt={product.product_name || "Product"}
              className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          ) : (
            <div className="flex flex-col items-center opacity-20 text-slate-400">
              <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}

          {/* FIX: Using the gradeStyle.bg string directly */}
          <div
            className={`absolute top-3 left-3 px-3 py-1 rounded-lg font-black text-[10px] shadow-sm text-white uppercase z-10 ${gradeStyle.bg}`}
          >
            Grade {gradeKey === "na" ? "?" : gradeKey}
          </div>
        </div>

        {/* Content Container */}
        <div className="p-5 flex flex-col grow">
          <span
            className={`text-[9px] font-bold uppercase tracking-[0.2em] mb-1 transition-colors duration-300 ${gradeStyle.textColor}`}
          >
            {mainCategory}
          </span>

          <h3
            className={`font-bold text-base leading-tight line-clamp-2 mb-3 ${gradeStyle.textColor}`}
          >
            {product.product_name || "Unknown Product"}
          </h3>

          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4 italic">
            {ingredients || "Ingredients not listed"}
          </p>

          <div className="mt-auto pt-3 border-t border-slate-50 flex items-center justify-between overflow-hidden">
            <span
              className={`text-[10px] font-bold text-slate-400 uppercase tracking-widest transition-all duration-300 ${gradeStyle.textHover}`}
            >
              See Details
            </span>

            <div
              className={`p-1.5 rounded-full bg-slate-100 text-slate-400 transition-all duration-500 ease-out transform translate-x-8 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-white ${gradeStyle.bgHover}`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M14 5l7 7-7 7M3 12h18"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
