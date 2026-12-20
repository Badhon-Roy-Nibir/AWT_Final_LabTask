import { products } from "@/data/products";

export default function HomePage() {
  const totalProducts = products.length;

  const activeProducts = products.filter(
    (product) => product.isActive
  ).length;

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold mb-4">
        Product Inventory Dashboard
      </h1>

      <p className="text-gray-600 mb-8">
        Manage your products and monitor your inventory easily.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-100 p-6 rounded-lg">
          <h2>Total Products</h2>
          <p className="text-3xl font-bold">
            {totalProducts}
          </p>
        </div>

        <div className="bg-green-100 p-6 rounded-lg">
          <h2>Active Products</h2>
          <p className="text-3xl font-bold">
            {activeProducts}
          </p>
        </div>

        <div className="bg-yellow-100 p-6 rounded-lg">
          <h2>Total Stock</h2>
          <p className="text-3xl font-bold">
            {totalStock}
          </p>
        </div>
      </div>
    </main>
  );
}