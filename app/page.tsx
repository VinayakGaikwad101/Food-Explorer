"use client";

import { useState, useEffect, useMemo } from "react";
import {
  fetchProducts,
  fetchProductsByCategory,
  fetchCategories,
  fetchProductByBarcode,
} from "@/services/api";
import { Product, Category } from "@/types/food";
import ProductCard from "@/components/ProductCard";
import ControlsContainer from "@/components/ControlsContainer";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Isolated Category State
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState(false);

  const [page, setPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [barcodeQuery, setBarcodeQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");

  const [fetchTrigger, setFetchTrigger] = useState(0);

  // Reusable function to fetch categories so the retry button can trigger it
  const loadCategories = async () => {
    setCategoriesLoading(true);
    setCategoriesError(false);
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch (err) {
      console.error("Categories failed to load:", err);
      setCategoriesError(true);
    } finally {
      setCategoriesLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
    setFetchTrigger(1);
  }, []);

  const loadData = async (reset: boolean = false) => {
    setLoading(true);
    setError(null);

    try {
      const nextIteration = reset ? 1 : page;
      let response = { products: [] as Product[], count: 0 };

      if (barcodeQuery.trim()) {
        const product = await fetchProductByBarcode(barcodeQuery.trim());
        response = {
          products: product ? [product] : [],
          count: product ? 1 : 0,
        };
      } else if (selectedCategory) {
        response = await fetchProductsByCategory(
          selectedCategory,
          nextIteration,
        );
      } else {
        response = await fetchProducts(searchQuery, nextIteration);
      }

      setProducts((prev) =>
        reset ? response.products : [...prev, ...response.products],
      );
      setTotalItems(response.count);

      if (reset) setPage(1);
    } catch (err: any) {
      console.error("Fetch error:", err);
      setError(err.message || "An unexpected error occurred.");
      if (reset) {
        setProducts([]);
        setTotalItems(0);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (fetchTrigger > 0) {
      loadData(true);
    }
  }, [fetchTrigger]);

  useEffect(() => {
    if (page > 1) {
      loadData(false);
    }
  }, [page]);

  const sortedProducts = useMemo(() => {
    const list = [...products];
    return list.sort((a, b) => {
      if (sortBy === "name-asc")
        return (a.product_name || "").localeCompare(b.product_name || "");
      if (sortBy === "name-desc")
        return (b.product_name || "").localeCompare(a.product_name || "");
      if (sortBy === "grade-asc")
        return (a.nutrition_grades || "z").localeCompare(
          b.nutrition_grades || "z",
        );
      if (sortBy === "grade-desc")
        return (b.nutrition_grades || "a").localeCompare(
          a.nutrition_grades || "a",
        );
      return 0;
    });
  }, [products, sortBy]);

  return (
    <main className="min-h-screen bg-slate-50 pb-20">
      <header className="max-w-7xl mx-auto pt-16 pb-24 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter mb-4">
          FOOD EXPLORER
        </h1>
        <p className="text-slate-500 text-sm font-bold uppercase tracking-[0.2em]">
          Discover & Analyze Nutritional Profiles
        </p>
      </header>

      <ControlsContainer
        categories={categories}
        categoriesLoading={categoriesLoading}
        categoriesError={categoriesError}
        onSearch={setSearchQuery}
        onBarcode={setBarcodeQuery}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortBy}
        onRetryCategories={loadCategories}
        onTrigger={() => setFetchTrigger((prev) => prev + 1)}
        isLoading={loading}
      />

      {error && !loading && (
        <div className="max-w-3xl mx-auto mt-16 px-6">
          <div className="bg-red-50 border border-red-100 p-8 rounded-3xl text-center">
            <svg
              className="w-12 h-12 text-red-400 mx-auto mb-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <h3 className="text-red-800 font-black text-lg uppercase tracking-widest mb-2">
              Network Error
            </h3>
            <p className="text-red-600 font-medium text-sm">{error}</p>
            <button
              onClick={() => setFetchTrigger((prev) => prev + 1)}
              className="mt-6 px-6 py-3 bg-red-100 hover:bg-red-200 text-red-800 text-xs font-black uppercase tracking-widest rounded-xl transition-all"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {!error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto mt-12 px-6">
          {sortedProducts.map((product, idx) => (
            <ProductCard key={`${product.code}-${idx}`} product={product} />
          ))}
        </div>
      )}

      {!error &&
        !loading &&
        sortedProducts.length === 0 &&
        fetchTrigger > 1 && (
          <div className="text-center mt-20 text-slate-400 font-bold uppercase tracking-widest">
            No Products Found
          </div>
        )}

      {!error && (
        <div className="flex flex-col items-center mt-20 gap-4">
          {loading && (
            <div className="w-8 h-8 border-4 border-slate-200 border-t-emerald-600 rounded-full animate-spin" />
          )}
          {!loading && sortedProducts.length < totalItems && (
            <button
              onClick={() => setPage((p) => p + 1)}
              className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-emerald-600 transition-all shadow-xl"
            >
              Load More
            </button>
          )}
          {sortedProducts.length > 0 && !loading && (
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-4">
              Showing {sortedProducts.length} of {totalItems} Products
            </p>
          )}
        </div>
      )}
    </main>
  );
}
