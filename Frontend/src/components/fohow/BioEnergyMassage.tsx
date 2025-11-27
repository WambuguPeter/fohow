import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import ImageModalButton from "../fohow/ImageModalButton";
import { Calendar, Clock, MapPin, CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function BioEnergyMassage() {
  const benefits = [
    "Relieves chronic back pain",
    "Reduces stress and anxiety",
    "Improves blood circulation",
    "Treats insomnia naturally",
    "Clears energy blockages",
    "Boosts immune function",
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTMwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-yellow-400 to-emerald-400 rounded-3xl opacity-20 blur-2xl"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                <ImageWithFallback
                  // src="https://images.unsplash.com/photo-1757689314932-bec6e9c39e51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMHNwYSUyMG1hc3NhZ2UlMjB0aGVyYXB5fGVufDF8fHx8MTc2NDA3MjE0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  src="/src/img/Bio-Energy-Meridian-Massage.jpg"
                  alt="Bio-Energy Meridian Massage"
                  className="w-full h-[500px] object-cover"
                />
              </div>

              {/* Floating price card */}
              <div className="absolute -bottom-6 -right-6 bg-white text-slate-900 rounded-2xl shadow-2xl p-6">
                <div className="text-sm text-slate-500 mb-1">Starting from</div>
                <div className="text-3xl mb-2">KES 1,800</div>
                <div className="text-sm text-emerald-600">per session</div>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-yellow-500/20 border border-yellow-400/30 rounded-full">
                <span className="text-yellow-300">Wellness Service</span>
              </div>
              
              <h2 className="text-4xl lg:text-5xl">
                Bio-Energy Meridian Massage
              </h2>
              
              <p className="text-xl text-emerald-100 leading-relaxed">
                Experience needle-free acupuncture using advanced bio-energy technology. 
                Our BEM massage stimulates acupuncture points to clear blockages, restore 
                energy flow, and promote natural healing.
              </p>
            </div>

            {/* Benefits grid */}
            <div className="grid grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                  <span className="text-emerald-50">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Session options */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-5 w-5 text-yellow-400" />
                  <span className="text-sm text-emerald-200">30 Minutes</span>
                </div>
                <div className="text-2xl">KES 1,800</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-5 w-5 text-yellow-400" />
                  <span className="text-sm text-emerald-200">60 Minutes</span>
                </div>
                <div className="text-2xl">KES 3,000</div>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 pt-2">
              <MapPin className="h-5 w-5 text-yellow-400" />
              <span className="text-emerald-100">Nairobi CBD • Monday - Saturday, 9 AM - 6 PM</span>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/booking">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-8 rounded-full shadow-xl">
                <Calendar className="mr-2 h-5 w-5" />
                Book Your Session
              </Button>
              </Link>
              
              <ImageModalButton />
              
            </div>

            {/* Trust indicator */}
            <div className="flex items-center gap-3 pt-4 text-emerald-200">
              <span className="text-2xl">✓</span>
              <span className="text-sm">50% deposit via M-Pesa • Free consultation included</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
