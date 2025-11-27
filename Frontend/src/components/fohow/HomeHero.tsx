import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import { ShoppingBag, Calendar, ArrowRight, CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function HomeHero() {
  return (
    <section className="relative bg-gradient-to-br from-emerald-50 via-white to-yellow-50 py-20 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-200 rounded-full blur-3xl opacity-20"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse"></div>
              <span className="text-sm">Trusted Since 1999 • ISO Certified</span>
            </div>

            {/* Main headline */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl text-slate-900 leading-tight">
                Revitalize Your Life with{" "}
                <span className="text-emerald-600">Traditional Chinese Medicine</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Natural wellness solutions from an Independent Fohow Distributor in Kenya. 
                Boost immunity, detoxify naturally, and restore balance—delivered across Kenya.
              </p>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4">
              <Link to="/shop">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 rounded-full shadow-lg shadow-emerald-600/30">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Shop Natural Supplements
              </Button>
              </Link>

              <Link to="/booking">
              <Button size="lg" variant="outline" className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 px-8 rounded-full">
                <Calendar className="mr-2 h-5 w-5" />
                Book Bio-Energy Massage
              </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-6 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span className="text-sm text-slate-700">Established Since 1999</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span className="text-sm text-slate-700">M-Pesa Accepted</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span className="text-sm text-slate-700">Nairobi-Based</span>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-yellow-400 rounded-3xl rotate-6 opacity-10"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1699415513957-b39988293583?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwaGVyYmFsJTIwbWVkaWNpbmV8ZW58MXx8fHwxNzY0MDM5ODE1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Traditional Chinese Medicine"
                className="w-full h-[500px] object-cover"
              />
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🌿</span>
                </div>
                <div>
                  <div className="text-slate-900">100% Natural</div>
                  <div className="text-sm text-slate-500">TCM Formulas</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
