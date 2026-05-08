import React from "react";

export default function App() {
  const products = [
    {
      name: "Urban Shadow Hoodie",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Minimal Oversized Tee",
      price: "₹899",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-10 text-center">INK WEAR</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-zinc-900 rounded-3xl overflow-hidden border border-white/10"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-96 w-full object-cover"
            />

            <div className="p-6">
              <h2 className="text-3xl font-bold mb-3">{product.name}</h2>
              <p className="text-gray-400 mb-5">
                Premium luxury streetwear collection.
              </p>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{product.price}</span>

                <button className="bg-white text-black px-5 py-3 rounded-2xl font-bold">
                  Add To Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
