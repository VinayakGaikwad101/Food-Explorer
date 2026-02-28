"use client";
import ProductCard from "./ProductCard";
import { ProductGridProps } from "@/types/props";

export default function ProductGrid({ products, loading }: ProductGridProps) {
  if (!loading && products.length === 0) {
    return (
      <div className="text-center py-24 bg-white rounded-4xl border-2 border-dashed border-slate-100">
        <h3 className="text-slate-900 font-extrabold text-lg">
          No Results Found
        </h3>
        <p className="text-slate-400 text-sm">
          Try adjusting your search or category filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {products.map((product) => (
        <ProductCard key={product.code} product={product} />
      ))}
    </div>
  );
}
