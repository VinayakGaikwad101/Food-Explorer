"use client";

import { useCart } from "@/context/CartContext";

export default function CartSidebar() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    isCartOpen,
    setIsCartOpen,
    cartCount,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-slate-900/50 z-40 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-300">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest">
            Your Cart ({cartCount})
          </h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-900 transition-colors"
          >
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center text-slate-400 mt-20 font-bold uppercase tracking-widest">
              Your cart is empty
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.code}
                className="flex gap-4 border-b border-slate-50 pb-6"
              >
                <div className="w-20 h-20 bg-slate-50 rounded-xl p-2 flex-shrink-0">
                  {item.image_front_small_url || item.image_url ? (
                    <img
                      src={item.image_front_small_url || item.image_url}
                      alt={item.product_name || "Product"}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-200 rounded-lg flex items-center justify-center">
                      <span className="text-[8px] text-slate-400 font-bold uppercase">
                        No Image
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-black text-slate-900 line-clamp-2">
                      {item.product_name || "Unknown Product"}
                    </h3>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">
                      {item.categories?.split(",")[0] || "Uncategorized"}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-slate-200 rounded-lg">
                      <button
                        onClick={() =>
                          updateQuantity(item.code, item.quantity - 1)
                        }
                        className="px-3 py-1 text-slate-500 hover:bg-slate-50 rounded-l-lg"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 text-xs font-bold text-slate-900 border-x border-slate-200">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.code, item.quantity + 1)
                        }
                        className="px-3 py-1 text-slate-500 hover:bg-slate-50 rounded-r-lg"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.code)}
                      className="text-[10px] font-bold text-red-500 uppercase tracking-widest hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-slate-100 bg-slate-50">
            <button className="w-full py-4 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl font-black uppercase text-xs tracking-widest transition-colors shadow-lg">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
