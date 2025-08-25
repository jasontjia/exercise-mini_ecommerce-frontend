"use client";

import { useParams } from "next/navigation";
import products from "../../../data/products.json";
import Button from "../../../components/Button";
import Image from "next/image";

export default function ProductPage() {
  const params = useParams();
  const productId = Number(params?.id);

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500 text-xl font-medium">
        Product not found
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-12 p-6 flex flex-col md:flex-row gap-10">
      {/* Image Section */}
      <div className="flex-1 relative rounded-lg overflow-hidden shadow-lg">
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={600}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Details Section */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-4 text-gray-800">{product.name}</h1>
          <p className="text-gray-600 mb-6">{product.description}</p>
          <p className="text-2xl font-semibold text-indigo-600 mb-6">
            ${product.price}
          </p>
        </div>

        <div>
          <Button className="w-full py-3 text-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition-colors">
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
