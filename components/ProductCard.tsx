"use client";

import Link from "next/link";
import { Product } from "@/types/food";
import { NUTRITION_GRADES } from "@/constants/theme";
import { formatGrade } from "@/utils/formatters";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const rawGrade = formatGrade(product.nutrition_grades);
  const gradeKey = (
    rawGrade in NUTRITION_GRADES ? rawGrade : "na"
  ) as keyof typeof NUTRITION_GRADES;
  const gradeStyle = NUTRITION_GRADES[gradeKey];

  const labelsArray = product.labels
    ? product.labels
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 3)
    : [];

  return (
    <Link href={`/product/${product.code}`} className="group block h-full">
      <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full relative overflow-hidden">
        <div
          className={`absolute top-6 left-6 px-3 py-1.5 rounded-xl text-white font-black text-[10px] uppercase tracking-widest shadow-md z-10 ${gradeStyle.bg}`}
        >
          Grade {gradeKey.toUpperCase()}
        </div>

        <div className="relative aspect-square w-full bg-slate-50 rounded-3xl mb-6 flex items-center justify-center p-6 group-hover:bg-slate-100 transition-colors">
          {product.image_front_small_url || product.image_url ? (
            <img
              src={product.image_front_small_url || product.image_url}
              alt={product.product_name || "Product image"}
              className="max-h-full max-w-full object-contain drop-shadow-xl group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <span className="text-slate-300 font-black uppercase text-xs tracking-widest">
              No Image
            </span>
          )}
        </div>

        <div className="flex flex-col flex-grow">
          <span
            className={`text-[9px] font-black uppercase tracking-[0.2em] mb-2 line-clamp-1 ${gradeStyle.textColor}`}
          >
            {product.categories?.split(",")[0] || "Uncategorized"}
          </span>

          <h2 className="text-xl font-black text-slate-900 leading-tight mb-4 line-clamp-2">
            {product.product_name || "Unknown Product"}
          </h2>

          <div className="mt-auto pt-4 border-t border-slate-50">
            <div className="flex flex-wrap gap-1.5 mb-4">
              {labelsArray.length > 0 ? (
                labelsArray.map((label, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-slate-100 text-slate-500 rounded-md text-[8px] font-bold uppercase tracking-widest"
                  >
                    {label}
                  </span>
                ))
              ) : (
                <span className="text-[8px] font-bold uppercase tracking-widest text-slate-300">
                  No Labels Info
                </span>
              )}
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[9px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md tracking-wider">
                ID: {product.code}
              </span>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(product);
                }}
                className="bg-slate-900 text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-colors shadow-md z-20"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
