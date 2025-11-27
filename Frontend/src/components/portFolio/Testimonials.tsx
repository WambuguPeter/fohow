import { Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Mwangi",
      role: "CEO, TechStart Kenya",
      image: "https://images.unsplash.com/photo-1556740714-a8395b3bf30f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGJ1c2luZXNzJTIwY2xpZW50fGVufDF8fHx8MTc2Mzk2NDI2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      review: "Piento transformed our website and resolved server issues we'd struggled with for months. His technical expertise and professionalism are unmatched. Highly recommend!",
      rating: 5,
    },
    {
      name: "James Ochieng",
      role: "Founder, EduPortal Africa",
      image: "https://images.unsplash.com/photo-1689857538296-b6e1a392a91d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhZnJpY2FuJTIwdGVjaCUyMGRldmVsb3BlcnxlbnwxfHx8fDE3NjQwNjcxNzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      review: "Working with Piento on our Django exam portal was a game-changer. He delivered exactly what we needed, on time and within budget. True professional.",
      rating: 5,
    },
    {
      name: "Grace Wambui",
      role: "Marketing Director, Digital Solutions Ltd",
      image: "https://images.unsplash.com/photo-1556740714-a8395b3bf30f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGJ1c2luZXNzJTIwY2xpZW50fGVufDF8fHx8MTc2Mzk2NDI2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      review: "Exceptional technical support! Piento's quick response time and ability to solve complex issues saved our business during a critical server outage. Thank you!",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl mb-4">What Clients Say</h2>
          <p className="text-xl text-slate-600">
            Trusted by businesses across Kenya and beyond
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border border-slate-200 hover:border-blue-300 transition-all hover:shadow-xl space-y-6"
            >
              {/* Star rating */}
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-slate-700 leading-relaxed italic">
                "{testimonial.review}"
              </p>

              {/* Client info */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-slate-900">{testimonial.name}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
