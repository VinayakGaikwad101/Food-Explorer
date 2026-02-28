"use client";

import { useState } from "react";
import { Product } from "@/types/food";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }: { product: Product }) {
  const { cart, addToCart } = useCart();
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  // Safety Check: Does this specific product code already exist in the global cart array?
  const isAlreadyInCart = cart.some((item) => item.code === product.code);

  const handleAdd = () => {
    if (isAlreadyInCart) return;

    setStatus("loading");

    // Simulate a tiny network delay so the user actually sees the loader
    setTimeout(() => {
      addToCart(product);
      setStatus("success");

      // Reset the internal state after 2 seconds.
      // (The component will naturally re-render as "Already in Cart" anyway)
      setTimeout(() => setStatus("idle"), 2000);
    }, 600);
  };

  // State 1: Product is already in the cart
  if (isAlreadyInCart) {
    return (
      <button
        disabled
        className="w-full md:w-auto px-8 py-4 bg-slate-100 text-slate-400 rounded-xl font-black uppercase tracking-widest text-xs cursor-not-allowed border border-slate-200 flex items-center justify-center gap-2 transition-all"
      >
        <svg
          className="w-5 h-5 text-emerald-500"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 12.75l6 6 9-13.5"
          />
        </svg>
        Already in Cart
      </button>
    );
  }

  // State 2 & 3 & 4: Idle, Loading, or Success
  return (
    <button
      onClick={handleAdd}
      disabled={status !== "idle"}
      className={`w-full md:w-auto px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all duration-300 flex items-center justify-center gap-3 shadow-lg ${
        status === "success"
          ? "bg-emerald-500 text-white shadow-emerald-500/30"
          : "bg-slate-900 hover:bg-emerald-600 text-white"
      } disabled:opacity-90`}
    >
      {status === "loading" ? (
        <>
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Adding to Cart...
        </>
      ) : status === "success" ? (
        <>
          <svg
            className="w-5 h-5 animate-bounce"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
          Successfully Added!
        </>
      ) : (
        <>
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
            />
          </svg>
          Add to Cart
        </>
      )}
    </button>
  );
}
