"use client";
import Link from "next/link";
import { FC } from "react";
import { useCartStore } from "../store/cartStore";

const Navbar: FC = () => {
  const cartItems = useCartStore((state) => state.items);

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="font-extrabold text-2xl hover:text-blue-200 transition-colors">
          MiniShop
        </Link>

        {/* Navigation & Cart */}
        <div className="flex items-center gap-6">
          {/* Add more links here if needed */}
          <Link
            href="/cart"
            className="relative flex items-center justify-center w-10 h-10 bg-blue-500 hover:bg-blue-400 rounded-full transition-colors shadow-md"
          >
            🛒
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full shadow">
                {cartItems.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
