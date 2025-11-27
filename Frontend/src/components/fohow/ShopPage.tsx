  
import React, { useState } from "react";
import "../fohow/style/shop.css";
import { Button } from "../ui/button";
// import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Search, Filter, ShoppingCart, Star, Tag } from "lucide-react";
import { Input } from "../ui/input";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import QuickViewModal from "./QuickViewModal"; 
import { products } from "./products";
import BecomeMemberModal from "./BecomeMemberModal";



interface products {
  name: string;
  subtitle: string;
  image: string;
  memberPrice: string;
  category: string;
}


export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [openModal, setOpenModal] = useState(false);
  
  const categories = ["Supplements", "Drinks", "Beauty", "Healthcare"];

  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [activeImage, setActiveImage] = useState("");

  const filteredProducts =
    selectedCategory === null
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="shop-container">
      {/* ======================== */}
      {/* SIDEBAR FILTERS          */}
      {/* ======================== */}
      <div className="sidebar">
        <h3>Filter by Category</h3>

        {categories.map((cat) => (
          <label key={cat}>
            <input
              type="checkbox"
              checked={selectedCategory === cat}
              onChange={() =>
                setSelectedCategory(selectedCategory === cat ? null : cat)
              }
            />
            {cat}
          </label>
        ))}

        <Button
          className="mt-4 w-full bg-emerald-600 text-white hover:bg-emerald-700"
          onClick={() => setSelectedCategory(null)}
        >
          Clear Filters
        </Button>

         {/* Member badge */}
         <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
           <div className="text-sm text-emerald-900 mb-2">💎 Become a Member</div>
           <p className="text-xs text-emerald-700 mb-3">
             Save 20-30% on all products
           </p>

            {/* <>
                 <Button
                   size="lg"
                   className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                   onClick={() => setOpenModal(true)}
                 >
                   Join Now
                 </Button>
           
                 <BecomeMemberModal
                   isOpen={openModal}
                   onClose={() => setOpenModal(false)}
                 />
               </> */}
           {/* <Button size="sm" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
             Join Now
           </Button> */}
         </div>
      </div>

  

      {/* ======================== */}
      {/* PRODUCT LISTING          */}
      {/* ======================== */}
      <div className="products-section">
        <h2 className="product-section-title">Shop Products</h2>

        <div className="products-grid">
          {filteredProducts.map((product, idx) => (
            <div className="product-card" key={idx}>
              <div className="product-image-container">
                
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
            
                
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>
                <Button variant="outline" size="sm" className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 px-8 rounded-full"
                 onClick={() => {
                  setActiveImage(product.image);
                  setQuickViewOpen(true);
                  }}>
                  View Benefits
                </Button>
               
                <QuickViewModal
                isOpen={quickViewOpen}
                image={activeImage}
                onClose={() => setQuickViewOpen(false)}
                />

                <p>{product.subtitle}</p>
                <div className="price">{product.memberPrice}</div>

                <Button className="add-cart-btn">Add to Cart</Button>
              </div>
            </div>
          ))}
        </div>

       {/* Pagination */}
       <div className="flex justify-center gap-2 mt-12">
         <Button variant="outline" disabled>Previous</Button>
         <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">1</Button>
         <Button variant="outline">2</Button>
         <Button variant="outline">3</Button>
         <Button variant="outline">Next</Button>
         </div>
      </div>
    </div>
  );
}










  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  // import React from "react";
  // import { Button } from "../ui/button";
  // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
  // import { Search, Filter, ShoppingCart, Star, Tag } from "lucide-react";
  // import { Input } from "../ui/input";
  // import { ImageWithFallback } from "../figma/ImageWithFallback";

  // export function ShopPage() {
  //   const categories = ["All Products", "Oral Liquids", "Women's Health", "Bio-Energy Devices", "Special Offers"];
    
  //   const products = [
  //     {
  //       name: "Fohow Oral Liquid",
  //       subtitle: "Cordyceps Mycelium Extract",
  //       image: "https://images.unsplash.com/photo-1528272252360-5efd274e36fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBzdXBwbGVtZW50cyUyMGJvdHRsZXN8ZW58MXx8fHwxNzY0MDcyMTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  //       retailPrice: "KES 4,500",
  //       memberPrice: "KES 3,600",
  //       badge: "Best Seller",
  //       rating: 4.8,
  //       reviews: 124,
  //       category: "Oral Liquids",
  //     },
  //     {
  //       name: "Sanbao Oral Liquid",
  //       subtitle: "Kidney & Vitality Formula",
  //       image: "https://images.unsplash.com/photo-1669623401489-297550a00120?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwaGVyYmFsJTIwdGVhfGVufDF8fHx8MTc2NDA3MDgzMHww&ixlib=rb-4.1.0&q=80&w=1080",
  //       retailPrice: "KES 5,200",
  //       memberPrice: "KES 4,200",
  //       badge: "Top Rated",
  //       rating: 4.9,
  //       reviews: 98,
  //       category: "Oral Liquids",
  //     },
  //     {
  //       name: "Sanqing Oral Liquid",
  //       subtitle: "Detox & Cleanse Formula",
  //       image: "https://images.unsplash.com/photo-1699415513957-b39988293583?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwaGVyYmFsJTIwbWVkaWNpbmV8ZW58MXx8fHwxNzY0MDM5ODE1fDA&ixlib=rb-4.1.0&q=80&w=1080",
  //       retailPrice: "KES 4,800",
  //       memberPrice: "KES 3,800",
  //       badge: "New",
  //       rating: 4.7,
  //       reviews: 67,
  //       category: "Oral Liquids",
  //     },
  //     {
  //       name: "Guifei Bao",
  //       subtitle: "Women's Hygiene Pearls",
  //       image: "https://images.unsplash.com/photo-1528272252360-5efd274e36fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBzdXBwbGVtZW50cyUyMGJvdHRsZXN8ZW58MXx8fHwxNzY0MDcyMTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  //       retailPrice: "KES 3,800",
  //       memberPrice: "KES 3,000",
  //       rating: 4.9,
  //       reviews: 156,
  //       category: "Women's Health",
  //     },
  //     {
  //       name: "Bio-Energy Massager (BEM)",
  //       subtitle: "Professional Device",
  //       image: "https://images.unsplash.com/photo-1529088512498-64b87b354b8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3VwdW5jdHVyZSUyMG1lcmlkaWFuJTIwdGhlcmFweXxlbnwxfHx8fDE3NjQwNzIxNDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  //       retailPrice: "KES 45,000",
  //       memberPrice: "KES 38,000",
  //       badge: "Premium",
  //       rating: 5.0,
  //       reviews: 43,
  //       category: "Bio-Energy Devices",
  //     },
  //     {
  //       name: "Fohow Gift Set",
  //       subtitle: "Complete Wellness Pack",
  //       image: "https://images.unsplash.com/photo-1669623401489-297550a00120?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwaGVyYmFsJTIwdGVhfGVufDF8fHx8MTc2NDA3MDgzMHww&ixlib=rb-4.1.0&q=80&w=1080",
  //       retailPrice: "KES 12,000",
  //       memberPrice: "KES 9,500",
  //       badge: "Bundle",
  //       rating: 4.8,
  //       reviews: 89,
  //       category: "Special Offers",
  //     },
  //   ];

  //   return (
  //     <div className="bg-slate-50 min-h-screen">
  //       {/* Page header */}
  //       <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-16">
  //         <div className="container mx-auto px-6">
  //           <h1 className="text-4xl lg:text-5xl mb-4">Shop Natural Supplements</h1>
  //           <p className="text-xl text-emerald-100 max-w-2xl">
  //             Premium Traditional Chinese Medicine products for your wellness journey
  //           </p>
  //         </div>
  //       </div>

  //       <div className="container mx-auto px-6 py-12">
  //         <div className="grid lg:grid-cols-4 gap-8">
  //           {/* Sidebar filters */}
  //           <div className="lg:col-span-1">
  //             <div className="bg-white rounded-2xl p-6 border border-slate-200 sticky top-24">
  //               <h3 className="text-lg mb-4 text-slate-900">Filters</h3>
                
  //               {/* Categories */}
  //               <div className="mb-6">
  //                 <h4 className="text-sm mb-3 text-slate-700">Categories</h4>
  //                 <div className="space-y-2">
  //                   {categories.map((category) => (
  //                     <label key={category} className="flex items-center gap-2 cursor-pointer group">
  //                       <input
  //                         type="radio"
  //                         name="category"
  //                         className="w-4 h-4 text-emerald-600"
  //                         defaultChecked={category === "All Products"}
  //                       />
  //                       <span className="text-slate-600 group-hover:text-emerald-600 transition-colors">
  //                         {category}
  //                       </span>
  //                     </label>
  //                   ))}
  //                 </div>
  //               </div>

  //               {/* Price range */}
  //               <div className="mb-6">
  //                 <h4 className="text-sm mb-3 text-slate-700">Price Range</h4>
  //                 <Select>
  //                   <SelectTrigger>
  //                     <SelectValue placeholder="Select range" />
  //                   </SelectTrigger>
  //                   <SelectContent>
  //                     <SelectItem value="0-5000">KES 0 - 5,000</SelectItem>
  //                     <SelectItem value="5000-10000">KES 5,000 - 10,000</SelectItem>
  //                     <SelectItem value="10000-50000">KES 10,000 - 50,000</SelectItem>
  //                     <SelectItem value="50000+">KES 50,000+</SelectItem>
  //                   </SelectContent>
  //                 </Select>
  //               </div>

  //               {/* Member badge */}
  //               <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
  //                 <div className="text-sm text-emerald-900 mb-2">💎 Become a Member</div>
  //                 <p className="text-xs text-emerald-700 mb-3">
  //                   Save 20-30% on all products
  //                 </p>
  //                 <Button size="sm" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
  //                   Join Now
  //                 </Button>
  //               </div>
  //             </div>
  //           </div>

  //           {/* Products grid */}
  //           <div className="lg:col-span-3">
  //             {/* Search and sort bar */}
  //             <div className="flex flex-col md:flex-row gap-4 mb-8">
  //               <div className="flex-1 relative">
  //                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
  //                 <Input
  //                   placeholder="Search products..."
  //                   className="pl-10 bg-white"
  //                 />
  //               </div>
  //               <Select>
  //                 <SelectTrigger className="w-full md:w-48 bg-white">
  //                   <SelectValue placeholder="Sort by" />
  //                 </SelectTrigger>
  //                 <SelectContent>
  //                   <SelectItem value="popular">Most Popular</SelectItem>
  //                   <SelectItem value="rating">Highest Rated</SelectItem>
  //                   <SelectItem value="price-low">Price: Low to High</SelectItem>
  //                   <SelectItem value="price-high">Price: High to Low</SelectItem>
  //                   <SelectItem value="newest">Newest First</SelectItem>
  //                 </SelectContent>
  //               </Select>
  //             </div>

  //             {/* Results count */}
  //             <div className="mb-6">
  //               <p className="text-slate-600">Showing {products.length} products</p>
  //             </div>

  //             {/* Products grid */}
  //             <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
  //               {products.map((product, index) => (
  //                 <div
  //                   key={index}
  //                   className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 group"
  //                 >
  //                   {/* Product image */}
  //                   <div className="relative aspect-square overflow-hidden">
  //                     <ImageWithFallback
  //                       src={product.image}
  //                       alt={product.name}
  //                       className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
  //                     />
                      
  //                     {/* Badge */}
  //                     {product.badge && (
  //                       <div className="absolute top-4 left-4">
  //                         <div className="bg-emerald-600 text-white px-3 py-1 rounded-full text-sm">
  //                           {product.badge}
  //                         </div>
  //                       </div>
  //                     )}
  //                   </div>

  //                   {/* Product info */}
  //                   <div className="p-4 space-y-3">
  //                     {/* Rating */}
  //                     <div className="flex items-center gap-2">
  //                       <div className="flex">
  //                         {[...Array(5)].map((_, i) => (
  //                           <Star
  //                             key={i}
  //                             className={`h-3 w-3 ${
  //                               i < Math.floor(product.rating)
  //                                 ? "fill-yellow-400 text-yellow-400"
  //                                 : "text-slate-300"
  //                             }`}
  //                           />
  //                         ))}
  //                       </div>
  //                       <span className="text-xs text-slate-600">
  //                         {product.rating} ({product.reviews})
  //                       </span>
  //                     </div>

  //                     {/* Title */}
  //                     <div>
  //                       <h3 className="text-lg text-slate-900 mb-0.5">
  //                         {product.name}
  //                       </h3>
  //                       <p className="text-xs text-emerald-600">{product.subtitle}</p>
  //                     </div>

  //                     {/* Pricing */}
  //                     <div className="pt-2">
  //                       <div className="flex items-baseline gap-2 mb-1">
  //                         <span className="text-xs text-slate-500 line-through">
  //                           {product.retailPrice}
  //                         </span>
  //                         <div className="flex items-center gap-1">
  //                           <Tag className="h-3 w-3 text-emerald-600" />
  //                           <span className="text-xs text-emerald-600">Member</span>
  //                         </div>
  //                       </div>
  //                       <div className="text-xl text-slate-900">
  //                         {product.memberPrice}
  //                       </div>
  //                     </div>

  //                     {/* Add to cart button */}
  //                     <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" size="sm">
  //                       <ShoppingCart className="mr-2 h-4 w-4" />
  //                       Add to Cart
  //                     </Button>
  //                   </div>
  //                 </div>
  //               ))}
  //             </div>

  //             {/* Pagination */}
  //             <div className="flex justify-center gap-2 mt-12">
  //               <Button variant="outline" disabled>Previous</Button>
  //               <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">1</Button>
  //               <Button variant="outline">2</Button>
  //               <Button variant="outline">3</Button>
  //               <Button variant="outline">Next</Button>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }







