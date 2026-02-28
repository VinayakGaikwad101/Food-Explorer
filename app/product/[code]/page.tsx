"use client";

import { useParams, useRouter } from "next/navigation";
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
import { Product } from "@/types/food";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);

  useEffect(() => {
    const getProduct = async () => {
      setLoading(true);
      try {
        const data = await fetchProductByBarcode(params.code as string);
        setProduct(data);
      } catch (err) {
        console.error(err);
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
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-slate-100 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  if (!product)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1>Product Not Found</h1>
        <Link href="/">Back</Link>
      </div>
    );

  const rawGrade = formatGrade(product.nutrition_grades);
  const gradeKey = (
    rawGrade in NUTRITION_GRADES ? rawGrade : "na"
  ) as keyof typeof NUTRITION_GRADES;
  const gradeStyle = NUTRITION_GRADES[gradeKey];
  const labelsArray = product.labels
    ? product.labels.split(",").map((s) => s.trim())
    : [];

  return (
    <main className="min-h-screen bg-white pb-20">
      <nav className="p-6 max-w-7xl mx-auto flex justify-between items-center">
        <Link
          href="/"
          className="font-black text-xs uppercase tracking-widest text-slate-400 hover:text-slate-900"
        >
          ← Back
        </Link>
        <button
          onClick={handleFullCopy}
          className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${copiedAll ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-600"}`}
        >
          {copiedAll ? "✓ Copied" : "Copy Report"}
        </button>
      </nav>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 mt-8">
        <div className="flex flex-col gap-8">
          <div className="relative aspect-square bg-slate-50 rounded-[3rem] flex items-center justify-center p-12 border border-slate-100 shadow-inner">
            <div
              className={`absolute top-8 left-8 px-6 py-2 rounded-2xl text-white font-black text-xl ${gradeStyle.bg}`}
            >
              Grade {gradeKey.toUpperCase()}
            </div>
            <img
              src={product.image_front_small_url || "/placeholder.png"}
              alt=""
              className="max-h-full object-contain drop-shadow-2xl"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {labelsArray.map((l, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-widest border border-emerald-100"
              >
                {l}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <span
              className={`text-[10px] font-black uppercase tracking-widest ${gradeStyle.textColor}`}
            >
              {product.categories?.split(",")[0]}
            </span>
            <button
              onClick={handleIdCopy}
              className={`text-[10px] font-bold px-3 py-1 rounded-lg border transition-all ${copiedId ? "bg-emerald-500 text-white border-emerald-500" : "bg-slate-50 text-slate-400 border-slate-100"}`}
            >
              ID: {product.code} {copiedId ? "✓" : "📋"}
            </button>
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-8">
            {product.product_name}
          </h1>

          <section className="mb-12">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
              Ingredients
            </h2>
            <p className="bg-slate-50 p-6 rounded-3xl text-slate-500 italic leading-relaxed">
              {cleanIngredients(product.ingredients_text)}
            </p>
          </section>

          <section className="bg-slate-900 p-8 rounded-[2.5rem] text-white">
            <h2 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-6">
              Nutrition Facts
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <NutrientBox
                label="Energy"
                value={`${product.nutriments.energy} kcal`}
                isDark
              />
              <NutrientBox
                label="Proteins"
                value={`${product.nutriments.proteins}g`}
                isDark
              />
              <NutrientBox
                label="Fat"
                value={`${product.nutriments.fat}g`}
                isDark
              />
              <NutrientBox
                label="Carbs"
                value={`${product.nutriments.carbs}g`}
                isDark
              />
              <NutrientBox
                label="Sugars"
                value={`${product.nutriments.sugars}g`}
                isDark
              />
              <NutrientBox
                label="Salt"
                value={`${product.nutriments.salt}g`}
                isDark
              />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
