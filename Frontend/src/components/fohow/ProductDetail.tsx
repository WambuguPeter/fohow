import { Button } from "../ui/button";
import { ShoppingCart, Heart, Share2, Star, CheckCircle2, Truck, Shield, ArrowLeft, Minus, Plus } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

export function ProductDetail() {
  const benefits = [
    "Boosts immunity naturally",
    "Increases energy & stamina",
    "Supports respiratory health",
    "Anti-aging properties",
    "Kidney & liver protection",
  ];

  const features = [
    { icon: Truck, text: "Free delivery in Nairobi" },
    { icon: Shield, text: "100% Authentic Products" },
    { icon: CheckCircle2, text: "ISO Certified Manufacturing" },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <a href="#" className="hover:text-emerald-600">Home</a>
            <span>/</span>
            <a href="#" className="hover:text-emerald-600">Shop</a>
            <span>/</span>
            <a href="#" className="hover:text-emerald-600">Oral Liquids</a>
            <span>/</span>
            <span className="text-slate-900">Fohow Oral Liquid</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Back button */}
        <Button variant="ghost" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Button>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product images */}
          <div>
            <div className="rounded-2xl overflow-hidden border border-slate-200 mb-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1528272252360-5efd274e36fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBzdXBwbGVtZW50cyUyMGJvdHRsZXN8ZW58MXx8fHwxNzY0MDcyMTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fohow Oral Liquid"
                className="w-full aspect-square object-cover"
              />
            </div>
            
            {/* Thumbnail gallery */}
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="rounded-lg overflow-hidden border-2 border-slate-200 hover:border-emerald-600 cursor-pointer transition-colors">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1528272252360-5efd274e36fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBzdXBwbGVtZW50cyUyMGJvdHRsZXN8ZW58MXx8fHwxNzY0MDcyMTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt={`Thumbnail ${i + 1}`}
                    className="w-full aspect-square object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product info */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm">
              ⭐ Best Seller
            </div>

            {/* Title */}
            <div>
              <h1 className="text-4xl text-slate-900 mb-2">
                Fohow Oral Liquid
              </h1>
              <p className="text-xl text-emerald-600">
                Cordyceps Mycelium Extract • Immune System Booster
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-slate-600">4.8 (124 reviews)</span>
              <span className="text-slate-400">|</span>
              <span className="text-emerald-600">In Stock</span>
            </div>

            {/* Price */}
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-sm text-slate-500 line-through">KES 4,500</span>
                <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-sm">
                  Save 20%
                </span>
              </div>
              <div className="text-4xl text-slate-900 mb-2">KES 3,600</div>
              <p className="text-sm text-slate-600">Member Price • Join to unlock savings</p>
            </div>

            {/* Key benefits */}
            <div>
              <h3 className="text-lg mb-3 text-slate-900">Key Benefits:</h3>
              <div className="space-y-2">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                    <span className="text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity selector */}
            <div>
              <h3 className="text-lg mb-3 text-slate-900">Quantity:</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-slate-300 rounded-lg">
                  <Button variant="ghost" size="icon" className="rounded-r-none">
                    <Minus className="h-4 w-4" />
                  </Button>
                  <div className="px-6 py-2 border-x border-slate-300 text-lg">1</div>
                  <Button variant="ghost" size="icon" className="rounded-l-none">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-sm text-slate-600">30ml x 10 bottles per pack</span>
              </div>
            </div>

            {/* Add to cart */}
            <div className="flex gap-4">
              <Button size="lg" className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline" className="border-2">
                <Heart className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-2">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 gap-3 pt-6 border-t border-slate-200">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <feature.icon className="h-5 w-5 text-emerald-600" />
                  <span className="text-slate-700">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* Payment methods */}
            <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
              <p className="text-sm text-emerald-900 mb-2">Payment Methods:</p>
              <div className="flex gap-3">
                <div className="px-4 py-2 bg-white rounded-lg border border-emerald-300">
                  <span className="text-green-600">M-PESA</span>
                </div>
                <div className="px-4 py-2 bg-white rounded-lg border border-emerald-300">
                  <span className="text-sm text-slate-700">Visa/Mastercard</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product details tabs */}
        <Tabs defaultValue="description" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
            <TabsTrigger value="usage">How to Use</TabsTrigger>
            <TabsTrigger value="reviews">Reviews (124)</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="space-y-4 py-8">
            <h3 className="text-2xl text-slate-900 mb-4">Product Description</h3>
            <p className="text-slate-700 leading-relaxed mb-4">
              Harness the power of Cordyceps Sinensis, the "miracle fungus" used for centuries in Chinese medicine. 
              Fohow Oral Liquid strengthens immunity, increases stamina, and supports respiratory health—ideal for 
              Kenyans facing stress, pollution, and seasonal illness.
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              This premium supplement contains fermented Cordyceps mycelium extract combined with Ganoderma (Lingzhi) 
              and other adaptogens. It's designed to regulate your immune system, increase oxygen absorption, and 
              fight fatigue at the cellular level.
            </p>
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h4 className="text-lg mb-3 text-slate-900">Who Should Use It?</h4>
              <ul className="space-y-2 text-slate-700">
                <li>• Busy professionals with low immunity</li>
                <li>• Athletes seeking natural performance enhancement</li>
                <li>• Anyone recovering from illness or surgery</li>
                <li>• People with chronic fatigue or weak lungs</li>
              </ul>
            </div>
          </TabsContent>
          
          <TabsContent value="ingredients" className="space-y-4 py-8">
            <h3 className="text-2xl text-slate-900 mb-4">Ingredients</h3>
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Cordyceps Sinensis Mycelium:</strong> Boosts energy and immunity
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Ganoderma Lucidum (Lingzhi):</strong> Powerful antioxidant
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Propolis:</strong> Natural antibiotic properties
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Vitamin C:</strong> Immune system support
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Purified Water:</strong> Base solution
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
              <p className="text-sm text-emerald-900">
                ✓ Halal Certified • Sugar-Free • No Artificial Preservatives
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="usage" className="space-y-4 py-8">
            <h3 className="text-2xl text-slate-900 mb-4">How to Use</h3>
            <div className="space-y-6">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">1</span>
                </div>
                <div>
                  <h4 className="text-lg mb-2 text-slate-900">Dosage</h4>
                  <p className="text-slate-700">
                    Take 1 bottle (30ml) daily on an empty stomach, preferably in the morning.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">2</span>
                </div>
                <div>
                  <h4 className="text-lg mb-2 text-slate-900">Preparation</h4>
                  <p className="text-slate-700">
                    Shake well before drinking. Can be consumed directly or mixed with warm water.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">3</span>
                </div>
                <div>
                  <h4 className="text-lg mb-2 text-slate-900">Duration</h4>
                  <p className="text-slate-700">
                    For best results, use continuously for 3 months. Results may vary by individual.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200 mt-6">
              <p className="text-sm text-yellow-900">
                <strong>⚠️ Note:</strong> Not suitable for pregnant women or children under 12. 
                Consult your healthcare provider if you have existing medical conditions.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="reviews" className="py-8">
            <div className="space-y-6">
              {/* Review summary */}
              <div className="grid md:grid-cols-2 gap-8 p-8 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="text-center">
                  <div className="text-5xl text-slate-900 mb-2">4.8</div>
                  <div className="flex justify-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-600">Based on 124 reviews</p>
                </div>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <div key={stars} className="flex items-center gap-3">
                      <span className="text-sm text-slate-600 w-12">{stars} stars</span>
                      <div className="flex-1 bg-slate-200 rounded-full h-2">
                        <div 
                          className="bg-yellow-400 h-2 rounded-full" 
                          style={{ width: `${stars === 5 ? 75 : stars === 4 ? 20 : 5}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-slate-600 w-8">{stars === 5 ? 93 : stars === 4 ? 25 : 6}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Individual reviews */}
              <div className="space-y-6">
                {[
                  {
                    name: "Mary W.",
                    location: "Nairobi",
                    rating: 5,
                    date: "2 weeks ago",
                    review: "Amazing product! I've been using it for 2 months and my energy levels have improved significantly. No more afternoon crashes!",
                  },
                  {
                    name: "John K.",
                    location: "Mombasa",
                    rating: 5,
                    date: "1 month ago",
                    review: "Best supplement I've tried. My immune system is stronger and I haven't been sick since I started using it.",
                  },
                ].map((review, index) => (
                  <div key={index} className="p-6 bg-white rounded-xl border border-slate-200">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                          <span className="text-emerald-600">{review.name[0]}</span>
                        </div>
                        <div>
                          <div className="text-slate-900">{review.name}</div>
                          <div className="text-sm text-slate-500">{review.location}</div>
                        </div>
                      </div>
                      <span className="text-sm text-slate-500">{review.date}</span>
                    </div>
                    <div className="flex mb-3">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-slate-700 leading-relaxed">{review.review}</p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
