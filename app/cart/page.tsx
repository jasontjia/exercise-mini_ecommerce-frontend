// app/cart/page.tsx
"use client";

import { useCartStore } from "@/store/cartStore";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function CartPage() {
  const cartItems = useCartStore((state) => state.items);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="flex-1 p-6 container mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">🛒 Your Cart</h1>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <p className="text-lg">Your cart is empty</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b border-gray-200 pb-4 last:border-0"
              >
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="font-semibold text-gray-800">{item.name}</h2>
                    <p className="text-gray-500 text-sm">${item.price}</p>
                  </div>
                </div>
                <span className="font-bold text-gray-700">${item.price}</span>
              </div>
            ))}

            {/* Total Section */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
              <span className="text-lg font-semibold text-gray-800">Total</span>
              <span className="text-xl font-bold text-green-600">
                $
                {cartItems.reduce((acc, item) => acc + item.price, 0).toFixed(2)}
              </span>
            </div>

            {/* Checkout Button */}
            <button className="w-full mt-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition">
              Checkout
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
