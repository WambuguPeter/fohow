import { Button } from "../ui/button";
import { TrendingUp, Users, Award, DollarSign, Briefcase, GraduationCap } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useState } from "react";
import BecomeMemberModal from "./BecomeMemberModal";

export function BusinessOpportunity() {
  const benefits = [
    {
      icon: DollarSign,
      title: "Earn Up to 60% Commission",
      description: "Generous compensation plan with multiple income streams",
    },
    {
      icon: Briefcase,
      title: "Work From Anywhere",
      description: "Build your business on your schedule, from home",
    },
    {
      icon: GraduationCap,
      title: "Free Training & Support",
      description: "Complete onboarding, marketing materials, and mentorship",
    },
    {
      icon: Users,
      title: "Join 56+ Countries",
      description: "Be part of a global wellness movement",
    },
    {
      icon: Award,
      title: "Lifetime Member Discounts",
      description: "Save 20-30% on all products for personal use",
    },
    {
      icon: TrendingUp,
      title: "Passive Income Potential",
      description: "Build a team and earn from their success",
    },
  ];

  const [openModal, setOpenModal] = useState(false);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Content side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full">
                Health & Wealth Opportunity
              </div>
              
              <h2 className="text-4xl lg:text-5xl text-slate-900">
                Build Your Own Wellness Empire
              </h2>
              
              <p className="text-xl text-slate-600 leading-relaxed">
                Join thousands of Fohow Independent Distributors across Africa who are 
                earning income while transforming lives. No inventory required, no office 
                needed—just your passion for health and helping others.
              </p>
            </div>

            {/* Benefits grid */}
            <div className="grid grid-cols-1 gap-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 transition-colors group"
                >
                  <div className="p-3 bg-emerald-100 rounded-lg group-hover:bg-emerald-200 transition-colors">
                    <benefit.icon className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-lg text-slate-900 mb-1">{benefit.title}</h3>
                    <p className="text-sm text-slate-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 pt-4">
              <>
      <Button
        size="lg"
        className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 rounded-full shadow-lg shadow-emerald-600/30"
        onClick={() => setOpenModal(true)}
      >
        Join My Team Today
      </Button>

      <BecomeMemberModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </>
              
              {/* <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 rounded-full shadow-lg shadow-emerald-600/30">
                Join My Team Today
              </Button> */}
              <Button size="lg" variant="outline" className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 px-8 rounded-full">
                Watch Success Stories
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200">
              <div>
                <div className="text-3xl text-emerald-600 mb-1">KES 80K+</div>
                <div className="text-sm text-slate-600">Avg. Monthly Earnings</div>
              </div>
              <div>
                <div className="text-3xl text-emerald-600 mb-1">500+</div>
                <div className="text-sm text-slate-600">Active Distributors</div>
              </div>
              <div>
                <div className="text-3xl text-emerald-600 mb-1">KES 5K</div>
                <div className="text-sm text-slate-600">Starter Kit Only</div>
              </div>
            </div>
          </div>

          {/* Image side */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-emerald-200 to-yellow-200 rounded-3xl opacity-30 blur-2xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1642406415849-a410b5d01a94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHN1Y2Nlc3MlMjB0ZWFtfGVufDF8fHx8MTc2NDA0MzM1NHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Business Opportunity"
                className="w-full h-[600px] object-cover"
              />
            </div>

            {/* Testimonial overlay */}
            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-slate-700 italic mb-3">
                "Becoming a Fohow distributor changed my life. I now earn KES 80,000/month part-time!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <span className="text-emerald-600">FK</span>
                </div>
                <div>
                  <div className="text-slate-900">Faith K.</div>
                  <div className="text-sm text-slate-500">Kisumu, Kenya</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
