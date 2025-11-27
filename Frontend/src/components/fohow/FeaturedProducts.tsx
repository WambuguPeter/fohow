import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import { ShoppingCart, Star, Tag } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { products } from "./products";
import { useState } from "react";
import QuickViewModal from "./QuickViewModal";


export function FeaturedProducts() {
  const products = [
    {
      name: "Fohow Oral Liquid",
      subtitle: "Cordyceps Mycelium Extract",
      description: "Boost immunity and energy levels naturally",
      image: "https://images.unsplash.com/photo-1528272252360-5efd274e36fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBzdXBwbGVtZW50cyUyMGJvdHRsZXN8ZW58MXx8fHwxNzY0MDcyMTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      retailPrice: "KES 4,500",
      memberPrice: "KES 3,600",
      badge: "Best Seller",
      rating: 4.8,
      reviews: 124,
    },
    {
      name: "Sanbao Oral Liquid",
      subtitle: "Kidney & Vitality Formula",
      description: "Support kidney health and male vitality",
      image: "https://images.unsplash.com/photo-1669623401489-297550a00120?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwaGVyYmFsJTIwdGVhfGVufDF8fHx8MTc2NDA3MDgzMHww&ixlib=rb-4.1.0&q=80&w=1080",
      retailPrice: "KES 5,200",
      memberPrice: "KES 4,200",
      badge: "Top Rated",
      rating: 4.9,
      reviews: 98,
    },
    {
      name: "Sanqing Oral Liquid",
      subtitle: "Detox & Cleanse Formula",
      description: "Detoxify and cleanse your digestive system",
      image: "https://images.unsplash.com/photo-1699415513957-b39988293583?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwaGVyYmFsJTIwbWVkaWNpbmV8ZW58MXx8fHwxNzY0MDM5ODE1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      retailPrice: "KES 4,800",
      memberPrice: "KES 3,800",
      badge: "New",
      rating: 4.7,
      reviews: 67,
    },
  ];

  const [selectedImage, setSelectedImage] = useState(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
    const [activeImage, setActiveImage] = useState("");

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl text-slate-900 mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-slate-600">
            Bestselling TCM supplements trusted by thousands of Kenyans
          </p>
        </div>

        {/* Products grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 group"
            >
              {/* Product image */}
              <div className="relative aspect-square overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <div className="bg-emerald-600 text-white px-3 py-1 rounded-full text-sm">
                    {product.badge}
                  </div>
                </div>

                {/* Quick view overlay */}
                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Button variant="outline" size="sm" className="bg-white text-slate-900 hover:bg-slate-100"
                                 onClick={() => {
                                  setActiveImage(product.image);
                                  setQuickViewOpen(true);
                                  }}>
                                  Quick View
                                </Button>
                               
                                <QuickViewModal
                                isOpen={quickViewOpen}
                                image={activeImage}
                                onClose={() => setQuickViewOpen(false)}
                                />


                  {/* <Button className="bg-white text-slate-900 hover:bg-slate-100">
                    Quick View
                  </Button> */}
                </div>
              </div>

              {/* Product info */}
              <div className="p-6 space-y-4">
                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-slate-600">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-xl text-slate-900 mb-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-emerald-600">{product.subtitle}</p>
                </div>

                {/* Description */}
                <p className="text-slate-600 text-sm leading-relaxed">
                  {product.description}
                </p>

                {/* Pricing */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-sm text-slate-500 line-through">
                      {product.retailPrice}
                    </span>
                    <div className="flex items-center gap-1">
                      <Tag className="h-4 w-4 text-emerald-600" />
                      <span className="text-xs text-emerald-600">Member Price</span>
                    </div>
                  </div>
                  <div className="text-2xl text-slate-900">
                    {product.memberPrice}
                  </div>
                </div>

                {/* Add to cart button */}
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View all button */}
       <div className="text-center mt-12">
  <Link to="/shop">
    <Button
      variant="outline"
      size="lg"
      className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50"
    >
      View All Products →
    </Button>
  </Link>
</div>
      </div>
    </section>
  );
}
