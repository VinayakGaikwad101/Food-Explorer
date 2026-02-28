"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchProductByBarcode } from "@/services/api";
import { NUTRITION_GRADES } from "@/constants/theme";
import { formatGrade, cleanIngredients } from "@/utils/formatters";
import {
  copyBarcodeToClipboard,
  copyFullProductReport,
} from "@/utils/clipboard";
import NutrientBox from "@/components/NutrientBox";
import AddToCartButton from "@/components/AddToCartButton";
import { Product } from "@/types/food";

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);

  useEffect(() => {
    const getProduct = async () => {
      setLoading(true);
      try {
        // fetchProductByBarcode already uses mapRawToProduct internally
        const data = await fetchProductByBarcode(params.code as string);
        setProduct(data);
      } catch (err) {
        console.error("Detail Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, [params.code]);

  const handleIdCopy = async () => {
    if (!product?.code) return;
    if (await copyBarcodeToClipboard(product.code)) {
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  const handleFullCopy = async () => {
    if (!product) return;
    if (await copyFullProductReport(product)) {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-4 border-slate-100 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );

  if (!product)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white text-center p-6">
        <h1 className="text-2xl font-black text-slate-900 mb-4">
          Product Not Found
        </h1>
        <Link
          href="/"
          className="px-8 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-600 transition-all"
        >
          Back to Explorer
        </Link>
      </div>
    );

  // Use our formatter utilities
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
    : [];

  return (
    <main className="min-h-screen bg-white pb-20">
      {/* Navigation Bar */}
      <nav className="p-6 max-w-7xl mx-auto flex justify-between items-center">
        <Link
          href="/"
          className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 transition-colors"
        >
          ← Back to Gallery
        </Link>
        <button
          onClick={handleFullCopy}
          className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm ${
            copiedAll
              ? "bg-emerald-500 text-white shadow-emerald-200"
              : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100"
          }`}
        >
          {copiedAll ? "✓ Report Copied" : "Copy Product Report"}
        </button>
      </nav>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 mt-4">
        {/* Left Section: Visuals & Core Actions */}
        <div className="flex flex-col gap-8">
          <div className="relative aspect-square bg-slate-50 rounded-[3.5rem] flex items-center justify-center p-12 border border-slate-100 shadow-sm overflow-hidden group">
            <div
              className={`absolute top-10 left-10 px-6 py-2 rounded-2xl text-white font-black text-xl z-10 shadow-lg ${gradeStyle.bg}`}
            >
              Grade {gradeKey.toUpperCase()}
            </div>

            {product.image_url || product.image_front_small_url ? (
              <img
                src={product.image_url || product.image_front_small_url}
                alt={product.product_name}
                className="max-h-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <div className="text-slate-200 font-black uppercase tracking-widest text-sm">
                No Image Available
              </div>
            )}
          </div>

          {/* CART ACTION: The requirement for state-aware button */}
          <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <AddToCartButton product={product} />
          </div>

          <div className="flex flex-wrap gap-2">
            {labelsArray.length > 0 ? (
              labelsArray.map((l, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-[9px] font-bold uppercase tracking-widest border border-emerald-100/50"
                >
                  {l}
                </span>
              ))
            ) : (
              <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest ml-2">
                No Certifications Found
              </span>
            )}
          </div>
        </div>

        {/* Right Section: Details & Data */}
        <div className="flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <span
              className={`text-[10px] font-black uppercase tracking-[0.3em] ${gradeStyle.textColor}`}
            >
              {product.categories?.split(",")[0] || "General Product"}
            </span>
            <button
              onClick={handleIdCopy}
              className={`text-[9px] font-black px-4 py-2 rounded-xl border transition-all ${
                copiedId
                  ? "bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-100"
                  : "bg-slate-50 text-slate-400 border-slate-100 hover:border-slate-300"
              }`}
            >
              BARCODE: {product.code} {copiedId ? "✓" : "📋"}
            </button>
          </div>

          <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter mb-10 leading-[0.9]">
            {product.product_name || "Unknown Product"}
          </h1>

          {/* Ingredients Section */}
          <section className="mb-12">
            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 mb-4 ml-1">
              Ingredient Profile
            </h2>
            <div className="bg-slate-50/50 p-8 rounded-[2.5rem] text-slate-500 italic leading-relaxed text-sm border border-slate-50">
              {product.ingredients_text
                ? cleanIngredients(product.ingredients_text)
                : "The manufacturer has not provided ingredient details for this product."}
            </div>
          </section>

          {/* Nutrition Facts Section - Using clean mapped keys */}
          <section className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl shadow-slate-200">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <h2 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em]">
                Nutritional Values (Per 100g)
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <NutrientBox
                label="Energy"
                value={`${product.nutriments.energy || 0} kcal`}
                isDark
              />
              <NutrientBox
                label="Proteins"
                value={`${product.nutriments.proteins || 0}g`}
                isDark
              />
              <NutrientBox
                label="Total Fat"
                value={`${product.nutriments.fat || 0}g`}
                isDark
              />
              <NutrientBox
                label="Carbohydrates"
                value={`${product.nutriments.carbs || 0}g`}
                isDark
              />
              <NutrientBox
                label="Sugars"
                value={`${product.nutriments.sugars || 0}g`}
                isDark
              />
              <NutrientBox
                label="Salt Content"
                value={`${product.nutriments.salt || 0}g`}
                isDark
              />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
