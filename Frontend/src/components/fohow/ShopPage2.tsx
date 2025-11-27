import { useState } from "react";
import "../fohow/style/shop.css"
import { ShoppingCart } from "lucide-react";
import { Button } from "../ui/button";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export default function ShopPage() {
  const categories = [
    "All Products",
    "Oral Liquids",
    "Supplements",
    "Cordyceps Series",
    "Beauty & Skin",
    "Massage Devices",
  ];

  const [activeCategory, setActiveCategory] = useState("All Products");

  const products = [
    {
      name: "Sanbao Oral Liquid",
      price: "KES 4,500",
      imageTop:
        "/images/Sanbao-oral-liquid.jpg", // cropped top image (use same image for now)
      imageFull:
        "/images/Sanbao-oral-liquid.jpg", // full image on hover
    },
    {
      name: "Sanqing Oral Liquid",
      price: "KES 5,000",
      imageTop:
        "/images/Sanqing-oral-liquid.jpg",
      imageFull:
        "/images/Sanqing-oral-liquid.jpg",
    },
    {
      name: "Fohow Aloe Capsules",
      price: "KES 2,800",
      imageTop:
        "/images/Aloe-capsules.jpg",
      imageFull:
        "/images/Aloe-capsules.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-10">

        {/* ---------------- Sidebar ---------------- */}
        <aside className="lg:col-span-1 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm sticky top-24 h-fit">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">
            Categories
          </h2>

          <ul className="space-y-2">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition 
                    ${
                      activeCategory === cat
                        ? "bg-emerald-600 text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* ---------------- Product Grid ---------------- */}
        <main className="lg:col-span-3">
          <h1 className="text-3xl text-slate-900 font-semibold mb-6">
            {activeCategory}
          </h1>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white p-4 border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Product Image Wrapper */}
                <div className="relative w-full h-64 overflow-hidden rounded-xl group">

                  {/* ------- Top image (default visible) ------- */}
                  <ImageWithFallback
                    src={product.imageTop}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover object-top 
                      transition-opacity duration-500 group-hover:opacity-0"
                  />

                  {/* ------- Full image on hover ------- */}
                  <ImageWithFallback
                    src={product.imageFull}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover scale-110 opacity-0 
                      transition-all duration-500 group-hover:opacity-100 group-hover:scale-100"
                  />
                </div>

                {/* Product Info */}
                <div className="mt-4">
                  <h3 className="text-lg text-slate-900">{product.name}</h3>
                  <p className="text-emerald-600 font-semibold text-xl mt-1">
                    {product.price}
                  </p>

                  <Button className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
