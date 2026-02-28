"use client";

import { useCart } from "@/context/CartContext";

export default function CartFloatingButton() {
  const { cartCount, setIsCartOpen } = useCart();

  if (cartCount === 0) return null;

  return (
    <button
      onClick={() => setIsCartOpen(true)}
      className="fixed bottom-8 right-8 bg-emerald-600 text-white p-4 rounded-full shadow-2xl hover:bg-emerald-700 hover:scale-105 transition-all z-30 group"
      aria-label="Open Cart"
    >
      <div className="relative">
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <span className="absolute -top-3 -right-3 bg-slate-900 text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full border-2 border-white group-hover:bg-white group-hover:text-slate-900 group-hover:border-slate-900 transition-colors">
          {cartCount}
        </span>
      </div>
    </button>
  );
}
