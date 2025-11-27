import { Star, Quote } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function Testimonials() {
  const testimonials = [
    {
      name: "Mary Wanjiku",
      location: "Nairobi",
      image: "https://images.unsplash.com/photo-1554244933-d876deb6b2ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjB3ZWxsbmVzcyUyMGhlYWx0aHxlbnwxfHx8fDE3NjQwNzIxNDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      review: "I suffered from ulcers for 3 years. After using Sanqing Oral Liquid for 2 months, I'm completely pain-free. Thank you Fohow!",
      product: "Sanqing Oral Liquid",
      rating: 5,
    },
    {
      name: "James Mutua",
      location: "Mombasa",
      image: "https://images.unsplash.com/photo-1634557537304-e1710ad05231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbGlmZXN0eWxlJTIwbmF0dXJhbHxlbnwxfHx8fDE3NjQwNjY3ODh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      review: "The BEM massage relieved my sciatica pain instantly. I now book monthly sessions and my quality of life has improved dramatically.",
      product: "Bio-Energy Massage",
      rating: 5,
    },
    {
      name: "Faith Kemunto",
      location: "Kisumu",
      image: "https://images.unsplash.com/photo-1554244933-d876deb6b2ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjB3ZWxsbmVzcyUyMGhlYWx0aHxlbnwxfHx8fDE3NjQwNzIxNDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      review: "Becoming a Fohow distributor changed my life. I now earn KES 80,000/month part-time while helping others achieve better health!",
      product: "Business Opportunity",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full mb-4">
            Customer Success Stories
          </div>
          <h2 className="text-4xl text-slate-900 mb-4">
            Transforming Lives Across Kenya
          </h2>
          <p className="text-xl text-slate-600">
            Real results from real people who trusted Fohow for their wellness journey
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border border-slate-200 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 relative"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote className="h-16 w-16 text-emerald-600" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Review */}
              <p className="text-slate-700 leading-relaxed mb-6 relative z-10">
                "{testimonial.review}"
              </p>

              {/* Product tag */}
              <div className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm mb-6">
                {testimonial.product}
              </div>

              {/* Customer info */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-slate-900">{testimonial.name}</div>
                  <div className="text-sm text-slate-500">📍 {testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust stats */}
        <div className="grid md:grid-cols-4 gap-8 mt-16 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="text-4xl text-emerald-600 mb-2">500+</div>
            <div className="text-slate-600">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl text-emerald-600 mb-2">4.9/5</div>
            <div className="text-slate-600">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl text-emerald-600 mb-2">98%</div>
            <div className="text-slate-600">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl text-emerald-600 mb-2">24hrs</div>
            <div className="text-slate-600">Delivery Nairobi</div>
          </div>
        </div>        
      </div>
    </section>
  );
}
