import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import products from "../data/products.json";

export default function Home() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto py-12 px-4">
        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-10 text-center">
          Mini E-Commerce
        </h1>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
