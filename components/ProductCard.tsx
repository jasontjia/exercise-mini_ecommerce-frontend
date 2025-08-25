"use client";
import { FC } from "react";
import { useCartStore } from "../store/cartStore";
import Image from "next/image";
import Button from "./Button";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

const ProductCard: FC<{ product: Product }> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col overflow-hidden">
      {/* Image */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h2 className="font-semibold text-lg mb-2 text-gray-800">{product.name}</h2>
        <p className="text-indigo-600 font-bold text-xl mb-4">${product.price}</p>
        <Button
          variant="primary"
          onClick={() => addItem(product)}
          className="mt-auto w-full py-2"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
